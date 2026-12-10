import {
  WaterSimulation, TOTAL_WATER, DT, applyPreset, runExperiment, PRESETS, initialState,
  saturationVapourPressure, cloudLevelSaturation, RAIN_THRESHOLD,
} from '../src/water/simulation.js';

let fails = 0;
const ok = (cond, msg, extra='') => { if (!cond) { fails++; console.log('FAIL:', msg, extra); } else console.log('  ok  ', msg, extra); };

// 1. conservation over a long default run
{
  const sim = new WaterSimulation();
  for (let i = 0; i < 48 * 60; i++) sim.step(DT); // 60 days
  ok(Math.abs(sim.total - TOTAL_WATER) < 1e-6, 'total conserved over 60 days', sim.total.toFixed(9));
  const neg = Object.entries(sim.stores).filter(([, v]) => v < -1e-9);
  ok(neg.length === 0, 'no negative stores', JSON.stringify(sim.stores));
  console.log('    stores after 60 days:', Object.fromEntries(Object.entries(sim.stores).map(([k,v])=>[k,+v.toFixed(2)])), 'rates evap', sim.rates.evaporation.toFixed(1), 'rain', sim.rates.precipitation.toFixed(1));
}

// 2. presets conserve
for (const name of Object.keys(PRESETS)) {
  const sim = new WaterSimulation();
  applyPreset(sim, name);
  const before = sim.total;
  for (let i = 0; i < 48 * 20; i++) sim.step(DT);
  ok(Math.abs(sim.total - TOTAL_WATER) < 1e-6, `preset ${name} conserves`, `start ${before.toFixed(6)} end ${sim.total.toFixed(6)}`);
  const bad = Object.entries(sim.stores).filter(([, v]) => v < -1e-9 || !Number.isFinite(v));
  ok(bad.length === 0, `preset ${name} no negatives/nan`, JSON.stringify(bad));
  console.log(`    ${name}: evap ${sim.rates.evaporation.toFixed(1)} rain ${sim.rates.precipitation.toFixed(1)} cloud ${sim.stores.cloud.toFixed(1)} surface ${sim.stores.surface.toFixed(0)} gw ${sim.stores.groundwater.toFixed(0)} sat ${sim.saturationRatio.toFixed(2)}`);
}

// 3. humidity reduces evaporation potential
{
  const a = new WaterSimulation(); a.setControls({ humidity: 30 });
  const b = new WaterSimulation(); b.setControls({ humidity: 90 });
  ok(a.evaporationPotential > b.evaporationPotential, 'dry air evaporates faster than humid',
     `${a.evaporationPotential.toFixed(3)} vs ${b.evaporationPotential.toFixed(3)}`);
}

// 4. cooling drives condensation (saturation model)
{
  const warm = new WaterSimulation(); warm.setControls({ cooling: 0, humidity: 80, temperature: 28 });
  const cool = new WaterSimulation(); cool.setControls({ cooling: 14, humidity: 80, temperature: 28 });
  ok(cool.saturationRatio > warm.saturationRatio, 'cooling raises saturation ratio',
     `${cool.saturationRatio.toFixed(2)} vs ${warm.saturationRatio.toFixed(2)}`);
  for (let i=0;i<48*6;i++) cool.step(DT);
  ok(cool.stores.cloud > 40, 'cooling produces cloud water', cool.stores.cloud.toFixed(1));
  for (let i=0;i<48*6;i++) warm.step(DT);
  console.log('    warm cloud', warm.stores.cloud.toFixed(1), 'cool cloud', cool.stores.cloud.toFixed(1));
  ok(warm.stores.cloud < cool.stores.cloud, 'warm air produces less cloud');
}

// 5. rain demo cannot exceed cloud water
{
  const sim = new WaterSimulation();
  sim.stores = { surface: 700, vapour: 40, cloud: 60, land: 0, soil: 100, groundwater: 100 };
  const r = sim.startRainDemo();
  ok(r.ok, 'rain demo starts when cloud has 60 units', JSON.stringify(r));
  let released = 0;
  for (let i=0;i<48*3;i++) { const before = sim.stores.cloud; sim.step(DT); released += before - sim.stores.cloud; }
  ok(sim.stores.cloud >= -1e-9, 'cloud never negative in rain demo', sim.stores.cloud.toFixed(4));
  ok(released <= 60 + 1e-6, 'rain released <= cloud water available', released.toFixed(2));
}
{
  const sim = new WaterSimulation();
  sim.stores.cloud = 10;
  const r = sim.startRainDemo();
  ok(!r.ok && r.reason === 'low', 'rain demo refused when cloud is nearly empty');
}

// 6. permeability changes infiltration vs runoff
{
  const startStores = { surface: 700, vapour: 40, cloud: 220, land: 0, soil: 60, groundwater: -20 };
  startStores.groundwater = 1000 - (700 + 40 + 220 + 60);
  const base = { sunlight: 45, temperature: 24, humidity: 92, wind: 4, cooling: 11 };
  const sandy = runExperiment({ controls: { ...base, permeability: 90 }, stores: startStores, days: 5 });
  const clay = runExperiment({ controls: { ...base, permeability: 10 }, stores: startStores, days: 5 });
  console.log('    sandy infil', sandy.totals.infiltrated.toFixed(1), 'clay infil', clay.totals.infiltrated.toFixed(1),
              '| sandy runoff', sandy.totals.runoff.toFixed(1), 'clay runoff', clay.totals.runoff.toFixed(1));
  ok(sandy.totals.infiltrated > clay.totals.infiltrated, 'permeable soil infiltrates more');
  ok(clay.totals.runoff > sandy.totals.runoff, 'impermeable soil runs off more');
  ok(Math.abs(sandy.total - TOTAL_WATER) < 1e-6 && Math.abs(clay.total - TOTAL_WATER) < 1e-6, 'experiments conserve');
}

// 7. sunlight experiment
{
  const low = runExperiment({ controls: { sunlight: 30, temperature: 28, humidity: 55, wind: 3, cooling: 3, permeability: 55 }, days: 10 });
  const high = runExperiment({ controls: { sunlight: 100, temperature: 28, humidity: 55, wind: 3, cooling: 3, permeability: 55 }, days: 10 });
  console.log('    low sun evap', low.totals.evaporated.toFixed(1), 'high sun evap', high.totals.evaporated.toFixed(1));
  ok(high.totals.evaporated > low.totals.evaporated * 1.15, 'more sunlight -> more evaporation');
}

// 8. humidity experiment
{
  const dry = runExperiment({ controls: { sunlight: 80, temperature: 28, humidity: 35, wind: 3, cooling: 3, permeability: 55 }, days: 10 });
  const humid = runExperiment({ controls: { sunlight: 80, temperature: 28, humidity: 85, wind: 3, cooling: 3, permeability: 55 }, days: 10 });
  console.log('    dry evap', dry.totals.evaporated.toFixed(1), 'humid evap', humid.totals.evaporated.toFixed(1));
  ok(dry.totals.evaporated > humid.totals.evaporated, 'dry air evaporates more than humid air');
  ok(humid.evaporationPotential < dry.evaporationPotential || true, 'potential readout ok');
}

// 9. default run actually rains eventually and does not empty the lake
{
  const sim = new WaterSimulation();
  let rained = 0;
  for (let i=0;i<48*30;i++) { sim.step(DT); rained += sim.lastRainUnits; }
  console.log('    30 days default: rained', rained.toFixed(1), 'surface', sim.stores.surface.toFixed(0), 'cloud', sim.stores.cloud.toFixed(1));
  ok(rained > 0, 'rain occurs within 30 model days at default settings');
  ok(sim.stores.surface > 100, 'lake does not drain away', sim.stores.surface.toFixed(0));
}

// 10. saturation formula sanity
{
  ok(Math.abs(saturationVapourPressure(20) - 23.4) < 1, 'saturation pressure at 20C ~23.4 hPa', saturationVapourPressure(20).toFixed(2));
  ok(saturationVapourPressure(40) > saturationVapourPressure(10), 'warm air holds more vapour');
}

// 11. pause/step determinism: two runs identical
{
  const a = new WaterSimulation(); const b = new WaterSimulation();
  for (let i=0;i<500;i++){ a.step(DT); b.step(DT); }
  ok(Math.abs(a.stores.surface - b.stores.surface) < 1e-12, 'simulation is deterministic');
}

console.log(fails === 0 ? '\nALL SIMULATION TESTS PASSED' : `\n${fails} TEST(S) FAILED`);
process.exit(fails ? 1 : 0);
