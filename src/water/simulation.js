/* =====================================================================
   simulation.js — the water-budget model for Jal Chakra
   ---------------------------------------------------------------------
   THIS IS THE SCIENCE CORE. It is plain JavaScript with no 3D code, so
   it can be tested and understood on its own.

   Six reservoirs ("stores") hold all the water:

     surface       lake + river water
     vapour        invisible water vapour in the air
     cloud         liquid droplets + ice crystals inside clouds
     land          rain sitting on the ground, waiting to soak in or run off
     soil          water held in the top soil layer
     groundwater   water stored deeper in rock and soil

   The starting total is exactly 1000 illustrative units and is never
   changed. Every timestep moves water between stores; each transfer is
   clamped to the water actually available at its source, so no store can
   go negative and the sum never drifts.

   IMPORTANT APPROXIMATIONS (shown to students):
   • Units are teaching units, not litres and not meteorology.
   • The air above our little valley is treated as one well-mixed box.
   • Evaporation uses a real vapour-pressure-deficit idea (Magnus formula
     for saturation vapour pressure) scaled into model units.
   • Condensation is driven by cooling below saturation — never a timer.
   • Rain needs a documented cloud-water threshold, and it always takes
     its water out of the cloud store first.
   ===================================================================== */

import { clamp, lerp } from '../shared/utils.js';

/* ------------------------------------------------------------------ */
/* Constants students can inspect                                      */
/* ------------------------------------------------------------------ */

/** Total water in the model, in illustrative units. Never changes. */
export const TOTAL_WATER = 1000;

/** Model time: one simulated day = 24 model hours. */
export const SECONDS_PER_MODEL_DAY = 12; // at 1× speed
export const MODEL_DAYS_PER_SECOND = 1 / SECONDS_PER_MODEL_DAY; // = 1/12 day per second

/** Fixed physics timestep in model days. */
export const DT = 1 / 48; // half an hour of model time per step

/** Cloud water (units) that must collect before rain can begin.
 *  This is a simplified teaching threshold, not a weather rule. */
export const RAIN_THRESHOLD = 120;

/** Cloud water at which the cloud looks completely full. */
export const CLOUD_FULL = 240;

/** How much of the cloud's water the rain demonstration releases,
 *  as a share of the water actually in the cloud. */
export const RAIN_DEMO_FRACTION = 0.62;

/** Length of one rain demonstration in model days. */
export const RAIN_EVENT_DAYS = 0.55;

/** Initial state — also what Reset restores. */
export function initialState() {
  return {
    surface: 560,
    vapour: 60,
    cloud: 18,
    land: 0,
    soil: 170,
    groundwater: 192,
  };
}

/** Weather and land controls. Values are clamped to these ranges. */
export const CONTROL_RANGES = {
  sunlight: [0, 100],
  temperature: [5, 40],
  humidity: [20, 98],
  wind: [0, 14],
  cooling: [0, 16],
  permeability: [5, 95],
};

export const DEFAULT_CONTROLS = {
  sunlight: 85,
  temperature: 28,
  humidity: 55,
  wind: 3,
  cooling: 12,
  permeability: 55,
};

/* ------------------------------------------------------------------ */
/* Psychrometric helpers                                               */
/* ------------------------------------------------------------------ */

/** Saturation vapour pressure over water, in hPa (Magnus formula). */
export function saturationVapourPressure(temperatureC) {
  return 6.112 * Math.exp((17.62 * temperatureC) / (243.12 + temperatureC));
}

/**
 * Vapour (units) the air above our valley can hold when saturated.
 * Used only to decide how much the local vapour store raises humidity.
 */
export const VAPOUR_SATURATION_UNITS = 320;

/**
 * Effective relative humidity near the surface, 0..1.
 *
 * Two things add together, and neither creates water:
 *   1. the humidity slider — the humidity of the surrounding air mass;
 *   2. the valley's own vapour store — air just above a lake is always a
 *      little moister than the air far above it.
 *
 * The second term is limited by the first (there is never more than
 * 100% humidity), so the vapour store can slow evaporation down as it
 * fills, and it can push cooled air past saturation.
 */
export function effectiveHumidity(vapourUnits, humidityPct) {
  const humidity = clamp(humidityPct / 100, 0, 1);
  const localShare = clamp(vapourUnits / VAPOUR_SATURATION_UNITS, 0, 1);
  return clamp(humidity + (1 - humidity) * 0.55 * localShare, 0, 0.995);
}

/**
 * Saturation ratio at cloud level. 1.0 = exactly saturated, above 1 =
 * supersaturated (droplets form), below 1 = clear air.
 *
 * Cloud-level temperature = air temperature − cooling, because rising
 * air cools. Cold air holds less vapour pressure, so cooling raises the
 * ratio. This is real cloud physics in a very small box.
 */
export function cloudLevelSaturation(vapourUnits, airTemperatureC, humidityPct, coolingC) {
  const cloudTemperature = airTemperatureC - coolingC;
  const vapourPressure = effectiveHumidity(vapourUnits, humidityPct) *
    saturationVapourPressure(airTemperatureC);
  return vapourPressure / saturationVapourPressure(cloudTemperature);
}

/* ------------------------------------------------------------------ */
/* The simulation class                                                */
/* ------------------------------------------------------------------ */

export class WaterSimulation {
  constructor() {
    this.reset();
  }

  /** Fresh reservoirs + weather + clock. */
  reset() {
    this.stores = initialState();
    this.controls = { ...DEFAULT_CONTROLS };
    this.timeDays = 0;
    /** running transfer rates in units/day (used by the 3D scene) */
    this.rates = {
      evaporation: 0,
      transpiration: 0,
      condensation: 0,
      precipitation: 0,
      infiltration: 0,
      runoff: 0,
      percolation: 0,
      discharge: 0,
    };
    /** accumulate totals for the experiments */
    this.totals = {
      evaporated: 0,
      transpired: 0,
      condensed: 0,
      rained: 0,
      infiltrated: 0,
      runoff: 0,
      percolated: 0,
      discharged: 0,
    };
    /** the optional educational rain demonstration */
    this.rainEvent = { active: false, remaining: 0, duration: 0, mass: 0, released: 0 };
    this.lastRainUnits = 0; // rain actually falling this step (units)
    this.conservationError = 0;
    this._evapSmoothed = 0; // prevents rates flickering between frames
    this._lastStepRates = { ...this.rates };
  }

  /** Sum of all six stores — should always be 1000. */
  get total() {
    const s = this.stores;
    return s.surface + s.vapour + s.cloud + s.land + s.soil + s.groundwater;
  }

  /** How far the air is from saturation at cloud level (1 = saturated). */
  get saturationRatio() {
    const c = this.controls;
    return cloudLevelSaturation(this.stores.vapour, c.temperature, c.humidity, c.cooling);
  }

  /**
   * Evaporation potential, 0..1.
   * Combines the vapour-pressure deficit (the real physics) with the
   * energy supplied by sunlight and the mixing done by wind.
   */
  get evaporationPotential() {
    const c = this.controls;
    const rh = effectiveHumidity(this.stores.vapour, c.humidity);
    // How much room the air still has for more vapour (0..1).
    const room = 1 - rh;
    // Energy from sunlight and warmth (roughly 0.35 .. 1).
    const energy = clamp(
      0.35 + 0.65 * (c.sunlight / 100) * (0.6 + 0.016 * (c.temperature - 5)),
      0.15,
      1.05
    );
    // Wind removes the damp layer just above the water.
    const windMix = clamp(0.85 + 0.02 * c.wind, 0.85, 1.15);
    return clamp(room * energy * windMix, 0, 1);
  }

  /** Set one control, clamped to its allowed range. */
  setControl(name, value) {
    const range = CONTROL_RANGES[name];
    if (!range) return;
    this.controls[name] = clamp(Number(value), range[0], range[1]);
  }

  setControls(partial) {
    for (const [key, value] of Object.entries(partial)) this.setControl(key, value);
  }

  /**
   * Start the educational rain demonstration.
   * Returns a result object instead of throwing so the UI can explain.
   */
  startRainDemo() {
    if (this.rainEvent.active) return { ok: false, reason: 'busy' };

    const cloud = this.stores.cloud;
    if (cloud < 25) {
      return { ok: false, reason: 'low', cloud };
    }

    // Only water that really exists in the cloud may fall.
    const mass = cloud * RAIN_DEMO_FRACTION;
    this.rainEvent = {
      active: true,
      remaining: RAIN_EVENT_DAYS,
      duration: RAIN_EVENT_DAYS,
      mass,
      released: 0,
    };
    return { ok: true, mass };
  }

  /**
   * Advance the model by `dt` model days.
   * Called with a fixed DT from the app so behaviour is frame-rate
   * independent. Every transfer is clamped to the source store.
   */
  step(dt = DT) {
    const s = this.stores;
    const c = this.controls;

    const transfers = {
      evaporated: 0,
      transpired: 0,
      condensed: 0,
      rained: 0,
      infiltrated: 0,
      runoff: 0,
      percolated: 0,
      discharged: 0,
    };

    /* ---- 1. Evaporation from the lake --------------------------- */
    const potential = this.evaporationPotential; // 0..1
    // Peak base rate ~86 units/day when conditions are ideal.
    // A smaller lake has less surface area, so it evaporates less.
    const areaFactor = clamp(s.surface / 420, 0.2, 1);
    const evapRate = potential * 78 * areaFactor;
    const evap = Math.min(s.surface, evapRate * dt);
    s.surface -= evap;
    s.vapour += evap;
    transfers.evaporated = evap;

    /* ---- 2. Transpiration from plants --------------------------- */
    const soilFraction = clamp(s.soil / 120, 0, 1);
    const transpRate = potential * 15 * soilFraction * (0.55 + 0.45 * (c.sunlight / 100));
    const transp = Math.min(s.soil, transpRate * dt);
    s.soil -= transp;
    s.vapour += transp;
    transfers.transpired = transp;

    /* ---- 3. Condensation when cooled air is supersaturated ------ */
    // The saturation ratio comes from the physics above, NOT from a timer.
    const ratio = this.saturationRatio;
    let cond = 0;
    if (ratio > 1) {
      // The more supersaturated the air, the faster droplets form.
      const supersaturation = clamp(ratio - 1, 0, 0.85);
      const condRate = supersaturation * 165 * (0.75 + 0.25 * (c.wind / 14));
      cond = Math.min(s.vapour, condRate * dt);
      s.vapour -= cond;
      s.cloud += cond;
      transfers.condensed = cond;
    } else {
      // Slightly undersaturated cloud air slowly re-evaporates droplets.
      const reEvapRate = clamp(1 - ratio, 0, 0.25) * 7;
      const reEvap = Math.min(s.cloud, reEvapRate * dt);
      s.cloud -= reEvap;
      s.vapour += reEvap;
    }

    /* ---- 4. Precipitation ------------------------------------- */
    // A) The visitor's rain demonstration releases water it reserved
    //    from the cloud at the moment the button was pressed.
    let demoRain = 0;
    const ev = this.rainEvent;
    if (ev.active) {
      const share = ev.remaining > 0 ? dt / ev.remaining : 1;
      const wanted = ev.mass * share;
      demoRain = Math.min(wanted, s.cloud, ev.mass - ev.released);
      ev.released += demoRain;
      ev.remaining = Math.max(0, ev.remaining - dt);
      if (ev.remaining <= 0 || ev.released >= ev.mass - 1e-6) {
        ev.active = false;
      }
    }

    // B) Natural rain once the cloud passes the teaching threshold.
    let naturalRain = 0;
    if (s.cloud > RAIN_THRESHOLD) {
      const excess = s.cloud - RAIN_THRESHOLD;
      // Drizzle ~34 units/day, growing quickly as the cloud fills.
      const rainRate = 20 + (excess / CLOUD_FULL) * 108;
      naturalRain = Math.min(excess, rainRate * dt);
    }

    const rain = demoRain + naturalRain;
    s.cloud -= rain;
    s.land += rain;
    transfers.rained = rain;
    this.lastRainUnits = rain;

    /* ---- 5. Runoff, infiltration, percolation, discharge -------- */
    const perm = c.permeability / 100;

    // Infiltration: permeable ground soaks water in quickly (up to 3 days'
    // worth of rain), clay-rich ground very slowly.
    if (s.land > 0) {
      const infilRate = s.land * lerp(0.05, 1.05, perm);
      const infil = Math.min(s.land, s.soil, infilRate * dt);
      s.land -= infil;
      s.soil += infil;
      transfers.infiltrated = infil;

      // Everything left on the surface runs downhill to the lake.
      const runoffRate = s.land * (0.7 + (1 - perm) * 2.2);
      const runoff = Math.min(s.land, runoffRate * dt);
      s.land -= runoff;
      s.surface += runoff;
      transfers.runoff = runoff;
    }

    // Percolation: soil water drains slowly into groundwater.
    if (s.soil > 0) {
      const perc = Math.min(s.soil * 0.035, 4) * dt;
      s.soil -= perc;
      s.groundwater += perc;
      transfers.percolated = perc;
    }

    // Discharge: groundwater seeps back into the river and lake slowly.
    if (s.groundwater > 0) {
      const discharge = Math.min(s.groundwater * 0.012, 3.4) * dt;
      s.groundwater -= discharge;
      s.surface += discharge;
      transfers.discharged = discharge;
    }

    /* ---- 6. Book-keeping --------------------------------------- */
    this.timeDays += dt;

    for (const key of Object.keys(transfers)) {
      this.totals[key] += transfers[key];
    }

    // Rates in units/day, smoothed so the dashboard does not flicker.
    const smooth = 0.14;
    this.rates.evaporation = lerp(this.rates.evaporation, transfers.evaporated / dt, smooth);
    this.rates.transpiration = lerp(this.rates.transpiration, transfers.transpired / dt, smooth);
    this.rates.condensation = lerp(this.rates.condensation, transfers.condensed / dt, smooth);
    this.rates.precipitation = lerp(this.rates.precipitation, transfers.rained / dt, smooth);
    this.rates.infiltration = lerp(this.rates.infiltration, transfers.infiltrated / dt, smooth);
    this.rates.runoff = lerp(this.rates.runoff, transfers.runoff / dt, smooth);
    this.rates.percolation = lerp(this.rates.percolation, transfers.percolated / dt, smooth);
    this.rates.discharge = lerp(this.rates.discharge, transfers.discharged / dt, smooth);

    // Conservation check — the total must stay at 1000 units.
    this.conservationError = Math.abs(this.total - TOTAL_WATER);
    if (this.conservationError > 1e-6 && import.meta.env && import.meta.env.DEV) {
      console.warn('[water-sim] water budget drift', this.conservationError);
    }

    return transfers;
  }

  /** Water table depth (metres) for the underground cutaway. */
  get waterTableDepth() {
    // Full groundwater pushes the table up towards 1.2 m; empty drops it.
    const fill = clamp(this.stores.groundwater / 300, 0, 1);
    return lerp(7.4, 1.15, fill);
  }

  /** Cloud fullness 0..1 (used for colour and size in the scene). */
  get cloudFill() {
    return clamp(this.stores.cloud / CLOUD_FULL, 0, 1);
  }

  /** Snapshot for the dashboard / chart, with rounded display values. */
  snapshot() {
    const s = this.stores;
    return {
      timeDays: this.timeDays,
      stores: { ...s },
      total: this.total,
      rates: { ...this.rates },
      potential: this.evaporationPotential,
      saturation: this.saturationRatio,
      cloudFill: this.cloudFill,
      waterTable: this.waterTableDepth,
      raining: this.rates.precipitation > 2.5 || this.rainEvent.active,
      rainEvent: { ...this.rainEvent },
    };
  }
}

/* ------------------------------------------------------------------ */
/* Presets — these change the REAL model, not just the colours         */
/* ------------------------------------------------------------------ */

export const PRESETS = {
  sunny: {
    controls: { sunlight: 96, temperature: 31, humidity: 36, wind: 4, cooling: 5, permeability: 55 },
    stores: { vapour: 38, cloud: 8, soil: 178, surface: 552, groundwater: 210, land: 0 },
  },
  humid: {
    controls: { sunlight: 70, temperature: 32, humidity: 90, wind: 1, cooling: 8, permeability: 55 },
    stores: { vapour: 190, cloud: 44, soil: 188, surface: 556, groundwater: 214, land: 0 },
  },
  cooling: {
    controls: { sunlight: 58, temperature: 26, humidity: 82, wind: 3, cooling: 11, permeability: 55 },
    stores: { vapour: 150, cloud: 46, soil: 172, surface: 556, groundwater: 200, land: 0 },
  },
  rainy: {
    controls: { sunlight: 42, temperature: 23, humidity: 94, wind: 5, cooling: 12, permeability: 48 },
    stores: { vapour: 210, cloud: 196, soil: 190, surface: 510, groundwater: 190, land: 4 },
  },
  dry: {
    controls: { sunlight: 100, temperature: 36, humidity: 26, wind: 6, cooling: 2, permeability: 62 },
    stores: { vapour: 22, cloud: 2, soil: 74, surface: 518, groundwater: 176, land: 0 },
  },
};

/**
 * Apply a preset to a simulation. Presets are normalised so the total is
 * always exactly 1000 units, which keeps conservation intact.
 */
export function applyPreset(sim, name) {
  const preset = PRESETS[name];
  if (!preset) return false;
  sim.setControls(preset.controls);
  const stores = { ...preset.stores };
  stores.land = stores.land ?? 0;
  const total = Object.values(stores).reduce((a, b) => a + b, 0);
  if (Math.abs(total - TOTAL_WATER) > 1e-9) {
    // Distribute the difference over surface water (the largest store).
    stores.surface += TOTAL_WATER - total;
  }
  sim.stores = stores;
  sim.rainEvent = { active: false, remaining: 0, duration: 0, mass: 0, released: 0 };
  return true;
}

/* ------------------------------------------------------------------ */
/* Experiment runner — uses the SAME model, twice, with no rendering   */
/* ------------------------------------------------------------------ */

/**
 * Run a headless copy of the model for `days` model days.
 *
 * @param {object} options
 * @param {object} options.controls starting weather controls
 * @param {object} [options.stores] starting reservoirs (defaults to initialState)
 * @param {number} options.days how long to run
 * @param {(p:number)=>void} [options.onProgress] 0..1 progress callback
 * @returns {object} measured results + the final simulation
 */
export function runExperiment({ controls, stores, days, onProgress }) {
  const sim = new WaterSimulation();
  sim.stores = { ...(stores || initialState()) };
  const total = Object.values(sim.stores).reduce((a, b) => a + b, 0);
  sim.stores.surface += TOTAL_WATER - total; // keep 1000 units exactly
  sim.setControls(controls);

  const peak = {
    cloud: sim.stores.cloud,
    potential: 0,
    rainRate: 0,
  };

  const steps = Math.round(days / DT);
  for (let i = 0; i < steps; i++) {
    sim.step(DT);
    const now = sim.stores;
    if (now.cloud > peak.cloud) peak.cloud = now.cloud;
    if (sim.evaporationPotential > peak.potential) peak.potential = sim.evaporationPotential;
    if (sim.rates.precipitation > peak.rainRate) peak.rainRate = sim.rates.precipitation;
    if (onProgress && i % 24 === 0) onProgress(i / steps);
  }
  if (onProgress) onProgress(1);

  const t = sim.totals;
  return {
    sim,
    totals: { ...t },
    peak,
    stores: { ...sim.stores },
    total: sim.total,
    timeDays: sim.timeDays,
    evaporationPotential: sim.evaporationPotential,
  };
}
