(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Bo="180",ns={ROTATE:0,DOLLY:1,PAN:2},Yn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},au=0,_l=1,ou=2,Xc=1,$c=2,Pn=3,ti=0,Oe=1,Ie=2,jn=0,Mi=1,Ln=2,vl=3,xl=4,lu=5,_i=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,Wa=204,qa=205,_u=206,vu=207,xu=208,yu=209,wu=210,bu=211,Su=212,Mu=213,Eu=214,Xa=0,$a=1,Ya=2,os=3,Ka=4,ja=5,Za=6,Ja=7,Yc=0,Tu=1,Au=2,Zn=0,Ru=1,Cu=2,Pu=3,ko=4,Lu=5,Du=6,Iu=7,Kc=300,ls=301,cs=302,Qa=303,to=304,Xr=306,Ei=1e3,xi=1001,eo=1002,nn=1003,Uu=1004,Zs=1005,xn=1006,ea=1007,yi=1008,Sn=1009,jc=1010,Zc=1011,Is=1012,Ho=1013,Ti=1014,yn=1015,Hs=1016,Vo=1017,Go=1018,Us=1020,Jc=35902,Qc=35899,th=1021,eh=1022,pn=1023,Ns=1026,Fs=1027,Wo=1028,qo=1029,nh=1030,Xo=1031,$o=1033,Dr=33776,Ir=33777,Ur=33778,Nr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,_o=37815,vo=37816,xo=37817,yo=37818,wo=37819,bo=37820,So=37821,Mo=36492,Eo=36494,To=36495,Ao=36283,Ro=36284,Co=36285,Po=36286,Nu=3200,Fu=3201,ih=0,Ou=1,Xn="",Ae="srgb",hs="srgb-linear",zr="linear",ne="srgb",Ui=7680,yl=519,zu=512,Bu=513,ku=514,sh=515,Hu=516,Vu=517,Gu=518,Wu=519,Lo=35044,wl="300 es",wn=2e3,Br=2001;class Ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fr=Math.PI/180,Do=180/Math.PI;function Jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function na(i,t,e){return(1-e)*i+e*t}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xu={DEG2RAD:Fr};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,M=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const A=Math.sqrt(b),R=Math.atan2(A,f*M);m=Math.sin(m*R)/A,o=Math.sin(o*R)/A}const v=o*M;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new E,bl=new mn;class Ht{constructor(t,e,n,s,r,a,o,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],M=s[1],b=s[4],v=s[7],A=s[2],R=s[5],C=s[8];return r[0]=a*_+o*M+l*A,r[3]=a*m+o*b+l*R,r[6]=a*f+o*v+l*C,r[1]=c*_+h*M+u*A,r[4]=c*m+h*b+u*R,r[7]=c*f+h*v+u*C,r[2]=d*_+p*M+g*A,r[5]=d*m+p*b+g*R,r[8]=d*f+p*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Ht;function rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $u(){const i=kr("canvas");return i.style.display="block",i}const Sl={};function Os(i){i in Sl||(Sl[i]=!0,console.warn(i))}function Yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ml=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){const i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Ml,fromXYZ:El,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Ml,fromXYZ:El,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}const Jt=Ku();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class ju{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=kr("canvas")),Ni.width=t.width,Ni.height=t.height;const s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zu=0;class Yo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ju=0;const aa=new E;class ze extends Ri{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=xi,s=xi,r=xn,a=yi,o=pn,l=Sn,c=ze.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Jn(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Kc;ze.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,v=(p+1)/2,A=(f+1)/2,R=(h+d)/4,C=(u+_)/4,D=(g+m)/4;return b>v&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=C/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qu extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Qu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ah extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class td extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Qs.subVectors(this.max,_s),Fi.subVectors(t.a,_s),Oi.subVectors(t.b,_s),zi.subVectors(t.c,_s),Bn.subVectors(Oi,Fi),kn.subVectors(zi,Oi),li.subVectors(Fi,zi);let e=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-li.z,li.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,li.z,0,-li.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-li.y,li.x,0];return!oa(e,Fi,Oi,zi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Fi,Oi,zi,Qs))?!1:(tr.crossVectors(Bn,kn),e=[tr.x,tr.y,tr.z],oa(e,Fi,Oi,zi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const En=[new E,new E,new E,new E,new E,new E,new E,new E],hn=new E,Js=new Ci,Fi=new E,Oi=new E,zi=new E,Bn=new E,kn=new E,li=new E,_s=new E,Qs=new E,tr=new E,ci=new E;function oa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);const o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ed=new Ci,vs=new E,la=new E;class Pi{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ed.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(la)),this.expandByPoint(vs.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Tn=new E,ca=new E,er=new E,Hn=new E,ha=new E,nr=new E,ua=new E;class Vs{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ca.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(ca);const r=t.distanceTo(e)*.5,a=-this.direction.dot(er),o=Hn.dot(this.direction),l=-Hn.dot(er),c=Hn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ca).addScaledVector(er,d),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){ha.subVectors(e,t),nr.subVectors(n,t),ua.crossVectors(ha,nr);let a=this.direction.dot(ua),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,t);const l=o*this.direction.dot(nr.crossVectors(Hn,nr));if(l<0)return null;const c=o*this.direction.dot(ha.cross(Hn));if(c<0||l+c>a)return null;const h=-o*Hn.dot(ua);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,_,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Vn.crossVectors(n,Je),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Vn.crossVectors(n,Je)),Vn.normalize(),ir.crossVectors(Je,Vn),s[0]=Vn.x,s[4]=ir.x,s[8]=Je.x,s[1]=Vn.y,s[5]=ir.y,s[9]=Je.y,s[2]=Vn.z,s[6]=ir.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],b=n[7],v=n[11],A=n[15],R=s[0],C=s[4],D=s[8],S=s[12],y=s[1],I=s[5],z=s[9],V=s[13],Y=s[2],X=s[6],$=s[10],Q=s[14],G=s[3],ct=s[7],ft=s[11],Rt=s[15];return r[0]=a*R+o*y+l*Y+c*G,r[4]=a*C+o*I+l*X+c*ct,r[8]=a*D+o*z+l*$+c*ft,r[12]=a*S+o*V+l*Q+c*Rt,r[1]=h*R+u*y+d*Y+p*G,r[5]=h*C+u*I+d*X+p*ct,r[9]=h*D+u*z+d*$+p*ft,r[13]=h*S+u*V+d*Q+p*Rt,r[2]=g*R+_*y+m*Y+f*G,r[6]=g*C+_*I+m*X+f*ct,r[10]=g*D+_*z+m*$+f*ft,r[14]=g*S+_*V+m*Q+f*Rt,r[3]=M*R+b*y+v*Y+A*G,r[7]=M*C+b*I+v*X+A*ct,r[11]=M*D+b*z+v*$+A*ft,r[15]=M*S+b*V+v*Q+A*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],M=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,b=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,R=e*M+n*b+s*v+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=M*C,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*C,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*C,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*C,t[4]=b*C,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*C,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*f+e*o*f)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*C,t[12]=A*C,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,M=l*c,b=l*h,v=l*u,A=n.x,R=n.y,C=n.z;return s[0]=(1-(_+f))*A,s[1]=(p+v)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(d+f))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+b)*C,s[9]=(m-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);const c=1/r,h=1/a,u=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Br)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===wn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Br)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new E,un=new jt,nd=new E(0,0,0),id=new E(1,1,1),Vn=new E,ir=new E,Je=new E,Tl=new jt,Al=new mn;class sn{constructor(t=0,e=0,n=0,s=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Al.setFromEuler(this),this.setFromQuaternion(Al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class Ko{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sd=0;const Rl=new E,ki=new mn,An=new jt,sr=new E,xs=new E,rd=new E,ad=new mn,Cl=new E(1,0,0),Pl=new E(0,1,0),Ll=new E(0,0,1),Dl={type:"added"},od={type:"removed"},Hi={type:"childadded",child:null},da={type:"childremoved",child:null};class Ee extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new E,e=new sn,n=new mn,s=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(xs,sr,this.up):An.lookAt(sr,xs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(An),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new E(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new E,Rn=new E,fa=new E,Cn=new E,Vi=new E,Gi=new E,Il=new E,pa=new E,ma=new E,ga=new E,_a=new re,va=new re,xa=new re;class cn{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Rn.subVectors(n,e),fa.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(Rn),l=dn.dot(fa),c=Rn.dot(Rn),h=Rn.dot(fa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _a.setScalar(0),va.setScalar(0),xa.setScalar(0),_a.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_a,r.x),a.addScaledVector(va,r.y),a.addScaledVector(xa,r.z),a}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Rn.subVectors(t,e),dn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),dn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,n),Gi.subVectors(r,n),pa.subVectors(t,n);const l=Vi.dot(pa),c=Gi.dot(pa);if(l<=0&&c<=0)return e.copy(n);ma.subVectors(t,s);const h=Vi.dot(ma),u=Gi.dot(ma);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vi,a);ga.subVectors(t,r);const p=Vi.dot(ga),g=Gi.dot(ga);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Il.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Il,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=qu(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ya(a,r,t+1/3),this.g=ya(a,r,t),this.b=ya(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return Jt.workingToColorSpace(Fe.copy(this),t),Math.round(qt(Fe.r*255,0,255))*65536+Math.round(qt(Fe.g*255,0,255))*256+Math.round(qt(Fe.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ae){Jt.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(rr);const n=na(Gn.h,rr.h,e),s=na(Gn.s,rr.s,e),r=na(Gn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new St;St.NAMES=oh;let ld=0;class si extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Mi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=qa,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ge extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new E,ar=new ot;let cd=0;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}}class lh extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ch extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let hd=0;const on=new jt,wa=new Ee,Wi=new E,Qe=new Ci,ys=new Ci,Le=new E;class ye extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?ch:lh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(Qe.min,ys.min),Qe.expandByPoint(Le),Le.addVectors(Qe.max,ys.max),Qe.expandByPoint(Le)):(Qe.expandByPoint(ys.min),Qe.expandByPoint(ys.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),Le.add(Wi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new E,l[D]=new E;const c=new E,h=new E,u=new E,d=new ot,p=new ot,g=new ot,_=new E,m=new E;function f(D,S,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(_),o[S].add(_),o[y].add(_),l[D].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,S=M.length;D<S;++D){const y=M[D],I=y.start,z=y.count;for(let V=I,Y=I+z;V<Y;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const b=new E,v=new E,A=new E,R=new E;function C(D){A.fromBufferAttribute(s,D),R.copy(A);const S=o[D];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(R,S);const I=v.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,I)}for(let D=0,S=M.length;D<S;++D){const y=M[D],I=y.start,z=y.count;for(let V=I,Y=I+z;V<Y;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new E,r=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new jt,hi=new Vs,or=new Pi,Nl=new E,lr=new E,cr=new E,hr=new E,ba=new E,ur=new E,Fl=new E,dr=new E;class Ot extends Ee{constructor(t=new ye,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ba.fromBufferAttribute(u,t),a?ur.addScaledVector(ba,h):ur.addScaledVector(ba.sub(e),h))}e.add(ur)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(or.containsPoint(hi.origin)===!1&&(hi.intersectSphere(or,Nl)===null||hi.origin.distanceToSquared(Nl)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),hi.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,A=b;v<A;v+=3){const R=o.getX(v),C=o.getX(v+1),D=o.getX(v+2);s=fr(this,f,t,n,c,h,u,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=fr(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,A=b;v<A;v+=3){const R=v,C=v+1,D=v+2;s=fr(this,f,t,n,c,h,u,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=m,b=m+1,v=m+2;s=fr(this,a,t,n,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ud(i,t,e,n,s,r,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ti,o),l===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:i}}function fr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);const h=ud(i,t,e,n,lr,cr,hr,Fl);if(h){const u=new E;cn.getBarycoord(Fl,lr,cr,hr,u),s&&(h.uv=cn.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=cn.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new E,materialIndex:0};cn.getNormal(lr,cr,hr,d.normal),h.face=d,h.barycoord=u}return h}class ri extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,f,M,b,v,A,R,C,D,S){const y=v/C,I=A/D,z=v/2,V=A/2,Y=R/2,X=C+1,$=D+1;let Q=0,G=0;const ct=new E;for(let ft=0;ft<$;ft++){const Rt=ft*I-V;for(let Xt=0;Xt<X;Xt++){const ce=Xt*y-z;ct[_]=ce*M,ct[m]=Rt*b,ct[f]=Y,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[f]=R>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Xt/C),u.push(1-ft/D),Q+=1}}for(let ft=0;ft<D;ft++)for(let Rt=0;Rt<C;Rt++){const Xt=d+Rt+X*ft,ce=d+Rt+X*(ft+1),fe=d+(Rt+1)+X*(ft+1),Qt=d+(Rt+1)+X*ft;l.push(Xt,ce,Qt),l.push(ce,fe,Qt),G+=6}o.addGroup(p,G,S),p+=G,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=us(i[e]);for(const s in n)t[s]=n[s]}return t}function dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const fd={clone:us,merge:Ve};var pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class uh extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new E,Ol=new ot,zl=new ot;class en extends uh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Ol,zl),e.subVectors(zl,Ol)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,Xi=1;class gd extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(qi,Xi,t,e);s.layers=this.layers,this.add(s);const r=new en(qi,Xi,t,e);r.layers=this.layers,this.add(r);const a=new en(qi,Xi,t,e);a.layers=this.layers,this.add(a);const o=new en(qi,Xi,t,e);o.layers=this.layers,this.add(o);const l=new en(qi,Xi,t,e);l.layers=this.layers,this.add(l);const c=new en(qi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class dh extends ze{constructor(t=[],e=ls,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _d extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ri(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:jn});r.uniforms.tEquirect.value=e;const a=new Ot(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=xn),new gd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ve extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vd={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class jo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fh extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lo,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new E;class Hr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ds extends si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let $i;const ws=new E,Yi=new E,Ki=new E,ji=new ot,bs=new ot,ph=new jt,pr=new E,Ss=new E,mr=new E,Bl=new ot,Ma=new ot,kl=new ot;class zs extends Ee{constructor(t=new ds){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xd(e,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Hr(n,3,0,!1)),$i.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=$i,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-Ki.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;gr(pr.set(-.5,-.5,0),Ki,a,Yi,s,r),gr(Ss.set(.5,-.5,0),Ki,a,Yi,s,r),gr(mr.set(.5,.5,0),Ki,a,Yi,s,r),Bl.set(0,0),Ma.set(1,0),kl.set(1,1);let o=t.ray.intersectTriangle(pr,Ss,mr,!1,ws);if(o===null&&(gr(Ss.set(-.5,.5,0),Ki,a,Yi,s,r),Ma.set(0,1),o=t.ray.intersectTriangle(pr,mr,Ss,!1,ws),o===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:cn.getInterpolation(ws,pr,Ss,mr,Bl,Ma,kl,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function gr(i,t,e,n,s,r){ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bs.x=r*ji.x-s*ji.y,bs.y=s*ji.x+r*ji.y):bs.copy(ji),i.copy(t),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(ph)}class yd extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new jt,Vl=new jt,_r=[],Gl=new Ci,wd=new jt,Ms=new Ot,Es=new Pi;class Cs extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Gl.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Es.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Vl.multiplyMatrices(n,Zi),Ms.matrixWorld=Vl,Ms.raycast(t,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yd(new Float32Array(s*this.count),s,this.count,Wo,yn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ea=new E,bd=new E,Sd=new Ht;class qn{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ea.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sd.getNormalMatrix(t),s=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Pi,Md=new ot(.5,.5),vr=new E;class Zo{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],M=r[12],b=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,f-g,A-M).normalize(),s[1].setComponents(c+a,p+h,f+g,A+M).normalize(),s[2].setComponents(c+o,p+u,f+_,A+b).normalize(),s[3].setComponents(c-o,p-u,f-_,A-b).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,p-d,f-m,A-v).normalize();else if(s[4].setComponents(c-l,p-d,f-m,A-v).normalize(),e===wn)s[5].setComponents(c+l,p+d,f+m,A+v).normalize();else if(e===Br)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);const e=Md.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mh extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vr=new E,Gr=new E,Wl=new jt,Ts=new Vs,xr=new Pi,Ta=new E,ql=new E;class Ed extends Ee{constructor(t=new ye,e=new mh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vr.fromBufferAttribute(e,s-1),Gr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vr.distanceTo(Gr);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,t.ray.intersectsSphere(xr)===!1)return;Wl.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(Wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),M=h.getX(_+1),b=yr(this,t,Ts,l,f,M,_);b&&e.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=yr(this,t,Ts,l,_,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=yr(this,t,Ts,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=yr(this,t,Ts,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Vr.fromBufferAttribute(o,s),Gr.fromBufferAttribute(o,r),e.distanceSqToSegment(Vr,Gr,Ta,ql)>n)return;Ta.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ta);if(!(c<t.near||c>t.far))return{distance:c,point:ql.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class Td extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xl=new jt,Io=new Vs,wr=new Pi,br=new E;class Bs extends Ee{constructor(t=new ye,e=new Td){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;Xl.copy(s).invert(),Io.copy(t.ray).applyMatrix4(Xl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);br.fromBufferAttribute(u,m),$l(br,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)br.fromBufferAttribute(u,g),$l(br,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $l(i,t,e,n,s,r,a){const o=Io.distanceSqToPoint(i);if(o<e){const l=new E;Io.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Li extends ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends ze{constructor(t,e,n=Ti,s,r,a,o=nn,l=nn,c,h=Ns,u=1){if(h!==Ns&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _h extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jo extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new E,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ei extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function M(){const v=new E,A=new E;let R=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const S=[],y=D/r,I=y*(e-t)+t;for(let z=0;z<=s;z++){const V=z/s,Y=V*l+o,X=Math.sin(Y),$=Math.cos(Y);A.x=I*X,A.y=-y*n+m,A.z=I*$,u.push(A.x,A.y,A.z),v.set(X,C,$).normalize(),d.push(v.x,v.y,v.z),p.push(V,1-y),S.push(g++)}_.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const y=_[S][D],I=_[S+1][D],z=_[S+1][D+1],V=_[S][D+1];(t>0||S!==0)&&(h.push(y,I,V),R+=3),(e>0||S!==r-1)&&(h.push(I,z,V),R+=3)}c.addGroup(f,R,0),f+=R}function b(v){const A=g,R=new ot,C=new E;let D=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const I=g;for(let z=0;z<=s;z++){const Y=z/s*l+o,X=Math.cos(Y),$=Math.sin(Y);C.x=S*$,C.y=m*y,C.z=S*X,u.push(C.x,C.y,C.z),d.push(0,y,0),R.x=X*.5+.5,R.y=$*.5*y+.5,p.push(R.x,R.y),g++}for(let z=0;z<s;z++){const V=A+z,Y=I+z;v===!0?h.push(Y,Y+1,V):h.push(Y+1,Y,V),D+=3}c.addGroup(f,D,v===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gs extends ei{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Gs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $r extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new E,v=new E,A=new E;for(let R=0;R<e.length;R+=3)p(e[R+0],b),p(e[R+1],v),p(e[R+2],A),l(b,v,A,M)}function l(M,b,v,A){const R=A+1,C=[];for(let D=0;D<=R;D++){C[D]=[];const S=M.clone().lerp(v,D/R),y=b.clone().lerp(v,D/R),I=R-D;for(let z=0;z<=I;z++)z===0&&D===R?C[D][z]=S:C[D][z]=S.clone().lerp(y,z/I)}for(let D=0;D<R;D++)for(let S=0;S<2*(R-D)-1;S++){const y=Math.floor(S/2);S%2===0?(d(C[D][y+1]),d(C[D+1][y]),d(C[D][y])):(d(C[D][y+1]),d(C[D+1][y+1]),d(C[D+1][y]))}}function c(M){const b=new E;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const M=new E;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const v=m(M)/2/Math.PI+.5,A=f(M)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const b=a[M+0],v=a[M+2],A=a[M+4],R=Math.max(b,v,A),C=Math.min(b,v,A);R>.9&&C<.1&&(b<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,b){const v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){const M=new E,b=new E,v=new E,A=new E,R=new ot,C=new ot,D=new ot;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),R.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),A.copy(M).add(b).add(v).divideScalar(3);const I=m(A);_(R,y+0,M,I),_(C,y+2,b,I),_(D,y+4,v,I)}}function _(M,b,v,A){A<0&&M.x===1&&(a[b]=M.x-1),v.x===0&&v.z===0&&(a[b]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.vertices,t.indices,t.radius,t.details)}}class Ws extends $r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,s=[],r=[],a=[],o=new E,l=new jt;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new E)}r[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vh extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ad extends vh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Sr=new E,Aa=new Qo,Ra=new Qo,Ca=new Qo;class tl extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Aa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ra.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Ca.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ra.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ca.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Rd(i,t){const e=1-i;return e*e*t}function Cd(i,t){return 2*(1-i)*i*t}function Pd(i,t){return i*i*t}function Ps(i,t,e,n){return Rd(i,t)+Cd(i,e)+Pd(i,n)}function Ld(i,t){const e=1-i;return e*e*e*t}function Dd(i,t){const e=1-i;return 3*e*e*i*t}function Id(i,t){return 3*(1-i)*i*i*t}function Ud(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Ld(i,t)+Dd(i,e)+Id(i,n)+Ud(i,s)}class Nd extends On{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,s.x,r.x,a.x,o.x),Ls(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fd extends On{constructor(t=new E,e=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new E){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ls(t,s.x,r.x,a.x,o.x),Ls(t,s.y,r.y,a.y,o.y),Ls(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Od extends On{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends On{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends On{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,s.x,r.x,a.x),Ps(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends On{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ps(t,s.x,r.x,a.x),Ps(t,s.y,r.y,a.y),Ps(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yl(o,l.x,c.x,h.x,u.x),Yl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Hd=Object.freeze({__proto__:null,ArcCurve:Ad,CatmullRomCurve3:tl,CubicBezierCurve:Nd,CubicBezierCurve3:Fd,EllipseCurve:vh,LineCurve:Od,LineCurve3:zd,QuadraticBezierCurve:Bd,QuadraticBezierCurve3:xh,SplineCurve:kd});class Yr extends $r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yr(t.radius,t.detail)}}class ni extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let b=0;b<c;b++){const v=b*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const b=M+c*f,v=M+c*(f+1),A=M+1+c*(f+1),R=M+1+c*f;p.push(b,v,R),p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class Kn extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new E,g=new ot;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let f=0;f<n;f++){const M=f+m,b=M,v=M+n+1,A=M+n+2,R=M+1;o.push(b,v,R),o.push(v,A,R)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fn extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new E,d=new E,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],b=f/n;let v=0;f===0&&a===0?v=.5/e:f===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const R=A/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+v,1-b),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const b=h[f][M+1],v=h[f][M],A=h[f+1][M],R=h[f+1][M+1];(f!==0||a>0)&&p.push(b,v,R),(f!==n-1||l<Math.PI)&&p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class el extends ye{constructor(t=new xh(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new E,l=new E,c=new ot;let h=new E;const u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),f()}function m(b){h=t.getPointAt(b/e,h);const v=a.normals[b],A=a.binormals[b];for(let R=0;R<=s;R++){const C=R/s*Math.PI*2,D=Math.sin(C),S=-Math.cos(C);l.x=S*v.x+D*A.x,l.y=S*v.y+D*A.y,l.z=S*v.z+D*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){const A=(s+1)*(b-1)+(v-1),R=(s+1)*b+(v-1),C=(s+1)*b+v,D=(s+1)*(b-1)+v;g.push(A,R,D),g.push(R,C,D)}}function M(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new el(new Hd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class xe extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vd extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gd extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kr extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wd extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pa=new jt,Kl=new E,jl=new E;class yh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zl=new jt,As=new E,La=new E;class qd extends yh{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),La.copy(n.position),La.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(La),n.updateMatrixWorld(),s.makeTranslation(-As.x,-As.y,-As.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,n.coordinateSystem,n.reversedDepth)}}class Xd extends Kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wh extends uh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $d extends yh{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Da extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new $d}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yd extends Kr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Kd extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Jl=new jt;class jd{constructor(t,e,n=0,s=1/0){this.ray=new Vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(t,e=!0,n=[]){return Uo(t,this,n,e),n.sort(Ql),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Uo(t[s],this,n,e);return n.sort(Ql),n}}function Ql(i,t){return i.distance-t.distance}function Uo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Uo(r[a],t,e,!0)}}class tc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Zd extends Ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ec(i,t,e,n){const s=Jd(n);switch(e){case th:return i*t;case Wo:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case $o:return i*t*4/s.components*s.byteLength;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(t,8)/4;case no:case so:return Math.max(i,8)*Math.max(t,8)/2;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mo:case Eo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jd(i){switch(i){case Sn:case jc:return{byteLength:1,components:1};case Is:case Zc:case Hs:return{byteLength:2,components:1};case Vo:case Go:return{byteLength:2,components:4};case Ti:case Ho:case yn:return{byteLength:4,components:1};case Jc:case Qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bo);function bh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$f=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_m=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Em=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:vf,clipping_planes_vertex:xf,color_fragment:yf,color_pars_fragment:wf,color_pars_vertex:bf,color_vertex:Sf,common:Mf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:If,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:$f,envmap_vertex:Of,fog_vertex:zf,fog_pars_vertex:Bf,fog_fragment:kf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:qf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Kf,lights_phong_fragment:jf,lights_phong_pars_fragment:Zf,lights_physical_fragment:Jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:_p,normal_fragment_begin:vp,normal_fragment_maps:xp,normal_pars_fragment:yp,normal_pars_vertex:wp,normal_vertex:bp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Pp,project_vertex:Lp,dithering_fragment:Dp,dithering_pars_fragment:Ip,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:zp,shadowmask_pars_fragment:Bp,skinbase_vertex:kp,skinning_pars_vertex:Hp,skinning_vertex:Vp,skinnormal_vertex:Gp,specularmap_fragment:Wp,specularmap_pars_fragment:qp,tonemapping_fragment:Xp,tonemapping_pars_fragment:$p,transmission_fragment:Yp,transmission_pars_fragment:Kp,uv_pars_fragment:jp,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:Qp,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:_m,meshmatcap_vert:vm,meshmatcap_frag:xm,meshnormal_vert:ym,meshnormal_frag:wm,meshphong_vert:bm,meshphong_frag:Sm,meshphysical_vert:Mm,meshphysical_frag:Em,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Lm,sprite_vert:Dm,sprite_frag:Im},lt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},_n={basic:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new St(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ve([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ve([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new St(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ve([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ve([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ve([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ve([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ve([lt.common,lt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ve([lt.lights,lt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};_n.physical={uniforms:Ve([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Mr={r:0,b:0,g:0},di=new sn,Um=new jt;function Nm(i,t,e,n,s,r,a){const o=new St(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1;const A=g(b);A===null?f(o,l):A&&A.isColor&&(f(A,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Xr)?(h===void 0&&(h=new Ot(new ri(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:us(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(v.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(di)),h.material.toneMapped=Jt.getTransfer(A.colorSpace)!==ne,(u!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ot(new ni(2,2),new Ke({name:"BackgroundMaterial",uniforms:us(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(A.colorSpace)!==ne,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(Mr,hh(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,v,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:_,addToRenderList:m,dispose:M}}function Fm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,I,z,V,Y){let X=!1;const $=u(V,z,I);r!==$&&(r=$,c(r.object)),X=p(y,V,z,Y),X&&g(y,V,z,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(y,I,z,V),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,z){const V=z.wireframe===!0;let Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let X=Y[I.id];X===void 0&&(X={},Y[I.id]=X);let $=X[V];return $===void 0&&($=d(l()),X[V]=$),$}function d(y){const I=[],z=[],V=[];for(let Y=0;Y<e;Y++)I[Y]=0,z[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:V,object:y,attributes:{},index:null}}function p(y,I,z,V){const Y=r.attributes,X=I.attributes;let $=0;const Q=z.getAttributes();for(const G in Q)if(Q[G].location>=0){const ft=Y[G];let Rt=X[G];if(Rt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Rt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Rt=y.instanceColor)),ft===void 0||ft.attribute!==Rt||Rt&&ft.data!==Rt.data)return!0;$++}return r.attributesNum!==$||r.index!==V}function g(y,I,z,V){const Y={},X=I.attributes;let $=0;const Q=z.getAttributes();for(const G in Q)if(Q[G].location>=0){let ft=X[G];ft===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));const Rt={};Rt.attribute=ft,ft&&ft.data&&(Rt.data=ft.data),Y[G]=Rt,$++}r.attributes=Y,r.attributesNum=$,r.index=V}function _(){const y=r.newAttributes;for(let I=0,z=y.length;I<z;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){const z=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;z[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),Y[y]!==I&&(i.vertexAttribDivisor(y,I),Y[y]=I)}function M(){const y=r.newAttributes,I=r.enabledAttributes;for(let z=0,V=I.length;z<V;z++)I[z]!==y[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function b(y,I,z,V,Y,X,$){$===!0?i.vertexAttribIPointer(y,I,z,Y,X):i.vertexAttribPointer(y,I,z,V,Y,X)}function v(y,I,z,V){_();const Y=V.attributes,X=z.getAttributes(),$=I.defaultAttributeValues;for(const Q in X){const G=X[Q];if(G.location>=0){let ct=Y[Q];if(ct===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),ct!==void 0){const ft=ct.normalized,Rt=ct.itemSize,Xt=t.get(ct);if(Xt===void 0)continue;const ce=Xt.buffer,fe=Xt.type,Qt=Xt.bytesPerElement,K=fe===i.INT||fe===i.UNSIGNED_INT||ct.gpuType===Ho;if(ct.isInterleavedBufferAttribute){const tt=ct.data,gt=tt.stride,Ft=ct.offset;if(tt.isInstancedInterleavedBuffer){for(let At=0;At<G.locationSize;At++)f(G.location+At,tt.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let At=0;At<G.locationSize;At++)m(G.location+At);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let At=0;At<G.locationSize;At++)b(G.location+At,Rt/G.locationSize,fe,ft,gt*Qt,(Ft+Rt/G.locationSize*At)*Qt,K)}else{if(ct.isInstancedBufferAttribute){for(let tt=0;tt<G.locationSize;tt++)f(G.location+tt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let tt=0;tt<G.locationSize;tt++)m(G.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let tt=0;tt<G.locationSize;tt++)b(G.location+tt,Rt/G.locationSize,fe,ft,Rt*Qt,Rt/G.locationSize*tt*Qt,K)}}else if($!==void 0){const ft=$[Q];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(G.location,ft);break;case 3:i.vertexAttrib3fv(G.location,ft);break;case 4:i.vertexAttrib4fv(G.location,ft);break;default:i.vertexAttrib1fv(G.location,ft)}}}}M()}function A(){D();for(const y in n){const I=n[y];for(const z in I){const V=I[z];for(const Y in V)h(V[Y].object),delete V[Y];delete I[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const z in I){const V=I[z];for(const Y in V)h(V[Y].object),delete V[Y];delete I[z]}delete n[y.id]}function C(y){for(const I in n){const z=n[I];if(z[y.id]===void 0)continue;const V=z[y.id];for(const Y in V)h(V[Y].object),delete V[Y];delete z[y.id]}}function D(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Om(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:A,maxSamples:R}}function Bm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new qn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,b=M*4;let v=f.clippingState||null;l.value=v,v=h(g,d,b,p);for(let A=0;A!==b;++A)v[A]=e[A];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function km(i){let t=new WeakMap;function e(a,o){return o===Qa?a.mapping=ls:o===to&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qa||o===to)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new _d(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ts=4,nc=[.125,.215,.35,.446,.526,.582],vi=20,Ia=new wh,ic=new St;let Ua=null,Na=0,Fa=0,Oa=!1;const gi=(1+Math.sqrt(5))/2,Ji=1/gi,sc=[new E(-gi,Ji,0),new E(gi,Ji,0),new E(-Ji,0,gi),new E(Ji,0,gi),new E(0,gi,-Ji),new E(0,gi,Ji),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Hm=new E;class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Hm}=r;Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Hs,format:pn,colorSpace:hs,depthBuffer:!1},s=ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(r)),this._blurMaterial=Gm(r,t,e)}return s}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s,r){const l=new en(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ic),u.toneMapping=Zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new Ge({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new Ot(new ri,_);let f=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,f=!0):(_.color.copy(ic),f=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const A=this._cubeSize;Er(s,v*A,b>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sc[(s-r-1)%sc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ot(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const f=[];let M=0;for(let C=0;C<vi;++C){const D=C/_,S=Math.exp(-D*D/2);f.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const v=this._sizeLods[s],A=3*v*(s>b-ts?s-b+ts:0),R=4*(this._cubeSize-v);Er(e,A,R,3*v,2*v),l.setRenderTarget(e),l.render(u,Ia)}}function Vm(i){const t=[],e=[],n=[];let s=i;const r=i-ts+1+nc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ts?l=nc[a-i+ts-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let R=0;R<p;R++){const C=R%3*2/3-1,D=R>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(S,_*g*R),b.set(d,m*g*R);const y=[R,R,R,R,R,R];v.set(y,f*g*R)}const A=new ye;A.setAttribute("position",new ae(M,_)),A.setAttribute("uv",new ae(b,m)),A.setAttribute("faceIndex",new ae(v,f)),t.push(A),s>ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ac(i,t,e){const n=new Ai(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gm(i,t,e){const n=new Float32Array(vi),s=new E(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function oc(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function lc(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qa||l===to,h=l===ls||l===cs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new rc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new rc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xm(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let b=0,v=M.length;b<v;b+=3){const A=M[b+0],R=M[b+1],C=M[b+2];d.push(A,R,R,C,C,A)}}else if(g!==void 0){const M=g.array;_=g.version;for(let b=0,v=M.length/3-1;b<v;b+=3){const A=b+0,R=b+1,C=b+2;d.push(A,R,R,C,C,A)}}else return;const m=new(rh(d)?ch:lh)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $m(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,t,e){const n=new WeakMap,s=new re;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=o.attributes.position.count*v,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*R*4*u),D=new ah(C,A,R,u);D.type=yn,D.needsUpdate=!0;const S=v*4;for(let I=0;I<u;I++){const z=f[I],V=M[I],Y=b[I],X=A*R*4*I;for(let $=0;$<z.count;$++){const Q=$*S;g===!0&&(s.fromBufferAttribute(z,$),C[X+Q+0]=s.x,C[X+Q+1]=s.y,C[X+Q+2]=s.z,C[X+Q+3]=0),_===!0&&(s.fromBufferAttribute(V,$),C[X+Q+4]=s.x,C[X+Q+5]=s.y,C[X+Q+6]=s.z,C[X+Q+7]=0),m===!0&&(s.fromBufferAttribute(Y,$),C[X+Q+8]=s.x,C[X+Q+9]=s.y,C[X+Q+10]=s.z,C[X+Q+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new ot(A,R)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Sh=new ze,cc=new gh(1,1),Mh=new ah,Eh=new td,Th=new dh,hc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=hc[s];if(r===void 0&&(r=new Float32Array(s),hc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jr(i,t){let e=uc[t];e===void 0&&(e=new Int32Array(t),uc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;pc.set(n),i.uniformMatrix2fv(this.addr,!1,pc),Ce(e,n)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;fc.set(n),i.uniformMatrix3fv(this.addr,!1,fc),Ce(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;dc.set(n),i.uniformMatrix4fv(this.addr,!1,dc),Ce(e,n)}}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cc.compareFunction=sh,r=cc):r=Sh,e.setTexture2D(t||r,s)}function fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Th,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mh,s)}function gg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Qm;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function _g(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){const e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function xg(i,t){const e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function yg(i,t){const e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){const e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bg(i,t){const e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sg(i,t){const e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mg(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Ag(i,t){i.uniform4iv(this.addr,t)}function Rg(i,t){i.uniform1uiv(this.addr,t)}function Cg(i,t){i.uniform2uiv(this.addr,t)}function Pg(i,t){i.uniform3uiv(this.addr,t)}function Lg(i,t){i.uniform4uiv(this.addr,t)}function Dg(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Sh,r[a])}function Ig(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Eh,r[a])}function Ug(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Th,r[a])}function Ng(i,t,e){const n=this.cache,s=t.length,r=jr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mh,r[a])}function Fg(i){switch(i){case 5126:return _g;case 35664:return vg;case 35665:return xg;case 35666:return yg;case 35674:return wg;case 35675:return bg;case 35676:return Sg;case 5124:case 35670:return Mg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class Bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function mc(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,s=n.length;for(za.lastIndex=0;;){const r=za.exec(n),a=za.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mc(e,c===void 0?new Og(o,i,t):new zg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Bg(o),mc(e,u)),e=u}}}class Or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function gc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Hg=37297;let Vg=0;function Gg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _c=new Ht;function Wg(i){Jt._getMatrix(_c,Jt.workingColorSpace,i);const t=`mat3( ${_c.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gg(i.getShaderSource(t),o)}else return r}function qg(i,t){const e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(i,t){let e;switch(t){case Ru:e="Linear";break;case Cu:e="Reinhard";break;case Pu:e="Cineon";break;case ko:e="ACESFilmic";break;case Du:e="AgX";break;case Iu:e="Neutral";break;case Lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new E;function $g(){Jt.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Kg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rs(i){return i!==""}function xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(i){return i.replace(Zg,Qg)}const Jg=new Map;function Qg(i,t){let e=Gt[t];if(e===void 0){const n=Jg.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return No(e)}const t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(i){return i.replace(t0,e0)}function e0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function r0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case Au:t="ENVMAP_BLENDING_ADD";break}return t}function a0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=n0(e),c=i0(e),h=s0(e),u=r0(e),d=a0(e),p=Yg(e),g=Kg(r),_=s.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),f.length>0&&(f+=`
`)):(m=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),f=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=No(a),a=xc(a,e),a=yc(a,e),o=No(o),o=xc(o,e),o=yc(o,e),a=wc(a),o=wc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=M+m+a,v=M+f+o,A=gc(s,s.VERTEX_SHADER,b),R=gc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(A)||"",Y=s.getShaderInfoLog(R)||"",X=z.trim(),$=V.trim(),Q=Y.trim();let G=!0,ct=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,R);else{const ft=vc(s,A,"vertex"),Rt=vc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ft+`
`+Rt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||Q==="")&&(ct=!1);ct&&(I.diagnostics={runnable:G,programLog:X,vertexShader:{log:$,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(A),s.deleteShader(R),D=new Or(s,_),S=jg(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Hg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let l0=0;class c0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new h0(t),e.set(t,n)),n}}class h0{constructor(t){this.id=l0++,this.code=t,this.usedTimes=0}}function u0(i,t,e,n,s,r,a){const o=new Ko,l=new c0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,I,z,V){const Y=z.fog,X=V.geometry,$=S.isMeshStandardMaterial?z.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),G=Q&&Q.mapping===Xr?Q.image.height:null,ct=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Rt=ft!==void 0?ft.length:0;let Xt=0;X.morphAttributes.position!==void 0&&(Xt=1),X.morphAttributes.normal!==void 0&&(Xt=2),X.morphAttributes.color!==void 0&&(Xt=3);let ce,fe,Qt,K;if(ct){const te=_n[ct];ce=te.vertexShader,fe=te.fragmentShader}else ce=S.vertexShader,fe=S.fragmentShader,l.update(S),Qt=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);const tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=V.isInstancedMesh===!0,At=V.isBatchedMesh===!0,Yt=!!S.map,Ue=!!S.matcap,P=!!Q,pe=!!S.aoMap,Bt=!!S.lightMap,Ut=!!S.bumpMap,xt=!!S.normalMap,me=!!S.displacementMap,yt=!!S.emissiveMap,Vt=!!S.metalnessMap,Pe=!!S.roughnessMap,Se=S.anisotropy>0,T=S.clearcoat>0,x=S.dispersion>0,B=S.iridescence>0,q=S.sheen>0,Z=S.transmission>0,W=Se&&!!S.anisotropyMap,Tt=T&&!!S.clearcoatMap,rt=T&&!!S.clearcoatNormalMap,wt=T&&!!S.clearcoatRoughnessMap,Mt=B&&!!S.iridescenceMap,it=B&&!!S.iridescenceThicknessMap,dt=q&&!!S.sheenColorMap,It=q&&!!S.sheenRoughnessMap,Et=!!S.specularMap,ht=!!S.specularColorMap,kt=!!S.specularIntensityMap,U=Z&&!!S.transmissionMap,st=Z&&!!S.thicknessMap,at=!!S.gradientMap,mt=!!S.alphaMap,et=S.alphaTest>0,j=!!S.alphaHash,vt=!!S.extensions;let zt=Zn;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(zt=i.toneMapping);const he={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:ce,fragmentShader:fe,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:At,batchingColor:At&&V._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&V.instanceColor!==null,instancingMorph:Ft&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:hs,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:Ue,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:G,aoMap:pe,lightMap:Bt,bumpMap:Ut,normalMap:xt,displacementMap:d&&me,emissiveMap:yt,normalMapObjectSpace:xt&&S.normalMapType===Ou,normalMapTangentSpace:xt&&S.normalMapType===ih,metalnessMap:Vt,roughnessMap:Pe,anisotropy:Se,anisotropyMap:W,clearcoat:T,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:wt,dispersion:x,iridescence:B,iridescenceMap:Mt,iridescenceThicknessMap:it,sheen:q,sheenColorMap:dt,sheenRoughnessMap:It,specularMap:Et,specularColorMap:ht,specularIntensityMap:kt,transmission:Z,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:S.transparent===!1&&S.blending===Mi&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:et,alphaHash:j,combine:S.combine,mapUv:Yt&&_(S.map.channel),aoMapUv:pe&&_(S.aoMap.channel),lightMapUv:Bt&&_(S.lightMap.channel),bumpMapUv:Ut&&_(S.bumpMap.channel),normalMapUv:xt&&_(S.normalMap.channel),displacementMapUv:me&&_(S.displacementMap.channel),emissiveMapUv:yt&&_(S.emissiveMap.channel),metalnessMapUv:Vt&&_(S.metalnessMap.channel),roughnessMapUv:Pe&&_(S.roughnessMap.channel),anisotropyMapUv:W&&_(S.anisotropyMap.channel),clearcoatMapUv:Tt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(S.sheenRoughnessMap.channel),specularMapUv:Et&&_(S.specularMap.channel),specularColorMapUv:ht&&_(S.specularColorMap.channel),specularIntensityMapUv:kt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:st&&_(S.thicknessMap.channel),alphaMapUv:mt&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xt||Se),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Yt||mt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ie,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(M(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let I;if(y){const z=_n[y];I=fd.clone(z.uniforms)}else I=S.uniforms;return I}function A(S,y){let I;for(let z=0,V=h.length;z<V;z++){const Y=h[z];if(Y.cacheKey===y){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new o0(i,y,S,r),h.push(I)),I}function R(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:D}}function d0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||f0),n.length>1&&n.sort(d||Sc),s.length>1&&s.sort(d||Sc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function p0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Mc,i.set(n,[a])):s>=r.length?(a=new Mc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function m0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new St};break;case"SpotLight":e={position:new E,direction:new E,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new E,halfWidth:new E,halfHeight:new E};break}return i[t.id]=e,e}}}function g0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let _0=0;function v0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x0(i){const t=new m0,e=g0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,r=new jt,a=new jt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,b=0,v=0,A=0,R=0,C=0;c.sort(v0);for(let S=0,y=c.length;S<y;S++){const I=c[S],z=I.color,V=I.intensity,Y=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],V);C++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,G=e.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=$,p++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(V),$.distance=Y,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[_]=$;const Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){const G=e.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=X,v++}_++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(z).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const Q=I.shadow,G=e.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[f]=$,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==M||D.numPointShadows!==b||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=M,D.numPointShadows=b,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=C,n.version=_0++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const b=c[f];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ec(i){const t=new x0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function y0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ec(i),t.set(s,[o])):r>=a.length?(o=new Ec(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S0(i,t,e){let n=new Zo;const s=new ot,r=new ot,a=new re,o=new Vd({depthPacking:Fu}),l=new Gd,c={},h=e.maxTextureSize,u={[ti]:Oe,[Oe]:ti,[Ie]:Ie},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:w0,fragmentShader:b0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let f=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(jn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const V=f!==Pn&&this.type===Pn,Y=f===Pn&&this.type!==Pn;for(let X=0,$=R.length;X<$;X++){const Q=R[X],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ct=G.getFrameExtents();if(s.multiply(ct),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,G.mapSize.y=r.y)),G.map===null||V===!0||Y===!0){const Rt=this.type!==Pn?{minFilter:nn,magFilter:nn}:{};G.map!==null&&G.map.dispose(),G.map=new Ai(s.x,s.y,Rt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ft=G.getViewportCount();for(let Rt=0;Rt<ft;Rt++){const Xt=G.getViewport(Rt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),z.viewport(a),G.updateMatrices(Q,Rt),n=G.getFrustum(),v(C,D,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Pn&&M(G,D),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,I)};function M(R,C){const D=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ai(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,p,_,null)}function b(R,C,D,S){let y=null;const I=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=y.uuid,V=C.uuid;let Y=c[z];Y===void 0&&(Y={},c[z]=Y);let X=Y[V];X===void 0&&(X=y.clone(),Y[V]=X,C.addEventListener("dispose",A)),y=X}if(y.visible=C.visible,y.wireframe=C.wireframe,S===Pn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=i.properties.get(y);z.light=D}return y}function v(R,C,D,S,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Pn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const V=t.update(R),Y=R.material;if(Array.isArray(Y)){const X=V.groups;for(let $=0,Q=X.length;$<Q;$++){const G=X[$],ct=Y[G.materialIndex];if(ct&&ct.visible){const ft=b(R,ct,S,y);R.onBeforeShadow(i,R,C,D,V,ft,G),i.renderBufferDirect(D,null,V,ft,R,G),R.onAfterShadow(i,R,C,D,V,ft,G)}}}else if(Y.visible){const X=b(R,Y,S,y);R.onBeforeShadow(i,R,C,D,V,X,null),i.renderBufferDirect(D,null,V,X,R,null),R.onAfterShadow(i,R,C,D,V,X,null)}}const z=R.children;for(let V=0,Y=z.length;V<Y;V++)v(z[V],C,D,S,y)}function A(R){R.target.removeEventListener("dispose",A);for(const D in c){const S=c[D],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const M0={[Xa]:$a,[Ya]:Za,[Ka]:Ja,[os]:ja,[$a]:Xa,[Za]:Ya,[Ja]:Ka,[ja]:os};function E0(i,t){function e(){let U=!1;const st=new re;let at=null;const mt=new re(0,0,0,0);return{setMask:function(et){at!==et&&!U&&(i.colorMask(et,et,et,et),at=et)},setLocked:function(et){U=et},setClear:function(et,j,vt,zt,he){he===!0&&(et*=zt,j*=zt,vt*=zt),st.set(et,j,vt,zt),mt.equals(st)===!1&&(i.clearColor(et,j,vt,zt),mt.copy(st))},reset:function(){U=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,mt=null,et=null;return{setReversed:function(j){if(st!==j){const vt=t.get("EXT_clip_control");j?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),st=j;const zt=et;et=null,this.setClear(zt)}},getReversed:function(){return st},setTest:function(j){j?tt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(j){at!==j&&!U&&(i.depthMask(j),at=j)},setFunc:function(j){if(st&&(j=M0[j]),mt!==j){switch(j){case Xa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=j}},setLocked:function(j){U=j},setClear:function(j){et!==j&&(st&&(j=1-j),i.clearDepth(j),et=j)},reset:function(){U=!1,at=null,mt=null,et=null,st=!1}}}function s(){let U=!1,st=null,at=null,mt=null,et=null,j=null,vt=null,zt=null,he=null;return{setTest:function(te){U||(te?tt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(te){st!==te&&!U&&(i.stencilMask(te),st=te)},setFunc:function(te,Mn,gn){(at!==te||mt!==Mn||et!==gn)&&(i.stencilFunc(te,Mn,gn),at=te,mt=Mn,et=gn)},setOp:function(te,Mn,gn){(j!==te||vt!==Mn||zt!==gn)&&(i.stencilOp(te,Mn,gn),j=te,vt=Mn,zt=gn)},setLocked:function(te){U=te},setClear:function(te){he!==te&&(i.clearStencil(te),he=te)},reset:function(){U=!1,st=null,at=null,mt=null,et=null,j=null,vt=null,zt=null,he=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,b=null,v=null,A=null,R=null,C=new St(0,0,0),D=0,S=!1,y=null,I=null,z=null,V=null,Y=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=Q>=2);let ct=null,ft={};const Rt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),ce=new re().fromArray(Rt),fe=new re().fromArray(Xt);function Qt(U,st,at,mt){const et=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<at;vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(st+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return j}const K={};K[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(os),Ut(!1),xt(_l),tt(i.CULL_FACE),pe(jn);function tt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ft(U,st){return u[U]!==st?(i.bindFramebuffer(U,st),u[U]=st,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function At(U,st){let at=p,mt=!1;if(U){at=d.get(st),at===void 0&&(at=[],d.set(st,at));const et=U.textures;if(at.length!==et.length||at[0]!==i.COLOR_ATTACHMENT0){for(let j=0,vt=et.length;j<vt;j++)at[j]=i.COLOR_ATTACHMENT0+j;at.length=et.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Yt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Ue={[_i]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};Ue[uu]=i.MIN,Ue[du]=i.MAX;const P={[fu]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[Eu]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,st,at,mt,et,j,vt,zt,he,te){if(U===jn){_===!0&&(gt(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),U!==lu){if(U!==m||te!==S){if((f!==_i||v!==_i)&&(i.blendEquation(i.FUNC_ADD),f=_i,v=_i),te)switch(U){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,b=null,A=null,R=null,C.set(0,0,0),D=0,m=U,S=te}return}et=et||st,j=j||at,vt=vt||mt,(st!==f||et!==v)&&(i.blendEquationSeparate(Ue[st],Ue[et]),f=st,v=et),(at!==M||mt!==b||j!==A||vt!==R)&&(i.blendFuncSeparate(P[at],P[mt],P[j],P[vt]),M=at,b=mt,A=j,R=vt),(zt.equals(C)===!1||he!==D)&&(i.blendColor(zt.r,zt.g,zt.b,he),C.copy(zt),D=he),m=U,S=!1}function Bt(U,st){U.side===Ie?gt(i.CULL_FACE):tt(i.CULL_FACE);let at=U.side===Oe;st&&(at=!at),Ut(at),U.blending===Mi&&U.transparent===!1?pe(jn):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const mt=U.stencilWrite;o.setTest(mt),mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function xt(U){U!==au?(tt(i.CULL_FACE),U!==I&&(U===_l?i.cullFace(i.BACK):U===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=U}function me(U){U!==z&&($&&i.lineWidth(U),z=U)}function yt(U,st,at){U?(tt(i.POLYGON_OFFSET_FILL),(V!==st||Y!==at)&&(i.polygonOffset(st,at),V=st,Y=at)):gt(i.POLYGON_OFFSET_FILL)}function Vt(U){U?tt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Pe(U){U===void 0&&(U=i.TEXTURE0+X-1),ct!==U&&(i.activeTexture(U),ct=U)}function Se(U,st,at){at===void 0&&(ct===null?at=i.TEXTURE0+X-1:at=ct);let mt=ft[at];mt===void 0&&(mt={type:void 0,texture:void 0},ft[at]=mt),(mt.type!==U||mt.texture!==st)&&(ct!==at&&(i.activeTexture(at),ct=at),i.bindTexture(U,st||K[U]),mt.type=U,mt.texture=st)}function T(){const U=ft[ct];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(U){ce.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function It(U){fe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),fe.copy(U))}function Et(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let mt=at.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(st,U.name),at.set(U,mt))}function ht(U,st){const mt=c.get(st).get(U);l.get(st)!==mt&&(i.uniformBlockBinding(st,mt,U.__bindingPointIndex),l.set(st,mt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,ft={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,b=null,v=null,A=null,R=null,C=new St(0,0,0),D=0,S=!1,y=null,I=null,z=null,V=null,Y=null,ce.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:gt,bindFramebuffer:Ft,drawBuffers:At,useProgram:Yt,setBlending:pe,setMaterial:Bt,setFlipSided:Ut,setCullFace:xt,setLineWidth:me,setPolygonOffset:yt,setScissorTest:Vt,activeTexture:Pe,bindTexture:Se,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:Mt,texImage3D:it,updateUBOMapping:Et,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:wt,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:W,compressedTexSubImage3D:Tt,scissor:dt,viewport:It,reset:kt}}function T0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):kr("canvas")}function _(T,x,B){let q=1;const Z=Se(T);if((Z.width>B||Z.height>B)&&(q=B/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const W=Math.floor(q*Z.width),Tt=Math.floor(q*Z.height);u===void 0&&(u=g(W,Tt));const rt=x?g(W,Tt):u;return rt.width=W,rt.height=Tt,rt.getContext("2d").drawImage(T,0,0,W,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+Tt+")."),rt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,B,q,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let W=x;if(x===i.RED&&(B===i.FLOAT&&(W=i.R32F),B===i.HALF_FLOAT&&(W=i.R16F),B===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.R8UI),B===i.UNSIGNED_SHORT&&(W=i.R16UI),B===i.UNSIGNED_INT&&(W=i.R32UI),B===i.BYTE&&(W=i.R8I),B===i.SHORT&&(W=i.R16I),B===i.INT&&(W=i.R32I)),x===i.RG&&(B===i.FLOAT&&(W=i.RG32F),B===i.HALF_FLOAT&&(W=i.RG16F),B===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.RG8UI),B===i.UNSIGNED_SHORT&&(W=i.RG16UI),B===i.UNSIGNED_INT&&(W=i.RG32UI),B===i.BYTE&&(W=i.RG8I),B===i.SHORT&&(W=i.RG16I),B===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.RGB8UI),B===i.UNSIGNED_SHORT&&(W=i.RGB16UI),B===i.UNSIGNED_INT&&(W=i.RGB32UI),B===i.BYTE&&(W=i.RGB8I),B===i.SHORT&&(W=i.RGB16I),B===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),B===i.UNSIGNED_INT&&(W=i.RGBA32UI),B===i.BYTE&&(W=i.RGBA8I),B===i.SHORT&&(W=i.RGBA16I),B===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){const Tt=Z?zr:Jt.getTransfer(q);B===i.FLOAT&&(W=i.RGBA32F),B===i.HALF_FLOAT&&(W=i.RGBA16F),B===i.UNSIGNED_BYTE&&(W=Tt===ne?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(T,x){let B;return T?x===null||x===Ti||x===Us?B=i.DEPTH24_STENCIL8:x===yn?B=i.DEPTH32F_STENCIL8:x===Is&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ti||x===Us?B=i.DEPTH_COMPONENT24:x===yn?B=i.DEPTH_COMPONENT32F:x===Is&&(B=i.DEPTH_COMPONENT16),B}function A(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==nn&&T.minFilter!==xn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function R(T){const x=T.target;x.removeEventListener("dispose",R),D(x),x.isVideoTexture&&h.delete(x)}function C(T){const x=T.target;x.removeEventListener("dispose",C),y(x)}function D(T){const x=n.get(T);if(x.__webglInit===void 0)return;const B=T.source,q=d.get(B);if(q){const Z=q[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(q).length===0&&d.delete(B)}n.remove(T)}function S(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const B=T.source,q=d.get(B);delete q[x.__cacheKey],a.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let Z=0;Z<x.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=T.textures;for(let q=0,Z=B.length;q<Z;q++){const W=n.get(B[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(B[q])}n.remove(T)}let I=0;function z(){I=0}function V(){const T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function Y(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const B=n.get(T);if(T.isVideoTexture&&Vt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){const q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,T,x);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function $(T,x){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){K(B,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Q(T,x){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){K(B,T,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function G(T,x){const B=n.get(T);if(T.version>0&&B.__version!==T.version){tt(B,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}const ct={[Ei]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},ft={[nn]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Rt={[zu]:i.NEVER,[Wu]:i.ALWAYS,[Bu]:i.LESS,[sh]:i.LEQUAL,[ku]:i.EQUAL,[Gu]:i.GEQUAL,[Hu]:i.GREATER,[Vu]:i.NOTEQUAL};function Xt(T,x){if(x.type===yn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===xn||x.magFilter===ea||x.magFilter===Zs||x.magFilter===yi||x.minFilter===xn||x.minFilter===ea||x.minFilter===Zs||x.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ct[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ct[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ct[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ft[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ft[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===nn||x.minFilter!==Zs&&x.minFilter!==yi||x.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ce(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",R));const q=x.source;let Z=d.get(q);Z===void 0&&(Z={},d.set(q,Z));const W=Y(x);if(W!==T.__cacheKey){Z[W]===void 0&&(Z[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[W].usedTimes++;const Tt=Z[T.__cacheKey];Tt!==void 0&&(Z[T.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(x)),T.__cacheKey=W,T.__webglTexture=Z[W].texture}return B}function fe(T,x,B){return Math.floor(Math.floor(T/B)/x)}function Qt(T,x,B,q){const W=T.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,q,x.data);else{W.sort((it,dt)=>it.start-dt.start);let Tt=0;for(let it=1;it<W.length;it++){const dt=W[Tt],It=W[it],Et=dt.start+dt.count,ht=fe(It.start,x.width,4),kt=fe(dt.start,x.width,4);It.start<=Et+1&&ht===kt&&fe(It.start+It.count-1,x.width,4)===ht?dt.count=Math.max(dt.count,It.start+It.count-dt.start):(++Tt,W[Tt]=It)}W.length=Tt+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Mt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let it=0,dt=W.length;it<dt;it++){const It=W[it],Et=Math.floor(It.start/4),ht=Math.ceil(It.count/4),kt=Et%x.width,U=Math.floor(Et/x.width),st=ht,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,kt,U,st,at,B,q,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function K(T,x,B){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);const Z=ce(T,x),W=x.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+B);const Tt=n.get(W);if(W.version!==Tt.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);const rt=Jt.getPrimaries(Jt.workingColorSpace),wt=x.colorSpace===Xn?null:Jt.getPrimaries(x.colorSpace),Mt=x.colorSpace===Xn||rt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let it=_(x.image,!1,s.maxTextureSize);it=Pe(x,it);const dt=r.convert(x.format,x.colorSpace),It=r.convert(x.type);let Et=b(x.internalFormat,dt,It,x.colorSpace,x.isVideoTexture);Xt(q,x);let ht;const kt=x.mipmaps,U=x.isVideoTexture!==!0,st=Tt.__version===void 0||Z===!0,at=W.dataReady,mt=A(x,it);if(x.isDepthTexture)Et=v(x.format===Fs,x.type),st&&(U?e.texStorage2D(i.TEXTURE_2D,1,Et,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Et,it.width,it.height,0,dt,It,null));else if(x.isDataTexture)if(kt.length>0){U&&st&&e.texStorage2D(i.TEXTURE_2D,mt,Et,kt[0].width,kt[0].height);for(let et=0,j=kt.length;et<j;et++)ht=kt[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,It,ht.data):e.texImage2D(i.TEXTURE_2D,et,Et,ht.width,ht.height,0,dt,It,ht.data);x.generateMipmaps=!1}else U?(st&&e.texStorage2D(i.TEXTURE_2D,mt,Et,it.width,it.height),at&&Qt(x,it,dt,It)):e.texImage2D(i.TEXTURE_2D,0,Et,it.width,it.height,0,dt,It,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Et,kt[0].width,kt[0].height,it.depth);for(let et=0,j=kt.length;et<j;et++)if(ht=kt[et],x.format!==pn)if(dt!==null)if(U){if(at)if(x.layerUpdates.size>0){const vt=ec(ht.width,ht.height,x.format,x.type);for(const zt of x.layerUpdates){const he=ht.data.subarray(zt*vt/ht.data.BYTES_PER_ELEMENT,(zt+1)*vt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,zt,ht.width,ht.height,1,dt,he)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,dt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Et,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,dt,It,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Et,ht.width,ht.height,it.depth,0,dt,It,ht.data)}else{U&&st&&e.texStorage2D(i.TEXTURE_2D,mt,Et,kt[0].width,kt[0].height);for(let et=0,j=kt.length;et<j;et++)ht=kt[et],x.format!==pn?dt!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Et,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,It,ht.data):e.texImage2D(i.TEXTURE_2D,et,Et,ht.width,ht.height,0,dt,It,ht.data)}else if(x.isDataArrayTexture)if(U){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Et,it.width,it.height,it.depth),at)if(x.layerUpdates.size>0){const et=ec(it.width,it.height,x.format,x.type);for(const j of x.layerUpdates){const vt=it.data.subarray(j*et/it.data.BYTES_PER_ELEMENT,(j+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,dt,It,vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,it.width,it.height,it.depth,0,dt,It,it.data);else if(x.isData3DTexture)U?(st&&e.texStorage3D(i.TEXTURE_3D,mt,Et,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,Et,it.width,it.height,it.depth,0,dt,It,it.data);else if(x.isFramebufferTexture){if(st)if(U)e.texStorage2D(i.TEXTURE_2D,mt,Et,it.width,it.height);else{let et=it.width,j=it.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Et,et,j,0,dt,It,null),et>>=1,j>>=1}}else if(kt.length>0){if(U&&st){const et=Se(kt[0]);e.texStorage2D(i.TEXTURE_2D,mt,Et,et.width,et.height)}for(let et=0,j=kt.length;et<j;et++)ht=kt[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,dt,It,ht):e.texImage2D(i.TEXTURE_2D,et,Et,dt,It,ht);x.generateMipmaps=!1}else if(U){if(st){const et=Se(it);e.texStorage2D(i.TEXTURE_2D,mt,Et,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,It,it)}else e.texImage2D(i.TEXTURE_2D,0,Et,dt,It,it);m(x)&&f(q),Tt.__version=W.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function tt(T,x,B){if(x.image.length!==6)return;const q=ce(T,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const W=n.get(Z);if(Z.version!==W.__version||q===!0){e.activeTexture(i.TEXTURE0+B);const Tt=Jt.getPrimaries(Jt.workingColorSpace),rt=x.colorSpace===Xn?null:Jt.getPrimaries(x.colorSpace),wt=x.colorSpace===Xn||Tt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Mt=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Mt&&!it?dt[j]=_(x.image[j],!0,s.maxCubemapSize):dt[j]=it?x.image[j].image:x.image[j],dt[j]=Pe(x,dt[j]);const It=dt[0],Et=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),kt=b(x.internalFormat,Et,ht,x.colorSpace),U=x.isVideoTexture!==!0,st=W.__version===void 0||q===!0,at=Z.dataReady;let mt=A(x,It);Xt(i.TEXTURE_CUBE_MAP,x);let et;if(Mt){U&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,kt,It.width,It.height);for(let j=0;j<6;j++){et=dt[j].mipmaps;for(let vt=0;vt<et.length;vt++){const zt=et[vt];x.format!==pn?Et!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,zt.width,zt.height,Et,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,kt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,zt.width,zt.height,Et,ht,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,kt,zt.width,zt.height,0,Et,ht,zt.data)}}}else{if(et=x.mipmaps,U&&st){et.length>0&&mt++;const j=Se(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,kt,j.width,j.height)}for(let j=0;j<6;j++)if(it){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Et,ht,dt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,dt[j].width,dt[j].height,0,Et,ht,dt[j].data);for(let vt=0;vt<et.length;vt++){const he=et[vt].image[j].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,he.width,he.height,Et,ht,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,kt,he.width,he.height,0,Et,ht,he.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ht,dt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,Et,ht,dt[j]);for(let vt=0;vt<et.length;vt++){const zt=et[vt];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,Et,ht,zt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,kt,Et,ht,zt.image[j])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),W.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function gt(T,x,B,q,Z,W){const Tt=r.convert(B.format,B.colorSpace),rt=r.convert(B.type),wt=b(B.internalFormat,Tt,rt,B.colorSpace),Mt=n.get(x),it=n.get(B);if(it.__renderTarget=x,!Mt.__hasExternalTextures){const dt=Math.max(1,x.width>>W),It=Math.max(1,x.height>>W);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,W,wt,dt,It,x.depth,0,Tt,rt,null):e.texImage2D(Z,W,wt,dt,It,0,Tt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,it.__webglTexture,0,me(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,it.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(T,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const q=x.depthTexture,Z=q&&q.isDepthTexture?q.type:null,W=v(x.stencilBuffer,Z),Tt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=me(x);yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,W,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,T)}else{const q=x.textures;for(let Z=0;Z<q.length;Z++){const W=q[Z],Tt=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),wt=b(W.internalFormat,Tt,rt,W.colorSpace),Mt=me(x);B&&yt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,wt,x.width,x.height):yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,wt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,wt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const Z=q.__webglTexture,W=me(x);if(x.depthTexture.format===Ns)yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(x.depthTexture.format===Fs)yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Yt(T){const x=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const q=T.texture.mipmaps;q&&q.length>0?At(x.__webglFramebuffer[0],T):At(x.__webglFramebuffer,T)}else if(B){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[q],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(T,x,B){const q=n.get(T);x!==void 0&&gt(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Yt(T)}function P(T){const x=T.texture,B=n.get(T),q=n.get(x);T.addEventListener("dispose",C);const Z=T.textures,W=T.isWebGLCubeRenderTarget===!0,Tt=Z.length>1;if(Tt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,a.memory.textures++),W){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let wt=0;wt<x.mipmaps.length;wt++)B.__webglFramebuffer[rt][wt]=i.createFramebuffer()}else B.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)B.__webglFramebuffer[rt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let rt=0,wt=Z.length;rt<wt;rt++){const Mt=n.get(Z[rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&yt(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const wt=Z[rt];B.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[rt]);const Mt=r.convert(wt.format,wt.colorSpace),it=r.convert(wt.type),dt=b(wt.internalFormat,Mt,it,wt.colorSpace,T.isXRRenderTarget===!0),It=me(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,B.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let wt=0;wt<x.mipmaps.length;wt++)gt(B.__webglFramebuffer[rt][wt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt);else gt(B.__webglFramebuffer[rt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,wt=Z.length;rt<wt;rt++){const Mt=Z[rt],it=n.get(Mt);let dt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),Xt(dt,Mt),gt(B.__webglFramebuffer,T,Mt,i.COLOR_ATTACHMENT0+rt,dt,0),m(Mt)&&f(dt)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(rt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,q.__webglTexture),Xt(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let wt=0;wt<x.mipmaps.length;wt++)gt(B.__webglFramebuffer[wt],T,x,i.COLOR_ATTACHMENT0,rt,wt);else gt(B.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,rt,0);m(x)&&f(rt),e.unbindTexture()}T.depthBuffer&&Yt(T)}function pe(T){const x=T.textures;for(let B=0,q=x.length;B<q;B++){const Z=x[B];if(m(Z)){const W=M(T),Tt=n.get(Z).__webglTexture;e.bindTexture(W,Tt),f(W),e.unbindTexture()}}}const Bt=[],Ut=[];function xt(T){if(T.samples>0){if(yt(T)===!1){const x=T.textures,B=T.width,q=T.height;let Z=i.COLOR_BUFFER_BIT;const W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(T),rt=x.length>1;if(rt)for(let Mt=0;Mt<x.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const wt=T.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<x.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);const it=n.get(x[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,B,q,0,0,B,q,Z,i.NEAREST),l===!0&&(Bt.length=0,Ut.length=0,Bt.push(i.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Bt.push(W),Ut.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Mt=0;Mt<x.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);const it=n.get(x[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function me(T){return Math.min(s.maxSamples,T.samples)}function yt(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Vt(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Pe(T,x){const B=T.colorSpace,q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==hs&&B!==Xn&&(Jt.getTransfer(B)===ne?(q!==pn||Z!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Se(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Ue,this.setupRenderTarget=P,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=yt}function A0(i,t){function e(n,s=Xn){let r;const a=Jt.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Hs)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===pn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===Dr||n===Ir||n===Ur||n===Nr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===yo||n===wo||n===bo||n===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===Eo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Ro||n===Co||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class P0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new _h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:R0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L0 extends Ri{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new P0,f={},M=e.getContextAttributes();let b=null,v=null;const A=[],R=[],C=new ot;let D=null;const S=new en;S.viewport=new re;const y=new en;y.viewport=new re;const I=[S,y],z=new Kd;let V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=A[K];return tt===void 0&&(tt=new Sa,A[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=A[K];return tt===void 0&&(tt=new Sa,A[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=A[K];return tt===void 0&&(tt=new Sa,A[K]=tt),tt.getHandSpace()};function X(K){const tt=R.indexOf(K.inputSource);if(tt===-1)return;const gt=A[tt];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||a),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<A.length;K++){const tt=R[K];tt!==null&&(R[K]=null,A[K].disconnect(tt))}V=null,Y=null,m.reset();for(const K in f)delete f[K];t.setRenderTarget(b),p=null,d=null,u=null,s=null,v=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ft=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=M.stencil?Fs:Ns,Ft=M.stencil?Us:Ti);const Yt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ai(d.textureWidth,d.textureHeight,{format:pn,type:Sn,depthTexture:new gh(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ai(p.framebufferWidth,p.framebufferHeight,{format:pn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let tt=0;tt<K.removed.length;tt++){const gt=K.removed[tt],Ft=R.indexOf(gt);Ft>=0&&(R[Ft]=null,A[Ft].disconnect(gt))}for(let tt=0;tt<K.added.length;tt++){const gt=K.added[tt];let Ft=R.indexOf(gt);if(Ft===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=R.length){R.push(gt),Ft=Yt;break}else if(R[Yt]===null){R[Yt]=gt,Ft=Yt;break}if(Ft===-1)break}const At=A[Ft];At&&At.connect(gt)}}const G=new E,ct=new E;function ft(K,tt,gt){G.setFromMatrixPosition(tt.matrixWorld),ct.setFromMatrixPosition(gt.matrixWorld);const Ft=G.distanceTo(ct),At=tt.projectionMatrix.elements,Yt=gt.projectionMatrix.elements,Ue=At[14]/(At[10]-1),P=At[14]/(At[10]+1),pe=(At[9]+1)/At[5],Bt=(At[9]-1)/At[5],Ut=(At[8]-1)/At[0],xt=(Yt[8]+1)/Yt[0],me=Ue*Ut,yt=Ue*xt,Vt=Ft/(-Ut+xt),Pe=Vt*-Ut;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Pe),K.translateZ(Vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Se=Ue+Vt,T=P+Vt,x=me-Pe,B=yt+(Ft-Pe),q=pe*P/T*Se,Z=Bt*P/T*Se;K.projectionMatrix.makePerspective(x,B,q,Z,Se,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Rt(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,gt=K.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),z.near=y.near=S.near=tt,z.far=y.far=S.far=gt,(V!==z.near||Y!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,Y=z.far),z.layers.mask=K.layers.mask|6,S.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;const Ft=K.parent,At=z.cameras;Rt(z,Ft);for(let Yt=0;Yt<At.length;Yt++)Rt(At[Yt],Ft);At.length===2?ft(z,S,y):z.projectionMatrix.copy(S.projectionMatrix),Xt(K,z,Ft)};function Xt(K,tt,gt){gt===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Do*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(K){return f[K]};let ce=null;function fe(K,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){const gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Ft=!1;gt.length!==z.cameras.length&&(z.cameras.length=0,Ft=!0);for(let P=0;P<gt.length;P++){const pe=gt[P];let Bt=null;if(p!==null)Bt=p.getViewport(pe);else{const xt=u.getViewSubImage(d,pe);Bt=xt.viewport,P===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let Ut=I[P];Ut===void 0&&(Ut=new en,Ut.layers.enable(P),Ut.viewport=new re,I[P]=Ut),Ut.matrix.fromArray(pe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(pe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),P===0&&(z.matrix.copy(Ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ft===!0&&z.cameras.push(Ut)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const P=u.getDepthInformation(gt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<gt.length;P++){const pe=gt[P].camera;if(pe){let Bt=f[pe];Bt||(Bt=new _h,f[pe]=Bt);const Ut=u.getCameraImage(pe);Bt.sourceTexture=Ut}}}}for(let gt=0;gt<A.length;gt++){const Ft=R[gt],At=A[gt];Ft!==null&&At!==void 0&&At.update(Ft,tt,c||a)}ce&&ce(K,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Qt=new bh;Qt.setAnimationLoop(fe),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}}const fi=new sn,D0=new jt;function I0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,hh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Oe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Oe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(fi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const v=b.program;n.uniformBlockBinding(M,v)}function c(M,b){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));const A=b.program;n.updateUBOMapping(M,A);const R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){const b=u();M.__bindingPointIndex=b;const v=i.createBuffer(),A=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const b=s[M.id],v=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,C=v.length;R<C;R++){const D=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,y=D.length;S<y;S++){const I=D[S];if(p(I,R,S,A)===!0){const z=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let Y=0;for(let X=0;X<V.length;X++){const $=V[X],Q=_($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+Y,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,Y),Y+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,b,v,A){const R=M.value,C=b+"_"+v;if(A[C]===void 0)return typeof R=="number"||typeof R=="boolean"?A[C]=R:A[C]=R.clone(),!0;{const D=A[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return A[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(M){const b=M.uniforms;let v=0;const A=16;for(let C=0,D=b.length;C<D;C++){const S=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,I=S.length;y<I;y++){const z=S[y],V=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,X=V.length;Y<X;Y++){const $=V[Y],Q=_($),G=v%A,ct=G%Q.boundary,ft=G+ct;v+=ct,ft!==0&&A-ft<Q.storage&&(v+=A-ft),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Q.storage}}}const R=v%A;return R>0&&(v+=A-R),M.__size=v,M.__cache={},this}function _(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){const b=M.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class N0{constructor(t={}){const{canvas:e=$u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Ae;let R=0,C=0,D=null,S=-1,y=null;const I=new re,z=new re;let V=null;const Y=new St(0);let X=0,$=e.width,Q=e.height,G=1,ct=null,ft=null;const Rt=new re(0,0,$,Q),Xt=new re(0,0,$,Q);let ce=!1;const fe=new Zo;let Qt=!1,K=!1;const tt=new jt,gt=new E,Ft=new re,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ue(){return D===null?G:1}let P=n;function pe(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bo}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){const N="webgl2";if(P=pe(N,w),P===null)throw pe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Bt,Ut,xt,me,yt,Vt,Pe,Se,T,x,B,q,Z,W,Tt,rt,wt,Mt,it,dt,It,Et,ht,kt;function U(){Bt=new qm(P),Bt.init(),Et=new A0(P,Bt),Ut=new zm(P,Bt,t,Et),xt=new E0(P,Bt),Ut.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),me=new Ym(P),yt=new d0,Vt=new T0(P,Bt,xt,yt,Ut,Et,me),Pe=new km(v),Se=new Wm(v),T=new Qd(P),ht=new Fm(P,T),x=new Xm(P,T,me,ht),B=new jm(P,x,T,me),it=new Km(P,Ut,Vt),rt=new Bm(yt),q=new u0(v,Pe,Se,Bt,Ut,ht,rt),Z=new I0(v,yt),W=new p0,Tt=new y0(Bt),Mt=new Nm(v,Pe,Se,xt,B,p,l),wt=new S0(v,B,Ut),kt=new U0(P,me,Ut,xt),dt=new Om(P,Bt,me),It=new $m(P,Bt,me),me.programs=q.programs,v.capabilities=Ut,v.extensions=Bt,v.properties=yt,v.renderLists=W,v.shadowMap=wt,v.state=xt,v.info=me}U();const st=new L0(v,P);this.xr=st,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize($,Q,!1))},this.getSize=function(w){return w.set($,Q)},this.setSize=function(w,N,k=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,Q=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),k===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set($*G,Q*G).floor()},this.setDrawingBufferSize=function(w,N,k){$=w,Q=N,G=k,e.width=Math.floor(w*k),e.height=Math.floor(N*k),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,N,k,H){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,N,k,H),xt.viewport(I.copy(Rt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Xt)},this.setScissor=function(w,N,k,H){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,N,k,H),xt.scissor(z.copy(Xt).multiplyScalar(G).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){xt.setScissorTest(ce=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,k=!0){let H=0;if(w){let F=!1;if(D!==null){const nt=D.texture.format;F=nt===$o||nt===Xo||nt===qo}if(F){const nt=D.texture.type,ut=nt===Sn||nt===Ti||nt===Is||nt===Us||nt===Vo||nt===Go,_t=Mt.getClearColor(),pt=Mt.getClearAlpha(),Dt=_t.r,Nt=_t.g,Ct=_t.b;ut?(g[0]=Dt,g[1]=Nt,g[2]=Ct,g[3]=pt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Dt,_[1]=Nt,_[2]=Ct,_[3]=pt,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),k&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Mt.dispose(),W.dispose(),Tt.dispose(),yt.dispose(),Pe.dispose(),Se.dispose(),B.dispose(),ht.dispose(),kt.dispose(),q.dispose(),st.dispose(),st.removeEventListener("sessionstart",gn),st.removeEventListener("sessionend",ul),ai.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=me.autoReset,N=wt.enabled,k=wt.autoUpdate,H=wt.needsUpdate,F=wt.type;U(),me.autoReset=w,wt.enabled=N,wt.autoUpdate=k,wt.needsUpdate=H,wt.type=F}function et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const N=w.target;N.removeEventListener("dispose",j),vt(N)}function vt(w){zt(w),yt.remove(w)}function zt(w){const N=yt.get(w).programs;N!==void 0&&(N.forEach(function(k){q.releaseProgram(k)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,k,H,F,nt){N===null&&(N=At);const ut=F.isMesh&&F.matrixWorld.determinant()<0,_t=tu(w,N,k,H,F);xt.setMaterial(H,ut);let pt=k.index,Dt=1;if(H.wireframe===!0){if(pt=x.getWireframeAttribute(k),pt===void 0)return;Dt=2}const Nt=k.drawRange,Ct=k.attributes.position;let $t=Nt.start*Dt,ee=(Nt.start+Nt.count)*Dt;nt!==null&&($t=Math.max($t,nt.start*Dt),ee=Math.min(ee,(nt.start+nt.count)*Dt)),pt!==null?($t=Math.max($t,0),ee=Math.min(ee,pt.count)):Ct!=null&&($t=Math.max($t,0),ee=Math.min(ee,Ct.count));const be=ee-$t;if(be<0||be===1/0)return;ht.setup(F,H,_t,k,pt);let ue,le=dt;if(pt!==null&&(ue=T.get(pt),le=It,le.setIndex(ue)),F.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*Ue()),le.setMode(P.LINES)):le.setMode(P.TRIANGLES);else if(F.isLine){let Lt=H.linewidth;Lt===void 0&&(Lt=1),xt.setLineWidth(Lt*Ue()),F.isLineSegments?le.setMode(P.LINES):F.isLineLoop?le.setMode(P.LINE_LOOP):le.setMode(P.LINE_STRIP)}else F.isPoints?le.setMode(P.POINTS):F.isSprite&&le.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Lt=F._multiDrawStarts,ge=F._multiDrawCounts,Zt=F._multiDrawCount,je=pt?T.get(pt).bytesPerElement:1,Ii=yt.get(H).currentProgram.getUniforms();for(let Ze=0;Ze<Zt;Ze++)Ii.setValue(P,"_gl_DrawID",Ze),le.render(Lt[Ze]/je,ge[Ze])}else if(F.isInstancedMesh)le.renderInstances($t,be,F.count);else if(k.isInstancedBufferGeometry){const Lt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ge=Math.min(k.instanceCount,Lt);le.renderInstances($t,be,ge)}else le.render($t,be)};function he(w,N,k){w.transparent===!0&&w.side===Ie&&w.forceSinglePass===!1?(w.side=Oe,w.needsUpdate=!0,js(w,N,k),w.side=ti,w.needsUpdate=!0,js(w,N,k),w.side=Ie):js(w,N,k)}this.compile=function(w,N,k=null){k===null&&(k=w),f=Tt.get(k),f.init(N),b.push(f),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const nt=F.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const _t=nt[ut];he(_t,k,F),H.add(_t)}else he(nt,k,F),H.add(nt)}),f=b.pop(),H},this.compileAsync=function(w,N,k=null){const H=this.compile(w,N,k);return new Promise(F=>{function nt(){if(H.forEach(function(ut){yt.get(ut).currentProgram.isReady()&&H.delete(ut)}),H.size===0){F(w);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let te=null;function Mn(w){te&&te(w)}function gn(){ai.stop()}function ul(){ai.start()}const ai=new bh;ai.setAnimationLoop(Mn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(w){te=w,st.setAnimationLoop(w),w===null?ai.stop():ai.start()},st.addEventListener("sessionstart",gn),st.addEventListener("sessionend",ul),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,N,D),f=Tt.get(w,b.length),f.init(N),b.push(f),tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),fe.setFromProjectionMatrix(tt,wn,N.reversedDepth),K=this.localClippingEnabled,Qt=rt.init(this.clippingPlanes,K),m=W.get(w,M.length),m.init(),M.push(m),st.enabled===!0&&st.isPresenting===!0){const nt=v.xr.getDepthSensingMesh();nt!==null&&Qr(nt,N,-1/0,v.sortObjects)}Qr(w,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,ft),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&Mt.addToRenderList(m,w),this.info.render.frame++,Qt===!0&&rt.beginShadows();const k=f.state.shadowsArray;wt.render(k,w,N),Qt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){const nt=N.cameras;if(F.length>0)for(let ut=0,_t=nt.length;ut<_t;ut++){const pt=nt[ut];fl(H,F,w,pt)}Yt&&Mt.render(w);for(let ut=0,_t=nt.length;ut<_t;ut++){const pt=nt[ut];dl(m,w,pt,pt.viewport)}}else F.length>0&&fl(H,F,w,N),Yt&&Mt.render(w),dl(m,w,N);D!==null&&C===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(v,w,N),ht.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],Qt===!0&&rt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Qr(w,N,k,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||fe.intersectsSprite(w)){H&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);const ut=B.update(w),_t=w.material;_t.visible&&m.push(w,ut,_t,k,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||fe.intersectsObject(w))){const ut=B.update(w),_t=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ft.copy(ut.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(_t)){const pt=ut.groups;for(let Dt=0,Nt=pt.length;Dt<Nt;Dt++){const Ct=pt[Dt],$t=_t[Ct.materialIndex];$t&&$t.visible&&m.push(w,ut,$t,k,Ft.z,Ct)}}else _t.visible&&m.push(w,ut,_t,k,Ft.z,null)}}const nt=w.children;for(let ut=0,_t=nt.length;ut<_t;ut++)Qr(nt[ut],N,k,H)}function dl(w,N,k,H){const F=w.opaque,nt=w.transmissive,ut=w.transparent;f.setupLightsView(k),Qt===!0&&rt.setGlobalState(v.clippingPlanes,k),H&&xt.viewport(I.copy(H)),F.length>0&&Ks(F,N,k),nt.length>0&&Ks(nt,N,k),ut.length>0&&Ks(ut,N,k),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function fl(w,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Ai(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Hs:Sn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[H.id],ut=H.viewport||I;nt.setSize(ut.z*v.transmissionResolutionScale,ut.w*v.transmissionResolutionScale);const _t=v.getRenderTarget(),pt=v.getActiveCubeFace(),Dt=v.getActiveMipmapLevel();v.setRenderTarget(nt),v.getClearColor(Y),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Mt.render(k);const Nt=v.toneMapping;v.toneMapping=Zn;const Ct=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),Qt===!0&&rt.setGlobalState(v.clippingPlanes,H),Ks(w,k,H),Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ee=0,be=N.length;ee<be;ee++){const ue=N[ee],le=ue.object,Lt=ue.geometry,ge=ue.material,Zt=ue.group;if(ge.side===Ie&&le.layers.test(H.layers)){const je=ge.side;ge.side=Oe,ge.needsUpdate=!0,pl(le,k,H,Lt,ge,Zt),ge.side=je,ge.needsUpdate=!0,$t=!0}}$t===!0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt))}v.setRenderTarget(_t,pt,Dt),v.setClearColor(Y,X),Ct!==void 0&&(H.viewport=Ct),v.toneMapping=Nt}function Ks(w,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,nt=w.length;F<nt;F++){const ut=w[F],_t=ut.object,pt=ut.geometry,Dt=ut.group;let Nt=ut.material;Nt.allowOverride===!0&&H!==null&&(Nt=H),_t.layers.test(k.layers)&&pl(_t,N,k,pt,Nt,Dt)}}function pl(w,N,k,H,F,nt){w.onBeforeRender(v,N,k,H,F,nt),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(v,N,k,H,w,nt),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=Oe,F.needsUpdate=!0,v.renderBufferDirect(k,N,H,F,w,nt),F.side=ti,F.needsUpdate=!0,v.renderBufferDirect(k,N,H,F,w,nt),F.side=Ie):v.renderBufferDirect(k,N,H,F,w,nt),w.onAfterRender(v,N,k,H,F,nt)}function js(w,N,k){N.isScene!==!0&&(N=At);const H=yt.get(w),F=f.state.lights,nt=f.state.shadowsArray,ut=F.state.version,_t=q.getParameters(w,F.state,nt,N,k),pt=q.getProgramCacheKey(_t);let Dt=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?Se:Pe).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",j),Dt=new Map,H.programs=Dt);let Nt=Dt.get(pt);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===ut)return gl(w,_t),Nt}else _t.uniforms=q.getUniforms(w),w.onBeforeCompile(_t,v),Nt=q.acquireProgram(_t,pt),Dt.set(pt,Nt),H.uniforms=_t.uniforms;const Ct=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),gl(w,_t),H.needsLights=nu(w),H.lightsStateVersion=ut,H.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Nt,H.uniformsList=null,Nt}function ml(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Or.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function gl(w,N){const k=yt.get(w);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function tu(w,N,k,H,F){N.isScene!==!0&&(N=At),Vt.resetTextureUnits();const nt=N.fog,ut=H.isMeshStandardMaterial?N.environment:null,_t=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:hs,pt=(H.isMeshStandardMaterial?Se:Pe).get(H.envMap||ut),Dt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Nt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!k.morphAttributes.position,$t=!!k.morphAttributes.normal,ee=!!k.morphAttributes.color;let be=Zn;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(be=v.toneMapping);const ue=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=ue!==void 0?ue.length:0,Lt=yt.get(H),ge=f.state.lights;if(Qt===!0&&(K===!0||w!==y)){const ke=w===y&&H.id===S;rt.setState(H,w,ke)}let Zt=!1;H.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ge.state.version||Lt.outputColorSpace!==_t||F.isBatchedMesh&&Lt.batching===!1||!F.isBatchedMesh&&Lt.batching===!0||F.isBatchedMesh&&Lt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Lt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Lt.instancing===!1||!F.isInstancedMesh&&Lt.instancing===!0||F.isSkinnedMesh&&Lt.skinning===!1||!F.isSkinnedMesh&&Lt.skinning===!0||F.isInstancedMesh&&Lt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Lt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Lt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Lt.instancingMorph===!1&&F.morphTexture!==null||Lt.envMap!==pt||H.fog===!0&&Lt.fog!==nt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Dt||Lt.vertexTangents!==Nt||Lt.morphTargets!==Ct||Lt.morphNormals!==$t||Lt.morphColors!==ee||Lt.toneMapping!==be||Lt.morphTargetsCount!==le)&&(Zt=!0):(Zt=!0,Lt.__version=H.version);let je=Lt.currentProgram;Zt===!0&&(je=js(H,N,F));let Ii=!1,Ze=!1,gs=!1;const _e=je.getUniforms(),rn=Lt.uniforms;if(xt.useProgram(je.program)&&(Ii=!0,Ze=!0,gs=!0),H.id!==S&&(S=H.id,Ze=!0),Ii||y!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(P,"projectionMatrix",w.projectionMatrix),_e.setValue(P,"viewMatrix",w.matrixWorldInverse);const qe=_e.map.cameraPosition;qe!==void 0&&qe.setValue(P,gt.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&_e.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_e.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,Ze=!0,gs=!0)}if(F.isSkinnedMesh){_e.setOptional(P,F,"bindMatrix"),_e.setOptional(P,F,"bindMatrixInverse");const ke=F.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(P,"boneTexture",ke.boneTexture,Vt))}F.isBatchedMesh&&(_e.setOptional(P,F,"batchingTexture"),_e.setValue(P,"batchingTexture",F._matricesTexture,Vt),_e.setOptional(P,F,"batchingIdTexture"),_e.setValue(P,"batchingIdTexture",F._indirectTexture,Vt),_e.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&_e.setValue(P,"batchingColorTexture",F._colorsTexture,Vt));const an=k.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&it.update(F,k,je),(Ze||Lt.receiveShadow!==F.receiveShadow)&&(Lt.receiveShadow=F.receiveShadow,_e.setValue(P,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(rn.envMap.value=pt,rn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(rn.envMapIntensity.value=N.environmentIntensity),Ze&&(_e.setValue(P,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&eu(rn,gs),nt&&H.fog===!0&&Z.refreshFogUniforms(rn,nt),Z.refreshMaterialUniforms(rn,H,G,Q,f.state.transmissionRenderTarget[w.id]),Or.upload(P,ml(Lt),rn,Vt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Or.upload(P,ml(Lt),rn,Vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_e.setValue(P,"center",F.center),_e.setValue(P,"modelViewMatrix",F.modelViewMatrix),_e.setValue(P,"normalMatrix",F.normalMatrix),_e.setValue(P,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const ke=H.uniformsGroups;for(let qe=0,ta=ke.length;qe<ta;qe++){const oi=ke[qe];kt.update(oi,je),kt.bind(oi,je)}}return je}function eu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function nu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,N,k){const H=yt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),yt.get(w.texture).__webglTexture=N,yt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const k=yt.get(w);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const iu=P.createFramebuffer();this.setRenderTarget=function(w,N=0,k=0){D=w,R=N,C=k;let H=!0,F=null,nt=!1,ut=!1;if(w){const pt=yt.get(w);if(pt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(pt.__hasExternalTextures)Vt.rebindTextures(w,yt.get(w.texture).__webglTexture,yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(pt.__boundDepthTexture!==Ct){if(Ct!==null&&yt.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}const Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ut=!0);const Nt=yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?F=Nt[N][k]:F=Nt[N],nt=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?F=yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?F=Nt[k]:F=Nt,I.copy(w.viewport),z.copy(w.scissor),V=w.scissorTest}else I.copy(Rt).multiplyScalar(G).floor(),z.copy(Xt).multiplyScalar(G).floor(),V=ce;if(k!==0&&(F=iu),xt.bindFramebuffer(P.FRAMEBUFFER,F)&&H&&xt.drawBuffers(w,F),xt.viewport(I),xt.scissor(z),xt.setScissorTest(V),nt){const pt=yt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,k)}else if(ut){const pt=N;for(let Dt=0;Dt<w.textures.length;Dt++){const Nt=yt.get(w.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Nt.__webglTexture,k,pt)}}else if(w!==null&&k!==0){const pt=yt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(w,N,k,H,F,nt,ut,_t=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){xt.bindFramebuffer(P.FRAMEBUFFER,pt);try{const Dt=w.textures[_t],Nt=Dt.format,Ct=Dt.type;if(!Ut.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&k>=0&&k<=w.height-F&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(N,k,H,F,Et.convert(Nt),Et.convert(Ct),nt))}finally{const Dt=D!==null?yt.get(D).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,N,k,H,F,nt,ut,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(N>=0&&N<=w.width-H&&k>=0&&k<=w.height-F){xt.bindFramebuffer(P.FRAMEBUFFER,pt);const Dt=w.textures[_t],Nt=Dt.format,Ct=Dt.type;if(!Ut.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$t),P.bufferData(P.PIXEL_PACK_BUFFER,nt.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(N,k,H,F,Et.convert(Nt),Et.convert(Ct),0);const ee=D!==null?yt.get(D).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,ee);const be=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Yu(P,be,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,nt),P.deleteBuffer($t),P.deleteSync(be),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,k=0){const H=Math.pow(2,-k),F=Math.floor(w.image.width*H),nt=Math.floor(w.image.height*H),ut=N!==null?N.x:0,_t=N!==null?N.y:0;Vt.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,ut,_t,F,nt),xt.unbindTexture()};const su=P.createFramebuffer(),ru=P.createFramebuffer();this.copyTextureToTexture=function(w,N,k=null,H=null,F=0,nt=null){nt===null&&(F!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=F,F=0):nt=0);let ut,_t,pt,Dt,Nt,Ct,$t,ee,be;const ue=w.isCompressedTexture?w.mipmaps[nt]:w.image;if(k!==null)ut=k.max.x-k.min.x,_t=k.max.y-k.min.y,pt=k.isBox3?k.max.z-k.min.z:1,Dt=k.min.x,Nt=k.min.y,Ct=k.isBox3?k.min.z:0;else{const an=Math.pow(2,-F);ut=Math.floor(ue.width*an),_t=Math.floor(ue.height*an),w.isDataArrayTexture?pt=ue.depth:w.isData3DTexture?pt=Math.floor(ue.depth*an):pt=1,Dt=0,Nt=0,Ct=0}H!==null?($t=H.x,ee=H.y,be=H.z):($t=0,ee=0,be=0);const le=Et.convert(N.format),Lt=Et.convert(N.type);let ge;N.isData3DTexture?(Vt.setTexture3D(N,0),ge=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Vt.setTexture2DArray(N,0),ge=P.TEXTURE_2D_ARRAY):(Vt.setTexture2D(N,0),ge=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const Zt=P.getParameter(P.UNPACK_ROW_LENGTH),je=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ii=P.getParameter(P.UNPACK_SKIP_PIXELS),Ze=P.getParameter(P.UNPACK_SKIP_ROWS),gs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ue.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ct);const _e=w.isDataArrayTexture||w.isData3DTexture,rn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const an=yt.get(w),ke=yt.get(N),qe=yt.get(an.__renderTarget),ta=yt.get(ke.__renderTarget);xt.bindFramebuffer(P.READ_FRAMEBUFFER,qe.__webglFramebuffer),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ta.__webglFramebuffer);for(let oi=0;oi<pt;oi++)_e&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(w).__webglTexture,F,Ct+oi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,nt,be+oi)),P.blitFramebuffer(Dt,Nt,ut,_t,$t,ee,ut,_t,P.DEPTH_BUFFER_BIT,P.NEAREST);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||yt.has(w)){const an=yt.get(w),ke=yt.get(N);xt.bindFramebuffer(P.READ_FRAMEBUFFER,su),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ru);for(let qe=0;qe<pt;qe++)_e?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,F,Ct+qe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,F),rn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.__webglTexture,nt,be+qe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,nt),F!==0?P.blitFramebuffer(Dt,Nt,ut,_t,$t,ee,ut,_t,P.COLOR_BUFFER_BIT,P.NEAREST):rn?P.copyTexSubImage3D(ge,nt,$t,ee,be+qe,Dt,Nt,ut,_t):P.copyTexSubImage2D(ge,nt,$t,ee,Dt,Nt,ut,_t);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else rn?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(ge,nt,$t,ee,be,ut,_t,pt,le,Lt,ue.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,nt,$t,ee,be,ut,_t,pt,le,ue.data):P.texSubImage3D(ge,nt,$t,ee,be,ut,_t,pt,le,Lt,ue):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,nt,$t,ee,ut,_t,le,Lt,ue.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,nt,$t,ee,ue.width,ue.height,le,ue.data):P.texSubImage2D(P.TEXTURE_2D,nt,$t,ee,ut,_t,le,Lt,ue);P.pixelStorei(P.UNPACK_ROW_LENGTH,Zt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,je),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ii),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gs),nt===0&&N.generateMipmaps&&P.generateMipmap(ge),xt.unbindTexture()},this.initRenderTarget=function(w){yt.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,xt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const Fo={"app.brand.water":"Jal Chakra","app.brand.waterSub":"Interactive 3D Water Cycle Lab","app.brand.solar":"Solar Explorer","app.brand.solarSub":"Interactive 3D Solar System","app.switchToSolar":"Solar Explorer","app.switchToWater":"Jal Chakra","app.fullscreen":"Fullscreen","app.exitFullscreen":"Exit fullscreen","app.help":"Help","app.about":"About the science","app.pause":"Pause","app.resume":"Resume","app.restart":"Restart","app.reset":"Reset","app.quality":"Quality","app.high":"High","app.low":"Low","app.language":"Language","app.close":"Close","app.next":"Next","app.previous":"Previous","app.finish":"Finish","app.exit":"Exit","app.loading":"Loading scene","app.loadingAssets":"Building terrain and materials…","app.loadingModels":"Preparing planets…","app.webglTitle":"3D could not start","app.webglBody":"This page needs WebGL. Try a recent version of Chrome, Firefox, Edge or Safari, and make sure hardware acceleration is switched on.","app.retry":"Try again","app.score":"Score","app.correct":"Correct","app.incorrect":"Not quite","app.correctYes":"Correct answer","app.explanation":"Why","app.tryAgain":"Try the quiz again","app.illustrative":"All numbers are illustrative teaching values, not a weather forecast.","app.sources":"Sources","app.aboutScience":"About the science","app.scienceNote":"Educational simplifications","app.keyboard":"Keyboard","app.keyboardHelp":"Space pause/play · R reset · F fullscreen · L change language · 1–5 pick a stage · Esc close panels","app.tour":"Guided tour","app.tourStep":"Step {n} of {total}","app.offlineNote":"Works offline after installation — no internet connection is used at run time.","app.stageLabels":"Stage labels","app.flowArrows":"Flow arrows","app.cameraReset":"Reset camera","app.speed":"Speed","app.time":"Model time","app.settings":"Scene settings","app.collapse":"Collapse panel","app.expand":"Open panel","app.menu":"Menu","app.sheet":"Controls","app.mobileViews":"Views","app.mobileData":"Data","app.home":"Switch lab","w.title":"Jal Chakra","w.subtitle":"Interactive 3D Water Cycle Lab","w.nav.explore":"Explore","w.nav.experiments":"Experiments","w.nav.quiz":"Quiz","w.nav.scene":"Explore","w.sec.conditions":"Weather conditions","w.sec.live":"Live measurements","w.panel.views":"Scene views","w.panel.controls":"Weather controls","w.panel.presets":"Scenario presets","w.panel.playback":"Playback","w.panel.dashboard":"Live dashboard","w.panel.budget":"Water budget","w.panel.rain":"Rain demonstration","w.view.overview":"Landscape overview","w.view.evaporation":"Lake evaporation","w.view.clouds":"Cloud formation","w.view.rain":"Rainfall","w.view.underground":"Underground water","w.view.cycle":"Complete cycle","w.view.overview.desc":"The whole valley: mountains, forest, river, lake, village and the ground beneath.","w.view.evaporation.desc":"Look across the lake as water vapour rises invisibly into the air.","w.view.clouds.desc":"Rise into the cooler air where vapour condenses into cloud droplets.","w.view.rain.desc":"Watch rain fall, run off the slopes and collect in the lake.","w.view.underground.desc":"Zoom into the soil cutaway: infiltration, the water table and groundwater.","w.view.cycle.desc":"Step back and see every pathway of the cycle at once.","w.ctrl.sunlight":"Sunlight intensity","w.ctrl.temperature":"Air temperature","w.ctrl.humidity":"Relative humidity","w.ctrl.wind":"Wind speed","w.ctrl.cooling":"Cloud-level cooling","w.ctrl.permeability":"Soil permeability","w.ctrl.sunlight.hint":"More sunlight heats the water and drives evaporation.","w.ctrl.temperature.hint":"Warm air can hold more vapour, so warm water evaporates faster.","w.ctrl.humidity.hint":"Humid air is already full of vapour, so evaporation slows down.","w.ctrl.cooling.hint":"Cooling moist air raises its saturation point — this is what makes clouds.","w.ctrl.wind.hint":"Wind carries vapour away and brings drier air to the surface.","w.ctrl.permeability.hint":"Sandy soil soaks up water; clay-rich soil lets it run off.","w.ctrl.coolingUnit":"°C below air temperature","w.ctrl.permeabilityUnit":"% (higher = more sandy)","w.ctrl.windUnit":"m/s","w.ctrl.evapPotential":"Evaporation potential","w.ctrl.saturation":"Cloud-level saturation","w.ctrl.supersaturated":"Air is supersaturated — condensation is running","w.ctrl.unsaturated":"Air is still below saturation — no condensation yet","w.ctrl.sunlightUnit":"%","w.preset.sunny":"Sunny day","w.preset.humid":"Humid day","w.preset.cooling":"Cooling clouds","w.preset.rainy":"Rainy day","w.preset.dry":"Dry spell","w.preset.sunny.desc":"Bright sun, dry air, light breeze. Strong evaporation.","w.preset.humid.desc":"Warm and sticky. Evaporation slows even though it is warm.","w.preset.cooling.desc":"Moist air is cooled at cloud level, so condensation begins.","w.preset.rainy.desc":"Clouds are full and the air is saturated. Steady rain.","w.preset.dry.desc":"Weeks without rain. Low humidity, low cloud water, thirsty soil.","w.presetApplied":"Scenario applied: {name}","w.play.speedHint":"1× = 2 model hours every second.","w.play.paused":"Paused","w.play.running":"Running","w.play.clockNote":"Model hours elapsed","w.rain.button":"Make it rain","w.rain.hint":"An educational precipitation scenario. It can only rain as much water as the cloud actually holds.","w.rain.notEnough":"Not enough cloud water yet ({cloud} units). Cool the air or wait for more condensation, then try again.","w.rain.started":"Rain demonstration started — using {cloud} units of cloud water.","w.rain.tooFast":"Let the demonstration finish before starting another.","w.dash.evaporation":"Evaporation rate","w.dash.rainfall":"Rainfall rate","w.dash.cloud":"Cloud water","w.dash.surface":"Surface water","w.dash.groundwater":"Groundwater","w.dash.soil":"Soil water","w.dash.vapour":"Atmospheric vapour","w.dash.runoff":"Runoff","w.dash.infiltration":"Infiltration","w.dash.units":"units/day","w.dash.cloudUnits":"units","w.dash.waterTable":"Water table depth","w.budget.title":"Where the 1000 units are","w.budget.total":"Total water","w.budget.conserved":"Conserved exactly","w.budget.surface":"Surface water","w.budget.vapour":"Vapour","w.budget.cloud":"Cloud water","w.budget.soil":"Soil water","w.budget.groundwater":"Groundwater","w.budget.land":"Water on land","w.budget.units":"units","w.stage.evaporation":"Evaporation","w.stage.transpiration":"Transpiration","w.stage.condensation":"Condensation","w.stage.precipitation":"Precipitation","w.stage.collection":"Collection","w.stage.runoff":"Runoff","w.stage.infiltration":"Infiltration","w.stage.groundwater":"Groundwater","w.stage.evaporation.text":"The Sun heats water in the lake, river and soil. Some water gains enough energy to become water vapour, an invisible gas, and rises into the air.","w.stage.transpiration.text":"Plants pull water up through their roots and release vapour through tiny pores in their leaves. Together with evaporation this is called evapotranspiration.","w.stage.condensation.text":"Warm moist air rises and cools. Cold air can hold less vapour, so the extra vapour condenses onto tiny dust and salt particles and becomes cloud droplets or ice crystals.","w.stage.precipitation.text":"Inside a cloud, droplets collide and grow. When they are heavy enough, gravity pulls them down as rain (or snow and hail in cold clouds).","w.stage.collection.text":"Water gathers again in the lake, river and soil, ready to be evaporated once more. This is why the same water keeps moving around the planet.","w.stage.runoff.text":"Rain that cannot soak in flows downhill over the surface as runoff, feeding streams, the river and finally the lake.","w.stage.infiltration.text":"Some rain soaks into the ground through pores between soil grains. How fast depends on the soil: sand is permeable, clay is not.","w.stage.groundwater.text":"Water that seeps deep enough collects in the spaces in rock and soil. This stored groundwater moves slowly and can return to the river and lake as discharge.","w.stage.vapourNote":"Water vapour is invisible. The rising dots are an educational visualisation, not something you could really see.","w.stage.flowNote":"Arrow sizes and particle density follow the actual transfer rates in the model.","w.tour.title":"Guided exhibition","w.tour.start":"Start tour","w.tour.s1.title":"1 · The whole valley","w.tour.s1.text":"This is a miniature catchment: mountains, forest, village, river, lake and the ground underneath. All the water you see is part of one budget of 1000 units.","w.tour.s2.title":"2 · Sunlight drives evaporation","w.tour.s2.text":"We turn the Sun up. Watch the evaporation rate in the dashboard rise, and invisible vapour particles lift off the lake.","w.tour.s3.title":"3 · Cooling makes clouds","w.tour.s3.text":"Warm moist air is cooled at cloud level. The air becomes supersaturated, vapour condenses into droplets, and the cloud thickens and darkens.","w.tour.s4.title":"4 · Rain, runoff and collection","w.tour.s4.text":"Once the cloud holds enough water, droplets grow and fall as rain. Water runs down the slopes into the river and lake.","w.tour.s5.title":"5 · Soil decides the path","w.tour.s5.text":"Now compare sandy and clay-rich soil. Permeable ground lets rain infiltrate to groundwater; impermeable ground sends it away as surface runoff.","w.tour.s6.title":"6 · Nothing is lost","w.tour.s6.text":"The water budget stays at 1000 units: every transfer is matched by a loss somewhere else. Take over the controls and try your own weather.","w.help.title":"How to explore","w.help.drag":"Drag to orbit, scroll or pinch to zoom, right-drag (or two fingers) to pan.","w.help.labels":"Click a stage label or arrow to fly there and read what happens.","w.help.sliders":"Change sunlight, temperature, humidity, wind, cooling or soil and watch the dashboard, the budget bar and the scene respond.","w.help.presets":"Presets set the real model conditions, not just the colours: reservoirs, weather and cloud water all change.","w.help.rain":"The rain button starts an educational precipitation scenario with the cloud water that actually exists.","w.help.experiments":"Experiments run the same model with two different settings and show the measured difference.","w.help.reset":"Reset restores the reservoirs, the weather, the camera and every control to the start.","w.help.keys":"Press Space to pause, R to reset, F for fullscreen, L to switch language, Esc to close panels.","w.exp.title":"Experiments","w.exp.intro":"Each experiment runs the real water-budget model twice — once for condition A and once for condition B — for {days} model days with the same starting reservoirs. Nothing here is invented; the numbers come from the simulation.","w.exp.run":"Run experiment","w.exp.running":"Running the model…","w.exp.condition":"Condition","w.exp.results":"Measured result","w.exp.conclusion":"What this shows","w.exp.repeat":"Run again","w.exp.sameStart":"Both runs start with the same 1000 units of water.","w.exp.hold":"Held constant","w.exp.1.title":"Sunlight: low vs high","w.exp.1.intro":"Same air temperature, humidity, wind and soil. Only the sunlight differs.","w.exp.1.a":"Weak sun (30%)","w.exp.1.b":"Strong sun (100%)","w.exp.1.c1":"Evaporated in 10 days","w.exp.1.c2":"Cloud water at the end","w.exp.1.c3":"Rain produced in 10 days","w.exp.1.conclusion":"Stronger sunlight delivers more energy to the lake surface, so more water molecules escape as vapour. The extra vapour can later condense and rain — sunlight therefore speeds up the whole cycle, not just the lake.","w.exp.2.title":"Dry air vs humid air","w.exp.2.intro":"Same temperature, sunlight, wind and soil. Only the relative humidity differs.","w.exp.2.a":"Dry air (35% humidity)","w.exp.2.b":"Humid air (85% humidity)","w.exp.2.c1":"Evaporated in 10 days","w.exp.2.c2":"Evaporation potential","w.exp.2.c3":"Cloud water at the end","w.exp.2.conclusion":"Humid air already holds a lot of vapour, so it has less room to take up more: evaporation is slower even at the same temperature. This is why wet clothes dry badly on a sticky day.","w.exp.3.title":"Permeable vs impermeable soil","w.exp.3.intro":"Identical rainfall and weather. Only the soil changes — sandy soil versus clay-rich soil.","w.exp.3.a":"Sandy soil (85% permeable)","w.exp.3.b":"Clay soil (15% permeable)","w.exp.3.c1":"Water infiltrated in 5 days","w.exp.3.c2":"Surface runoff in 5 days","w.exp.3.c3":"Groundwater at the end","w.exp.3.conclusion":"With the same rain, sandy ground lets far more water soak down to groundwater, while clay sends most of it running over the surface. More runoff means faster floods; more infiltration means more stored groundwater — and groundwater later feeds the river again.","w.exp.apply":"Apply these conditions in the scene","w.quiz.title":"Water cycle quiz","w.quiz.intro":"Five questions. Every answer comes with an explanation.","w.quiz.q1":"Water vapour in the air is…","w.quiz.q1.a0":"Visible as a thin white mist","w.quiz.q1.a1":"An invisible gas","w.quiz.q1.a2":"Exactly the same as cloud droplets","w.quiz.q1.e":"Water vapour is a colourless, invisible gas. What you can see in a cloud is not vapour but tiny liquid droplets or ice crystals that have already condensed.","w.quiz.q2":"Evaporation from a lake is fastest when the air is…","w.quiz.q2.a0":"Cold, calm and very humid","w.quiz.q2.a1":"Warm, sunny, dry and breezy","w.quiz.q2.a2":"Cold and raining hard","w.quiz.q2.a3":"Warm and already saturated","w.quiz.q2.e":"Warm water gives molecules more energy, dry air has room to accept vapour, and wind removes the humid layer just above the surface. All three speed evaporation up.","w.quiz.q3":"Clouds form mainly because…","w.quiz.q3.a0":"The air is cooled until vapour condenses on tiny particles","w.quiz.q3.a1":"Water vapour turns into invisible gas","w.quiz.q3.a2":"Rain falls upwards","w.quiz.q3.a3":"Clouds are made of smoke from the ground","w.quiz.q3.e":"Rising air expands and cools. Cold air can hold less vapour, so the surplus condenses onto dust, salt and other tiny particles and forms cloud droplets or ice crystals.","w.quiz.q4":"Two hills get exactly the same rain. One has clay soil, the other sand. Which one has more surface runoff?","w.quiz.q4.a0":"The sandy hill","w.quiz.q4.a1":"The clay hill","w.quiz.q4.a2":"Both the same","w.quiz.q4.e":"Clay has tiny, poorly connected pores, so water cannot infiltrate quickly. Most of it runs off the surface, while sandy soil soaks much of it in.","w.quiz.q5":"In this model, water that percolates down to groundwater…","w.quiz.q5.a0":"Disappears from the water budget","w.quiz.q5.a1":"Is stored and later returns to the surface as discharge, so the total stays 1000 units","w.quiz.q5.a2":"Turns permanently into rock","w.quiz.q5.e":"Groundwater is a store, not a sink. In the model it slowly discharges back to the lake and river, so the total water never changes — that is conservation of mass.","w.quiz.final.poor":"Keep exploring the scene — the stages will become clearer.","w.quiz.final.mid":"Good work. Try the experiments to see why the numbers change.","w.quiz.final.great":"Excellent — you understand the water budget!","w.about.p1":"This lab is a simplified, closed water-budget model. All water lives in six stores: surface water (lake and river), atmospheric vapour, cloud water, water lying on the land, soil water and groundwater. The starting total is exactly 1000 illustrative units and never changes.","w.about.p2":"Each fixed timestep moves water between the stores and clamps every transfer to the water actually available. Evaporation depends on the vapour-pressure deficit (how much vapour the air could still hold at the current temperature), on sunlight and on wind. Condensation happens only when moist air is cooled below its saturation point, so cooling is what makes clouds — not a timer.","w.about.p3":"Cloud water becomes rain only above a documented teaching threshold. When rain starts, the falling amount is drawn from cloud water, so the cloud can never rain more water than it holds.","w.about.p4":"Rain reaching the ground either infiltrates (depending on soil permeability) or runs off to the lake. Soil water percolates slowly into groundwater, and groundwater discharges back to the surface. Plants transpire soil water into the atmosphere.","w.about.p5":"The numbers are illustrative teaching units, not meteorological measurements, and this is not a weather forecast. The rates are chosen so that a Class 7–8 student can watch a full cycle in a couple of minutes of screen time.","w.about.src1":"USGS Water Science School — The Water Cycle","w.about.src2":"USGS — Interactive Water Cycle Diagram for Kids","w.about.src3":"NASA — Water Cycle overview","w.about.src4":"NASA GPM — The Water Cycle (education)","s.title":"Solar Explorer","s.subtitle":"Interactive 3D Solar System","s.nav.explore":"Explore","s.nav.compare":"Compare","s.nav.earthlab":"Earth Lab","s.nav.quiz":"Quiz","s.panel.planets":"Planets","s.panel.time":"Time controls","s.panel.motion":"Motion","s.panel.camera":"Camera","s.panel.info":"Selected body","s.ctrl.speed":"Playback speed","s.ctrl.speedUnit":"×","s.ctrl.baseRate":"1× = {days} Earth days each second","s.ctrl.rotation":"Axial rotation","s.ctrl.revolution":"Orbital revolution","s.ctrl.orbits":"Orbit paths","s.ctrl.labels":"Planet labels","s.ctrl.belt":"Asteroid belt","s.ctrl.pause":"Pause","s.ctrl.resume":"Play","s.ctrl.reset":"Reset simulation","s.ctrl.tilt":"Orbits are circular and compressed in distance — a documented simplification.","s.ctrl.scale":"Sizes are enlarged relative to distances so every planet stays visible. Nothing here is to scale.","s.ctrl.simTime":"Simulation time","s.ctrl.earthDays":"Earth days","s.ctrl.earthYears":"{years} Earth years","s.cam.overview":"Overview","s.cam.focus":"Planet focus","s.cam.earthmoon":"Earth–Moon","s.cam.size":"Size comparison","s.cam.reset":"Reset camera","s.body.sun":"Sun","s.body.mercury":"Mercury","s.body.venus":"Venus","s.body.earth":"Earth","s.body.moon":"Moon","s.body.mars":"Mars","s.body.jupiter":"Jupiter","s.body.saturn":"Saturn","s.body.uranus":"Uranus","s.body.neptune":"Neptune","s.type.star":"Star","s.type.terrestrial":"Rocky planet","s.type.gasgiant":"Gas giant","s.type.icegiant":"Ice giant","s.type.moon":"Natural satellite","s.fact.diameter":"Diameter","s.fact.diameterEarth":"{x} × Earth","s.fact.orbit":"Orbital period","s.fact.rotation":"Rotation period","s.fact.distance":"Distance from Sun","s.fact.tilt":"Axial tilt","s.fact.moons":"Known moons","s.fact.fact":"Did you know?","s.fact.earthYears":"{years} Earth years","s.fact.hours":"{hours} hours","s.fact.days":"{days} Earth days","s.fact.millionKm":"{km} million km","s.fact.retrograde":"retrograde (spins backwards)","s.fact.na":"—","s.fact.moonOrbit":"Orbits Earth every 27.3 days","s.focus":"Fly to {name}","s.selected":"Focus","s.sun.note":"The Sun is a star: a huge ball of hot gas that makes its own light. All planets shine only because they reflect sunlight.","s.sizeNote":"Diameters are drawn to true scale relative to each other. Jupiter is 11.2 times Earth's diameter.","s.scaleNote":"Distances are squeezed and planet sizes are enlarged so that everything fits on screen. Use Size comparison to see the real diameter ratios.","s.earth.title":"Earth Lab — day and night","s.earth.intro":"Drag the orange marker around the globe, or spin the Earth with the slider. The half facing the Sun is in daylight; the other half is in night.","s.earth.marker":"Marker longitude","s.earth.latitude":"Marker latitude","s.earth.spin":"Spin Earth","s.earth.reset":"Reset Earth","s.earth.play":"Rotate Earth","s.earth.state.day":"Daylight","s.earth.state.night":"Night","s.earth.state.twilight":"Sunrise or sunset","s.earth.localTime":"Local solar time","s.earth.sunAltitude":"Sun height above horizon","s.earth.seasonNote":"Seasons are caused by Earth's 23.4° axial tilt, not by its distance from the Sun. Distance changes are far too small to explain summer and winter.","s.earth.rotationNote":"Earth turns once on its axis in about 23 hours 56 minutes (a sidereal day), while the Sun appears to return every 24 hours (a solar day). The model uses the solar day for local time.","s.earth.hint":"Tip: press and drag anywhere on the globe to move the marker.","s.earth.backToSystem":"Back to the system","s.compare.title":"Compare planets","s.compare.intro":"Pick two planets. Diameters are drawn to the same scale, facts come from NASA fact sheets.","s.compare.first":"First planet","s.compare.second":"Second planet","s.compare.diameter":"Relative diameter","s.compare.ratio":"{a} is {ratio}× wider than {b}","s.compare.equal":"They are almost the same size.","s.compare.more":"Choose two different planets to compare.","s.compare.orbit":"Orbital period","s.compare.rotation":"Rotation period","s.compare.distance":"Distance from Sun","s.compare.tilt":"Axial tilt","s.compare.moons":"Known moons","s.compare.view3d":"Show real sizes in 3D","s.tour.title":"Guided exhibition","s.tour.start":"Start tour","s.tour.s1.title":"1 · The Sun and eight planets","s.tour.s1.text":"Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune all orbit the Sun. The Sun holds 99.8% of the mass of the solar system, and its gravity keeps every planet on its path.","s.tour.s2.title":"2 · Revolution","s.tour.s2.text":"Revolution is a planet's journey around the Sun. Inner planets move fastest: Mercury needs 88 Earth days, Neptune about 60,182. Watch the orbits here at high speed.","s.tour.s3.title":"3 · Rotation and day/night","s.tour.s3.text":"Earth turns on its tilted axis once a day. The Sun-facing half has day, the other half has night. Earth Lab lets you move a marker and watch the light change.","s.tour.s4.title":"4 · Earth and Jupiter","s.tour.s4.text":"Jupiter is 11.2 times wider than Earth and takes about 12 Earth years to go round the Sun, yet it spins once in under 10 hours. Compare them side by side.","s.tour.s5.title":"5 · Explore and test yourself","s.tour.s5.text":"Click any planet to read its verified facts, then open the quiz to check what you remember.","s.help.title":"How to explore","s.help.drag":"Drag to orbit the camera, scroll or pinch to zoom, right-drag (or two fingers) to pan.","s.help.click":"Click a planet or its name in the list to fly to it and read its facts.","s.help.speed":"The speed slider multiplies the simulation clock; pause freezes the clock without losing the position.","s.help.motion":"Switch rotation or revolution off to study each kind of motion separately.","s.help.labels":"Labels and orbit paths can be hidden for a cleaner view of the planet you are studying.","s.help.earth":"Earth Lab demonstrates day and night; drag the marker around the globe.","s.help.keys":"Press Space to pause, R to reset, F for fullscreen, L to switch language, Esc to close panels.","s.quiz.title":"Solar system quiz","s.quiz.intro":"Five questions with explanations and a final score.","s.quiz.q1":"Which planet is closest to the Sun?","s.quiz.q1.a0":"Venus","s.quiz.q1.a1":"Mercury","s.quiz.q1.a2":"Mars","s.quiz.q1.a3":"Earth","s.quiz.q1.e":"Mercury orbits at about 57.9 million km from the Sun, well inside Venus at 108.2 million km. Mercury is also the fastest planet, finishing an orbit in 88 Earth days.","s.quiz.q2":"Day and night on Earth are caused by…","s.quiz.q2.a0":"Earth moving closer to and further from the Sun","s.quiz.q2.a1":"Earth rotating on its axis","s.quiz.q2.a2":"The Moon's shadow","s.quiz.q2.a3":"Clouds covering the Sun","s.quiz.q2.e":"Earth turns once every 24 hours. The hemisphere facing the Sun is in daylight while the other is in darkness. Distance from the Sun causes seasons only very slightly — the axial tilt does the real work.","s.quiz.q3":"Compared with Earth, a planet much closer to the Sun has…","s.quiz.q3.a0":"A longer orbital period","s.quiz.q3.a1":"A shorter orbital period","s.quiz.q3.a2":"Exactly the same orbital period","s.quiz.q3.e":"Closer planets travel shorter paths and feel a stronger pull from the Sun, so they move faster and complete an orbit sooner: Mercury 88 days, Earth 365.25, Neptune 60,182.","s.quiz.q4":"Venus takes about 243 Earth days to rotate once. This means…","s.quiz.q4.a0":"Venus spins very fast","s.quiz.q4.a1":"Venus spins very slowly, and in the opposite direction to most planets","s.quiz.q4.a2":"Venus does not rotate at all","s.quiz.q4.e":"Venus turns extremely slowly and backwards (retrograde). Its sidereal rotation takes about 243 Earth days — longer than its 225-day year.","s.quiz.q5":"Which is the largest planet in the solar system?","s.quiz.q5.a0":"Saturn","s.quiz.q5.a1":"Neptune","s.quiz.q5.a2":"Jupiter","s.quiz.q5.a3":"Earth","s.quiz.q5.e":"Jupiter is about 142,984 km across, roughly 11.2 times Earth's diameter. Saturn is next at about 120,536 km across, but it is much less massive.","s.quiz.final.poor":"Visit a few planets and read their facts, then try again.","s.quiz.final.mid":"Nice work. Use Compare to look at the numbers more closely.","s.quiz.final.great":"Brilliant — you know your solar system!","s.about.p1":"This is a kinematic educational model. Each planet sits on a circular orbit; its angle grows with the simulation clock: angle = 360° × (days elapsed ÷ orbital period). Its axial spin uses the same idea with the rotation period.","s.about.p2":"Negative rotation periods mark retrograde spin: Venus rotates backwards with a period of about 243 Earth days, and Uranus is tipped almost on its side with a 97.8° tilt.","s.about.p3":"Simulation time starts at 0 Earth days. At 1× speed the clock advances a fixed number of Earth days per real second, and the slider multiplies that rate up to 100×. Pausing stops the clock, so the orbits continue from exactly the same angle when you resume.","s.about.p4":"Distances are strongly compressed and planets are drawn much larger than their true relative size, otherwise nothing would be visible. Orbit shapes are simplified to circles. The Size comparison mode shows the real diameter ratios. No gravity calculations are performed — the orbits are geometric paths, not an N-body simulation.","s.about.p5":"Planet facts (diameter, distances, orbital and rotation periods, axial tilt) come from NASA planetary fact sheets. Moon counts change as new moons are confirmed, so counts are labelled with their source date.","s.about.src1":"NASA Planetary Fact Sheet (NSSDC)","s.about.src2":"NASA Solar System Exploration — Planets","s.about.src3":"NASA — The Sun","s.about.src4":"NASA — Earth's Moon","s.about.moonNote":"Moon counts in NASA tables were Jupiter 95, Saturn 274, Uranus 28, Neptune 16 as of March 2025. New small moons are still being confirmed, so higher totals appear in newer lists."},F0={"app.brand.water":"जल चक्र","app.brand.waterSub":"इंटरैक्टिव 3D जल चक्र प्रयोगशाला","app.brand.solar":"सौर मंडल","app.brand.solarSub":"इंटरैक्टिव 3D सौर मंडल","app.switchToSolar":"सौर मंडल","app.switchToWater":"जल चक्र","app.fullscreen":"पूर्ण स्क्रीन","app.exitFullscreen":"पूर्ण स्क्रीन बंद करें","app.help":"सहायता","app.about":"विज्ञान के बारे में","app.pause":"रोकें","app.resume":"चलाएँ","app.restart":"फिर से शुरू","app.reset":"रीसेट","app.quality":"गुणवत्ता","app.high":"उच्च","app.low":"निम्न","app.language":"भाषा","app.close":"बंद करें","app.next":"आगे","app.previous":"पीछे","app.finish":"समाप्त","app.exit":"बाहर","app.loading":"दृश्य लोड हो रहा है","app.loadingAssets":"ज़मीन और सामग्री बन रही है…","app.loadingModels":"ग्रह तैयार हो रहे हैं…","app.webglTitle":"3D शुरू नहीं हो सका","app.webglBody":"इस पेज के लिए WebGL ज़रूरी है। Chrome, Firefox, Edge या Safari का नया संस्करण आज़माएँ और hardware acceleration चालू रखें।","app.retry":"फिर कोशिश करें","app.score":"स्कोर","app.correct":"सही","app.incorrect":"सही नहीं","app.correctYes":"सही उत्तर","app.explanation":"कारण","app.tryAgain":"क्विज़ फिर से करें","app.illustrative":"सभी संख्याएँ सिखाने के लिए हैं, यह मौसम का पूर्वानुमान नहीं है।","app.sources":"स्रोत","app.aboutScience":"विज्ञान के बारे में","app.scienceNote":"शैक्षिक सरलीकरण","app.keyboard":"कीबोर्ड","app.keyboardHelp":"Space रोकें/चलाएँ · R रीसेट · F पूर्ण स्क्रीन · L भाषा · 1–5 चरण · Esc बंद करें","app.tour":"निर्देशित यात्रा","app.tourStep":"चरण {n} / {total}","app.offlineNote":"इंस्टॉल के बाद बिना इंटरनेट चलता है।","app.stageLabels":"चरण नाम","app.flowArrows":"प्रवाह तीर","app.cameraReset":"कैमरा रीसेट","app.speed":"गति","app.time":"मॉडल समय","app.settings":"दृश्य सेटिंग","app.collapse":"पैनल छोटा करें","app.expand":"पैनल खोलें","app.menu":"मेन्यू","app.sheet":"नियंत्रण","app.mobileViews":"दृश्य","app.mobileData":"डेटा","app.home":"प्रयोगशाला बदलें","w.title":"जल चक्र","w.subtitle":"इंटरैक्टिव 3D जल चक्र प्रयोगशाला","w.nav.explore":"अन्वेषण","w.nav.experiments":"प्रयोग","w.nav.quiz":"क्विज़","w.nav.scene":"अन्वेषण","w.sec.conditions":"मौसम की स्थिति","w.sec.live":"लाइव माप","w.panel.views":"दृश्य","w.panel.controls":"मौसम नियंत्रण","w.panel.presets":"परिदृश्य","w.panel.playback":"प्लेबैक","w.panel.dashboard":"लाइव डैशबोर्ड","w.panel.budget":"जल बजट","w.panel.rain":"वर्षा प्रदर्शन","w.view.overview":"पूरा दृश्य","w.view.evaporation":"झील से वाष्पीकरण","w.view.clouds":"बादल बनना","w.view.rain":"वर्षा","w.view.underground":"भूमिगत जल","w.view.cycle":"पूरा चक्र","w.view.overview.desc":"पूरी घाटी: पहाड़, जंगल, नदी, झील, गाँव और ज़मीन के नीचे।","w.view.evaporation.desc":"झील के ऊपर से देखें कि अदृश्य जलवाष्प हवा में कैसे उठता है।","w.view.clouds.desc":"ठंडी हवा में जाएँ जहाँ वाष्प बादल की बूँदों में बदलता है।","w.view.rain.desc":"बारिश गिरती देखें, पानी ढलानों से बहकर झील में मिलता है।","w.view.underground.desc":"मिट्टी के कटाव में देखें: रिसाव, भूजल स्तर और भूमिगत जल।","w.view.cycle.desc":"पीछे हटकर एक साथ चक्र के सभी रास्ते देखें।","w.ctrl.sunlight":"सूर्य प्रकाश की तीव्रता","w.ctrl.temperature":"हवा का तापमान","w.ctrl.humidity":"सापेक्ष आर्द्रता","w.ctrl.wind":"हवा की गति","w.ctrl.cooling":"बादल स्तर पर ठंडक","w.ctrl.permeability":"मिट्टी की पारगम्यता","w.ctrl.sunlight.hint":"ज़्यादा धूप पानी को गर्म करके वाष्पीकरण बढ़ाती है।","w.ctrl.temperature.hint":"गर्म हवा में ज़्यादा वाष्प आ सकता है, इसलिए वाष्पीकरण तेज़ होता है।","w.ctrl.humidity.hint":"आर्द्र हवा में वाष्प भरा होता है, इसलिए वाष्पीकरण धीमा हो जाता है।","w.ctrl.cooling.hint":"नम हवा को ठंडा करने से संतृप्ति बढ़ती है — इसी से बादल बनते हैं।","w.ctrl.wind.hint":"हवा वाष्प को दूर ले जाती है और सतह पर सूखी हवा लाती है।","w.ctrl.permeability.hint":"रेतीली मिट्टी पानी सोखती है; चिकनी मिट्टी उसे बहा देती है।","w.ctrl.coolingUnit":"°C हवा के तापमान से नीचे","w.ctrl.permeabilityUnit":"% (ज़्यादा = ज़्यादा रेतीली)","w.ctrl.windUnit":"मी/से","w.ctrl.evapPotential":"वाष्पीकरण क्षमता","w.ctrl.saturation":"बादल स्तर पर संतृप्ति","w.ctrl.supersaturated":"हवा अति-संतृप्त है — संघनन हो रहा है","w.ctrl.unsaturated":"हवा अभी संतृप्त नहीं — संघनन नहीं हो रहा","w.ctrl.sunlightUnit":"%","w.preset.sunny":"धूप वाला दिन","w.preset.humid":"आर्द्र दिन","w.preset.cooling":"ठंडे बादल","w.preset.rainy":"बरसाती दिन","w.preset.dry":"सूखा दौर","w.preset.sunny.desc":"तेज़ धूप, सूखी हवा, हल्की हवा। तेज़ वाष्पीकरण।","w.preset.humid.desc":"गर्म और उमस भरा। गर्मी के बावजूद वाष्पीकरण धीमा।","w.preset.cooling.desc":"बादल स्तर पर नम हवा ठंडी होती है, संघनन शुरू।","w.preset.rainy.desc":"बादल भरे हैं और हवा संतृप्त है। लगातार बारिश।","w.preset.dry.desc":"कई हफ़्ते बिना बारिश। कम आर्द्रता, कम बादल, प्यासी मिट्टी।","w.presetApplied":"परिदृश्य लागू: {name}","w.play.speedHint":"1× = हर सेकंड 2 मॉडल घंटे।","w.play.paused":"रुका हुआ","w.play.running":"चल रहा है","w.play.clockNote":"बीते मॉडल घंटे","w.rain.button":"बारिश कराएँ","w.rain.hint":"यह एक शैक्षिक वर्षा प्रदर्शन है। उतनी ही बारिश हो सकती है जितना पानी बादल में है।","w.rain.notEnough":"बादल में अभी पर्याप्त पानी नहीं ({cloud} यूनिट)। हवा ठंडी करें या प्रतीक्षा करें, फिर कोशिश करें।","w.rain.started":"वर्षा प्रदर्शन शुरू — बादल के {cloud} यूनिट पानी का उपयोग।","w.rain.tooFast":"नया प्रदर्शन शुरू करने से पहले पिछला पूरा होने दें।","w.dash.evaporation":"वाष्पीकरण दर","w.dash.rainfall":"वर्षा दर","w.dash.cloud":"बादल का पानी","w.dash.surface":"सतही जल","w.dash.groundwater":"भूमिगत जल","w.dash.soil":"मिट्टी का पानी","w.dash.vapour":"वायुमंडलीय वाष्प","w.dash.runoff":"अपवाह","w.dash.infiltration":"रिसाव","w.dash.units":"यूनिट/दिन","w.dash.cloudUnits":"यूनिट","w.dash.waterTable":"भूजल स्तर की गहराई","w.budget.title":"1000 यूनिट कहाँ हैं","w.budget.total":"कुल जल","w.budget.conserved":"पूरी तरह संरक्षित","w.budget.surface":"सतही जल","w.budget.vapour":"वाष्प","w.budget.cloud":"बादल का पानी","w.budget.soil":"मिट्टी का पानी","w.budget.groundwater":"भूमिगत जल","w.budget.land":"ज़मीन पर पानी","w.budget.units":"यूनिट","w.stage.evaporation":"वाष्पीकरण","w.stage.transpiration":"वाष्पोत्सर्जन","w.stage.condensation":"संघनन","w.stage.precipitation":"वर्षण","w.stage.collection":"संग्रहण","w.stage.runoff":"अपवाह","w.stage.infiltration":"अंतःस्रवण","w.stage.groundwater":"भूमिगत जल","w.stage.evaporation.text":"सूरज झील, नदी और मिट्टी का पानी गर्म करता है। कुछ पानी ऊर्जा पाकर जलवाष्प बन जाता है — एक अदृश्य गैस — और हवा में ऊपर उठता है।","w.stage.transpiration.text":"पौधे जड़ों से पानी ऊपर खींचते हैं और पत्तियों के महीन छिद्रों से वाष्प छोड़ते हैं। वाष्पीकरण के साथ इसे वाष्पोत्सर्जन कहते हैं।","w.stage.condensation.text":"गर्म नम हवा ऊपर उठकर ठंडी होती है। ठंडी हवा कम वाष्प रख सकती है, इसलिए अतिरिक्त वाष्प धूल के महीन कणों पर जमकर बादल की बूँदें या बर्फ़ के क्रिस्टल बन जाता है।","w.stage.precipitation.text":"बादल में बूँदें टकराकर बड़ी होती हैं। जब वे भारी हो जाती हैं, तो गुरुत्वाकर्षण उन्हें बारिश (या ठंडे बादलों में हिम और ओले) के रूप में नीचे खींचता है।","w.stage.collection.text":"पानी फिर झील, नदी और मिट्टी में इकट्ठा हो जाता है, ताकि दोबारा वाष्प बन सके। इसीलिए वही पानी बार-बार पूरी पृथ्वी पर घूमता रहता है।","w.stage.runoff.text":"जो बारिश ज़मीन में नहीं समा पाती, वह सतह पर बहकर अपवाह बन जाती है और अंत में झील तक पहुँचती है।","w.stage.infiltration.text":"कुछ बारिश मिट्टी के कणों के बीच छिद्रों से ज़मीन में चली जाती है। इसकी गति मिट्टी पर निर्भर है: रेत पारगम्य है, चिकनी मिट्टी नहीं।","w.stage.groundwater.text":"दूर तक रिसा पानी चट्टानों और मिट्टी के बीच के रिक्त स्थानों में जमा होता है। यह भूजल धीरे चलता है और बाद में नदी-झील में लौट आता है।","w.stage.vapourNote":"जलवाष्प अदृश्य है। ऊपर उठते बिंदु केवल समझाने के लिए हैं, वास्तव में दिखाई नहीं देते।","w.stage.flowNote":"तीरों का आकार और कणों की संख्या मॉडल की वास्तविक दरों से जुड़ी है।","w.tour.title":"निर्देशित प्रदर्शनी","w.tour.start":"यात्रा शुरू करें","w.tour.s1.title":"1 · पूरी घाटी","w.tour.s1.text":"यह एक छोटा जलग्रहण क्षेत्र है: पहाड़, जंगल, गाँव, नदी, झील और नीचे की ज़मीन। यह सारा पानी एक ही बजट का हिस्सा है — 1000 यूनिट।","w.tour.s2.title":"2 · सूरज वाष्पीकरण चलाता है","w.tour.s2.text":"हम धूप बढ़ाते हैं। डैशबोर्ड में वाष्पीकरण दर बढ़ती देखें और झील से अदृश्य वाष्प उठते देखें।","w.tour.s3.title":"3 · ठंडक से बादल","w.tour.s3.text":"बादल स्तर पर गर्म नम हवा ठंडी होती है। हवा अति-संतृप्त हो जाती है, वाष्प बूँदों में बदलता है और बादल गहरा होता जाता है।","w.tour.s4.title":"4 · बारिश, अपवाह और संग्रहण","w.tour.s4.text":"जब बादल में पर्याप्त पानी होता है, बूँदें बड़ी होकर बारिश बन जाती हैं। पानी ढलानों से नदी और झील में पहुँचता है।","w.tour.s5.title":"5 · मिट्टी रास्ता तय करती है","w.tour.s5.text":"अब रेतीली और चिकनी मिट्टी की तुलना करें। पारगम्य ज़मीन बारिश को भूजल तक भेजती है; चिकनी मिट्टी उसे सतह पर बहा देती है।","w.tour.s6.title":"6 · कुछ भी खोता नहीं","w.tour.s6.text":"जल बजट 1000 यूनिट ही रहता है: जहाँ कहीं पानी बढ़ता है, वहाँ से उतना ही घटता भी है। अब नियंत्रण आपके हाथ में है।","w.help.title":"कैसे देखें","w.help.drag":"घुमाने के लिए खींचें, ज़ूम के लिए स्क्रॉल या पिंच करें, खिसकाने के लिए दाएँ-खींचें या दो उँगलियाँ।","w.help.labels":"किसी चरण के नाम या तीर पर क्लिक करें — वहाँ पहुँचकर व्याख्या पढ़ें।","w.help.sliders":"धूप, तापमान, आर्द्रता, हवा, ठंडक या मिट्टी बदलें और डैशबोर्ड, जल बजट व दृश्य को बदलते देखें।","w.help.presets":"परिदृश्य असली मॉडल बदलते हैं — भंडार, मौसम और बादल का पानी सब।","w.help.rain":"बारिश बटन उतने ही पानी से प्रदर्शन शुरू करता है जितना बादल में मौजूद है।","w.help.experiments":"प्रयोग एक ही मॉडल को दो अलग सेटिंग से चलाकर मापा अंतर दिखाते हैं।","w.help.reset":"रीसेट भंडार, मौसम, कैमरा और सभी नियंत्रण शुरुआती स्थिति में लौटा देता है।","w.help.keys":"Space रोकें, R रीसेट, F पूर्ण स्क्रीन, L भाषा, Esc पैनल बंद करें।","w.exp.title":"प्रयोग","w.exp.intro":"हर प्रयोग असली जल-बजट मॉडल को दो बार चलाता है — स्थिति A और स्थिति B — {days} मॉडल दिनों तक, समान शुरुआती भंडार के साथ। संख्याएँ सीधे सिमुलेशन से आती हैं।","w.exp.run":"प्रयोग चलाएँ","w.exp.running":"मॉडल चल रहा है…","w.exp.condition":"स्थिति","w.exp.results":"मापा परिणाम","w.exp.conclusion":"इससे क्या पता चलता है","w.exp.repeat":"फिर चलाएँ","w.exp.sameStart":"दोनों प्रयोग उसी 1000 यूनिट पानी से शुरू होते हैं।","w.exp.hold":"समान रखा गया","w.exp.1.title":"सूर्य प्रकाश: कम बनाम ज़्यादा","w.exp.1.intro":"तापमान, आर्द्रता, हवा और मिट्टी एक जैसी। केवल धूप अलग।","w.exp.1.a":"कम धूप (30%)","w.exp.1.b":"तेज़ धूप (100%)","w.exp.1.c1":"10 दिनों में वाष्पित पानी","w.exp.1.c2":"अंत में बादल का पानी","w.exp.1.c3":"10 दिनों में बारिश","w.exp.1.conclusion":"तेज़ धूप झील की सतह को ज़्यादा ऊर्जा देती है, इसलिए ज़्यादा अणु वाष्प बनकर उड़ते हैं। यह अतिरिक्त वाष्प बाद में संघनित होकर बारिश बन सकता है — यानी धूप पूरा चक्र तेज़ कर देती है।","w.exp.2.title":"सूखी बनाम आर्द्र हवा","w.exp.2.intro":"तापमान, धूप, हवा और मिट्टी एक जैसी। केवल सापेक्ष आर्द्रता अलग।","w.exp.2.a":"सूखी हवा (35% आर्द्रता)","w.exp.2.b":"आर्द्र हवा (85% आर्द्रता)","w.exp.2.c1":"10 दिनों में वाष्पित पानी","w.exp.2.c2":"वाष्पीकरण क्षमता","w.exp.2.c3":"अंत में बादल का पानी","w.exp.2.conclusion":"आर्द्र हवा में पहले से बहुत वाष्प है, इसलिए और वाष्प लेने की जगह कम है: उसी तापमान पर भी वाष्पीकरण धीमा होता है। इसीलिए उमस भरे दिन कपड़े ठीक से नहीं सूखते।","w.exp.3.title":"पारगम्य बनाम अपारगम्य मिट्टी","w.exp.3.intro":"बारिश और मौसम एक जैसे। केवल मिट्टी अलग — रेतीली बनाम चिकनी।","w.exp.3.a":"रेतीली मिट्टी (85% पारगम्य)","w.exp.3.b":"चिकनी मिट्टी (15% पारगम्य)","w.exp.3.c1":"5 दिनों में रिसा पानी","w.exp.3.c2":"5 दिनों में सतही अपवाह","w.exp.3.c3":"अंत में भूमिगत जल","w.exp.3.conclusion":"उतनी ही बारिश में रेतीली ज़मीन बहुत ज़्यादा पानी भूजल तक भेजती है, जबकि चिकनी मिट्टी का ज़्यादातर पानी सतह पर बह जाता है। ज़्यादा अपवाह का अर्थ है तेज़ बाढ़; ज़्यादा रिसाव का अर्थ है ज़्यादा संचित भूजल — जो बाद में नदी को फिर पानी देता है।","w.exp.apply":"ये स्थितियाँ दृश्य में लागू करें","w.quiz.title":"जल चक्र क्विज़","w.quiz.intro":"पाँच प्रश्न। हर उत्तर के साथ व्याख्या।","w.quiz.q1":"हवा में जलवाष्प…","w.quiz.q1.a0":"सफ़ेद धुंध के रूप में दिखता है","w.quiz.q1.a1":"एक अदृश्य गैस है","w.quiz.q1.a2":"बादल की बूँदों के बिल्कुल बराबर है","w.quiz.q1.e":"जलवाष्प रंगहीन और अदृश्य गैस है। बादल में जो दिखता है वह वाष्प नहीं, बल्कि पहले से संघनित महीन बूँदें या बर्फ़ के क्रिस्टल हैं।","w.quiz.q2":"झील से वाष्पीकरण तब सबसे तेज़ होता है जब हवा…","w.quiz.q2.a0":"ठंडी, शांत और बहुत आर्द्र हो","w.quiz.q2.a1":"गर्म, धूप वाली, सूखी और हल्की हवा वाली हो","w.quiz.q2.a2":"ठंडी हो और तेज़ बारिश हो रही हो","w.quiz.q2.a3":"गर्म और संतृप्त हो","w.quiz.q2.e":"गर्म पानी के अणुओं में ज़्यादा ऊर्जा होती है, सूखी हवा वाष्प ले सकती है, और हवा सतह के ऊपर की नम परत हटा देती है। तीनों मिलकर वाष्पीकरण तेज़ करते हैं।","w.quiz.q3":"बादल मुख्यतः इसलिए बनते हैं क्योंकि…","w.quiz.q3.a0":"हवा ठंडी होकर वाष्प महीन कणों पर संघनित होता है","w.quiz.q3.a1":"जलवाष्प अदृश्य गैस बन जाता है","w.quiz.q3.a2":"बारिश ऊपर की ओर गिरती है","w.quiz.q3.a3":"बादल ज़मीन के धुएँ से बनते हैं","w.quiz.q3.e":"ऊपर उठती हवा फैलकर ठंडी होती है। ठंडी हवा कम वाष्प रख सकती है, इसलिए अतिरिक्त वाष्प धूल, नमक आदि कणों पर संघनित होकर बूँदें या क्रिस्टल बनाता है।","w.quiz.q4":"दो पहाड़ियों पर बराबर बारिश होती है। एक की मिट्टी चिकनी, दूसरी रेतीली। किसमें सतही अपवाह ज़्यादा होगा?","w.quiz.q4.a0":"रेतीली पहाड़ी में","w.quiz.q4.a1":"चिकनी मिट्टी वाली पहाड़ी में","w.quiz.q4.a2":"दोनों में बराबर","w.quiz.q4.e":"चिकनी मिट्टी के छिद्र बहुत महीन और जुड़े हुए नहीं होते, इसलिए पानी जल्दी नहीं रिसता और सतह पर बह जाता है; रेतीली मिट्टी उसे सोख लेती है।","w.quiz.q5":"इस मॉडल में भूजल तक पहुँचा पानी…","w.quiz.q5.a0":"जल बजट से गायब हो जाता है","w.quiz.q5.a1":"जमा रहता है और बाद में सतह पर लौटता है, इसलिए कुल 1000 यूनिट रहता है","w.quiz.q5.a2":"हमेशा के लिए चट्टान बन जाता है","w.quiz.q5.e":"भूजल एक भंडार है, गायब होने की जगह नहीं। मॉडल में वह धीरे-धीरे झील-नदी में लौटता है, इसलिए कुल पानी कभी नहीं बदलता — यही द्रव्यमान संरक्षण है।","w.quiz.final.poor":"दृश्य को और देखें — चरण और साफ़ हो जाएँगे।","w.quiz.final.mid":"अच्छा काम! प्रयोग करके देखें कि संख्याएँ क्यों बदलती हैं।","w.quiz.final.great":"बहुत बढ़िया — आप जल बजट समझ गए!","w.about.p1":"यह एक सरल, बंद जल-बजट मॉडल है। सारा पानी छह भंडारों में रहता है: सतही जल (झील और नदी), वायुमंडलीय वाष्प, बादल का पानी, ज़मीन पर पड़ा पानी, मिट्टी का पानी और भूमिगत जल। शुरुआती कुल ठीक 1000 यूनिट है और कभी नहीं बदलता।","w.about.p2":"हर निश्चित समय-कदम भंडारों के बीच पानी भेजता है और हर स्थानांतरण उपलब्ध पानी तक सीमित रहता है। वाष्पीकरण वाष्प-दबाव की कमी (हवा अभी कितना वाष्प रख सकती है), धूप और हवा पर निर्भर है। संघनन तभी होता है जब नम हवा संतृप्ति से नीचे ठंडी हो — बादल ठंडक से बनते हैं, किसी टाइमर से नहीं।","w.about.p3":"बादल का पानी एक निश्चित शैक्षिक सीमा के बाद ही बारिश बनता है। बारिश शुरू होने पर गिरने वाली मात्रा बादल के पानी में से ही ली जाती है, इसलिए बादल में जितना पानी है उससे ज़्यादा बारिश नहीं हो सकती।","w.about.p4":"ज़मीन पर पहुँची बारिश या तो रिसती है (मिट्टी की पारगम्यता के अनुसार) या झील की ओर बहती है। मिट्टी का पानी धीरे-धीरे भूजल बनता है और भूजल सतह पर लौटता है। पौधे मिट्टी का पानी वाष्पोत्सर्जन से हवा में छोड़ते हैं।","w.about.p5":"संख्याएँ शैक्षिक यूनिट हैं, मौसम के माप नहीं, और यह पूर्वानुमान नहीं है। दरें इस तरह चुनी गई हैं कि कक्षा 7–8 का विद्यार्थी कुछ मिनटों में पूरा चक्र देख सके।","w.about.src1":"USGS जल विज्ञान विद्यालय — जल चक्र","w.about.src2":"USGS — बच्चों के लिए इंटरैक्टिव जल चक्र चित्र","w.about.src3":"NASA — जल चक्र","w.about.src4":"NASA GPM — जल चक्र (शिक्षा)","s.title":"सौर मंडल","s.subtitle":"इंटरैक्टिव 3D सौर मंडल","s.nav.explore":"अन्वेषण","s.nav.compare":"तुलना","s.nav.earthlab":"पृथ्वी लैब","s.nav.quiz":"क्विज़","s.panel.planets":"ग्रह","s.panel.time":"समय नियंत्रण","s.panel.motion":"गति","s.panel.camera":"कैमरा","s.panel.info":"चयनित पिंड","s.ctrl.speed":"प्लेबैक गति","s.ctrl.speedUnit":"×","s.ctrl.baseRate":"1× = हर सेकंड {days} पृथ्वी दिन","s.ctrl.rotation":"अक्षीय घूर्णन","s.ctrl.revolution":"कक्षीय परिक्रमण","s.ctrl.orbits":"कक्षा पथ","s.ctrl.labels":"ग्रह नाम","s.ctrl.belt":"क्षुद्रग्रह पट्टी","s.ctrl.pause":"रोकें","s.ctrl.resume":"चलाएँ","s.ctrl.reset":"सिमुलेशन रीसेट","s.ctrl.tilt":"कक्षाएँ गोल और दूरियाँ संकुचित हैं — यह एक बताया हुआ सरलीकरण है।","s.ctrl.scale":"दूरियों की तुलना में आकार बड़े किए गए हैं ताकि सभी ग्रह दिखें। यहाँ कुछ भी वास्तविक अनुपात में नहीं है।","s.ctrl.simTime":"सिमुलेशन समय","s.ctrl.earthDays":"पृथ्वी दिन","s.ctrl.earthYears":"{years} पृथ्वी वर्ष","s.cam.overview":"पूरा दृश्य","s.cam.focus":"ग्रह फोकस","s.cam.earthmoon":"पृथ्वी–चंद्रमा","s.cam.size":"आकार तुलना","s.cam.reset":"कैमरा रीसेट","s.body.sun":"सूर्य","s.body.mercury":"बुध","s.body.venus":"शुक्र","s.body.earth":"पृथ्वी","s.body.moon":"चंद्रमा","s.body.mars":"मंगल","s.body.jupiter":"बृहस्पति","s.body.saturn":"शनि","s.body.uranus":"अरुण","s.body.neptune":"वरुण","s.type.star":"तारा","s.type.terrestrial":"चट्टानी ग्रह","s.type.gasgiant":"गैस दानव","s.type.icegiant":"बर्फ़ीला दानव","s.type.moon":"प्राकृतिक उपग्रह","s.fact.diameter":"व्यास","s.fact.diameterEarth":"पृथ्वी का {x} गुना","s.fact.orbit":"कक्षीय अवधि","s.fact.rotation":"घूर्णन अवधि","s.fact.distance":"सूर्य से दूरी","s.fact.tilt":"अक्षीय झुकाव","s.fact.moons":"ज्ञात चंद्रमा","s.fact.fact":"क्या आप जानते हैं?","s.fact.earthYears":"{years} पृथ्वी वर्ष","s.fact.hours":"{hours} घंटे","s.fact.days":"{days} पृथ्वी दिन","s.fact.millionKm":"{km} मिलियन किमी","s.fact.retrograde":"प्रतिगामी (उलटी दिशा में घूमता है)","s.fact.na":"—","s.fact.moonOrbit":"हर 27.3 दिन में पृथ्वी की परिक्रमा","s.focus":"{name} पर जाएँ","s.selected":"केंद्र में","s.sun.note":"सूर्य एक तारा है: गर्म गैस का विशाल गोला जो स्वयं प्रकाश बनाता है। सभी ग्रह केवल सूर्य के प्रकाश के परावर्तन से चमकते हैं।","s.sizeNote":"व्यास एक-दूसरे के सापेक्ष असली अनुपात में हैं। बृहस्पति पृथ्वी के व्यास का 11.2 गुना है।","s.scaleNote":"दूरियाँ संकुचित और ग्रहों के आकार बड़े किए गए हैं ताकि सब स्क्रीन पर आ जाए। असली व्यास अनुपात के लिए आकार तुलना देखें।","s.earth.title":"पृथ्वी लैब — दिन और रात","s.earth.intro":"नारंगी चिह्न को ग्लोब पर खींचें, या स्लाइडर से पृथ्वी घुमाएँ। सूर्य की ओर वाला आधा भाग दिन में, दूसरा रात में।","s.earth.marker":"चिह्न का देशांतर","s.earth.latitude":"चिह्न का अक्षांश","s.earth.spin":"पृथ्वी घुमाएँ","s.earth.reset":"पृथ्वी रीसेट","s.earth.play":"पृथ्वी घुमाएँ","s.earth.state.day":"दिन","s.earth.state.night":"रात","s.earth.state.twilight":"सूर्योदय या सूर्यास्त","s.earth.localTime":"स्थानीय सौर समय","s.earth.sunAltitude":"क्षितिज से सूर्य की ऊँचाई","s.earth.seasonNote":"ऋतुएँ पृथ्वी के 23.4° अक्षीय झुकाव से बनती हैं, सूर्य से दूरी से नहीं। दूरी का अंतर इतना कम है कि गर्मी-सर्दी नहीं समझा सकता।","s.earth.rotationNote":"पृथ्वी अपने अक्ष पर लगभग 23 घंटे 56 मिनट में एक बार घूमती है (नाक्षत्र दिन), जबकि सूर्य हर 24 घंटे में उसी जगह दिखता है (सौर दिन)। स्थानीय समय के लिए मॉडल सौर दिन लेता है।","s.earth.hint":"सुझाव: ग्लोब पर कहीं भी दबाकर खींचें और चिह्न हिलाएँ।","s.earth.backToSystem":"सौर मंडल पर वापस","s.compare.title":"ग्रहों की तुलना","s.compare.intro":"दो ग्रह चुनें। व्यास एक ही पैमाने पर बनाए गए हैं, आँकड़े NASA fact sheets से।","s.compare.first":"पहला ग्रह","s.compare.second":"दूसरा ग्रह","s.compare.diameter":"सापेक्ष व्यास","s.compare.ratio":"{a}, {b} से {ratio} गुना चौड़ा है","s.compare.equal":"दोनों लगभग बराबर हैं।","s.compare.more":"तुलना के लिए दो अलग ग्रह चुनें।","s.compare.orbit":"कक्षीय अवधि","s.compare.rotation":"घूर्णन अवधि","s.compare.distance":"सूर्य से दूरी","s.compare.tilt":"अक्षीय झुकाव","s.compare.moons":"ज्ञात चंद्रमा","s.compare.view3d":"3D में असली आकार दिखाएँ","s.tour.title":"निर्देशित प्रदर्शनी","s.tour.start":"यात्रा शुरू करें","s.tour.s1.title":"1 · सूर्य और आठ ग्रह","s.tour.s1.text":"बुध, शुक्र, पृथ्वी, मंगल, बृहस्पति, शनि, अरुण और वरुण सब सूर्य की परिक्रमा करते हैं। सौर मंडल के कुल द्रव्यमान का 99.8% सूर्य में है, और उसी का गुरुत्व हर ग्रह को रास्ते पर रखता है।","s.tour.s2.title":"2 · परिक्रमण","s.tour.s2.text":"परिक्रमण यानी सूर्य के चारों ओर की यात्रा। अंदर के ग्रह तेज़ चलते हैं: बुध को 88 पृथ्वी दिन लगते हैं, वरुण को लगभग 60,182। यहाँ तेज़ गति पर कक्षाएँ देखें।","s.tour.s3.title":"3 · घूर्णन और दिन-रात","s.tour.s3.text":"पृथ्वी अपने झुके अक्ष पर दिन में एक बार घूमती है। सूर्य की ओर वाले आधे भाग में दिन, दूसरे में रात होती है। पृथ्वी लैब में चिह्न हिलाकर प्रकाश बदलते देखें।","s.tour.s4.title":"4 · पृथ्वी और बृहस्पति","s.tour.s4.text":"बृहस्पति पृथ्वी से 11.2 गुना चौड़ा है और सूर्य का चक्कर लगाने में लगभग 12 पृथ्वी वर्ष लेता है, फिर भी एक चक्कर 10 घंटे से कम में लगाता है। दोनों की तुलना करें।","s.tour.s5.title":"5 · अन्वेषण और परीक्षण","s.tour.s5.text":"किसी भी ग्रह पर क्लिक करके उसके सत्यापित तथ्य पढ़ें, फिर क्विज़ खोलकर याददाश्त जाँचें।","s.help.title":"कैसे देखें","s.help.drag":"कैमरा घुमाने के लिए खींचें, ज़ूम के लिए स्क्रॉल या पिंच करें, खिसकाने के लिए दाएँ-खींचें या दो उँगलियाँ।","s.help.click":"किसी ग्रह या सूची में उसके नाम पर क्लिक करें — वहाँ पहुँचकर तथ्य पढ़ें।","s.help.speed":"गति स्लाइडर सिमुलेशन घड़ी को गुणा करता है; रोकने पर घड़ी रुक जाती है और स्थिति नहीं खोती।","s.help.motion":"घूर्णन या परिक्रमण बंद करके हर गति अलग-अलग देखें।","s.help.labels":"नाम और कक्षा पथ छिपाकर साफ़ दृश्य पाएँ।","s.help.earth":"पृथ्वी लैब दिन-रात दिखाती है; चिह्न को ग्लोब पर खींचें।","s.help.keys":"Space रोकें, R रीसेट, F पूर्ण स्क्रीन, L भाषा, Esc पैनल बंद करें।","s.quiz.title":"सौर मंडल क्विज़","s.quiz.intro":"पाँच प्रश्न, व्याख्या और अंतिम स्कोर के साथ।","s.quiz.q1":"सूर्य के सबसे नज़दीक कौन-सा ग्रह है?","s.quiz.q1.a0":"शुक्र","s.quiz.q1.a1":"बुध","s.quiz.q1.a2":"मंगल","s.quiz.q1.a3":"पृथ्वी","s.quiz.q1.e":"बुध सूर्य से लगभग 57.9 मिलियन किमी दूर है, जबकि शुक्र 108.2 मिलियन किमी पर। बुध सबसे तेज़ भी है — एक परिक्रमा 88 पृथ्वी दिनों में।","s.quiz.q2":"पृथ्वी पर दिन-रात इसलिए होते हैं क्योंकि…","s.quiz.q2.a0":"पृथ्वी सूर्य के पास-दूर होती है","s.quiz.q2.a1":"पृथ्वी अपने अक्ष पर घूमती है","s.quiz.q2.a2":"चंद्रमा की छाया पड़ती है","s.quiz.q2.a3":"बादल सूरज को ढक लेते हैं","s.quiz.q2.e":"पृथ्वी हर 24 घंटे में एक बार घूमती है। सूर्य की ओर वाला गोलार्ध दिन में और दूसरा रात में रहता है। सूर्य से दूरी से ऋतुएँ बहुत थोड़ा प्रभावित होती हैं — असली कारण अक्षीय झुकाव है।","s.quiz.q3":"पृथ्वी की तुलना में सूर्य के बहुत नज़दीक वाले ग्रह की कक्षीय अवधि…","s.quiz.q3.a0":"लंबी होती है","s.quiz.q3.a1":"छोटी होती है","s.quiz.q3.a2":"बिल्कुल बराबर होती है","s.quiz.q3.e":"नज़दीक वाले ग्रह छोटा रास्ता तय करते हैं और सूर्य का खिंचाव ज़्यादा महसूस करते हैं, इसलिए तेज़ चलते हैं और जल्दी चक्कर पूरा करते हैं: बुध 88 दिन, पृथ्वी 365.25, वरुण 60,182।","s.quiz.q4":"शुक्र एक बार घूमने में लगभग 243 पृथ्वी दिन लेता है। इसका अर्थ है…","s.quiz.q4.a0":"शुक्र बहुत तेज़ घूमता है","s.quiz.q4.a1":"शुक्र बहुत धीरे और अधिकांश ग्रहों की उलटी दिशा में घूमता है","s.quiz.q4.a2":"शुक्र बिल्कुल नहीं घूमता","s.quiz.q4.e":"शुक्र बेहद धीरे और उलटी दिशा (प्रतिगामी) में घूमता है। इसका नाक्षत्र घूर्णन लगभग 243 पृथ्वी दिन लेता है — उसके 225 दिन के वर्ष से भी ज़्यादा।","s.quiz.q5":"सौर मंडल का सबसे बड़ा ग्रह कौन है?","s.quiz.q5.a0":"शनि","s.quiz.q5.a1":"वरुण","s.quiz.q5.a2":"बृहस्पति","s.quiz.q5.a3":"पृथ्वी","s.quiz.q5.e":"बृहस्पति लगभग 142,984 किमी चौड़ा है, यानी पृथ्वी के व्यास का करीब 11.2 गुना। इसके बाद शनि (लगभग 120,536 किमी) है, पर उसका द्रव्यमान बहुत कम है।","s.quiz.final.poor":"कुछ ग्रह देखकर उनके तथ्य पढ़ें, फिर दोबारा कोशिश करें।","s.quiz.final.mid":"अच्छा! तुलना वाले भाग में संख्याएँ ध्यान से देखें।","s.quiz.final.great":"शानदार — आप सौर मंडल अच्छी तरह जानते हैं!","s.about.p1":"यह एक गतिक (kinematic) शैक्षिक मॉडल है। हर ग्रह गोल कक्षा पर है; उसका कोण सिमुलेशन घड़ी के साथ बढ़ता है: कोण = 360° × (बीते दिन ÷ कक्षीय अवधि)। अक्षीय घूर्णन उसी तरह घूर्णन अवधि से निकलता है।","s.about.p2":"ऋणात्मक घूर्णन अवधि प्रतिगामी घूर्णन दिखाती है: शुक्र लगभग 243 पृथ्वी दिन में उलटी दिशा में घूमता है, और अरुण 97.8° झुकाव के साथ लगभग करवट लेटा है।","s.about.p3":"सिमुलेशन समय 0 पृथ्वी दिन से शुरू होता है। 1× गति पर घड़ी हर वास्तविक सेकंड में तय संख्या में पृथ्वी दिन बढ़ती है, और स्लाइडर उसे 100× तक बढ़ाता है। रोकने पर घड़ी रुकती है, इसलिए चलाने पर कक्षाएँ उसी कोण से आगे बढ़ती हैं।","s.about.p4":"दूरियाँ बहुत संकुचित हैं और ग्रह अपने असली आकार से बहुत बड़े बनाए गए हैं, वरना कुछ दिखता ही नहीं। कक्षाएँ गोल मानी गई हैं। आकार तुलना में असली व्यास अनुपात दिखता है। कोई गुरुत्व गणना नहीं होती — ये ज्यामितीय पथ हैं, N-body सिमुलेशन नहीं।","s.about.p5":"ग्रहों के तथ्य (व्यास, दूरी, कक्षीय व घूर्णन अवधि, अक्षीय झुकाव) NASA planetary fact sheets से हैं। नए चंद्रमा मिलने पर संख्या बदलती रहती है, इसलिए स्रोत की तिथि साथ दी गई है।","s.about.src1":"NASA ग्रह तथ्य पत्रक (NSSDC)","s.about.src2":"NASA सौर मंडल — ग्रह","s.about.src3":"NASA — सूर्य","s.about.src4":"NASA — पृथ्वी का चंद्रमा","s.about.moonNote":"NASA की तालिकाओं में मार्च 2025 तक चंद्रमा: बृहस्पति 95, शनि 274, अरुण 28, वरुण 16। नए छोटे चंद्रमा अभी भी मिल रहे हैं, इसलिए नई सूचियों में संख्या ज़्यादा दिखती है।"},Ah={en:Fo,hi:F0},Rh="jalchakra.lang";let ii="en";const Oo=new Set;function O0(){try{const i=localStorage.getItem(Rh);if(i==="en"||i==="hi")return i}catch{}return"en"}ii=O0();function L(i,t){let n=(Ah[ii]||Fo)[i];return n===void 0&&(n=Fo[i]),n===void 0?i:(t&&(n=String(n).replace(/\{(\w+)\}/g,(s,r)=>t[r]??"")),n)}function Ch(){return ii}function z0(i){if(!(!Ah[i]||i===ii)){ii=i;try{localStorage.setItem(Rh,i)}catch{}document.documentElement.lang=i,qs(document);for(const t of Oo)t(i)}}function il(i){return Oo.add(i),()=>Oo.delete(i)}function B0(){return z0(ii==="en"?"hi":"en"),ii}function qs(i=document){i.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=L(t.dataset.i18n)}),i.querySelectorAll("[data-i18n-title]").forEach(t=>{const e=L(t.dataset.i18nTitle);t.title=e,t.setAttribute("aria-label",e)}),i.querySelectorAll("[data-i18n-aria]").forEach(t=>{t.setAttribute("aria-label",L(t.dataset.i18nAria))}),i.querySelectorAll("[data-i18n-ph]").forEach(t=>{t.placeholder=L(t.dataset.i18nPh)})}document.documentElement.lang=ii;const O=(i,t=document)=>t.querySelector(i),Kt=(i,t=document)=>Array.from(t.querySelectorAll(i));let Ar=null;function Ye(i,t="info",e=4200){if(Ar||(Ar=O("#toast-host")),!Ar)return;const n=document.createElement("div");n.className="toast"+(t==="warn"?" is-warn":t==="error"?" is-error":""),n.textContent=i,Ar.appendChild(n);const s=()=>{n.classList.add("is-out"),setTimeout(()=>n.remove(),320)};return setTimeout(s,e),s}let wi=null;function sl(i,t,{onClose:e}={}){const n=O("#drawer"),s=O("#drawer-scrim"),r=O("#drawer-body");O("#drawer-title").textContent=i,r.innerHTML="",r.scrollTop=0,wi&&wi(),wi=null;const a=t(r);wi=typeof a=="function"?a:null,n.dataset.onClose="1",n._onClose=e||null,n.classList.remove("hidden"),s.classList.remove("hidden");const o=n.querySelector("button, [href], input, select, textarea");o&&o.focus({preventScroll:!0})}function Qn(){const i=O("#drawer"),t=O("#drawer-scrim");if(i.classList.add("hidden"),t.classList.add("hidden"),wi&&wi(),wi=null,i._onClose){const e=i._onClose;i._onClose=null,e()}}function Xs(){return!O("#drawer").classList.contains("hidden")}let bi=null;function rl(i,t,{onBuild:e}={}){const n=O("#modal"),s=O("#modal-scrim"),r=O("#modal-body");if(O("#modal-title").textContent=i,r.innerHTML=t,bi&&bi(),bi=null,e){const o=e(r);typeof o=="function"&&(bi=o)}n._onClose=null,n.classList.remove("hidden"),s.classList.remove("hidden"),r.scrollTop=0;const a=n.querySelector(".modal-head button");a&&a.focus({preventScroll:!0})}function Ds(){const i=O("#modal"),t=O("#modal-scrim");if(i.classList.add("hidden"),t.classList.add("hidden"),bi&&bi(),bi=null,i._onClose){const e=i._onClose;i._onClose=null,e()}}function al(){return!O("#modal").classList.contains("hidden")}function Ph(){const i=document;if(!i.fullscreenElement&&!i.webkitFullscreenElement){const t=i.documentElement,e=t.requestFullscreen||t.webkitRequestFullscreen;e&&e.call(t).catch(()=>Ye("Fullscreen is not available in this browser.","warn"))}else{const t=i.exitFullscreen||i.webkitExitFullscreen;t&&t.call(i).catch(()=>{})}}function Tc(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function ln(i){const t=Number(i.min||0),e=Number(i.max||100),n=Number(i.value),s=e===t?0:(n-t)/(e-t)*100;i.style.setProperty("--pct",s.toFixed(2)+"%")}function Si(i=document){i.querySelectorAll('input[type="range"]').forEach(ln)}function Pt(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function fs(i){let t=O("#sr-announcer");t||(t=document.createElement("div"),t.id="sr-announcer",t.className="sr-only",t.setAttribute("aria-live","polite"),document.body.appendChild(t)),t.textContent="",setTimeout(()=>{t.textContent=i},60)}const Ac={type:"change"},ol={type:"start"},Lh={type:"end"},Rr=new Vs,Rc=new qn,k0=Math.cos(70*Xu.DEG2RAD),Te=new E,Xe=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ba=1e-6;class H0 extends Zd{constructor(t,e=null){super(t,e),this.state=se.NONE,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:Yn.ROTATE,TWO:Yn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new mn,this._lastTargetPosition=new E,this._quat=new mn().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tc,this._sphericalDelta=new tc,this._scale=1,this._panOffset=new E,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new E,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G0.bind(this),this._onPointerDown=V0.bind(this),this._onPointerUp=W0.bind(this),this._onContextMenu=Z0.bind(this),this._onMouseWheel=$0.bind(this),this._onKeyDown=Y0.bind(this),this._onTouchStart=K0.bind(this),this._onTouchMove=j0.bind(this),this._onMouseDown=q0.bind(this),this._onMouseMove=X0.bind(this),this._interceptControlDown=J0.bind(this),this._interceptControlUp=Q0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ac),this.update(),this.state=se.NONE}update(t=null){const e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xe:n>Math.PI&&(n-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Te.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new E(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rr.origin.copy(this.object.position),Rr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rr.direction))<k0?this.object.lookAt(this.target):(Rc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rr.intersectPlane(Rc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ba||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ba||this._lastTargetPosition.distanceToSquared(this.target)>Ba?(this.dispatchEvent(Ac),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Te.copy(s).sub(this.target);let r=Te.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function V0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function G0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function W0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lh),this.state=se.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=se.DOLLY;break;case ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=se.ROTATE}break;case ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(ol)}function X0(i){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $0(i){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(i.preventDefault(),this.dispatchEvent(ol),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lh))}function Y0(i){this.enabled!==!1&&this._handleKeyDown(i)}function K0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Yn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=se.TOUCH_ROTATE;break;case Yn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case Yn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=se.TOUCH_DOLLY_PAN;break;case Yn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(ol)}function j0(i){switch(this._trackPointer(i),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=se.NONE}}function Z0(i){this.enabled!==!1&&i.preventDefault()}function J0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Q0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bt(i,t,e){return Math.min(e,Math.max(t,i))}function Wt(i,t,e){return i+(t-i)*e}function t_(i,t,e){return t===i?0:bt((e-i)/(t-i),0,1)}function $e(i,t,e){const n=t_(i,t,e);return n*n*(3-2*n)}function Dh(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function we(i=12345){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Cr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function e_(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Cr(e,n),c=Cr(e+1,n),h=Cr(e,n+1),u=Cr(e+1,n+1);return Wt(Wt(l,c,a),Wt(h,u,a),o)*2-1}function zo(i,t,e=4,n=2.05,s=.5){let r=0,a=1,o=0,l=i,c=t;for(let h=0;h<e;h++)r+=e_(l,c)*a,o+=a,a*=s,l*=n,c*=n;return r/o}function We(i,t=0){return Number(i).toLocaleString("en-IN",{minimumFractionDigits:t,maximumFractionDigits:t})}function n_(i,t=1){const e=Math.abs(i).toFixed(t);return(i>=0?"+":"−")+e}const Wr=Math.PI/180;function Ih(i){try{const t=new N0({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.outputColorSpace=Ae,t.toneMapping=ko,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=$c,t}catch(t){return console.error("WebGL renderer failed:",t),null}}function Uh(i=46,t=.1,e=2e3){return new en(i,1,t,e)}function Nh(i,t,e={}){const n=new H0(i,t);return n.enableDamping=!0,n.dampingFactor=.075,n.rotateSpeed=.72,n.zoomSpeed=.8,n.panSpeed=.7,n.minDistance=e.minDistance??2,n.maxDistance=e.maxDistance??140,n.maxPolarAngle=e.maxPolarAngle??Math.PI*.62,n.minPolarAngle=e.minPolarAngle??.05,n.screenSpacePanning=!1,n.touches={ONE:Yn.ROTATE,TWO:Yn.DOLLY_PAN},n}function Fh(i){const t=window.devicePixelRatio||1;return i==="low"?Math.min(t,1.25):Math.min(t,1.9)}function Oh(i,t,e,n){const s=()=>{const a=e.parentElement;if(!a)return;const o=Math.max(1,a.clientWidth),l=Math.max(1,a.clientHeight);i.setPixelRatio(Fh(n.current)),i.setSize(o,l,!1),t.aspect=o/l,t.updateProjectionMatrix()};s();const r=new ResizeObserver(s);return e.parentElement&&r.observe(e.parentElement),window.addEventListener("orientationchange",s),{apply:s,disconnect:()=>r.disconnect()}}function i_({update:i,render:t,isHidden:e}){let n=0,s=0,r=!0;const a={elapsed:0};function o(l){s=requestAnimationFrame(o),n||(n=l);const c=bt((l-n)/1e3,0,.1);n=l,!(document.hidden||e&&e())&&(a.elapsed+=c,i(c,a.elapsed))}return s=requestAnimationFrame(o),{stop(){r=!1,cancelAnimationFrame(s)},resume(){r||(r=!0,n=0,s=requestAnimationFrame(o))},get elapsed(){return a.elapsed}}}const s_={},ks=1e3,r_=12,a_=1/r_,ss=1/48,Cc=120,Pc=240,o_=.62,Lc=.55;function zh(){return{surface:560,vapour:60,cloud:18,land:0,soil:170,groundwater:192}}const l_={sunlight:[0,100],temperature:[5,40],humidity:[20,98],wind:[0,14],cooling:[0,16],permeability:[5,95]},c_={sunlight:85,temperature:28,humidity:55,wind:3,cooling:12,permeability:55};function Dc(i){return 6.112*Math.exp(17.62*i/(243.12+i))}const h_=320;function Bh(i,t){const e=bt(t/100,0,1),n=bt(i/h_,0,1);return bt(e+(1-e)*.55*n,0,.995)}function u_(i,t,e,n){const s=t-n;return Bh(i,e)*Dc(t)/Dc(s)}class kh{constructor(){this.reset()}reset(){this.stores=zh(),this.controls={...c_},this.timeDays=0,this.rates={evaporation:0,transpiration:0,condensation:0,precipitation:0,infiltration:0,runoff:0,percolation:0,discharge:0},this.totals={evaporated:0,transpired:0,condensed:0,rained:0,infiltrated:0,runoff:0,percolated:0,discharged:0},this.rainEvent={active:!1,remaining:0,duration:0,mass:0,released:0},this.lastRainUnits=0,this.conservationError=0,this._evapSmoothed=0,this._lastStepRates={...this.rates}}get total(){const t=this.stores;return t.surface+t.vapour+t.cloud+t.land+t.soil+t.groundwater}get saturationRatio(){const t=this.controls;return u_(this.stores.vapour,t.temperature,t.humidity,t.cooling)}get evaporationPotential(){const t=this.controls,n=1-Bh(this.stores.vapour,t.humidity),s=bt(.35+.65*(t.sunlight/100)*(.6+.016*(t.temperature-5)),.15,1.05),r=bt(.85+.02*t.wind,.85,1.15);return bt(n*s*r,0,1)}setControl(t,e){const n=l_[t];n&&(this.controls[t]=bt(Number(e),n[0],n[1]))}setControls(t){for(const[e,n]of Object.entries(t))this.setControl(e,n)}startRainDemo(){if(this.rainEvent.active)return{ok:!1,reason:"busy"};const t=this.stores.cloud;if(t<25)return{ok:!1,reason:"low",cloud:t};const e=t*o_;return this.rainEvent={active:!0,remaining:Lc,duration:Lc,mass:e,released:0},{ok:!0,mass:e}}step(t=ss){const e=this.stores,n=this.controls,s={evaporated:0,transpired:0,condensed:0,rained:0,infiltrated:0,runoff:0,percolated:0,discharged:0},r=this.evaporationPotential,a=bt(e.surface/420,.2,1),o=r*78*a,l=Math.min(e.surface,o*t);e.surface-=l,e.vapour+=l,s.evaporated=l;const c=bt(e.soil/120,0,1),h=r*15*c*(.55+.45*(n.sunlight/100)),u=Math.min(e.soil,h*t);e.soil-=u,e.vapour+=u,s.transpired=u;const d=this.saturationRatio;let p=0;if(d>1){const A=bt(d-1,0,.85)*165*(.75+.25*(n.wind/14));p=Math.min(e.vapour,A*t),e.vapour-=p,e.cloud+=p,s.condensed=p}else{const v=bt(1-d,0,.25)*7,A=Math.min(e.cloud,v*t);e.cloud-=A,e.vapour+=A}let g=0;const _=this.rainEvent;if(_.active){const v=_.remaining>0?t/_.remaining:1,A=_.mass*v;g=Math.min(A,e.cloud,_.mass-_.released),_.released+=g,_.remaining=Math.max(0,_.remaining-t),(_.remaining<=0||_.released>=_.mass-1e-6)&&(_.active=!1)}let m=0;if(e.cloud>Cc){const v=e.cloud-Cc,A=20+v/Pc*108;m=Math.min(v,A*t)}const f=g+m;e.cloud-=f,e.land+=f,s.rained=f,this.lastRainUnits=f;const M=n.permeability/100;if(e.land>0){const v=e.land*Wt(.05,1.05,M),A=Math.min(e.land,e.soil,v*t);e.land-=A,e.soil+=A,s.infiltrated=A;const R=e.land*(.7+(1-M)*2.2),C=Math.min(e.land,R*t);e.land-=C,e.surface+=C,s.runoff=C}if(e.soil>0){const v=Math.min(e.soil*.035,4)*t;e.soil-=v,e.groundwater+=v,s.percolated=v}if(e.groundwater>0){const v=Math.min(e.groundwater*.012,3.4)*t;e.groundwater-=v,e.surface+=v,s.discharged=v}this.timeDays+=t;for(const v of Object.keys(s))this.totals[v]+=s[v];const b=.14;return this.rates.evaporation=Wt(this.rates.evaporation,s.evaporated/t,b),this.rates.transpiration=Wt(this.rates.transpiration,s.transpired/t,b),this.rates.condensation=Wt(this.rates.condensation,s.condensed/t,b),this.rates.precipitation=Wt(this.rates.precipitation,s.rained/t,b),this.rates.infiltration=Wt(this.rates.infiltration,s.infiltrated/t,b),this.rates.runoff=Wt(this.rates.runoff,s.runoff/t,b),this.rates.percolation=Wt(this.rates.percolation,s.percolated/t,b),this.rates.discharge=Wt(this.rates.discharge,s.discharged/t,b),this.conservationError=Math.abs(this.total-ks),this.conservationError>1e-6,s}get waterTableDepth(){const t=bt(this.stores.groundwater/300,0,1);return Wt(7.4,1.15,t)}get cloudFill(){return bt(this.stores.cloud/Pc,0,1)}snapshot(){const t=this.stores;return{timeDays:this.timeDays,stores:{...t},total:this.total,rates:{...this.rates},potential:this.evaporationPotential,saturation:this.saturationRatio,cloudFill:this.cloudFill,waterTable:this.waterTableDepth,raining:this.rates.precipitation>2.5||this.rainEvent.active,rainEvent:{...this.rainEvent}}}}const d_={sunny:{controls:{sunlight:96,temperature:31,humidity:36,wind:4,cooling:5,permeability:55},stores:{vapour:38,cloud:8,soil:178,surface:552,groundwater:210,land:0}},humid:{controls:{sunlight:70,temperature:32,humidity:90,wind:1,cooling:8,permeability:55},stores:{vapour:190,cloud:44,soil:188,surface:556,groundwater:214,land:0}},cooling:{controls:{sunlight:58,temperature:26,humidity:82,wind:3,cooling:11,permeability:55},stores:{vapour:150,cloud:46,soil:172,surface:556,groundwater:200,land:0}},rainy:{controls:{sunlight:42,temperature:23,humidity:94,wind:5,cooling:12,permeability:48},stores:{vapour:210,cloud:196,soil:190,surface:510,groundwater:190,land:4}},dry:{controls:{sunlight:100,temperature:36,humidity:26,wind:6,cooling:2,permeability:62},stores:{vapour:22,cloud:2,soil:74,surface:518,groundwater:176,land:0}}};function f_(i,t){const e=d_[t];if(!e)return!1;i.setControls(e.controls);const n={...e.stores};n.land=n.land??0;const s=Object.values(n).reduce((r,a)=>r+a,0);return Math.abs(s-ks)>1e-9&&(n.surface+=ks-s),i.stores=n,i.rainEvent={active:!1,remaining:0,duration:0,mass:0,released:0},!0}function Ic({controls:i,stores:t,days:e,onProgress:n}){const s=new kh;s.stores={...t||zh()};const r=Object.values(s.stores).reduce((c,h)=>c+h,0);s.stores.surface+=ks-r,s.setControls(i);const a={cloud:s.stores.cloud,potential:0,rainRate:0},o=Math.round(e/ss);for(let c=0;c<o;c++){s.step(ss);const h=s.stores;h.cloud>a.cloud&&(a.cloud=h.cloud),s.evaporationPotential>a.potential&&(a.potential=s.evaporationPotential),s.rates.precipitation>a.rainRate&&(a.rainRate=s.rates.precipitation),n&&c%24===0&&n(c/o)}n&&n(1);const l=s.totals;return{sim:s,totals:{...l},peak:a,stores:{...s.stores},total:s.total,timeDays:s.timeDays,evaporationPotential:s.evaporationPotential}}const Be=new ot(-1.5,8),es={x:27,z:38,w:17,d:8.5},$s=15.5;function Hh(i){const t=bt((i+40)/42.5,0,1);return-6-Math.sin(t*Math.PI*1.5)*6.5-t*2.5}function Nn(i,t){const e=Math.hypot((i-Be.x)/1.12,(t-Be.y)/.92)/$s,n=$e(2,-34,t),s=$e(20,44,Math.abs(i))*.55,r=Math.pow(bt(n*.85+s,0,1),1.6),a=zo(i*.045+11.3,t*.045+4.7,4,2.1,.52)*.5+.5,o=zo(i*.16+40,t*.16+15,3,2,.5),l=$e(4,-20,t);let c=r*(10.5+a*15)+o*(.55+l*2.2);const h=$e(1.55,.92,e);c=Wt(c,-1.5-(1-e)*1.4,h);const u=Hh(t),d=$e(7,1.2,Math.abs(i-u))*$e(56,30,Math.abs(t+18));d>.001&&(c=Wt(c,.06,d*.92));const p=Math.hypot((i-es.x)/15,(t-es.z)/11);p<1.4&&(c=Wt(c,-.05+o*.06,$e(1.4,.9,p)));const g=$e(14,6,Math.hypot(i-15,t-25));c=Wt(c,1.1,g*.85);const _=$e(16,4,Math.hypot(i+14,t-24));return c=Wt(c,.9+o*.4,_*.8),c}function p_(i,t){return Math.hypot((i-Be.x)/1.12,(t-Be.y)/.92)/$s<1}function Vh(){const i=[];for(let t=0;t<=40;t++){const e=t/40,n=Wt(-40,2.5,e),s=Hh(n);i.push(new E(s,.08,n))}return i}function Gh(i=512){const t=document.createElement("canvas");return t.width=i,t.height=i,t}function Wh(){const t=Gh(512),e=t.getContext("2d"),n=we(7717);e.fillStyle="#d9d9cf",e.fillRect(0,0,512,512);const s=["rgba(255,255,255,0.30)","rgba(196,206,176,0.35)","rgba(160,176,140,0.30)","rgba(238,240,224,0.30)","rgba(120,132,96,0.18)"];for(let a=0;a<2600;a++){const o=n()*512,l=n()*512,c=1+n()*7;e.fillStyle=s[n()*s.length|0],e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}const r=new Li(t);return r.wrapS=r.wrapT=Ei,r.repeat.set(26,26),r.colorSpace=Ae,r.anisotropy=4,r}function m_(){const t=Gh(256),e=t.getContext("2d"),n=e.createImageData(256,256),s=(a,o)=>{const l=Math.sin(a*.09+o*.03)*.5,c=Math.sin(a*.04-o*.11)*.35,h=Math.sin((a+o)*.02)*.4;return l+c+h};for(let a=0;a<256;a++)for(let o=0;o<256;o++){const l=s(o-1,a),c=s(o+1,a),h=s(o,a-1),u=s(o,a+1),d=(l-c)*.5,p=(h-u)*.5,g=1,_=Math.hypot(d,p,g),m=(a*256+o)*4;n.data[m]=(d/_*.5+.5)*255,n.data[m+1]=(p/_*.5+.5)*255,n.data[m+2]=(g/_*.5+.5)*255,n.data[m+3]=255}e.putImageData(n,0,0);const r=new Li(t);return r.wrapS=r.wrapT=Ei,r.repeat.set(7,7),r}function g_(i){const e=i==="low"?96:168,n=new ni(120,120,e,e);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),a=we(4242),o=new St("#cbb98a");new St("#7fa862"),new St("#5d8a4c");const l=new St("#9b9a90"),c=new St("#f2f4f2"),h=new St("#9c7f5c"),u=new St;for(let g=0;g<s.count;g++){const _=s.getX(g),m=s.getZ(g),f=Nn(_,m);s.setY(g,f);const M=(a()-.5)*.05,b=Math.hypot((_-Be.x)/1.12,(m-Be.y)/.92)/$s,v=$e(1.22,.96,b),A=new St("#8aae66"),R=new St("#5d8a4c");f<-.05?u.copy(o).lerp(h,bt(-f*.3,0,.7)):(u.copy(A).lerp(R,$e(1.5,7,f)),f>7&&u.lerp(l,$e(7,12,f)),f>12&&u.lerp(c,$e(12,19,f)),u.lerp(o,v*bt(1-f*.7,0,1)*.95),f<2.2&&zo(_*.16+3,m*.16+9,2)>.55&&u.lerp(h,.1));const C=Math.abs(Nn(_+1,m)-f)+Math.abs(Nn(_,m+1)-f);C>1.1&&f>3&&u.lerp(l,bt((C-1.1)*.55,0,.75)),u.offsetHSL(0,0,M),r[g*3]=u.r,r[g*3+1]=u.g,r[g*3+2]=u.b}n.setAttribute("color",new ae(r,3)),n.computeVertexNormals();const d=new xe({vertexColors:!0,roughness:.94,metalness:0,map:Wh(),flatShading:!1}),p=new Ot(n,d);return p.receiveShadow=!0,p.castShadow=i!=="low",p.name="terrain",p}function __(i){const t=new Jo($s+2.5,i==="low"?48:96);t.rotateX(-Math.PI/2),t.scale(1.12,1,.92);const e=m_(),n=new xe({color:"#2f7fa3",roughness:.14,metalness:.32,transparent:!0,opacity:.9,normalMap:e,normalScale:new ot(.32,.32),envMapIntensity:.6}),s=new Ot(t,n);return s.position.set(Be.x,0,Be.y),s.receiveShadow=!0,s.name="lake",s.userData.normalMap=e,s}function v_(i){const t=Vh(),e=new tl(t),n=i==="low"?50:110,s=1.25,r=[],a=[],o=new E(0,1,0);for(let d=0;d<=n;d++){const p=d/n,g=e.getPointAt(p),_=e.getTangentAt(p).setY(0).normalize(),m=new E().crossVectors(o,_).normalize(),f=s*(.55+p*.85),M=g.clone().addScaledVector(m,f),b=g.clone().addScaledVector(m,-f);M.y=.09,b.y=.09,r.push(M.x,M.y,M.z,b.x,b.y,b.z),a.push(0,p*12,1,p*12)}const l=[];for(let d=0;d<n;d++){const p=d*2;l.push(p,p+1,p+2,p+1,p+3,p+2)}const c=new ye;c.setAttribute("position",new oe(r,3)),c.setAttribute("uv",new oe(a,2)),c.setIndex(l),c.computeVertexNormals();const h=new xe({color:"#3d88a6",roughness:.18,metalness:.3,transparent:!0,opacity:.93,side:Ie}),u=new Ot(c,h);return u.receiveShadow=!0,u.name="river",{mesh:u,curve:e}}function x_(i){const t=we(9911),e=i==="low"?110:230,n=new ve;n.name="forest";const s=new Gs(.85,2.3,6),r=new ei(.1,.15,1,5),a=new Yr(.95,0),o=new xe({color:"#2f5c3a",roughness:.9,flatShading:!0}),l=new xe({color:"#3b6b40",roughness:.88,flatShading:!0}),c=new xe({color:"#63482f",roughness:.95}),h=new Cs(s,o,e),u=new Cs(a,l,e),d=new Cs(r,c,e*2);let p=0,g=0,_=0,m=0;const f=new jt,M=new mn,b=new E,v=new E;for(;p+g<e&&m<e*40;){m++;const A=t()*Math.PI*2,R=17+t()*26,C=Math.cos(A)*R+Be.x*.4,D=Math.sin(A)*R*.9+4,S=Nn(C,D);if(S<.35||S>9.5||Math.hypot(C-15,D-25)<9||Math.hypot(C+6,4)<7||C>20&&D>18)continue;const y=.7+t()*.85;M.setFromEuler(new sn((t()-.5)*.08,t()*Math.PI*2,(t()-.5)*.08)),t()>.42?(b.set(C,S+1.35*y,D),v.set(y,y,y),f.compose(b,M,v),h.setMatrixAt(p++,f)):(b.set(C,S+1.55*y,D),v.set(y*1.15,y*1.1,y*1.15),f.compose(b,M,v),u.setMatrixAt(g++,f)),b.set(C,S+.55*y,D),v.set(y,y*1.2,y),f.compose(b,M,v),d.setMatrixAt(_++,f)}return h.count=p,u.count=g,d.count=_,h.castShadow=!0,u.castShadow=!0,h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,n.add(h,u,d),n.userData.treeMeshes=[h,u,d],n.userData.count=p+g,n}function y_(i){const t=we(3311),e=i==="low"?60:150,n=new Yr(.32,0),s=new xe({color:"#6b9455",roughness:.95,flatShading:!0}),r=new Cs(n,s,e),a=new jt,o=new mn,l=new E,c=new E;let h=0,u=0;for(;h<e&&u<e*20;){u++;const d=t()*Math.PI*2,p=14+t()*30,g=Math.cos(d)*p+Be.x*.5,_=Math.sin(d)*p*.95+6,m=Nn(g,_);if(m<.2||m>4.5||g>20&&_>18)continue;const f=.6+t()*1.1;o.setFromEuler(new sn(0,t()*6.28,0)),l.set(g,m+.12*f,_),c.set(f,f*(.6+t()*.5),f),a.compose(l,o,c),r.setMatrixAt(h++,a)}return r.count=h,r.castShadow=!1,r}function w_(i,t){const e=new ve,n=1.5+i()*.6,s=1.3+i()*.5,r=1.05+i()*.35,a=["#efe4d0","#f2ddc4","#e9d9bf","#f6ecd9"],o=new Ot(new ri(n,r,s),new xe({color:a[t%a.length],roughness:.9}));o.position.y=r/2,o.castShadow=!0,o.receiveShadow=!0,e.add(o);const l=t%2===0?"#a9503c":"#8b4a3a",c=new Ot(new Gs(Math.hypot(n,s)*.62,.85,4),new xe({color:l,roughness:.82,flatShading:!0}));c.position.y=r+.42,c.rotation.y=Math.PI/4,c.castShadow=!0,e.add(c);const h=new Ot(new ni(.3,.5),new xe({color:"#7a5232",roughness:.85}));h.position.set(0,.25,s/2+.01),e.add(h);const u=new Ot(new ni(.26,.26),new xe({color:"#ffe9ad",emissive:"#f6c96a",emissiveIntensity:.35,roughness:.4}));return u.position.set(n*.28,r*.62,s/2+.01),e.add(u),e}function b_(){const i=new ve;i.name="village";const t=we(5501),e=15,n=25,s=[];for(let r=0;r<6;r++){const a=r/6*Math.PI*2+.4,o=2.6+t()*2.4;s.push([e+Math.cos(a)*o,n+Math.sin(a)*o*.8])}return s.forEach(([r,a],o)=>{const l=w_(t,o);l.position.set(r,Nn(r,a)-.05,a),l.rotation.y=t()*Math.PI*2,i.add(l)}),i}function S_(i){const t=new ve;t.name="cutaway";const e=es.w,n=es.d,s=es.x,r=es.z,a=4.9,o=[{key:"grass",h:.45,color:"#83b267",map:"ground"},{key:"roots",h:.85,color:"#6b4a30"},{key:"soil",h:1.05,color:"#a67d51"},{key:"aquifer",h:1.45,color:"#3f8fbe",transparent:!0,opacity:.66},{key:"bedrock",h:1,color:"#8f8b80"}],l={};let c=a;for(const _ of o){let m;if(_.map==="ground"){const M=Wh();M.wrapS=M.wrapT=Ei,M.repeat.set(3,2),m=new xe({color:_.color,map:M,roughness:.93})}else m=new xe({color:_.color,roughness:_.key==="aquifer"?.28:.95,metalness:_.key==="aquifer"?.25:0,transparent:!!_.transparent,opacity:_.opacity??1,flatShading:_.key==="bedrock"});const f=new Ot(new ri(e,_.h,n),m);f.position.set(s,c-_.h/2,r),f.castShadow=_.key!=="aquifer",f.receiveShadow=!0,t.add(f),l[_.key]={mesh:f,h:_.h,y:c-_.h/2,top:c},c-=_.h}const h=we(8821),u=new xe({color:"#a19c90",roughness:1,flatShading:!0});for(let _=0;_<9;_++){const m=new Ot(new Ws(.32+h()*.4,0),u),f=s-e/2+1.6+h()*(e-3.2),M=r-n/2+1+h()*(n-2);m.position.set(f,l.bedrock.y+(h()-.5)*1.4,M),m.rotation.set(h()*3,h()*3,h()*3),t.add(m)}const d=new mh({color:"#d9c6a3",transparent:!0,opacity:.55});for(let _=0;_<12;_++){const m=s-e/2+1.2+h()*(e-2.4),f=r+(h()-.5)*(n-2),M=[];for(let b=0;b<5;b++)M.push(new E(m+(h()-.5)*.6,l.roots.top-.1-b*.2,f));t.add(new Ed(new ye().setFromPoints(M),d))}const p=new xe({color:"#cfc6b4",roughness:.85}),g=new xe({color:"#4f93bd",roughness:.25,metalness:.2});for(let _=0;_<2;_++){const m=s+3.2+_*4.6,f=r-1.4,M=new Ot(new ei(.22,.22,.5,12),p);M.position.set(m,a+.25,f),M.castShadow=!0,t.add(M);const b=new Ot(new ei(.1,.1,l.aquifer.h*.9,8),g);b.position.set(m,l.aquifer.y,f),t.add(b)}return t.userData.layers=l,t.userData.bounds={x:s,z:r,w:e,d:n,topY:a,bottom:l.bedrock.y-l.bedrock.h/2},t}function M_(i,t="high"){const e=new ve;e.name="landscape";const n=g_(t);e.add(n);const s=__(t);e.add(s);const{mesh:r,curve:a}=v_(t);e.add(r);const o=x_(t);e.add(o);const l=y_(t);e.add(l);const c=b_();e.add(c);const h=S_();e.add(h);const u=we(6006),d=new xe({color:"#9a968a",roughness:1,flatShading:!0});for(let _=0;_<22;_++){const m=u()*Math.PI*2,f=$s*(.98+u()*.22),M=Math.cos(m)*f*1.12+Be.x,b=Math.sin(m)*f*.92+Be.y,v=.35+u()*.9,A=new Ot(new Ws(v,0),d);A.position.set(M,Nn(M,b)+v*.3,b),A.rotation.set(u()*3,u()*3,u()*3),A.castShadow=!0,A.receiveShadow=!0,e.add(A)}const p=new ve,g=new xe({color:"#8a6440",roughness:.95});for(let _=0;_<8;_++){const m=new Ot(new ri(1.6,.1,.62),g);m.position.set(-9.5+_*.2,.16,1.5+_*.72),m.castShadow=!0,p.add(m)}for(let _=0;_<4;_++){const m=new Ot(new ei(.09,.1,1.1,6),g);m.position.set(_%2===0?-10.3:-8.9,-.35,1.6+Math.floor(_/2)*4.6),p.add(m)}return e.add(p),i.add(e),{root:e,terrain:n,lake:s,river:r,riverCurve:a,forest:o,village:c,cutaway:h,helpers:{terrainHeight:Nn,isLake:p_}}}function E_(i,t,e=1){const n=i.material;n.normalMap&&(n.normalMap.offset.x=t*.018*e,n.normalMap.offset.y=t*.011*e)}function Uc(i="rgba(255,255,255,1)"){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,i),s.addColorStop(.45,"rgba(255,255,255,0.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const r=new Li(e);return r.colorSpace=Ae,r}function T_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=we(51);for(let r=0;r<12;r++){const a=64+(n()-.5)*128*.42,o=128/2+(n()-.5)*128*.3,l=128*(.16+n()*.2),c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,0.95)"),c.addColorStop(.55,"rgba(255,255,255,0.55)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.beginPath(),e.arc(a,o,l,0,Math.PI*2),e.fill()}const s=new Li(t);return s.colorSpace=Ae,s}const A_=`
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz - cameraPosition);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,R_=`
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunStrength;
  varying vec3 vWorldDir;

  void main() {
    float h = clamp(vWorldDir.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(uBottom, uMid, smoothstep(0.42, 0.55, h));
    col = mix(col, uTop, smoothstep(0.55, 0.95, h));

    // A soft glow around the sun position.
    float d = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
    col += uSunColor * pow(d, 24.0) * 0.55 * uSunStrength;
    col += uSunColor * pow(d, 4.0) * 0.06 * uSunStrength;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;function C_(i){const t=new fn(420,32,20),e=new Ke({side:Oe,depthWrite:!1,uniforms:{uTop:{value:new St("#4f93c9")},uMid:{value:new St("#a8cee4")},uBottom:{value:new St("#e8f0ee")},uSunDir:{value:new E(-.45,.65,-.6)},uSunColor:{value:new St("#ffe6b0")},uSunStrength:{value:1}},vertexShader:A_,fragmentShader:R_}),n=new Ot(t,e);return n.renderOrder=-10,i.add(n),n}function P_(i){const t=new ve,e=new E(-.5,.62,-.62).normalize();t.position.copy(e.clone().multiplyScalar(230));const n=new Ot(new fn(9,24,16),new Ge({color:"#fff3cd"}));t.add(n);const s=new zs(new ds({map:Uc("rgba(255,248,220,1)"),color:"#ffeeb5",transparent:!0,opacity:.85,blending:Ln,depthWrite:!1}));s.scale.set(130,130,1),t.add(s);const r=new zs(new ds({map:Uc("rgba(255,255,255,1)"),color:"#fff8e2",transparent:!0,opacity:.35,blending:Ln,depthWrite:!1}));return r.scale.set(240,240,1),t.add(r),i.add(t),{group:t,core:n,glow:s,halo:r,direction:e}}class L_{constructor(t,e){this.group=new ve,this.group.name="clouds",this.texture=T_(),this.rand=we(7311),this.puffs=[],this.clouds=[];const n=e==="low"?7:11,s=e==="low"?5:8;for(let r=0;r<n;r++){const a={puffs:[],base:new E(-46+this.rand()*92,30+this.rand()*7,-46+this.rand()*74),speed:.7+this.rand()*.6,phase:this.rand()*Math.PI*2,scale:.8+this.rand()*.7};for(let o=0;o<s;o++){const l=new zs(new ds({map:this.texture,transparent:!0,opacity:0,color:"#ffffff",depthWrite:!1,fog:!1})),c=new E((this.rand()-.5)*13,(this.rand()-.5)*3.2,(this.rand()-.5)*8),h=9+this.rand()*9;l.userData.offset=c,l.userData.baseSize=h,l.position.copy(a.base).add(c),this.group.add(l),a.puffs.push(l),this.puffs.push(l)}this.clouds.push(a)}t.add(this.group)}update(t,e,n,s){const r=$e(.02,.9,t),a=.45+e*.42;for(const o of this.clouds){let c=o.base.x+n*a*o.speed+Math.sin(n*.2+o.phase)*2;c=((c+100/2)%100+100)%100-100/2;const h=o.base.z+Math.sin(n*.13+o.phase)*3,u=o.base.y+Math.sin(n*.31+o.phase)*.9;for(const d of o.puffs){d.position.set(c+d.userData.offset.x,u+d.userData.offset.y,h+d.userData.offset.z);const p=d.userData.baseSize*o.scale*Wt(.32,1.25,r);d.scale.set(p,p*.82,1),d.material.opacity=r*(.5+.34*(1-s));const g=Wt(1,.62,bt(t,0,1)*.75+s*.25);d.material.color.setRGB(g,g*.995,g*1.005)}}this.group.visible=r>.01}}const ll=`
  attribute float aSize;   // size in WORLD units (e.g. 0.4)
  attribute float aAlpha;
  uniform float uPixelScale; // pixels per world unit at distance 1
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    // Convert a world-space size into a pixel size for this depth.
    gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 1.0, 90.0);
    gl_Position = projectionMatrix * mv;
  }
`,cl=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a = smoothstep(0.5, 0.06, d) * vAlpha * uOpacity;
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`;class Nc{constructor(t,{count:e,color:n,size:s,area:r,speed:a,life:o}){this.count=e,this.area=r,this.speed=a,this.life=o,this.rand=we(1919+e);const l=new ye;this.positions=new Float32Array(e*3),this.sizes=new Float32Array(e),this.alphas=new Float32Array(e),this.particles=[];for(let h=0;h<e;h++)this.particles.push(this.spawn(!0)),this.sizes[h]=s*(.65+this.rand()*.8);l.setAttribute("position",new ae(this.positions,3)),l.setAttribute("aSize",new ae(this.sizes,1)),l.setAttribute("aAlpha",new ae(this.alphas,1));const c=new Ke({uniforms:{uColor:{value:new St(n)},uOpacity:{value:.85},uPixelScale:{value:900}},vertexShader:ll,fragmentShader:cl,transparent:!0,depthWrite:!1,blending:Mi});this.points=new Bs(l,c),this.points.frustumCulled=!1,this.points.name="vapour",t.add(this.points)}spawn(t=!1){const e=this.rand()*Math.PI*2,n=Math.sqrt(this.rand())*this.area.radius;return{x:this.area.cx+Math.cos(e)*n*this.area.stretchX,z:this.area.cz+Math.sin(e)*n*this.area.stretchZ,y:this.area.y+(t?this.rand()*this.life*this.speed:0),vx:(this.rand()-.5)*.25,vz:(this.rand()-.5)*.25,t:t?this.rand()*this.life:0,life:this.life*(.7+this.rand()*.6),wobble:this.rand()*Math.PI*2}}update(t,e,n){const s=Math.max(0,Math.min(this.count,Math.round(this.count*bt(e,0,1)))),r=this.positions,a=this.alphas;for(let o=0;o<this.count;o++){const l=this.particles[o];if(o>=s){a[o]=0,r[o*3+1]=-999;continue}l.t+=t,l.t>l.life&&Object.assign(l,this.spawn());const c=this.speed*(.6+.6*bt(e,0,1));l.y+=c*t,l.x+=(l.vx+n*.06)*t+Math.sin(l.t*2.1+l.wobble)*.012,l.z+=l.vz*t+Math.cos(l.t*1.7+l.wobble)*.012;const h=bt(l.t/(l.life*.18),0,1),u=bt(1-l.t/l.life,0,1);a[o]=h*u*.95,r[o*3]=l.x,r[o*3+1]=l.y,r[o*3+2]=l.z}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aAlpha.needsUpdate=!0,this.points.material.uniforms.uOpacity.value=.8,this.points.visible=e>.01}}class D_{constructor(t,e){this.count=e==="low"?900:2e3,this.rand=we(2025),this.drops=[],this.positions=new Float32Array(this.count*3),this.speeds=new Float32Array(this.count),this.sizes=new Float32Array(this.count),this.alpha=new Float32Array(this.count),this.area={cx:-1,cz:8,radius:22};for(let r=0;r<this.count;r++)this.drops.push(this.spawn(!0)),this.sizes[r]=.055+this.rand()*.075;const n=new ye;n.setAttribute("position",new ae(this.positions,3)),n.setAttribute("aSize",new ae(this.sizes,1)),n.setAttribute("aAlpha",new ae(this.alpha,1));const s=new Ke({uniforms:{uColor:{value:new St("#cfeaf8")},uOpacity:{value:.9},uPixelScale:{value:900}},vertexShader:ll,fragmentShader:cl,transparent:!0,depthWrite:!1});this.points=new Bs(n,s),this.points.frustumCulled=!1,this.points.name="rain",t.add(this.points)}spawn(t=!1){const e=this.rand()*Math.PI*2,n=Math.sqrt(this.rand())*this.area.radius,s=this.area.cx+Math.cos(e)*n,r=this.area.cz+Math.sin(e)*n;return{x:s,z:r,y:t?2+this.rand()*26:24+this.rand()*6,speed:17+this.rand()*9}}update(t,e,n){const s=Math.round(this.count*bt(e,0,1)),r=this.positions,a=this.alpha;for(let o=0;o<this.count;o++){if(o>=s){a[o]=0,r[o*3+1]=-999;continue}let l=this.drops[o];l.y-=l.speed*t*1.7,l.x+=n*.5*t;const c=Nn(l.x,l.z);l.y<Math.max(c,.1)&&(l=this.spawn(),this.drops[o]=l),r[o*3]=l.x,r[o*3+1]=l.y,r[o*3+2]=l.z,a[o]=.7}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aAlpha.needsUpdate=!0,this.points.visible=e>.01}}class Pr{constructor(t,e,{color:n,count:s=6,size:r=.55,closed:a=!1}){this.curve=new tl(e,a,"catmullrom",.4),this.group=new ve,this.chevrons=[],this.t=0;const o=new xe({color:n,emissive:new St(n),emissiveIntensity:.35,roughness:.4,transparent:!0,opacity:.9}),l=new Gs(r,r*2.4,8);for(let u=0;u<s;u++){const d=new Ot(l,o.clone());d.userData.offset=u/s,this.group.add(d),this.chevrons.push(d)}const c=new el(this.curve,60,.055,5,a),h=new Ge({color:n,transparent:!0,opacity:.18,depthWrite:!1});this.line=new Ot(c,h),this.group.add(this.line),this.group.userData.flowPath=this,t.add(this.group)}update(t,e,n){const s=.09+bt(e,0,1)*.35;this.t=(this.t+t*s)%1;const r=e>.02;if(this.group.visible=r,!!r){for(const a of this.chevrons){const o=(this.t+a.userData.offset)%1,l=this.curve.getPointAt(o),c=this.curve.getTangentAt(o);a.position.copy(l),a.quaternion.setFromUnitVectors(new E(0,1,0),c.normalize());const h=.55+bt(e,0,1)*.85;a.scale.setScalar(h),a.material.opacity=bt(.22+e*.9,.2,1)}this.line.material.opacity=.08+bt(e,0,1)*.22}}}class I_{constructor(t,e){this.cutaway=e,this.bounds=e.userData.bounds,this.layers=e.userData.layers;const n=this.bounds;this.aquifer=this.layers.aquifer;const s=new ni(n.w+.06,.16);this.table=new Ot(s,new Ge({color:"#d8f4ff",transparent:!0,opacity:.95,depthWrite:!1,side:Ie})),this.frontZ=n.z-n.d/2-.02,this.table.position.set(n.x,this.aquifer.top,this.frontZ),t.add(this.table),this.dropCount=130,this.rand=we(4141),this.drops=[],this.positions=new Float32Array(this.dropCount*3),this.sizes=new Float32Array(this.dropCount),this.alphas=new Float32Array(this.dropCount);for(let l=0;l<this.dropCount;l++)this.drops.push(this.spawnDrop()),this.sizes[l]=.09+this.rand()*.09;const r=new ye;r.setAttribute("position",new ae(this.positions,3)),r.setAttribute("aSize",new ae(this.sizes,1)),r.setAttribute("aAlpha",new ae(this.alphas,1));const a=new Ke({uniforms:{uColor:{value:new St("#9adcf5")},uOpacity:{value:1},uPixelScale:{value:900}},vertexShader:ll,fragmentShader:cl,transparent:!0,depthWrite:!1});this.dropsMesh=new Bs(r,a),this.dropsMesh.frustumCulled=!1,this.dropsMesh.name="infiltration",t.add(this.dropsMesh),this.rings=[];const o=new Kn(.24,.34,26);o.rotateX(-Math.PI/2);for(let l=0;l<4;l++){const c=new Ot(o,new Ge({color:"#d8f4ff",transparent:!0,opacity:0,side:Ie,depthWrite:!1}));c.position.set(n.x-6+l*4,this.aquifer.top,n.z-1.6+(l%2?1.1:0)),c.userData.phase=l/4,t.add(c),this.rings.push(c)}}spawnDrop(){const t=this.bounds;return{x:t.x-t.w/2+1.2+this.rand()*(t.w-2.4),z:t.z-t.d/2+1+this.rand()*(t.d-2),y:t.topY-.4,speed:1.1+this.rand()*1.4}}update(t,e,n,s,r=0){this.bounds;const a=bt(n,0,1),o=Wt(.5,this.aquifer.h,a);this.aquifer.mesh.scale.y=o/this.aquifer.h;const l=this.aquifer.y-this.aquifer.h/2;this.aquifer.mesh.position.y=l+o/2;const c=l+o;this.aquifer.mesh.material.opacity=Wt(.32,.72,a),this.table.position.y=c,this.table.material.opacity=.55+.4*a;const h=bt(e/26,0,1),u=Math.round(this.dropCount*h),d=this.positions,p=this.alphas;for(let g=0;g<this.dropCount;g++){if(g>=u){p[g]=0,d[g*3+1]=-999;continue}const _=this.drops[g];_.y-=_.speed*t,_.y<c+.05&&(this.drops[g]=this.spawnDrop()),d[g*3]=_.x,d[g*3+1]=_.y,d[g*3+2]=_.z,p[g]=.95}this.dropsMesh.geometry.attributes.position.needsUpdate=!0,this.dropsMesh.geometry.attributes.aAlpha.needsUpdate=!0,this.dropsMesh.visible=h>.02;for(const g of this.rings){const _=(s*.38+g.userData.phase)%1;g.position.y=c+.01,g.scale.setScalar(.4+_*2.2),g.material.opacity=(1-_)*.5*(.2+h),g.visible=a>.02}}setVisible(t){this.table.visible=t,this.dropsMesh.visible=t&&this.dropsMesh.parent!==null,this.rings.forEach(e=>e.visible=t)}setPixelScale(t){this.dropsMesh.material.uniforms?.uPixelScale&&(this.dropsMesh.material.uniforms.uPixelScale.value=t)}}class U_{constructor(t,e="high"){this.scene=t,this.quality=e,this.sky=C_(t),this.sun=P_(t),this.clouds=new L_(t,e),this.vapour=new Nc(t,{count:e==="low"?320:700,color:"#dff3fb",size:.6,area:{cx:Be.x,cz:Be.y,radius:13,stretchX:1.1,stretchZ:.9,y:.4},speed:3.4,life:7.5}),this.transpiration=new Nc(t,{count:e==="low"?120:260,color:"#d9f0e4",size:.4,area:{cx:6,cz:20,radius:20,stretchX:1.2,stretchZ:1,y:1.2},speed:2.6,life:6}),this.rain=new D_(t,e);const n=[new E(-25,.6,-12),new E(-18,.4,-2),new E(-12,.2,3),new E(-6,.08,6)],s=[new E(22,.5,-6),new E(16,.3,1),new E(10,.15,6),new E(4,.08,8)];this.runoffA=new Pr(t,n,{color:"#7fc5e2",count:5,size:.36}),this.runoffB=new Pr(t,s,{color:"#7fc5e2",count:5,size:.36}),this.riverFlow=new Pr(t,Vh(),{color:"#9fd9ee",count:8,size:.34});const r=[new E(30,.1,36),new E(30,-1.6,36),new E(30,-3.4,36)];this.infiltrationFlow=new Pr(t,r,{color:"#8ed4ee",count:4,size:.32}),this.scene.add(this.clouds.group)}attachCutaway(t){this.cutaway=t,this.underground=new I_(this.scene,t)}update(t,e,n,s=1){const r=e.stores,a=e.rates,o=e.controls,l=bt(o.sunlight/100,0,1);this.sun.glow.material.opacity=.25+l*.7,this.sun.halo.material.opacity=.08+l*.32,this.sun.core.material.color.setRGB(1,Wt(.86,.97,l),Wt(.66,.86,l)),this.sun.group.position.copy(this.sun.direction.clone().multiplyScalar(230));const c=this.sky.material.uniforms;c.uSunStrength.value=.15+l*.95;const h=new St("#c3cfd6"),u=new St("#4f93c9");c.uTop.value.copy(h).lerp(u,l),c.uMid.value.setRGB(Wt(.6,.66,l),Wt(.71,.81,l),Wt(.76,.89,l)),c.uBottom.value.setRGB(Wt(.86,.91,l),Wt(.88,.94,l),Wt(.86,.93,l));const d=bt(r.cloud/240,0,1),p=bt(a.precipitation/34,0,1);this.clouds.update(d,o.wind,n,p);const g=bt(a.evaporation/26,0,1),_=bt(a.transpiration/9,0,1);this.vapour.update(t,g,o.wind),this.transpiration.update(t,_*.8,o.wind),this.rain.update(t,p,o.wind);const m=bt(a.runoff/26,0,1),f=bt(a.infiltration/30,0,1);if(this.runoffA.update(t,m,n),this.runoffB.update(t,m,n),this.riverFlow.update(t,bt(.12+a.discharge/6,0,1),n),this.infiltrationFlow.update(t,f,n),this.underground){const M=bt(r.groundwater/300,0,1);this.underground.update(t,a.percolation*7+a.infiltration*.6,M,n,a.discharge)}}setPixelScale(t){this.pixelScale=t;const e=[this.vapour.points.material,this.transpiration.points.material,this.rain.points.material];for(const n of e)n.uniforms?.uPixelScale&&(n.uniforms.uPixelScale.value=t);this.underground&&this.underground.setPixelScale(t)}setQuality(t){this.quality=t,this.vapour.points.visible=t==="high"||!0}}const ka={overview:{position:new E(46,38,84),target:new E(-1,9,-2),fov:44},evaporation:{position:new E(-4,7.5,31),target:new E(-2,3.5,8),fov:50},clouds:{position:new E(18,27,46),target:new E(0,30,4),fov:52},rain:{position:new E(26,16,42),target:new E(-2,8,6),fov:50},underground:{position:new E(43,15,63),target:new E(27,2.4,38),fov:42},cycle:{position:new E(-56,34,74),target:new E(0,8,2),fov:46}},N_={evaporation:new E(-1.5,4.2,8),transpiration:new E(7.5,4.6,20),condensation:new E(1,31,4),precipitation:new E(-7,15,16),collection:new E(-12,1.2,12),runoff:new E(17,1.6,0),infiltration:new E(21.5,4.4,38),groundwater:new E(27,2.55,37.4),table:new E(37.5,.3,40)};class F_{constructor(t,e,{quality:n="high",onHotspot:s}={}){if(this.canvas=t,this.labelHost=e,this.quality=n,this.onHotspot=s||(()=>{}),this.renderer=Ih(t),!this.renderer)throw new Error("WebGL is not available");this.scene=new fh,this.camera=Uh(44,.5,900),this.camera.position.copy(ka.overview.position),this.controls=Nh(this.camera,t,{minDistance:6,maxDistance:210,maxPolarAngle:Math.PI*.495,minPolarAngle:.08}),this.controls.target.copy(ka.overview.target),this.controls.update(),this.qualityRef={current:n},this.resize=Oh(this.renderer,this.camera,t,this.qualityRef),this.resize.apply(),this._buildLights(),this.landscape=M_(this.scene,n),this.visuals=new U_(this.scene,n),this.visuals.attachCutaway(this.landscape.cutaway),this._buildSplashes(n),this._buildLabels(),this.cameraTween=null,this.currentView="overview",this.labelTick=0,this.elapsed=0,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,window.__dbg=()=>({cam:this.camera.position.toArray().map(r=>+r.toFixed(2)),target:this.controls.target.toArray().map(r=>+r.toFixed(2)),view:this.currentView,tween:!!this.cameraTween,enabled:this.controls.enabled}),this._onViewportChange=()=>{this.resize.apply(),this.flyTo(this.currentView,{instant:!0})},window.addEventListener("orientationchange",this._onViewportChange)}_buildLights(){this.hemi=new Wd("#dceefc","#7d8558",1.05),this.scene.add(this.hemi),this.sunLight=new Da("#fff4dc",2.4),this.sunLight.position.copy(this.visuals?.sun?.direction||new E(-.5,.7,-.6)).multiplyScalar(80),this.sunLight.castShadow=!0;const t=this.quality==="low"?1024:2048;this.sunLight.shadow.mapSize.set(t,t),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const e=62;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-8e-4,this.sunLight.shadow.normalBias=.03,this.sunLight.target.position.set(0,0,4),this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.fill=new Da("#bcd6e8",.2),this.fill.position.set(40,24,40),this.scene.add(this.fill),this.cutawayLight=new Da("#ffe9cc",.75),this.cutawayLight.position.set(30,10,74),this.cutawayLight.target.position.set(30,-3,40),this.scene.add(this.cutawayLight),this.scene.add(this.cutawayLight.target),this.scene.fog=new jo("#d5e4ee",260,520)}_buildSplashes(t){const e=t==="low"?24:54,n=new Kn(.22,.34,14);n.rotateX(-Math.PI/2),this.splashes=[],this.splashGroup=new ve;const s=new Ge({color:"#e6f6ff",transparent:!0,opacity:0,depthWrite:!1,side:Ie}),r=we(3040);for(let a=0;a<e;a++){const o=new Ot(n,s.clone()),l=r()*Math.PI*2,c=Math.sqrt(r())*13;o.position.set(Be.x+Math.cos(l)*c*1.1,.06,Be.y+Math.sin(l)*c*.9),o.userData.phase=r(),o.userData.speed=.8+r()*.7,this.splashGroup.add(o),this.splashes.push(o)}this.scene.add(this.splashGroup)}_buildLabels(){this.labels={};const t=[["evaporation","w.stage.evaporation",!1],["condensation","w.stage.condensation",!1],["precipitation","w.stage.precipitation",!1],["collection","w.stage.collection",!1],["transpiration","w.stage.transpiration",!0],["runoff","w.stage.runoff",!0],["infiltration","w.stage.infiltration",!0],["groundwater","w.stage.groundwater",!0]];for(const[e,n,s]of t){const r=document.createElement("button");r.className="hotspot"+(s?" is-soft":""),r.dataset.stage=e,r.innerHTML='<span class="hotspot-dot"></span><span class="hotspot-text"></span>',r.querySelector(".hotspot-text").textContent=L(n),r.addEventListener("click",()=>this.onHotspot(e)),this.labelHost.appendChild(r),this.labels[e]={el:r,anchor:N_[e],visible:!1}}this.labelTextKeys=Object.fromEntries(t.map(([e,n])=>[e,n]))}refreshLabelText(){for(const[t,e]of Object.entries(this.labels))e.el.querySelector(".hotspot-text").textContent=L(this.labelTextKeys[t])}setActiveStage(t){for(const[e,n]of Object.entries(this.labels))n.el.classList.toggle("is-active",e===t)}setLabelsVisible(t){this.labelsVisible=t;for(const e of Object.values(this.labels))e.el.style.display=t?"":"none"}_updateLabels(){const t=this.canvas.clientWidth,e=this.canvas.clientHeight,n=this.camera.position,s=new E;for(const r of Object.values(this.labels)){if(!r.el.dataset.stage)continue;s.copy(r.anchor).project(this.camera);const a=s.z>1,o=(s.x*.5+.5)*t,l=(-s.y*.5+.5)*e,c=o>-60&&o<t+60&&l>-30&&l<e+30&&!a,h=n.distanceTo(r.anchor),u=c?bt(1.35-h/190,.15,1):0;r.el.style.opacity=u.toFixed(2),r.el.style.pointerEvents=c&&u>.35?"auto":"none",c&&(r.el.style.transform=`translate(-50%, -50%) translate(${o.toFixed(1)}px, ${l.toFixed(1)}px)`,r.el.style.left="0",r.el.style.top="0"),this.narrow&&r.el.classList.contains("is-soft")&&(r.el.style.opacity="0",r.el.style.pointerEvents="none"),r.onScreen=c}}_fittedPosition(t){const e=this.camera.aspect||1,n=e<1.2?Math.min(2.2,1.2/Math.max(e,.45)):1,s=t.position.clone();return s.sub(t.target).multiplyScalar(n).add(t.target),s}flyTo(t,{instant:e=!1}={}){const n=ka[t];if(!n)return;this.currentView=t;const s=this._fittedPosition(n);if(e||this.reducedMotion){this.camera.position.copy(s),this.controls.target.copy(n.target),this.camera.fov=n.fov,this.camera.updateProjectionMatrix(),this.controls.update();return}this.cameraTween={t:0,duration:1.5,fromPos:this.camera.position.clone(),toPos:s,fromTarget:this.controls.target.clone(),toTarget:n.target.clone(),fromFov:this.camera.fov,toFov:n.fov},this.controls.enabled=!1}_updateCameraTween(t){if(!this.cameraTween)return;const e=this.cameraTween;e.t=Math.min(1,e.t+t/e.duration);const n=Dh(e.t);this.camera.position.lerpVectors(e.fromPos,e.toPos,n),this.camera.position.y+=Math.sin(n*Math.PI)*4.5,this.controls.target.lerpVectors(e.fromTarget,e.toTarget,n),this.camera.fov=Wt(e.fromFov,e.toFov,n),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.controls.target),e.t>=1&&(this.cameraTween=null,this.controls.enabled=!0,this.controls.update())}resetCamera(){this.flyTo("overview")}update(t,e,n,s=1){this.elapsed+=t,this.narrow=this.canvas.clientWidth<640;const r=e.controls,o=this.renderer.domElement.height/(2*Math.tan(this.camera.fov*Math.PI/360));this.visuals.setPixelScale(o);const l=bt(r.sunlight/100,0,1);this.sunLight.intensity=Wt(.5,3.6,l),this.hemi.intensity=Wt(.6,1.15,l),this.fill.intensity=Wt(.12,.3,l),this.renderer.toneMappingExposure=Wt(.9,1.12,l),this.sunLight.color.setRGB(1,Wt(.9,.97,l),Wt(.78,.86,l)),E_(this.landscape.lake,this.elapsed,.6+s*.4),this.visuals.update(t,e,this.elapsed,s);const c=bt(e.rates.precipitation/30,0,1);for(const u of this.splashes){const d=(this.elapsed*u.userData.speed+u.userData.phase)%1,p=c>.06&&u.userData.phase<c;if(u.visible=p,!p)continue;const g=.5+d*2.1;u.scale.setScalar(g),u.material.opacity=(1-d)*.55*c}const h=this.currentView==="underground"||this.currentView==="overview"||this.currentView==="cycle";this.landscape.cutaway.visible=!0,this.visuals.underground&&this.visuals.underground.setVisible(h),this._updateCameraTween(t),this.controls.enabled&&this.controls.update(),this.labelTick+=t,this.labelTick>1/30&&(this.labelTick=0,this._updateLabels()),this.renderer.render(this.scene,this.camera)}setQuality(t){this.quality=t,this.resize.apply(),this.renderer.shadowMap.enabled=t!=="low",this.sunLight.castShadow=t!=="low",this.visuals&&this.visuals.setQuality(t),this.scene.traverse(e=>{(e.material?Array.isArray(e.material)?e.material:[e.material]:[]).forEach(s=>s.needsUpdate=!0)})}dispose(){window.removeEventListener("orientationchange",this._onViewportChange),this.resize.disconnect(),this.controls.dispose(),this.renderer.dispose(),this.scene.clear(),this.labelHost.innerHTML=""}}const O_={evaporation:"evaporation",transpiration:"evaporation",condensation:"clouds",precipitation:"rain",collection:"overview",runoff:"rain",infiltration:"underground",groundwater:"underground"},Fc=["evaporation","condensation","precipitation","collection"];class z_{constructor({onSectionChange:t}={}){this.onSectionChange=t||(()=>{}),this.sim=new kh,this.playbackSpeed=1,this.paused=!1,this.accumulator=0,this.retryWebGL=null,this.activeStage=null,this.labActive=!0,this.experimentRunning=!1,this.scene=null,this._built=!1,this._bindControls(),this._bindNav(),this._bindPlayback(),this._bindPresets(),this._bindStages(),this._bindKeyboard(),this._bindLanguage(),this.updateLabels(),this.renderDashboard()}createScene(){if(this._built)return;const t=O("#water-canvas");try{this.scene=new F_(t,O("#water-labels"),{quality:this.quality||"high",onHotspot:e=>this.showStage(e)}),this.scene.setActiveStage(this.activeStage),this._built=!0}catch(e){console.error("Water scene could not start",e),this.onSceneError&&this.onSceneError(e)}}_bindControls(){this.controlInputs={sunlight:O("#sunlight"),temperature:O("#temperature"),humidity:O("#humidity"),wind:O("#wind"),cooling:O("#cooling"),permeability:O("#permeability")};for(const[t,e]of Object.entries(this.controlInputs))e&&(e.value=this.sim.controls[t],ln(e),e.addEventListener("input",()=>{const n=Number(e.value);this.sim.setControl(t,n),ln(e),this.renderControlReadouts(),this.syncPresetHighlight(null)}),e.addEventListener("keydown",n=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(n.key)&&n.stopPropagation()}));this.renderControlReadouts()}renderControlReadouts(){const t=this.sim.controls,e=(h,u)=>{const d=O(h);d&&(d.textContent=u)};e("#out-sunlight",`${Math.round(t.sunlight)}%`),e("#out-temperature",`${Math.round(t.temperature)} °C`),e("#out-humidity",`${Math.round(t.humidity)}%`),e("#out-wind",`${t.wind.toFixed(1)} m/s`),e("#out-cooling",`${t.cooling.toFixed(1)} °C`),e("#out-permeability",`${Math.round(t.permeability)}%`);const n=this.sim.evaporationPotential,s=this.sim.saturationRatio,r=O("#out-potential");r&&(r.textContent=`${Math.round(n*100)}%`);const a=O("#potential-fill");a&&(a.style.width=`${bt(n*100,0,100).toFixed(1)}%`);const o=O("#out-saturation");o&&(o.textContent=`${s.toFixed(2)}×`);const l=O("#saturation-fill");l&&(l.style.width=`${bt(s/2,0,1)*100}%`,l.style.background=s>=1?"linear-gradient(90deg, #6fb3d1, #1d6c95)":"linear-gradient(90deg, #d9c9a6, #b8a279)");const c=O("#saturation-note");c&&(c.textContent=s>=1?L("w.ctrl.supersaturated"):L("w.ctrl.unsaturated"))}_bindPresets(){Kt("#water-presets .preset").forEach(t=>{t.addEventListener("click",()=>this.applyPresetName(t.dataset.preset))})}applyPresetName(t){f_(this.sim,t);for(const[e,n]of Object.entries(this.controlInputs))n&&(n.value=this.sim.controls[e],ln(n));this.renderControlReadouts(),this.syncPresetHighlight(t),this.renderDashboard(),this.scene&&(this.scene.currentView!=="overview"||this.scene.flyTo("overview")),Ye(L("w.presetApplied",{name:L(`w.preset.${t}`)}))}syncPresetHighlight(t){Kt("#water-presets .preset").forEach(e=>{e.classList.toggle("is-active",e.dataset.preset===t)})}_bindPlayback(){const t=O("#water-speed");t&&(ln(t),t.addEventListener("input",()=>{this.playbackSpeed=Number(t.value);const r=O("#out-speed");r&&(r.textContent=`${this.playbackSpeed%1===0?this.playbackSpeed:this.playbackSpeed.toFixed(1)}×`),ln(t)}),t.addEventListener("keydown",r=>r.stopPropagation()));const e=O("#btn-water-pause");e&&e.addEventListener("click",()=>this.togglePause());const n=O("#btn-water-reset");n&&n.addEventListener("click",()=>this.reset());const s=O("#btn-rain");s&&s.addEventListener("click",()=>this.triggerRain())}togglePause(t){this.paused=t===void 0?!this.paused:t,this.updatePauseUI(),fs(this.paused?L("w.play.paused"):L("w.play.running"))}updatePauseUI(){const t=Kt("#btn-water-pause .ico-pause"),e=Kt("#btn-water-pause .ico-play"),n=O("#btn-water-pause span");t.forEach(o=>o.classList.toggle("hidden",this.paused)),e.forEach(o=>o.classList.toggle("hidden",!this.paused)),n&&(n.textContent=this.paused?L("app.resume"):L("app.pause")),O("#btn-water-pause")?.classList.toggle("is-on",this.paused);const s=O("#water-status");s&&(s.textContent=this.paused?L("w.play.paused"):L("w.play.running"));const r=O("#btn-pause-top .ico-pause"),a=O("#btn-pause-top .ico-play");r&&r.classList.toggle("hidden",this.paused),a&&a.classList.toggle("hidden",!this.paused)}reset(){this.sim.reset(),this.paused=!1,this.playbackSpeed=1,this.accumulator=0,this.activeStage=null;for(const[e,n]of Object.entries(this.controlInputs))n&&(n.value=this.sim.controls[e],ln(n));const t=O("#water-speed");if(t){t.value="1",ln(t);const e=O("#out-speed");e&&(e.textContent="1×")}this.syncPresetHighlight(null),this.updatePauseUI(),this.renderControlReadouts(),this.renderDashboard(),this.scene?.flyTo("overview"),this.scene?.setActiveStage(null),Kt(".chain-btn").forEach(e=>e.classList.remove("is-active")),Bc(),Ye(L("app.reset")+" ✓")}triggerRain(){const t=this.sim.startRainDemo(),e=O("#btn-rain");if(!t.ok){t.reason==="low"?Ye(L("w.rain.notEnough",{cloud:We(t.cloud,0)}),"warn"):Ye(L("w.rain.tooFast"),"warn"),e&&e.animate([{transform:"translateX(0)"},{transform:"translateX(-4px)"},{transform:"translateX(4px)"},{transform:"translateX(0)"}],{duration:280});return}Ye(L("w.rain.started",{cloud:We(t.mass,0)})),zc(),this.scene&&this.scene.flyTo("rain"),this.activeStage="precipitation",this.scene?.setActiveStage("precipitation")}_bindStages(){Kt(".chain-btn").forEach(t=>{t.addEventListener("click",()=>this.showStage(t.dataset.stage,{fly:!0}))})}showStage(t,{fly:e=!1}={}){const n=O_[t]||"overview";this.activeStage=t,this.scene?.setActiveStage(t),Kt(".chain-btn").forEach(s=>s.classList.toggle("is-active",s.dataset.stage===t)),e&&this.scene&&this.scene.flyTo(n),this.openStageInfo(t),Fc.includes(t)&&Kt(".view-btn").forEach(s=>s.classList.toggle("is-active",s.dataset.view===n)),this.onSectionChange("scene")}openStageInfo(t){const e=L(`w.stage.${t}.text`),n=L(t==="evaporation"||t==="transpiration"?"w.stage.vapourNote":"w.stage.flowNote"),s=O("#water-stage-info");s&&s.remove();const r=document.createElement("div");r.id="water-stage-info",r.className="info-card water-info",r.style.cssText="position:absolute;right:14px;top:54px;width:270px;max-width:calc(100% - 28px);z-index:7;background:rgba(255,253,248,0.96);border:1px solid #e2dbcb;border-radius:13px;padding:13px;box-shadow:0 14px 34px -16px rgba(20,32,38,.4);animation:cardIn .3s cubic-bezier(.32,.08,.24,1)",r.innerHTML=`
      <div class="info-head" style="display:flex;align-items:center;gap:9px;padding-bottom:9px;border-bottom:1px solid #ece7db">
        <span class="info-swatch" style="width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#bfe3f2,#2b7fa8);box-shadow:inset -3px -3px 6px rgba(0,0,0,.25)"></span>
        <div><h3 style="font-size:15px">${De(L(`w.stage.${t}`))}</h3>
        <p style="font-size:10.5px;color:#7b898d;margin:0" class="muted">${De(L("app.scienceNote"))}</p></div>
        <button class="info-close" data-close-stage aria-label="${De(L("app.close"))}" style="margin-left:auto;width:26px;height:26px;border-radius:6px;display:grid;place-items:center;color:#7b898d">
          <svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <p style="font-size:12px;line-height:1.55;color:#4c5b60;margin:10px 0 0">${De(e)}</p>
      <p style="font-size:10.5px;line-height:1.45;color:#7b898d;margin:8px 0 0;padding-top:8px;border-top:1px solid #ece7db">${De(n)}</p>
    `,O("#water-stage").appendChild(r),r.querySelector("[data-close-stage]").addEventListener("click",()=>r.remove())}_bindNav(){Kt("#water-views .view-btn").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.view;Kt("#water-views .view-btn").forEach(s=>s.classList.toggle("is-active",s===e)),this.scene?.flyTo(n),this.activeStage=null,this.scene?.setActiveStage(null),Kt(".chain-btn").forEach(s=>s.classList.remove("is-active"))})});const t=O("#btn-water-tour");t&&t.addEventListener("click",()=>this.onStartTour?.())}_bindKeyboard(){this._keyHandler=t=>{if(!(!this.labActive||B_(t.target)))if(t.key===" "||t.code==="Space"){if(t.target.closest("input,button,select,textarea"))return;t.preventDefault(),this.togglePause()}else if(t.key==="r"||t.key==="R"){if(t.metaKey||t.ctrlKey)return;this.reset()}else if(["1","2","3","4"].includes(t.key)){const e=Fc[Number(t.key)-1];e&&this.showStage(e,{fly:!0})}else t.key==="5"&&this.showStage("infiltration",{fly:!0})},window.addEventListener("keydown",this._keyHandler)}_bindLanguage(){il(()=>{this.updateLabels(),this.renderControlReadouts(),this.renderDashboard()})}updateLabels(){this.scene?.refreshLabelText(),qs(document),this.updatePauseUI();const t=O("#water-quality-text");t&&(t.textContent=this.quality==="low"?L("app.low"):L("app.high"))}renderDashboard(){const t=this.sim.stores,e=this.sim.rates,n=(d,p)=>{const g=O(d);g&&g.textContent!==p&&(g.textContent=p)};n("#dash-evap",(e.evaporation+e.transpiration).toFixed(1)),n("#dash-rain",e.precipitation.toFixed(1)),n("#dash-cloud",t.cloud.toFixed(1)),n("#dash-surface",t.surface.toFixed(0)),n("#dash-groundwater",t.groundwater.toFixed(0)),n("#dash-soil",t.soil.toFixed(0)),n("#dash-vapour",t.vapour.toFixed(0)),n("#dash-table",this.sim.waterTableDepth.toFixed(1));const s=ks,r={surface:t.surface,vapour:t.vapour,cloud:t.cloud,land:t.land,soil:t.soil,groundwater:t.groundwater};for(const[d,p]of Object.entries(r)){const g=O(`#budget-bar .seg[data-store="${d}"]`);g&&(g.style.width=`${bt(p/s*100,0,100).toFixed(3)}%`);const _=O(`[data-leg="${d}"]`);_&&(_.textContent=We(p,0))}const a=O("#budget-total");a&&(a.textContent=We(this.sim.total,1));const o=O("#budget-note");o&&!o.dataset.ready&&(o.dataset.ready="1");const l=this.sim.timeDays,c=Math.floor(l),h=Math.floor(l%1*24),u=O("#water-clock-text");u&&(u.textContent=`${L("app.time")} · Day ${c} · ${String(h).padStart(2,"0")}:00`),this.scene&&this.scene.labelsVisible}update(t){if(this.labActive){if(!this.paused){const e=a_*this.playbackSpeed*t;this.accumulator+=e;let n=0;for(;this.accumulator>=ss&&n<60;)this.sim.step(ss),this.accumulator-=ss,n++;n>=60&&(this.accumulator=0),this.sim.rainEvent.active?zc():this.paused||Bc()}this.dashboardTimer=(this.dashboardTimer||0)+t,this.dashboardTimer>.12&&(this.dashboardTimer=0,this.renderDashboard()),this.scene&&(this.scene.update(t,this.sim,this.elapsed||0,this.playbackSpeed),this.elapsed=(this.elapsed||0)+t)}}buildExperimentsPanel(t){const e=document.createElement("div");e.className="exp-list";const n=document.createElement("p");return n.className="exp-intro",n.style.marginBottom="6px",n.textContent=L("w.exp.intro",{days:10}),e.appendChild(n),[{id:1,days:10,a:{sunlight:30,temperature:28,humidity:55,wind:3,cooling:11,permeability:55},b:{sunlight:100,temperature:28,humidity:55,wind:3,cooling:11,permeability:55},metrics:[{key:"evaporated",label:"w.exp.1.c1",digits:1,field:"totals"},{key:"cloudPeak",label:"w.exp.1.c2",digits:1,field:"peak"},{key:"rained",label:"w.exp.1.c3",digits:1,field:"totals"}]},{id:2,days:10,a:{sunlight:80,temperature:28,humidity:35,wind:3,cooling:11,permeability:55},b:{sunlight:80,temperature:28,humidity:85,wind:3,cooling:11,permeability:55},metrics:[{key:"evaporated",label:"w.exp.2.c1",digits:1,field:"totals"},{key:"potential",label:"w.exp.2.c2",digits:0,field:"potential",percent:!0},{key:"cloud",label:"w.exp.2.c3",digits:1,field:"finalStores"}]},{id:3,days:5,a:{sunlight:45,temperature:24,humidity:92,wind:4,cooling:11,permeability:90,stores:{surface:700,vapour:40,cloud:220,land:0,soil:60,groundwater:200}},b:{sunlight:45,temperature:24,humidity:92,wind:4,cooling:11,permeability:10,stores:{surface:700,vapour:40,cloud:220,land:0,soil:60,groundwater:200}},metrics:[{key:"infiltrated",label:"w.exp.3.c1",digits:1,field:"totals"},{key:"runoff",label:"w.exp.3.c2",digits:1,field:"totals"},{key:"groundwater",label:"w.exp.3.c3",digits:1,field:"finalStores"}]}].forEach(r=>{const a=document.createElement("div");a.className="exp-card",a.innerHTML=`
        <div class="exp-top">
          <div>
            <h3>${De(L(`w.exp.${r.id}.title`))}</h3>
            <p class="exp-intro">${De(L(`w.exp.${r.id}.intro`))}</p>
          </div>
        </div>
        <div class="exp-progress"><i></i></div>
        <div class="exp-body"></div>
        <div class="exp-actions">
          <button class="btn btn-primary btn-sm" data-run>${De(L("w.exp.run"))}</button>
          <button class="btn btn-quiet btn-sm" data-apply hidden>${De(L("w.exp.apply"))}</button>
        </div>
      `;const o=a.querySelector(".exp-body"),l=a.querySelector(".exp-progress i"),c=a.querySelector("[data-run]"),h=a.querySelector("[data-apply]"),u=(d,p)=>{const g=r.metrics.map(_=>{const m=Oc(d,_),f=Oc(p,_),M=A=>_.percent?`${Math.round(A*100)}%`:We(A,_.digits),b=f-m,v=_.percent?`${b>=0?"+":"−"}${Math.round(Math.abs(b)*100)} pts`:n_(b,_.digits);return`<tr>
              <td>${De(L(_.label))}</td>
              <td class="exp-a"><b>${M(m)}</b></td>
              <td class="exp-b"><b>${M(f)}</b></td>
              <td><span class="exp-delta">${v}</span></td>
            </tr>`}).join("");o.innerHTML=`
          <table class="exp-table">
            <thead>
              <tr>
                <th>${De(L("w.exp.results"))}</th>
                <th>${De(L(`w.exp.${r.id}.a`))}</th>
                <th>${De(L(`w.exp.${r.id}.b`))}</th>
                <th>Δ</th>
              </tr>
            </thead>
            <tbody>${g}</tbody>
          </table>
          <div class="exp-conclusion"><strong style="display:block;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#4d7c4a;margin-bottom:3px">${De(L("w.exp.conclusion"))}</strong>${De(L(`w.exp.${r.id}.conclusion`))}</div>
          <p class="tiny muted" style="margin-top:8px">${De(L("w.exp.sameStart"))} · ${De(L("app.illustrative"))}</p>
        `,a.classList.add("is-run"),h.hidden=!1,h.onclick=()=>{this.sim.setControls(r.b),r.b.stores&&(this.sim.stores={...r.b.stores});for(const[_,m]of Object.entries(this.controlInputs))m&&(m.value=this.sim.controls[_],ln(m));this.renderControlReadouts(),this.renderDashboard(),this.syncPresetHighlight(null),Ye(L("w.exp.apply")+" ✓")}};c.addEventListener("click",async()=>{if(this.experimentRunning)return;this.experimentRunning=!0,c.disabled=!0,c.textContent=L("w.exp.running"),l.style.width="0%",o.innerHTML="",await new Promise(g=>setTimeout(g,40));const d=Ic({controls:r.a,stores:r.a.stores,days:r.days});l.style.width="50%";const p=Ic({controls:r.b,stores:r.b.stores,days:r.days});l.style.width="100%",u(d,p),c.disabled=!1,c.textContent=L("w.exp.repeat"),this.experimentRunning=!1}),e.appendChild(a)}),t.appendChild(e),null}setActive(t){this.labActive=t,t&&requestAnimationFrame(()=>this.resizeScene())}resizeScene(){this.scene&&this.scene.resize.apply()}setQuality(t){this.quality=t,this.scene?.setQuality(t);const e=O("#water-quality-text");e&&(e.textContent=L(t==="low"?"app.low":"app.high"));const n=O("#water-quality");n&&(n.dataset.quality=t)}}function Oc(i,t){return t.field==="totals"?i.totals[t.key]??0:t.field==="peak"?i.peak[t.key]??0:t.field==="finalStores"?i.stores[t.key]??0:t.field==="potential"?i.evaporationPotential??0:0}function De(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function B_(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function zc(){const i=O("#rain-banner");if(!i||!i.classList.contains("hidden"))return;const t=O("#rain-banner-text");t&&(t.textContent=L("w.stage.precipitation")+" · "+L("app.scienceNote")),i.classList.remove("hidden")}function Bc(){const i=O("#rain-banner");i&&i.classList.add("hidden")}const tn={id:"sun",nameKey:"s.body.sun",typeKey:"s.type.star",radius:5.4,relativeRadius:109.2,diameterKm:1391400,orbitDays:null,rotationDays:25.38,tiltDeg:7.25,distanceMkm:0,moons:null,color:"#ffcf6a",swatch:"radial-gradient(circle at 35% 30%, #fff6d8, #ffc94a 55%, #e08a1e)",factKey:"s.sun.note"},rs=[{id:"mercury",startAngle:0,nameKey:"s.body.mercury",typeKey:"s.type.terrestrial",diameterKm:4879,relativeRadius:.383,distanceMkm:57.9,orbitDays:88,rotationDays:58.646,tiltDeg:.034,moons:0,color:"#928d84",accent:"#b7b1a5",swatch:"radial-gradient(circle at 34% 30%, #bdb7ab, #8d877c 60%, #565047)",scaleRadius:1.15,orbitRadius:13,atmosphere:null,textureStyle:"mercury",factKey:"s.fact.mercury",facts:{diameter:"4,879 km",orbit:"88 Earth days",rotation:"58.6 Earth days",distance:"57.9 million km",tilt:"0.03°",moons:"0",note:"Mercury is the smallest planet and the fastest: it races around the Sun in 88 Earth days. Its day (sunrise to sunrise) lasts about 176 Earth days, longer than its year!"}},{id:"venus",startAngle:2.2,nameKey:"s.body.venus",typeKey:"s.type.terrestrial",diameterKm:12104,relativeRadius:.949,distanceMkm:108.2,orbitDays:225,rotationDays:-243.025,tiltDeg:177.36,moons:0,color:"#e6c07a",accent:"#f3dcae",swatch:"radial-gradient(circle at 34% 30%, #f6e4bd, #dcb675 60%, #8f6a2f)",scaleRadius:1.6,orbitRadius:19,atmosphere:{color:"#f6e3b4",opacity:.3},textureStyle:"venus",factKey:"s.fact.venus",facts:{diameter:"12,104 km",orbit:"225 Earth days",rotation:"243 Earth days (retrograde)",distance:"108.2 million km",tilt:"177.4°",moons:"0",note:"Venus is the hottest planet at about 465 °C because its thick carbon dioxide atmosphere traps heat. It spins backwards, and so slowly that its day is longer than its year."}},{id:"earth",startAngle:4.3,nameKey:"s.body.earth",typeKey:"s.type.terrestrial",diameterKm:12756,relativeRadius:1,distanceMkm:149.6,orbitDays:365.25,rotationDays:.99727,tiltDeg:23.44,moons:1,color:"#2f6fb0",accent:"#7fc4e8",swatch:"radial-gradient(circle at 34% 30%, #8fd3ef, #2a6dab 55%, #123a5c)",scaleRadius:1.7,orbitRadius:26,atmosphere:{color:"#5fa8de",opacity:.34},textureStyle:"earth",factKey:"s.fact.earth",facts:{diameter:"12,756 km",orbit:"365.25 Earth days",rotation:"23 h 56 min (sidereal)",distance:"149.6 million km",tilt:"23.44°",moons:"1 (the Moon)",note:"Earth is the only planet known to have liquid water oceans on its surface and life. Its 23.4° tilt gives us seasons, and its rotation gives us day and night."}},{id:"mars",startAngle:1.1,nameKey:"s.body.mars",typeKey:"s.type.terrestrial",diameterKm:6792,relativeRadius:.532,distanceMkm:227.9,orbitDays:687,rotationDays:1.02596,tiltDeg:25.19,moons:2,color:"#c1633b",accent:"#e08a5c",swatch:"radial-gradient(circle at 34% 30%, #e79a6d, #b95f37 58%, #6d3520)",scaleRadius:1.35,orbitRadius:34,atmosphere:{color:"#d99a72",opacity:.14},textureStyle:"mars",factKey:"s.fact.mars",facts:{diameter:"6,792 km",orbit:"687 Earth days",rotation:"24 h 37 min",distance:"227.9 million km",tilt:"25.19°",moons:"2 (Phobos, Deimos)",note:"Mars is called the Red Planet because iron oxide (rust) colours its dust. It has the tallest volcano in the solar system, Olympus Mons, about 22 km high."}},{id:"jupiter",startAngle:5.6,nameKey:"s.body.jupiter",typeKey:"s.type.gasgiant",diameterKm:142984,relativeRadius:11.209,distanceMkm:778.6,orbitDays:4333,rotationDays:.41354,tiltDeg:3.13,moons:95,color:"#d8b98c",accent:"#f0dcc0",swatch:"radial-gradient(circle at 34% 30%, #f0dcc0, #cdae80 58%, #7a5c39)",scaleRadius:3.5,orbitRadius:48,atmosphere:{color:"#e3c9a2",opacity:.22},textureStyle:"jupiter",factKey:"s.fact.jupiter",facts:{diameter:"142,984 km",orbit:"4,333 Earth days (11.9 years)",rotation:"9 h 56 min",distance:"778.6 million km",tilt:"3.13°",moons:"95 (NASA, March 2025)",note:"Jupiter is the largest planet — over 1,300 Earths would fit inside it. The Great Red Spot is a storm wider than Earth that has lasted for centuries."}},{id:"saturn",startAngle:3.3,nameKey:"s.body.saturn",typeKey:"s.type.gasgiant",diameterKm:120536,relativeRadius:9.449,distanceMkm:1433.5,orbitDays:10759,rotationDays:.44401,tiltDeg:26.73,moons:274,color:"#e2cb9a",accent:"#f5e8c8",swatch:"radial-gradient(circle at 34% 30%, #f5e8c8, #dcc48f 58%, #8a7345)",scaleRadius:3.1,orbitRadius:62,rings:{inner:1.35,outer:2.35,color:"#e6d6b0",opacity:.85},atmosphere:{color:"#e8d9b6",opacity:.18},textureStyle:"saturn",factKey:"s.fact.saturn",facts:{diameter:"120,536 km",orbit:"10,759 Earth days (29.4 years)",rotation:"10 h 33 min",distance:"1,433.5 million km",tilt:"26.73°",moons:"274 (NASA, March 2025)",note:"Saturn's rings are made of billions of pieces of ice and rock, from dust grains to house-sized boulders. The rings are wide but often less than 1 km thick."}},{id:"uranus",startAngle:.9,nameKey:"s.body.uranus",typeKey:"s.type.icegiant",diameterKm:51118,relativeRadius:4.007,distanceMkm:2872.5,orbitDays:30688,rotationDays:-.71833,tiltDeg:97.77,moons:28,color:"#9fd8de",accent:"#c8eef2",swatch:"radial-gradient(circle at 34% 30%, #d3f1f4, #98d3da 58%, #4d8b93)",scaleRadius:2.4,orbitRadius:72,rings:{inner:1.55,outer:1.72,color:"#b9d6da",opacity:.28},atmosphere:{color:"#a9e2e8",opacity:.2},textureStyle:"uranus",factKey:"s.fact.uranus",facts:{diameter:"51,118 km",orbit:"30,688 Earth days (84.0 years)",rotation:"17 h 14 min (retrograde)",distance:"2,872.5 million km",tilt:"97.77°",moons:"28 (NASA, March 2025)",note:"Uranus is tipped almost completely on its side, so it appears to roll around the Sun. Methane in its atmosphere absorbs red light, which makes the planet look pale blue-green."}},{id:"neptune",startAngle:2.6,nameKey:"s.body.neptune",typeKey:"s.type.icegiant",diameterKm:49528,relativeRadius:3.883,distanceMkm:4495.1,orbitDays:60182,rotationDays:.67125,tiltDeg:28.32,moons:16,color:"#4a6fd4",accent:"#7f9cec",swatch:"radial-gradient(circle at 34% 30%, #8fa8f0, #4364c9 58%, #1d2f77)",scaleRadius:2.35,orbitRadius:79,atmosphere:{color:"#6f8ee6",opacity:.22},textureStyle:"neptune",factKey:"s.fact.neptune",facts:{diameter:"49,528 km",orbit:"60,182 Earth days (164.8 years)",rotation:"16 h 6 min",distance:"4,495.1 million km",tilt:"28.32°",moons:"16 (NASA, March 2025)",note:"Neptune has the strongest winds in the solar system, reaching about 2,100 km/h. It was found in 1846 by mathematics before anyone saw it through a telescope."}}],$n={id:"moon",nameKey:"s.body.moon",typeKey:"s.type.moon",diameterKm:3475,relativeRadius:.2727,distanceKm:384400,orbitDays:27.322,rotationDays:27.322,tiltDeg:6.68,color:"#b9b3a8",swatch:"radial-gradient(circle at 34% 30%, #d5cfc4, #a9a296 60%, #5e5850)",scaleRadius:.45,orbitRadius:2.9,factKey:"s.fact.moonOrbit",facts:{diameter:"3,475 km",orbit:"27.3 Earth days around Earth",rotation:"27.3 Earth days (locked)",distance:"384,400 km from Earth",tilt:"6.68°",moons:"—",note:"The Moon always shows Earth the same face because it is tidally locked: it turns exactly once for every orbit it makes around Earth."}},qh=[tn,...rs,$n];function In(i){return i==="sun"?tn:i==="moon"?$n:rs.find(t=>t.id===i)}function zn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Di(i,{wrap:t=!0}={}){const e=new Li(i);return e.colorSpace=Ae,t&&(e.wrapS=Ei),e.anisotropy=4,e.needsUpdate=!0,e}function Ys(i,t,e,n,s,r=1){const a=i.createRadialGradient(t,e,0,t,e,n);a.addColorStop(0,s.replace("ALPHA",String(r))),a.addColorStop(.7,s.replace("ALPHA",String(r*.6))),a.addColorStop(1,s.replace("ALPHA","0")),i.fillStyle=a,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill()}function k_(){const{canvas:i,ctx:t}=zn(512,256),e=we(101);t.fillStyle="#8f8a80",t.fillRect(0,0,512,256);for(let n=0;n<900;n++){const s=e()*512,r=e()*256,a=1+e()*16,o=110+e()*70;t.fillStyle=`rgba(${o},${o-5},${o-14},${.18+e()*.4})`,t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.fill(),a>6&&(t.strokeStyle=`rgba(230,225,215,${.15+e()*.25})`,t.lineWidth=1+e(),t.beginPath(),t.arc(s,r,a*.92,0,Math.PI*2),t.stroke())}for(let n=0;n<40;n++)Ys(t,e()*512,e()*256,20+e()*45,"rgba(70,66,60,ALPHA)",.22);return Di(i)}function H_(){const{canvas:i,ctx:t}=zn(512,256),e=we(202);t.fillStyle="#d9b778",t.fillRect(0,0,512,256);for(let n=0;n<70;n++){const s=e()*256,r=4+e()*18;t.fillStyle=`rgba(${240+e()*15},${220+e()*20},${170+e()*35},${.16+e()*.3})`,t.beginPath(),t.ellipse(e()*512,s,60+e()*160,r,(e()-.5)*.25,0,Math.PI*2),t.fill()}for(let n=0;n<26;n++)Ys(t,e()*512,e()*256,26+e()*60,"rgba(176,132,68,ALPHA)",.18);return Di(i)}function kc(){const{canvas:i,ctx:t}=zn(1024,512),e=we(303),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#0e3f6b"),n.addColorStop(.5,"#175b90"),n.addColorStop(1,"#0e3f6b"),t.fillStyle=n,t.fillRect(0,0,1024,512);const s="#3f7d46",r="#c8b077";t.fillStyle=s;const a=(c,h,u,d,p,g=0)=>{t.save(),t.translate(c,h),t.rotate(g),t.fillStyle=p,t.beginPath(),t.ellipse(0,0,u,d,0,0,Math.PI*2),t.fill(),t.restore()};a(150,150,78,62,s,-.25),a(190,195,52,40,s,.2),a(120,120,40,30,s),a(280,300,46,78,s,.18),a(300,355,24,40,s,.06),a(520,140,42,30,s,.1),a(540,240,54,62,s,-.06),a(560,300,42,46,r,.05),a(700,140,110,62,s,.05),a(790,190,70,46,s,-.2),a(830,145,46,34,r,.1),a(660,200,42,30,r,.1),a(880,340,54,34,r,-.15),a(400,80,34,26,"#e9f2f6"),a(560,390,40,26,s,.2),a(660,330,26,22,s),a(470,300,26,20,s);const o=t.createLinearGradient(0,0,0,52);o.addColorStop(0,"rgba(255,255,255,0.98)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,1024,52);const l=t.createLinearGradient(0,512,0,440);l.addColorStop(0,"rgba(255,255,255,0.98)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,440,1024,72);for(let c=0;c<90;c++){const h=e()*1024,u=40+e()*430,d=40+e()*160,p=6+e()*18;t.fillStyle=`rgba(255,255,255,${.08+e()*.26})`,t.beginPath(),t.ellipse(h,u,d,p,(e()-.5)*.3,0,Math.PI*2),t.fill()}return Di(i)}function V_(){const{canvas:i,ctx:t}=zn(512,256),e=we(404);t.fillStyle="#b25a34",t.fillRect(0,0,512,256);for(let n=0;n<700;n++){const s=150+e()*80;t.fillStyle=`rgba(${s+30},${s*.62},${s*.38},${.12+e()*.35})`;const r=4+e()*26;t.beginPath(),t.ellipse(e()*512,e()*256,r,r*.8,e()*3,0,Math.PI*2),t.fill()}for(let n=0;n<18;n++)Ys(t,e()*512,60+e()*140,24+e()*40,"rgba(88,44,28,ALPHA)",.4);return t.fillStyle="rgba(255,255,255,0.9)",t.beginPath(),t.ellipse(256,0,120,22,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(180,256,90,16,0,0,Math.PI*2),t.fill(),Di(i)}function Zr({seed:i,colors:t,bands:e=26,turbulence:n=6,spot:s=null,wrapH:r=1024,wrapW:a=512}){const{canvas:o,ctx:l}=zn(r,a),c=we(i),h=a/e;for(let u=0;u<=e;u++){const d=t[u*3%t.length];l.fillStyle=d,l.fillRect(0,u*h-1,r,h+2)}for(let u=0;u<260;u++){const d=c()*a,p=40+c()*260,g=3+c()*12,_=t[c()*t.length|0];l.globalAlpha=.12+c()*.28,l.fillStyle=_,l.beginPath(),l.ellipse(c()*r,d,p,g,(c()-.5)*.05,0,Math.PI*2),l.fill()}l.globalAlpha=1;for(let u=0;u<120;u++){const d=c()*a;l.fillStyle=`rgba(255,255,255,${.02+c()*.05})`,l.fillRect(0,d,r,1+c()*3)}if(s){const u=l.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r);u.addColorStop(0,s.color),u.addColorStop(1,"rgba(150,80,50,0)"),l.fillStyle=u,l.beginPath(),l.ellipse(s.x,s.y,s.r,s.r*.55,0,0,Math.PI*2),l.fill()}return Di(o)}function G_(){return Zr({seed:505,colors:["#e6d3b3","#c9a87c","#f0e2c9","#a97f52","#dcbf95","#b08a60"],bands:22,spot:{x:300,y:330,r:70,color:"rgba(178,88,52,0.85)"}})}function W_(){return Zr({seed:606,colors:["#efdfba","#dcc79b","#f6ecd2","#cbb083","#e5d2ab"],bands:20})}function q_(){return Zr({seed:707,colors:["#bde6ea","#a8d8de","#cdeff2","#9fd0d7"],bands:10})}function X_(){return Zr({seed:808,colors:["#4b6fce","#3d5cb4","#5f83dd","#3a55a8"],bands:14,spot:{x:620,y:300,r:46,color:"rgba(24,40,96,0.7)"}})}function $_(){const{canvas:i,ctx:t}=zn(512,16),e=we(909);t.clearRect(0,0,512,16);for(let s=0;s<512;s++){const r=s/512;let a=.15+.7*Math.abs(Math.sin(r*28))*(.55+.45*Math.sin(r*7));r>.62&&r<.68&&(a*=.12),r>.92&&(a*=.35);const o=220+e()*30;t.fillStyle=`rgba(${o},${o-18},${o-52},${bt(a,0,.92)})`,t.fillRect(s,0,1,16)}const n=new Li(i);return n.colorSpace=Ae,n}function Xh(){const{canvas:i,ctx:t}=zn(512,256),e=we(1010);t.fillStyle="#a9a49a",t.fillRect(0,0,512,256);for(let n=0;n<12;n++)Ys(t,e()*512,e()*256,18+e()*40,"rgba(88,86,80,ALPHA)",.4);for(let n=0;n<420;n++){const s=e()*512,r=e()*256,a=1+e()*9,o=140+e()*60;t.fillStyle=`rgba(${o},${o},${o-6},${.2+e()*.4})`,t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(240,238,232,${.1+e()*.2})`,t.lineWidth=.8,t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.stroke()}return Di(i)}function Y_(){const{canvas:i,ctx:t}=zn(512,256),e=we(1111);t.fillStyle="#ffca55",t.fillRect(0,0,512,256);for(let n=0;n<1200;n++){const s=e()*512,r=e()*256,a=2+e()*14;t.fillStyle=`rgba(255,${180+e()*60},${70+e()*60},${.08+e()*.2})`,t.beginPath(),t.arc(s,r,a,0,Math.PI*2),t.fill()}for(let n=0;n<30;n++)Ys(t,e()*512,e()*256,6+e()*18,"rgba(190,90,20,ALPHA)",.35);return Di(i)}function Hc(i="rgba(255,255,255,1)"){const{canvas:t,ctx:e}=zn(128,128),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,i),n.addColorStop(.35,i.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,i.replace(/[\d.]+\)$/,"0)")),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Li(t);return s.colorSpace=Ae,s}const Fn=new Map;function Ha(i){if(Fn.has(i))return Fn.get(i);let t;switch(i){case"mercury":t=k_();break;case"venus":t=H_();break;case"earth":t=kc();break;case"mars":t=V_();break;case"jupiter":t=G_();break;case"saturn":t=W_();break;case"uranus":t=q_();break;case"neptune":t=X_();break;case"moon":t=Xh();break;case"sun":t=Y_();break;default:t=kc()}return Fn.set(i,t),t}function K_(){if(Fn.has("ring"))return Fn.get("ring");const i=$_();return Fn.set("ring",i),i}function j_(){if(Fn.has("moon"))return Fn.get("moon");const i=Xh();return Fn.set("moon",i),i}const Z_=`
  attribute float aSize;
  attribute float aAlpha;
  uniform float uPixelScale;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelScale / max(-mv.z, 0.6), 0.8, 60.0);
    gl_Position = projectionMatrix * mv;
  }
`,J_=`
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), a);
    #include <colorspace_fragment>
  }
`;class Q_{constructor(t,e,{quality:n="high",onSelect:s}={}){if(this.canvas=t,this.labelHost=e,this.quality=n,this.onSelect=s||(()=>{}),this.simDays=0,this.labelsVisible=!0,this.orbitsVisible=!0,this.rotationOn=!0,this.revolutionOn=!0,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.mode="overview",this.selectedId=null,this.elapsed=0,this.spinOnly=0,this.renderer=Ih(t),!this.renderer)throw new Error("WebGL is not available");this.renderer.toneMapping=ko,this.renderer.toneMappingExposure=1.12,this.scene=new fh,this.scene.background=new St("#050912"),this.camera=Uh(58,.1,4e3),this.camera.position.set(80,100,118),this.controls=Nh(this.camera,t,{minDistance:3.2,maxDistance:520,maxPolarAngle:Math.PI*.94,minPolarAngle:.04}),this.controls.target.set(0,0,0),this.controls.update(),this.qualityRef={current:n},this.resize=Oh(this.renderer,this.camera,t,this.qualityRef),this.resize.apply(),this.raycaster=new jd,this.pointer=new ot,this.pickTargets=[],this.raycastEnabled=!0,this._buildStars(),this._buildLights(),this._buildSun(),this._buildPlanets(),this._buildBelt(),this._buildLabels(),this._bindPointer(),this.cameraTween=null,this._onViewportChange=()=>{this.resize.apply(),this.mode==="overview"&&this.overviewCamera({instant:!0})},window.addEventListener("orientationchange",this._onViewportChange)}_buildStars(){const t=this.quality==="low"?1400:3200,e=we(2468),n=new ye,s=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t);for(let g=0;g<t;g++){const _=e(),m=e(),f=_*Math.PI*2,M=Math.acos(2*m-1),b=900+e()*500;s[g*3]=b*Math.sin(M)*Math.cos(f),s[g*3+1]=b*Math.cos(M)*.7,s[g*3+2]=b*Math.sin(M)*Math.sin(f),r[g]=.9+Math.pow(e(),3)*4.2,a[g]=.35+e()*.65}n.setAttribute("position",new ae(s,3)),n.setAttribute("aSize",new ae(r,1)),n.setAttribute("aAlpha",new ae(a,1));const o=new Ke({vertexShader:Z_,fragmentShader:J_,uniforms:{uPixelScale:{value:900}},transparent:!0,depthWrite:!1});this.starMaterial=o,this.stars=new Bs(n,o),this.stars.frustumCulled=!1,this.scene.add(this.stars);const l=this.quality==="low"?300:700,c=new ye,h=new Float32Array(l*3),u=new Float32Array(l),d=new Float32Array(l);for(let g=0;g<l;g++){const _=e()*Math.PI*2,m=(e()-.5)*.28,f=1e3;h[g*3]=Math.cos(_)*f,h[g*3+1]=Math.sin(m+Math.PI*.16)*f*.55+(e()-.5)*40,h[g*3+2]=Math.sin(_)*f,u[g]=1.6+e()*2.6,d[g]=.05+e()*.14}c.setAttribute("position",new ae(h,3)),c.setAttribute("aSize",new ae(u,1)),c.setAttribute("aAlpha",new ae(d,1));const p=new Bs(c,o.clone());p.frustumCulled=!1,this.scene.add(p)}_buildLights(){this.sunLight=new Xd("#fff4dc",5.2,0,.55),this.sunLight.position.set(0,0,0),this.scene.add(this.sunLight),this.ambient=new Yd("#9dbbe8",.42),this.scene.add(this.ambient)}_buildSun(){const t=new ve;t.name="sun";const e=new Ot(new fn(tn.radius,48,32),new Ge({map:Ha("sun"),color:"#ffd979"}));e.userData.bodyId="sun",t.add(e),this.pickTargets.push(e);const n=new zs(new ds({map:Hc("rgba(255,224,150,1)"),color:"#ffd483",transparent:!0,opacity:.85,blending:Ln,depthWrite:!1}));n.scale.setScalar(tn.radius*4.4),t.add(n);const s=new zs(new ds({map:Hc("rgba(255,244,214,1)"),color:"#fff1c4",transparent:!0,opacity:.28,blending:Ln,depthWrite:!1}));s.scale.setScalar(tn.radius*7),t.add(s);const r=new Kn(tn.radius*1.02,tn.radius*1.22,64),a=new Ot(r,new Ge({color:"#ffd479",transparent:!0,opacity:.24,side:Ie,blending:Ln,depthWrite:!1}));t.add(a),this.scene.add(t),this.sun={group:t,core:e,glow1:n,glow2:s,corona:a}}_buildPlanets(){this.orbitGroup=new ve,this.scene.add(this.orbitGroup),this.planetGroup=new ve,this.scene.add(this.planetGroup),this.planets=[],this.bodyMeshes={};for(const t of rs){const e=new Kn(t.orbitRadius-.055,t.orbitRadius+.055,220);e.rotateX(-Math.PI/2);const n=new Ge({color:"#7f97c4",transparent:!0,opacity:.2,side:Ie,depthWrite:!1}),s=new Ot(e,n);s.userData.planetId=t.id,this.orbitGroup.add(s);const r=new ve;r.rotation.y=t.startAngle,this.planetGroup.add(r);const a=new ve;a.position.x=t.orbitRadius,r.add(a);const o=new ve;o.rotation.z=t.tiltDeg*Wr,a.add(o);const l=new xe({map:Ha(t.textureStyle),roughness:t.textureStyle==="earth"?.72:.86,metalness:.02,emissive:new St(t.color).multiplyScalar(.16)}),c=new Ot(new fn(t.scaleRadius,48,32),l);if(c.position.set(0,0,0),c.userData.bodyId=t.id,c.castShadow=!1,c.receiveShadow=!1,o.add(c),this.pickTargets.push(c),this.bodyMeshes[t.id]=c,t.id==="earth"){this._buildEarthMarker(c,t);const d=new Ke({uniforms:{uSunDir:{value:new E(1,0,0)},uStrength:{value:this.nightStrength??.9}},vertexShader:`
            varying vec3 vNormalW;
            void main() {
              vNormalW = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,fragmentShader:`
            uniform vec3 uSunDir;
            uniform float uStrength;
            varying vec3 vNormalW;
            void main() {
              float lit = dot(normalize(vNormalW), normalize(uSunDir));
              // 1 on the dark side, 0 on the lit side, soft at the terminator
              float darkness = smoothstep(0.16, -0.16, lit) * uStrength;
              gl_FragColor = vec4(0.02, 0.035, 0.07, darkness * 0.86);
              #include <colorspace_fragment>
            }
          `,transparent:!0,depthWrite:!1}),p=new Ot(new fn(t.scaleRadius*1.008,48,32),d);o.add(p),this.earthNightShell=p}if(t.atmosphere){const d=new Ot(new fn(t.scaleRadius*1.055,32,24),new Ge({color:t.atmosphere.color,transparent:!0,opacity:t.atmosphere.opacity,side:Oe,blending:Ln,depthWrite:!1}));o.add(d)}if(t.rings){const d=new Kn(t.scaleRadius*t.rings.inner,t.scaleRadius*t.rings.outer,96,1);d.rotateX(-Math.PI/2.05);const p=new Ge({map:K_(),color:t.rings.color,transparent:!0,opacity:t.rings.opacity,side:Ie,depthWrite:!1}),g=new Ot(d,p);g.userData.bodyId=t.id,o.add(g),this.pickTargets.push(g)}let h=null,u=null;t.id==="earth"&&(h=new ve,c.add(h),u=new Ot(new fn($n.scaleRadius,32,20),new xe({map:j_(),roughness:.95,metalness:0})),u.position.set($n.orbitRadius,0,0),u.userData.bodyId="moon",h.add(u),this.pickTargets.push(u),this.bodyMeshes.moon=u),this.planets.push({data:t,pivot:r,tilt:o,mesh:c,orbit:s,moonPivot:h,moonMesh:u})}}_buildEarthMarker(t,e){const n=new ve;n.name="earth-marker";const s=new Ot(new fn(e.scaleRadius*.055,16,12),new Ge({color:"#ff9a3d"}));s.position.y=e.scaleRadius*1.02,n.add(s);const r=new Ot(new Kn(e.scaleRadius*.08,e.scaleRadius*.13,24),new Ge({color:"#ffb86b",transparent:!0,opacity:.55,side:Ie,depthWrite:!1,blending:Ln}));r.position.y=e.scaleRadius*1.005,r.rotation.x=-Math.PI/2,n.add(r);const a=new Ot(new ei(e.scaleRadius*.008,e.scaleRadius*.008,e.scaleRadius*.34,6),new Ge({color:"#ffb86b",transparent:!0,opacity:.7}));a.position.y=e.scaleRadius*1.17,n.add(a),t.add(n),this.earthMarkerGroup=n,this.earthMarkerPlanetRadius=e.scaleRadius,this.setEarthMarker(78,25)}setEarthMarker(t,e){if(!this.earthMarkerGroup)return;const n=t*(Math.PI/180),s=e*(Math.PI/180),r=1,a=Math.cos(s)*Math.sin(n)*r,o=Math.sin(s)*r,l=Math.cos(s)*Math.cos(n)*r,c=new E(a,o,l).normalize();this.earthMarkerGroup.position.set(0,0,0),this.earthMarkerGroup.quaternion.setFromUnitVectors(new E(0,1,0),c)}resetEarthMarker(){this.setEarthMarker(78,25)}screenToEarthCoords(t,e){const n=this.bodyMeshes.earth;if(!n)return null;const s=this.canvas.getBoundingClientRect(),r=new ot((t-s.left)/s.width*2-1,-((e-s.top)/s.height)*2+1);this.raycaster.setFromCamera(r,this.camera);const a=this.raycaster.intersectObject(n,!1);if(!a.length)return null;const o=n.worldToLocal(a[0].point.clone());o.normalize();const l=Math.asin(bt(o.y,-1,1))*(180/Math.PI);return{lon:(Math.atan2(o.x,o.z)*(180/Math.PI)+360)%360,lat:l}}_buildBelt(){const t=this.quality==="low"?380:850,e=we(3322),n=new Ws(.085,0),s=new xe({color:"#9d9689",roughness:.95,metalness:.05,flatShading:!0}),r=new Cs(n,s,t),a=new jt,o=new mn,l=new E,c=new E;for(let h=0;h<t;h++){const u=e()*Math.PI*2,d=38.5+e()*6.5,p=(e()-.5)*2.4;l.set(Math.cos(u)*d,p,Math.sin(u)*d),o.setFromEuler(new sn(e()*6,e()*6,e()*6));const g=.5+e()*1.7;c.set(g,g,g),a.compose(l,o,c),r.setMatrixAt(h,a)}r.instanceMatrix.needsUpdate=!0,r.visible=!0,this.belt=r,this.scene.add(r)}_buildLabels(){this.labels={};const t=(e,n)=>{const s=document.createElement("button");return s.className="hotspot solar-label",s.dataset.body=e.id,s.textContent=n,s.addEventListener("click",r=>{r.stopPropagation(),this.onSelect(e.id)}),this.labelHost.appendChild(s),s};for(const e of rs)this.labels[e.id]={el:t(e,e.id.toUpperCase()),anchor:null};this.labels.sun={el:t(tn,"SUN"),anchor:null},this.labelOrder=["sun",...rs.map(e=>e.id)]}setLabelTexts(t){for(const[e,n]of Object.entries(this.labels))n.el.textContent=t[e]||e}setLabelsVisible(t){this.labelsVisible=t;for(const e of Object.values(this.labels))e.el.style.display=t?"":"none"}_updateLabels(){if(!this.labelsVisible)return;const t=this.canvas.clientWidth,e=this.canvas.clientHeight,n=new E,s=[],r=t<640,a=new E(0,0,0).project(this.camera),o=(a.x*.5+.5)*t,l=(-a.y*.5+.5)*e;for(const c of this.labelOrder){const h=this.labels[c];if(!h)continue;let u=new E;if(c==="sun")u.set(0,tn.radius,0);else{const R=this.planets.find(C=>C.data.id===c);if(!R)continue;R.mesh.getWorldPosition(u),u.y+=R.data.scaleRadius*1.05}const d=u.clone();n.copy(d).project(this.camera);const p=n.z>1;let g=(n.x*.5+.5)*t,_=(-n.y*.5+.5)*e;const m=this.camera.position.distanceTo(d);let f=!p&&g>-80&&g<t+80&&_>-40&&_<e+40;this.mode==="focus"&&this.selectedId&&c!==this.selectedId&&(f=!1),this.mode==="size"&&(f=!1);const M=r?32:58,b=r?13:20,v=r?14:20;if(f){if(c!=="sun"){let C=g-o,D=_-l;const S=Math.hypot(C,D)||1,y=r?20:12;C/=S,D/=S,g+=C*y,_+=D*y}for(let C=0;C<8&&s.some(S=>Math.abs(S.x-g)<M&&Math.abs(S.y-_)<b);C++)_-=v;const R=(h.el.offsetWidth||60)/2+6;g=bt(g,R,t-R),_=bt(_,16,e-16),s.push({x:g,y:_})}const A=f?bt(1.25-m/520,.25,1):0;h.el.style.opacity=A.toFixed(2),h.el.style.pointerEvents=f&&A>.3?"auto":"none",f&&(h.el.style.left="0",h.el.style.top="0",h.el.style.transform=`translate(-50%, -50%) translate(${g.toFixed(1)}px, ${_.toFixed(1)}px)`)}}_bindPointer(){let t=0,e=0,n=0;this._pointerDown=s=>{t=s.clientX,e=s.clientY,n=performance.now()},this._pointerUp=s=>{if(!this.raycastEnabled||Math.hypot(s.clientX-t,s.clientY-e)>7||performance.now()-n>700)return;const a=this.canvas.getBoundingClientRect();this.pointer.x=(s.clientX-a.left)/a.width*2-1,this.pointer.y=-((s.clientY-a.top)/a.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const o=this.raycaster.intersectObjects(this.pickTargets,!1);if(o.length){const l=o[0].object.userData.bodyId;l&&this.onSelect(l)}},this.canvas.addEventListener("pointerdown",this._pointerDown),this.canvas.addEventListener("pointerup",this._pointerUp)}setRaycastEnabled(t){this.raycastEnabled=t}setSimDays(t){this.simDays=t}_applyOrbitalPositions(){for(const t of this.planets){const e=t.data;if(this.revolutionOn){const n=this.simDays/e.orbitDays*Math.PI*2;t.pivot.rotation.y=n+e.startAngle}if(t.orbit.visible=this.orbitsVisible,this.rotationOn){const n=this.simDays/e.rotationDays*Math.PI*2;t.mesh.rotation.y=n}t.moonPivot&&(this.revolutionOn&&(t.moonPivot.rotation.y=this.simDays/$n.orbitDays*Math.PI*2),this.rotationOn&&(t.moonMesh.rotation.y=this.simDays/$n.rotationDays*Math.PI*2))}this.rotationOn&&(this.sun.core.rotation.y=this.simDays/tn.rotationDays*Math.PI*2)}getBodyWorldPosition(t){if(t==="sun")return new E(0,0,0);const e=this.bodyMeshes[t];return e?e.getWorldPosition(new E):new E}focusBody(t,{instant:e=!1}={}){const n=In(t);if(!n)return;this.selectedId=t,this.mode="focus";const s=this.getBodyWorldPosition(t),r=t==="moon"?$n.scaleRadius:t==="sun"?tn.radius:n.scaleRadius,a=Math.max(r*4.2,t==="moon"?3.4:4),o=new E(.62,.42,.78).normalize(),l=s.clone().add(o.multiplyScalar(a));this._moveCamera(l,s,42,e);for(const[c,h]of Object.entries(this.labels))h.el.classList.toggle("is-active",c===t)}_orbitFill(t,e){const n=this.camera,s=n.position.clone(),r=n.quaternion.clone();n.position.copy(t),n.lookAt(e),n.updateMatrixWorld(!0);const a=new E,o=Math.max(...this.planets.map(c=>c.data.orbitRadius))+4;let l=0;for(let c=0;c<72;c++){const h=c/72*Math.PI*2;a.set(Math.cos(h)*o,0,Math.sin(h)*o).add(e).project(n),l=Math.max(l,Math.abs(a.x),Math.abs(a.y))}return n.position.copy(s),n.quaternion.copy(r),n.updateMatrixWorld(!0),l}_overviewPosition(){const t=new E(-4,0,0),e=(this.camera.aspect||1.7)<1.25,n=e?new E(6,150,74):new E(80,100,118),s=n.clone().normalize();let r=n.length();for(let a=0;a<40;a++){const o=t.clone().add(s.clone().multiplyScalar(r)),l=this._orbitFill(o,t),c=e?.98:.84;if(l>c+.04)r*=1.05;else if(l<c-.04)r*=.96;else break}return{position:t.clone().add(s.multiplyScalar(r)),target:t}}overviewCamera({instant:t=!1}={}){this.mode="overview",this.selectedId=null;for(const n of Object.values(this.labels))n.el.classList.remove("is-active");const e=this._overviewPosition();this._moveCamera(e.position,e.target,58,t)}earthMoonCamera({instant:t=!1}={}){this.mode="earthmoon";const e=this.getBodyWorldPosition("earth"),n=e.clone().add(new E(5.2,3.1,6.4));this._moveCamera(n,e.clone(),44,t)}sizeComparisonCamera({instant:t=!1}={}){this.mode="size",this._moveCamera(new E(0,3,30),new E(0,0,0),46,t)}_moveCamera(t,e,n,s){if(s||this.reducedMotion){this.camera.position.copy(t),this.controls.target.copy(e),this.camera.fov=n,this.camera.updateProjectionMatrix(),this.controls.update(),this.cameraTween=null;return}this.cameraTween={t:0,duration:1.35,fromPos:this.camera.position.clone(),toPos:t.clone(),fromTarget:this.controls.target.clone(),toTarget:e.clone(),fromFov:this.camera.fov,toFov:n,follow:e.clone(),followId:this.selectedId},this.controls.enabled=!1}_updateCameraTween(t){if(!this.cameraTween)return;const e=this.cameraTween;e.t=Math.min(1,e.t+t/e.duration);const n=Dh(e.t);this.camera.position.lerpVectors(e.fromPos,e.toPos,n),this.controls.target.lerpVectors(e.fromTarget,e.toTarget,n),this.camera.fov=Wt(e.fromFov,e.toFov,n),this.camera.updateProjectionMatrix(),this.camera.lookAt(this.controls.target),e.t>=1&&(this.cameraTween=null,this.controls.enabled=!0,this.controls.update())}_followSelected(t){if(this.mode!=="focus"||!this.selectedId||this.cameraTween)return;const n=this.getBodyWorldPosition(this.selectedId).clone().sub(this.controls.target);this.controls.target.addScaledVector(n,Math.min(1,t*6)),this.camera.position.addScaledVector(n,Math.min(1,t*6)),this.controls.update()}update(t,{showBelt:e=!0}={}){this.elapsed+=t;const s=this.renderer.domElement.height/(2*Math.tan(this.camera.fov*Math.PI/360));this.starMaterial&&(this.starMaterial.uniforms.uPixelScale.value=s),this._applyOrbitalPositions(),this.stars.rotation.y=this.elapsed*.0022;const r=1+Math.sin(this.elapsed*.9)*.012;if(this.sun.glow1.scale.setScalar(tn.radius*4.4*r),this.sun.corona.rotation.z=this.elapsed*.05,this.sun.corona.lookAt&&this.sun.corona.quaternion.copy(this.camera.quaternion),this.earthNightShell){const l=this.getBodyWorldPosition("earth").clone().negate().normalize().clone().applyQuaternion(this.bodyMeshes.earth.getWorldQuaternion(new mn).invert());this.earthNightShell.material.uniforms.uSunDir.value.copy(l),this.earthNightShell.material.uniforms.uStrength.value=this.nightStrength??.92}if(this.earthMarkerGroup){const a=this.earthMarkerGroup.children[1];a&&(a.material.opacity=.35+Math.sin(this.elapsed*2.6)*.2)}this.belt.visible=e,e&&(this.belt.rotation.y=this.simDays*22e-5),this._updateCameraTween(t),this.controls.enabled&&this.controls.update(),this._followSelected(t),this.rebuildSizeGroup(),this._updateLabels(),this.renderer.render(this.scene,this.camera)}ensureSizeGroup(){if(this.sizeGroup)return this.sizeGroup;const t=new ve;return t.name="size-comparison",t.visible=!1,this.scene.add(t),this.sizeGroup=t,this.sizeMeshes={},t}rebuildSizeGroup(){const t=document.getElementById("size-caption");if(t&&t.classList.toggle("hidden",this.mode!=="size"),this.mode!=="size"){this.sizeGroup&&(this.sizeGroup.visible=!1),this.planetGroup.visible=!0,this.orbitGroup.visible=this.orbitsVisible,this.sun.group.visible=!0,this.belt.visible=!1;return}this.planetGroup.visible=!1,this.orbitGroup.visible=!1,this.sun.group.visible=!1;const e=this.ensureSizeGroup();if(e.visible=!0,this.belt.visible=!1,e.userData.built)return;e.userData.built=!0;const n=2.9/11.209,s=["jupiter","saturn","uranus","neptune","earth","venus","mars","mercury"],r=1.5;let a=0;for(const l of s)a+=In(l).relativeRadius*n*2+r;a-=r;let o=-a/2;for(const l of s){const c=In(l),h=c.relativeRadius*n,u=new xe({map:Ha(c.textureStyle),roughness:.82,metalness:.02,emissive:new St(c.color).multiplyScalar(.1)}),d=new Ot(new fn(h,48,32),u);d.position.set(o+h,0,0),d.userData.bodyId=l,d.rotation.z=(c.tiltDeg||0)*Wr,e.add(d),this.sizeMeshes[l]=d,this.pickTargets.push(d),o+=h*2+r}e.position.set(0,0,0),this.sizeGroup.userData.totalW=a,this.sizeGroup.position.y=0,this.sunLight.position.set(-14,22,34)}setQuality(t){this.quality=t,this.resize.apply(),this.renderer.setPixelRatio(Fh(t))}dispose(){window.removeEventListener("orientationchange",this._onViewportChange),this.canvas.removeEventListener("pointerdown",this._pointerDown),this.canvas.removeEventListener("pointerup",this._pointerUp),this.resize.disconnect(),this.controls.dispose(),this.renderer.dispose(),this.scene.clear(),this.labelHost.innerHTML=""}}const Va=1,qr=.25,$h=100;function tv(i){const t=Math.log($h/qr);return qr*Math.exp(i/100*t)}function Vc(i){const t=Math.log($h/qr);return Math.log(i/qr)/t*100}class ev{constructor({onSectionChange:t}={}){this.onSectionChange=t||(()=>{}),this.simDays=0,this.speed=1,this.paused=!1,this.quality="high",this.labActive=!1,this.selectedId="earth",this.earthMarker={lon:78,lat:25},this.earthSpinDeg=0,this.earthSpinPlaying=!1,this.scene=null,this._built=!1,this.earthDragging=!1,this._bindControls(),this._bindPlanetList(),this._bindCameraButtons(),this._bindKeyboard(),this._bindLanguage(),this.updateSpeedUI()}createScene(){if(!this._built)try{this.scene=new Q_(O("#solar-canvas"),O("#solar-labels"),{quality:this.quality,onSelect:t=>this.selectBody(t,{fly:!0})}),this._built=!0,this.scene.setLabelTexts(this.labelNames()),this.simDays=0,this.scene.overviewCamera({instant:!0}),O("#solar-info")?.classList.add("hidden")}catch(t){console.error("Solar scene could not start",t),this.onSceneError&&this.onSceneError(t)}}labelNames(){const t={};for(const e of qh)t[e.id]=L(e.nameKey);return t}_bindControls(){const t=O("#solar-speed");t&&(t.value=String(Vc(this.speed)),ln(t),t.addEventListener("input",()=>{this.speed=tv(Number(t.value)),this.updateSpeedUI(),ln(t)}),t.addEventListener("keydown",n=>n.stopPropagation())),O("#btn-solar-pause")?.addEventListener("click",()=>this.togglePause()),O("#btn-solar-reset")?.addEventListener("click",()=>this.reset());const e=(n,s)=>{const r=O(n);r&&r.addEventListener("change",()=>{this[s]=r.checked,s==="rotationOn"&&this.scene&&(this.scene.rotationOn=r.checked),s==="revolutionOn"&&this.scene&&(this.scene.revolutionOn=r.checked),s==="orbitsVisible"&&(this.scene&&(this.scene.orbitsVisible=r.checked),O("#toggle-orbits")&&fs(L("s.ctrl.orbits")+": "+(r.checked?"on":"off"))),s==="labelsVisible"&&this.scene&&this.scene.setLabelsVisible(r.checked),s==="beltVisible"&&this.scene&&(this.scene.belt.visible=r.checked)})};e("#toggle-rotation","rotationOn"),e("#toggle-revolution","revolutionOn"),e("#toggle-orbits","orbitsVisible"),e("#toggle-labels","labelsVisible"),e("#toggle-belt","beltVisible"),this.rotationOn=!0,this.revolutionOn=!0,this.orbitsVisible=!0,this.labelsVisible=!0,this.beltVisible=!0,O("#info-close")?.addEventListener("click",()=>{O("#solar-info")?.classList.add("hidden"),this.selectedId=null,this.scene?.labels&&Object.values(this.scene.labels).forEach(n=>n.el.classList.remove("is-active"))}),O("#info-focus")?.addEventListener("click",()=>{this.selectedId&&this.selectBody(this.selectedId,{fly:!0})}),O("#btn-solar-tour")?.addEventListener("click",()=>this.onStartTour?.())}updateSpeedUI(){const t=O("#out-solar-speed");if(t){const s=this.speed;t.textContent=s>=10?`${s.toFixed(0)}×`:s>=1?`${s.toFixed(1)}×`:`${s.toFixed(2)}×`}const e=O("#base-rate-note");if(e){const s=Va*this.speed;e.textContent=L("s.ctrl.baseRate",{days:s<1?s.toFixed(2):s<10?s.toFixed(1):Math.round(s)})}const n=O("#solar-status");if(n){const s=Va*this.speed,r=this.speed>=10?`${this.speed.toFixed(0)}×`:`${this.speed.toFixed(1)}×`;n.textContent=this.paused?L("app.pause")+" · "+r:`${r} · ${s<1?s.toFixed(2):s.toFixed(1)} d/s`}}togglePause(t){this.paused=t===void 0?!this.paused:t,Kt("#btn-solar-pause").forEach(r=>{r.querySelector(".ico-pause")?.classList.toggle("hidden",this.paused),r.querySelector(".ico-play")?.classList.toggle("hidden",!this.paused);const a=r.querySelector("span");a&&(a.textContent=this.paused?L("app.resume"):L("app.pause"))});const n=O("#btn-pause-top .ico-pause"),s=O("#btn-pause-top .ico-play");n&&n.classList.toggle("hidden",this.paused),s&&s.classList.toggle("hidden",!this.paused),this.updateSpeedUI(),fs(this.paused?L("app.pause"):L("app.resume"))}reset(){this.simDays=0,this.speed=1,this.paused=!1,this.earthSpinDeg=0,this.earthSpinPlaying=!1;const t=O("#solar-speed");t&&(t.value=String(Vc(1)),ln(t));for(const e of["#toggle-rotation","#toggle-revolution","#toggle-orbits","#toggle-labels","#toggle-belt"]){const n=O(e);n&&(n.checked=!0)}this.rotationOn=!0,this.revolutionOn=!0,this.orbitsVisible=!0,this.labelsVisible=!0,this.beltVisible=!0,this.scene&&(this.scene.rotationOn=!0,this.scene.revolutionOn=!0,this.scene.orbitsVisible=!0,this.scene.setLabelsVisible(!0),this.scene.belt.visible=!0,this.scene.overviewCamera(),this.scene.setSimDays(0),this.scene.resetEarthMarker?.()),this.updatePauseUI(),this.updateSpeedUI(),this.updateClock(),this.selectBody("earth",{fly:!1,keepSection:!0}),O("#solar-info")?.classList.add("hidden"),Ye(L("app.reset")+" ✓")}updatePauseUI(){Kt("#btn-solar-pause").forEach(n=>{n.querySelector(".ico-pause")?.classList.toggle("hidden",this.paused),n.querySelector(".ico-play")?.classList.toggle("hidden",!this.paused);const s=n.querySelector("span");s&&(s.textContent=this.paused?L("app.resume"):L("app.pause"))});const t=O("#btn-pause-top .ico-pause"),e=O("#btn-pause-top .ico-play");t&&t.classList.toggle("hidden",this.paused),e&&e.classList.toggle("hidden",!this.paused)}_bindKeyboard(){this._keyHandler=t=>{if(!(!this.labActive||nv(t.target)))if(t.key===" "||t.code==="Space"){if(t.target.closest("input,button,select,textarea"))return;t.preventDefault(),this.togglePause()}else(t.key==="r"||t.key==="R")&&!t.metaKey&&!t.ctrlKey&&this.reset()},window.addEventListener("keydown",this._keyHandler)}_bindPlanetList(){const t=O("#planet-list");if(!t)return;t.innerHTML="";const e=(n,s)=>{const r=document.createElement("button");r.className="planet-item",r.dataset.body=n.id,r.innerHTML=`
        <span class="planet-thumb" style="background:${n.swatch}"></span>
        <span class="planet-item-txt">
          <span class="planet-item-name">${pi(L(n.nameKey))}</span>
          <span class="planet-item-sub">${pi(s)}</span>
        </span>`,r.addEventListener("click",()=>this.selectBody(n.id,{fly:!0})),t.appendChild(r)};e(tn,L("s.type.star"));for(const n of rs)e(n,L(n.typeKey));e($n,L("s.type.moon")),this.refreshPlanetList()}refreshPlanetList(){Kt("#planet-list .planet-item").forEach(t=>{const e=In(t.dataset.body);if(!e)return;t.querySelector(".planet-item-name").textContent=L(e.nameKey);const n=e.id==="sun"?L("s.type.star"):e.id==="moon"?L("s.type.moon"):L(e.typeKey);t.querySelector(".planet-item-sub").textContent=n,t.classList.toggle("is-active",t.dataset.body===this.selectedId)})}selectBody(t,{fly:e=!0,keepSection:n=!1}={}){In(t)&&(this.selectedId=t,this.refreshPlanetList(),this.showInfo(t),e&&this.scene&&this.scene.focusBody(t),n||this.onSectionChange("scene"))}showInfo(t){const e=In(t);if(!e)return;const n=O("#solar-info");if(!n)return;n.classList.remove("hidden"),O("#info-swatch").style.background=e.swatch,O("#info-name").textContent=L(e.nameKey),O("#info-type").textContent=L(t==="sun"?"s.type.star":t==="moon"?"s.type.moon":e.typeKey);const s=O("#info-facts"),r=[];t==="moon"?(r.push(["s.fact.diameter",e.facts.diameter]),r.push(["s.fact.distance",e.facts.distance]),r.push(["s.fact.orbit",e.facts.orbit]),r.push(["s.fact.rotation",e.facts.rotation]),r.push(["s.fact.tilt",e.facts.tilt])):t==="sun"?(r.push([null,`${L("s.fact.diameter")}: ${We(e.diameterKm)} km`]),r.push([null,`${L("s.fact.diameterEarth",{x:(e.diameterKm/12756).toFixed(1)})}`]),r.push([null,`${L("s.fact.rotation")}: ${e.rotationDays.toFixed(2)} Earth days`]),r.push([null,`${L("s.fact.tilt")}: ${e.tiltDeg.toFixed(2)}°`]),r.push([null,`${L("s.fact.distance")}: — (centre of the system)`])):(r.push(["s.fact.diameter",`${We(e.diameterKm)} km`]),r.push(["s.fact.diameterEarth",`${e.relativeRadius.toFixed(2)} ×`]),r.push(["s.fact.orbit",e.facts.orbit]),r.push(["s.fact.rotation",e.rotationDays<0?`${Math.abs(e.rotationDays*24).toFixed(1)} h · ${L("s.fact.retrograde")}`:e.rotationDays<2?`${(e.rotationDays*24).toFixed(1)} h`:`${e.rotationDays.toFixed(1)} Earth days`]),r.push(["s.fact.distance",`${We(e.distanceMkm,1)} million km`]),r.push(["s.fact.tilt",`${e.tiltDeg.toFixed(2)}°`]),r.push(["s.fact.moons",e.facts.moons])),s.innerHTML=r.map(([l,c])=>{const h=l?L(l):"";return h?`<div><dt>${pi(h)}</dt><dd>${pi(c)}</dd></div>`:`<div><dt></dt><dd>${pi(c)}</dd></div>`}).join("");const a=O("#info-fact");a.innerHTML=`<strong style="display:block;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;color:#8fa6cc;margin-bottom:3px">${pi(L("s.fact.fact"))}</strong>${pi(e.facts?.note||L(e.factKey))}`;const o=O("#info-focus");o&&(o.textContent=L("s.focus",{name:L(e.nameKey)}),o.style.display=t==="sun"?"none":"")}_bindCameraButtons(){Kt(".cam-btn").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.cam;if(Kt(".cam-btn").forEach(n=>n.classList.toggle("is-active",n===t)),e==="size"&&O("#solar-info")?.classList.add("hidden"),e==="overview")this.scene?.overviewCamera();else if(e==="earthmoon")this.scene?.earthMoonCamera(),this.showInfo("earth");else if(e==="size"){this.scene?.sizeComparisonCamera();const n=O("#solar-info");n&&n.classList.add("hidden")}e!=="size"&&this.onSectionChange("scene")})})}earthSunDirection(){const t=this.scene?this.scene.getBodyWorldPosition("earth"):{x:32,y:0,z:0},e={x:-t.x,y:-t.y,z:-t.z},n=Math.hypot(e.x,e.y,e.z)||1;return{x:e.x/n,y:e.y/n,z:e.z/n}}computeEarthState(){const t=this.planets_earth||(this.planets_earth=In("earth")),e=this.simDays/t.rotationDays*360+this.earthSpinDeg,n=(this.earthMarker.lon+e)*Wr,s=this.earthSunDirection(),r=Math.atan2(s.z,s.x),a=Math.cos(n-r);let o="day";a<-.03?o="night":Math.abs(a)<=.03&&(o="twilight");let c=(12+(()=>{const p=bt(a,-1,1),g=Math.acos(p)*180/Math.PI;return Math.sin(n-r)>=0?g:-g})()/15+24)%24;const h=this.earthMarker.lat*Wr,d=Math.asin(bt(Math.cos(h)*a,-1,1))*180/Math.PI;return{state:o,localHours:c,sunAltitude:d,cosAngle:a,spin:e}}setEarthMarker(t,e){this.earthMarker.lon=(t%360+360)%360,this.earthMarker.lat=bt(e,-85,85),this.scene?.setEarthMarker?.(this.earthMarker.lon,this.earthMarker.lat),this.refreshEarthPanel()}refreshEarthPanel(){const t=O("#earth-status");if(!t)return;const e=this.computeEarthState();t.classList.toggle("is-night",e.state==="night"),t.classList.toggle("is-twilight",e.state==="twilight");const n=Math.floor(e.localHours),s=Math.floor(e.localHours%1*60),r=String(n).padStart(2,"0"),a=String(s).padStart(2,"0");t.querySelector("h4").textContent=L(`s.earth.state.${e.state}`),t.querySelector(".earth-time").textContent=`${L("s.earth.localTime")}: ${r}:${a}`,t.querySelector(".earth-alt").textContent=`${L("s.earth.sunAltitude")}: ${e.sunAltitude>=0?"+":"−"}${Math.abs(e.sunAltitude).toFixed(0)}°`;const o=t.querySelector(".status-dot");o&&(o.innerHTML=e.state==="night"?'<svg viewBox="0 0 24 24" style="width:17px;height:17px"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>':e.state==="twilight"?'<svg viewBox="0 0 24 24" style="width:17px;height:17px"><path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 4v3M5 8l2 2M19 8l-2 2"/></svg>':'<svg viewBox="0 0 24 24" style="width:17px;height:17px"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M19.1 4.9l-1.9 1.9M6.8 17.2l-1.9 1.9"/></svg>')}update(t){this.labActive&&(this.paused||(this.simDays+=Va*this.speed*t,this.earthSpinPlaying&&(this.earthSpinDeg=(this.earthSpinDeg+t*24)%360)),this.scene&&(this.scene.setSimDays(this.simDays),this.scene.update(t,{showBelt:this.beltVisible})),this.clockTimer=(this.clockTimer||0)+t,this.clockTimer>.1&&(this.clockTimer=0,this.updateClock(),this.earthPanelVisible&&this.refreshEarthPanel()))}updateClock(){const t=this.simDays,e=O("#solar-clock-text");e&&(e.textContent=`Day ${We(Math.floor(t))}`);const n=O("#solar-time-big");n&&(n.textContent=`Day ${We(Math.floor(t))}`);const s=O("#solar-time-years");s&&(s.textContent=L("s.ctrl.earthYears",{years:(t/365.25).toFixed(2)}))}_bindLanguage(){il(()=>{this.scene?.setLabelTexts(this.labelNames()),this.refreshPlanetList(),this.updateSpeedUI(),this.updatePauseUI(),this.selectedId&&this.showInfo(this.selectedId),qs(document),this.earthPanelVisible&&this.refreshEarthPanel()})}setActive(t){this.labActive=t,t&&requestAnimationFrame(()=>this.resizeScene())}resizeScene(){this.scene&&this.scene.resize.apply()}setQuality(t){this.quality=t,this.scene?.setQuality(t);const e=O("#solar-quality-text");e&&(e.textContent=L(t==="low"?"app.low":"app.high"))}}function pi(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function nv(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}const J={lab:"water",quality:localStorage.getItem("jalchakra.quality")||"high",water:null,solar:null,section:{water:"scene",solar:"scene"},loaderDone:!1},as={el:O("#loader"),bar:O("#loader-bar"),pct:O("#loader-pct"),text:O("#loader-text"),title:O("#loader-title"),set(i,t,e){const n=bt(Math.round(i),0,100);this.bar&&(this.bar.style.width=`${n}%`),this.pct&&(this.pct.textContent=`${n}%`),t&&this.text&&(this.text.textContent=t),e&&this.title&&(this.title.textContent=e),this.el?.setAttribute("aria-valuenow",String(n))},hide(){this.el&&(this.el.classList.add("is-out"),setTimeout(()=>this.el?.remove(),600),J.loaderDone=!0)}},Gc=[{pct:8,key:"app.loadingAssets"},{pct:26,key:"app.loadingAssets"},{pct:48,key:"app.loadingModels"},{pct:72,key:"app.loadingModels"},{pct:92,key:"app.loadingModels"}];function Qi(i,t){const e=Gc[Math.min(i,Gc.length-1)];as.set(e.pct,t||L(e.key))}async function iv(){qs(document),document.body.dataset.lab=J.lab,as.set(5,L("app.loadingAssets")),await mi(),Qi(0),await mi(),J.water=new z_({onSectionChange:i=>bn(i)}),J.water.quality=J.quality,Qi(1),await mi(),J.water.createScene(),Qi(2),await mi(),J.solar=new ev({onSectionChange:i=>bn(i)}),J.solar.quality=J.quality,Qi(3),await mi(),J.solar.createScene(),Qi(4),await mi(),av(),rv(),lv(),ov(),xv(),Sv(),Kh(J.quality,{silent:!0}),Yh(J.lab,{instant:!0}),Qi(5,L("app.loadingModels")),await mi(),i_({update:i=>{J.lab==="water"?J.water.update(i):J.solar.update(i)},render:()=>{}}),document.addEventListener("visibilitychange",()=>{}),as.set(100,L("app.loadingModels")),setTimeout(()=>as.hide(),260),sv()}function mi(){return new Promise(i=>requestAnimationFrame(()=>i()))}function sv(){O("#app").classList.remove("hidden"),requestAnimationFrame(()=>{J.water.resizeScene(),J.solar.resizeScene()})}const Dn={water:{title:"app.brand.water",sub:"app.brand.waterSub",other:"app.switchToSolar"},solar:{title:"app.brand.solar",sub:"app.brand.solarSub",other:"app.switchToWater"}};function Yh(i,{instant:t=!1}={}){Dn[i]&&(J.lab=i,document.body.dataset.lab=i,localStorage.setItem("jalchakra.lab",i),O("#lab-water").classList.toggle("hidden",i!=="water"),O("#lab-solar").classList.toggle("hidden",i!=="solar"),O("#brand-title").textContent=L(Dn[i].title),O("#brand-sub").textContent=L(Dn[i].sub),O("#btn-lab-switch").textContent=L(Dn[i].other),Kt(".topnav .nav-btn").forEach(e=>{const n=e.dataset.lab===i;e.classList.toggle("hidden",!n),n&&e.classList.toggle("is-active",e.dataset.section===J.section[i])}),J.water.setActive(i==="water"),J.solar.setActive(i==="solar"),i==="water"?(requestAnimationFrame(()=>J.water.resizeScene()),J.water.updatePauseUI()):(requestAnimationFrame(()=>J.solar.resizeScene()),J.solar.updatePauseUI(),J.solar.updateSpeedUI()),ps(),t||fs(L(Dn[i].title)))}function rv(){O("#btn-lab-switch")?.addEventListener("click",()=>{const i=J.lab==="water"?"solar":"water";Yh(i),bn("scene")})}function av(){O("#btn-pause-top")?.addEventListener("click",()=>{J.lab==="water"?J.water.togglePause():J.solar.togglePause()}),O("#btn-reset-top")?.addEventListener("click",()=>{J.lab==="water"?J.water.reset():J.solar.reset()}),O("#btn-lang")?.addEventListener("click",()=>{const i=B0(),t=O("#btn-lang");t&&(t.textContent=i.toUpperCase()),O("#brand-title").textContent=L(Dn[J.lab].title),O("#brand-sub").textContent=L(Dn[J.lab].sub),O("#btn-lab-switch").textContent=L(Dn[J.lab].other),cv(),Ye(Ch()==="hi"?"भाषा: हिन्दी":"Language: English")}),O("#btn-help")?.addEventListener("click",()=>jh()),O("#btn-fullscreen")?.addEventListener("click",()=>{Ph()}),document.addEventListener("fullscreenchange",()=>{document.body.classList.toggle("is-fullscreen",Tc());const i=O("#btn-fullscreen");i&&i.setAttribute("aria-label",Tc()?L("app.exitFullscreen"):L("app.fullscreen"))}),O("#btn-menu")?.addEventListener("click",()=>{(J.lab==="water"?O("#water-left"):O("#solar-left"))?.classList.toggle("is-open")}),Kt(".rail-close").forEach(i=>{i.addEventListener("click",()=>{document.getElementById(i.dataset.closeRail)?.classList.remove("is-open")})}),O("#water-quality")?.addEventListener("click",()=>Wc()),O("#solar-quality")?.addEventListener("click",()=>Wc()),O("#water-camreset")?.addEventListener("click",()=>J.water.scene?.resetCamera()),O("#solar-camreset")?.addEventListener("click",()=>{J.solar.scene?.overviewCamera(),Kt(".cam-btn").forEach(i=>i.classList.toggle("is-active",i.dataset.cam==="overview"))}),bv()}function Wc(){const i=J.quality==="high"?"low":"high";Kh(i),Ye(`${L("app.quality")}: ${L(i==="high"?"app.high":"app.low")}`)}function Kh(i,{silent:t=!1}={}){J.quality=i,localStorage.setItem("jalchakra.quality",i),J.water?.setQuality(i),J.solar?.setQuality(i);const e=O("#water-quality-text"),n=O("#solar-quality-text");e&&(e.textContent=L(i==="low"?"app.low":"app.high")),n&&(n.textContent=L(i==="low"?"app.low":"app.high")),t||fs(`${L("app.quality")}: ${i}`)}function bn(i){const t=J.lab;if(["scene","experiments","quiz","compare","earthlab"].includes(i)){if(J.section[t]=i,Kt(".topnav .nav-btn").forEach(e=>{e.dataset.lab===t&&e.classList.toggle("is-active",e.dataset.section===i)}),i==="scene"){Xs()&&Qn(),al()&&Ds(),ps();return}i==="experiments"?hv():i==="quiz"?dv():i==="compare"?pv():i==="earthlab"&&gv()}}function ov(){Kt(".topnav .nav-btn").forEach(i=>{i.addEventListener("click",()=>{i.dataset.lab===J.lab&&(bn(i.dataset.section),ps())})}),Kt('[data-open="about"]').forEach(i=>{i.addEventListener("click",()=>vv())}),Kt("#mobile-tabs button").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.mobile,e=J.lab==="solar";let n;e?n=O(t==="views"?"#solar-left":"#solar-right"):n=O(t==="views"?"#water-left":"#water-right");const s=n?.classList.contains("is-open"),r=i.classList.contains("is-active");if(ps(),(!s||!r)&&(n?.classList.add("is-open"),n&&(n.scrollTop=0),i.classList.add("is-active"),n)){const a=t==="views"?null:t;Kt("[data-mobile-section]",n).forEach(l=>{l.classList.toggle("is-mobile-hidden",!!a&&l.dataset.mobileSection!==a)});const o=n.querySelector(".rail-head h2");if(o&&a){const l=e?a==="data"?"app.time":"s.panel.time":a==="data"?"w.panel.dashboard":"w.panel.controls";o.textContent=L(l)}}})})}function ps(){Kt(".rail").forEach(i=>i.classList.remove("is-open")),Kt("#mobile-tabs button").forEach(i=>i.classList.remove("is-active")),Kt("[data-mobile-section]").forEach(i=>i.classList.remove("is-mobile-hidden"))}function lv(){O("#drawer-close")?.addEventListener("click",()=>{Qn(),bn("scene")}),O("#drawer-scrim")?.addEventListener("click",()=>{Qn(),bn("scene")}),O("#modal-close")?.addEventListener("click",()=>{Ds(),Ga()}),O("#modal-scrim")?.addEventListener("click",()=>{Ds(),Ga()}),document.addEventListener("keydown",i=>{i.key==="Escape"&&(Xs()?(Qn(),bn("scene")):al()?(Ds(),Ga()):(ps(),Kt(".info-card").forEach(t=>t.id!=="solar-info"&&t.remove())))})}function Ga(){J.section[J.lab]==="quiz"&&bn("scene")}function cv(){Xs()&&(O("#drawer-title").textContent,Qn(),bn(J.section[J.lab])),al()&&Ds(),Kt(".info-card").forEach(i=>i.id!=="solar-info"&&i.remove())}function hv(){J.lab==="water"&&sl(L("w.exp.title"),i=>J.water.buildExperimentsPanel(i),{onClose:()=>{J.section.water==="experiments"&&(J.section.water="scene"),Kt('.topnav .nav-btn[data-lab="water"]').forEach(i=>i.classList.toggle("is-active",i.dataset.section==="scene")),ps()}})}const uv={water:{heading:"w.quiz.title",intro:"w.quiz.intro",questions:[1,2,3,4,5].map(i=>({q:`w.quiz.q${i}`,answers:Array.from({length:i===1||i===4?3:4},(t,e)=>`w.quiz.q${i}.a${e}`),correct:{1:1,2:1,3:0,4:1,5:1}[i],explanation:`w.quiz.q${i}.e`})),finals:["w.quiz.final.poor","w.quiz.final.mid","w.quiz.final.great"]},solar:{heading:"s.quiz.title",intro:"s.quiz.intro",questions:[1,2,3,4,5].map(i=>({q:`s.quiz.q${i}`,answers:Array.from({length:4},(t,e)=>`s.quiz.q${i}.a${e}`),correct:{1:1,2:1,3:1,4:1,5:2}[i],explanation:`s.quiz.q${i}.e`})),finals:["s.quiz.final.poor","s.quiz.final.mid","s.quiz.final.great"]}};function dv(){const i=uv[J.lab];i&&rl(L(i.heading),"",{onBuild:t=>fv(t,i)})}function fv(i,t){let e=0,n=0;const s=[],r=()=>{if(e>=t.questions.length){const u=Math.round(n/t.questions.length*100),d=u>=80?t.finals[2]:u>=50?t.finals[1]:t.finals[0];i.innerHTML=`
        <div class="quiz-wrap">
          <div class="quiz-result">
            <div class="score-big">${n}/${t.questions.length}</div>
            <div class="score-sub">${Pt(L("app.score"))} · ${u}%</div>
            <p>${Pt(L(d))}</p>
            <button class="btn btn-primary" data-restart>${Pt(L("app.tryAgain"))}</button>
          </div>
        </div>`,i.querySelector("[data-restart]").addEventListener("click",()=>{e=0,n=0,s.length=0,r()});return}const a=t.questions[e];i.innerHTML=`
      <div class="quiz-wrap">
        <div class="quiz-head">
          <h3 style="font-family:var(--font-sans);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-mute);margin:0">${Pt(L(t.heading))}</h3>
          <span class="quiz-progress">${e+1} / ${t.questions.length}</span>
        </div>
        <div class="quiz-bar">
          ${t.questions.map((u,d)=>`<i class="${d<s.length?s[d]?"is-done":"is-miss":d===e?"is-current":""}"></i>`).join("")}
        </div>
        <h4 class="quiz-q">${Pt(L(a.q))}</h4>
        <div class="quiz-opts">
          ${a.answers.map((u,d)=>`<button class="quiz-opt" data-answer="${d}">
                <span class="opt-letter">${String.fromCharCode(65+d)}</span>
                <span>${Pt(L(u))}</span>
              </button>`).join("")}
        </div>
        <div class="quiz-explain hidden" id="quiz-explain">
          <strong>${Pt(L("app.explanation"))}</strong>
          <span></span>
        </div>
        <div class="quiz-footer">
          <span class="quiz-score-pill">${Pt(L("app.score"))}: ${n}</span>
          <button class="btn btn-primary btn-sm" data-next disabled>${e===t.questions.length-1?Pt(L("app.finish")):Pt(L("app.next"))}</button>
        </div>
      </div>`;const o=Array.from(i.querySelectorAll(".quiz-opt")),l=i.querySelector("#quiz-explain"),c=i.querySelector("[data-next]");let h=!1;o.forEach((u,d)=>{u.addEventListener("click",()=>{if(h)return;h=!0;const p=d===a.correct;p&&(n+=1),s[e]=p,o.forEach((g,_)=>{g.disabled=!0,_===a.correct?g.classList.add("is-correct"):_===d&&g.classList.add("is-wrong")}),l.classList.remove("hidden"),l.querySelector("span").textContent=L(a.explanation),c.disabled=!1,c.focus({preventScroll:!0}),i.querySelector(".quiz-score-pill").textContent=`${L("app.score")}: ${n}`})}),c.addEventListener("click",()=>{e+=1,r(),i.scrollTop=0,i.parentElement.scrollTop=0})};return r(),null}function pv(){J.lab==="solar"&&sl(L("s.compare.title"),i=>mv(i),{onClose:()=>{J.section.solar==="compare"&&(J.section.solar="scene"),Kt('.topnav .nav-btn[data-lab="solar"]').forEach(i=>i.classList.toggle("is-active",i.dataset.section==="scene"))}})}function mv(i){const t={a:"earth",b:"jupiter"};i.innerHTML=`
    <div class="compare-wrap">
      <p class="quiz-intro">${Pt(L("s.compare.intro"))}</p>
      <div class="compare-pickers">
        <select class="compare-select" id="cmp-a"></select>
        <span class="compare-vs">vs</span>
        <select class="compare-select" id="cmp-b"></select>
      </div>
      <div class="compare-stage">
        <div class="compare-bubble">
          <div class="bubble-wrap"><div class="bubble" id="bubble-a"></div></div>
          <strong id="cmp-a-name"></strong>
          <span id="cmp-a-dia"></span>
        </div>
        <div class="compare-bubble">
          <div class="bubble-wrap"><div class="bubble" id="bubble-b"></div></div>
          <strong id="cmp-b-name"></strong>
          <span id="cmp-b-dia"></span>
        </div>
      </div>
      <p class="compare-note" id="cmp-ratio"></p>
      <table class="compare-table">
        <thead><tr><th></th><th id="th-a"></th><th id="th-b"></th></tr></thead>
        <tbody id="cmp-rows"></tbody>
      </table>
      <button class="btn btn-soft btn-block" id="cmp-3d">${Pt(L("s.compare.view3d"))}</button>
    </div>`;const e=i.querySelector("#cmp-a"),n=i.querySelector("#cmp-b"),s=qh.filter(a=>a.id!=="moon");for(const a of[e,n])a.innerHTML=s.map(o=>`<option value="${o.id}">${Pt(L(o.nameKey))}</option>`).join("");e.value=t.a,n.value=t.b;const r=()=>{const a=In(t.a),o=In(t.b),l=142984,c=bt(Math.sqrt(a.diameterKm/l)*120,12,120),h=bt(Math.sqrt(o.diameterKm/l)*120,12,120),u=i.querySelector("#bubble-a"),d=i.querySelector("#bubble-b");u.style.width=`${c}px`,u.style.height=`${c}px`,u.style.background=a.swatch,d.style.width=`${h}px`,d.style.height=`${h}px`,d.style.background=o.swatch,i.querySelector("#cmp-a-name").textContent=L(a.nameKey),i.querySelector("#cmp-b-name").textContent=L(o.nameKey),i.querySelector("#cmp-a-dia").textContent=`${We(a.diameterKm)} km`,i.querySelector("#cmp-b-dia").textContent=`${We(o.diameterKm)} km`,i.querySelector("#th-a").textContent=L(a.nameKey),i.querySelector("#th-b").textContent=L(o.nameKey);const p=a.diameterKm/o.diameterKm,g=i.querySelector("#cmp-ratio");t.a===t.b?g.textContent=L("s.compare.more"):Math.abs(p-1)<.02?g.textContent=L("s.compare.equal"):p>1?g.textContent=L("s.compare.ratio",{a:L(a.nameKey),b:L(o.nameKey),ratio:p.toFixed(2)}):g.textContent=L("s.compare.ratio",{a:L(o.nameKey),b:L(a.nameKey),ratio:(1/p).toFixed(2)});const _=[["s.compare.diameter",m=>`${We(m.diameterKm)} km`],["s.fact.diameterEarth",m=>`${m.relativeRadius.toFixed(2)} ×`],["s.compare.orbit",m=>m.facts?.orbit||(m.orbitDays?`${We(m.orbitDays)} days`:"—")],["s.compare.rotation",m=>m.rotationDays<0?`${Math.abs(m.rotationDays).toFixed(1)} d (retrograde)`:m.rotationDays<2?`${(m.rotationDays*24).toFixed(1)} h`:`${m.rotationDays.toFixed(1)} d`],["s.compare.distance",m=>m.distanceMkm?`${We(m.distanceMkm,1)} M km`:"—"],["s.compare.tilt",m=>`${m.tiltDeg.toFixed(2)}°`],["s.compare.moons",m=>m.moons===null||m.moons===void 0?"—":`${m.moons}`]];i.querySelector("#cmp-rows").innerHTML=_.map(([m,f])=>`<tr><td>${Pt(L(m))}</td><td>${Pt(f(a))}</td><td>${Pt(f(o))}</td></tr>`).join("")};return e.addEventListener("change",()=>{t.a=e.value,r()}),n.addEventListener("change",()=>{t.b=n.value,r()}),i.querySelector("#cmp-3d").addEventListener("click",()=>{Qn(),J.section.solar="scene",J.solar.scene?.sizeComparisonCamera(),Kt(".cam-btn").forEach(a=>a.classList.toggle("is-active",a.dataset.cam==="size")),Ye(L("s.compare.view3d")+" · "+L("s.ctrl.scale"),"warn",5200)}),r(),null}function gv(){J.lab==="solar"&&sl(L("s.earth.title"),i=>_v(i),{onClose:()=>{J.solar.earthPanelVisible=!1,J.solar.scene?.setRaycastEnabled(!0),J.section.solar==="earthlab"&&(J.section.solar="scene"),Kt('.topnav .nav-btn[data-lab="solar"]').forEach(i=>i.classList.toggle("is-active",i.dataset.section==="scene"))}})}function _v(i){const t=J.solar;t.earthPanelVisible=!0,t.scene?.earthMoonCamera(),Kt(".cam-btn").forEach(p=>p.classList.toggle("is-active",p.dataset.cam==="earthmoon")),t.showInfo("earth"),i.innerHTML=`
    <div class="earthlab-wrap">
      <p class="quiz-intro">${Pt(L("s.earth.intro"))}</p>
      <div class="earth-status" id="earth-status">
        <span class="status-dot"></span>
        <div>
          <h4>${Pt(L("s.earth.state.day"))}</h4>
          <p><span class="earth-time"></span> · <span class="earth-alt"></span></p>
        </div>
      </div>
      <div class="earth-controls">
        <div class="ctrl">
          <label for="earth-lon"><span>${Pt(L("s.earth.marker"))}</span><b id="earth-lon-out">${Math.round(t.earthMarker.lon)}° E</b></label>
          <input type="range" id="earth-lon" min="0" max="359" step="1" value="${t.earthMarker.lon}" />
        </div>
        <div class="ctrl">
          <label for="earth-lat"><span>${Pt(L("s.earth.latitude"))}</span><b id="earth-lat-out">${t.earthMarker.lat.toFixed(0)}°</b></label>
          <input type="range" id="earth-lat" min="-80" max="80" step="1" value="${t.earthMarker.lat}" />
        </div>
        <div class="ctrl">
          <label><span>${Pt(L("s.earth.spin"))}</span><b id="earth-spin-out">${Math.round(t.earthSpinDeg)}°</b></label>
          <input type="range" id="earth-spin" min="0" max="359" step="1" value="${Math.round(t.earthSpinDeg)}" />
        </div>
        <div class="btn-row">
          <button class="btn btn-soft" id="earth-play">${Pt(L("s.earth.play"))}</button>
          <button class="btn btn-quiet" id="earth-reset">${Pt(L("s.earth.reset"))}</button>
        </div>
      </div>
      <p class="earth-tip">${Pt(L("s.earth.hint"))}</p>
      <p class="earth-note">${Pt(L("s.earth.seasonNote"))}</p>
      <p class="exp-intro" style="margin-top:-4px">${Pt(L("s.earth.rotationNote"))}</p>
    </div>`;const e=i.querySelector("#earth-lon"),n=i.querySelector("#earth-lat"),s=i.querySelector("#earth-spin"),r=i.querySelector("#earth-lon-out"),a=i.querySelector("#earth-lat-out"),o=i.querySelector("#earth-spin-out"),l=i.querySelector("#earth-play");Si(i);const c=()=>{r.textContent=`${Math.round(t.earthMarker.lon)}° E`,a.textContent=`${t.earthMarker.lat.toFixed(0)}°`,o.textContent=`${Math.round(t.earthSpinDeg)}°`,t.refreshEarthPanel()};e.addEventListener("input",()=>{t.setEarthMarker(Number(e.value),t.earthMarker.lat),r.textContent=`${Math.round(t.earthMarker.lon)}° E`}),n.addEventListener("input",()=>{t.setEarthMarker(t.earthMarker.lon,Number(n.value)),a.textContent=`${t.earthMarker.lat.toFixed(0)}°`}),s.addEventListener("input",()=>{t.earthSpinDeg=Number(s.value),o.textContent=`${Math.round(t.earthSpinDeg)}°`,t.refreshEarthPanel()}),l.addEventListener("click",()=>{t.earthSpinPlaying=!t.earthSpinPlaying,l.textContent=t.earthSpinPlaying?`${L("app.pause")}`:L("s.earth.play"),l.classList.toggle("is-on",t.earthSpinPlaying)}),i.querySelector("#earth-reset").addEventListener("click",()=>{t.earthSpinDeg=0,t.earthSpinPlaying=!1,l.textContent=L("s.earth.play"),t.setEarthMarker(78,25),e.value=String(Math.round(t.earthMarker.lon)),n.value=String(Math.round(t.earthMarker.lat)),s.value="0",Si(i),c()}),t.scene?.setRaycastEnabled(!1),(()=>{const p=document.querySelector("#solar-canvas");if(!p||p.dataset.markerDrag)return;p.dataset.markerDrag="1";const g=m=>{if(!t.earthDragging)return;const f=t.scene?.screenToEarthCoords(m.clientX,m.clientY);f&&(t.setEarthMarker(f.lon,f.lat),e&&(e.value=String(Math.round(t.earthMarker.lon))),n&&(n.value=String(Math.round(t.earthMarker.lat))),r.textContent=`${Math.round(t.earthMarker.lon)}° E`,a.textContent=`${t.earthMarker.lat.toFixed(0)}°`)},_=()=>{t.earthDragging&&(t.earthDragging=!1,p.style.cursor="")};p.addEventListener("pointerdown",m=>{J.section.solar!=="earthlab"||m.button!==0||(t.earthDragging=!0,p.style.cursor="grabbing",t.scene.controls.enabled=!1)}),window.addEventListener("pointermove",g),window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_)})();const u=()=>{t.scene&&(t.scene.controls.enabled=!0),t.earthDragging=!1},d=setInterval(()=>{document.querySelector("#earth-status")?c():(clearInterval(d),u(),t.scene?.setRaycastEnabled(!0))},120);return c(),null}function jh(){const i=J.lab==="water",t=i?"w.help":"s.help",e=`
    <h3>${Pt(L(`${t}.title`))}</h3>
    <ul>
      <li>${Pt(L(`${t}.drag`))}</li>
      ${i?`<li>${Pt(L("w.help.labels"))}</li>
           <li>${Pt(L("w.help.sliders"))}</li>
           <li>${Pt(L("w.help.presets"))}</li>
           <li>${Pt(L("w.help.rain"))}</li>
           <li>${Pt(L("w.help.experiments"))}</li>
           <li>${Pt(L("w.help.reset"))}</li>`:`<li>${Pt(L("s.help.click"))}</li>
           <li>${Pt(L("s.help.speed"))}</li>
           <li>${Pt(L("s.help.motion"))}</li>
           <li>${Pt(L("s.help.labels"))}</li>
           <li>${Pt(L("s.help.earth"))}</li>`}
    </ul>
    <h3>${Pt(L("app.keyboard"))}</h3>
    <p>${Pt(L(`${t}.keys`))}</p>
    <h3>${Pt(L("app.aboutScience"))}</h3>
    <p>${Pt(L(i?"w.about.p5":"s.about.p4"))}</p>
    <div class="callout">${Pt(L("app.offlineNote"))}</div>
  `;rl(L("app.help"),e)}function vv(){const i=J.lab==="water",t=i?[[L("w.about.src1"),"https://www.usgs.gov/water-science-school/water-cycle"],[L("w.about.src2"),"https://www.usgs.gov/special-topics/water-science-school/science/water-cycle-schools"],[L("w.about.src3"),"https://www.nasa.gov/water-cycle/"],[L("w.about.src4"),"https://gpm.nasa.gov/education/water-cycle"]]:[[L("s.about.src1"),"https://nssdc.gsfc.nasa.gov/planetary/factsheet/"],[L("s.about.src2"),"https://science.nasa.gov/solar-system/planets/"],[L("s.about.src3"),"https://science.nasa.gov/sun/"],[L("s.about.src4"),"https://science.nasa.gov/moon/"]],e=i?["w.about.p1","w.about.p2","w.about.p3","w.about.p4","w.about.p5"]:["s.about.p1","s.about.p2","s.about.p3","s.about.p4","s.about.p5"],n=`
    <h3>${Pt(L("app.aboutScience"))}</h3>
    ${e.map(s=>`<p>${Pt(L(s))}</p>`).join("")}
    ${i?"":`<p class="exp-intro">${Pt(L("s.about.moonNote"))}</p>`}
    <div class="callout">${Pt(L(i?"app.illustrative":"s.ctrl.scale"))}</div>
    <h3>${Pt(L("app.sources"))}</h3>
    <ul class="source-list">
      ${t.map(([s,r])=>`<li><a href="${r}" target="_blank" rel="noopener noreferrer">${Pt(s)}</a><span>${Pt(r)}</span></li>`).join("")}
    </ul>
    <div class="callout" style="margin-top:12px">${Pt(L("app.offlineNote"))}</p>
  `;rl(L("app.about"),n)}const hl={water:{steps:[1,2,3,4,5,6].map(i=>({title:`w.tour.s${i}.title`,text:`w.tour.s${i}.text`})),enter:i=>{const t=J.water;switch(i){case 0:t.scene?.flyTo("overview"),t.paused=!1,t.updatePauseUI();break;case 1:{t.scene?.flyTo("evaporation"),t.sim.setControls({sunlight:100,cooling:4}),t.controlInputs.sunlight.value="100",t.controlInputs.cooling.value="4",Si(O("#water-right")),t.renderControlReadouts(),t.syncPresetHighlight(null),t.paused=!1,t.updatePauseUI();break}case 2:{t.scene?.flyTo("clouds"),t.sim.setControls({sunlight:70,temperature:28,humidity:88,cooling:13});for(const e of["sunlight","temperature","humidity","cooling"])t.controlInputs[e].value=String(t.sim.controls[e]);Si(O("#water-right")),t.renderControlReadouts();break}case 3:t.scene?.flyTo("rain"),t.sim.stores.cloud<60&&(t.sim.stores.cloud=90),t.triggerRain();break;case 4:t.scene?.flyTo("underground"),t.showStage("infiltration");break;case 5:t.scene?.flyTo("cycle"),t.paused=!1,t.updatePauseUI();break}},exit:()=>{}},solar:{steps:[1,2,3,4,5].map(i=>({title:`s.tour.s${i}.title`,text:`s.tour.s${i}.text`})),enter:i=>{const t=J.solar;switch(i){case 0:t.scene?.overviewCamera(),t.speed=1,t.paused=!1,t.updateSpeedUI();break;case 1:t.scene?.overviewCamera(),t.speed=30,t.updateSpeedUI(),O("#solar-speed").value=String(Math.round(Math.log(30/.25)/Math.log(400)*100)),Si(O("#solar-right"));break;case 2:t.selectBody("earth",{fly:!0}),t.speed=3,t.updateSpeedUI(),O("#solar-speed").value=String(Math.round(Math.log(3/.25)/Math.log(400)*100)),Si(O("#solar-right"));break;case 3:t.selectBody("jupiter",{fly:!0}),bn("compare");break;case 4:Xs()&&Qn(),t.scene?.overviewCamera();break}},exit:()=>{}}};let de=null;function xv(){O("#tour-next")?.addEventListener("click",()=>yv()),O("#tour-prev")?.addEventListener("click",()=>wv()),O("#tour-exit")?.addEventListener("click",()=>Zh()),O("#tour-pause")?.addEventListener("click",()=>{if(!de)return;de.paused=!de.paused;const i=O("#tour-pause");i&&(i.textContent=de.paused?L("app.resume"):L("app.pause")),J.lab==="water"?J.water.togglePause(de.paused):J.solar.togglePause(de.paused)})}function qc(){const i=hl[J.lab];i&&(de={step:0,total:i.steps.length,paused:!1,autoTimer:null},O("#tour-bar")?.classList.remove("hidden"),O("#tour-pause")&&(O("#tour-pause").textContent=L("app.pause")),J.lab==="water"?J.water.togglePause(!1):J.solar.togglePause(!1),Jr())}function Jr(){if(!de)return;const i=hl[J.lab],t=i.steps[de.step];O("#tour-step").textContent=L("app.tourStep",{n:de.step+1,total:de.total}),O("#tour-title").textContent=L(t.title),O("#tour-text").textContent=L(t.text),O("#tour-prev").disabled=de.step===0,O("#tour-next").textContent=de.step===de.total-1?L("app.finish"):L("app.next"),i.enter(de.step)}function yv(){if(de){if(de.step>=de.total-1){Zh(),Ye(L("app.tour")+" ✓");return}de.step+=1,Jr()}}function wv(){!de||de.step===0||(de.step-=1,Jr())}function Zh(){if(!de)return;hl[J.lab]?.exit?.(),de=null,O("#tour-bar")?.classList.add("hidden"),Xs()&&Qn()}function bv(){document.addEventListener("keydown",i=>{if(Mv(i.target))return;const t=i.key.toLowerCase();if(t==="f")!i.metaKey&&!i.ctrlKey&&Ph();else if(t==="l")O("#btn-lang")?.click();else if(t==="?"||t==="/"&&i.shiftKey)jh();else if(t==="p"||t===" "){const e=J.lab==="solar"?J.solar:J.water;e&&e.togglePause&&(i.preventDefault(),e.togglePause())}})}function Sv(){J.water.onStartTour=()=>qc(),J.solar.onStartTour=()=>qc(),il(()=>{qs(document),O("#btn-lab-switch").textContent=L(Dn[J.lab].other),O("#btn-lang").textContent=Ch().toUpperCase(),de&&Jr();const i=O("#solar-quality-text");i&&(i.textContent=J.quality==="low"?L("app.low"):L("app.high"));const t=O("#water-quality-text");t&&(t.textContent=J.quality==="low"?L("app.low"):L("app.high")),J.lab==="solar"&&J.solar.updateSpeedUI()}),window.__labs={water:J.water,solar:J.solar,app:J},localStorage.getItem("jalchakra.seenHint")||(localStorage.setItem("jalchakra.seenHint","1"),setTimeout(()=>{Ye(L("app.help")+": "+L(J.lab==="water"?"w.help.drag":"s.help.drag"),"info",6500)},1600)),window.__arena_announce=fs,Si(document)}function Mv(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function Jh(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}function Qh(){const i=O("#webgl-fallback");i&&(i.classList.remove("hidden"),O("#fallback-title").textContent=L("app.webglTitle"),O("#fallback-body").textContent=L("app.webglBody"),O("#btn-retry-webgl").textContent=L("app.retry"),as.hide())}window.addEventListener("error",i=>{J.loaderDone||console.error(i.error||i.message)});const Lr=(window.location.hash||"").replace("#","").toLowerCase();if(Lr==="solar"||Lr==="water")J.lab=Lr,localStorage.setItem("jalchakra.lab",Lr);else{const i=localStorage.getItem("jalchakra.lab");(i==="solar"||i==="water")&&(J.lab=i)}O("#btn-retry-webgl")?.addEventListener("click",()=>window.location.reload());Jh()||Qh();iv().catch(i=>{console.error("Boot failed:",i),String(i).toLowerCase().includes("webgl")||!Jh()?Qh():(Ye("Something went wrong while starting the lab. Try reloading.","error",8e3),as.hide())});
