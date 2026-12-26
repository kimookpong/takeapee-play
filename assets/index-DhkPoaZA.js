(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var dr=`attached`,us=1e3,hu=1001,gu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,ee=33778,F=33779,I=35840,L=35841,te=35842,R=35843,ne=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2201,it=2202,at=2300,z=2301,ot=2302,st=2303,ct=2400,B=2401,lt=2402,ut=2500,dt=2501,ft=3200,pt=`srgb`,mt=`srgb-linear`,ht=`linear`,gt=`srgb`,_t=7680,vt=35044,yt=35048,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Tt(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in St||(St[t]=!0,V(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:cn,euclideanModulo:ln,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:un,damp:function(e,t,n,r){return un(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ln(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:dn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mn,denormalize:pn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new U,vn=new gn,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=xt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new U,or=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=hu,i=hu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=sn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x-=Math.floor(e.x);break;case hu:e.x=e.x<0?0:1;break;case gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y-=Math.floor(e.y);break;case hu:e.y=e.y<0?0:1;break;case gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=cn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=hu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=hu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new U,mr=new fr,hr=new U(0,0,0),gr=new U(1,1,1),_r=new U,vr=new U,yr=new U,br=new fr,xr=new gn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new U,Er=new gn,ei=new fr,ti=new U,ni=new U,ri=new U,ii=new gn,ai=new U(1,0,0),oi=new U(0,1,0),si=new U(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=!0,pi=!0,mi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Sr,r=new gn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new yn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=fi,this.matrixWorldAutoUpdate=pi,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Tt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):Tt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Et(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi=e}};mi.DEFAULT_UP=new U(0,1,0);var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=ln(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=vi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Cn.workingToColorSpace(Si.copy(this),e),Math.round(cn(Si.r*255,0,255))*65536+Math.round(cn(Si.g*255,0,255))*256+Math.round(cn(Si.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=pt){Cn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=un(yi.h,bi.h,t),r=un(yi.s,bi.s,t),i=un(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new W;W.NAMES=vi;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new sr,la=new sr,ua=new sr,da=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new U,new U,new U,new U,new U,new U,new U,new U],ma=new U,ha=new fa,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new U,no=new H,ro=0,io=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new fa,lo=new U,uo=new U,fo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new fr,ho=new mi,go=new U,_o=new fa,vo=new fa,yo=new U,bo=new U,xo=new U,So=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Tt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Tt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=vt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new U,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.round(e*t)}},es=new U,ts=new U,ns=new yn,rs=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new U,ss=new U,cs=new U,ls=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,L=E-ee*D,te=O-P*A,R=k-ee*A,ne=j-P*N,re=M-ee*N,ie=ne*R-re*te,ae=I*re-L*ne,oe=te*L-R*I;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=F*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new fr,ps=new t,ms=new fo,hs=new U,gs=new U,_s=new U,vs=new U,ys=new U,bs=new U,xs=new U,Ss=new H,Cs=new H,ws=new H,Ts=new sr,Es=new sr,ec=new U,tc=new U,nc=class extends mi{constructor(e=new So,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}(e,t,n,r,gs,_s,vs,ec);if(u){let t=new U;da.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new H().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new H().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new U().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};da.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var ic=new sr,ac=new sr,oc=new sr,sc=new sr,cc=new sr,lc=new U,uc=new fo,dc=new fr,fc=new t,pc=class extends nc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=dr,this.bindMatrix=new fr,this.bindMatrixInverse=new fr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(r),e.ray.intersectsSphere(uc)!==!1&&(dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc),this.boundingBox===null||fc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,fc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(cc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,cc),n.x=cc.x,n.y=cc.y,n.z=cc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ac.fromBufferAttribute(r.attributes.skinIndex,e),oc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ic.copy(t),t.set(0,0,0,0)):(ic.set(t.x,t.y,t.z,1),t.set(0,0,0)),ic.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=oc.getComponent(e);if(r!==0){let i=ac.getComponent(e);sc.copy(ic).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(sc,r)}}return t.isVector4&&(t.w=ic.w),t.applyMatrix4(this.bindMatrixInverse)}},mc=class extends mi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},hc=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=new fr,_c=new fr,vc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new fr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new fr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:_c;gc.multiplyMatrices(i,t[r]),gc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new mc),this.bones.push(i),this.boneInverses.push(new fr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},yc=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bc=new fr,xc=new fr,Sc=[],Cc=new fa,wc=new fr,Tc=new nc,Ec=new fo,el=class extends nc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Cc.copy(e.boundingBox).applyMatrix4(bc),this.boundingBox.union(Cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Ec.copy(e.boundingSphere).applyMatrix4(bc),this.boundingSphere.union(Ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tc.geometry=this.geometry,Tc.material=this.material,Tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(n),e.ray.intersectsSphere(Ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bc),xc.multiplyMatrices(n,bc),Tc.matrixWorld=xc,Tc.raycast(e,Sc);for(let e=0,n=Sc.length;e<n;e++){let n=Sc[e];n.instanceId=i,n.object=this,t.push(n)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tl=new fo,nl=new H(.5,.5),rl=new U,il=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476+nl.distanceTo(e.center),tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},al=new fr,ol=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];al.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new il),n[e].setFromProjectionMatrix(al,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new il),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sl=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new U,ll=new U,ul=new fr,dl=new t,fl=new fo,pl=new U,ml=new U,hl=class extends mi{constructor(e=new So,t=new sl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cl.fromBufferAttribute(t,e-1),ll.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cl.distanceTo(ll);e.setAttribute(`lineDistance`,new so(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gl(this,e,dl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gl(this,e,dl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gl(this,e,dl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gl(this,e,dl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cl.fromBufferAttribute(s,i),ll.fromBufferAttribute(s,a),n.distanceSqToSegment(cl,ll,pl,ml)>r)return;pl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pl);if(!(c<t.near||c>t.far))return{distance:c,point:ml.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _l=new U,vl=new U,yl=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_l.distanceTo(vl);e.setAttribute(`lineDistance`,new so(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bl=class extends hl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},xl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sl=new fr,Cl=new t,wl=new fo,Tl=new U,El=class extends mi{constructor(e=new So,t=new xl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tl.fromBufferAttribute(l,n),eu(Tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tl.fromBufferAttribute(l,a),eu(Tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function eu(e,t,n,r,i,a,o){let s=Cl.distanceSqToPoint(e);if(s<n){let n=new U;Cl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tu=class extends or{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=i,this.minFilter=i,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this}},nu=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},iu=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends So{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new so(o,3)),this.setAttribute(`normal`,new so(s,3)),this.setAttribute(`uv`,new so(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lu=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`normal`,new so(o,3)),this.setAttribute(`uv`,new so(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uu=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends uu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fu=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new so(i,3)),this.setAttribute(`normal`,new so(i.slice(),3)),this.setAttribute(`uv`,new so(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(cn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(cn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mu=class extends pu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends mu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _u=new U,vu=new U,yu=new r,bu=new r,xu=new r,Su=class extends pu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vu.subVectors(n[0],n[1]).add(n[0]),s=vu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_u.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_u),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yu.calc(o),bu.calc(o),xu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Eu=class extends pu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends pu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y),Tu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends pu{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends pu{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends pu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends pu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y),wu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends pu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cu(a,o.x,s.x,c.x,l.x),Cu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},od=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:Su,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:mu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:ad}),sd=class extends pu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new od[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new od[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cd=class extends sd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new td(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rd(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Eu(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ad([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ld=class extends cd{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cd().fromJSON(n))}return this}};function ud(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Sd(o))}i.sort(vd);for(let e=0;e<i.length;e++)n=yd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pd(a,o,n,s,c,l,0),o}function dd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sf(i/r|0,e[i],e[i+1],a);return a&&ef(a,a.next)&&(cf(a),a=a.next),a}function fd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ef(n,n.next)||Ed(n.prev,n,n.next)===0)){if(cf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=xd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hd(e,r,i,a):md(e))t.push(c.i,e.i,l.i),cf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gd(fd(e),t),pd(e,t,n,r,i,a,2)):o===2&&_d(e,t,n,r,i,a):pd(fd(e),t,n,r,i,a,1);break}}}function md(e){let t=e.prev,n=e.next;if(Ed(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&wd(r,o,i,s,a,c,p.x,p.y)&&Ed(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hd(e,t,n,r){let i=e.prev,a=e.next;if(Ed(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=xd(f,p,t,n,r),_=xd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wd(o,l,s,u,c,d,v.x,v.y)&&Ed(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wd(o,l,s,u,c,d,y.x,y.y)&&Ed(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wd(o,l,s,u,c,d,v.x,v.y)&&Ed(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wd(o,l,s,u,c,d,y.x,y.y)&&Ed(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ef(r,i)&&tf(r,n,n.next,i)&&af(r,i)&&af(i,r)&&(t.push(r.i,n.i,i.i),cf(n),cf(n.next),n=e=i),n=n.next}while(n!==e);return fd(n)}function _d(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Td(o,e)){let s=of(o,e);o=fd(o,o.next),s=fd(s,s.next),pd(o,t,n,r,i,a,0),pd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ef(e,n))return n;do{if(ef(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Cd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);af(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=of(n,e);return fd(r,r.next),fd(n,n.next)}function bd(e,t){return Ed(e.prev,e,t.prev)<0&&Ed(t.next,e,e.next)<0}function xd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Sd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Cd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Cd(e,t,n,r,i,a,o,s)}function Td(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&tf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(af(e,t)&&af(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Ed(e.prev,e,t.prev)||Ed(e,t.prev,t))||ef(e,t)&&Ed(e.prev,e,e.next)>0&&Ed(t.prev,t,t.next)>0)}function Ed(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ef(e,t){return e.x===t.x&&e.y===t.y}function tf(e,t,n,r){let i=rf(Ed(e,t,n)),a=rf(Ed(e,t,r)),o=rf(Ed(n,r,e)),s=rf(Ed(n,r,t));return!!(i!==a&&o!==s||i===0&&nf(e,n,t)||a===0&&nf(e,r,t)||o===0&&nf(n,e,r)||s===0&&nf(n,t,r))}function nf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rf(e){return e>0?1:e<0?-1:0}function af(e,t){return Ed(e.prev,e,e.next)<0?Ed(e,t,e.next)>=0&&Ed(e,e.prev,t)>=0:Ed(e,t,e.prev)<0||Ed(e,e.next,t)<0}function of(e,t){let n=lf(e.i,e.x,e.y),r=lf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sf(e,t,n,r){let i=lf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var uf=class{static triangulate(e,t,n=2){return ud(e,t,n)}},df=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ff(e),pf(n,e);let a=e.length;t.forEach(ff);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,pf(n,t[e]);let o=uf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ff(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mf=class e extends So{constructor(e=new ld([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new so(r,3)),this.setAttribute(`uv`,new so(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?hf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;df.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];df.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Tt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=df.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=df.triangulateShape(e,t)}let F=ee.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];R(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];R(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];R(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];R(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;L(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];L(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function L(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ne(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function R(e,t,i){re(e),re(t),re(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function ne(e,t,i,a){re(e),re(t),re(a),re(t),re(i),re(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function re(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new od[i.type]().fromJSON(i)),new e(r,t.options)}},hf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},gf=class e extends fu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_f=class e extends So{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=cn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`uv`,new so(o,2)),this.setAttribute(`normal`,new so(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vf=class e extends fu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yf=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bf=class e extends So{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new so(s,3)),this.setAttribute(`normal`,new so(c,3)),this.setAttribute(`uv`,new so(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xf=class e extends So{constructor(e=new ld([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new so(r,3)),this.setAttribute(`normal`,new so(i,3)),this.setAttribute(`uv`,new so(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;df.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];df.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=df.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},Sf=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cf=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wf=class e extends So{constructor(e=new id(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new od[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ep(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ep(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ef(e){let t={};for(let n=0;n<e.length;n++){let r=Tf(e[n]);for(let e in r)t[e]=r[e]}return t}function ep(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var np={clone:Tf,merge:Ef},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ap=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},op=class extends ap{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sp=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cp=class extends sp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lp=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},up=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function pp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function mp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var hp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gp=class extends hp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case B:i=e,o=2*t-n;break;case lt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case B:a=e,s=2*n-t;break;case lt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_p=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yp=class extends hp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sp(n,t,g,y,r);i[p]=bp(x,o,_,b,m)}return i}};function bp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dp(t,this.TimeBufferType),this.values=dp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dp(e.times,Array),values:dp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fp(e.settings)&&(n.settings={inTangents:dp(e.settings.inTangents,Array),outTangents:dp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case z:t=this.InterpolantFactoryMethodLinear;break;case ot:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return z;case this.InterpolantFactoryMethodSmooth:return ot;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fp(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fp(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Tt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Tt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Tt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Tt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Tt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ot,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cp.prototype.ValueTypeName=``,Cp.prototype.TimeBufferType=Float32Array,Cp.prototype.ValueBufferType=Float32Array,Cp.prototype.DefaultInterpolation=z;var Ep=class extends Cp{constructor(e,t,n){super(e,t,n)}};Ep.prototype.ValueTypeName=`bool`,Ep.prototype.ValueBufferType=Array,Ep.prototype.DefaultInterpolation=at,Ep.prototype.InterpolantFactoryMethodLinear=void 0,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`color`;var tm=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`number`;var nm=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},rm=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}};rm.prototype.ValueTypeName=`quaternion`,rm.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends Cp{constructor(e,t,n){super(e,t,n)}};im.prototype.ValueTypeName=`string`,im.prototype.ValueBufferType=Array,im.prototype.DefaultInterpolation=at,im.prototype.InterpolantFactoryMethodLinear=void 0,im.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};am.prototype.ValueTypeName=`vector`;var om=class{constructor(e=``,t=-1,n=[],r=ut){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(sm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Cp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=pp(o);o=mp(o,1,c),s=mp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new tm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return tm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return am;case`color`:return em;case`quaternion`:return rm;case`bool`:case`boolean`:return Ep;case`string`:return im}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),fp(e.settings)&&(n.settings={inTangents:dp(e.settings.inTangents,Float32Array),outTangents:dp(e.settings.outTangents,Float32Array)}),n}var cm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var um=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},dm=class{constructor(e){this.manager=e===void 0?um:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fm={},pm=class extends Error{constructor(e,t){super(e),this.response=t}},mm=class extends dm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=cm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(fm[e]!==void 0){fm[e].push({onLoad:t,onProgress:n,onError:r});return}fm[e]=[],fm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=fm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new pm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{cm.add(`file:${e}`,t);let n=fm[e];delete fm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=fm[e];if(n===void 0)throw this.manager.itemError(e),t;delete fm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hm=new WeakMap,gm=class extends dm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=hm.get(a);e===void 0&&(e=[],hm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=hm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cm.remove(`image:${e}`);let n=hm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},_m=class extends dm{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new gm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},vm=class extends mi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ym=class extends vm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bm=new fr,xm=new U,Sm=new U,Cm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(xm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wm=new U,Tm=new gn,Em=new U,eh=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wm,Tm,Em),Em.x===1&&Em.y===1&&Em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wm,Tm,Em.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wm,Tm,Em),Em.x===1&&Em.y===1&&Em.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wm,Tm,Em.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},th=new U,nh=new H,rh=new H,ih=class extends eh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){th.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(th.x,th.y).multiplyScalar(-e/th.z),th.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(th.x,th.y).multiplyScalar(-e/th.z)}getViewSize(e,t){return this.getViewBounds(e,nh,rh),t.subVectors(rh,nh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ah=class extends Cm{constructor(){super(new ih(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oh=class extends vm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sh=class extends Cm{constructor(){super(new ih(90,1,.5,500)),this.isPointLightShadow=!0}},ch=class extends vm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lh=class extends eh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Cm{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dh=class extends vm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ph=class extends So{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mh=new WeakMap,hh=class extends dm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{mh.has(a)===!0?(r&&r(mh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return cm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),mh.set(s,t),cm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});cm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gh=-90,_h=1,vh=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ih(gh,_h,e,t);r.layers=this.layers,this.add(r);let i=new ih(gh,_h,e,t);i.layers=this.layers,this.add(i);let a=new ih(gh,_h,e,t);a.layers=this.layers,this.add(a);let o=new ih(gh,_h,e,t);o.layers=this.layers,this.add(o);let s=new ih(gh,_h,e,t);s.layers=this.layers,this.add(s);let c=new ih(gh,_h,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yh=class extends ih{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){gn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},xh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sh=`[^\\[\\]\\.:\\/]`,Ch=`((?:WC+[\\/:])*)`.replace(`WC`,Sh),wh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sh),Th=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sh),Eh=RegExp(`^`+Ch+`([^\\[\\]:\\/]+)?`+wh+Th+`$`),eg=[`material`,`materials`,`bones`,`map`],tg=[`__proto__`,`constructor`,`prototype`],ng=class{constructor(e,t,n){let r=n||rg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xh,``)}static parseTrackName(e){let t=Eh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);eg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(tg.includes(r)||tg.includes(n.objectIndex)||tg.includes(i)||tg.includes(a)){Tt(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Tt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Tt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Tt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Tt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Tt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Tt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Tt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Tt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Tt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Tt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){Tt(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rg.Composite=ng,rg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rg.prototype.GetterByBindingType=[rg.prototype._getValue_direct,rg.prototype._getValue_array,rg.prototype._getValue_arrayElement,rg.prototype._getValue_toArray],rg.prototype.SetterByBindingTypeAndVersioning=[[rg.prototype._setValue_direct,rg.prototype._setValue_direct_setNeedsUpdate,rg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rg.prototype._setValue_array,rg.prototype._setValue_array_setNeedsUpdate,rg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rg.prototype._setValue_arrayElement,rg.prototype._setValue_arrayElement_setNeedsUpdate,rg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rg.prototype._setValue_fromArray,rg.prototype._setValue_fromArray_setNeedsUpdate,rg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ig=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ct,endingEnd:ct};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=rt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case dt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case ut:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===it;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=B,r.endingEnd=B):(r.endingStart=e?this.zeroSlopeAtStart?B:ct:lt,r.endingEnd=t?this.zeroSlopeAtEnd?B:ct:lt),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},ag=new Float32Array(1),og=class extends tn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new bh(rg.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _p(new Float32Array(2),new Float32Array(2),1,ag),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?om.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?ut:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new ig(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?om.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function sg(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case R:return Math.max(e,16)*Math.max(t,8)/4;case I:case te:return Math.max(e,8)*Math.max(t,8)/2;case ne:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ug={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},dg=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new ap({name:`CubemapFromEquirect`,uniforms:Tf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new vh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vh(1,10,null),this._boxMesh=new nc(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pg(e,t,n){return new dg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:mt,depthBuffer:n})}function mg(e,t,n){return new ap({name:e,uniforms:t,vertexShader:ug.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hg(e){return mg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gg(e){return mg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _g=256,vg=256,yg=512,bg=class{constructor(e){this._cubeMapGenerator=new fg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),_g),o=Math.min(2*a,vg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pg(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),vg),yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},xg={basic:{uniforms:Ef([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:ug.meshbasic_vert,fragmentShader:ug.meshbasic_frag},lambert:{uniforms:Ef([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:ug.meshlambert_vert,fragmentShader:ug.meshlambert_frag},phong:{uniforms:Ef([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ug.meshphong_vert,fragmentShader:ug.meshphong_frag},standard:{uniforms:Ef([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ug.meshphysical_vert,fragmentShader:ug.meshphysical_frag},toon:{uniforms:Ef([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new W(0)}}]),vertexShader:ug.meshtoon_vert,fragmentShader:ug.meshtoon_frag},matcap:{uniforms:Ef([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:ug.meshmatcap_vert,fragmentShader:ug.meshmatcap_frag},points:{uniforms:Ef([G.points,G.fog]),vertexShader:ug.points_vert,fragmentShader:ug.points_frag},dashed:{uniforms:Ef([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ug.linedashed_vert,fragmentShader:ug.linedashed_frag},depth:{uniforms:Ef([G.common,G.displacementmap]),vertexShader:ug.depth_vert,fragmentShader:ug.depth_frag},normal:{uniforms:Ef([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:ug.meshnormal_vert,fragmentShader:ug.meshnormal_frag},sprite:{uniforms:Ef([G.sprite,G.fog]),vertexShader:ug.sprite_vert,fragmentShader:ug.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ug.background_vert,fragmentShader:ug.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:ug.backgroundCube_vert,fragmentShader:ug.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ug.cube_vert,fragmentShader:ug.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ug.equirect_vert,fragmentShader:ug.equirect_frag},distance:{uniforms:Ef([G.common,G.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ug.distance_vert,fragmentShader:ug.distance_frag},shadow:{uniforms:Ef([G.lights,G.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:ug.shadow_vert,fragmentShader:ug.shadow_frag}};xg.physical={uniforms:Ef([xg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:ug.meshphysical_vert,fragmentShader:ug.meshphysical_frag};var Sg={r:0,b:0,g:0},Cg=new fr,wg=new yn;wg.set(-1,0,0,0,1,0,0,0,1);function Tg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Sg,tp(e)),n.buffers.color.setClear(Sg.r,Sg.g,Sg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nc(new su(1,1,1),new ap({name:`BackgroundCubeMaterial`,uniforms:Tf(xg.backgroundCube.uniforms),vertexShader:xg.backgroundCube.vertexShader,fragmentShader:xg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wg),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nc(new yf(2,2),new ap({name:`BackgroundMaterial`,uniforms:Tf(xg.background.uniforms),vertexShader:xg.background.vertexShader,fragmentShader:xg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Eg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function e_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r_=256,i_=3,a_=20,o_=256,s_=16,c_=3,l_=new U,u_=new W,d_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=l_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(u_));let h=new vh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r_,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?r_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pg(e,!1,!1),n=Math.log2(e)-i_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=mg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/s_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-c_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(o_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function f_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new d_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new d_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Tt(`WebGLInfo: Unknown draw mode:`,r)}}}}function __(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b_(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new op({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new nc(u,d),p=new lh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var x_=new or,S_=new iu(1,1),C_=new au(1),w_=new ur,T_=new e,E_=new nu,e1=[],t1=[],n1=new Float32Array(16),r1=new Float32Array(9),i1=new Float32Array(4);function a1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e1[i];if(a===void 0&&(a=new Float32Array(i),e1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c1(e,t){let n=t1[t];n===void 0&&(n=new Int32Array(t),t1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o1(n,t))return;e.uniform2fv(this.addr,t),s1(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o1(n,t))return;e.uniform3fv(this.addr,t),s1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o1(n,t))return;e.uniform4fv(this.addr,t),s1(n,t)}}function p1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s1(n,t)}else{if(o1(n,r))return;i1.set(r),e.uniformMatrix2fv(this.addr,!1,i1),s1(n,r)}}function m1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s1(n,t)}else{if(o1(n,r))return;r1.set(r),e.uniformMatrix3fv(this.addr,!1,r1),s1(n,r)}}function h1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s1(n,t)}else{if(o1(n,r))return;n1.set(r),e.uniformMatrix4fv(this.addr,!1,n1),s1(n,r)}}function g1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o1(n,t))return;e.uniform2iv(this.addr,t),s1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o1(n,t))return;e.uniform3iv(this.addr,t),s1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o1(n,t))return;e.uniform4iv(this.addr,t),s1(n,t)}}function b1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o1(n,t))return;e.uniform2uiv(this.addr,t),s1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o1(n,t))return;e.uniform3uiv(this.addr,t),s1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o1(n,t))return;e.uniform4uiv(this.addr,t),s1(n,t)}}function w1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w1(S_):x_,n.setTexture2D(t||a,i)}function E1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T_,i)}function e0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w1(C_):E_,n.setTextureCube(t||a,i)}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w_,i)}function n0(e,t){e.uniform1fv(this.addr,t)}function r0(e,t){let n=a1(t,this.size,2);e.uniform2fv(this.addr,n)}function i0(e,t){let n=a1(t,this.size,3);e.uniform3fv(this.addr,n)}function a0(e,t){let n=a1(t,this.size,4);e.uniform4fv(this.addr,n)}function o0(e,t){let n=a1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s0(e,t){let n=a1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c0(e,t){let n=a1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l0(e,t){e.uniform1iv(this.addr,t)}function u0(e,t){e.uniform2iv(this.addr,t)}function d0(e,t){e.uniform3iv(this.addr,t)}function f0(e,t){e.uniform4iv(this.addr,t)}function p0(e,t){e.uniform1uiv(this.addr,t)}function m0(e,t){e.uniform2uiv(this.addr,t)}function h0(e,t){e.uniform3uiv(this.addr,t)}function g0(e,t){e.uniform4uiv(this.addr,t)}function _0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i),o;o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w1(S_):x_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i);o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T_,a[e])}function y0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i),o;o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w1(C_):E_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b0(e,t,n){let r=this.cache,i=t.length,a=c1(n,i);o1(r,a)||(e.uniform1iv(this.addr,a),s1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w_,a[e])}var x0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return l1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return h1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return b1;case 36294:return x1;case 36295:return S1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}(t.type)}},S0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return n0;case 35664:return r0;case 35665:return i0;case 35666:return a0;case 35674:return o0;case 35675:return s0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return h0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return b0}}(t.type)}},C0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w0=/(\w+)(\])?(\[|\.)?/g;function T0(e,t){e.seq.push(t),e.map[t.id]=t}function E0(e,t,n){let r=e.name,i=r.length;for(w0.lastIndex=0;;){let a=w0.exec(r),o=w0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T0(n,l===void 0?new x0(s,e,t):new S0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C0(s),T0(n,e)),n=e}}}var ev=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nv=37297,rv=0,iv=new yn;function av(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ov={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sv=new U;function cv(e){return e!==``}function lv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fv(e){return e.replace(dv,pv)}function pv(e,t){let n=ug[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fv(n)}var mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(e){return e.replace(mv,gv)}function gv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _v(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yv={302:`ENVMAP_MODE_REFRACTION`},bv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cv).join(`
`)).length>0&&(g+=`
`)):(h=[_v(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cv).join(`
`),g=[_v(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ug.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ov[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ug.colorspace_pars_fragment,function(e,t){let n=function(e){Cn._getMatrix(iv,Cn.workingColorSpace,e);let t=`mat3( ${iv.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(sv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sv.x.toFixed(4)}, ${sv.y.toFixed(4)}, ${sv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cv).join(`
`)),o=fv(o),o=lv(o,n),o=uv(o,n),s=fv(s),s=lv(s,n),s=uv(s,n),o=hv(o),s=hv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tv(i,i.VERTEX_SHADER,v),x=tv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=av(i,b,`vertex`),n=av(i,x,`fragment`);Tt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ev(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sv=0,Cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wv(e),t.set(e,n)),n}},wv=class{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}};function Tv(e,t,n,r,i,a){let o=new Cr,s=new Cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,R=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=he&&!!i.transmissionMap,nt=he&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,z=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?ct.length-1:null,envMapSize:L?ct[0].width:null,aoMap:te,lightMap:R,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:z,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xg[t];n=np.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ev(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ey(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ny(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ey),r.length>1&&r.sort(t||ty),i.length>1&&i.sort(t||ty)}}}function ry(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ny,e.set(t,[i])):n>=r.length?(i=new ny,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function iy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var ay=0;function oy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sy(e){let t=new iy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(oy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ay++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cy(e){let t=new sy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ly(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cy(e),t.set(n,[a])):r>=i.length?(a=new cy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],py=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],my=new fr,hy=new U,gy=new U;function _y(e,t,n){let r=new il,a=new H,o=new H,c=new sr,l=new lp,u=new up,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ap({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new iu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new dg(a.x),p.map.depthTexture=new au(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new iu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hy.setFromMatrixPosition(d.matrixWorld),e.position.copy(hy),gy.copy(e.position),gy.add(fy[t]),e.up.copy(py[t]),e.lookAt(gy),e.updateMatrixWorld(),n.makeTranslation(-hy.x,-hy.y,-hy.z),my.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(my,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vy(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new sr().fromArray(ee),L=new sr().fromArray(F);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ne(e.CULL_FACE),oe(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Tt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Tt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Tt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Tt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?re(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:re,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Tt(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function yy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new H,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):xt(`canvas`)}function w(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:Cn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function P(e){F(e.target)}function ee(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,P),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function I(t){t.removeEventListener(`dispose`,ee),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let te=0;function R(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Cn.getPrimaries(Cn.workingColorSpace),r=i.colorSpace===``?null:Cn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[us]:e.REPEAT,[hu]:e.CLAMP_TO_EDGE,[gu]:e.MIRRORED_REPEAT},ie={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,re[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),M(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=i.colorSpace===``?null:Cn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=_e(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=sg(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=sg(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):R(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(u.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Tt(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=te;return e>=u.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=R,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ee),M(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}b.clear(),_.clear()}}function by(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sy=`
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

}`,Cy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ap({vertexShader:xy,fragmentShader:Sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nc(new yf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wy=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Cy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new H,k=null,A=null,j=new ih;j.viewport=new sr;let M=new ih;M.viewport=new sr;let N=[j,M],P=new yh,ee=null,F=null;function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new iu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;R(P,i);for(let e=0;e<a.length;e++)R(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ne=null,re=new cg;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new ih,o.layers.enable(n),o.viewport=new sr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ou,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Ty=new fr,Ey=new yn;Ey.set(-1,0,0,0,1,0,0,0,1);function e2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ey),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r2=null,i2=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([M,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],F=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,te=!1,R=null,ne=null,re=null,ie=null;this._outputColorSpace=pt;let ae=0,oe=0,se=null,ce=-1,le=null,ue=new sr,de=new sr,fe=null,pe=new W(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new sr(0,0,he,ge),xe=new sr(0,0,he,ge),Se=!1,Ce=new il,we=new ol,Te=!1,Ee=!1,et=new fr,tt=new U,nt=new sr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return se===null?_e:1}let z=n;function ot(e,n){return t.getContext(e,n)}let st,ct,B,lt,ut,dt,ft,mt,ht,gt,_t,vt,yt,St,wt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),z===null){let t=`webgl2`;if((z=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),Tt(`WebGLRenderer: `+e.message),e}function cn(){st=new p_(z),st.init(),an=new by(z,st),ct=new t_(z,st,e,an),B=new vy(z,st),ct.reversedDepthBuffer&&g&&B.buffers.depth.setReversed(!0),ne=z.createFramebuffer(),re=z.createFramebuffer(),ie=z.createFramebuffer(),lt=new g_(z),ut=new Ev,dt=new yy(z,st,B,ut,ct,an,lt),ft=new f_(L),mt=new lg(z),on=new Eg(z,mt),ht=new m_(z,mt,lt,on),gt=new v_(z,ht,mt,on,lt),tn=new __(z,ct,dt),wt=new n_(ut),_t=new Tv(L,ft,st,ct,on,wt),vt=new e2(L,ut),yt=new ry,St=new ly(st),en=new Tg(L,ft,B,gt,S,c),Et=new _y(L,gt,ct),sn=new t2(z,lt,ct,B),nn=new e_(z,st,lt),rn=new h_(z,st,lt),lt.programs=_t.programs,L.capabilities=ct,L.extensions=st,L.properties=ut,L.renderLists=yt,L.shadowMap=Et,L.state=B,L.info=lt}C!==1009&&(I=new b_(C,t.width,t.height,o,r,i));let ln=new wy(L,z);function un(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),te=!0}function dn(){Ct(`WebGLRenderer: Context Restored.`),te=!1;let e=lt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),lt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){Tt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=ut.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),ut.remove(e)}(t)}function mn(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),Te===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=ln,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ln.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)Tt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}I.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),B.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),B.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){B.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=w.has(t)}if(e){let e=se.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferuiv(z.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,z.clearBufferiv(z.COLOR,0,D))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),I!==null&&I.dispose(),en.dispose(),yt.dispose(),St.dispose(),dt.dispose(),ut.dispose(),ft.dispose(),gt.dispose(),ht.dispose(),on.dispose(),sn.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,H),ln.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=se===null?L.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Cn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ft.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(g=L.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ut.get(r),x=P.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;wt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ut.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Tn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(B.useProgram(w.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,x.state.sunShadowMap,dt),x.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,x.state.directionalShadowMap,dt),x.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,x.state.spotShadowMap,dt),x.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,x.state.pointShadowMap,dt)),i.isSkinnedMesh){k.setOptional(z,i,`bindMatrix`),k.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(k.setOptional(z,i,`batchingTexture`),k.setValue(z,`batchingTexture`,i._matricesTexture,dt),k.setOptional(z,i,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,i._indirectTexture,dt),k.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,i._colorsTexture,dt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(r2===null&&(r2=new hc(n2,16,16,A,_),r2.name=`DFG_LUT`,r2.minFilter=s,r2.magFilter=s,r2.wrapS=hu,r2.wrapT=hu,r2.generateMipmaps=!1,r2.needsUpdate=!0),r2)),E){if(k.setValue(z,`toneMappingExposure`,L.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&vt.refreshFogUniforms(j,a),vt.refreshMaterialUniforms(j,r,_e,ge,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ev.upload(z,En(b),j,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ev.upload(z,En(b),j,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(z,`center`,i.center),k.setValue(z,`modelViewMatrix`,i.modelViewMatrix),k.setValue(z,`normalMatrix`,i.normalMatrix),k.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);B.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let g,v=nn;if(l!==null&&(g=mt.get(l),(v=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*at()),v.setMode(z.LINES)):v.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*at()),i.isLineSegments?v.setMode(z.LINES):i.isLineLoop?v.setMode(z.LINE_LOOP):v.setMode(z.LINE_STRIP)}else i.isPoints?v.setMode(z.POINTS):i.isSprite&&v.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=ut.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),P=St.get(n),P.init(t),F.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),R!==null&&R.updateLights(P.state.lightsArray),Ee=this.localClippingEnabled,(Te=wt.init(this.clippingPlanes,Ee))===!0&&wt.setGlobalState(this.clippingPlanes,t),R!==null&&Et.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),P=F.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ut.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function H(){_n.stop()}function gn(){_n.start()}let _n=new cg;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=gt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,nt.z,s,t)}}else a.visible&&N.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Te===!0&&wt.setGlobalState(L.clippingPlanes,n),r&&B.viewport(ue.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*L.transmissionResolutionScale,o.w*L.transmissionResolutionScale);let s=L.getRenderTarget(),c=L.getActiveCubeFace(),d=L.getActiveMipmapLevel();L.setRenderTarget(a),L.getClearColor(pe),(me=L.getClearAlpha())<1&&L.setClearColor(0xffffff,.5),L.clear(),it&&en.render(n);let f=L.toneMapping;L.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Te===!0&&wt.setGlobalState(L.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}L.setRenderTarget(s,c,d),L.setClearColor(pe,me),p!==void 0&&(r.viewport=p),L.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=rt);let r=ut.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=_t.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,L),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ev.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=ut.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=ut.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,H),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Tt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;R!==null&&R.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=I!==null&&(se===null||n)&&I.begin(L,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,se),P=St.get(e,F.length),P.init(t),P.state.textureUnits=dt.getTextureUnits(),F.push(P),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,bt,t.reversedDepth),Ee=this.localClippingEnabled,Te=wt.init(this.clippingPlanes,Ee),N=yt.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,L.sortObjects)}vn(e,t,0,L.sortObjects),N.finish(),R!==null&&R.updateLights(P.state.lightsArray),L.sortObjects===!0&&N.sort(ve,ye),(it=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&wt.beginShadows();let i=P.state.shadowsArray;if(Et.render(i,e,t),Te===!0&&wt.endShadows(),(r&&I.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);it&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(N,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),it&&en.render(e),yn(N,e,t)}se!==null&&oe===0&&(dt.updateMultisampleRenderTarget(se),dt.updateRenderTargetMipmap(se)),r&&I.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),on.resetDefaultState(),ce=-1,le=null,F.pop(),F.length>0?(P=F[F.length-1],dt.setTextureUnits(P.state.textureUnits),Te===!0&&wt.setGlobalState(L.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,R!==null&&R.renderEnd()},this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=ut.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ut.get(e.texture).__webglTexture=t,ut.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ut.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=ut.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,B.viewport(ue),B.scissor(de),B.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,ut.get(e.texture).__webglTexture,ut.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ut.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ut.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?ut.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=ne),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ue),B.scissor(de),B.setScissorTest(fe),i){let r=ut.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ut.get(e.textures[r]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ut.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Tt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){Tt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Tt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ut.get(e),r=ut.get(t),h=ut.get(n.__renderTarget),g=ut.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ut.has(e)){let n=ut.get(e),r=ut.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,re),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){ut.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,B.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},K=1/30,q={scoutTime:10,dropTime:1.1,matchTime:120,radius:.42,height:1.78,eye:1.62,speed:5.4,spraySpeedMul:.45,chillSpeedMul:.65,accel:14,accelSlip:1.8,accelAir:3,jump:5.2,fall:14,maxPitch:1.35,tankStart:60,drain:22,minToStart:4,holdLimit:6,burstStun:2,burstRadius:1.5,bottlesActive:13,bottleRespawn:6,bottleRadius:.95,bottleSmall:40,bottleBig:80,bigChance:.25,sipRate:90,speedMin:6.2,speedMax:7.8,zeroDist:3.5,zeroRise:.62,maxLift:.76,muzzleHeight:.97,muzzleForward:.5,gravity:12,spread:.012,chargeTime:2.4,chargeFrom:30,chargeMin:.3,powerTime:1.3,powerSpeed:.24,powerWet:.7,shove:1.1,giftFirst:12,giftEvery:14,giftRadius:1.1,boostTime:7,boostSpeed:1.32,melonTime:7,melonWet:1.2,coat:70,kingFrom:2,goldTime:20,comboTime:6,wetPerSecond:45,dryDelay:4,dryRate:6,soakTime:3,respawnTank:50,invuln:1.5,fence:1.45,cell:.25,puddleDrop:.3,puddleDecay:.06,slipAt:.35},a2={hx:20,hz:16},o2=[{x:-7.5,z:-6,hx:2.2,hz:.8,h:2.4,kind:`stall`},{x:-12.5,z:4,hx:.8,hz:2.2,h:2.4,kind:`stall`},{x:-11,z:-11.8,hx:2.2,hz:.8,h:2.4,kind:`stall`},{x:-5.5,z:4.2,hx:.9,hz:.9,h:.8,kind:`straw`},{x:-4.6,z:10.4,hx:.9,hz:.9,h:.8,kind:`straw`},{x:-3.6,z:-11.6,hx:.8,hz:.8,h:1.2,kind:`carton`},{x:-17.4,z:8.4,hx:.8,hz:.8,h:1.2,kind:`carton`},{x:-16.6,z:-9.6,hx:.7,hz:.7,h:1.2,kind:`carton`},{x:-10.6,z:-1.6,hx:.7,hz:.7,h:1.2,kind:`carton`},{x:0,z:-7.6,hx:1.6,hz:.35,h:.5,kind:`bench`},{x:-17,z:-4,hx:.35,hz:1.6,h:.5,kind:`bench`},{x:-10.5,z:15.4,hx:3,hz:.6,h:.9,kind:`sink`}],s2=[{x:0,z:0,hx:1,hz:2.2,h:2.4,kind:`stall`},...o2,...o2.map(e=>({...e,x:-e.x,z:-e.z}))],c2=[{x:-18.4,z:0},{x:0,z:-13.4},{x:-3.4,z:-3},{x:-8.6,z:8.2},{x:-18,z:6},{x:-7.4,z:-9},{x:-7.4,z:.6},{x:-13.6,z:-7},{x:-14.2,z:13.2},{x:-14.2,z:-14.2}],l2=[...c2,...c2.map(e=>({x:-e.x,z:-e.z}))],u2=[{x:3.2,z:2.6},{x:-3.2,z:-2.6},{x:2.4,z:5},{x:-2.4,z:-5},{x:0,z:10.6},{x:0,z:-10.6}],d2=[{x:-18,z:13.4},{x:18,z:-13.4},{x:-18,z:-13.6},{x:18,z:13.6},{x:0,z:-15.1},{x:0,z:15.1}],f2=[{x:-18.2,z:2.4},{x:-18,z:13.4},{x:-18,z:-13.6}],p2=[...f2,...f2.map(e=>({x:-e.x,z:-e.z}))],m2={solo:[0,1,2,3,4,5],team:[0,0,0,1,1,1]},h2=Math.round(a2.hx*2/q.cell),g2=Math.round(a2.hz*2/q.cell),_2={speed:1,drain:1,wet:1,strands:1,fan:0,puddle:1,chill:0,swing:0},v2={classic:{..._2,color:0xffd42a,note:`สมดุลทุกด้าน`},jet:{..._2,color:0xff9d1e,speed:1.25,drain:1.3,wet:.88,note:`ไกลสุด แต่เปลืองถัง`},shower:{..._2,color:0xe9e04a,speed:.92,wet:.4,strands:3,fan:.13,note:`กระจายสามสาย โดนง่าย แต่สั้น`},ice:{..._2,color:8378623,wet:.82,chill:.6,note:`โดนแล้ววิ่งช้า แต่เปียกช้า`},slick:{..._2,color:0xa6e34b,wet:.97,puddle:1.7,drain:.78,note:`แอ่งใหญ่ ลื่นทั้งทาง เปียกช้านิดหน่อย`},purple:{..._2,color:0xa24bff,wet:1.25,swing:.32,note:`ส่ายเหมือนคนเมา กวาดโดนหลายคน แต่เล็งยาก`},rainbow:{..._2,color:`rainbow`,note:`เหมือนแบบคลาสสิก แต่สวยกว่า`}},y2={skin:[{id:`asian`,name:`ผิวสองสี`,price:0,color:0xd9ab88},{id:`fair`,name:`ผิวขาว`,price:0,color:0xecc4a8},{id:`tan`,name:`ผิวแทน`,price:0,color:0xb87f58},{id:`dark`,name:`ผิวเข้ม`,price:0,color:6240806},{id:`old`,name:`รุ่นใหญ่`,price:80,color:0xe0b795}],hair:[{id:`short02`,name:`สั้นธรรมชาติ`,price:0},{id:`short04`,name:`เสยเรียบ`,price:0},{id:`crop`,name:`รองทรงสูง`,price:0},{id:`none`,name:`โกนเกรียน`,price:0},{id:`bald`,name:`โล้นเงา`,price:0},{id:`balding`,name:`ล้านกลาง`,price:30},{id:`bowl`,name:`กะลาครอบ`,price:40},{id:`short01`,name:`เซ็ตตั้ง`,price:60},{id:`short03`,name:`ปัดข้าง`,price:60},{id:`curtain`,name:`แสกกลาง`,price:80},{id:`raktai`,name:`รากไทร`,price:90},{id:`undercut`,name:`ไถข้างเสยหลัง`,price:100},{id:`perm`,name:`ดัดลอน`,price:120},{id:`ponytail01`,name:`หางม้า`,price:120},{id:`long01`,name:`ผมยาว`,price:120},{id:`bun`,name:`มวยผม`,price:130},{id:`spiky`,name:`หนามทุเรียน`,price:140},{id:`braid01`,name:`ถักเปีย`,price:150},{id:`mohawk`,name:`โมฮอว์ก`,price:160},{id:`afro01`,name:`หยิกสั้น`,price:180},{id:`cornrow`,name:`ถักแนบหัว`,price:180},{id:`dread`,name:`เดรดล็อก`,price:200},{id:`afro`,name:`แอฟโฟร`,price:220}],dye:[{id:`black`,name:`ดำ`,price:0,color:2762019},{id:`brown`,name:`น้ำตาล`,price:0,color:5913124},{id:`blond`,name:`บลอนด์`,price:60,color:0xd6ae6c},{id:`red`,name:`แดงส้ม`,price:60,color:0xa8431f},{id:`silver`,name:`เทาเงิน`,price:80,color:0xc9ccd2},{id:`blue`,name:`น้ำเงิน`,price:100,color:2381496}],beard:[{id:`none`,name:`ไม่มี`,price:0},{id:`tache`,name:`หนวด`,price:50},{id:`goatee`,name:`เคราแพะ`,price:60},{id:`viking`,name:`เคราไวกิ้ง`,price:120}],hat:[{id:`none`,name:`ไม่ใส่`,price:0},{id:`phakhaoma`,name:`ผ้าขาวม้าโพกหัว`,price:40},{id:`cap`,name:`หมวกร้านปุ๋ย`,price:60},{id:`xmas`,name:`หมวกไหมพรมดอย`,price:80},{id:`fedora`,name:`หมวกสาน`,price:100},{id:`m1`,name:`งอบ`,price:180},{id:`moto`,name:`หมวกกันน็อกวิน`,price:300},{id:`rider`,name:`หมวกกันน็อกไรเดอร์`,price:200},{id:`police`,name:`หมวกหม้อตาล`,price:220}],glasses:[{id:`none`,name:`ไม่ใส่`,price:0},{id:`frames`,name:`แว่นกรอบดำ`,price:60},{id:`round`,name:`แว่นกลม`,price:90},{id:`goggles`,name:`แว่นกันลม`,price:140}],shirt:[{id:`tee`,name:`เสื้อยืดปวดฉี่`,price:0},{id:`polo`,name:`เสื้อดอกสงกรานต์`,price:0},{id:`rag`,name:`เสื้อปะชุน`,price:0},{id:`bare`,name:`ถอดเสื้อ`,price:0},{id:`tattoo`,name:`ถอดเสื้อ โชว์ลายสัก`,price:150},{id:`print`,name:`เสื้อทีมฉี่พุ่ง`,price:60},{id:`stripe`,name:`เชิ้ตผ้าขาวม้า`,price:80},{id:`sweater`,name:`เสื้อม่อฮ่อม`,price:80},{id:`phala`,name:`โปโลครูพละ`,price:80},{id:`teecamo`,name:`มัดย้อมคราม`,price:100},{id:`overall`,name:`เอี๊ยมอู่ช่างน้อย`,price:140},{id:`jacket`,name:`แจ็กเก็ตไรเดอร์`,price:160},{id:`inter`,name:`แจ็กเก็ตอินเตอร์`,price:180},{id:`jackcamo`,name:`เชิ้ตบาติก`,price:200},{id:`vest`,name:`เสื้อกั๊กวิน`,price:300},{id:`rider`,name:`ไรเดอร์สะพายกระเป๋า`,price:240},{id:`police`,name:`เสื้อตำรวจ สน.ปวดฉี่`,price:260},{id:`suit`,name:`สูทไหมมัดหมี่`,price:350}],pants:[{id:`jeans`,name:`ยีนส์ตลาดนัด`,price:0},{id:`black`,name:`ยีนส์ดำ`,price:0},{id:`rag`,name:`กางเกงปะชุน`,price:0},{id:`track`,name:`วอร์มพละ`,price:50},{id:`cargo`,name:`โจงกระเบน`,price:60},{id:`wool`,name:`กางเกงเล`,price:60},{id:`camo`,name:`กางเกงมวย`,price:100},{id:`flower`,name:`กางเกงช้าง`,price:120},{id:`police`,name:`กางเกงสีกากี`,price:120},{id:`suit`,name:`สแล็กมัดหมี่`,price:150}],shoes:[{id:`flip`,name:`แตะคีบ`,price:0},{id:`bare`,name:`ตีนเปล่า`,price:0},{id:`boots`,name:`คัทชูงานแต่ง`,price:0},{id:`sneakers`,name:`ผ้าใบขาว`,price:40},{id:`leather`,name:`หนังน้ำตาล`,price:60}],pee:[{id:`classic`,name:`คลาสสิก`,price:0},{id:`shower`,name:`ฝักบัว`,price:120},{id:`jet`,name:`แรงดันสูง`,price:150},{id:`slick`,name:`ลื่นปรื๊ด`,price:150},{id:`ice`,name:`เย็นเจี๊ยบ`,price:200},{id:`purple`,name:`ฉี่ม่วง`,price:250},{id:`rainbow`,name:`สายรุ้ง`,price:400}]},b2=Object.keys(y2),x2={skin:`asian`,hair:`short02`,dye:`black`,beard:`none`,hat:`none`,glasses:`none`,shirt:`tee`,pants:`jeans`,shoes:`flip`,pee:`classic`},S2=[{id:`chaoban`,name:`ชาวบ้าน`,wear:{shirt:`sweater`,pants:`wool`,shoes:`flip`,hat:`m1`,glasses:`none`,hair:`short04`,beard:`none`}},{id:`waen`,name:`หนุ่มแว๊น`,wear:{shirt:`print`,pants:`black`,shoes:`flip`,hat:`none`,glasses:`none`,hair:`short01`,dye:`blond`,beard:`none`}},{id:`yajok`,name:`ยาจก`,wear:{shirt:`rag`,pants:`rag`,shoes:`bare`,hat:`none`,glasses:`none`,hair:`short02`,dye:`black`,beard:`goatee`}},{id:`inter`,name:`หนุ่มอินเตอร์`,wear:{shirt:`inter`,pants:`jeans`,shoes:`sneakers`,hat:`none`,glasses:`round`,hair:`short03`,dye:`brown`,beard:`none`}},{id:`phala`,name:`ครูพละ`,wear:{shirt:`phala`,pants:`track`,shoes:`sneakers`,hat:`cap`,glasses:`none`,hair:`short04`,beard:`tache`}},{id:`songkran`,name:`สายสงกรานต์`,wear:{shirt:`polo`,pants:`flower`,shoes:`flip`,hat:`none`,glasses:`goggles`,hair:`short02`,beard:`none`}},{id:`win`,name:`พี่วิน`,wear:{shirt:`vest`,pants:`black`,shoes:`boots`,hat:`moto`,glasses:`none`}},{id:`rider`,name:`ไรเดอร์`,wear:{shirt:`rider`,pants:`black`,shoes:`sneakers`,hat:`rider`,glasses:`none`}},{id:`police`,name:`ตำรวจไทย`,wear:{shirt:`police`,pants:`police`,shoes:`boots`,hat:`police`,glasses:`none`,hair:`short04`,beard:`tache`}},{id:`muay`,name:`นักมวย`,wear:{shirt:`teecamo`,pants:`camo`,shoes:`bare`,hat:`phakhaoma`,glasses:`none`,hair:`short04`,beard:`none`}},{id:`mai`,name:`หนุ่มผ้าไหม`,wear:{shirt:`suit`,pants:`suit`,shoes:`leather`,hat:`none`,glasses:`none`,hair:`short03`,beard:`none`}}],C2=(e,t)=>y2[e].find(e=>e.id===t)??y2[e][0],w2=(e,t)=>e*10+([60,40,25,15][t-1]??10),T2=()=>Object.fromEntries(b2.map(e=>[e,y2[e][Math.floor(Math.random()*y2[e].length)].id]));function E2(e){e.seed=e.seed+0x6d2b79f5|0;let t=Math.imul(e.seed^e.seed>>>15,1|e.seed);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}function e4(e,t){let n=l2.map((e,t)=>t).filter(n=>n!==t.spot&&!e.bottles.some(e=>e!==t&&e.spot===n));t.spot=n[Math.floor(E2(e)*n.length)],t.big=E2(e)<q.bigChance,t.active=!0}function t4(e,t,n=[],r=e.map((e,t)=>t)){let i=new Set(r).size<e.length,a={tick:0,phase:`scout`,time:q.scoutTime,drops:[],events:[],seed:t,puddles:new Float32Array(h2*g2),gift:{spot:0,kind:`boost`,active:!1,wait:q.giftFirst},bottles:Array.from({length:q.bottlesActive},(e,t)=>({id:t,spot:-1,big:!1,active:!1,wait:0})),players:e.map((e,t)=>{let a=i?p2[(r[t]*3+(e=>r.slice(0,e).filter(t=>t===r[e]).length)(t))%p2.length]:d2[t%d2.length];return{id:t,name:e,team:r[t],pee:n[t]??`classic`,x:a.x,y:0,z:a.z,prevX:a.x,prevY:0,prevZ:a.z,vx:0,vy:0,vz:0,grounded:!0,aim:Math.atan2(-a.z,-a.x),pitch:0,tank:q.tankStart,sip:0,spraying:!1,overT:0,wet:0,sinceHit:99,lastHitBy:-1,mode:`normal`,modeT:0,invulnT:0,slipping:!1,chillT:0,score:0,soaked:0,bursts:0,charge:0,power:0,boostT:0,melonT:0,coat:0,combo:0,comboT:0}})};for(let e of a.bottles)e4(a,e);return a}var n4=e=>v2[e.pee],r4=e=>(q.speedMin+(q.speedMax-q.speedMin)*e.tank/100)*n4(e).speed*(1+q.powerSpeed*(e.power??0));function i4(e,t,n){let r=q.gravity*e*e/(2*n*n),i=e*e-4*r*(r+t);return i<0||r===0?null:Math.atan((e-Math.sqrt(i))/(2*r))}var a4=e=>Math.min(q.maxLift,i4(q.zeroDist,q.zeroRise,r4(e))??q.maxLift);function o4(e,t,n,r,i=0){let a=r4(e),o=Math.min(1.5,n+a4(e)),s=Math.cos(o)*a;return{owner:e.id,tick:r,strand:i,x:e.x+Math.cos(t)*q.muzzleForward,y:e.y+q.muzzleHeight,z:e.z+Math.sin(t)*q.muzzleForward,vx:Math.cos(t)*s,vy:Math.sin(o)*a,vz:Math.sin(t)*s}}function s4(e,t){e.x+=e.vx*t,e.z+=e.vz*t,e.y+=e.vy*t-.5*q.gravity*t*t,e.vy-=q.gravity*t}function c4(e){let t=Math.max(Math.abs(e.x)-a2.hx,Math.abs(e.z)-a2.hz);if(t>0)return e.y<=0||e.y<q.fence&&t<.3?`solid`:null;for(let t of s2)if(e.y<t.h&&Math.abs(e.x-t.x)<t.hx&&Math.abs(e.z-t.z)<t.hz)return`solid`;return e.y<=0?`floor`:null}function l4(e,t){let n=Math.floor((e+a2.hx)/q.cell),r=Math.floor((t+a2.hz)/q.cell);return n<0||r<0||n>=h2||r>=g2?-1:r*h2+n}function u4(e,t,n,r,i){let a=Math.ceil(r/q.cell);for(let o=-a;o<=a;o++)for(let s=-a;s<=a;s++){let a=o*q.cell,c=s*q.cell,l=1-Math.hypot(a,c)/r,u=l4(t+a,n+c);l>0&&u>=0&&(e.puddles[u]=Math.min(1,e.puddles[u]+i*l))}}function d4(e,t){for(let n of s2){if(e.y>=n.h-.02)continue;let r=Math.max(n.x-n.hx,Math.min(e.x,n.x+n.hx)),i=Math.max(n.z-n.hz,Math.min(e.z,n.z+n.hz)),a=e.x-r,o=e.z-i,s=Math.hypot(a,o);if(!(s>=t)){if(s>1e-6)e.x=r+a/s*t,e.z=i+o/s*t;else{let r=n.hx+t-Math.abs(e.x-n.x),i=n.hz+t-Math.abs(e.z-n.z);r<i?e.x+=e.x<n.x?-r:r:e.z+=e.z<n.z?-i:i}}}e.x=Math.max(-a2.hx+t,Math.min(a2.hx-t,e.x)),e.z=Math.max(-a2.hz+t,Math.min(a2.hz-t,e.z))}function f4(e,t,n){if(t.prevX=t.x,t.prevY=t.y,t.prevZ=t.z,t.sinceHit+=K,t.invulnT=Math.max(0,t.invulnT-K),t.chillT=Math.max(0,t.chillT-K),t.boostT=Math.max(0,t.boostT-K),t.melonT=Math.max(0,t.melonT-K),t.comboT=Math.max(0,t.comboT-K),t.comboT||(t.combo=0),t.mode!==`normal`){if(t.spraying=!1,t.charge=t.power=0,t.vx*=.8,t.vz*=.8,t.modeT-=K,t.modeT<=0){if(t.mode===`soaked`)return function(e,t){let n=d2[0],r=-1;for(let i of d2){let a=99;for(let n of e.players){let e=Math.hypot(n.x-i.x,n.z-i.z);n!==t&&(n.team!==t.team||e<2)&&(a=Math.min(a,e))}a>r&&(r=a,n=i)}t.x=t.prevX=n.x,t.z=t.prevZ=n.z,t.y=t.prevY=0,t.vx=t.vy=t.vz=0,t.charge=t.power=t.boostT=t.melonT=t.coat=t.combo=t.comboT=0,t.wet=0,t.tank=q.respawnTank,t.sip=0,t.overT=0,t.chillT=0,t.lastHitBy=-1,t.aim=Math.atan2(-n.z,-n.x),t.pitch=0,t.mode=`normal`,t.invulnT=q.invuln,e.events.push({type:`respawn`,who:t.id})}(e,t);t.mode=`normal`}}else{if(t.aim=n.aim,t.pitch=Math.max(-q.maxPitch,Math.min(q.maxPitch,n.pitch)),t.sip>0){let e=Math.min(t.sip,q.sipRate*K);t.sip-=e,t.tank=Math.min(100,t.tank+e),t.tank>=100&&(t.sip=0)}let r=t.spraying;if(t.spraying=h4(t,n),t.spraying)r?t.power=Math.max(0,t.power-K/q.powerTime):(t.power=t.charge>=q.chargeMin?t.charge:0,t.charge=0,t.power>0&&e.events.push({type:`jet`,who:t.id,power:t.power})),t.melonT<=0&&(t.tank=Math.max(0,t.tank-q.drain*n4(t).drain*K));else{t.power=0;let e=Math.max(0,Math.min(1,(t.tank-q.chargeFrom)/(100-q.chargeFrom)));t.charge=t.charge>e?e:Math.min(e,t.charge+K/q.chargeTime)}t.overT=t.tank>=100&&e.phase===`play`?t.overT+K:0,t.overT>=q.holdLimit&&(t.mode=`burst`,t.modeT=q.burstStun,t.tank=0,t.overT=0,t.bursts++,u4(e,t.x,t.z,q.burstRadius,1.6),e.events.push({type:`burst`,who:t.id})),p4(e,t,n)&&e.events.push({type:`jump`,who:t.id}),t.sinceHit>q.dryDelay&&(t.wet=Math.max(0,t.wet-q.dryRate*K));let i=e.gift,a=u2[i.spot];if(i.active&&t.y<1&&Math.hypot(a.x-t.x,a.z-t.z)<q.giftRadius&&(i.active=!1,i.wait=q.giftEvery,i.kind===`boost`?t.boostT=q.boostTime:i.kind===`melon`?(t.melonT=q.melonTime,t.tank=Math.max(t.tank,60)):t.coat=q.coat,e.events.push({type:`take`,who:t.id,kind:i.kind})),t.tank<100&&t.sip<=0){let n=e.bottles.find(e=>e.active&&t.y<1&&Math.hypot(l2[e.spot].x-t.x,l2[e.spot].z-t.z)<q.bottleRadius);n&&(n.active=!1,n.wait=q.bottleRespawn,t.sip=n.big?q.bottleBig:q.bottleSmall,t.spraying=!1,e.events.push({type:`drink`,who:t.id,big:n.big}))}}m4(t),t.spraying&&_4(e,t)}function p4(e,t,n){let r=Math.max(1,Math.hypot(n.mx,n.mz)),i=q.speed*(t.boostT>0?q.boostSpeed:t.spraying?q.spraySpeedMul:1)*(t.chillT>0?q.chillSpeedMul:1),a=l4(t.x,t.z);t.slipping=t.grounded&&t.y===0&&a>=0&&e.puddles[a]>=q.slipAt;let o=1-Math.exp(-(t.grounded?t.slipping?q.accelSlip:q.accel:q.accelAir)*K);return t.vx+=(n.mx/r*i-t.vx)*o,t.vz+=(n.mz/r*i-t.vz)*o,!n.jump||!t.grounded?!1:(t.vy=q.jump,t.grounded=!1,!0)}function m4(e){e.x+=e.vx*K,e.z+=e.vz*K,e.vy-=q.fall*K,e.y+=e.vy*K,d4(e,q.radius);let t=function(e){let t=0;for(let n of s2)e.prevY>=n.h-.02&&n.h>t&&Math.abs(e.x-n.x)<n.hx+.2&&Math.abs(e.z-n.z)<n.hz+.2&&(t=n.h);return t}(e);e.grounded=e.y<=t,e.grounded&&(e.y=t,e.vy=0)}var h4=(e,t)=>t.spray&&e.sip<=0&&e.tank>0&&(e.spraying||e.tank>=q.minToStart),g4=(e,t)=>n4(e).swing*(.75*Math.sin(t*.17)+.25*Math.sin(t*.071+1));function _4(e,t,n=e.tick){let r=()=>(E2(e)-.5)*2*q.spread,{strands:i,fan:a}=n4(t),o=g4(t,n);for(let s=0;s<i;s++)e.drops.push(o4(t,t.aim+o+r()+(s-(i-1)/2)*a,t.pitch+r(),n,s))}function v4(e){let t=-1,n=q.kingFrom-1,r=!1;for(let i of e.players)i.score>n?(n=i.score,t=i.id,r=!1):i.score===n&&(r=!0);return r?-1:t}function y4(e,t,n=!1,r=0){let i=e.players[t.owner],a=n4(i);for(let o=0;o<2;o++){s4(t,K/2);for(let o of e.players){if(o.team===i.team||o.mode===`soaked`||o.invulnT>0)continue;let s=r?e.trail[Math.min(r,e.trail.length-1)][o.id]:o;if(t.y<s.y||t.y>s.y+q.height||Math.hypot(s.x-t.x,s.z-t.z)>q.radius+.08)continue;if(n)return e.events.push({type:`splash`,x:t.x,y:Math.max(.1,t.y),z:t.z,hit:o.id,by:t.owner}),!0;let c=q.wetPerSecond*a.wet*K*(1+q.powerWet*i.power)*(i.melonT>0?q.melonWet:1),l=Math.min(o.coat,c);if(l>0&&(o.coat-=l)<=0&&e.events.push({type:`torn`,who:o.id}),o.wet+=c-l,l||(o.chillT=Math.max(o.chillT,a.chill)),i.power>0){let e=Math.hypot(t.vx,t.vz)||1;o.vx+=t.vx/e*q.shove*i.power,o.vz+=t.vz/e*q.shove*i.power}if(o.sinceHit=0,o.lastHitBy=t.owner,e.events.push({type:`splash`,x:t.x,y:Math.max(.1,t.y),z:t.z,hit:o.id,by:t.owner}),o.wet>=100){o.wet=100,o.mode=`soaked`,o.modeT=q.soakTime,o.spraying=!1,o.overT=0,o.sip=0,o.soaked++;let n=v4(e)===o.id,r=(n?2:1)*(e.time<=q.goldTime?2:1);i.score+=r,i.combo++,i.comboT=q.comboTime,e.events.push({type:`soak`,by:t.owner,who:o.id,points:r,combo:i.combo,king:n})}return!0}let o=c4(t);if(o===`floor`&&u4(e,t.x,t.z,.55*Math.sqrt(a.puddle),q.puddleDrop*a.puddle),o)return e.events.push({type:`splash`,x:t.x,y:Math.max(.03,t.y),z:t.z,hit:-1,by:t.owner}),!0}return!1}function b4(e,t,n){if(e.events=[],e.tick++,e.phase===`over`){for(let t of e.players)t.prevX=t.x,t.prevY=t.y,t.prevZ=t.z,t.spraying=!1;e.drops=[];return}let r=e.time;e.time-=K,e.phase===`play`&&r>q.goldTime&&e.time<=q.goldTime&&e.events.push({type:`gold`}),e.time<=0&&e.phase===`scout`?(e.phase=`drop`,e.time=q.dropTime,e.events.push({type:`whistle`})):e.time<=0&&e.phase===`drop`&&(e.phase=`play`,e.time=q.matchTime,e.events.push({type:`go`}));let i=e.phase===`play`;i||(t=t.map(t=>e.phase===`scout`?{...t,spray:!1}:{...t,mx:0,mz:0,spray:!1,jump:!1}));let a=e.players.length;for(let n=0;n<a;n++){let r=(n+e.tick)%a;f4(e,e.players[r],t[r])}for(let t=0;t<a;t++)for(let n=t+1;n<a;n++){let r=e.players[t],i=e.players[n],a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o),c=q.radius*2-s;c<=0||s<1e-6||Math.abs(r.y-i.y)>q.height||(r.x-=a/s*c/2,r.z-=o/s*c/2,i.x+=a/s*c/2,i.z+=o/s*c/2,d4(r,q.radius),d4(i,q.radius))}n&&((e.trail??=[]).unshift(e.players.map(({x:e,y:t,z:n})=>({x:e,y:t,z:n}))),e.trail.length=Math.min(e.trail.length,9)),e.drops=e.drops.filter(t=>!y4(e,t,!1,n?.[t.owner]));let o=e.gift;i&&!o.active&&(o.wait-=.03333333333333333)<=0&&(o.active=!0,o.spot=(o.spot+1+Math.floor(E2(e)*(u2.length-1)))%u2.length,o.kind=[`boost`,`melon`,`coat`][Math.floor(E2(e)*3)],e.events.push({type:`gift`,kind:o.kind}));for(let t of e.bottles)!t.active&&(t.wait-=.03333333333333333)<=0&&e4(e,t);x4(e),i&&e.time<=0&&(e.time=0,e.phase=`over`,e.events.push({type:`over`}))}function x4(e){for(let t=0;t<e.puddles.length;t++)e.puddles[t]>0&&(e.puddles[t]=Math.max(0,e.puddles[t]-q.puddleDecay*K))}function S4(e,t,n){if(e.phase===`over`)e.drops=[];else{for(let r of e.players)r.id===0===t&&r.spraying&&_4(e,r,n);e.drops=e.drops.filter(n=>n.owner===0!==t||!y4(e,n,!0)),t||x4(e)}}var C4=e=>[...e.players].sort((e,t)=>t.score-e.score||e.soaked-t.soaked||e.bursts-t.bursts),w4=(e,t)=>e.players.reduce((e,n)=>e+(n.team===t?n.score:0),0),T4=.5,E4=a2.hx*2/T4,e3=a2.hz*2/T4,t3=q.radius+.1,n3=e=>e%E4*T4-a2.hx+T4/2,r3=e=>Math.floor(e/E4)*T4-a2.hz+T4/2,i3=(e,t)=>Math.max(0,Math.min(e3-1,Math.floor((t+a2.hz)/T4)))*E4+Math.max(0,Math.min(E4-1,Math.floor((e+a2.hx)/T4))),a3=(e,t,n,r=0)=>s2.some(i=>i.h>r&&Math.abs(e-i.x)<i.hx+n&&Math.abs(t-i.z)<i.hz+n),o3=Array.from({length:E4*e3},(e,t)=>a3(n3(t),r3(t),t3));function s3(e,t,n,r,i,a=0){let o=Math.ceil(Math.hypot(n-e,r-t)/.2);for(let s=1;s<o;s++)if(a3(e+(n-e)*s/o,t+(r-t)*s/o,i,a))return!1;return!0}var c3=e=>Math.atan2(Math.sin(e),Math.cos(e)),l3=(e,t,n)=>e+Math.max(-n,Math.min(n,t-e)),u3={x:8.6,z:8.2},d3=[`น้อง`,`พี่`,`ลุง`,`เฮีย`,`เสี่ย`,`จ่า`,`โค้ช`,`กัปตัน`],f3=[`ฉี่พุ่ง`,`อั้นเก่ง`,`ปวดฉี่`,`ฉี่ไกล`,`ฉี่แตก`,`น้ำเยอะ`,`เป้าเปียก`,`ฉี่โค้ง`,`สายรุ้ง`,`ถังเต็ม`],p3=d3.flatMap(e=>f3.map(t=>e+t)).filter(e=>e.length<=12);function m3(e=[]){let t=p3.filter(t=>!e.includes(t)),n=t.length?t:p3;return n[Math.floor(Math.random()*n.length)]}var h3={0:`o`,1:`i`,3:`e`,4:`a`,5:`s`,7:`t`,8:`b`,"@":`a`,$:`s`,"!":`i`,"|":`i`,а:`a`,е:`e`,о:`o`,с:`c`,р:`p`,у:`y`,х:`x`,і:`i`,к:`k`},g3=e=>e.normalize(`NFKD`).toLowerCase().replace(/[\u0300-\u036f]/g,``).replace(/[๐-๙]/g,e=>String(e.charCodeAt(0)-3664)).replace(/เเ/g,`แ`),_3=e=>e.replace(/[^\p{L}\p{M}\p{N}]/gu,``),v3=e=>e.replace(/[\u0e47-\u0e4e]/g,``);function J(e,t=``,n=``){let r=[...e.normalize(`NFKD`)].map(e=>`${e}+`).join(``);return RegExp(`${n&&`(?<!${n.normalize(`NFKD`)})`}${r}${t&&`(?!${t.normalize(`NFKD`)})`}`,`u`)}var y3=[J(`ควย`),J(`หี`,`[บกงดนมยว]`,`เ|ม`),J(`เยด`),J(`เหีย`,`[วมนงก]`),J(`สัส`),J(`สัด`,`สวน|ทน|พา`),J(`ไอสัตว`),J(`แตด`),J(`เงียน`),J(`อีดอก`,`ไม`),J(`ดอกทอง`,`กวาว|อุไร`),J(`กะหรี`,`ป`,`แกง`),J(`กระหรี`,`ป`,`แกง`),J(`แมมึง`),J(`พอมึง`),J(`อีตัว`),J(`ในหลวง`),J(`รัชกาล`),J(`ราชินี`),J(`ฟาชาย`),J(`ฟาหญิง`),J(`พระเทพ`),J(`พระพุทธ`),J(`อัลลอฮ`),J(`เยซู`),J(`แอดมิน`),J(`ผูดูแล`),J(`ทีมงาน`),J(`สลอต`),J(`บาคารา`),J(`คาสิโน`),J(`เวบพนัน`),J(`แทงบอล`)],b3=[J(`ข่มขืน`)],x3=[J(`fuck`),J(`fuk`,`u|a`),J(`cunt`),J(`nigger`),J(`nigga`),J(`faggot`),J(`bitch`),J(`whore`),J(`slut`),J(`rapist`,``,`the`),J(`pussy`,`cat`),J(`dick`,`e|i`),J(`cock`,`tail|pit|atoo|ney|roach`,`pea|han|shuttle|wood|hitch`),J(`penis`),J(`vagina`),J(`porn`,``,`a|u`),J(`hitler`),J(`nazi`,`r|f`),J(`admin`),J(`casino`),J(`kuy`),J(`kvy`),J(`yedmae`)],S3=/(?:\d[^\p{L}\d]*){9}|www|https?|\.(?:com|net|org|xyz|top|vip|bet|gg|io)(?![a-z])|\.co\.|\w{4}\.(?:me|co)(?![a-z])|line\s*[:@]/u;function C3(e){let t=g3(e),n=_3(t),r=v3(n),i=_3([...t].map(e=>h3[e]??e).join(``));return S3.test(t)||b3.some(e=>e.test(n))||y3.some(e=>e.test(r))||x3.some(e=>e.test(n)||e.test(i))}var w3=`23456789ABCDEFGHJKMNPQRSTUVWXYZ`,T3=e=>[...e.toUpperCase()].filter(e=>w3.includes(e)).join(``).slice(0,4),E3=[{name:`หัดยิง`,hint:`ง่าย`,skill:-.85},{name:`ฉี่บ่อย`,hint:`ปกติ`,skill:-.25},{name:`เทพเป้า`,hint:`ยาก`,skill:.3}],e6=[`ฮ่าๆๆ`,`มาดิ!`,`ว้าย!`,`ยอมแล้ว`,`เอาคืนแน่`,`สบายๆ`,`สุดยอด!`,`ขอโทษที`],t6={full:4001,kicked:4002,closed:4003,bad:4004,moved:4005},n6=(e,t=1e3)=>Math.round(e*t)/t,r6=({input:e,seq:t,seen:n})=>[n6(e.mx,100),n6(e.mz,100),n6(e.aim),n6(e.pitch),+!!e.spray|(e.jump?2:0),t,n],i6=[`normal`,`burst`,`soaked`],a6=[`scout`,`drop`,`play`,`over`],o6=[`boost`,`melon`,`coat`],s6=`x.y.z.vx.vy.vz.aim.pitch.tank.sip.overT.wet.sinceHit.lastHitBy.modeT.invulnT.chillT.score.soaked.bursts.charge.power.boostT.melonT.coat.combo.comboT`.split(`.`),c6=e=>t=>t===e?0:t===0?e:t;function l6(e,t,n){if(t.prevX=t.x,t.prevY=t.y,t.prevZ=t.z,e.phase===`over`)return t.spraying=!1,!1;let r=e.phase!==`drop`,i={...n,mx:r?n.mx:0,mz:r?n.mz:0,jump:r&&n.jump,spray:e.phase===`play`&&n.spray},a=!1;if(t.mode!==`normal`)t.vx*=.8,t.vz*=.8,t.spraying=!1;else{t.aim=i.aim,t.pitch=Math.max(-q.maxPitch,Math.min(q.maxPitch,i.pitch));let n=t.spraying;t.spraying=h4(t,i),t.spraying&&!n&&(t.power=t.charge>=q.chargeMin?t.charge:0,t.charge=0),a=p4(e,t,i)}return m4(t),a}function u6(e){e.events=[];for(let t of e.players)t.id!==0&&(t.prevX=t.x,t.prevY=t.y,t.prevZ=t.z,e.phase!==`over`&&t.mode===`normal`&&(t.x+=t.vx*K,t.z+=t.vz*K,d4(t,q.radius)))}var d6=document.documentElement,f6=matchMedia(`(orientation: portrait)`),p6=matchMedia(`(pointer: coarse)`).matches,m6=()=>d6.classList.contains(`touch`);d6.classList.toggle(`touch`,p6),addEventListener(`pointerdown`,e=>{e.pointerType!==`pen`&&d6.classList.toggle(`touch`,e.pointerType===`touch`)},!0);var h6=()=>m6()&&f6.matches;function g6(){let e=Math.max(screen.width,screen.height),t=Math.min(screen.width,screen.height),n=navigator.standalone===!0&&innerWidth===e&&innerHeight<t&&t-innerHeight<90,r=n?t:innerHeight;return d6.classList.toggle(`cut`,n),d6.style.setProperty(`--full`,`${r}px`),r}var _6=typeof screen.orientation?.lock==`function`;async function v6(){if(m6()){try{document.fullscreenElement||await d6.requestFullscreen?.({navigationUI:`hide`})}catch{}try{await screen.orientation.lock?.(`landscape`)}catch{}}}var y6=document.querySelector(`#loading p`),b6=document.querySelector(`#loading progress`),x6=.8;function S6(e,t){let n=x6+.19999999999999996*t;y6.textContent=`${e} ${Math.round(n*100)}%`,b6.value=n}function C6(e){y6.textContent=e,b6.hidden=!0;let t=document.createElement(`button`);t.className=`go`,t.type=`button`,t.textContent=`ลองใหม่`,t.onclick=()=>location.reload(),document.querySelector(`#loading`).append(t)}var w6=`take-a-pee-pack`,T6=!1;async function E6(e){try{let t=await caches.open(w6);for(let e of await t.keys())await t.delete(e);await t.put(`./game-72e5c4fc.pack`,new Response(new Blob([e])))}catch{}}async function eb(){let e=document.querySelector(`#pack`);if(e){let t=atob(e.textContent),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return e.remove(),n}let t=`./game-72e5c4fc.pack`;try{let e=await(await caches.open(w6)).match(t);if(e)return T6=!0,new Uint8Array(await e.arrayBuffer())}catch{}let n=await fetch(t);if(!n.ok||!n.body)throw Error(`โหลดแพ็กไม่ได้ (${n.status})`);let r=[],i=n.body.getReader(),a=1<<20,o=0,s=n.headers.get(`content-encoding`)?0:Number(n.headers.get(`content-length`));for(;;){let{done:e,value:t}=await i.read();if(e)break;r.push(t),o+=t.length,y6.textContent=s?`กำลังโหลดเกม ${(o/a).toFixed(1)} / ${(s/a).toFixed(1)} MB`:`กำลังโหลดเกม ${(o/a).toFixed(1)} MB`,s?b6.value=o/s*x6:b6.removeAttribute(`value`)}let c=new Uint8Array(o),l=0;for(let e of r)c.set(e,l),l+=e.length;return c}var tb=new Map;try{let e=!!document.querySelector(`#pack`),t=await eb(),n=new DataView(t.buffer).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),i=4+n;if(r.reduce((e,t)=>e+t[1],i)!==t.length)throw Error(`แพ็กมาไม่ครบ`);!e&&!T6&&E6(t);for(let[e,n]of r)tb.set(e,URL.createObjectURL(new Blob([t.subarray(i,i+n)],{type:e.endsWith(`.webp`)?`image/webp`:`model/gltf-binary`}))),i+=n}catch(e){throw T6&&await caches.delete(w6),C6(`โหลดเกมไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่`),e}function nb(e){let t=tb.get(e);if(!t)throw Error(`ไม่มี ${e} ในแพ็ก`);return t}function rb(e){let t=e.image;if(!p6||t.width<=512)return;let n=document.createElement(`canvas`);n.width=t.width/2,n.height=t.height/2,n.getContext(`2d`).drawImage(t,0,0,n.width,n.height),e.image=n,e.needsUpdate=!0}var ib=!1,ab=``,ob=[];um.onStart=()=>{ib=!0},um.onError=e=>{ab=e},um.onLoad=()=>{ib=!1,ob.forEach(e=>e()),ob=[]};async function sb(){for(;ib;)await new Promise(e=>ob.push(e));if(ab)throw Error(`โหลด ${ab} ไม่ได้`);for(let e of tb.values())URL.revokeObjectURL(e)}var cb=(e,t)=>e+String(t.length).padStart(2,`0`)+t,lb=[0,10,16,26,18,24,16,18,22,22,26],ub=[0,1,1,1,2,2,4,4,4,5,5],db=e=>{let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t>>3},fb=(e,t)=>{let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n};function pb(e,t){let n=Array(t).fill(0);n[t-1]=1;for(let e=0,r=1;e<t;e++,r=fb(r,2))for(let e=0;e<t;e++)n[e]=fb(n[e],r)^(n[e+1]??0);let r=Array(t).fill(0);for(let t of e){let e=t^r.shift();r.push(0),n.forEach((t,n)=>{r[n]^=fb(t,e)})}return r}function mb(e){let t=e.length,n=0,r=0;for(let r of[(t,n)=>e[t][n],(t,n)=>e[n][t]])for(let e=0;e<t;e++){let i=``,a=1;for(let o=0;o<t;o++)i+=r(e,o)?`1`:`0`,o&&i[o]===i[o-1]?++a===5?n+=3:a>5&&n++:a=1;for(let e of[`10111010000`,`00001011101`])for(let t=i.indexOf(e);t>=0;t=i.indexOf(e,t+1))n+=40}for(let i=0;i<t;i++)for(let a=0;a<t;a++)e[i][a]&&r++,a&&i&&e[i][a]===e[i-1][a]&&e[i][a]===e[i][a-1]&&e[i][a]===e[i-1][a-1]&&(n+=3);return n+Math.floor(Math.abs(r*100/(t*t)-50)/5)*10}var hb=e=>document.querySelector(e),gb=e=>document.querySelector(e);function _b(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new So;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=vb(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=vb(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function vb(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function yb(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function bb(e){let t=new Map,n=new Map,r=e.clone();return xb(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function xb(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)xb(e.children[r],t.children[r],n)}var Sb=class extends dm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new n8(e)}),this.register(function(e){return new r8(e)}),this.register(function(e){return new i8(e)}),this.register(function(e){return new p8(e)}),this.register(function(e){return new m8(e)}),this.register(function(e){return new h8(e)}),this.register(function(e){return new o8(e)}),this.register(function(e){return new s8(e)}),this.register(function(e){return new c8(e)}),this.register(function(e){return new l8(e)}),this.register(function(e){return new t8(e)}),this.register(function(e){return new u8(e)}),this.register(function(e){return new a8(e)}),this.register(function(e){return new f8(e)}),this.register(function(e){return new d8(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new g8(e,Tb.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new g8(e,Tb.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=fh.extractUrlBase(e);a=fh.resolveURL(t,this.path)}else a=fh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new mm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===v8){try{a[Tb.KHR_BINARY_GLTF]=new x8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Tb.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new vx(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Tb.KHR_MATERIALS_UNLIT:a[t]=new e8;break;case Tb.KHR_DRACO_MESH_COMPRESSION:a[t]=new S8(i,this.dracoLoader);break;case Tb.KHR_TEXTURE_TRANSFORM:a[t]=new C8;break;case Tb.KHR_MESH_QUANTIZATION:a[t]=new w8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Cb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function wb(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Tb={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Eb=class{constructor(e){this.parser=e,this.name=Tb.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],mt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new dh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ch(s),o.distance=c;break;case`spot`:o=new oh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),fx(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},e8=class{constructor(){this.name=Tb.KHR_MATERIALS_UNLIT}getMaterialType(){return ds}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],mt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pt))}return Promise.all(r)}},t8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},n8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},r8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},i8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},a8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},o8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_SHEEN}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],mt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},s8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},c8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_VOLUME}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],mt),Promise.all(r)}},l8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_IOR}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},u8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],mt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,pt)),Promise.all(r)}},d8=class{constructor(e){this.parser=e,this.name=Tb.EXT_MATERIALS_BUMP}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},f8=class{constructor(e){this.parser=e,this.name=Tb.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wb(this.parser,e,this.name)===null?null:cp}extendMaterialParams(e,t){let n=wb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},p8=class{constructor(e){this.parser=e,this.name=Tb.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},m8=class{constructor(e){this.parser=e,this.name=Tb.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},h8=class{constructor(e){this.parser=e,this.name=Tb.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},g8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},_8=class{constructor(e){this.name=Tb.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==tx.TRIANGLES&&e.mode!==tx.TRIANGLE_STRIP&&e.mode!==tx.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new fr,n=new U,a=new gn,s=new U(1,1,1),c=new el(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new yc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new So,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new yc(t.array,t.itemSize,t.normalized))}mi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},v8=`glTF`,y8=12,b8={JSON:0x4e4f534a,BIN:5130562},x8=class{constructor(e){this.name=Tb.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,y8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==v8)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-y8,i=new DataView(e,y8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===b8.JSON){let r=new Uint8Array(e,y8+a,t);this.content=n.decode(r)}else if(r===b8.BIN){let n=y8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},S8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Tb.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=ox[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=ox[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=nx[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,mt,n)})})}},C8=class{constructor(){this.name=Tb.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},w8=class{constructor(){this.name=Tb.KHR_MESH_QUANTIZATION}},T8=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},E8=new gn,ex=class extends T8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return E8.fromArray(i).normalize().toArray(i),i}},tx={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nx={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rx={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},ix={33071:hu,33648:gu,10497:us},ax={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ox={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},sx={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},cx={CUBICSPLINE:void 0,LINEAR:z,STEP:at},lx={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ux(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new sp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function dx(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function fx(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function px(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function mx(e){let t,n=e.extensions&&e.extensions[Tb.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+hx(n.attributes):e.indices+`:`+hx(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+hx(e.targets[n]);return t}function hx(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function gx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var _x=new fr,vx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new _m(this.options.manager):new hh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return dx(i,a,r),fx(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tb.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(fh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=ax[r.type],t=nx[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new io(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=ax[r.type],o=nx[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Co(f,u/s),t.cache.add(n,c)),p=new Eo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new io(f,a,d);if(r.sparse!==void 0){let t=ax.SCALAR,n=nx[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new io(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=rx[n.magFilter]||1006,t.minFilter=rx[n.minFilter]||1008,t.wrapS=ix[n.wrapS]||1e3,t.wrapT=ix[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new or(e);t.needsUpdate=!0,n(t)}),t.load(fh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),fx(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Tb.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Tb.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Tb.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new xl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new sl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return sp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Tb.KHR_MATERIALS_UNLIT]){let e=r[Tb.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],mt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,pt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||lx.OPAQUE;if(l===lx.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===lx.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ds){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],mt)}return i.emissiveTexture!==void 0&&a!==ds&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,pt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),fx(n,i),t.associations.set(n,{materials:e}),i.extensions&&dx(r,n,i),n})}createUniqueName(e){let t=rg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Tb.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return yx(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=mx(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Tb.KHR_DRACO_MESH_COMPRESSION]?i(o):yx(new So,o,t),o.mode===tx.TRIANGLE_STRIP?e=e.then(e=>yb(e,1)):o.mode===tx.TRIANGLE_FAN&&(e=e.then(e=>yb(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?ux(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===tx.TRIANGLES||u.mode===tx.TRIANGLE_STRIP||u.mode===tx.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new pc(l,f):new nc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===tx.LINES)d=new yl(l,f);else if(u.mode===tx.LINE_STRIP)d=new hl(l,f);else if(u.mode===tx.LINE_LOOP)d=new bl(l,f);else if(u.mode===tx.POINTS)d=new El(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&px(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),fx(d,i),u.extensions&&dx(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&dx(r,c[0],i),c[0];let l=new hi;i.extensions&&dx(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ih(hn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new lh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fx(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new fr;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new vc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new om(i,void 0,l);return fx(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,_x)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new mc:t.length>1?new hi:t.length===1?t[0]:new mi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),fx(o,i),i.extensions&&dx(n,o,i),i.matrix!==void 0){let e=new fr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new hi;n.name&&(i.name=r.createUniqueName(n.name)),fx(i,n),n.extensions&&dx(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(bb(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof as||e instanceof or)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(sx[i.path]===sx.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),sx[i.path]){case sx.weights:c=tm;break;case sx.rotation:c=rm;break;case sx.translation:case sx.scale:c=am;break;default:c=n.itemSize===1?tm:am}let u=r.interpolation===void 0?z:cx[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+sx[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=gx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof rm?ex:T8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yx(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=ox[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Cn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Cn.workingColorSpace}" not supported.`),fx(e,t),function(e,t,n){let r=t.attributes,i=new fa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=gx(nx[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=gx(nx[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new fo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var bx=new U;function xx(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;bx.copy(t),bx[r]=0,bx.normalize();let l=.5*o/(o+s),u=1-bx.angleTo(e)/c;return Math.sign(bx[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Sx=class e extends su{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=xx(m,c,`z`,`y`,i,n),f[a+1]=1-xx(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-xx(m,c,`z`,`y`,i,n),f[a+1]=1-xx(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-xx(m,c,`x`,`z`,i,e),f[a+1]=xx(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-xx(m,c,`x`,`z`,i,e),f[a+1]=1-xx(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-xx(m,c,`x`,`y`,i,e),f[a+1]=1-xx(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=xx(m,c,`x`,`y`,i,e),f[a+1]=1-xx(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Cx=class{pos=[];uv=[];index=[];point(e,t,n,r,i){return this.pos.push(e,t,n),this.uv.push(r,i),this.pos.length/3-1}quad(e){this.index.push(e[0],e[1],e[2],e[0],e[2],e[3])}grid(e,t,n){let r=this.pos.length/3;for(let r=0;r<=e;r++)for(let i=0;i<=t;i++)this.point(...n(r/e,i/t));for(let n=0;n<e;n++)for(let e=0;e<t;e++){let i=r+n*(t+1)+e;this.quad([i,i+t+1,i+t+2,i+1])}}build(){let e=new So;return e.setAttribute(`position`,new so(this.pos,3)).setAttribute(`uv`,new so(this.uv,2)).setIndex(this.index),e.computeVertexNormals(),e}};function wx(e,t){let n=e.attributes.position.count,r=new Uint16Array(n*4),i=new Float32Array(n*4);for(let e=0;e<n;e++)r[e*4]=t,i[e*4]=1;return e.setAttribute(`skinIndex`,new io(r,4)).setAttribute(`skinWeight`,new io(i,4))}var Tx=[42,3,52,12,66,9,70,24,81,34,75,50,76,66,60,74,42,93,24,74,8,66,9,50,3,34,14,24,18,9,32,12],Ex={bare:{skin:`bare`,bare:!0,pieces:[]},tattoo:{skin:`bare`,bare:!0,ink:`tattoo`,pieces:[]},tee:{skin:`tee`,pieces:[{geo:`top_tee`,map:`tee`,normal:`tee_n`}]},polo:{skin:`tee`,pieces:[{geo:`top_polo`,map:`songkran`,normal:`polo_n`}]},rag:{skin:`tee`,pieces:[{geo:`top_tee`,map:`rag`,normal:`tee_n`}]},print:{skin:`tee`,pieces:[{geo:`top_print`,map:`print`,normal:`print_n`}]},stripe:{skin:`stripe`,pieces:[{geo:`top_stripe`,map:`stripe`,normal:`stripe_n`}]},sweater:{skin:`stripe`,pieces:[{geo:`top_sweater`,map:`mohom`}]},phala:{skin:`tee`,pieces:[{geo:`top_polo`,map:`phala`,normal:`polo_n`}]},police:{skin:`tee`,pieces:[{geo:`top_polo`,map:`police`,normal:`polo_n`}]},teecamo:{skin:`tee`,pieces:[{geo:`top_tee`,map:`matyom`,normal:`tee_n`}]},overall:{skin:`overall`,full:!0,pieces:[{geo:`top_overall`,map:`overall`,normal:`overall_n`,tint:0xb9c0cc}]},jacket:{skin:`stripe`,long:!0,pieces:[{geo:`top_jacket`,map:`rider`,normal:`jacket_n`}]},rider:{skin:`stripe`,long:!0,pieces:[{geo:`top_jacket`,map:`riderbag`,normal:`jacket_n`},{geo:`bag`,map:`bag`,rough:.7}]},inter:{skin:`stripe`,long:!0,pieces:[{geo:`top_jacket`,map:`inter`,normal:`jacket_n`}]},jackcamo:{skin:`stripe`,pieces:[{geo:`top_stripe`,map:`batik`,normal:`stripe_n`}]},vest:{skin:`tee`,pieces:[{geo:`top_tee`,map:`tee`,normal:`tee_n`,tint:0x9aa4b4},{geo:`vest`,map:`vest`,cut:!0}]},suit:{skin:`suit`,long:!0,pieces:[{geo:`top_suit`,map:`mudmee`,rough:.55}]}},e5={jeans:{geo:`pants_jeans`,map:`stripe`,normal:`stripe_n`},black:{geo:`pants_jeans`,map:`stripe`,normal:`stripe_n`,tint:4867652},rag:{geo:`pants_wool`,map:`ragpants`},track:{geo:`pants_wool`,map:`track`,rough:.7},cargo:{geo:`pants_jong`,map:`jong`,rough:.5,legs:!0,sash:`khaoma2`},wool:{geo:`pants_wool`,map:`le`,sash:`khaoma`},camo:{geo:`pants_muay`,map:`muay`,rough:.4,legs:!0},flower:{geo:`pants_wool`,map:`chang`},police:{geo:`pants_suit`,map:`policepants`,rough:.75},suit:{geo:`pants_suit`,map:`mudmee`,rough:.55}},t5={flip:{geo:`shoes_flip`,map:`flip`,rough:.7,feet:!0},bare:{feet:!0},boots:{geo:`shoes_3`,map:`shoes_3`,rough:.45},sneakers:{geo:`shoes_5`,map:`shoes_5`},leather:{geo:`shoes_1`,map:`shoes_1`,normal:`shoes_1_n`,rough:.45}},n5={phakhaoma:{geo:`hat_phakhaoma`,map:`khaoma`,cut:9,slope:0,band:[1.685,1.732]},cap:{geo:`hat_cap`,map:`cap`,cut:1.69,slope:0},xmas:{geo:`hat_doi`,map:`doi`,cut:1.69,slope:0},fedora:{geo:`hat_fedora`,map:`san`,cut:1.7,slope:0},m1:{geo:`hat_ngob`,map:`ngob`,cut:1.72,slope:0},moto:{geo:`hat_moto`,map:`win`,rough:.18,cut:0,slope:0,closed:!0},rider:{geo:`hat_moto`,map:`riderhat`,rough:.18,cut:0,slope:0,closed:!0},police:{geo:`hat_police`,map:`policecap`,rough:.7,cut:1.7,slope:0}},r5={frames:{geo:`glasses_frames`,map:`frames`,rough:.3,clear:!0},round:{geo:`glasses_round`,map:`round`,rough:.2,clear:!0},goggles:{geo:`glasses_goggles`,map:`goggles`,rough:.2,clear:!0}},i5=[`viking`,`tache`,`goatee`],a5=[`asian`,`fair`,`tan`,`dark`,`old`],o5;async function s5(e){let t=new Set([`eyes`,`brows`,`lashes`,...a5.map(e=>`skin_${e}`),...i5.map(e=>`beard_${e}`)]);for(let e of[...Object.values(Ex).flatMap(e=>e.pieces),...Object.values(e5),...Object.values(t5),...Object.values(n5),...Object.values(r5)])e.map&&t.add(e.map),e.normal&&t.add(e.normal),`sash`in e&&e.sash&&t.add(e.sash);for(let e of Object.values(Ex))e.ink&&t.add(e.ink);let n=0,r=t.size+1,i=t=>(e(++n/r),t),a=new _m,o=new Map,[s]=await Promise.all([new Sb().loadAsync(nb(`man/man.glb`)).then(i),...[...t].map(async e=>{let t=await a.loadAsync(nb(`man/${e}.webp`));rb(t),t.flipY=!1,t.anisotropy=p6?2:8,t.wrapS=t.wrapT=us,e.endsWith(`_n`)||(t.colorSpace=pt),o.set(e,i(t))})]),c=new Map,l=null;s.scene.traverse(e=>{e instanceof pc&&(c.set(e.name,e.geometry),l??=e.skeleton)});for(let[e,t]of c)if(e.startsWith(`skin_`)&&![`skin_head`,`skin_legs`,`skin_feet`,`skin_bare`].includes(e)){let n=t.attributes.position,r=t.attributes.normal,i=e===`skin_tee`||e===`skin_overall`?.3:.48;for(let e=0;e<n.count;e++){let t=Math.abs(n.getX(e)),a=.011*hn.smoothstep(t,.09,.13)*(1-hn.smoothstep(t,i-.04,i));a&&n.setXYZ(e,n.getX(e)-r.getX(e)*a,n.getY(e)-r.getY(e)*a,n.getZ(e)-r.getZ(e)*a)}}{let e=c.get(`skin_bare`),t=e.attributes.position,n=e.attributes.normal;for(let e=0;e<t.count;e++){if(Math.abs(t.getX(e))>.26)continue;let r=.016*hn.smoothstep(-t.getY(e),-1.006,-.968);r&&t.setXYZ(e,t.getX(e)-n.getX(e)*r,t.getY(e),t.getZ(e)-n.getZ(e)*r)}}let u=l;{let e=u.bones.map(e=>e.name);c.set(`hat_police`,wx(function(){let e=new Cx,t=[[-.004,1.69,.01],[0,1.688,.02],[.001,1.724,.17],[.01,1.738,.24],[.027,1.757,.34],[.037,1.768,.42],[.038,1.774,.44],[.032,1.781,.47],[.004,1.79,.58],[-.045,1.795,.7],[-.0849,1.796,.78]],n=(e,n)=>{let[r,i]=t[e],a=hn.smoothstep(i,1.724,1.79),o=.085+r,s=.11+(r<0?r*1.29:r*.85);return[Math.sin(n)*o,i+a*.02*Math.cos(n)*Math.max(0,o/.12),.047+Math.cos(n)*s]};e.grid(48,t.length-1,(e,r)=>{let i=(e-.5)*Math.PI*2,a=Math.round(r*(t.length-1));return[...n(a,i),e,t[a][2]]}),e.grid(24,5,(e,t)=>{let n=(e-.5)*2,r=n*1.15,i=.056*Math.sqrt(Math.max(0,1-n*n))*t;return[Math.sin(r)*(.085+i*.55),1.694-i*.5-.012*Math.abs(n)*t,.047+Math.cos(r)*(.11+i),.3+.7*e,.82+.18*t]});let r=.036/84,i=(t,n,i)=>e.point((t-42)*r,1.752-(n-48)*r,.172+i-(n-48)*r*.75,.0125+t/84*.21,.805+n/96*.19),a=i(42,48,.006),o=Tx.length/2,s=Array.from({length:o},(e,t)=>i(Tx[t*2],Tx[t*2+1],.002));return s.forEach((t,n)=>e.index.push(a,s[(n+1)%o],t)),e.build()}(),e.indexOf(`head`))),c.set(`bag`,wx(function(){let e=new Sx(.36,.38,.25,2,.018),t=e.attributes.uv,n=[[.5,0],[.5,0],[0,.5],[.5,.5],[.5,.5],[0,0]],r=e=>hn.clamp(e,.01,.99);for(let[i,{start:a,count:o}]of e.groups.entries())for(let e=a;e<a+o;e++)t.setXY(e,n[i][0]+r(t.getX(e))/2,n[i][1]+r(1-t.getY(e))/2);return e.clearGroups(),e.translate(0,1.245,-.263)}(),e.indexOf(`spine_03`)))}let d=u.bones[0];for(;d.parent instanceof mc;)d=d.parent;for(let e of s.animations)e.tracks=e.tracks.filter(e=>e.name.endsWith(`.quaternion`)||e.name===`pelvis.position`);o5={geo:c,bones:d,order:u.bones.map(e=>e.name),inverses:u.boneInverses,clips:new Map(s.animations.map(e=>[e.name,e])),tex:o}}var c5=.44;function l5(e,t){if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<t[n][0]){let[r,i]=t[n-1],[a,o]=t[n],s=(e-r)/(a-r);return i+(o-i)*s*s*(3-2*s)}return t[t.length-1][1]}var u5=e=>({tilt:l5(e,[[0,0],[.12,-.2],[.3,-.92],[c5,-1.22],[.58,-1.56],[.68,-1.46],[.8,-1.5]]),hip:l5(e,[[0,.95],[.1,.98],[.24,.8],[c5,.15],[.53,.23],[.64,.14]]),back:l5(e,[[0,0],[.2,.06],[c5,.02],[.8,-.1]]),spine:l5(e,[[0,0],[.22,.3],[c5,.62],[.58,.12],[.75,0]]),head:l5(e,[[0,0],[.2,.3],[c5,.5],[.6,-.22],[.72,.1],[.9,0],[1.25,0],[1.55,.38],[1.75,.34],[2.05,0]]),turn:l5(e,[[.9,0],[1.25,0],[1.6,.25],[2.2,.6]]),roll:l5(e,[[0,0],[.3,.2],[.6,.05],[.9,.08]]),near:{thigh:l5(e,[[0,0],[.12,-.55],[.3,-1.35],[c5,-1.05],[.56,-1.25],[.85,-.75],[1.6,-.75],[2.5,-.62]]),knee:l5(e,[[0,0],[.12,.15],[.3,.3],[c5,.75],[.56,.7],[.85,1.35],[1.6,1.35],[2.5,1.12]]),open:l5(e,[[0,0],[.3,.16],[.9,.12],[1.5,.14],[2.4,.42]])},far:{thigh:l5(e,[[0,0],[.16,-.25],[.34,-1.05],[c5,-.8],[.58,-.95],[.82,-.02]]),knee:l5(e,[[0,0],[.16,.5],[.34,.35],[c5,.3],[.58,.45],[.82,.08]]),open:l5(e,[[0,0],[.3,.22],[.8,.26]])},arms:[0,.05].map(t=>({swing:l5(e-t,[[0,0],[.14,-1],[.3,-2.1],[c5,-.9],[.62,.12]]),open:l5(e-t,[[0,0],[.14,.7],[.3,.9],[c5,1.15],[.62,t?.72:1.2],[2.4,t?.66:1.12]]),bend:l5(e-t,[[0,0],[.2,.7],[c5,.3],[.66,t?.25:.75]])}))}),d5=e=>({eye:l5(e,[[0,1],[.1,1.02],[.3,.68],[.5,.17],[.58,.24],[.7,.17]]),look:l5(e,[[0,0],[.12,.12],[.34,.75],[.52,1.2],[.62,1.02],[.75,1.08],[1.5,.5]]),roll:l5(e,[[0,0],[.3,.14],[.55,-.06],[1.5,.3]])}),f5={asian:{},fair:{wide:-.045,long:.008,jaw:-.12,chin:-.2,chinOut:.002,cheek:.002,hollow:.003,noseWide:-.1,noseOut:.003,bridge:.005,lip:-.15,eye:.08,browThick:-.25,browUp:.002},tan:{wide:.05,long:-.003,jaw:.14,chin:.3,chinOut:.004,ridge:.004,noseWide:.14,noseOut:.001,mouth:.12,eye:-.08,eyeGap:.001,browThick:.4,browTilt:.1,browUp:-.001},dark:{wide:-.01,long:.005,jaw:-.05,chin:.05,chinOut:.005,cheek:.006,hollow:.003,bridge:.002,lip:.15,eye:.16,eyeTilt:.1,browThick:.05,browTilt:.05,browUp:.003},old:{long:.006,jaw:.08,chin:.1,cheek:.004,hollow:.007,noseWide:.15,noseOut:.005,noseLong:.005,lip:-.35,eye:-.12,eyeTilt:-.16,ridge:.003,ear:.4,browThick:.6,browTilt:-.14}},{smoothstep:p5}=hn,m5=(e,t,n)=>Math.exp(-(((e-t)/n)**2)),h5={x:.0305,y:1.648},g5=1.657,_5=1.608,v5=1.568,y5=1.524;function b5(e,t,n,r){let{x:i,y:a,z:o}=e,s=Math.sign(i),c=Math.abs(i),l=p5(a,1.5,1.525),u=i*(t.wide??0)*p5(a,1.5,1.57),d=0,f=0;if(!r){let e=p5(o,.02,.09)*l,r=m5(i,0,.02);d-=(t.long??0)*p5(-a,-1.605,-1.535)*e,u+=i*(t.jaw??0)*m5(a,1.55,.036)*p5(o,-.01,.05)*p5(c,.015,.045)*l,u+=i*(t.chin??0)*m5(a,y5,.015)*p5(o,.08,.12),f+=(t.chinOut??0)*m5(a,1.527,.014)*r*e;let p=m5(a,1.622,.017)*m5(c,.058,.02)*e,m=m5(a,1.584,.018)*m5(c,.048,.017)*e;u+=s*((t.cheek??0)*p-(t.hollow??0)*.8*m),f+=(t.cheek??0)*.6*p-(t.hollow??0)*.8*m;let h=m5(a,_5,.013)*m5(i,0,.015)*e;u+=i*(t.noseWide??0)*m5(a,1.606,.012)*p5(-c,-.032,-.012)*p5(o,.12,.14),f+=(t.noseOut??0)*h+(t.bridge??0)*m5(a,1.636,.014)*m5(i,0,.009)*e,d-=(t.noseLong??0)*h;let g=m5(a,v5,.012)*p5(o,.1,.13);d+=(a-v5)*(t.lip??0)*1.6*g*m5(i,0,.024),f+=(t.lip??0)*.006*g*m5(i,0,.018),u+=i*(t.mouth??0)*g;let _=c-h5.x,v=a-h5.y,y=m5(Math.hypot(_,v),0,.017)*p5(o,.08,.12);u+=s*(_*(t.eye??0)+(t.eyeGap??0))*y,d+=(v*(t.eye??0)*1.6+_*(t.eyeTilt??0))*y,f+=(t.ridge??0)*m5(a,1.664,.009)*m5(c,.028,.026)*e;let b=p5(c,.068,.08)*m5(a,1.635,.035)*p5(-o,-.075,-.05);u+=s*(c-.068)*(t.ear??0)*b,d+=(a-1.635)*(t.ear??0)*.7*b,n&&(d+=(a-g5)*(t.browThick??0)+(c-.03)*(t.browTilt??0)+(t.browUp??0),f+=(t.ridge??0)*.3)}return e.set(i+u,a+d,o+f)}var x5=new Map;function S5(e,t){let n=o5.geo.get(e),r=f5[t]??{},i=`${e} ${t}`,a=e.startsWith(`hat_`),o=e===`brows`;if(!Object.keys(r).length||a&&!r.wide)return n;let s=x5.get(i);if(s)return s;s=n.clone(),x5.set(i,s);let c=s.attributes.position,l=s.attributes.normal,u=new U,d=new U,f=new U,p=new U,m=new U,h=new U,g=new U;for(let e=0;e<c.count;e++)u.fromBufferAttribute(c,e),d.fromBufferAttribute(l,e).normalize(),f.set(Math.abs(d.y)<.9?0:1,+(Math.abs(d.y)<.9),0).cross(d).normalize(),p.crossVectors(d,f),b5(g.copy(u),r,o,a),b5(m.copy(u).addScaledVector(f,5e-4),r,o,a).sub(g),b5(h.copy(u).addScaledVector(p,5e-4),r,o,a).sub(g),c.setXYZ(e,g.x,g.y,g.z),m.cross(h).normalize(),l.setXYZ(e,m.x,m.y,m.z);return s}var Y=(e=0,t=0,n=0)=>new U(e,t,n),{smoothstep:C5,lerp:w5,clamp:T5}=hn,E5=Y(0,1.655,.045),e7=96,t7=48,n7=[[0,1.714],[.3,1.713],[.62,1.706],[.85,1.69],[1.02,1.672],[1.18,1.642],[1.34,1.632],[1.47,1.66],[1.7,1.662],[1.95,1.63],[2.3,1.596],[2.75,1.58],[3.15,1.574]],r7,i7=8,a7=[0,1,2],o7=[3,4],s7=[5,6],c7=7,l7=null;function u7(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var d7={head:0,neck:0,chest:0},f7=class{pos=[];nor=[];uv=[];flow=[];tone=[];index=[];si=[];sw=[];put(e,t,n,r,i,a){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.uv.push(n,r),this.flow.push(i.x,i.y,i.z),this.tone.push(a);let o=C5(-e.y,-1.55,-1.38),s=C5(o,.5,1),c=C5(o,0,.5)*(1-s);return this.si.push(d7.head,d7.neck,d7.chest,0),this.sw.push(1-c-s,c,s,0),this.tone.length-1}strip(e,t,n){for(let r=0;r<n;r++)this.index.push(e+r,t+r,e+r+1,e+r+1,t+r,t+r+1)}build(){let e=new So,t=(e,t)=>new so(e,t);return e.setAttribute(`position`,t(this.pos,3)).setAttribute(`normal`,t(this.nor,3)).setAttribute(`uv`,t(this.uv,2)).setAttribute(`flow`,t(this.flow,3)).setAttribute(`tone`,t(this.tone,1)).setAttribute(`skinIndex`,new ao(this.si,4)).setAttribute(`skinWeight`,t(this.sw,4)).setIndex(this.index)}card(e,t,n,r,i=0){let a=e.length-1,o=Y(),s=Y(),c=Y(),l=Y(),u=Y(),d=[];e.forEach((f,p)=>{o.subVectors(e[Math.min(a,p+1)],e[Math.max(0,p-1)]).normalize(),p7(f,s),c.crossVectors(o,s),c.lengthSq()<.02&&c.set(1,0,0).cross(o),c.normalize().applyAxisAngle(o,i);let m=p/a,h=t/2*(.8+.4*Math.sin(m*2.6));for(let e of[-1,1]){l.copy(f).addScaledVector(c,e*h),u.copy(s).addScaledVector(c,e*.16).normalize();let t=this.put(l,u,(n+.5+e*.48)/i7,m*.985+.005,o,r*w5(.62,1,C5(m,0,.6)));e<0&&d.push(t)}});for(let e=0;e<a;e++)this.strip(d[e],d[e+1],1)}tube(e,t,n,r=6,i=1){let a=e.length-1,o=Y(),s=Y(),c=Y(),l=Y(),u=Y(),d=[];e.forEach((f,p)=>{o.subVectors(e[Math.min(a,p+1)],e[Math.max(0,p-1)]).normalize(),p7(f,s),s.addScaledVector(o,-s.dot(o)),s.lengthSq()<.02&&s.set(1,0,0).addScaledVector(o,-o.x),s.normalize(),c.crossVectors(o,s);let m=t(p/a);d.push(this.tone.length);for(let e=0;e<=r;e++){let t=e/r*Math.PI*2;u.set(0,0,0).addScaledVector(s,Math.cos(t)).addScaledVector(c,Math.sin(t)),this.put(l.copy(f).addScaledVector(u,m),u,(7.06+e/r*.88)/i7,.05+.85*Math.abs(p/a*i%2-1),o,n*(.72+.28*Math.cos(t)))}});for(let e=0;e<a;e++)this.strip(d[e],d[e+1],r)}},p7=(e,t)=>(t.subVectors(e,E5),t.y*=C5(e.y,1.52,1.64),t.normalize()),m7=[[1.53,.03],[1.5,-.05],[1.47,-.092],[1.42,-.115],[1.36,-.14],[0,-.142]],h7=Y();function g7(e,t){h7.subVectors(e,E5);let n=h7.length(),r=r7(h7)+t;if(e.y>1.5&&n<r&&e.copy(E5).addScaledVector(h7,r/n),e.y<m7[0][0]){let n=Math.max(1,m7.findIndex(([t])=>t<=e.y)),[r,i]=m7[n-1],[a,o]=m7[n];e.z=Math.min(e.z,w5(i,o,T5((r-e.y)/(r-a),0,1))-t*.5)}return e}var _7=Y(.008,1.757,.012),v7=()=>1,y7=(e,t=0,n=0,r=0)=>e.p.clone().sub(_7).normalize().add(Y(t,n,r)),b7=(e,t,n)=>r=>w5(e,1,C5(r.p.y,t,n)),x7=(e,t=.006)=>n=>({len:E5.distanceTo(e)*n.p.clone().sub(E5).angleTo(e.clone().sub(E5))*1.08+.006,to:e,lay:.97,lift:t,wide:.02,col:a7});function S7(e,t,n,r){let i=Y(1,0,0).addScaledVector(n,-n.x).normalize(),a=Y().crossVectors(n,i);e.tube(Array.from({length:13},(e,n)=>t.clone().addScaledVector(i,Math.cos(n/12*6.283)*r).addScaledVector(a,Math.sin(n/12*6.283)*r)),()=>.0045,.35,5)}function C7(e,t,n,r,i,a=3,o=6){let s=Y(),c=Y(),l=Y();for(let u=0;u<a;u++)e.tube(Array.from({length:i+1},(e,o)=>{let d=o/i,f=d*r*6.283+u*6.283/a,p=1-.45*d**2,m=t.getPoint(d);return t.getTangent(d,s),p7(m,c),l.crossVectors(s,c).normalize(),m.addScaledVector(l,Math.sin(f)*n*p).addScaledVector(c,Math.sin(f*2)*n*.42*p)}),e=>n*.68*(1-.45*e**2)*Math.min(1,.6+e*6),.95,o,r*2)}function w7(e,t,n,r,i,a,o){for(let s=0;s<r;s++){let r=n.clone().add(Y((t()-.5)*.018,(t()-.5)*.018,0)),c=a.clone().add(Y((t()-.5)*o,(t()-.5)*o,(t()-.5)*o*.6)).normalize(),l=i*(.75+t()*.3),u=[r.clone()];for(let e=0;e<7;e++)c.y-=.34,c.normalize(),r.addScaledVector(c,l/7),u.push(g7(r,.006+t()*.004).clone());e.card(u,.026,a7[s%3],.75+t()*.45,(t()-.5)*1.8)}}var T7=Array.from({length:34},(e,t)=>{let n=Math.asin(1-(t+.5)/34*.78),r=t*2.39996;return Y(Math.sin(r)*Math.cos(n),Math.sin(n),Math.cos(r)*Math.cos(n))}),E7=(e,t,n)=>({n:330,seg:7,fuzz:v7,lock:x7(Y(0,e,n+.004)),extra:(r,i)=>{let a=Y(0,e,n);S7(r,a,Y(0,t,-1).normalize(),.0125),w7(r,i,a,60,.27,Y(0,t,-1),.5)}}),e9={bald:{n:0,fuzz:()=>0},none:{n:0,fuzz:()=>.72},short02:{n:620,fuzz:v7,lock:(e,t)=>({len:w5(.024,.05,e.top)*(.8+t()*.5),dir:y7(e,.25,-.2,0),lay:.72,lift:.004+e.top*.011*t(),wide:.017,col:t()<.3?o7:a7})},short04:{n:520,fuzz:v7,lock:(e,t)=>({len:w5(.03,.075,e.top)*(.85+t()*.3),dir:Y(e.p.x*3,-.15-(1-e.top)*.5,-1),lay:.86,lift:.004+e.top*.007,wide:.02,col:a7})},crop:{n:620,fuzz:b7(.12,1.6,1.7),lock:(e,t)=>e.p.y<1.697+t()*.008?null:{len:.022+t()*.012,dir:Y((t()-.5)*.7,.1,1),lay:.42,lift:.004,wide:.014,col:t()<.35?o7:a7}},short01:{n:560,fuzz:b7(.55,1.58,1.68),lock:(e,t)=>({len:w5(.014,.05+.022*Math.max(0,Math.cos(e.az)),e.top)*(.8+t()*.4),dir:e.top>.4?Y((t()-.5)*.7,.5,-.5+(t()-.5)*.4):y7(e,0,-.3,-.4),lay:w5(.8,.45,e.top),lift:.004,wide:.016,col:t()<.4?o7:a7})},short03:{n:560,fuzz:v7,lock:(e,t)=>{let n=e.p.x<.032;return{len:e.top>.3?(n?.1:.05)*(.8+t()*.3):.03,dir:e.top>.3?Y(n?-1:1,n?.05:-.6,n?.38:-.2):y7(e,0,-.5,-.5),lay:.8,lift:.005+e.top*(n?.014:.004),fall:n?.12:.1,wide:.02,col:a7}}},bowl:{n:460,seg:7,fuzz:b7(.45,1.6,1.655),lock:(e,t)=>e.p.y<1.64?null:{len:.17,dir:y7(e),lay:.96,hug:.92,lift:.006+.012*e.top+t()*.005,fall:.1,wide:.021,col:a7,cutY:1.676-.03*C5(e.a,1.5,2.2)+t()*.003}},curtain:{n:430,seg:6,fuzz:v7,lock:(e,t)=>({len:w5(.045,e.a<1.4?.125:.08,e.top)*(.8+t()*.3),dir:e.a<1.7?Y(Math.sign(e.p.x||1),-.15,.5-e.a*.5):y7(e,0,-.4,0),lay:.72,hug:.62,lift:.006+e.top*.014,fall:.2,wide:.019,col:t()<.25?o7:a7})},perm:{n:520,fuzz:v7,lock:(e,t)=>({len:w5(.03,.062,e.top)*(.8+t()*.4),dir:y7(e,(t()-.5)*1.4,(t()-.5)*.6,(t()-.5)*1.4),lay:.7,lift:.004+t()*w5(.006,.022,e.top),curl:.006,wide:.024,col:s7})},undercut:{n:640,seg:6,fuzz:e=>w5(.5,1,C5(e.p.y,1.694,1.702)),lock:(e,t)=>e.p.y<1.7?null:{len:.12*(.8+t()*.3),dir:Y(e.p.x*2,.12,-1),lay:.72,lift:.006+.02*t()*Math.max(0,Math.cos(e.az)),fall:.05,wide:.019,col:a7}},raktai:{n:460,seg:6,fuzz:v7,lock:(e,t)=>e.a>2&&e.p.y<1.665?{len:.15*(.75+t()*.35),dir:Y(0,-1,-.2),lay:.85,lift:.006,fall:.25,wide:.02,col:t()<.3?o7:a7}:{len:w5(.024,.046,e.top)*(.8+t()*.4),dir:y7(e,0,.15,.1),lay:.6,lift:.004+e.top*.008,wide:.017,col:t()<.4?o7:a7}},spiky:{n:460,fuzz:v7,lock:(e,t)=>{let n=T7[0];for(let t of T7)t.dot(e.n)>n.dot(e.n)&&(n=t);let r=n.clone().multiplyScalar(r7(n)+.05).add(E5);return e.p.y<1.655?{len:.016,dir:y7(e),lay:.8,wide:.014,col:a7}:{len:e.p.distanceTo(r)*(.9+t()*.12),to:r,lay:.3,wide:.016,col:a7}}},mohawk:{n:900,fuzz:e=>Math.abs(e.p.x)<.02?1:.28,lock:(e,t)=>Math.abs(e.p.x)>.019?null:{len:(.062+.028*Math.cos(e.az))*(.85+t()*.25),dir:Y(-e.p.x*12,.7,-.25),lay:.35,wide:.024,col:t()<.3?o7:a7}},balding:{n:560,fuzz:e=>(e.top>0?.1:.95)*C5(-e.p.y,-1.712,-1.695)+(e.a<.9?0:.02),lock:(e,t)=>e.p.y>1.7||e.a<.95?null:{len:.022*(.7+t()*.8),dir:y7(e,0,-.3,-.5),lay:.62,lift:.004,wide:.017,col:t()<.5?o7:a7},extra:(e,t)=>{for(let n=0;n<8;n++){let r=.03+n*.0085+t()*.008,i=(t()-.3)*.02,a=-.03-t()*.03;e.card(Array.from({length:10},(e,t)=>{let n=w5(.066,a,t/9),o=Y(n,Math.sqrt(Math.max(0,.0085-n*n*1.25)),r-E5.z-Math.sin(t/9*3)*i);return o.multiplyScalar((r7(o)+.0025)/o.length()).add(E5)}),.0085,o7[n%2],1)}}},ponytail01:E7(1.712,.35,-.066),ponylow:E7(1.655,-.1,-.066),bun:{n:330,seg:7,fuzz:e=>e.p.y>1.66||e.a<1.2?1:.7,lock:e=>e.p.y<1.66&&e.a>1.2?null:x7(Y(0,1.752,-.04))(e),extra:(e,t)=>{let n=Y(0,1.761,-.056),r=Y(0,.75,-.7).normalize();S7(e,Y(0,1.752,-.043),r,.019);for(let i=0;i<110;i++){let a=Y(t()-.5,t()-.5,t()-.5).normalize(),o=Y(t()-.5,t()-.5,t()-.5).addScaledVector(r,1.4).cross(a).normalize(),s=.026+t()*.006;e.card(Array.from({length:6},(e,t)=>{let r=t/5*2.1;return n.clone().addScaledVector(a,Math.cos(r)*s).addScaledVector(o,Math.sin(r)*s)}),.014,a7[i%3],.6+t()*.55)}}},long01:{n:380,seg:8,fuzz:v7,lock:(e,t)=>({len:w5(.24,.36,e.top)*(.85+t()*.2),dir:e.p.z>-.015?Y(e.p.x*5,0,-1):y7(e,0,-.6,-.1),behind:!0,lay:.9,hug:.8,lift:.005+e.top*.011,fall:.32,wide:.026,col:t()<.2?o7:a7})},braid01:{n:330,seg:7,fuzz:v7,lock:e=>x7(Y(0,1.612,-.052))(e),extra:(e,t)=>{C7(e,new Su([[1.622,-.05],[1.585,-.066],[1.54,-.082],[1.48,-.112],[1.42,-.138],[1.34,-.152],[1.27,-.15]].map(([e,t])=>Y(0,e,t))),.0165,5,60),S7(e,Y(0,1.275,-.15),Y(0,1,0),.008),w7(e,t,Y(0,1.27,-.15),12,.05,Y(0,-1,0),.4)}},cornrow:{n:0,fuzz:()=>.42,extra:e=>{for(let t=0;t<9;t++){let n=(t-4)/4,r=[];for(let e=0;e<=12;e++){let t=e/12,i=n*w5(.92,1,Math.sin(t*3.14)),a=w5(.62,3.42-Math.abs(n)*.1,t),o=Math.sin(i*1.05),s=Math.sqrt(1-o*o),c=Y(o,Math.sin(a)*s,Math.cos(a)*s);r.push(c.multiplyScalar(r7(c)+.004).add(E5))}let i=r[12];for(let e=1;e<=3;e++)r.push(g7(Y(i.x*.95,i.y-e*.022,i.z-.004*e),.008));C7(e,new Su(r),.0062,9,p6?36:54,2,4)}}},dread:{n:0,fuzz:v7,extra:(e,t)=>{for(let n of t9(p6?62:84)){let r=n.p.clone(),i=n.n.clone().multiplyScalar(.45).add(y7(n,0,-.1,n.a<.8?-1.5:0)).normalize(),a=w5(.1,.17,n.top)*(.8+t()*.4),o=[r.clone()],s=t()*6;for(let e=0;e<8;e++)i.y-=.42,i.x+=Math.sin(s+e)*.1,n.a<1.2&&(i.x+=Math.sign(n.p.x||1)*.2,i.z-=.12),i.normalize(),r.addScaledVector(i,a/8),o.push(g7(r,.007+n.top*.012).clone());e.tube(o,e=>.0062*(.85+.2*Math.sin(e*19+s))*(1-.55*e**4),.7+t()*.5,5,2)}}},afro01:{n:620,seg:2,fuzz:v7,lock:(e,t)=>({len:.026+t()*.012,dir:Y(t()-.5,t()-.5,t()-.5),lay:.45,lift:t()*.014,curl:.004,wide:.026,col:s7})},afro:{n:760,seg:2,fuzz:v7,lock:()=>null,extra:(e,t)=>{for(let n of t9(p6?520:760))for(let r of[.55,1]){if(r<1&&t()<.45)continue;let i=.058*w5(.72,1,C5(n.up,0,.05))*r*(.9+t()*.16),a=n.p.clone().addScaledVector(n.n,i),o=Y(t()-.5,t()-.5,t()-.5).addScaledVector(n.n,.15).normalize();e.card([-1,0,1].map(e=>a.clone().addScaledVector(o,e*.021).addScaledVector(n.n,-Math.abs(e)*.006)),.044,s7[t()<.5?0:1],(r<1?.5:.86)+t()*.16,(t()-.5)*.9)}}}};function t9(e){let t=[],n=Math.round(e/.56);for(let e=0;e<n;e++){let r=1-(e+.5)/n*1.72,i=Math.sqrt(1-r*r),a=e*2.399963,o=Y(Math.sin(a)*i,r,Math.cos(a)*i),s=n9(o.clone().multiplyScalar(r7(o)).add(E5));s.up>.001&&t.push(s)}return t}var n9=e=>{let t=Math.atan2(e.x,e.z-E5.z);return{p:e,n:e.clone().sub(E5).normalize(),az:t,a:Math.abs(t),up:e.y-function(e){let t=Math.abs(e),n=Math.max(1,n7.findIndex(([e])=>e>=t)),[r,i]=n7[n-1],[a,o]=n7[n];return w5(i,o,C5(t,r,a))}(t),top:C5(e.y,1.672,1.722)}},r9=new Set,i9={value:null},a9=new H,o9=-1,s9={value:0};function c9(e){s9.value||e.info.render.frame===o9||(o9=e.info.render.frame,e.getDrawingBufferSize(a9),i9.value&&i9.value.image.width===a9.x&&i9.value.image.height===a9.y||(i9.value?.dispose(),i9.value=new tu(a9.x,a9.y)),e.copyFramebufferToTexture(i9.value))}var l9=new yf(1,1),u9=new U(-14.5,12,11),d9=(e=>`vec3(${e.toArray().map(e=>e.toFixed(4)).join(`, `)})`)(u9.clone().normalize()),f9={value:0},p9=ug;p9.tonemapping_pars_fragment=p9.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`
vec3 CustomToneMapping( vec3 color ) {
  color = ACESFilmicToneMapping( color );
  float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
  color = mix( vec3( l ), color, 1.1 );
  color *= mix( vec3( 0.93, 1.0, 1.07 ), vec3( 1.035, 1.005, 0.94 ), smoothstep( 0.02, 0.55, l ) );
  return saturate( color );
}`),p9.fog_pars_vertex=p9.fog_pars_vertex.replace(`varying float vFogDepth;`,`varying float vFogDepth;
	varying float vFogSun;`),p9.fog_pars_fragment=p9.fog_pars_fragment.replace(`varying float vFogDepth;`,`varying float vFogDepth;
	varying float vFogSun;`),p9.fog_vertex=p9.fog_vertex.replace(`vFogDepth = - mvPosition.z;`,`vFogDepth = - mvPosition.z;
	vFogSun = dot( normalize( mvPosition.xyz ), ( viewMatrix * vec4( ${d9}, 0.0 ) ).xyz );`),p9.fog_fragment=p9.fog_fragment.replace(`mix( gl_FragColor.rgb, fogColor, fogFactor )`,`mix( gl_FragColor.rgb, mix( fogColor, vec3( 1.02, 0.74, 0.46 ), 0.62 * pow( max( vFogSun, 0.0 ), 3.0 ) ), fogFactor )`);var m9=`
  float nHash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float nVal(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(nHash(i), nHash(i + vec2(1, 0)), f.x), mix(nHash(i + vec2(0, 1)), nHash(i + vec2(1, 1)), f.x), f.y); }`;function h9(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 q = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        q = instanceMatrix * q;
      #endif
      vAt = (modelMatrix * q).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;
${m9}`)}function g9(e,t=!1){return e.onBeforeCompile=e=>{h9(e),t&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 rm; varying vec3 vRm;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRm = rm;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRm;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRm.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRm.y;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * vRm.z;`)),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      float side = vAt.x + vAt.z, blot = nVal(vec2(side * 0.9, vAt.y * 1.3)) * 0.6 + nVal(vec2(side * 4.3 + 7.0, vAt.y * 2.1)) * 0.4;
      float lum = dot(diffuseColor.rgb, vec3(0.333));
      diffuseColor.rgb *= 0.8 + 0.4 * blot;
      float dust = smoothstep(0.62, 0.0, vAt.y + (blot - 0.5) * 0.55) * 0.55;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.125, 0.06), dust);
      float nook = mix(0.5, 1.0, smoothstep(-0.05, 0.42, vAt.y));`).replace(`#include <lights_physical_fragment>`,`roughnessFactor = clamp(roughnessFactor + dust * 0.4 + (0.32 - lum) * 0.25, 0.05, 1.0);
#include <lights_physical_fragment>`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= nook; reflectedLight.indirectSpecular *= nook; reflectedLight.directDiffuse *= 0.5 + 0.5 * nook;`)},e.customProgramCacheKey=()=>t?`weathered-paint`:`weathered`,e}function _9(e,t,n=.55){return e.onBeforeCompile=e=>{e.uniforms.breeze=f9,h9(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float breeze; varying float vShade;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 root = instanceMatrix[3].xyz;
        #else
          vec3 root = vec3(0.0);
        #endif
        float gust = sin(breeze * 1.1 + root.x * 0.35 + root.z * 0.22) * 0.6 + sin(breeze * 2.7 + position.x * 1.9 + root.z) * 0.4;
        transformed.xz += vec2(gust, gust * 0.45) * ${t.toFixed(3)} * position.y;
        vShade = 0.5 + 0.5 * normal.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vShade;`).replace(`#include <normal_fragment_begin>`,p9.normal_fragment_begin.replace(`normal *= faceDirection;`,``)).replace(`#include <color_fragment>`,`#include <color_fragment>
        float hue = nVal(vAt.xz * 0.13 + 3.0);
        diffuseColor.rgb *= mix(vec3(0.82, 0.95, 0.72), vec3(1.2, 1.08, 0.78), hue) * mix(0.5, 1.12, smoothstep(0.1, 0.95, vShade));`).replace(`#include <opaque_fragment>`,`
        float through = pow(max(dot(normalize(vAt - cameraPosition), ${d9}), 0.0), 2.5);
        outgoingLight += diffuseColor.rgb * vec3(1.25, 1.1, 0.45) * through * ${n.toFixed(2)};
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`leaves${t}${n}`,e}var v9=new H(.77,.52);function y9(e,t,n,r){let i={amount:{value:0},tint:{value:new W(0xffd42a)}},a=t===`skin`,o=t===`cloth`,s=t===`strands`,c=t===`scalp`,l=s?`varying vec3 vFlow; varying float vTone;`:c?`varying vec2 vEdge;`:``;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{wetness:i.amount,wetTint:i.tint,cut:{value:n??new H},ink:{value:r??null}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest; ${l} ${s?`attribute vec3 flow; attribute float tone;`:c?`attribute float edge; attribute float fuzz;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRest = position; ${c?`vEdge = vec2(edge, fuzz);`:``}`),s&&(e.vertexShader=e.vertexShader.replace(`#include <skinnormal_vertex>`,`#include <skinnormal_vertex>
      vTone = tone; vFlow = flow;
      #ifdef USE_SKINNING
        vFlow = (skinMatrix * vec4(flow, 0.0)).xyz;
      #endif
      vFlow = normalMatrix * vFlow;`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRest; ${l} uniform vec2 cut; uniform float wetness; uniform vec3 wetTint;
${r?`uniform sampler2D ink;`:``}
${m9}`).replace(`#include <map_fragment>`,`${n?`if (vRest.y + vRest.z * cut.y > cut.x) discard;`:``}
        ${s?`vec4 lock = texture2D(map, vMapUv); vec2 px = vMapUv * vec2(textureSize(map, 0));
        diffuseColor.a *= lock.a * (1.0 + 0.32 * max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))))); // ไกลแล้วเส้นไม่บางหาย
        diffuseColor.rgb *= (0.1 + 1.25 * lock.r * sqrt(lock.r) * 1.35) * vTone;`:c?`{ float turn = atan(vRest.x, vRest.z - 0.045); // เส้นตอสั้นๆ ไล่จางที่ไรผม
          float stub = nVal(vec2(turn * 95.0, vRest.y * 330.0)) * 0.6 + nVal(vec2(turn * 210.0, vRest.y * 700.0)) * 0.4;
          float in_ = smoothstep(-0.004, 0.009, vEdge.x + (stub - 0.5) * 0.012);
          diffuseColor.a = in_ * mix(vEdge.y * (0.45 + stub * 0.85), 1.0, smoothstep(0.75, 1.0, vEdge.y)) * 0.96; }`:`#include <map_fragment>`}
        float soaked = 0.0, brink = 0.0;
        if (wetness > 0.01) { // ลายยืดแนวตั้ง น้ำจึงดูย้อยลงมา เริ่มจากอกแล้วลามออก
          vec2 w = vec2(vRest.x + vRest.z * 0.7, vRest.y);
          float run = nVal(vec2(w.x * 26.0, w.y * 3.4)) * 0.5 + nVal(vec2(w.x * 9.0 + 4.0, w.y * 4.5)) * 0.5;
          float reach = wetness * 1.5 - 0.62 * abs(vRest.y - 1.12) - run * 0.62;
          soaked = smoothstep(-0.05, 0.1, reach); brink = soaked * (1.0 - smoothstep(0.06, 0.2, reach));
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        ${r?`vec2 inkAt = vMapUv / vec2(${v9.toArray().join(`, `)}); if (inkAt.x < 1.0 && inkAt.y < 1.0) diffuseColor.rgb *= texture2D(ink, inkAt).rgb; // หมึกอยู่ใต้ผิว จึงคูณกับสีผิว`:``}
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(1.0), wetTint, ${a?`0.3`:`0.5`}) * ${a?`0.88`:`0.5`}, soaked);
        diffuseColor.rgb = mix(diffuseColor.rgb, wetTint * 0.55, brink * ${a?`0.12`:`0.3`});`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, ${a?`0.16`:`0.26`}, soaked * 0.85);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        ${s?`normal = normalize(vNormal);`:``}
        ${a?`{ vec2 e = vec2(1.0 / 1400.0, 0.0); float h = dot(diffuseColor.rgb, vec3(0.333)); // รูขุมขนและริ้วจากภาพผิวเอง
          vec2 d = vec2(dot(texture2D(map, vMapUv + e.xy).rgb, vec3(0.333)), dot(texture2D(map, vMapUv + e.yx).rgb, vec3(0.333))) - dot(texture2D(map, vMapUv).rgb, vec3(0.333));
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec2 tx = dFdx(vMapUv), ty = dFdy(vMapUv);
          vec3 T = normalize(cross(py, normal) * tx.x + cross(normal, px) * ty.x + 1e-6), B = normalize(cross(py, normal) * tx.y + cross(normal, px) * ty.y + 1e-6);
          normal = normalize(normal - (T * d.x + B * d.y) * 5.0 * (1.0 - 0.6 * soaked));
          roughnessFactor = clamp(roughnessFactor + (h - 0.35) * 0.25, 0.1, 1.0); }`:``}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        vec3 up = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
        float open = mix(0.48, 1.0, smoothstep(-0.85, 0.45, dot(normal, up)));
        ${a?`open *= mix(0.62, 1.0, max(smoothstep(1.50, 1.545, vRest.y), smoothstep(1.47, 1.38, vRest.y)));`:``} // ใต้คางมืดกว่า
        reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= open;`).replace(`#include <opaque_fragment>`,`
        float graze = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
        ${a?`#if NUM_DIR_LIGHTS > 0
          float lit = dot(normal, directionalLights[0].direction);
          float bleed = smoothstep(-0.42, 0.06, lit) * (1.0 - smoothstep(0.02, 0.5, lit));
          outgoingLight += diffuseColor.rgb * vec3(1.0, 0.24, 0.1) * bleed * directionalLights[0].color * 0.045 * open;
        #endif
        outgoingLight += diffuseColor.rgb * vec3(1.0, 0.72, 0.55) * pow(graze, 3.0) * 0.34;`:``}
        ${o?`outgoingLight += (diffuseColor.rgb * 0.8 + 0.035) * pow(graze, 3.2) * 0.75 * (1.0 - soaked);`:``}
        ${t===`hair`?`outgoingLight += diffuseColor.rgb * pow(graze, 2.0) * 0.6;`:``}
        ${s?`#if NUM_DIR_LIGHTS > 0 // เงาเลื่อมตามแนวเส้นผมสองชั้น: ชั้นนอกสีแสง ชั้นในสีผม
          { vec3 sun = directionalLights[0].color, ray = normalize(directionalLights[0].direction + normalize(vViewPosition)), along = normalize(vFlow);
          float lit = clamp(dot(reflectedLight.directDiffuse, vec3(3.1416)) / (dot(diffuseColor.rgb * sun, vec3(1.0)) + 1e-4), 0.0, 1.0), odd = lock.g - 0.5;
          float a1 = dot(normalize(along + normal * (0.1 + odd * 0.3)), ray), a2 = dot(normalize(along + normal * (-0.16 + odd * 0.4)), ray);
          outgoingLight += sun * lit * (0.3 + lock.r) * (pow(max(0.0, 1.0 - a1 * a1), 60.0) * 0.022 + pow(max(0.0, 1.0 - a2 * a2), 14.0) * diffuseColor.rgb * 0.22) * mix(1.0, 1.8, soaked); }
        #endif
        outgoingLight += diffuseColor.rgb * pow(graze, 3.0) * 0.35;`:``}
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`living-${t}${n?`-cut`:``}${r?`-ink`:``}`,i}var b9=(e=0,t=0,n=0)=>new U(e,t,n),x9=(e,t)=>1-Math.exp(-e*t),S9=b9(0,1,0),{clamp:C9,lerp:w9,smoothstep:T9}=hn,E9=1.54,eS=3.38,tS=.88,nS=.2,rS=null,iS=.42,aS=new Map;function oS(e){let t=`${e}+`;if(o5.geo.has(t))return t;let n=o5.geo.get(e).clone(),r=n.attributes.position,i=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let t=r.getY(e),n=hn.clamp((t-.93)/.05,0,1);i.set([r.getX(e)/(1-.1*n),t,(r.getZ(e)+.02)/(1-.17*n)-.02],e*3)}return n.setAttribute(`position`,new io(i,3)).computeBoundingSphere(),o5.geo.set(t,n),t}var sS=.67;function cS(e=!1){let t=e?`briefs+`:`briefs`,n=aS.get(t);if(n)return n;let r=o5.geo.get(e?oS(`pants_jeans`):`pants_jeans`),i=r.clone(),a=r.attributes.position,o=r.attributes.normal,s=r.index,c=new Float32Array(a.count*3),l=new Float32Array(a.count*2),u=[];for(let t=0;t<a.count;t++){let n=a.getY(t),r=.006+(e?0:.014)*hn.smoothstep(n,.88,.96)+.016*(1-hn.smoothstep(n,.67,.74)),i=a.getX(t)-o.getX(t)*r,s=a.getZ(t)-o.getZ(t)*r;c.set([i,n,s],t*3),l.set([Math.abs(Math.atan2(i,s))/Math.PI,(n-sS)/.37],t*2)}for(let e=0;e<s.count;e+=3){let t=[s.getX(e),s.getX(e+1),s.getX(e+2)];t.every(e=>a.getY(e)>sS)&&u.push(...t)}return i.setAttribute(`position`,new io(c,3)).setAttribute(`uv`,new io(l,2)).setIndex(u),aS.set(t,i),i}var lS=new Map;function uS(e,t=!1){let n=`${e}${t}`,r=lS.get(n);if(r)return r;let i=document.createElement(`canvas`);i.width=512,i.height=256;let a=i.getContext(`2d`),o=e=>256*(1-(e-sS)/.37),s=hn.smoothstep;a.fillStyle=`#${e.toString(16).padStart(6,`0`)}`,a.fillRect(0,0,512,256);let c=e=>.79+.135*s(e,.1,.46)*(1-s(e,.56,.9)),l=()=>{for(let e=0;e<=64;e++)a.lineTo(512*e/64,o(c(e/64)))};a.beginPath(),a.moveTo(0,0),l(),a.lineTo(512,0),a.closePath(),a.fillStyle=`#eeece4`,a.fill(),a.save(),a.clip(),a.fillStyle=`#0000000d`;for(let e=0;e<512;e+=5)a.fillRect(e,0,2,256);a.restore(),a.beginPath(),l(),a.strokeStyle=`#c8323c`,a.lineWidth=9,a.stroke(),a.fillStyle=`#c8323c`,a.fillRect(0,o(1),512,7),a.fillRect(0,o(.975),512,7),t&&a.clearRect(0,0,512,o(1));let u=new ru(i);return u.colorSpace=pt,u.anisotropy=8,lS.set(n,u),u}var dS=new _m;function fS(e){let t=dS.load(nb(e),rb);return t.wrapS=t.wrapT=us,t.anisotropy=p6?2:8,t}function pS(e,t,n=0xffffff,r=1,i=0){let a=fS(`world/${e}.webp`);a.colorSpace=pt;let o=g9(new sp({map:a,normalMap:fS(`world/${e}_n.webp`),normalScale:new H(r,r),roughness:t,metalness:i,color:n}));return o.userData.base=e,o}var mS=(e,t)=>{let n=g9(e.clone());return n.color.set(t),n},hS=(e,t=.75,n=0,r=0)=>{let i=new sp({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r});return i.userData.base=`paint`,i};function gS(e,t=.02){let n=fS(`world/${e}.webp`);return n.colorSpace=pt,_9(new sp({map:n,alphaTest:.4,side:2,roughness:.82}),t)}function _S(e,t){let n=new sp({color:e,roughness:.95});return n.onBeforeCompile=e=>{h9(e),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 across = normalize(cross(dFdx(vAt), dFdy(vAt)));
      float turn = atan(across.z, across.x) * 4.0, wob = nVal(vec2(turn, vAt.y * 2.0)), ring = abs(fract(vAt.y * ${t.toFixed(1)} + wob * 0.7) - 0.5) * 2.0;
      diffuseColor.rgb *= (0.62 + 0.5 * smoothstep(0.0, 0.35, ring)) * (0.66 + 0.6 * nVal(vec2(turn * 3.0, vAt.y * 7.0)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.2, 0.09), 0.45 * smoothstep(0.55, 0.85, nVal(vAt.xy * 0.9 + vAt.z)));`)},n.customProgramCacheKey=()=>`trunk${t}`,n}var vS=pS(`concrete`,.92),yS=pS(`wood`,.85),bS=pS(`bamboo`,.7),xS=pS(`thatch`,.98),SS=pS(`zinc`,.6,0xffffff,1,.2),CS=hS(7172467,.42,.75),wS=hS(7030320,.85,.3),TS=hS(1906710,.9),ES=mS(yS,0xa98a68);function X(e,t,n=0,r=0,i=0){let a=new nc(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,a}function eC(e,t,n,r,i=!1){let a=new su(e,t,n),o=a.attributes.uv,s=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<24;e++){let[t,n]=s[e>>2],a=o.getX(e)*t/r,c=o.getY(e)*n/r;i?o.setXY(e,c,a):o.setXY(e,a,c)}return a}function tC(e,t,n,r,i,a=r){let o=document.createElement(`canvas`),s=512/e;o.width=512,o.height=Math.round(t*s);let c=o.getContext(`2d`),l=o.height;c.fillStyle=n,c.fillRect(0,0,512,l),c.strokeStyle=a,c.lineWidth=8,c.strokeRect(10,10,492,l-20),c.textAlign=`center`,c.textBaseline=`middle`;let u=i.map((e,t)=>t?.62:1),d=u.reduce((e,t)=>e+t,0),f=l*.06;i.forEach((e,t)=>{let n=l*.88*u[t]/d,i=n*.62;c.font=`600 ${i}px Mitr, sans-serif`;let o=c.measureText(e).width;o>460&&(i*=460/o,c.font=`600 ${i}px Mitr, sans-serif`),c.fillStyle=t?a:r,c.fillText(e,256,f+n*.56),f+=n}),c.globalAlpha=.14,c.fillStyle=`#5a3a20`;for(let e=0;e<60;e++)c.fillRect(e*193%512,e*71%l,2+e%5*3,6+e%7*9);let p=new ru(o);p.colorSpace=pt,p.anisotropy=8;let m=new sp({map:p,roughness:.75});return m.userData.flat=!0,X(new yf(e,t),m)}var nC=new Map;function rC(e){let t=new hi,n=new Map;e.updateMatrixWorld(!0);let r=[];e.traverse(e=>{if(e instanceof el)return void r.push(e);if(!(e instanceof nc))return;let t=e.geometry.clone().applyMatrix4(e.matrixWorld),i=e.material,a=function(e){let t=e.userData.base;if(!t||e.transparent)return null;let n=`${t}${e.side}`,r=nC.get(n);return r||((r=e.clone()).color.set(0xffffff),r.emissive.set(0),r.vertexColors=!0,r.userData={},g9(r,!0),nC.set(n,r)),r}(i)??i;if(a!==i&&!t.attributes.rm){let e=t.attributes.position.count,n=new Float32Array(e*3),r=new Float32Array(e*3);for(let t=0;t<e;t++)n.set([i.color.r,i.color.g,i.color.b],t*3),r.set([i.roughness,i.metalness,i.userData.base===`paint`?i.emissiveIntensity:0],t*3);t.setAttribute(`color`,new io(n,3)).setAttribute(`rm`,new io(r,3)),i.userData.base===`paint`&&t.deleteAttribute(`uv`)}n.set(a,[...n.get(a)??[],t])});for(let[e,r]of n){let n=X(r.length>1?_b(r):r[0],e);t.add(n),e.userData.flat&&(n.castShadow=!1)}for(let e of r)e.matrixWorld.decompose(e.position,e.quaternion,e.scale),t.add(e);return t}var iC=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,aC=[0xd8342c,0xf2b61c,2064324,3119690,0xe8e2d0,0xd9569a,0xe8782a,6963098].map(e=>hS(e,.55)),oC=[0xff4b4b,0xffd23c,4969215,7077754,0xff6be0].map(e=>hS(e,.4,0,.9)),sC=8,cC=[`น้ำปลา`,`ปลากระป๋อง`,`กาแฟ`,`บะหมี่`,`ผงซักฟอก`,`นมข้น`,`ข้าวเกรียบ`,`ถั่วทอด`,`ซีอิ๊ว`,`น้ำตาล`,`ยาหม่อง`,`ขนมปัง`,`สบู่`,`ชาเย็น`,`ปลาเส้น`,`น้ำแดง`],lC=(()=>{let e=document.createElement(`canvas`),t=iC(5),n=[`#d8342c`,`#f2b61c`,`#1f7fc4`,`#2f9a4a`,`#f3ead6`,`#d9569a`,`#e8782a`,`#6a3f9a`,`#12897f`,`#8a2a20`];e.width=e.height=1024;let r=e.getContext(`2d`);r.textAlign=`center`,r.textBaseline=`middle`;for(let e=0;e<64;e++){let i=e%sC*128,a=Math.floor(e/sC)*128,o=n[t()*n.length|0],s=n[t()*n.length|0];if(s===o&&(s=o===`#f3ead6`?`#d8342c`:`#f3ead6`),r.save(),r.beginPath(),r.rect(i,a,128,128),r.clip(),r.translate(i,a),r.fillStyle=o,r.fillRect(0,0,128,128),r.fillStyle=s,e%4==0)r.fillRect(0,34,128,60);else if(e%4==1)r.beginPath(),r.ellipse(64,62,56,36,0,0,7),r.fill();else if(e%4==2)r.beginPath(),r.moveTo(0,80),r.lineTo(128,34),r.lineTo(128,128),r.lineTo(0,128),r.fill();else for(let e=0;e<12;e++)r.save(),r.translate(64,60),r.rotate(e*Math.PI/6),r.fillRect(-7,0,14,90),r.restore();r.font=`700 31px Mitr, sans-serif`;let c=cC[t()*cC.length|0],l=r.measureText(c).width,u=Math.min(1,108/l);r.translate(64,64),r.scale(u,u),r.lineWidth=9,r.lineJoin=`round`,r.strokeStyle=`#fffdf2`,r.strokeText(c,0,0),r.fillStyle=`#23191a`,r.fillText(c,0,0),r.restore(),r.fillStyle=`rgba(0,0,0,.28)`,r.fillRect(i,a+128-7,128,7),r.fillStyle=`rgba(255,255,255,.35)`,r.fillRect(i,a,128,5)}let i=new ru(e);return i.colorSpace=pt,i.anisotropy=4,new sp({map:i,roughness:.34,side:2})})();lC.userData.flat=!0;function uC(e,t,n,r){let i;if(e===`box`)i=new su(t,n,.1).translate(0,n/2,0);else if(e===`can`)i=new _f([[0,n],[.4,n],[.46,n*.96],[.46,n*.04],[.42,0]].map(([e,n])=>new H(e*t,n)),10);else if(e===`bottle`)i=new _f([[0,n*1.25],[.17,n*1.25],[.17,n*1.02],[.4,n*.74],[.4,0]].map(([e,n])=>new H(e*t,n)),10);else{i=new yf(t,n,4,4).translate(0,n/2,0);let e=i.attributes.position;for(let r=0;r<e.count;r++){let i=e.getX(r)/t*2,a=e.getY(r)/n*2-1;e.setZ(r,.035*(1-i*i)*(1-a*a)+.006*Math.sin(r*2.3))}i.computeVertexNormals()}let a=i.attributes.uv,o=r%sC,s=Math.floor(r/sC)%sC;if(e===`can`||e===`bottle`){let t=i.attributes.position,r=e===`bottle`?n*1.25:n;for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*2%1.0001,t.getY(e)/r)}for(let e=0;e<a.count;e++)a.setXY(e,(o+.02+a.getX(e)*.96)/sC,1-(s+1-(.02+a.getY(e)*.96))/sC);return i}var dC=new sp({map:fS(`man/khaoma.webp`),roughness:.9,side:2});dC.map.colorSpace=pt;var fC=mS(SS,0xc9a088),pC=hS(1513498,.55),mC=hS(9278102,.35,.6),hC=pS(`jar`,.32);function gC(e,t,n,r,i=.3,a=1.6){let o=new hi,s=t/2+i,c=Math.hypot(s,n),l=Math.atan2(n,s);for(let t of[-1,1]){let u=X(eC(e+i*2,.05,c+.06,a),r,0,n/2,t*s/2);u.rotation.x=t*l,o.add(u)}return o.add(X(new uu(.06,.06,e+i*2,8).rotateZ(Math.PI/2),r,0,n+.02,0)),o}function _C(e,t,n,r,i){let a=new hi,o=hS(i,.5),s=e/4;a.add(X(new su(e-.06,t,n-.12),hS(1776672,.7),0,t/2,0));let c=(e,t,n,r,i)=>{a.add(X(new Cf(r,.022,6,20),mC,e,t,n));let o=X(new uu(r,r*.35,.1,28,1,!0).rotateX(i*Math.PI/2),pC,e,t,n-i*.045);a.add(o,X(new lu(r,28).rotateY(i>0?0:Math.PI),pC,e,t,n-i*.03),X(new Sf(r*.32,14,10),mC,e,t,n-i*.03))};for(let r of[-1,1])for(let i=0;i<4;i++){let l=-e/2+s*(i+.5),u=r*(n/2-.03);for(let[e,t]of[[.52,.98],[1.42,.78]])a.add(X(new su(s-.05,t,.08),o,l,e,u-r*.03));c(l,.52,u+r*.02,.4,r),c(l,1.42,u+r*.02,.31,r),a.add(X(new su(s-.06,.4,.06),aC[(i*2+1)%8],l,2.06,u-r*.02));for(let e of[-1,1])a.add(X(new su(s*.36,.2,.05),pC,l+e*s*.22,2.06,u+r*.012));for(let e=0;e<5;e++)a.add(X(new Sf(.032,7,5),oC[(i+e)%5],l+(e-2)*s*.2,t-.05,u+r*.02))}for(let e of[-1,1]){let n=tC(2.6,.62,`#2a1450`,`#ffe14a`,r,`#ff7ad0`);n.position.set(0,t+.33,e*.06),e<0&&(n.rotation.y=Math.PI),a.add(n)}a.add(X(new su(2.66,.68,.08),TS,0,t+.33,0));for(let t of[-1,1])for(let r=0;r<7;r++)a.add(X(new su(.03,.2,n-.24),oC[(r+(t>0?2:0))%5],t*(e/2-.02),.35+r*.3,0));return a}function vC(e,t){let n=new hi;n.add(X(new _f([[.56,0],[.62,.04],[.82,.25],[.97,.5],[1,.62],[.95,.76],[.78,.88],[.7,.92],[.72,.95],[.77,.97],[.76,1],[.68,.99],[.66,.9]].map(([n,r])=>new H(n*e,r*t)),40),hC)),n.add(X(new lu(e*.67,32).rotateX(-Math.PI/2),hS(2898484,.06),0,t*.93,0));let r=X(new uu(e*.76,e*.76,.03,32),fC,e*.34,t+.05,0);r.rotation.z=-.1,n.add(r);let i=new hi;return i.add(X(new uu(.1,.07,.09,18),hS(0xc7ccd0,.25,.85))),i.position.set(-e*.36,t*.95,.05),n.add(i),n}function yC(e,t){let n=new hi,r=mS(yS,t);for(let e of[-1,-.33,.33,1])for(let t of[-1,0,1])n.add(X(new uu(.11,.13,2.1,9),ES,e*3.25,1.05,t*2.25));n.add(X(eC(7.3,.16,6.9,1.6),ES,0,2.1,.8),X(eC(7,2.3,5,1.6),r,0,3.25,0));let i=gC(7,5,2.2,e,.7,2);i.position.y=4.4-.35,n.add(i);for(let e of[-1,1]){let t=X(new xf(new ld([new H(-2.5,0),new H(2.5,0),new H(0,1.75)])),r,e*3.49,4.4-.05,0);t.rotation.y=e*Math.PI/2,n.add(t)}for(let e of[-2.2,2.2]){n.add(X(new su(1.1,1.1,.04),TS,e,3.45,2.51));for(let t of[-1,1]){let r=X(eC(.55,1.1,.04,1.2,!0),aC[2],e+t*.8,3.45,2.62);r.rotation.y=-t*.5,n.add(r)}}n.add(X(new su(1,1.95,.04),TS,0,3.1500000000000004,2.51));for(let e of[-3.5,3.5])for(let t=0;t<2;t++)n.add(X(new uu(.05,.05,1,7),ES,e,2.6500000000000004,2.7+t*1.4));n.add(X(eC(4.34,.07,.07,1),ES,-1.33,3.12,4.15));for(let e=0;e<9;e++)n.add(X(new uu(.03,.03,.9,6),ES,-3.4+e*.52,2.6500000000000004,4.15));for(let e=0;e<7;e++)n.add(X(eC(1.1,.06,.24,1),ES,2.2,1.9500000000000002-e*.29,4.35+e*.22));let a=vC(.6,1);return a.position.set(-2.6,0,4.9),n.add(a),n.add(X(new yf(1.1,.8),dC,-2,2.72,4.21)),n}function bC(){let e=new hi;return e.add(X(new uu(.035,.04,2,7),bS,0,1,0),X(new uu(.03,.03,1.5,7).rotateZ(Math.PI/2),bS,0,1.45,0)),e.add(X(new uu(.2,.3,.75,14,1,!0),dC,0,1.2,0),X(new uu(.1,.13,1.1,10,1,!0).rotateZ(Math.PI/2),dC,0,1.45,0)),e.add(X(new Sf(.15,14,12),hS(0xb79f72,.96),0,1.78,0),X(new du(.34,.24,20),xS,0,1.98,0)),e}function xC(){let e=new hi,t=hS(0x9aa0a2,.5,.4);t.side=2,e.add(X(new uu(.08,.12,6.4,9),ES,0,3.2,0));for(let n of[-1,1]){let r=X(new uu(.42,.06,.7,20,1,!0).rotateX(Math.PI/2),t,0,6.1+n*.1,n*.4);n<0&&(r.rotation.y=Math.PI),e.add(r)}return e}var SC=(e,t)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++)n.setXYZ(e,...t(n.getX(e),n.getY(e),n.getZ(e)));return e.computeVertexNormals(),e},CC=(e,t)=>{let n=e.attributes.position,r=e.attributes.normal,i=new U;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).sub(t).normalize(),r.setXYZ(e,i.x*.7,Math.max(.35,i.y+.5),i.z*.7);return e},wC=class e extends nc{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new W(8355711):new W(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new rs,d=new U,f=new U,p=new U,m=new fr,h=new U(0,0,-1),g=new sr,v=new U,y=new U,b=new sr,x=new fr,S=new lr(a,o,{samples:l,type:_}),C=new ap({name:c.name===void 0?`unspecified`:c.name,uniforms:np.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};wC.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var TC=21,EC=p6?9:14,ew=p6?7:10,tw=72*(EC+2),nw=7,rw=1100;function iw(e,t,n){let r=v2[e].color;return r===`rainbow`?n.setHSL((t*.045%1+1)%1,.9,.6):n.set(r)}function aw(){return new ap({transparent:!0,toneMapped:!1,uniforms:{shot:i9,mirrored:s9},vertexShader:`varying vec3 vN, vV, vW, vC; attribute vec3 tone;
      void main(){
        vec4 p = vec4(position, 1.0); vec3 n = normal; vC = tone;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p; mat3 k = mat3(instanceMatrix); n = k * (n / vec3(dot(k[0], k[0]), dot(k[1], k[1]), dot(k[2], k[2])));
        #endif
        vec4 w = modelMatrix * p; vW = w.xyz - cameraPosition; vN = n; vec4 e = viewMatrix * w; vV = -e.xyz; gl_Position = projectionMatrix * e;
      }`,fragmentShader:`uniform sampler2D shot; uniform float mirrored; varying vec3 vN, vV, vW, vC;
      void main(){
        vec3 n = normalize(vN), see = normalize(vW); if (dot(n, see) > 0.0) n = -n;
        vec3 e = normalize((viewMatrix * vec4(n, 0.0)).xyz), dye = pow(vC, vec3(1.0 / 2.2));
        float face = clamp(-dot(n, see), 0.0, 1.0), far = length(vW), back = pow(max(dot(see, ${d9}), 0.0), 3.0);
        vec3 behind = mirrored > 0.5 ? dye * 0.7 : texture2D(shot, clamp(gl_FragCoord.xy / vec2(textureSize(shot, 0)) - e.xy * (0.012 + 0.05 / max(0.6, far)), 0.001, 0.999)).rgb;
        float deep = mix(0.42, 0.72, face) + 0.1 * smoothstep(3.0, 14.0, far); // ไกลแล้วเส้นเล็ก ย้อมเข้มขึ้นให้ยังเห็น
        vec3 c = mix(behind, behind * dye * 0.62 + dye * (0.62 + 0.4 * back + 0.14 * n.y) + 0.05, min(deep, 0.96));
        vec3 r = reflect(see, n);
        vec3 sky = mix(dye * 0.62, vec3(0.94, 0.97, 1.0), smoothstep(-0.2, 0.4, r.y));
        c = mix(c, sky, 0.05 + 0.7 * pow(1.0 - face, 3.2));
        c *= mix(0.86, 1.0, smoothstep(0.0, 0.3, face)); // ขอบเข้มแบบแก้ว
        float s = max(dot(r, ${d9}), 0.0);
        c += vec3(1.0, 0.95, 0.82) * (pow(s, 90.0) * 1.6 + pow(s, 9.0) * 0.26);
        gl_FragColor = vec4(c, 1.0);
      }`})}var ow=(e,t)=>{e.renderOrder=t,e.onBeforeRender=c9},sw=e=>e.lerp(cw,.03),cw=new W(0xfff6dc),lw=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};function uw(e,t){let n=Math.min(1,e/15),r=.55*Math.sin(t*11.3)+.45*Math.sin(t*6.1+1.7),i=(.0128-.003*n)*(1+(.12+1.5*n*n)*r);return Math.max(0,i)*hn.smoothstep(TC-e,0,7)*(.72+.28*hn.smoothstep(e,0,.6))}var dw=function(){let e=iC(77),t=()=>{let e=document.createElement(`canvas`);return e.width=e.height=512,e.getContext(`2d`)},n=t(),r=t();n.fillStyle=`#6d4f22`,n.fillRect(0,0,512,512),r.fillStyle=`#000`,r.fillRect(0,0,512,512);for(let t=0;t<3400;t++){let i=t/3400,a=e()*512,o=e()*512,s=40+e()*130,c=(e()+e()+e()-1.5)*(e()<.12?1.6:.42),l=Math.cos(c)*s,u=Math.sin(c)*s,d=(e()-.5)*14,f=1.6+e()*2.6,p=`hsl(${39+e()*9}, ${34+e()*20}%, ${30+i*26+e()*18}%)`,m=Math.round(40+i*170+e()*40);for(let e of[0,-512])for(let t of[-512,0,512])if(!(a+e+l<0||Math.max(o,o+u)+t+16<0||Math.min(o,o+u)+t-16>512))for(let[i,s,c]of[[n,`#3d2a10`,f+1.4],[n,p,f],[r,`rgb(${m},${m},${m})`,f]])i.beginPath(),i.moveTo(a+e,o+t),i.quadraticCurveTo(a+e+l/2,o+t+u/2+d,a+e+l,o+t+u),i.strokeStyle=s,i.lineWidth=c,i.stroke()}let i=r.getImageData(0,0,512,512).data,a=r.createImageData(512,512),o=(e,t)=>i[((t+512)%512*512+(e+512)%512)*4]/255;for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=(o(t-1,e)-o(t+1,e))*.9,r=(o(t,e+1)-o(t,e-1))*.9,i=Math.hypot(n,r,1);a.data.set([n/i*127+128,r/i*127+128,1/i*127+128,255],(e*512+t)*4)}r.putImageData(a,0,0);let[s,c]=[n,r].map(e=>{let t=new ru(e.canvas);return t.wrapS=t.wrapT=us,t.anisotropy=8,t});s.colorSpace=pt;let l=g9(new sp({map:s,normalMap:c,roughness:.9}));return l.userData.base=`straw`,l}(),fw=hS(2910886,.55);function pw(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3),i=new Float32Array(n*3);for(let e=0;e<n;e++)r.set(t(e),e*3),i.set([.92,0,0],e*3);return e.setAttribute(`color`,new io(r,3)).setAttribute(`rm`,new io(i,3))}function mw(e,t,n,r,i){let a=new su(e,t,n,12,4,5),o=a.attributes.position,s=a.attributes.uv,c=[],l=.92+i*37%17/90;for(let a=0;a<o.count;a++){let u=o.getX(a),d=o.getY(a),f=o.getZ(a),p=Math.floor(a<60?0:a<216?1:2);s.setXY(a,(p?u:f*.8)/.62+i*.37,(p===1?f:d)/.62+i*.21);let m=r.reduce((e,t)=>Math.max(e,Math.exp(-(((u-t)/.035)**2))),0),h=[e/2-Math.abs(u),t/2-Math.abs(d),n/2-Math.abs(f)].sort((e,t)=>e-t),g=.032*Math.max(0,1-h[1]/.07)+.014*Math.max(0,1-h[2]/.1),_=.011*Math.sin(u*13+i*2.1+f*7)*Math.sin(d*17+i+f*5)-.02*m-g;o.setXYZ(a,u+Math.sign(u)*_*+(Math.abs(u)>e/2-1e-4),d+Math.sign(d)*_*+(Math.abs(d)>t/2-1e-4),f+Math.sign(f)*_*+(Math.abs(f)>n/2-1e-4)),c.push(l*(1-.3*m)*(1-.42*Math.max(0,1-h[1]/.06)))}return a.computeVertexNormals(),pw(a,e=>[c[e],c[e]*.98,c[e]*.93])}function hw(e,t){let n=e/2,r=t/2,i=new mf(new ld([[r,n-.05],[r-.05,n-.012],[.05-r,n-.012],[-r,n-.05],[-r,.05-n],[.05-r,.012-n],[r-.05,.012-n],[r,.05-n]].map(([e,t])=>new H(e,t))),{depth:.014,bevelEnabled:!1}).translate(0,0,-.007).rotateY(Math.PI/2);return i.setIndex([...i.attributes.position.array.keys()].slice(0,i.attributes.position.count))}var gw=new U(0,0,-80),_w=hS(0xd5d3c8,.28),vw=hS(2450344,.45),yw=new sp({color:0xbfe4f5,roughness:.06,transparent:!0,opacity:.42,depthWrite:!1}),bw=new sp({color:7980006,roughness:.05,transparent:!0,opacity:.66}),xw=hS(3114692,.6);function Sw(e){let t=new hi,n=e?.15:.065,r=e?.4:.27,i=(e,t)=>new _f([[0,0],[.86,0],[1,.05],[1,.3],[.93,.34],[1,.38],[1,.7],[.72,.86],[.32,.95],[.32,1.02]].filter(([,e])=>e<=t).map(([t,i])=>new H(t*n*e,i*r)),24);return t.add(X(i(.93,.8),bw),X(i(1,2),yw)),t.add(X(new uu(n*1.015,n*1.015,r*.24,24,1,!0),xw,0,r*.54,0)),t.add(X(new uu(n*.37,n*.37,r*.09,18),vw,0,r*1.05,0)),e&&t.add(X(new Cf(.06,.014,8,18),vw,.1,r*.93,0)),t}function Cw(e,t,n){let r=new hi;return r.position.set(e,0,t),r.rotation.y=n,r.add(X(new cu(.2,.42,8,20).scale(1,1,.7),_w,0,.86,.03)),r.add(X(new cu(.135,.3,8,18).scale(1,1,.35),hS(9076574,.4),0,.92,.135)),r.add(X(new uu(.018,.018,.4,10),CS,0,1.45,.05)),r}function ww(){return new nc(new Sf(200,48,24),new ap({side:1,depthWrite:!1,fog:!1,uniforms:{sun:{value:u9.clone().normalize()}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 d; uniform vec3 sun;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 6; i++) { s += a*n(p); p = p*2.03 + 7.1; a *= .5; } return s; }
      void main(){
        vec3 v = normalize(d); float y = max(v.y, 0.);
        vec3 c = mix(vec3(.80,.72,.60), vec3(.13,.31,.62), pow(y, .46)); c = mix(c, vec3(1.15,.80,.46), .55 * pow(max(dot(normalize(vec3(v.x, 0., v.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 4.) * pow(1. - y, 5.));
        vec2 p = v.xz / (y + .12) * 1.15;
        float k = fbm(p + 3.), cl = smoothstep(.46, .74, k) * smoothstep(.0, .22, y);
        vec3 lit = mix(vec3(.50,.53,.58), vec3(1.18,1.1,.98), smoothstep(-.12, .16, fbm(p + 3. + sun.xz * .16) * -1. + k));
        c = mix(c, lit, cl * .9);
        float s = max(dot(v, sun), 0.);
        c += vec3(1., .78, .5) * (pow(s, 8.) * .16 + pow(s, 900.) * 9.);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}))}var Tw=(e=0,t=0,n=0)=>new U(e,t,n),Ew=Tw(0,1,0),eT=(e,t)=>1-Math.exp(-e*t),tT=(e,t)=>{let n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new gn().setFromRotationMatrix(new fr().makeBasis(n,Tw().crossVectors(e,n),e))};function nT(e,t={}){let n=t.habit??[`hem`,`hip`,`both`,`hem`,`hip`][Math.random()*5|0],r=Ex[e.shirt]?.bare&&n===`hem`?`hip`:n,i=!!t.firstPerson,a=new hi,o=new hi;a.add(o);let c=o5.bones.clone(!0),u=new Map;c.traverse(e=>{e instanceof mc&&u.set(e.name,e)});let d=e=>u.get(e);o.add(c);let f=new vc(o5.order.map(d),o5.inverses),p=new W(0xffffff),m=new W(C2(`dye`,e.dye).color).multiplyScalar(1.55),h=[],g=(e,t,n,r,a)=>{let s=r??o5.geo.get(e.geo);if(!s)throw Error(`ไม่มีโมเดล ${e.geo}`);let{m:c,wet:l}=function(e,t,n,r,i){let a=new sp({map:o5.tex.get(e.map)??null,color:t,roughness:n===`skin`?.52:e.rough??.88,side:2});return e.normal&&(a.normalMap=o5.tex.get(e.normal),a.normalScale.set(1.15,1.15)),e.hair&&(a.alphaTest=.32,a.alphaToCoverage=!0,a.roughness=.5),e.cut&&(a.alphaTest=.5),e.clear&&(a.transparent=!0,a.alphaTest=.02),{m:a,wet:y9(a,e.hair?`hair`:n,r&&new H(r.cut,r.slope),i)}}(e,t===`skin`?S:e.hair?m:e.tint===void 0?p:new W(e.tint),t,n,a),u=new pc(s,c);return u.frustumCulled=!1,u.castShadow=!i&&!e.clear,u.receiveShadow=!i,u.bind(f,new fr),o.add(u),e.clear||h.push(l),u},_=(e,t,n)=>{let r=new sp({color:m,roughness:.82});r.color.multiplyScalar(Math.min(1,.62/Math.max(m.r,m.g,m.b))),t===`strands`?Object.assign(r,{map:function(){if(l7)return l7;let e=p6?512:1024,t=e/2,n=document.createElement(`canvas`),r=e/i7,i=e/1024,a=u7(77);n.width=e,n.height=t;let o=n.getContext(`2d`,{willReadFrequently:!0});for(let e=0;e<i7;e++){o.save(),o.beginPath(),o.rect(e*r+1,0,r-2,t),o.clip(),o.translate((e+.5)*r,0);let n=s7.includes(e),s=o7.includes(e),c=e===c7,l=c?170:n?50:s?30:105;for(let e=0;e<l;e++){let u=e/l,d=(a()-.5)*r*(c?1:.86),f=c?d:d*(s?.8:.45+a()*.5)+(a()-.5)*r*.16,p=c?t:t*(s?.5+a()*.49:.42+Math.sqrt(a())*.57),m=n?r*(.09+a()*.12):r*.02,h=n?3.2+a()*1.6:1+a(),g=a()*6.28;o.strokeStyle=`rgb(${Math.round(40+90*u+a()*125)},${Math.round(a()*255)},0)`,o.lineCap=`round`;let _=0,v=0;for(let e=0;e<=26;e++){let t=e/26,r=w5(d,f,t*t)+Math.sin(g+t*h*6.28)*m*(n?1:t),a=t*p-2;e&&(o.lineWidth=i*(c?2.4:(s?1.9:2.3)*(1-.6*t**3)),o.beginPath(),o.moveTo(_,v),o.lineTo(r,a),o.stroke()),_=r,v=a}}o.restore()}let c=o.getImageData(0,0,e,t);for(let e=0;e<c.data.length;e+=4)c.data[e+3]<60&&(c.data[e]=118,c.data[e+1]=128);return l7=new hc(new Uint8Array(c.data.buffer),e,t),Object.assign(l7,{magFilter:s,minFilter:l,generateMipmaps:!0,anisotropy:p6?2:8,flipY:!1,needsUpdate:!0}),l7}(),alphaTest:.4,alphaToCoverage:!0,side:2}):(r.color.multiplyScalar(.5),Object.assign(r,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));let i=new pc(e,r);h.push(y9(r,t,n&&new H(n.cut,n.slope))),i.frustumCulled=!1,i.castShadow=t===`strands`,i.receiveShadow=!0,i.bind(f,new fr),o.add(i)},v=null,y=[],b=Ex[e.shirt]??Ex.tee,x=`skin_${e.skin}`,S=e.skin===`tan`?new W(.8,.66,.54):p,C=[],w=b.bare?-.024:Math.min(.04,(b.pieces.length-1)*.02),T=(e,t)=>C.push(g(e,`cloth`,void 0,function(e,t){if(e.morphAttributes.position)return e;let n=e.attributes.position,r=new Float32Array(n.count*3),i=hn.smoothstep;for(let e=0;e<n.count;e++){let a=Math.abs(n.getX(e)),o=n.getY(e),s=n.getZ(e),c=.123-.012*i(o,.93,1.02)+t-.35*Math.max(0,a-.06);r[e*3+2]=-Math.max(0,s-c)*(1-i(a,.11,.19))*(1-i(o,1.06,1.27))*i(s,.02,.07)}return e.morphAttributes.position=[new io(r,3)],e.morphTargetsRelative=!0,e}(o5.geo.get(e.geo),t)));if(b.pieces.forEach((e,t)=>{(!i||e.geo!==`vest`&&e.geo!==`bag`)&&T(e,t*.014)}),g({geo:`skin_${b.skin}`,map:x},`skin`,void 0,void 0,b.ink?o5.tex.get(b.ink):void 0),!i){let t=n5[e.hat],n=!t?.closed,r=(t,n,r)=>g(t,n,r,S5(t.geo,e.skin));if(r({geo:`skin_head`,map:x},`skin`),!b.full){let t=e5[e.pants]??e5.jeans,n=b.bare?{...t,geo:oS(t.geo)}:t;v=g(n,`cloth`);let r=g({geo:`briefs`,map:``},`cloth`,void 0,cS(b.bare));Object.assign(r.material,{map:uS(C2(`skin`,e.skin).color,b.bare),alphaTest:b.bare?.5:0}),y=[r,g(n,`cloth`,void 0,function(e){let t=aS.get(e);if(t)return t;let n=o5.geo.get(e),r=n.clone(),i=n.attributes.position,a=n.attributes.normal,o=n.attributes.skinIndex,s=n.attributes.skinWeight,c=i.count,l=new Float32Array(c*3),u=new Uint16Array(c*4),d=new Float32Array(c*4),f=c>1600?3:1,p=0;for(let e=0;e<c;e++)p=Math.max(p,i.getY(e));let m=.35000000000000003/(p-iS);for(let e=0;e<c;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e);if(n>iS){let o=(n-iS)/(p-iS),s=hn.smoothstep(r,-.02,.1);if(n=iS+(n-iS)*m-.05*s*o*o,i.getY(e)>.83){let a=Math.atan2(r,t),o=Math.hypot(t,r),s=o;for(let e=0;e<c;e+=f){let t=i.getY(e);if(Math.abs(t-n)>.035)continue;let r=i.getX(e),o=i.getZ(e),c=Math.atan2(o,r)-a;Math.cos(c)>.955&&(s=Math.max(s,Math.hypot(r,o)*Math.cos(c)+.012))}let l=o+(s-o)*hn.smoothstep(i.getY(e),.83,.8899999999999999);t*=l/o,r*=l/o}let l=Math.sin(n*105+Math.sin(Math.atan2(r,t)*3)*1.3)*.007*o;t+=a.getX(e)*l,r+=a.getZ(e)*l}l.set([t,n,r],e*3)}let h=new Float32Array(o5.order.length);for(let e=0;e<c;e++){if(i.getY(e)<=iS){for(let t=0;t<4;t++)u[e*4+t]=o.getComponent(e,t),d[e*4+t]=s.getComponent(e,t);continue}h.fill(0);for(let t=0;t<c;t+=f){let n=(i.getX(t)-l[e*3])**2+(i.getY(t)-l[e*3+1])**2+(i.getZ(t)-l[e*3+2])**2;if(n>.03)continue;let r=Math.exp(-n/.0028)+1e-6;for(let e=0;e<4;e++)h[o.getComponent(t,e)]+=s.getComponent(t,e)*r}let t=[...h.keys()].sort((e,t)=>h[t]-h[e]).slice(0,4),n=t.reduce((e,t)=>e+h[t],0)||1;t.forEach((t,r)=>{u[e*4+r]=t,d[e*4+r]=h[t]/n})}return r.morphAttributes.position=[new io(Float32Array.from(l,(e,t)=>i.array[t]-e),3)],r.morphTargetsRelative=!0,r.setAttribute(`position`,new io(l,3)),r.setAttribute(`skinIndex`,new io(u,4)).setAttribute(`skinWeight`,new io(d,4)),aS.set(e,r),r}(n.geo))],n.legs&&g({geo:`skin_legs`,map:x},`skin`),n.sash&&!b.long&&T({geo:b.bare?oS(`sash`):`sash`,map:n.sash},.02)}let i=t5[e.shoes]??t5.flip;if(i.geo&&g(i,`other`),i.feet&&g({geo:`skin_feet`,map:x},`skin`),n){r({geo:`eyes`,map:`eyes`,rough:.12,clear:!0},`other`),r({geo:`brows`,map:`brows`,hair:!0},`other`),r({geo:`lashes`,map:`lashes`,clear:!0},`other`);let{locks:n,scalp:i}=function(e,t,n,r){let i=r&&!r.band&&e===`ponytail01`?`ponylow`:e9[e]?e:`short02`,a=e9[i],o=`hair_${i}`,s=`scalp_${i}`;if(r7||(r7=function(e){let t=e.attributes.position,n=e.index,r=new Float32Array(4608),i=[Y(),Y(),Y()],a=Y(),o=e=>{e.sub(E5);let t=e.length(),n=Math.round((Math.atan2(e.x,e.z)/Math.PI+1)/2*e7)%e7,i=Math.min(47,Math.floor((Math.asin(e.y/t)/Math.PI+.5)*t7));r[i*e7+n]=Math.max(r[i*e7+n],t)};for(let e=0;e<n.count;e+=3)if(i.forEach((r,i)=>r.fromBufferAttribute(t,n.getX(e+i))),!i.some(e=>Math.abs(e.x)>.077&&e.y>1.59&&e.y<1.665))for(let e=0;e<=4;e++)for(let t=0;t<=4-e;t++)o(a.set(0,0,0).addScaledVector(i[0],e/4).addScaledVector(i[1],t/4).addScaledVector(i[2],(4-e-t)/4));for(let e=0;e<12;e++){let e=r.slice();for(let t=0;t<t7;t++)for(let n=0;n<e7;n++)if(!e[t*e7+n]){let i=0,a=0;for(let[r,o]of[[0,1],[0,-1],[1,0],[-1,0]]){let s=e[T5(t+r,0,47)*e7+(n+o+e7)%e7];s&&(i+=s,a++)}a&&(r[t*e7+n]=i/a)}}return e=>{let t=(Math.atan2(e.x,e.z)/Math.PI+1)/2*e7,n=T5((Math.asin(T5(e.y/e.length(),-1,1))/Math.PI+.5)*t7-.5,0,46.999),i=Math.floor(t),a=Math.floor(n),o=(e,t)=>r[e*e7+(t+e7)%e7];return w5(w5(o(a,i),o(a,i+1),t-i),w5(o(a+1,i),o(a+1,i+1),t-i),n-a)}}(t.get(`skin_head`)),d7={head:n.indexOf(`head`),neck:n.indexOf(`neck_01`),chest:n.indexOf(`spine_03`)}),!r9.has(i)){r9.add(i);let e=function(e){let t=new f7,n=u7(e.n*31+7),r=p6?Math.round(e.n*.68):e.n,i=p6?1.25:1,a=e.seg??4;if(e.lock)for(let o of t9(r)){let r=e.lock(o,n);if(!r)continue;!r.to&&r.len<.14&&(r.len=o.p.y<1.625&&o.a>1.6?Math.min(r.len,.012+(o.p.y-1.574)*.35):r.len*(o.a>.95&&o.a<1.45&&o.p.y<1.675?.45:1));let s=o.p.clone(),c=Y(),l=Y(),u=e=>(r.to?l.subVectors(r.to,e):l.copy(r.dir),p7(e,c),l.normalize(),l.addScaledVector(c,-l.dot(c)*(r.to?.5:.85)),l.normalize()),d=r.lay??.7,f=r.hug??C5(d,.5,.95)*.75,p=(r.lift??.003)+.0015,m=n()*6.28,h=Y(n()-.5,n()-.5,n()-.5).multiplyScalar(r.to?.05:.28),g=o.n.clone().multiplyScalar(1-d).addScaledVector(u(s),d).add(h).normalize(),_=[s.clone().addScaledVector(o.n,-.001)],v=Y();for(let e=1;e<=a;e++){g.addScaledVector(u(s),r.to?.9:.35*d),g.y-=(r.fall??.04)*(e/a)*1.6*(r.behind?C5(-s.z,-.05,0)*1.5:1),g.normalize(),s.addScaledVector(g,r.len/a),r.curl&&(v.crossVectors(g,o.n).normalize(),s.addScaledVector(v,Math.sin(m+e*2.1)*r.curl).addScaledVector(o.n,Math.cos(m+e*2.1)*r.curl*.6));let t=p*Math.min(1,e/a*2.2);if(f&&s.y>1.56){h7.subVectors(s,E5);let e=h7.length(),n=r7(h7)+t;e>n&&s.copy(E5).addScaledVector(h7,w5(e,n,f)/e)}if(g7(s,t),r.cutY!==void 0&&s.y<r.cutY){let t=_[e-1];t.y-s.y>1e-4&&t.y>r.cutY&&s.lerpVectors(t,s.clone(),(t.y-r.cutY)/(t.y-s.y)),_.push(s.clone());break}_.push(s.clone())}let y=r.col??a7;t.card(_,(r.wide??.018)*i,y[n()*y.length|0],.84+n()*.3,(n()-.5)*(r.curl?1.4:.7))}return e.extra?.(t,n),t.index.length?t.build():null}(a),n=function(e,t){let n=e.attributes.position,r=e.attributes.normal,i=e.index,a=n.count,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a*3),l=Y(),u=[];for(let e=0;e<a;e++){l.fromBufferAttribute(n,e);let i=Math.abs(l.x)>.078&&l.y<1.665&&l.z>.018,a=n9(l.clone());o[e]=i||l.y<1.55?-.05:a.up,s[e]=T5(t.fuzz(a),0,1),c.set([l.x+r.getX(e)*8e-4,l.y+r.getY(e)*8e-4,l.z+r.getZ(e)*8e-4],e*3)}for(let e=0;e<i.count;e+=3){let t=[0,1,2].map(t=>i.getX(e+t));t.some(e=>o[e]>-.012&&s[e]>.01)&&!t.some(e=>o[e]<-.045)&&u.push(...t)}if(!u.length)return null;let d=new So;for(let t of[`normal`,`uv`,`skinIndex`,`skinWeight`])d.setAttribute(t,e.attributes[t]);return d.setAttribute(`position`,new io(c,3)).setAttribute(`edge`,new io(o,1)).setAttribute(`fuzz`,new io(s,1)).setIndex(u)}(t.get(`skin_head`),a);e&&t.set(o,e),n&&t.set(s,n)}if(!t.has(o))return{scalp:t.has(s)?s:void 0};let c=r?`${o}_${r.band??r.cut}`:o;return t.has(c)||t.set(c,function(e,t){let n=e.clone(),r=n.attributes.position,i=Y(),a=e.index,o=[],s=e.attributes.position;for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e),h7.subVectors(i,E5);let n=h7.length(),a=t.band?C5(i.y,t.band[0]-.035,t.band[0])*(1-C5(i.y,t.band[1],t.band[1]+.03)):C5(i.y,t.cut-.065,t.cut-.02),o=Math.min(n,r7(h7)+.0022);a>0&&n-o<.09&&(i.copy(E5).addScaledVector(h7,w5(n,o,a)/n),r.setXYZ(e,i.x,i.y,i.z))}if(t.band)return n;for(let e=0;e<a.count;e+=3){let n=[a.getX(e),a.getX(e+1),a.getX(e+2)];n.some(e=>s.getY(e)<t.cut+.004)&&o.push(...n)}return n.setIndex(o)}(t.get(o),r)),{locks:c,scalp:s}}(e.hair,o5.geo,o5.order,t);i&&_(S5(i,e.skin),`scalp`,t),n&&_(S5(n,e.skin),`strands`,t),e.beard!==`none`&&r({geo:`beard_${e.beard}`,map:`beard_${e.beard}`,hair:!0},`other`),r5[e.glasses]&&r(r5[e.glasses],`other`)}t&&r({...t,cut:void 0},`other`)}let E=new Map(o5.order.map((e,t)=>{let n=o5.inverses[t].clone().invert();return[e,{p:Tw().setFromMatrixPosition(n),q:new gn().setFromRotationMatrix(n)}]})),D=Object.fromEntries([`l`,`r`].map(e=>{let t=t=>E.get(`${t}_${e}`),n=t(`hand`).p,r=t(`middle_01`).p.clone().sub(n).normalize(),i=Tw().crossVectors(r,t(`index_01`).p.clone().sub(t(`pinky_01`).p)).normalize();t(`thumb_03`).p.clone().sub(n).dot(i)<0&&i.negate();let a=Tw().crossVectors(r,i),o=[],s=t(`thumb_03`).p.clone().sub(t(`thumb_01`).p).cross(i).normalize();for(let[n,r]of[[`index`,1],[`middle`,1.05],[`ring`,1.1],[`pinky`,1.15],[`thumb`,.7]])for(let i of[1,2,3]){let c=t(`${n}_0${i}`).q;o.push({bone:d(`${n}_0${i}_${e}`),axis:(n===`thumb`?s:a).clone().applyQuaternion(c.clone().invert()),amount:r*(n===`thumb`?[.5,.8,.9]:[1.05,1.45,.95])[i-1]})}return[e,{basis:tT(r,i).invert().multiply(t(`hand`).q),fingers:o}]})),O=new og(o),k=Object.fromEntries([`idle`,`walk`,`run`,`crouch`].map(e=>{let t=O.clipAction(o5.clips.get(e));return t.play(),t.setEffectiveWeight(+(e===`idle`)),[e,t]}));k.idle.time=Math.random()*2;let A=function(e,t,n){let{walk:r,run:i}=function(){if(rS)return rS;let e=o5.bones.clone(!0),t=new og(e),n=b9(),r=r=>{let i=t.clipAction(o5.clips.get(r)),a=i.getClip().duration;i.play();let o=0,s=0;for(let r=0;r<32;r++){t.setTime(r/32*a*.9999),e.updateMatrixWorld(!0);let i=e.getObjectByName(`foot_l`).getWorldPosition(n).z-e.getObjectByName(`foot_r`).getWorldPosition(b9()).z,c=r/32*Math.PI*2;o+=i*Math.cos(c),s+=i*Math.sin(c)}return i.stop(),Math.atan2(s,o)/(Math.PI*2)};return rS={walk:r(`walk`),run:r(`run`)}}(),a={walk:n.walk.getClip().duration,run:n.run.getClip().duration};n.walk.setEffectiveTimeScale(0),n.run.setEffectiveTimeScale(0);let o=[`l`,`r`].map(e=>({side:e,thigh:t(`thigh_${e}`),calf:t(`calf_${e}`),foot:t(`foot_${e}`),ball:t(`ball_${e}`),at:b9(),rot:new gn,low:!1,locked:!1,lock:b9(),lockYaw:0,off:b9(),yaw:0,step:0,rel:null})),s=b9(),c=b9(0,0,1),l=b9(0,0,1),u=b9(1e9),d=Math.random(),f=!1,p=1,m=0,h=0,g=0,_=0,v=!0,y=0,b=0,x=0,S=0,C=1,w=0,T=0,E=1,D=new gn,O=new gn,k=new gn,A=b9(),j=b9(),M=b9(),N=b9(),P=b9(),ee=(e,t,n)=>{O.setFromUnitVectors(t.normalize(),n.normalize()),e.parent.getWorldQuaternion(D),e.quaternion.premultiply(D.clone().invert().multiply(O).multiply(D)),e.updateMatrixWorld(!0)};return{get hips(){return m},get run(){return S},get air(){return h},get steps(){return w},drive(e,t,o,u,D,O,k){let A=Math.cos(u),j=Math.sin(u),M=x9(10,k);s.x+=(e*j-t*A-s.x)*M,s.z+=(e*A+t*j-s.z)*M,(b=Math.hypot(s.x,s.z))>.15&&c.set(s.x/b,0,s.z/b),f=f?c.z<-.06:c.z<-.3,p+=C9((f?-1:1)-p,-8*k,8*k);let N=x9(9,k),P=f?-1:1;l.x+=(c.x*P-l.x)*N,l.z+=(c.z*P-l.z)*N;let ee=Math.atan2(f?-c.x:c.x,Math.abs(c.z)<1e-4?0:f?-c.z:c.z);m+=(C9(ee,-.88,tS)*Math.min(1,b/1.2)-m)*x9(6.5,k),x+=(Math.min(1,b/.6)-x)*x9(b<.6?7:14,k),S+=(T9(b,1.6,3)-S)*x9(9,k);let F=1-O;n.walk.setEffectiveWeight(x*(1-S)*F),n.run.setEffectiveWeight(x*S*F),n.crouch.setEffectiveWeight(O*.62),n.idle.setEffectiveWeight(Math.max((1-x)*F,O*.38));let I=(b<E9?Math.max(.35,(b/E9)**.55):1+.36*T9(b,eS*.95,5.4))*(1-.16*c.x*c.x*S);C+=(I-C)*x9(12,k);let L=w9(E9*a.walk,eS*a.run,S)*C;d=(d+b/L*p*(D?1:.35)*k+1)%1;let te=Math.floor((d+.94)%1*2);E+=k,te!==T&&(T=te,D&&b>.8&&E>.16&&(w++,E=0)),D&&!v&&y<-2&&(w++,E=0),n.walk.time=((d+r)%1+1)%1*a.walk*.99999,n.run.time=((d+i)%1+1)%1*a.run*.99999,D||(y=Math.min(y,o)),D&&!v&&(_-=Math.min(1.9,.25-y*.28),y=0),!D&&v&&(_+=.5),v=D;for(let e=0;e<4;e++)_+=(-210*g-21*_)*(k/4),g=Math.max(-.26,g+k/4*_);h+=(+!D-h)*x9(D?16:11,k)},capture(){e.getWorldQuaternion(k).invert();for(let t of o)e.worldToLocal(t.foot.getWorldPosition(t.at)),t.foot.getWorldQuaternion(t.rot).premultiply(k),t.low=e.worldToLocal(t.ball.getWorldPosition(N)).y<.034},get drop(){return g*(1-h*.6)-.035*T9(b,3.4,5.4)-.02*x*Math.abs(c.x)},place(t,n,r=0){if(e.getWorldPosition(A),A.distanceTo(u)>1)for(let e of o)e.locked=!1,e.off.set(0,0,0),e.yaw=e.step=0,e.rel=null;u.copy(A),e.getWorldQuaternion(k);let i=2*Math.atan2(k.y,k.w),a=Math.cos(m),s=Math.sin(m),c=t*(1-h);for(let t of o){let u=t.side===`l`?1:-1,d=r*(1-x),f=t.at.x+u*.055*d,p=t.at.z+(u>0?.035:-.02)*d,h=Math.min(1,Math.abs(l.x)*1.15),g=w9(f,u*.12,h),_=Math.hypot(l.x,l.z)||1,v=w9(f*a,g*l.z/_,h),y=w9(-f*s,-g*l.x/_,h);N.set(w9(f,v+l.x*p*C,x),t.at.y,w9(p,y+l.z*p*C,x)),t.rel||=N.clone(),P.subVectors(N,t.rel);let S=(2.2+b*1.7)*n,w=Math.hypot(P.x,P.z);w>S&&(N.x=t.rel.x+P.x/w*S,N.z=t.rel.z+P.z/w*S),t.rel.copy(N),e.localToWorld(N);let T=x<.35,E=o[+(u>0)];if(c<.5||!t.low?t.locked=!1:!t.locked&&t.step<=0&&(t.locked=!0,t.lock.copy(N).add(t.off),t.lockYaw=i+t.yaw),t.locked){t.off.set(t.lock.x-N.x,0,t.lock.z-N.z),t.yaw=Math.atan2(Math.sin(t.lockYaw-i),Math.cos(t.lockYaw-i));let e=t.off.length();T?(e>.11||Math.abs(t.yaw)>.5)&&E.step<=.04&&(t.locked=!1,t.step=nS):e>.16&&(t.locked=!1)}if(!t.locked){let e=x9(t.step>0?17:13,n);t.off.multiplyScalar(1-e),t.yaw*=1-e}if(t.step=Math.max(0,t.step-n),N.add(t.off),t.step>0&&(N.y+=Math.sin(t.step/nS*Math.PI)*.07),c<.01)continue;t.thigh.getWorldPosition(A),t.calf.getWorldPosition(j),t.foot.getWorldPosition(M),N.lerpVectors(M,N,c);let F=A.distanceTo(j),I=j.distanceTo(M);P.subVectors(N,A);let L=C9(P.length(),Math.abs(F-I)+.02,(F+I)*.997);P.normalize();let te=j.clone().sub(A).addScaledVector(M.clone().sub(A).normalize(),-j.clone().sub(A).dot(M.clone().sub(A).normalize()));te.add(b9(Math.sin(i+m*x)*.12,0,Math.cos(i+m*x)*.12)),te.addScaledVector(P,-te.dot(P)).normalize();let R=C9((F*F+L*L-I*I)/(2*F*L),-1,1),ne=A.clone().addScaledVector(P,F*R).addScaledVector(te,F*Math.sqrt(1-R*R)),re=A.clone().addScaledVector(P,L);ee(t.thigh,j.clone().sub(A),ne.sub(A)),t.calf.getWorldPosition(j),t.foot.getWorldPosition(M),ee(t.calf,M.sub(j),re.sub(j));let ie=k.clone().multiply(O.setFromAxisAngle(S9,m*x+t.yaw+u*.2*d)).multiply(t.rot);t.calf.getWorldQuaternion(D),t.foot.quaternion.slerp(D.invert().multiply(ie),c),t.foot.updateMatrixWorld(!0)}}}}(a,d,k),j=[...u.values()].map(e=>({b:e,q:e.quaternion.clone(),p:e.position.clone()})),M=new gn,N=new gn,P=new gn,ee=Tw(),F=Tw(),I=Tw(),L=Tw(),te=Tw(),R=(e,t)=>{e.parent.getWorldQuaternion(M),a.getWorldQuaternion(P),N.copy(P).multiply(t).multiply(P.invert()),e.quaternion.premultiply(M.clone().invert().multiply(N).multiply(M)),e.updateMatrixWorld(!0)},ne=(e,t,n)=>{N.setFromUnitVectors(t.normalize(),n.normalize()),e.parent.getWorldQuaternion(M),e.quaternion.premultiply(M.clone().invert().multiply(N).multiply(M)),e.updateMatrixWorld(!0)};function re(e,t,n,r,i,o,s){let c=d(`upperarm_${e}`),l=d(`lowerarm_${e}`),u=d(`hand_${e}`);if(o>.001){let s=[c,l,u].map(e=>e.quaternion.clone()),d=a.localToWorld(L.copy(t));c.getWorldPosition(ee),l.getWorldPosition(F),u.getWorldPosition(I);let f=ee.distanceTo(F),p=F.distanceTo(I),m=d.clone().sub(ee),h=Math.min(m.length(),(f+p)*.995);m.normalize(),d.copy(ee).addScaledVector(m,h);let g=n.clone().transformDirection(a.matrixWorld);g.addScaledVector(m,-g.dot(m)).normalize();let _=hn.clamp((f*f+h*h-p*p)/(2*f*h),-1,1),v=ee.clone().addScaledVector(m,f*_).addScaledVector(g,f*Math.sqrt(1-_*_));ne(c,F.clone().sub(ee),v.clone().sub(ee)),l.getWorldPosition(F),u.getWorldPosition(I),ne(l,I.clone().sub(F),d.clone().sub(F)),a.getWorldQuaternion(P);let y=P.multiply(tT(r.clone().normalize(),i)).multiply(D[e].basis);l.getWorldQuaternion(M),u.quaternion.copy(M.invert().multiply(y)),o<.999&&[c,l,u].forEach((e,t)=>{let n=e.quaternion.clone();e.quaternion.copy(s[t]).slerp(n,o)}),c.updateMatrixWorld(!0)}for(let t of D[e].fingers)t.bone.quaternion.multiply(N.setFromAxisAngle(t.axis,t.amount*(.14+s*.8)))}let ie=[{big:!1,r:.036,h:.235,own:[.065,.284]},{big:!0,r:.085,h:.3,own:[.15,.42]}].map(e=>{let t=Sw(e.big);return t.scale.set(e.r/e.own[0],e.h/e.own[1],e.r/e.own[0]),t.visible=!1,t.children[3].visible=!1,a.add(t),{...e,g:t,water:t.children[0],full:(e.big?.4:.27)*.8}}),ae=Tw(0,1.568,.152).sub(E.get(`head`).p).applyQuaternion(E.get(`head`).q.clone().invert()),oe=ie[0],se=0,ce=1,le=!1,ue=0,de=function(e,t){let n=new nc(l9,new ap({transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,uniforms:{shot:i9,mirrored:s9,size:{value:e},cells:{value:t}},vertexShader:`
      uniform float size; varying vec2 vUv; varying vec4 vBox;
      void main(){
        vUv = uv;
        vec4 c = modelViewMatrix * vec4(0., 0., 0., 1.);
        c.xyz *= 1. - min(.35, .16 / length(c.xyz)); // ขยับเข้าหากล้อง ให้อยู่หน้ามือ
        vec4 a = projectionMatrix * (c - vec4(size * .5, size * .5, 0., 0.)), b = projectionMatrix * (c + vec4(size * .5, size * .5, 0., 0.));
        vBox = vec4(a.xy / a.w, b.xy / b.w) * .5 + .5;
        gl_Position = projectionMatrix * (c + vec4(position.xy * size, 0., 0.));
      }`,fragmentShader:`
      uniform sampler2D shot; uniform float cells, mirrored; varying vec2 vUv; varying vec4 vBox;
      void main(){
        vec2 cell = min(floor(vUv * cells), cells - 1.);
        if (mirrored > .5) { gl_FragColor = vec4(mix(vec3(.12, .13, .2), vec3(.3, .2, .15), fract(sin(dot(cell, vec2(12.9, 78.2))) * 437.5)), 1.); return; }
        vec3 sum = vec3(0.);
        for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++)
          sum += texture2D(shot, mix(vBox.xy, vBox.zw, (cell + (vec2(i, j) + .5) / 4.) / cells)).rgb;
        gl_FragColor = vec4(sum / 16., 1.);
      }`}));return n.renderOrder=10,n.frustumCulled=!1,n.onBeforeRender=c9,n}(i?.082:.2,i?6:8);a.add(de);let fe=0,pe=0,me=0,he=1,ge=99,_e=0,ve=0,ye=0,be=+!!i,xe=0,Se=0,Ce=0,we=0,Te=0,Ee=0,et=`l`,tt=Tw(0,.9,.3),nt=(e,t)=>new gn().setFromAxisAngle(e,t),rt=Tw(1,0,0),it=Tw(0,0,1);return{root:a,get steps(){return A.steps},get falls(){return Ee},where:(e,t)=>d(e).getWorldPosition(t),grip:e=>a.localToWorld(e.copy(tt)),update(e,t,n,s,c,l,{hold:u,cheer:f,wetColor:p,drop:m,lift:g=0,sway:_=0}){ue+=(_-ue)*(1-Math.exp(-9*c));let b=hn.smoothstep,x=m??1,S=m===void 0?0:b(x,0,.2)*(1-b(x,.62,.88)),T=b(x,.58,.88),E=m===void 0?+(u<.5):1-b(x,.22,.58),k=m===void 0?0:b(x,.12,.45)*(1-b(x,.6,.95));m!==void 0&&(u=T),i||(a.position.set(t,n,s),a.rotation.set(Math.abs(ue)*.25,Math.PI/2-e.aim,ue*.55,`YXZ`),a.visible=e.invulnT<=0||Math.floor(l*12)%3!=0);let F=e.mode===`soaked`,I=e.mode===`burst`,ne=e.sip>0&&!F;ne&&!le&&(oe=ie[+(e.sip>q.bottleSmall+1)],se=ce=Math.max(1.05,e.sip/q.sipRate+.3)),le=ne,se=F||I||e.spraying?0:Math.max(0,se-c);let at=ne||se>0;we+=(+!!I-we)*eT(7,c),i||A.drive(F?0:e.vx,F?0:e.vz,e.vy,e.aim,e.grounded,we,c),j.forEach(e=>{e.b.quaternion.copy(e.q),e.b.position.copy(e.p)}),O.update(c),j.forEach(e=>{e.q.copy(e.b.quaternion),e.p.copy(e.b.position)}),F&&!Te&&(et=Math.random()<.5?`l`:`r`),F&&Te<.44&&Te+c>=.44&&Ee++,Te=F?Te+c:0,Ce=hn.smoothstep(Te,0,.1);let z=u5(Te);o.rotation.x=z.tilt,F?o.position.set(0,z.hip-.95*Math.cos(z.tilt),z.back-.95*Math.sin(z.tilt)):o.position.set(0,f?Math.abs(Math.sin(l*6))*.22:0,0);let ot=I?1:Math.max(0,(e.tank-88)/12);o.position.x=Math.sin(l*48)*.008*ot,o.rotation.z=e.slipping&&!F?Math.sin(l*15)*.09:0,a.updateMatrixWorld(!0),xe+=(+!!at-xe)*eT(at?11:9,c);let st=Math.max(0,Math.sin(l*15))*xe;if(!i){e.sinceHit<ge&&e.sinceHit<.1&&(me+=ge>.4?9:1.6,ge>.4&&(he=Math.random()<.5?-1:1)),ge=e.sinceHit;let t=Math.min(c,.05);me+=(-pe*130-me*13)*t,pe=hn.clamp(pe+me*t,-.6,1),(ye-=c)<0&&(ye=.8+Math.random()*2.4,ve=e.spraying?0:(Math.random()-.5)*.9),_e+=(ve*(1-A.run)-_e)*eT(6,c);let n=1-we,r=A.hips*n,i=d(`pelvis`);A.capture(),R(i,nt(Ew,r));let s=be*(1-A.run)*n*(1-Ce)*(1-xe);i.getWorldPosition(ee),ee.y+=A.drop*(1-Ce)-.012*s-.07*k,ee.addScaledVector(L.set(0,0,1).transformDirection(a.matrixWorld),.045*s),i.position.copy(i.parent.worldToLocal(ee)),i.updateMatrixWorld(!0);let u=1-Ce,f=(e.spraying?-.03:.03*A.run)-.13*s+.42*k-A.drop*.9,p=hn.clamp(e.pitch,-.9,.9)*(1-Ce);for(let e of[`spine_01`,`spine_02`,`spine_03`])R(d(e),nt(Ew,-r*.8/3-ue*.3+he*pe*.1*u).multiply(nt(rt,f/1.5-p*.1-.05*xe+pe*.13*u+Math.sin(l*1.9)*.008)));if(R(d(`neck_01`),nt(rt,.13*s)),R(d(`head`),nt(Ew,-r*.2+(_e*(1-xe)+he*pe*.75)*u).multiply(nt(rt,pe*.2*u+(I?.35:hn.lerp(-p*.45,-.42-st*.05,xe)))).multiply(nt(it,-ue*1.5))),A.place(1-Ce,c,s),A.air>.01)for(let[e,t]of[[`l`,1],[`r`,.55]])R(d(`thigh_${e}`),nt(rt,-.55*t*A.air)),R(d(`calf_${e}`),nt(rt,.8*t*A.air));if(F){let e=o.quaternion.clone(),t=e.clone().invert(),n=Tw(0,0,1),r=(n,r)=>R(d(n),e.clone().multiply(r).multiply(t)),i=et===`l`?1:-1;r(`pelvis`,nt(Ew,z.roll*i));for(let e of[`spine_01`,`spine_02`,`spine_03`])r(e,nt(rt,z.spine/3));r(`head`,nt(Ew,z.turn*i).multiply(nt(rt,z.head)));for(let[e,t]of[[`l`,1],[`r`,-1]]){let i=e===et?z.near:z.far,a=z.arms[+(e===et)];r(`thigh_${e}`,nt(n,t*i.open).multiply(nt(rt,i.thigh))),r(`calf_${e}`,nt(rt,i.knee)),r(`upperarm_${e}`,nt(n,t*a.open).multiply(nt(rt,a.swing))),r(`lowerarm_${e}`,nt(n,t*a.bend))}}}let ct=1-Ce;Se+=(+!!f-Se)*eT(8,c),be+=((f||F?0:u)-be)*eT(12,c),d(`pelvis`).getWorldPosition(te),a.worldToLocal(te);let B=Math.sin(l*37)*.004*(e.spraying?1:ot*2),lt=i?Tw(0,1.575,.2):a.worldToLocal(d(`head`).localToWorld(ae.clone())),ut=1-hn.clamp(1-se/ce,0,1),dt=hn.smoothstep(xe,.45,.95),ft=hn.lerp(-1.1,(i?.68:.25)+.45*(1-ut)+st*.07,dt),pt=Tw(0,Math.sin(ft),Math.cos(ft)),mt=Tw(0,Math.cos(ft),-Math.sin(ft)),ht=lt.clone().addScaledVector(pt,oe.h*(oe.big?.55:.6)),gt=e=>ht.clone().addScaledVector(mt,-.088).add(Tw(e*(oe.r+.024),0,0));if(!i)for(let[e,t]of[[`l`,1],[`r`,-1]])R(d(`clavicle_${e}`),nt(Ew,-t*(e===`r`||r===`both`?.2:-.06)*be*(e===`r`||oe.big?1-xe:1)));for(let[e,t]of[[`l`,1],[`r`,-1]]){let n=i?aT:e===`r`?rT:iT[r],a=i?Tw(0,g,0):te,o=i?0:.075*Math.abs(Math.sin(A.hips)),s=!i&&e===`l`?w:0,c=Tw(a.x+t*(n.x+(r===`hip`?s:0))+B,a.y+n.y+t*.015,a.z+n.z+t*.02+o+(r===`hem`?s:0)),l=i?Tw(t*.13,oT.y+g+.02-.34*(1-E),.4):Tw(te.x+t*.185,te.y+.05-.2*(1-E),te.z+.035);c.lerp(l,1-T);let u=Tw(t*.3,te.y+1,te.z+.05),d=e===`r`||oe.big?xe:0,f=Math.max(be*(i||e===`r`?1:1-A.run),d,Se,S)*ct,p=c.lerp(gt(t),d).lerp(u,Se),m=Tw(-t*n.f[0],n.f[1],n.f[2]).lerp(i?Tw(-t*.5,-.5,.7):Tw(-t*.25,-1,.25),1-T).lerp(mt,d).lerp(Tw(0,1,0),Se),h=Tw(-t*n.p[0],n.p[1],n.p[2]).lerp(Tw(-t,0,0),Math.max(d,1-T)).lerp(Tw(0,0,1),Se);re(e,p,Tw(t*n.elbow[0],n.elbow[1],n.elbow[2]).lerp(Tw(t,-.1,-.6),i?0:1-T).lerp(Tw(t*.75,-.8,.1),d),m,h,f,Math.max(be*n.curl*(1-d),d*(oe.big?.3:.62),Se,S*.85)*ct)}i?tt.set(B,oT.y+g+.01,oT.z+.05):tt.set(te.x+B,te.y+rT.y-.035,te.z+rT.z+.13);for(let e of C)e.morphTargetInfluences[0]=be;v&&(v.visible=E>.995),y.forEach((e,t)=>{e.visible=E<=.995,t&&(e.morphTargetInfluences[0]=E)}),de.visible=be>.45&&Se<.5&&Ce<.5&&!(i&&oe.big&&xe>.4),i?de.position.set(B*.5,oT.y+g-.004,oT.z):de.position.set(te.x,te.y+rT.y-.05,te.z+rT.z+.06);for(let e of ie)e.g.visible=e===oe&&xe>.12&&ct>.5;if(oe.g.visible){let e=d(`hand_r`),t=tT(mt,Tw(1,0,0)).multiply(D.r.basis),n=M.setFromUnitVectors(Ew,pt.clone().negate()).clone(),r=lt.clone().addScaledVector(pt,oe.h),i=t.invert(),o=r.sub(gt(-1)).applyQuaternion(i);e.getWorldPosition(ee),e.getWorldQuaternion(N),a.getWorldQuaternion(P).invert(),oe.g.position.copy(a.worldToLocal(ee.add(o.applyQuaternion(N)))),oe.g.quaternion.copy(P).multiply(N).multiply(i).multiply(n),oe.water.scale.y=Math.max(.02,ut),oe.water.position.y=oe.full*(1-ut)*dt}fe+=(e.wet/100-fe)*eT(6,c);for(let t of h)t.amount.value=fe,e.wet>0&&t.tint.value.copy(p)},dispose(){a.removeFromParent(),O.stopAllAction(),f.dispose(),a.traverse(e=>{e instanceof pc&&e.material.dispose()}),de.material.dispose()}}}var rT={x:.05,y:.045,z:.165,f:[.6,-.52,.6],elbow:[.85,-.1,-.55],p:[1,-.25,-.1],curl:1},iT={both:{x:.05,y:.06,z:.185,f:[.6,-.52,.6],elbow:[.85,-.1,-.5],p:[1,-.25,-.1],curl:1},hem:{x:.135,y:.115,z:.128,f:[.8,-.5,.25],elbow:[.9,-.35,-.45],p:[.25,0,-1],curl:.9},hip:{x:.222,y:.12,z:-.03,f:[.05,-.5,.86],elbow:[1,0,-.5],p:[1,-.1,.15],curl:.3}},aT={x:.042,y:1.38,z:.32,f:[.28,-.25,.93],elbow:[.25,-1,-.2],p:[1,-.2,0],curl:1},oT={y:1.365,z:.41},sT=(e,t)=>e+Math.random()*(t-e);function cT(e){let t=new ph,n=new yf(2,2);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`));let r=new yc(new Float32Array(880),4).setUsage(yt),i=new yc(new Float32Array(880),4).setUsage(yt);t.setAttribute(`at`,r),t.setAttribute(`col`,i);let a=new nc(t,new ap({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,uniforms:{aspect:{value:1}},vertexShader:`attribute vec4 at, col; uniform float aspect; varying vec2 vP; varying vec4 vC; varying float vS;
      void main(){ vP = position.xy; vC = col; vS = at.x * 37.0 + at.z * 900.0; vec2 p = at.xy + position.xy * at.zw; gl_Position = vec4(p.x / aspect * 2.0 - 1.0, p.y * 2.0 - 1.0, 0.0, 1.0); }`,fragmentShader:`varying vec2 vP; varying vec4 vC; varying float vS;
      void main(){
        vec2 p = vP;
        ${e?``:`float an = atan(p.y, p.x); p *= 1.0 + 0.13 * sin(an * 2.0 + vS) + 0.09 * sin(an * 3.0 + vS * 1.7);`} // ก้อนน้ำบนกระจกไม่กลมเป๊ะ
        ${e?``:`p.x /= mix(1.0, 0.45, smoothstep(-0.1, 1.0, p.y) * vC.a);`} // หางเรียวขึ้นด้านบนตอนไหล
        float k = max(0.0, 1.0 - dot(p, p)); k *= k;
        ${e?`k *= vC.a;`:``}
        gl_FragColor = vec4(vC.rgb * k, k);
      }`}));a.frustumCulled=!1;let o=0;return{mesh:a,reset(){o=0},put(e,t,n,a,s,c){o<220&&(r.setXYZW(o,e,t,n,a),i.setXYZW(o++,s.r,s.g,s.b,c))},flush(e){t.instanceCount=o,r.needsUpdate=i.needsUpdate=!0,a.material.uniforms.aspect.value=e}}}var lT=(e,t=2.4)=>`<circle cx="${e}" cy="33" r="${t}" fill="#150f33"/>`,uT=(e,t=2.4,n=`#150f33`)=>`<path d="${e}" fill="none" stroke="${n}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,dT=e=>`<path d="M${e} 38c-7-4.500-5.500-9.500-2.600-9.500 1.500 0 2.600 1.500 2.600 2.300 0-.8 1.100-2.300 2.600-2.300 2.900 0 4.400 5-2.600 9.500z" fill="#ff3d7f"/>`,fT=[uT(`M13 30l5 3-5 3M35 30l-5 3 5 3`)+`<path d="M16 39h16c0 10-16 10-16 0z" fill="#8d1f45" stroke="#150f33" stroke-width="2"/>`,lT(17)+uT(`M28 33h7`)+uT(`M15 40c5 4 13 4 18 0`)+`<path d="M22 42.500v4a3.500 3.500 0 0 0 7 0v-4z" fill="#ff5c9e" stroke="#150f33" stroke-width="2"/>`,`<circle cx="16.500" cy="32" r="5" fill="#fff" stroke="#150f33" stroke-width="2"/><circle cx="31.500" cy="32" r="5" fill="#fff" stroke="#150f33" stroke-width="2"/><circle cx="16.500" cy="32" r="1.700" fill="#150f33"/><circle cx="31.500" cy="32" r="1.700" fill="#150f33"/><ellipse cx="24" cy="44" rx="3.500" ry="4.500" fill="#8d1f45" stroke="#150f33" stroke-width="2"/>`,uT(`M12 33c2 2.500 6 2.500 8 0M28 33c2 2.500 6 2.500 8 0`)+uT(`M19 45c3-4 7-4 10 0`)+`<path d="M16 37c3 4.500 3 8 0 8s-3-3.500 0-8zM32 37c3 4.500 3 8 0 8s-3-3.500 0-8z" fill="#35a7ff" stroke="#150f33" stroke-width="1.500"/>`,lT(17)+lT(31)+uT(`M11 26l9 4M37 26l-9 4`,3)+`<path d="M16 41h16v5H16z" fill="#fff" stroke="#150f33" stroke-width="2"/>`+uT(`M21.300 41v5M26.700 41v5`,1.6),`<path d="M9 29h30l-2 7c-1 3-9 3-10 0l-1-4h-4l-1 4c-1 3-9 3-10 0z" fill="#150f33"/>`+uT(`M14 31l3 3`,1.8,`#8fd4ff`)+uT(`M19 43c4 2.500 8 2 11-1`),dT(16)+dT(32)+`<path d="M17 41h14c0 8-14 8-14 0z" fill="#8d1f45" stroke="#150f33" stroke-width="2"/>`,lT(17)+lT(31)+uT(`M12 27c2-2 5-2.500 7-2M36 27c-2-2-5-2.500-7-2`,2)+uT(`M17 43c2-2.500 3.500 2 5.500 0s3.500 2 5.500 0 2-1.500 3-.500`)+`<path d="M39 17c3 4.500 3.500 8.500 0 8.500S36 21.500 39 17z" fill="#8fd4ff" stroke="#150f33" stroke-width="1.500"/>`],pT=e=>`<svg class="emo" viewBox="0 0 48 56" aria-hidden="true"><path d="M24 3c8 11 18 19 18 32a18 18 0 0 1-36 0C6 22 16 14 24 3z" fill="#ffcb1f" stroke="#150f33" stroke-width="3" stroke-linejoin="round"/><path d="M12 40a13 13 0 0 0 9 8" fill="none" stroke="#fff6" stroke-width="3" stroke-linecap="round"/>${fT[e]}</svg>`;function mT(e){let t=document.createElement(`span`);return t.className=`bubble`,t.innerHTML=pT(e),t.append(e6[e]),t}var hT=`https://takeapee-rooms.take-a-pee.workers.dev`,gT={quota:`วันนี้สร้างครบ 3 ห้องแล้ว สร้างใหม่ได้หลังเที่ยงคืน แต่ยังเข้าห้องเพื่อนได้`,crowd:`เน็ตนี้มีคนสร้างห้องเยอะมากแล้ววันนี้ ลองเข้าห้องที่มีอยู่`,noroom:`ตอนนี้ไม่มีห้องว่าง และวันนี้คุณเปิดห้องครบแล้ว รอสักครู่แล้วลองใหม่`,none:`ไม่พบห้องนี้ ตรวจรหัสอีกครั้ง หรือห้องอาจปิดไปแล้ว`,wait:`ใส่รหัสผิดหลายครั้ง รอ 10 นาทีแล้วลองใหม่`,full:`ห้องนี้เต็มแล้ว`,kicked:`เจ้าของห้องให้คุณออกจากห้องนี้`,moved:`ห้องนี้เปิดอยู่ในหน้าต่างอื่นแล้ว`,gone:`ห้องปิดไปแล้วระหว่างที่เน็ตหลุด`,today:`โควตาเล่นกับเพื่อนของวันนี้เต็มแล้ว เริ่มใหม่ 7 โมงเช้า ระหว่างนี้เล่นคนเดียวได้`,old:`เกมมีรุ่นใหม่แล้ว รีเฟรชหน้านี้ก่อนเล่นกับเพื่อน`,closed:`หลุดจากห้อง ลองเข้าใหม่อีกครั้ง`,down:`ต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง`},_T=e=>gT[e]??gT.down,vT=class extends Error{};async function yT(e,t){let n=null;try{n=await(await fetch(`${hT}${e}?v=4`,{...t,signal:AbortSignal.timeout(1e4)})).json()}catch{}if(!n||n.error)throw new vT(n?.error??`down`);return n}var bT=()=>yT(`/rooms`),xT=e=>yT(`/quick`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({device:ST(),skip:e})});function ST(){let e=`take-a-pee-device`;try{let t=localStorage.getItem(e);if(t)return t;let n=wT();return localStorage.setItem(e,n),n}catch{return CT??=wT()}}var CT,wT=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,`0`)).join(``),TT=`take-a-pee-seat`;function ET(e,t){try{t?sessionStorage.setItem(TT,JSON.stringify({code:e,pass:t})):sessionStorage.removeItem(TT)}catch{}}var eE=[200,700,1500,3e3,4e3];async function tE(e,t,n,r=``){await yT(`/rooms/${e}`);let i=null,a=r,o=0,s=!1,c=!1,l=0,u=0,d,f=0,p=0,m=0,h=0,g=null,_=!1,v=!1,y=new Map,b=[],x,S,C=new Promise((e,t)=>{x=e,S=t}),w=e=>{i.readyState===WebSocket.OPEN&&i.send(e)};function T(t){s||(s=!0,E(),ET(e,``),c?n.lost(t):S(new vT(t===`closed`?`down`:t)))}function E(){clearInterval(N),clearTimeout(d),removeEventListener(`online`,M),document.removeEventListener(`visibilitychange`,M),D()}function D(){i.onopen=i.onmessage=i.onclose=null;try{i.close(s?1e3:4999)}catch{}}function O(){if(s||d!==void 0)return;D();let e=performance.now();if(l||(l=e,n.cut(!0)),e-l>(o?45e3:12e4))return T(`closed`);d=setTimeout(()=>{d=void 0,k()},eE[Math.min(u++,eE.length-1)])}async function k(){if(u>2)try{await yT(`/rooms/${e}`)}catch(e){let t=e.message;return t===`none`?T(`gone`):t===`old`?T(`old`):O()}s||A()}function A(){i&&D(),i=new WebSocket(`${hT.replace(/^http/,`ws`)}/rooms/${e}/ws?v=4`),f=performance.now(),p=0,i.onopen=()=>{f=performance.now(),i.send(JSON.stringify({t:`hello`,device:ST(),name:t.name,outfit:t.outfit,pass:a}))},i.onmessage=t=>{if(f=performance.now(),p=0,t.data===`pong`)return;let r=JSON.parse(t.data);if(r.t===`snap`){let e=r.s.a[j]?.[0],t=e===void 0?void 0:y.get(e);if(t!==void 0){let n=f-t;m=m?m+(n-m)*.15:n;for(let t of y.keys())t<=e&&y.delete(t)}b.push(r.s),b.length>45&&b.splice(0,b.length-2),r.s.h===3&&(o=0)}else if(r.t===`seat`)a=r.pass,ET(e,a),l&&n.cut(!1),l=u=0,o&&r.match!==o&&(o=0,n.missed());else{if(r.t===`start`)return b.length=0,g=null,y.clear(),o=r.id,j=r.you,n.start(r);if(r.t===`sorry`)return n.sorry(r.why);if(r.t===`say`)return n.say(r.key,r.who,r.n);r.t===`room`&&(c||(c=!0,x(P)),n.room(r.room,r.you))}},i.onclose=e=>{let t={[t6.full]:`full`,[t6.kicked]:`kicked`,[t6.closed]:`closed`,[t6.bad]:`closed`,[t6.moved]:`moved`}[e.code];t?T(t):c?O():T(`closed`)}}let j=0,M=()=>{document.hidden||s||(d===void 0?(f=p=performance.now(),w(`ping`)):(clearTimeout(d),d=void 0,k()))},N=setInterval(()=>{let e=performance.now();if(d!==void 0||!c)!c&&e-f>1e4&&T(`closed`);else{if((o?e-f>4e3:p&&e-p>4e3)&&!document.hidden||e-f>1e4&&l)return O();!p&&e-h>25e3&&(h=e,o||(p=e),w(`ping`))}},500),P={snaps:b,ask:e=>w(JSON.stringify(e)),tap(e){_||=e.jump,v||=e.spray},order(e,t,n=!1){let r=n?e:{...e,jump:e.jump||_,spray:e.spray||v};_=v=!1,ee++;let i=g?.input,a=r.mx!==0||r.mz!==0,o=!!i&&String(r6({input:r,seq:0,seen:0}))===String(r6({input:i,seq:0,seen:0})),s=!i||n||i.spray!==r.spray||i.jump!==r.jump||Math.hypot(i.mx-r.mx,i.mz-r.mz)>.5,c=i?Math.max(Math.abs(Math.atan2(Math.sin(i.aim-r.aim),Math.cos(i.aim-r.aim))),Math.abs(i.pitch-r.pitch)):0,l=o?a||r.spray?15:30:s?0:r.spray?c>.07?2:4:a?c>.15?3:6:8;if(ee<l)return g;ee=0;let u=(g?.seq??F)+1,d=r6({input:r,seq:u,seen:t});return g={...function(e){if(!Array.isArray(e)||e.length!==7||!e.every(e=>typeof e==`number`&&Number.isFinite(e)))return null;let[t,n,r,i,a,o,s]=e,c=e=>Math.max(-1,Math.min(1,e));return{input:{mx:c(t),mz:c(n),aim:r%(Math.PI*2),pitch:i,spray:(a&1)>0,jump:(a&2)>0},seq:Math.max(0,Math.floor(o)),seen:Math.floor(s)}}(d)},F=u,y.set(u,performance.now()),y.size>60&&y.delete(y.keys().next().value),w(JSON.stringify(d)),g},rtt:()=>Math.round(m),state:()=>l?`cut`:o&&performance.now()-f>700?`weak`:`ok`,close(){s=!0,E(),ET(e,``)}},ee=0,F=0;return addEventListener(`online`,M),document.addEventListener(`visibilitychange`,M),A(),C}var nE=e=>document.querySelector(e),rE={solo:`เดี่ยว`,team:`ทีม`},iE=e=>{let t=document.createElement(`span`);return t.className=`ic`,t.innerHTML=`<svg class="icon" aria-hidden="true"><use href="#i-${e}" /></svg>`,t};function aE(e,t,n,r,i){let a=document.createElement(`button`);return a.type=`button`,a.dataset.k=e,a.setAttribute(`aria-label`,n),a.onclick=r,i&&a.append(iE(i)),t&&a.append(t),a}var oE={boost:{name:`ชูกำลังตราช้างซิ่ง`,note:`วิ่งเร็ว ฉี่ไปวิ่งไปได้`,color:`#ff7a2f`},melon:{name:`แตงโมลูกโต`,note:`ฉี่ไม่หมดถัง แรงขึ้น`,color:`#6fdc5a`},coat:{name:`เสื้อกันฝน`,note:`กันเปียกจนกว่าจะขาด`,color:`#ffd93b`}},sE=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new ru(r);return i.colorSpace=pt,i},cE=(()=>{let e=new _f([[.085,1.53],[.13,1.5],[.27,1.4],[.32,1.2],[.34,.95],[.37,.72]].map(([e,t])=>new H(e,t)),36),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=Math.atan2(t.getZ(e),t.getX(e)),r=hn.smoothstep(1.45-t.getY(e),0,.7),i=1+(.07*Math.sin(n*9)+.04*Math.sin(n*5+1))*r;t.setX(e,t.getX(e)*i),t.setZ(e,t.getZ(e)*i*.86)}return e.computeVertexNormals(),e})(),lE={crown:{id:0,life:.3},burst:{id:1,life:.24},mist:{id:2,life:1.5},dust:{id:3,life:.7}},uE=`take-a-pee`;function dE(e){try{localStorage.setItem(uE,JSON.stringify(e))}catch{}}var fE=(e,t,n)=>C2(t,n).price===0||e.owned.includes(`${t}:${n}`),pE=(e,t)=>Object.entries(t.wear).filter(([t,n])=>!fE(e,t,n)),mE=(e,t)=>pE(e,t).reduce((e,[t,n])=>e+C2(t,n).price,0),hE=[[`pee`,`ฉี่`],[`set`,`เซ็ต`],[`shirt`,`เสื้อ`],[`pants`,`กางเกง`],[`shoes`,`รองเท้า`],[`hair`,`ทรงผม`],[`dye`,`สีผม`],[`beard`,`หนวดเครา`],[`hat`,`หมวก`],[`glasses`,`แว่น`],[`skin`,`หน้าตา`]];function gE(e,t){let n=document.createElement(`span`);n.className=`sr`,n.textContent=` เหรียญ`,e.replaceChildren(t,n)}function _E(e){let t=o4({id:0,x:0,y:0,z:0,tank:45,pee:e},0,0,0);return t.x+t.vx*(t.vy+Math.sqrt(t.vy*t.vy+2*q.gravity*t.y))/q.gravity}var vE=e=>document.querySelector(e),Z=e=>document.querySelector(e),Q=0,yE=[`#fff1c4`,`#5cb3ff`,`#cf97ff`,`#74dd68`,`#ffb13d`,`#ff86c3`],bE=`#5cb3ff`,xE=`#ff6f5c`,SE=[`เหมียว`,`ก้าบ`,`อ๊บ`,`โฮ่ง`,`มอ`],CE=[0,.15,-.1,.05,-.15,.05],wE=matchMedia(`(prefers-reduced-motion: reduce)`).matches,TE=function(){let e={};try{e=JSON.parse(localStorage.getItem(uE)??`{}`)??{}}catch{}let t=typeof e.name==`string`&&e.name.trim()!==``&&e.name!==`คุณ`,n={name:t?e.name.slice(0,12):m3(),coins:Number.isFinite(e.coins)?Math.max(0,Math.floor(e.coins)):100,owned:Array.isArray(e.owned)?e.owned.filter(e=>typeof e==`string`):[],outfit:{...x2},sens:Number.isFinite(e.sens)?Math.min(3,Math.max(.2,e.sens)):1,level:Number.isInteger(e.level)&&E3[e.level]?e.level:1};for(let t of b2){let r=e.outfit?.[t];typeof r==`string`&&y2[t].some(e=>e.id===r)&&fE(n,t,r)&&(n.outfit[t]=r)}return t||dE(n),n}();try{await s5(e=>S6(`กำลังเตรียมตัวละคร`,e*.8))}catch(e){throw C6(`โหลดตัวละครไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่`),e}var EE=Z(`#view`),eD=new i2({canvas:EE,antialias:!0});eD.shadowMap.enabled=!0,eD.shadowMap.type=+!p6,eD.toneMapping=5,eD.toneMappingExposure=.95,eD.autoClear=!1;var tD=new wi,nD=new ih(72,1,.05,260);nD.rotation.order=`YXZ`;var rD=function(e,t){let{hx:n,hz:r}=a2,i=ww(),a=new wi,o=new d_(t);a.add(ww(),new nc(new lu(150,32).rotateX(-Math.PI/2).translate(0,-4,0),new ds({color:7301720}))),e.environment=o.fromScene(a,0,.1,400).texture,e.environmentIntensity=.78,e.fog=new Ci(0xb3b9b8,22,175),e.add(i);let c=new dh(0xffcf96,4.3);c.castShadow=!0,c.shadow.mapSize.setScalar(p6?2048:4096),Object.assign(c.shadow.camera,{left:-21,right:21,top:19,bottom:-19,near:1,far:60}),c.shadow.bias=-3e-4,c.shadow.normalBias=.025,e.add(c,c.target);let l=function(e,t,n){return e.onBeforeCompile=e=>{e.uniforms.stains={value:t},e.uniforms.half2={value:n},h9(e),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D stains; uniform vec2 half2;`).replace(`#include <map_fragment>`,`
        vec4 near = texture2D(map, vMapUv), wide = texture2D(map, vec2(vMapUv.y, -vMapUv.x) * 0.41 + 0.37);
        float blend = smoothstep(0.3, 0.7, nVal(vAt.xz * 0.42));
        vec3 stain = texture2D(stains, vAt.xz / half2 * 0.5 + 0.5).rgb;
        vec3 soil = mix(near.rgb, wide.rgb, 0.25 + 0.4 * blend);
        float lum = dot(soil, vec3(0.333));
        soil = mix(vec3(lum) * vec3(1.5, 0.86, 0.62), soil, 0.72); // เกลี่ยให้สีดินเข้ากัน ไม่ด่างเป็นดวง
        diffuseColor.rgb *= soil * stain * 2.0;`).replace(`#include <lights_physical_fragment>`,`roughnessFactor = clamp(0.98 - lum * 0.5, 0.6, 1.0);
#include <lights_physical_fragment>`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
float shut = smoothstep(0.08, 0.42, stain.g); reflectedLight.indirectDiffuse *= shut; reflectedLight.indirectSpecular *= shut * 0.6;`)},e.customProgramCacheKey=()=>`dirt`,e}(pS(`ground`,.93,0xffffff,1.35),function(e,t,n){let r=p6?26:51.2,i=Math.round(e.hx*2*r),a=Math.round(e.hz*2*r),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`),c=t=>(t+e.hx)*r,l=t=>(t+e.hz)*r;s.fillStyle=`#808080`,s.fillRect(0,0,i,a);let u=(e,t,n,i,a)=>{let o=s.createRadialGradient(c(e),l(t),0,c(e),l(t),n*r);o.addColorStop(0,`rgba(${i},${a})`),o.addColorStop(1,`rgba(${i},0)`),s.fillStyle=o,s.fillRect(c(e-n),l(t-n),2*n*r,2*n*r)};for(let t=0;t<90;t++)u((n()*2-1)*e.hx,(n()*2-1)*e.hz,1+n()*3.4,n()<.5?`176,150,128`:`92,84,84`,.2+n()*.24);s.lineCap=s.lineJoin=`round`;let d=(e,t,n,i)=>{s.save(),s.strokeStyle=n,s.lineWidth=t*r,s.shadowColor=n,s.shadowBlur=i*r,s.beginPath(),e.forEach(([t,n],r)=>{if(!r)s.moveTo(c(t),l(n));else{let[i,a]=e[r-1];s.quadraticCurveTo(c(i),l(a*.4+n*.6),c(t),l(n))}}),s.stroke(),s.restore()};for(let e of[1,-1]){d([[-18*e,13*e],[-9*e,7*e],[-2.4*e,3.4*e],[3*e,2.6*e],[10*e,3.4*e],[18*e,0]],.9,`rgba(190,166,146,.3)`,.7),d([[-2*e,15*e],[-2*e,6*e],[-3.4*e,0],[-9*e,-3.6*e],[-18*e,-7*e]],.8,`rgba(186,160,140,.28)`,.7);for(let t of[0,1.05])d([[-19.5*e,(11.4+t)*e],[-8*e,(12.6+t)*e],[2*e,(13.6+t)*e],[19.5*e,(12.2+t)*e]],.13,`rgba(78,66,62,.42)`,.08)}for(let e=0;e<5200;e++){s.fillStyle=`rgba(${n()<.5?`66,56,54`:`206,190,174`},${.2+n()*.35})`;let e=.6+n()*1.5;s.fillRect(n()*i,n()*a,e,e)}s.strokeStyle=`rgba(60,48,46,.34)`,s.lineWidth=1;for(let e=0;e<130;e++){let e=n()*i,t=n()*a,r=n()*6.28;s.beginPath(),s.moveTo(e,t);for(let i=0;i<7;i++)r+=(n()-.5)*1.6,e+=Math.cos(r)*11,t+=Math.sin(r)*11,s.lineTo(e,t);s.stroke()}for(let[e,n]of[[.75,.5],[.22,.62]])for(let i of t)s.save(),s.shadowColor=`rgba(18,12,14,${n})`,s.shadowBlur=e*r*1.6,s.fillStyle=`rgba(18,12,14,${n})`,i.round?(s.beginPath(),s.arc(c(i.x),l(i.z),i.hx*.62*r,0,7),s.fill()):s.fillRect(c(i.x-i.hx+.03),l(i.z-i.hz+.03),(i.hx*2-.06)*r,(i.hz*2-.06)*r),s.restore();for(let[e,t,n,o,c,l]of[[0,0,0,r,i,r],[0,a,0,a-r,i,-r],[0,0,r,0,r,a],[i,0,i-r,0,-r,a]]){let r=s.createLinearGradient(e,t,n,o);r.addColorStop(0,`rgba(24,16,16,.66)`),r.addColorStop(.35,`rgba(24,16,16,.2)`),r.addColorStop(1,`rgba(24,16,16,0)`),s.fillStyle=r,s.fillRect(e,t,c,l)}let f=new ru(o);return f.flipY=!1,f.anisotropy=p6?2:4,f}(a2,s2.map(e=>({...e,round:e.kind===`carton`&&e.hx>.75})),iC(23)),new H(n,r)),u=pS(`grass`,.97),d=new yf(n*2,r*2),f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,f.getX(e)*n*2/7,f.getY(e)*r*2/7);let p=X(d,l);p.rotation.x=-Math.PI/2,p.castShadow=!1,e.add(p);let m=(e,t)=>{let n=Math.min(Math.hypot(e*.85,t),Math.hypot(e-gw.x,t-gw.z)+14);return hn.smoothstep(n,30,130)*(9+8*Math.sin(e*.031+1)*Math.cos(t*.027)+4*Math.sin(e*.07+t*.05))-.03},h=new yf(400,400,100,100).rotateX(-Math.PI/2),g=h.attributes.position,_=h.attributes.uv;for(let e=0;e<g.count;e++)g.setY(e,m(g.getX(e),g.getZ(e))),_.setXY(e,g.getX(e)/9,g.getZ(e)/9);h.computeVertexNormals();let v=X(h,u);v.castShadow=!1,e.add(v),function(e,t,n){let r=iC(7),i=[];for(let e=0;e<46;e++){let e=r()*6.28,t=r()*2-1,n=Math.cbrt(r()),a=Math.sqrt(1-t*t),o=new U(Math.cos(e)*a*1.9*n,4.3+t*1.7*n,Math.sin(e)*a*1.9*n),s=new yf(1.9,1.9).rotateX(r()*3).rotateY(r()*6.28).translate(o.x,o.y,o.z),c=s.attributes.normal,l=o.clone().sub(new U(0,3.6,0)).normalize();for(let e=0;e<4;e++)c.setXYZ(e,l.x,l.y,l.z);i.push(s)}let a=[],o=new fr,s=new gn;for(let e=0;e<80;e++){let e=r()*6.283,i=38+r()*r()*70,c=Math.cos(e)*i*1.15,l=Math.sin(e)*i,u=.9+r()*.9;!n(c,l,3)||Math.abs(c)<15&&l<-34&&l>-96||a.push(o.clone().compose(new U(c,t(c,l)-.1,l),s.setFromAxisAngle(new U(0,1,0),r()*6.28),new U(u,u*(.9+r()*.35),u)))}let c=new el(_b(i),gS(`leaf`,.014),a.length),l=new el(new uu(.09,.19,4.2,9).translate(0,2.1,0),_S(6705727,2),a.length);a.forEach((e,t)=>{c.setMatrixAt(t,e),l.setMatrixAt(t,e)}),e.add(c,l);let u=_b([0,1.05,2.1].map(e=>new yf(.6,.42).translate(0,.2,0).rotateY(e))),d=u.attributes.normal;for(let e=0;e<d.count;e++)d.setXYZ(e,0,1,0);let f=[],{hx:p,hz:m}=a2;for(let e=0;e<170;e++){let e=r()<.5?-1:1;f.push(r()<.55?[(r()*2-1)*p,e*(m-.1-r()*.25)]:[e*(p-.1-r()*.25),(r()*2-1)*m])}for(let e of s2)for(let t=0;t<5;t++){let t=r()<.5?-1:1;f.push(r()<.5?[e.x+(r()*2-1)*e.hx,e.z+t*(e.hz+.06)]:[e.x+t*(e.hx+.06),e.z+(r()*2-1)*e.hz])}for(let e=0;e<(p6?400:900);e++){let e=r()*6.283,t=17+r()*30,n=Math.cos(e)*t*1.2,i=Math.sin(e)*t;(Math.abs(n)>p+.4||Math.abs(i)>m+.4)&&f.push([n,i])}for(let e=0;e<160;e++)f.push([gw.x+(r()*2-1)*9,gw.z+(r()*2-1)*9]);let h=f.filter(([e,t])=>Math.hypot(e-gw.x,t-gw.z)>3.4&&!(e>gw.x&&e<gw.x+9&&Math.abs(t-gw.z)<2.9)),g=new el(u,gS(`tuft`,.16),h.length);h.forEach(([e,n],i)=>{let a=.5+r()*.8;g.setMatrixAt(i,o.compose(new U(e,Math.abs(e)<p&&Math.abs(n)<m?0:t(e,n),n),s.setFromAxisAngle(new U(0,1,0),r()*6.28),new U(a,a,a)))}),g.receiveShadow=!0,e.add(g)}(e,m,function(e,t,n){let{hx:r,hz:i}=a2,a=iC(19),o=new U(0,1,0),s=new fr,c=new gn,l=(e,n,r,i,a=0)=>s.clone().compose(new U(e,t(e,n)+a,n),c.setFromAxisAngle(o,i),new U(r,r,r)),u=new hi,d=[[6,-25.5,0,xS,0xc09a6e],[29,8,-Math.PI/2,fC,0x9fb0a0],[-10,26,Math.PI,xS,0xb58a62],[-32,2,Math.PI/2,fC,0xb9a27c]];for(let[e,n,r,i,a]of d){let o=yC(i,a);o.position.set(e,t(e,n),n),o.rotation.y=r,u.add(o)}let f=[...d.map(([e,t])=>[e,t,6.2]),[-27,-21.5,4],[n.x,n.z,11]],p=(e,t,n)=>(Math.abs(e)>r+n||Math.abs(t)>i+n)&&f.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5);for(let[e,t,n]of[[-21.6,-17.4,.8],[21.8,17.6,.8],[22,-18,-.6]]){let r=xC();r.position.set(e,0,t),r.rotation.y=n,u.add(r)}for(let[e,n]of[[-26,15],[15,23],[26,-19],[-16,-24],[35,23]]){let r=bC();r.position.set(e,t(e,n),n),r.rotation.y=Math.atan2(-e,-n),u.add(r)}let m=rC(u);for(let e of m.children)e.castShadow=!1;e.add(m);let h=[],g=[],_=[];for(let e=-6;e<=6;e++)for(let n=-7;n<=6;n++){let r=e*11.2,i=n*9.2;if(Math.hypot(r,i)>62||![[-1,-1],[1,-1],[1,1],[-1,1],[0,0]].every(([e,t])=>p(r+e*10/2,i+t*8/2,1.2))||a()<.12)continue;let o=a(),s=new W().setHSL(.13+(1-o)*.1,.62,.62-(1-o)*.1),c=new yf(10,8,4,4).rotateX(-Math.PI/2).translate(r,0,i),u=c.attributes.position;for(let e=0;e<u.count;e++)u.setY(e,t(u.getX(e),u.getZ(e))+.035);_.push(c);for(let e=-4.6;e<4.8;e+=p6?1.1:.75)for(let t=-3.6;t<3.8;t+=p6?1.2:.85)h.push(l(r+e+(a()-.5)*.3,i+t+(a()-.5)*.3,.85+a()*.3,a()*6.28)),g.push(s.clone().multiplyScalar(.88+a()*.24))}let v=X(_b(_),hS(4999732,.12));v.castShadow=!1,e.add(v);let y=_b([0,1.57].map(e=>new yf(1.05,.95).translate(0,.45,0).rotateY(e))),b=y.attributes.normal;for(let e=0;e<b.count;e++)b.setXYZ(e,0,1,0);let x=new el(y,gS(`rice`,.09),h.length);h.forEach((e,t)=>{x.setMatrixAt(t,e),x.setColorAt(t,g[t])}),e.add(x);let S=(e,t,n,r)=>{let i=[];for(let o=0;i.length<e&&o<4e3;o++){let e=a()*6.283,o=t+a()*(n-t),s=Math.cos(e)*o*1.12,c=Math.sin(e)*o;p(s,c,r)&&i.every(([e,t])=>Math.hypot(e-s,t-c)>r)&&i.push([s,c])}return i},C=(t,n,r,i,o=!1)=>{let s=n.map(([e,t])=>l(e,t,r+a()*(i-r),a()*6.28,-.08));for(let[n,r]of t){let t=new el(n,r,s.length);s.forEach((e,n)=>t.setMatrixAt(n,e)),t.castShadow=o,e.add(t)}},w=_S(8810586,9),T=gS(`palm`,.035),E=new Su([[0,0,0],[.25,2,0],[.75,4.6,0],[1.4,7.2,0]].map(e=>new U(...e))),D=new U(1.4,7.2,0),O=(e,t,n,r,i,o)=>_b(Array.from({length:e},(e,s)=>{let c=i();return CC(SC(new yf(t,n,7,2).translate(t/2,0,0).rotateX(-Math.PI/2),(e,n,i)=>{let a=e/t;return[e*Math.cos(c)*(1-.18*a),e*Math.sin(c)-r*t*a*a-Math.abs(i)*.35,i]}).rotateY(s*2.39996+a()*.3).translate(o.x,o.y,o.z),o.clone().setY(o.y-1.2))})),k=_b([0,1,2,3,4].map(e=>new Sf(.15,10,8).translate(D.x+Math.cos(e*1.26)*.24,6.92-e%2*.1,Math.sin(e*1.26)*.24)));C([[new wf(E,14,.15,9),w],[O(17,3.1,1.5,.55,()=>.05+a()*.95,D),T],[k,hS(8358458,.7)]],[[-22.4,-10],[22.6,3],[-22.6,11],[13,-19],[-3,19.4],[22.5,-9],...S(26,25,56,2.6)],.85,1.2,!0);let A=new U(0,9.4,0);C([[new uu(.17,.26,9.4,10).translate(0,4.7,0),_S(6642256,5)],[O(34,1.5,1.35,.12,()=>-.7+a()*2.1,A),T]],S(22,30,78,3),.85,1.25);let j=_b(Array.from({length:8},(e,t)=>{let n=.75+a()*.6,r=1.7+a()*.5;return CC(SC(new yf(.62,r,2,6).translate(0,r/2,0),(e,t)=>{let i=t/r;return[e,t*Math.sin(n)-.42*r*i*i-Math.abs(e)*.25,t*Math.cos(n)]}).rotateY(t*2.4).translate(0,1.55,0),new U(0,.8,0))}));return C([[new uu(.09,.14,1.7,9).translate(0,.85,0),hS(9083482,.8)],[j,gS(`banana`,.05)]],[[-21.3,1.6],[-21.9,3.2],[21.4,-4.5],[21.9,-6],[2,17.6],[3.4,18.2],[-13,-17.7],[15.6,17.6],[-21.4,-14.5],[21.5,14],...S(26,23,40,1.4)],.85,1.35,!0),p}(e,m,gw));let y=new hi;y.add(function(){let{hx:e,hz:t}=a2,n=q.fence,r=new hi,i=iC(77),a=[0xffffff,0xd9b39c,0xb9c7c9].map(e=>mS(SS,e)),o=(e,t,o,s,c)=>{let l=new hi,u=Math.round(e/2);l.position.set(t,0,o),l.rotation.y=s;for(let t=0;t<u;t++){let r=-e/2+e/u*(t+.5),o=i()<.38,s=n-i()*.08;l.add(X(eC(e/u,s,o?.03:.07,o?1.5:1.1),o?a[i()*3|0]:bS,r,s/2,.05))}for(let t=0;t<=u;t++)l.add(X(new uu(.06,.07,n+.16,8),ES,-e/2+e/u*t,(n+.16)/2,.1));for(let t of[.35,n-.22])l.add(X(new uu(.03,.03,e,8).rotateZ(Math.PI/2),bS,0,t,-.02));for(let[e,t]of c)t.position.set(e,.86,-.06),t.rotation.y=Math.PI,l.add(t);r.add(l)};o(e*2+.3,0,t+.12,0,[[4,tC(1.9,.9,`#f4ecd4`,`#c02a20`,[`ห้ามฉี่ตรงนี้`,`ฝ่าฝืนปรับ ๕๐๐ บาท`],`#1f3f7a`)],[-15.6,tC(1.7,.8,`#1f6f4a`,`#fff3d0`,[`รับซ่อมปั๊มน้ำ`,`ช่างน้อย ท้ายซอย`],`#ffd84a`)]]),o(e*2+.3,0,-t-.12,Math.PI,[[3,tC(2.1,.9,`#7a1f6a`,`#ffe14a`,[`คืนนี้มีหมอลำ`,`ลานวัดใจ เข้าชมฟรี`],`#ffffff`)],[-15.6,tC(1.7,.8,`#f4ecd4`,`#1f3f7a`,[`ขายข้าวหลาม`,`หวานมัน ๓ กระบอกร้อย`],`#c02a20`)]]),o(t*2,-e-.12,0,-Math.PI/2,[[-7,tC(1.7,.8,`#1f5f9a`,`#ffffff`,[`ฉี่ตรงนี้ได้`,`เชิญตามสบาย`],`#ffd84a`)]]),o(t*2,e+.12,0,Math.PI/2,[[-7,tC(1.7,.8,`#1f5f9a`,`#ffffff`,[`ฉี่ตรงนี้ได้`,`เชิญตามสบาย`],`#ffd84a`)]]);let s=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n,r])=>[n*(e+.25),r*(t+.25)]);for(let e of[-7,7])for(let n of[-1,1])s.push([e,n*(t+.25)]);for(let[e,t]of s)r.add(X(new uu(.045,.065,5,8),bS,e,2.5,t));return r}()),e.add(function(){let{hx:e,hz:t}=a2,n=e+.25,r=t+.25,i=[[-n,-r,n,r],[-n,r,n,-r],[-7,-r,-7,r],[7,-r,7,r]],a=[],o=[],s=[],c=new fr,l=new U(0,1,0),u=new gn,d=new U(1,1,1);i.forEach(([e,t,n,r],i)=>{let f=Math.hypot(n-e,r-t),p=Math.round(f/.36),m=a=>new U(e+(n-e)*a,4.9-.045*i-f*.13*a*(1-a),t+(r-t)*a);u.setFromAxisAngle(l,-Math.atan2(r-t,n-e));for(let e=0;e<p;e++){let t=m(e/p),n=m((e+1)/p),r=t.clone().lerp(n,.5);s.push(...t.toArray(),...n.toArray()),(e%6==3?o:a).push(c.clone().compose(r,u,d))}});let f=new el(new So().setAttribute(`position`,new so([-.14,0,0,0,-.34,.03,.14,0,0],3)).setAttribute(`normal`,new so([0,0,1,0,0,1,0,0,1],3)),new sp({roughness:.85,side:2}),a.length),p=new el(new Sf(.055,7,5).translate(0,-.08,0),new sp({color:0xfff0c0,emissive:0xffc860,emissiveIntensity:.9}),o.length),m=[0xe03a3a,0xf5c02a,3121226,0xe86aa8,0xf07c28,3582168,9064384].map(e=>new W(e));a.forEach((e,t)=>{f.setMatrixAt(t,e),f.setColorAt(t,m[t%m.length])}),o.forEach((e,t)=>p.setMatrixAt(t,e)),f.castShadow=!0;let h=new hi;return h.add(f,p,new yl(new So().setAttribute(`position`,new so(s,3)),new sl({color:3813416}))),h}(),function(){let e=new hi,t=iC(91),{hx:n,hz:r}=a2,i=new fr,a=new gn,o=new Sr,s=new U,c=new U,l=new W,u=()=>{for(;;){let e=t()<.45,i=(t()*2-1)*(n-.2),a=e?Math.sign(t()-.5)*(r-.2-t()*t()*3):(t()*2-1)*(r-.2);if(!s2.some(e=>Math.abs(i-e.x)<e.hx&&Math.abs(a-e.z)<e.hz))return s.set(i,0,a)}},d=new vf(1,0),f=p6?260:620,p=new el(d,new sp({roughness:.95}),f);for(let e=0;e<f;e++){let n=.007+t()**3*.022;u().y=n*.25,p.setMatrixAt(e,i.compose(s,a.setFromEuler(o.set(t()*6,t()*6,t()*6)),c.set(n*(1+t()),n*.75,n*(1+t()*.6)))),p.setColorAt(e,l.setHSL(.04+t()*.04,.3*t()+.12,.2+t()*.26))}let m=new So().setAttribute(`position`,new so([-1,0,0,-.2,.16,.42,1,.1,0,-.2,.16,-.42],3)).setIndex([0,1,2,0,2,3]);m.computeVertexNormals();let h=p6?140:340,g=new el(m,new sp({roughness:.8,side:2}),h);for(let e=0;e<h;e++){let n=.035+t()*.05;u().y=.006,g.setMatrixAt(e,i.compose(s,a.setFromEuler(o.set((t()-.5)*.5,t()*6.28,(t()-.5)*.5)),c.set(n,n,n))),g.setColorAt(e,l.setHSL(.06+t()*.07,.45+t()*.25,.18+t()*.22))}return p.receiveShadow=g.receiveShadow=!0,e.add(p,g),e}()),s2.forEach((e,t)=>y.add(function(e,t){let n=function(e,t){let n=e.hx*2,r=e.hz*2,i=n>=r,a=i?n:r,o=i?r:n,s=e.z>0||e.z===0&&e.x>0,c=Math.abs(e.z)>9,l;if(e.kind===`stall`)l=t===0?function(e,t,n){let r=new hi,i=[6265482,0xc4823a,5210024].map(e=>mS(yS,e));r.add(X(eC(e-.12,t-.1,n-.12,1.6,!0),ES,0,(t-.1)/2,0),X(eC(e,.18,n,2),mS(yS,7166536),0,.09,0));let a=gC(n,e,.55,fC);a.rotation.y=Math.PI/2,a.position.y=t-.12,r.add(a);for(let i of[-1,1]){let a=X(new xf(new ld([new H(-e/2,0),new H(e/2,0),new H(0,.5)])),ES,0,t-.12,i*(n/2-.08));a.rotation.y=i>0?0:Math.PI,r.add(a)}for(let t of[1,-1])[-1.35,0,1.35].forEach((n,a)=>{let o=new hi;o.add(X(new su(1,2,.05),TS,0,1,-.02),X(eC(.88,1.72,.05,1.5,!0),i[a],0,1.05,.02));for(let e of[.42,1.68])o.add(X(new su(.82,.07,.03),ES,0,e,.055));o.add(X(new Sf(.035,12,10),CS,.33,1,.075)),o.position.set(t*(e/2-.06),.05,n),o.rotation.y=t*Math.PI/2,r.add(o)});for(let e of[1,-1]){let t=tC(1.3,.5,`#f0e4c4`,`#b3261e`,[`สุขา`,`ครั้งละ ๓ บาท`],`#1f3f7a`);t.position.set(0,1.85,e*(n/2-.04)),e<0&&(t.rotation.y=Math.PI),r.add(t)}return r}(n,e.h,r):i?function(e,t,n,r,i,a){let o=new hi,s=iC(a);o.add(X(eC(e-.1,.88,n-.1,1.1),bS,0,.44,0),X(eC(e,.07,n,1.2),ES,0,.88,0),X(eC(e-.2,t-.88-.1,.12,1.2,!0),ES,0,(t+.88)/2,0));for(let r of[-1,1]){o.add(X(eC(.08,t-.88,n-.3,1.1),bS,r*(e/2-.09),(t+.88)/2-.05,0));for(let i of[-1,1])o.add(X(new uu(.05,.055,t,8),ES,r*(e/2-.06),t/2,i*(n/2-.06)))}let c=gC(e,n,.42,SS,.34);c.position.y=t-.1,o.add(c);for(let a of[-1,1]){o.add(X(eC(e-.25,.04,.34,1),ES,0,1.36,a*.22));for(let t of[.915,1.38])for(let n=-e/2+.28;n<e/2-.25;){let r=[`box`,`can`,`bottle`,`box`,`can`][s()*5|0],i=r===`box`?.12+s()*.08:r===`can`?.1:.088,c=uC(r,i,r===`box`?.17+s()*.15:r===`can`?.12+s()*.05:.22,s()*64|0);for(let r=1+(s()*4|0);r>0&&n<e/2-.25;r--){for(let e=0;e<(s()<.7?2:1);e++){let r=X(c,lC,n+i/2,t,a*(.16+e*.14+(t<1?.12:0)));r.rotation.y=(a>0?0:Math.PI)+(s()-.5)*.3,o.add(r)}n+=i+.012}n+=.03}for(let t=0;t<11;t++){let r=s()*64|0;for(let i=0;i<3;i++){let c=X(uC(`bag`,.19,.19,r),lC,-e/2+.36+t*((e-.72)/10),1.9-i*.165,a*(n/2-.12));c.rotation.set(a*.08,(a>0?0:Math.PI)+(s()-.5)*.25,(s()-.5)*.1),o.add(c)}}let c=tC(2.6,.5,i,`#fff3d0`,r,`#ffd84a`);c.position.set(0,t-.02,a*(n/2+.2)),a<0&&(c.rotation.y=Math.PI),o.add(c);let l=tC(.8,.5,`#f6efdc`,`#c02a20`,[`น้ำเปล่า`,`ขวดละ ๗ บาท`],`#1d5fa0`);l.position.set(a*1.2,.5,a*(n/2-.03)),a<0&&(l.rotation.y=Math.PI),o.add(l)}return o}(a,e.h,o,s?c?[`ปาโป่งป้าแจ๋ว`,`สามลูกยี่สิบ`]:[`ร้านลุงหมาย`,`กาแฟโบราณ ข้าวแกง`]:c?[`ส้มตำเจ๊นก`,`ไก่ย่าง ข้าวเหนียว`]:[`ร้านเจ๊ติ๋ม`,`ของชำ น้ำแข็ง`],c?s?`#7a1f6a`:`#1f6f4a`:s?`#1f5f9a`:`#b3261e`,11+t):_C(a,e.h,o,s?[`ฉี่พุ่งซาวด์`,`รับงานทั่วราชอาณาจักร`]:[`หมอลำซิ่ง`,`คณะฉี่กระจาย`],s?2060208:0xb32a50);else if(e.kind===`bench`)l=function(e,t,n,r){let i=new hi,a=iC(r),o=mS(yS,8215616);i.add(X(eC(e,.04,n,.9,!0),bS,0,t-.02,0));for(let r of[-1,1])i.add(X(new uu(.035,.035,e,8).rotateZ(Math.PI/2),bS,0,t-.07,r*(n/2-.05)));for(let r of[-1,0,1])for(let a of[-1,1])i.add(X(new uu(.035,.04,t-.04,8),bS,r*(e/2-.07),(t-.04)/2,a*(n/2-.05)));for(let t=0;t<3;t++)for(let r=0;r<Math.floor(e/.13)-2;r++){let s=.052+a()*.014,c=X(new uu(s,s,n-.12+a()*.06,9).rotateX(Math.PI/2),o,-e/2+.2+r*.13+t%2*.06,.06+t*.115,(a()-.5)*.03);i.add(c)}return i}(a,e.h,o,31+t);else if(e.kind===`carton`)l=e.hx>.75?vC(e.hx,e.h):function(e,t,n){let r=new hi,i=iC(n),a=t/3,o=hS(4858896,.12),s=hS(1862202,.12);for(let t=0;t<3;t++)for(let n of[-1,1]){let c=aC[[0,1,3,2,6][i()*5|0]],l=new hi,u=e/2-.02,d=a-.09;l.add(X(new su(u,d,e-.03),c,0,d/2,0));for(let t of[.3,.68]){for(let n of[-1,1])for(let r=-2;r<=2;r++)l.add(X(new su(.012,d*.24,e*.14),TS,u/2*n,d*t,r*e*.18));for(let n of[-1,1])for(let r=-1;r<=1;r++)l.add(X(new su(u*.22,d*.24,.012),TS,r*u*.3,d*t,n*(e/2-.015)))}for(let n=0;n<3;n++)for(let r=0;r<6;r++){let i=(n-1)*u*.3,a=(r-2.5)*e*.155;l.add(X(new uu(.017,.036,.1,8),r%2?o:s,i,d+.035,a)),t===2&&l.add(X(new uu(.021,.021,.014,8),aC[1],i,d+.09,a))}l.position.set(e/4*n,t*a,0);let f=new hi;f.add(l),f.rotation.y=t%2?Math.PI/2:0,r.add(f)}return r}(n,e.h,51+t);else return null;!i&&t&&(l.rotation.y=Math.PI/2);let u=new hi;return u.position.set(e.x,0,e.z),u.add(l),u}(e,t);if(n)return n;let r=new hi;r.position.set(e.x,0,e.z);let i=e.hx*2,a=e.hz*2,o=(e,t,n,i,a)=>{let o=X(e,t,n,i,a);return r.add(o),o};if(e.kind===`straw`)r.add(function(e,t,n,r){let i=new hi,a=iC(r*131+7),o=e*2/3,s=n/3,c=t/2,l=new Sr,u=new fr,d=new gn,f=new U(1,1,1),p=[],m=[];for(let e=0;e<2;e++){let t=e?-1:1;[[-s/2,-s,0],[s,-s/2,1],[s/2,s,0],[-s,s/2,1]].forEach(([n,i,h],g)=>{u.compose(new U(n*t+(a()-.5)*.03,c*(e+.5),i+(a()-.5)*.03),d.setFromEuler(l.set((a()-.5)*.02,h*Math.PI/2+(a()-.5)*.07,(a()-.5)*.02)),f);let _=[-o*.24,o*.24];p.push(mw(o-.015,c+.012,s-.012,_,r+e*4+g).applyMatrix4(u));for(let e of _)m.push(hw(c-.014,s-.038).translate(e,0,0).applyMatrix4(u))})}p.push(mw(s,c,s,[],r+9).translate(0,c*1.5-.035,0));let h=[],g=[],_=[],v=[],y=[],b=new U,x=new U,S=new U(0,1,0);for(let r=0;r<330;r++){let i=a()*6.283,o=new U(Math.cos(i),0,Math.sin(i)),s=Math.min(e/2/Math.abs(o.x||1e-6),n/2/Math.abs(o.z||1e-6)),l=r%3==0,u=.09+a()*.17,d=l?o.clone().multiplyScalar(s+.02+a()*a()*.42).setY(.008+a()*.012):r%3==1?o.clone().multiplyScalar(s*Math.sqrt(a())).setY(t-.004):o.clone().multiplyScalar(s-.025).setY(c*(a()<.5?1:2)-.02-a()*.03),f=a()*6.283;b.set(Math.cos(f),l?.03:a()*.3,Math.sin(f)),r%3==2&&b.addScaledVector(o,1.3).setY((a()-.65)*1.1),b.normalize(),x.crossVectors(b,S).normalize().multiplyScalar(.0035+a()*.0025);let p=d.clone().addScaledVector(b,u),m=h.length/3,C=.9+a()*.5;for(let e of[0,1])[d.clone().add(x),d.clone().sub(x),p].forEach((t,n)=>{h.push(t.x,t.y,t.z),g.push(0,e?-1:1,0),_.push(i+(n===2?u:0),i+(n===1?.01:0)),y.push(C*1.5,C*1.42,C*1.2)}),v.push(m+e*3,m+e*3+(e?1:2),m+e*3+(e?2:1))}let C=new So().setAttribute(`position`,new so(h,3)).setAttribute(`normal`,new so(g,3)).setAttribute(`uv`,new so(_,2)).setIndex(v);return p.push(pw(C,e=>y.slice(e*3,e*3+3))),i.add(X(_b(p),dw),X(_b(m),fw)),i}(i,e.h,a,40+t));else{let t=Math.sign(e.z);o(eC(i,e.h-.16,a-.1,2.4),vS,0,(e.h-.16)/2,t*.05);for(let t of[-1,1])o(eC(i,.16,.12,2.4),vS,0,e.h-.08,t*(a/2-.06));for(let t of[-1,1])o(eC(.12,.16,a,2.4),vS,t*(i/2-.06),e.h-.08,0);o(new yf(i-.24,a-.24).rotateX(-Math.PI/2),hS(4016709,.12),0,e.h-.07,0);let n=o(new uu(.025,.025,i-.3,10),wS,0,e.h+.28,t*(a/2+.02));n.rotation.z=Math.PI/2;for(let n=0;n<5;n++){let r=-i/2+i/5*(n+.5);o(new uu(.018,.018,.22,10).rotateX(Math.PI/2),CS,r,e.h+.28,t*(a/2-.09)),o(new uu(.016,.016,.09,10),CS,r,e.h+.24,t*(a/2-.19)),o(new su(.09,.015,.02),wS,r,e.h+.34,t*(a/2-.1))}}return r}(e,t)));for(let e=0;e<4;e++)y.add(Cw(-n+.05,2.6+e*1.3,Math.PI/2),Cw(n-.05,-2.6-e*1.3,-Math.PI/2));e.add(rC(y));let b=new hi,x=mS(SS,0xb9c4c0);b.add(X(new uu(2.1,2.1,2.7,32),x,0,9.4,0),X(new du(2.3,1,32),mS(SS,10128e3),0,11.2,0),X(new uu(2.4,2.4,.12,32),wS,0,8,0));for(let e=0;e<4;e++){let t=Math.PI/4+e*Math.PI/2,n=X(new uu(.09,.11,8.1,8),wS,Math.cos(t)*1.9,4,Math.sin(t)*1.9);n.rotation.set(Math.sin(t)*-.06,0,Math.cos(t)*.06),b.add(n);for(let e of[2,5]){let n=X(new uu(.03,.03,2.75,6).rotateZ(Math.PI/2),wS,Math.cos(t+Math.PI/4)*1.4,e,Math.sin(t+Math.PI/4)*1.4);n.rotation.y=-(t+Math.PI/4)+Math.PI/2,b.add(n)}}b.position.set(-27,0,-21.5),e.add(rC(b)),e.add(function(e){let t=new hi;t.position.copy(e),t.add(X(eC(11.4,.2,5.4,1.4),yS,3,-.1,0));for(let e=0;e<24;e++)t.add(X(new uu(.20500000000000002,.20500000000000002,2.5,10),aC[[5,7][e%2]],-4.2+8.4/24*(e+.5),1.25,-4.4));let n=tC(6.888,1.35,`#1c2f7a`,`#ffe14a`,[`งานประจำปี`,`บ้านหนองฉี่พุ่ง`],`#ff9ad8`);n.position.set(0,2.65,-4.16),t.add(n,X(new su(7.056,1.45,.1),TS,0,2.65,-4.23));for(let e=0;e<34;e++)for(let n of[-1,1])t.add(X(new Sf(.05,7,5),oC[e%5],-3.528+7.056*e/33,2.65+n*.76,-4.140000000000001));for(let e of[-1,1]){let n=_C(3.2,2.4,1.2,e<0?[`หมอลำซิ่ง`,`คณะฉี่กระจาย`]:[`ฉี่พุ่งซาวด์`,`เสียงดีทั้งตำบล`],e<0?0xb32a50:2060208);n.position.set(e*5.6,0,-3.7),n.rotation.y=-e*.42,t.add(n)}return rC(t)}(gw));let S=Array.from({length:q.bottlesActive},()=>{let t=new hi,n=Sw(!1),r=Sw(!0);n.scale.setScalar(1.5),r.scale.setScalar(1.35);let i=new nc(new bf(.34,.4,40),new ds({color:9426687,transparent:!0,opacity:.75,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.02,t.add(n,r,i),e.add(t),{g:t,small:n,big:r}});return{lightAt(e){c.position.copy(e).add(u9),c.target.position.copy(e),i.position.copy(e)},puddles:function(e){let{hx:t,hz:n}=a2,r=new Uint8Array(h2*g2*4).fill(255),i=new Float32Array(h2*g2);for(let e=3;e<r.length;e+=4)r[e]=0;let a=new hc(r,h2,g2,T);a.minFilter=a.magFilter=s;let o=Array.from({length:32},()=>new sr(0,0,-99,0)),c={map:{value:a},grid:{value:new H(h2,g2)},edge:{value:q.slipAt},time:{value:0},rings:{value:o}},l=`uniform mat4 textureMatrix; varying vec2 vUv; varying vec3 vW; varying vec4 vR;
    void main(){ vUv = vec2(uv.x, 1.0 - uv.y); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = textureMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * viewMatrix * w; }`,u=`
    uniform sampler2D map; uniform vec2 grid; uniform float edge, time; varying vec2 vUv; varying vec3 vW; varying vec4 vR;
    // เกลี่ยตารางด้วยเส้นโค้ง ขอบแอ่งจึงไม่เป็นเหลี่ยมตามช่อง
    vec4 smoothMap(vec2 uv){
      vec2 p = uv * grid - 0.5, f = fract(p); p -= f;
      vec2 f2 = f * f, f3 = f2 * f, w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3;
      vec2 a = w0 + w1, b = w2 + w3, pa = (p - 0.5 + w1 / a) / grid, pb = (p + 1.5 + w3 / b) / grid;
      return (texture2D(map, vec2(pa.x, pa.y)) * a.x + texture2D(map, vec2(pb.x, pa.y)) * b.x) * a.y + (texture2D(map, vec2(pa.x, pb.y)) * a.x + texture2D(map, vec2(pb.x, pb.y)) * b.x) * b.y;
    }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
    float rough(vec2 w){ return noise(w * 3.1) * 0.5 + noise(w * 8.3) * 0.32 + noise(w * 21.0) * 0.18 - 0.5; } // พื้นไม่เรียบ น้ำจึงขังเป็นรูปอิสระ
    float level(vec2 off){
      vec2 w = vW.xz + off, bend = vec2(noise(w * 1.7) + noise(w * 5.3) * 0.45, noise(w.yx * 1.7 + 9.0) + noise(w.yx * 5.3 + 4.0) * 0.45) - 0.72;
      float v = smoothMap(vUv + (off + bend * 0.34) / (grid * ${q.cell.toFixed(3)})).a;
      float fleck = smoothstep(0.7, 0.8, noise(w * 11.0 + 3.0)) * smoothstep(0.04, 0.16, v) * 0.34; // หยดกระเซ็นรอบแอ่ง
      return max(v + rough(w) * 0.3 * smoothstep(0.03, 0.3, v) * (1.0 - smoothstep(0.5, 1.0, v)), fleck);
    }
    float pool(float v){ return smoothstep(edge - 0.1, edge - 0.01, v); }`,d=new ap({uniforms:{...c,textureMatrix:{value:new fr}},vertexShader:l,toneMapped:!1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:5,blendSrc:208,blendDst:200,fragmentShader:`${u}
      void main(){
        float v = level(vec2(0.0));
        float damp = smoothstep(0.03, 0.26, v), p = pool(v);
        if (damp < 0.01) discard;
        vec4 m = smoothMap(vUv);
        vec3 tint = mix(vec3(1.0), pow(m.rgb, vec3(1.0 / 2.2)), 0.2 + 0.32 * smoothstep(edge, 1.0, v));
        vec3 c = mix(vec3(1.0), vec3(0.66, 0.64, 0.61), damp);
        c = mix(c, tint * mix(0.72, 0.62, smoothstep(edge, 1.0, v)), p);
        c *= 1.0 - 0.16 * p * (1.0 - smoothstep(edge - 0.02, edge + 0.07, v)); // ขอบน้ำโค้งขึ้น เห็นเป็นเส้นเข้มบาง
        gl_FragColor = vec4(c, 1.0);
      }`}),f=new yf(t*2,n*2),p=new nc(f,d),m=new wC(f,{textureWidth:960,textureHeight:540,multisample:0,clipBias:.002,shader:{name:`puddle`,uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:l,fragmentShader:`${u}
        uniform sampler2D tDiffuse; uniform vec4 rings[32];
        void main(){
          float v = level(vec2(0.0)), p = pool(v);
          if (p < 0.01) discard;
          // ผิวน้ำ: ราบกลางแอ่ง โค้งที่ขอบ มีวงคลื่นตรงที่หยดตก
          float s = 0.025, hx1 = pool(level(vec2(s, 0.0))) - p, hz1 = pool(level(vec2(0.0, s))) - p;
          vec2 slope = vec2(hx1, hz1) * 0.3;
          slope += (vec2(noise(vW.xz * 5.0 + time * 0.35), noise(vW.zx * 5.0 - time * 0.3)) - 0.5) * 0.014;
          float foam = 0.0;
          for (int i = 0; i < 32; i++) {
            float age = time - rings[i].z;
            if (age > 1.4) continue;
            vec2 d = vW.xz - rings[i].xy; float l = length(d), x = l - age * 0.5;
            slope += d / max(l, 0.01) * cos(x * 95.0) * exp(-x * x * 420.0) * exp(-age * 3.0) * rings[i].w * 0.2;
            foam = max(foam, smoothstep(0.34, 0.05, l) * (1.0 - age / 1.4) * min(1.0, rings[i].w));
          }
          vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y)), e = normalize(cameraPosition - vW);
          float fres = 0.09 + 0.91 * pow(1.0 - clamp(dot(n, e), 0.0, 1.0), 3.4);
          vec2 at = vR.xy / vR.w + vec2(n.x, n.z) * vec2(0.55, 0.9) * (0.25 + 0.75 * e.y);
          vec4 r = vec4(texture2D(tDiffuse, clamp(at, 0.002, 0.998)).rgb, 1.0);
          #ifdef TONE_MAPPING
            r.rgb = toneMapping(r.rgb);
          #endif
          r = linearToOutputTexel(r);
          float k = min(fres, 0.92) * p;
          vec3 lit = r.rgb * k;
          // แดดวิบบนผิวน้ำ และฟองเล็กๆ ตรงที่สายน้ำเพิ่งตก
          float glint = pow(max(dot(reflect(-e, normalize(n + vec3(noise(vW.xz * 34.0 + time) - 0.5, 0.0, noise(vW.zx * 34.0 - time) - 0.5) * 0.09)), ${d9}), 0.0), 220.0) * p;
          lit += vec3(1.0, 0.86, 0.6) * glint * 0.9;
          vec2 q = vW.xz * 46.0, id = floor(q); float bub = hash(id + 3.0), big = 0.1 + 0.22 * hash(id + 7.7), rim = length(fract(q) - 0.5 - (vec2(hash(id + 1.3), hash(id + 5.9)) - 0.5) * (0.96 - 2.0 * big)) / big;
          float froth = step(1.0 - foam * 0.6, bub) * smoothstep(1.0, 0.8, rim) * (0.35 + 0.65 * smoothstep(0.35, 0.95, rim)) * p * smoothstep(0.55, 0.2, fwidth(q.x) + fwidth(q.y)); // ไกลจนฟองเล็กกว่าพิกเซลก็ไม่ต้องวาด
          lit = mix(lit, vec3(1.0, 0.97, 0.84), froth * 0.7); k = max(k, froth * 0.7);
          gl_FragColor = vec4(lit, k);
        }`}}),h=m.material;Object.assign(h.uniforms,c),Object.assign(h,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendSrc:201,blendDst:205});let g=m.onBeforeRender;m.onBeforeRender=(...e)=>{s9.value=1,p.visible=!1,g.apply(m,e),s9.value=0,p.visible=!0};for(let t of[p,m])t.rotation.x=-Math.PI/2,t.position.y=.012,t.visible=!1,e.add(t);p.renderOrder=-2,m.renderOrder=-1;let _=new W,v=0;return{update(e){let t=0;for(let n=0;n<e.length;n++){let a=i[n]+=(e[n]-i[n])*(e[n]>i[n]?.22:.5);r[n*4+3]=a*255,a>t&&(t=a)}p.visible=t>.03,m.visible=!p6&&t>.2,a.needsUpdate=!0},frame(e){c.time.value+=e},ripple(e,t,n){o[v].set(e,t,c.time.value,n),v=(v+1)%32},paint(e,a,o,s,c){iw(s,c,_);let l=Math.ceil(o/q.cell)+1,u=Math.floor((e+t)/q.cell),d=Math.floor((a+n)/q.cell);for(let e=-l;e<=l;e++)for(let t=-l;t<=l;t++){let n=u+e,a=d+t;if(n<0||a<0||n>=h2||a>=g2||Math.hypot(e,t)>l)continue;let o=(a*h2+n)*4,s=i[o/4]<.05?1:.3;r[o]+=(_.r*255-r[o])*s,r[o+1]+=(_.g*255-r[o+1])*s,r[o+2]+=(_.b*255-r[o+2])*s}}}}(e),updateBottles(e,t){e.bottles.forEach((e,n)=>{let r=S[n],i=l2[e.spot];r.g.visible=e.active,r.g.position.set(i.x,0,i.z),r.small.visible=!e.big,r.big.visible=e.big;for(let e of[r.small,r.big])e.position.y=.16+Math.sin(t*2.4+n)*.04,e.rotation.y=t*1.1+n})}}}(tD,eD),iD=function(e){let t=new gf(1,1),n=new yc(new Float32Array(4200),3).setUsage(yt);t.setAttribute(`normal`,t.getAttribute(`position`).clone()).setAttribute(`tone`,n);let r=new el(t,aw(),1400);r.frustumCulled=!1,ow(r,6),r.count=0,e.add(r);let i=[],a=new fr,o=new gn,s=new U,c=new U(0,0,1),l=new U,u=new U;return{burst(e,t,n,r,a,o){for(let s=0;s<r*3&&i.length<1400;s++){let r=Math.random()*Math.PI*2,s=a*(.2+Math.random()*.8),c=Math.random();i.push({x:e,y:t,z:n,vx:Math.cos(r)*s*.6,vy:s*(.5+Math.random()*.7),vz:Math.sin(r)*s*.6,r:.0022+c**3*.0085,c:sw(iw(o,Math.random()*22,new W))})}},update(e){for(let t=i.length-1;t>=0;t--){let n=i[t];n.vy-=q.gravity*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<0&&(i[t]=i[i.length-1],i.pop())}r.count=i.length,i.forEach((e,t)=>{let i=s.set(e.vx,e.vy,e.vz).length()||1;r.setMatrixAt(t,a.compose(l.set(e.x,e.y,e.z),o.setFromUnitVectors(c,s.divideScalar(i)),u.set(e.r,e.r,e.r*(1+Math.min(2.6,i*.5))))),n.setXYZ(t,e.c.r,e.c.g,e.c.b)}),r.instanceMatrix.needsUpdate=!0,n.needsUpdate=!0,r.visible=i.length>0}}}(tD),aD=function(e){let t=new wi;t.environment=e,t.environmentIntensity=.75;let n=new dh(0xffe2b8,2.6),r=new hi;t.add(n,n.target,r);let i=new U(-.55,.62,.5),a=new W(0xffd42a),o=null,s=0,c=0,l=0;return{scene:t,build(e){o?.dispose(),o=nT(e,{firstPerson:!0}),r.add(o.root),o.root.rotation.y=Math.PI},muzzle:e=>o.grip(e),update(e,u,d,f,p,m){let h=e.grounded?Math.hypot(e.vx,e.vz):0;s+=h*d*1.9,c+=(+!!e.spraying-c)*(1-Math.exp(-16*d)),l+=(+(e.sip>0)-l)*(1-Math.exp(-14*d));let g=Math.min(1,h/5)*.014,_=Math.tan(u.fov*Math.PI/360)*(oT.z+.06),v=q.eye-oT.y-_*(m6()?.54:.66);r.position.copy(u.position),r.quaternion.copy(u.quaternion),o.root.position.set(Math.cos(s)*g+Math.sin(f*52)*(.0025+.006*e.power)*c,-q.eye-Math.abs(Math.sin(s))*g+(e.grounded?0:.015),-.06+c*(.015+.03*e.power)),r.updateMatrixWorld(!0),n.position.copy(u.position).add(i),n.target.position.copy(u.position),n.target.updateMatrixWorld(),o.update(e,0,0,0,d,f,{hold:p,drop:m,cheer:!1,wetColor:a,lift:v}),t.visible=e.mode!==`soaked`}}}(tD.environment),oD=function(e){let t=new wi,n=new ih(30,1,.1,20);t.environment=e,t.environmentIntensity=.75;let r=new dh(0xffe2b8,3),i=new dh(0xbcd4ff,1.6),a=new W(0xffffff);r.position.set(-2,3,4),i.position.set(3,2,-3),t.add(r,i);let o=null,s=``,c=NaN;return{build(e){let n=JSON.stringify(e);n!==s&&(s=n,o?.dispose(),o=nT(e),t.add(o.root))},render(e,r,i,s,l,u,d){if(!o)return;let f=(i-l)/s,p=l?l/2+Math.max(0,f-.75)*.2*s:-.03*i;c=Number.isNaN(c)?p:c+(p-c)*(1-Math.exp(-9*u)),n.aspect=i/s,n.position.set(0,1.2,2.95),n.lookAt(0,1.13,0),n.setViewOffset(i,s,-c,0,i,s),o.update({...r,aim:Math.PI/2+.3+Math.sin(d*.6)*.16,pitch:0,spraying:!1},0,0,0,u,d,{hold:0,cheer:!1,wetColor:a}),e.clearDepth(),e.render(t,n)}}}(tD.environment),sD=function(e,t=()=>new AudioContext){let n=null,r,i,a,o,s=!1,c=-1,l=[];function u(e,t,r,i){let a=n.createBufferSource(),o=n.createBiquadFilter(),s=n.createGain();return a.buffer=e,a.loop=!0,a.playbackRate.value=t,o.type=`lowpass`,o.frequency.value=r,o.Q.value=.3,s.gain.value=0,a.connect(o).connect(s).connect(i),a.start(0,Math.random()*4),s}function d(e,t,i,a,o,s=0,c=r){if(!n)return;let l=n.currentTime+s,u=n.createOscillator(),d=n.createGain();u.type=e,u.frequency.setValueAtTime(t,l),u.frequency.exponentialRampToValueAtTime(i,l+a),d.gain.setValueAtTime(o,l),d.gain.exponentialRampToValueAtTime(.001,l+a),u.connect(d).connect(c),u.start(l),u.stop(l+a)}function f(e,t,r,i,a,s,c){let l=n.currentTime+s,u=n.createBufferSource(),d=n.createBiquadFilter(),f=n.createGain();u.buffer=o,d.type=e,d.Q.value=.8,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(r,l+i),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(a,l+.004),f.gain.exponentialRampToValueAtTime(5e-4,l+i),u.connect(d).connect(f).connect(c),u.start(l,Math.random()*.6,i+.02)}return{unlock(){if(n){n instanceof AudioContext&&n.resume();return}n=t(),r=n.createGain(),r.gain.value=s?0:.6,r.connect(n.destination),a=n.createGain(),a.gain.value=.3,a.connect(r),o=n.createBuffer(1,n.sampleRate,n.sampleRate);let c=o.getChannelData(0);for(let e=0;e<c.length;e++)c[e]=Math.random()*2-1;let d=function(e){let t=e.sampleRate,n=t*5,r=e.createBuffer(1,n,t),i=r.getChannelData(0),a=Float32Array.from({length:n},()=>Math.random()*2-1),o=1-Math.exp(-2*Math.PI*520/t),s=1-Math.exp(-2*Math.PI*140/t),c=0,l=0,u=0;for(let e=0;e<n*2;e++){let t=e%n;c+=(a[t]-c)*o,l+=(c-l)*o,u+=(l-u)*s,i[t]=(l-u)*(.75+.25*Math.sin(t/n*Math.PI*2*11))*1.5}for(let e=0;e<230;e++){let e=Math.floor(Math.random()*n),r=320*2**(Math.random()**1.4*1.9),a=.012+Math.random()*.03,o=.05+Math.random()**3*.24,s=0;for(let c=0,l=Math.floor(a*5*t);c<l;c++){let l=c/t;s+=2*Math.PI*r*(1+5*l)/t,i[(e+c)%n]+=Math.sin(s)*o*Math.min(1,l/.003)*Math.exp(-l/a)}}return r}(n);i=u(d,1,1500,r),l=Array.from({length:e},(e,t)=>{let i=n.createGain(),a=n.createBiquadFilter(),o=n.createPanner(),s=n.createStereoPanner();return i.gain.value=0,a.type=`lowpass`,a.frequency.value=9e3,a.Q.value=.2,o.panningModel=`HRTF`,o.rolloffFactor=0,i.connect(a).connect(o).connect(s).connect(r),{gain:i,wall:a,pan:o,side:s,near:0,stream:u(d,.86+t%5*.05,1300,i)}})},setMuted(e){s=e,n&&(r.gain.value=e?0:.6)},quiet:()=>{if(n){c=-1;for(let e of[i,...l.map(e=>e.stream)])e.gain.setTargetAtTime(0,n.currentTime,.05)}},stream(e){if(!n)return;let t=n.currentTime;e<=0?c=-1:c<0&&(c=t),i.gain.setTargetAtTime(e*.42*(c<0?0:.55+.45*Math.exp((c-t)/1.2)),t,.07)},hear(e,t,r,i,a){if(!n)return;let o=l[e],s=n.currentTime,c=Math.hypot(t,r),u=1/Math.max(.6,c);o.near=Math.max(0,1-c/17)**1.4,o.gain.gain.setTargetAtTime(o.near*(i?.55:1),s,.04),o.wall.frequency.setTargetAtTime((i?750:7e3)*(.35+.65*o.near),s,.06),o.pan.positionX.setTargetAtTime(t*u,s,.03),o.pan.positionY.value=-.25,o.pan.positionZ.setTargetAtTime(-r*u,s,.03),o.side.pan.setTargetAtTime(t*u*.5,s,.03),o.stream.gain.setTargetAtTime(a?.42:0,s,.07)},step(e,t,r){if(!n||e!==null&&l[e].near<=0)return;let i=e===null?a:l[e].gain,o=(.35+.65*Math.min(1.4,t))*(e===null?1:1.5),s=.88+Math.random()*.24;d(`sine`,120*s,52,.085,.75*o,0,i),f(`lowpass`,1500*s,420,.075,.6*o,0,i),f(`bandpass`,2600*s,1700,.05,.24*o,.03+.03*(1-Math.min(1,t)),i),r&&f(`bandpass`,700*s,1900,.16,.6*o,.005,i)},beep(e){d(`square`,e?880:440,e?880:440,e?.35:.12,.08)},whistle(){if(n)for(let[e,t]of[[0,.13],[.2,.75]]){let i=n.currentTime+e,a=n.createGain(),o=n.createGain(),s=n.createOscillator(),c=n.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.2,i+.018),a.gain.setValueAtTime(.2,i+t-.07),a.gain.exponentialRampToValueAtTime(5e-4,i+t),o.gain.value=.62,c.gain.value=.38,s.frequency.value=38,s.connect(c).connect(o.gain);for(let[e,r]of[[2480,.6],[2730,.45],[5080,.08]]){let a=n.createOscillator(),s=n.createGain();s.gain.value=r,a.frequency.setValueAtTime(e*.93,i),a.frequency.exponentialRampToValueAtTime(e,i+.03),a.frequency.setValueAtTime(e,i+t-.06),a.frequency.exponentialRampToValueAtTime(e*.95,i+t),a.connect(s).connect(o),a.start(i),a.stop(i+t+.02)}o.connect(a).connect(r),s.start(i),s.stop(i+t+.02),f(`bandpass`,2600,2500,t,.16,e,r)}},unzip(){n&&(f(`bandpass`,900,3400,.2,.5,.24,r),f(`lowpass`,1300,300,.16,.55,.46,r))},tick(){d(`sine`,1250,900,.045,.1)},score(){[523,659,784,1047].forEach((e,t)=>d(`triangle`,e,e,.16,.25,t*.07))},thud(e){if(!n||e!==null&&l[e].near<=0)return;let t=e===null?r:l[e].gain,i=e===null?.5:.9;d(`sine`,130,38,.2,i,0,t),f(`lowpass`,900,160,.18,i,0,t),f(`bandpass`,800,2400,.28,i*.7,.02,t),d(`sine`,160,60,.1,i*.5,.14,t)},soaked(){d(`sawtooth`,420,70,.6,.16)},burst(){d(`sine`,900,130,.9,.3),d(`triangle`,300,60,.5,.2,.1)},gulp(e){for(let t=0;t<(e?5:3);t++)d(`sine`,190,420,.1,.3,t*.15)},jump(){d(`sine`,170,330,.13,.08)},jet(e){n&&(f(`bandpass`,500,2600,.42,.5*e,0,r),d(`sine`,210,70,.3,.34*e))},gift(){[659,880,1175].forEach((e,t)=>d(`sine`,e,e,.22,.14,t*.09))},take(){[523,784,1047,1568].forEach((e,t)=>d(`triangle`,e,e,.13,.22,t*.05))},torn(){n&&f(`highpass`,1200,3800,.22,.4,0,r)},gold(){[784,784,1047,1319].forEach((e,t)=>d(`square`,e,e,.16,.07,t*.13))},buy(){[784,1047,1319].forEach((e,t)=>d(`triangle`,e,e,.12,.2,t*.06))},pop(){d(`sine`,300,700,.12,.08)}}}(yE.length),cD=function(e,t){let n=p6?{w:480,h:270}:{w:800,h:450},r=()=>new lr(n.w,n.h,{type:_,depthBuffer:!1}),i=r(),a=r(),o=r(),c=new lh,l=new yf(1,1),u=(e,t,n=0)=>{let r=new nc(l,new ap({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,fragmentShader:e,uniforms:t,blending:n,depthTest:!1,depthWrite:!1,toneMapped:!1}));r.frustumCulled=!1;let i=new wi;return i.add(r),{s:i,u:t}},d=u(`
    uniform sampler2D prev; uniform float dt, dry; varying vec2 vUv;
    void main(){
      float thick = texture2D(prev, vUv + vec2(0.0, 0.012)).a;
      float fall = 0.004 + 0.16 * smoothstep(0.25, 1.3, thick);
      vec2 up = vec2(sin(vUv.y * 41.0 + sin(vUv.x * 23.0) * 2.0) * 0.12, 1.0) * fall * dt;
      vec4 f = texture2D(prev, vUv + up) * exp(-dt * dry);
      f *= min(1.0, 1.5 / max(f.a, 0.001));
      gl_FragColor = f.a < 0.004 ? vec4(0.0) : f;
    }`,{prev:{value:null},dt:{value:0},dry:{value:.5}}),f=u(`
    uniform sampler2D shot, drops, film; uniform vec2 px; uniform float aspect; varying vec2 vUv;
    float bead(vec2 p){ float b = texture2D(drops, p).a; return pow(clamp((b - 0.24) / 0.8, 0.0, 1.0), 0.62); }
    float height(vec2 p){ return bead(p) + smoothstep(0.1, 1.0, texture2D(film, p).a) * 0.34; }
    void main(){
      vec4 d = texture2D(drops, vUv), f = texture2D(film, vUv);
      if (d.a < 0.02 && f.a < 0.01) discard;
      float b = bead(vUv), wet = smoothstep(0.0, 0.35, f.a), inside = smoothstep(0.2, 0.3, d.a);
      vec2 e = px * 1.5;
      vec2 g = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y)));
      // เว้นรอบเป้าเล็งให้บางลง ยังพอสู้กลับได้
      float open = mix(0.3, 1.0, smoothstep(0.05, 0.2, length((vUv - 0.5) * vec2(aspect, 1.0))));
      vec2 at = vUv + g * vec2(1.0 / aspect, 1.0) * mix(0.075, 0.115, inside) * open;
      // ฟิล์มน้ำทำให้ภาพเบลอ ก้อนน้ำคมกว่า
      float blur = 0.0065 * wet * open * (1.0 - 0.75 * inside);
      vec3 c = texture2D(shot, at).rgb * 2.0;
      for (int i = 0; i < 8; i++) { float a = float(i) * 0.785 + 0.3; c += texture2D(shot, at + vec2(cos(a) / aspect, sin(a)) * blur * (i % 2 == 0 ? 1.0 : 0.55)).rgb; }
      c /= 10.0;
      vec3 tint = (d.rgb + f.rgb) / max(d.a + f.a, 0.001);
      // ติดสีฉี่จางๆ: กรองสีภาพด้านหลัง และเติมสีนิดเดียวให้เห็นแม้ฉากหลังมืด
      float dye = clamp(0.2 * smoothstep(0.0, 1.1, f.a) + 0.4 * inside, 0.0, 0.5) * mix(0.55, 1.0, open);
      c = mix(c, c * tint * 1.06 + tint * tint * 0.07, dye);
      vec3 n = normalize(vec3(-g * 3.2, 1.0));
      float shine = pow(max(dot(n, normalize(vec3(-0.45, 0.62, 0.62))), 0.0), 42.0), low = pow(max(dot(n, normalize(vec3(0.35, -0.75, 0.55))), 0.0), 9.0);
      c *= 1.0 - 0.2 * inside * (1.0 - b) * open; // ขอบก้อนน้ำเข้ม
      c += (shine * 0.75 + low * 0.1) * max(inside, wet * 0.3) * open;
      gl_FragColor = vec4(c, 1.0);
    }`,{shot:{value:null},drops:{value:o.texture},film:{value:null},px:{value:new H(1/n.w,1/n.h)},aspect:{value:1}}),p=cT(!1),m=cT(!0),h=new wi,g=new wi;h.add(p.mesh),g.add(m.mesh);let v=[],y=[],b=null,x=1.6,S=0,C=0,w=!0,T=0,E=0,D=new H,O=(e,t,n,r,i=0)=>{v.length<220&&v.push({x:e,y:t,r:n,v:0,hold:i,seed:Math.random()*99,trail:0,c:r})},k=e=>e.clone().lerp(new W(0xfff6dc),.06).convertLinearToSRGB();return{get active(){return S>0},hit(e,t){if(E<T)return;T=E+.07,C=0,S=9;let n=k(e),r=0,i=0;for(let e=0;e<8&&(r=x*Math.min(1,Math.max(0,.5+t*.22+(Math.random()-.5)*.95)),i=.3+.7*Math.random()**.7,!(Math.hypot(r-x/2,i-.5)>.2));e++);let a=sT(.012,.024);O(r,i,a,n,sT(0,.25));for(let e=0,t=3+Math.random()*4;e<t;e++){let e=Math.random()*6.28,t=a*sT(1.4,4.5);O(r+Math.cos(e)*t,i+Math.sin(e)*t,sT(.003,.0085),n)}y.push({x:r,y:i,r:sT(.05,.11),w:.62,c:n})},flood(e){let t=k(e);C=0,S=9;for(let e=0;e<26;e++){let e=sT(0,x),n=sT(.72,1.05);O(e,n,sT(.018,.033),t,sT(0,.5)),y.push({x:e,y:n,r:sT(.1,.2),w:.7,c:t})}},wipe(){C=1,S=Math.min(S,1.2)},clear(){v=[],y=[],S=0,w=!0},render(n){if(E+=n,S<=0)return;if(e.getDrawingBufferSize(D),x=D.x/D.y,n>0&&(v.length?C&&(S-=n):S-=n,function(e){v.sort((e,t)=>t.r-e.r);for(let n=0;n<v.length;n++){let r=v[n];if(r.r<=0)continue;for(let e=n+1;e<v.length;e++){let t=v[e],n=(r.r+t.r)*.7;t.r<=0||Math.abs(r.x-t.x)>n||Math.hypot(r.x-t.x,r.y-t.y)>n||(r.r=Math.min(.036,Math.cbrt(r.r**3+t.r**3)),r.c=r.c.clone().lerp(t.c,.2),t.r=0,r.hold*=.4)}r.hold-=e;let i=r.r-.0115,a=0;i>0&&!t&&(r.hold<=0&&Math.random()<e*.7&&(r.hold=sT(.12,.55)),a=r.hold>0?.012:i*26*(.65+.35*Math.sin(r.y*19+r.seed))+.035),r.v+=(a-r.v)*(1-Math.exp(-(a>r.v?5:11)*e));let o=r.v*e;r.y-=o,r.x+=Math.sin(r.y*31+r.seed)*o*.32;let s=r.x-x/2;Math.abs(s)<.13&&r.y>.42&&r.y<.72&&(r.x+=(Math.sign(s)||1)*o*.7),r.r-=o*.017+e*(i>0?6e-4:.0011)*(t?2.5:1)+r.r*C*e*5,o>2e-4&&y.push({x:r.x,y:r.y+r.r*.6,r:r.r*.72,w:Math.min(.7,o*75),c:r.c}),r.trail+=o,r.trail>.05&&r.r>.012&&(r.trail=sT(-.05,.02),O(r.x+sT(-.3,.3)*r.r,r.y+r.r*1.9,r.r*sT(.16,.36),r.c))}v=v.filter(e=>e.r>.0018&&e.y>-.06)}(n),S<=0)){v=[],y=[],w=!0;return}let r=e.getClearAlpha();if(e.setClearAlpha(0),w&&(w=!1,e.setRenderTarget(i),e.clear()),n>0){m.reset();for(let e of y)m.put(e.x,e.y,e.r,e.r,e.c,e.w);m.flush(x),y=[],d.u.prev.value=i.texture,d.u.dt.value=n,d.u.dry.value=t?1.4:.5+C*5,e.setRenderTarget(a),e.render(d.s,c),e.render(g,c),[i,a]=[a,i]}p.reset();for(let e of v){let t=Math.min(1,e.v*3.2);p.put(e.x,e.y+e.r*t*.7,e.r*1.55,e.r*(1.55+t*1.5),e.c,t)}p.flush(x),e.setRenderTarget(o),e.clear(),e.render(h,c),e.setRenderTarget(null),e.setClearAlpha(r),b&&b.image.width===D.x&&b.image.height===D.y||(b?.dispose(),b=new tu(D.x,D.y),b.minFilter=b.magFilter=s),e.copyFramebufferToTexture(b),Object.assign(f.u.shot,{value:b}),f.u.film.value=i.texture,f.u.aspect.value=x,e.render(f.s,c)}}}(eD,wE),lD=yE.map(()=>function(e){let t=new Float32Array(tw*ew*3),n=new Float32Array(tw*ew*3),r=new Float32Array(tw*ew*3),i=[];for(let e=0;e<tw-1;e++)for(let t=0;t<ew;t++){let n=e*ew+t,r=e*ew+(t+1)%ew;i.push(n,n+ew,r,r,n+ew,r+ew)}let a=new So,o=new io(t,3).setUsage(yt),s=new io(n,3).setUsage(yt),c=new io(r,3).setUsage(yt);a.setAttribute(`position`,o).setAttribute(`tone`,s).setAttribute(`normal`,c).setIndex(i);let l=new nc(a,aw()),u=new gf(1,1),d=new yc(new Float32Array(rw*3),3).setUsage(yt);u.setAttribute(`normal`,u.getAttribute(`position`).clone()).setAttribute(`tone`,d);let f=new el(u,aw(),rw);ow(l,5),ow(f,5),l.frustumCulled=f.frustumCulled=!1,l.castShadow=f.castShadow=!0,e.add(l,f);let p=new U,m=new U,h=new U,g=new U(0,1,0),_=new W,v=new U,y=new fr,b=new gn,x=new U,S=new U(0,0,1);return(e,i,u,C)=>{let w=0,T=0,E=(1-u)*K,D=(C.thick??1)*(v2[i].strands>1?.75:1),O=(e,a,o,s=0,c=0)=>{if(!(w>=tw)){m.crossVectors(p,g),m.lengthSq()<1e-6&&m.set(1,0,0),h.crossVectors(m.normalize(),p),sw(iw(i,o,_));for(let i=0;i<ew;i++){let l=i/ew*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=(w*ew+i)*3,g=m.x*u+h.x*d,v=m.y*u+h.y*d,y=m.z*u+h.z*d,b=2*(l-o*1.9),x=a*(1+c*Math.cos(b)),S=2*c*Math.sin(b);t[f]=e.x+g*x,t[f+1]=e.y+v*x,t[f+2]=e.z+y*x,r[f]=g+(h.x*u-m.x*d)*S-p.x*s,r[f+1]=v+(h.y*u-m.y*d)*S-p.y*s,r[f+2]=y+(h.z*u-m.z*d)*S-p.z*s,n[f]=_.r,n[f+1]=_.g,n[f+2]=_.b}w++}},k=e=>{if(!(e.length<2)){for(let t=0;t<2;t++)for(let t=1;t<e.length-1;t++)e[t].v.multiplyScalar(2).add(e[t-1].v).add(e[t+1].v).multiplyScalar(.25);for(let t=0;t<e.length-1;t++){let n=e[Math.max(0,t-1)].v,r=e[t],a=e[t+1],o=e[Math.min(e.length-1,t+2)].v;p.subVectors(a.v,r.v);let s=p.length();if(s<1e-5)continue;p.divideScalar(s);let c=e=>{let t=e*e,i=t*e,s=(n,r,a,o)=>.5*(2*r+(a-n)*e+(2*n-5*r+4*a-o)*t+(3*r-n-3*a+o)*i);return v.set(s(n.x,r.v.x,a.v.x,o.x),Math.max(.01,s(n.y,r.v.y,a.v.y,o.y)),s(n.z,r.v.z,a.v.z,o.z))};if(r.age<TC)for(let n=0;n<=EC;n++){let i=n/EC,o=r.age+(a.age-r.age)*i,l=r.seq+(a.seq-r.seq)*i,u=uw(o,l)*D,d=hn.clamp((uw(o+.02,l-.02)-uw(o-.02,l+.02))*D/(.04*s/Math.max(.05,a.age-r.age)),-1.2,1.2),f=.24*Math.exp(-o/5),p=t===0&&n===0||t===e.length-2&&n===EC,m=c(i);p||w===0?(O(m,0,l),n===0&&O(m,u,l,d,f)):O(m,u,l,d,f)}let l=r.age<6?0:r.age<11?2:nw,u=hn.smoothstep(r.age,8,20);for(let e=0;e<l&&T<rw;e++){let t=Math.floor(r.seq)*13.7+e*3.31,n=.004+Math.min(.06,r.age*r.age*14e-5),a=lw(t+.4);c(lw(t)),v.x+=(lw(t+1.7)-.5)*2*n,v.y=Math.max(.01,v.y+(lw(t+2.9)-.5)*2*n),v.z+=(lw(t+4.3)-.5)*2*n;let o=(.0022+(.0035+.0055*u)*a*a)*D;y.compose(v,b.setFromUnitVectors(S,p),x.set(o,o,o*(1.15+(2.2-1.3*u)*lw(t+5.1)))),f.setMatrixAt(T,y),sw(iw(i,r.seq,_)),d.setXYZ(T++,_.r,_.g,_.b)}}w&&(v.set(t[(w*ew-1)*3],t[(w*ew-1)*3+1],t[(w*ew-1)*3+2]),O(v,0,0))}};for(let t=0;t<v2[i].strands;t++){let n=e.filter(e=>e.strand===t),r=C.tick-1+u,i=C.from?C.tick:1/0,a=C.from?[{v:C.from.clone(),age:0,seq:r}]:[];for(let e=n.length-1;e>=0;e--){let t=n[e],o=C.shift?Math.max(0,1-(r-t.tick)/7):0,s=Math.max(0,r-t.tick),c=Math.sin(t.tick*1.3)*Math.min(.02,s*.001),l=Math.hypot(t.vx,t.vz)||1,u=t.x-t.vx*E+(C.shift?C.shift.x*o:0)-t.vz/l*c,d=Math.max(.02,t.y-t.vy*E+(C.shift?C.shift.y*o:0)),f=t.z-t.vz*E+(C.shift?C.shift.z*o:0)+t.vx/l*c;if(i-t.tick>1&&(k(a),a=[]),a.push({v:new U(u,d,f),age:s,seq:t.tick}),i=t.tick,!e){let e=Math.min(K*1.9,t.vy<0?Math.max(0,(d-.02)/-t.vy):1),n=new U(u+t.vx*e,d+t.vy*e,f+t.vz*e);a.push({v:n,age:s+1,seq:t.tick-1})}}k(a)}l.visible=w>2,f.count=T,a.setDrawRange(0,Math.max(0,w-1)*ew*6),o.needsUpdate=s.needsUpdate=c.needsUpdate=!0,f.instanceMatrix.needsUpdate=d.needsUpdate=!0}}(tD)),uD=function(e,t){let n=new sp({color:0xffc83a,roughness:.2,metalness:1,emissive:9064960,emissiveIntensity:.55}),r=(e,t,n,r=0,i=0,a=0)=>{let o=new nc(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o},i={};{let e=i.boost=new hi,t=sE(512,160,e=>{e.fillStyle=`#d3261f`,e.fillRect(0,0,512,160),e.fillStyle=`#ffd93b`,e.fillRect(0,0,512,16),e.fillRect(0,144,512,16),e.font=`700 74px Mitr, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[128,384])e.fillText(`ช้างซิ่ง`,t,82)});r(e,new _f([[0,0],[.13,0],[.145,.03],[.145,.32],[.1,.4],[.055,.44],[.055,.5],[0,.5]].map(([e,t])=>new H(e,t)),24),new sp({color:7024396,roughness:.08})),r(e,new uu(.149,.149,.2,24,1,!0),new sp({map:t,roughness:.4}),0,.18,0),r(e,new uu(.064,.064,.06,18),n,0,.52,0)}{let e=i.melon=new hi,t=sE(512,256,e=>{e.fillStyle=`#58a83f`,e.fillRect(0,0,512,256),e.strokeStyle=`#17491f`;for(let t=0;t<11;t++){e.lineWidth=15+t%3*5,e.beginPath();for(let n=0;n<=256;n+=8)e.lineTo((t+.5)*46.5+Math.sin(n*.11+t*2)*7+Math.sin(n*.31+t)*4,n);e.stroke()}}),n=r(e,new Sf(.25,28,18),new sp({map:t,roughness:.28}),0,.26,0);n.scale.y=.94,n.rotation.z=.35}r(i.coat=new hi,cE,new sp({color:0xffd21f,roughness:.25,side:2,emissive:6965760,emissiveIntensity:.5}),0,-.42,0).scale.setScalar(.62);let a=new hi,o=new nc(new uu(.42,.5,3.4,28,1,!0).translate(0,1.7,0),new ap({transparent:!0,depthWrite:!1,side:2,blending:2,toneMapped:!1,uniforms:{c:{value:new W},t:{value:0}},vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vU; uniform vec3 c; uniform float t; void main(){ float a = pow(1.0 - vU.y, 2.2) * (0.3 + 0.12 * sin(vU.x * 38.0 + t * 1.6) + 0.1 * sin(vU.y * 26.0 - t * 5.0)); gl_FragColor = vec4(c * a, a); }`}));a.add(o,...Object.values(i)),e.add(a);let s=new sp({color:0xffd42e,roughness:.1,transparent:!0,opacity:.3,side:2,depthWrite:!1});s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`diffuseColor.a = mix(diffuseColor.a, 0.88, pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.7));
#include <opaque_fragment>`)};let c=Array.from({length:t},()=>{let t=new nc(cE,s);return t.visible=!1,t.renderOrder=4,e.add(t),t}),l=new hi,u=new uu(.125,.105,.075,30,1,!0),d=n.clone();d.side=2,r(l,u,d);for(let e=0;e<6;e++){let t=e/6*6.283,n=r(l,new du(.036,.1,4),d,Math.cos(t)*.12,.08,Math.sin(t)*.12);n.rotation.y=-t,r(l,new Sf(.017,8,6),new sp({color:e%2?0xff3b46:3913727,roughness:.1}),Math.cos(t)*.125,0,Math.sin(t)*.125)}e.add(l);let f=new U;return{hide(){a.visible=l.visible=!1;for(let e of c)e.visible=!1},update(e,t,n,r,s){if(a.visible=e.gift.active,e.gift.active){let t=u2[e.gift.spot];a.position.set(t.x,0,t.z),o.material.uniforms.c.value.set(oE[e.gift.kind].color),o.material.uniforms.t.value=s;for(let t of Object.keys(i))i[t].visible=t===e.gift.kind,i[t].position.y=.5+Math.sin(s*2.6)*.07,i[t].rotation.y=s*1.5}t.forEach((t,n)=>{let i=c[n],a=e.players[n];i.visible=n!==r&&t.root.visible&&a.coat>0&&a.mode===`normal`,i.visible&&(t.where(`spine_01`,f),i.position.set(f.x,t.root.position.y+Math.sin(s*9+n)*.006,f.z),i.rotation.y=t.root.rotation.y+Math.sin(s*5+n)*.03)}),l.visible=n>=0&&n!==r&&t[n].root.visible,l.visible&&(t[n].where(`head`,f),l.position.set(f.x,f.y+.34+Math.sin(s*3)*.02,f.z),l.rotation.y=s*1.2)}}}(tD,yE.length),dD=function(e){let t=new ph,n=new yf(2,2);t.index=n.index,t.setAttribute(`position`,n.getAttribute(`position`));let r=e=>new yc(new Float32Array(150*e),e).setUsage(yt),i=r(4),a=r(3),o=r(3);t.setAttribute(`at`,i).setAttribute(`info`,a).setAttribute(`tint`,o);let s=new nc(t,new ap({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`attribute vec4 at; attribute vec3 info, tint; varying vec2 vP; varying vec3 vI, vC;
      void main(){ vP = position.xy; vI = info; vC = tint; vec4 c = viewMatrix * vec4(at.xyz, 1.0);
        if (info.x < 0.5) { // มงกุฎน้ำตั้งตรงบนพื้น หันหากล้องเฉพาะแนวนอน
          vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
          c = viewMatrix * vec4(at.xyz + right * position.x * at.w + vec3(0.0, (position.y + 0.9) * at.w * 0.8, 0.0), 1.0);
        } else { c.xy += position.xy * at.w; c.z += at.w * 0.4; }
        gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vP; varying vec3 vI, vC; ${m9}
      /** เม็ดน้ำกลมขนาดคละกัน กระจายไม่เป็นตาราง */
      float drops(vec2 p, float many){ vec2 i = floor(p), f = fract(p) - 0.5; float k = nHash(i + 3.7); vec2 o = (vec2(nHash(i), nHash(i + 9.1)) - 0.5) * 0.5; float r = 0.07 + 0.2 * fract(k * 17.0); return step(1.0 - many, k) * smoothstep(r, r * 0.55, length(f - o)); }
      void main(){
        float age = vI.y, seed = vI.z, a = 0.0, hot = 0.0;
        if (vI.x < 0.5) {
          float x = vP.x, y = vP.y * 0.5 + 0.5, out1 = abs(x) / (0.3 + 0.7 * sqrt(age));
          float spike = 0.25 + 0.75 * nVal(vec2(x * 7.0 + seed * 31.0, seed)) , top = sin(min(1.0, age * 1.15 + 0.12) * 3.1416) * spike * (0.45 + 0.75 * out1) * step(out1, 1.0);
          float strand = nVal(vec2(x * 26.0 + seed * 57.0, y * 4.0 - age * 5.0));
          a = smoothstep(top, top * 0.55, y) * (0.25 + 0.75 * smoothstep(0.35, 0.75, strand)) * smoothstep(1.0, 0.8, out1);
          a = max(a, drops(vP * 8.0 / (0.55 + age * 0.6) + vec2(seed * 91.0, -age * 3.0), 0.4) * step(y, top * 1.8) * step(out1, 1.0)); // เม็ดน้ำที่หลุดออกไป
          a *= (1.0 - age * age) * smoothstep(0.0, 0.16, y + 0.1 * strand - 0.16 * x * x); hot = smoothstep(0.55, 0.9, strand);
        } else if (vI.x < 1.5) {
          // แตกกระจายไม่สมมาตร: บิดพิกัดก่อน แล้วเอนลงตามแรงโน้มถ่วง
          vec2 q = vP + vec2(nVal(vP * 2.6 + seed * 31.0) - 0.5, nVal(vP.yx * 2.6 + seed * 17.0) - 0.4 + age * 0.35) * 0.9;
          float r = length(q), t = atan(q.y, q.x), edge = 0.25 + 0.7 * sqrt(age);
          float web = nVal(q * 5.0 / (0.4 + age) + seed * 40.0), sheet = smoothstep(edge, edge * 0.55, r) * smoothstep(age * 0.8 - 0.1, age * 0.8 + 0.2, r);
          a = sheet * smoothstep(0.42 + age * 0.25, 0.62 + age * 0.25, web) * 0.8;
          a = max(a, drops(vP * 5.5 / (0.35 + age * 0.75) + seed * 77.0, 0.45) * smoothstep(edge * 1.35, edge, r));
          a *= 1.0 - age * age; hot = smoothstep(0.6, 0.85, web);
        } else {
          float r = length(vP), n = nVal(vP * 2.3 + vec2(seed * 50.0, seed * 20.0 - age * 1.6)) * 0.6 + nVal(vP * 5.1 - seed * 30.0) * 0.4;
          a = smoothstep(1.0, 0.1, r + (n - 0.5) * 0.7) * smoothstep(0.0, 0.14, age) * (1.0 - age) * (vI.x < 2.5 ? 0.13 : 0.34);
        }
        if (a < 0.01) discard;
        gl_FragColor = vec4(mix(vC, vec3(1.0, 0.99, 0.93), 0.3 + 0.55 * hot), min(a, 0.95));
        if (vI.x > 1.5) gl_FragColor.rgb = vI.x < 2.5 ? mix(vC, vec3(1.0, 0.98, 0.92), 0.7) : vC;
      }`}));s.frustumCulled=!1,s.renderOrder=7,e.add(s);let c=[];return{add(e,t,n,r,i,a,o=0,s=0,l=0){c.length>=150&&c.shift(),c.push({kind:e,x:t,y:n,z:r,size:i,age:0,seed:Math.random(),c:a.clone().convertLinearToSRGB(),vx:o,vy:s,vz:l})},clear(){c.length=0},update(e){for(let t=c.length-1;t>=0;t--)(c[t].age+=e/lE[c[t].kind].life)>=1&&c.splice(t,1);c.forEach((t,n)=>{t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,i.setXYZW(n,t.x,t.y,t.z,t.size*(lE[t.kind].id>1?.45+t.age*1.1:1)),a.setXYZ(n,lE[t.kind].id,t.age,t.seed),o.setXYZ(n,t.c.r,t.c.g,t.c.b)}),t.instanceCount=c.length,s.visible=c.length>0,i.needsUpdate=a.needsUpdate=o.needsUpdate=!0}}}(tD),fD=function(e,t){let n=new el(new yf(2,2).rotateX(-Math.PI/2),new ap({transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`varying vec2 vP; varying float vK; void main(){ vP = position.xz; vK = instanceMatrix[1].y; vec4 w = instanceMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * modelViewMatrix * w; }`,fragmentShader:`varying vec2 vP; varying float vK; void main(){ float d = dot(vP, vP); if (d > 1.0) discard; float a = 1.0 - d; gl_FragColor = vec4(0.07, 0.035, 0.03, a * a * vK); }`}),t*3);n.frustumCulled=!1,n.renderOrder=-3,e.add(n);let r=new U,i=new fr,a=new gn,o=new U,s=new U(0,1,0);return(e,t)=>{let c=0;e.forEach((e,l)=>{if(!e.root.visible)return;let u=t[l];for(let t of[`ball_l`,`ball_r`,`pelvis`]){e.where(t,r);let l=t!==`pelvis`,d=Math.max(0,r.y-u-(l?.03:.1)),f=l?.78*Math.max(0,1-d/.22):.62*Math.max(.35,1-d);if(f<.02)continue;let p=l?1+d*2:1;r.y=u+.013,n.setMatrixAt(c++,i.compose(r,a.setFromAxisAngle(s,e.root.rotation.y),o.set(l?.1*p:.42,f,l?.19*p:.42)))}}),n.count=c,n.instanceMatrix.needsUpdate=!0}}(tD,yE.length),pD=new W(9062956),mD=function(e){let t=Math.min(devicePixelRatio,2)*1.4,n=e.getContext(`2d`);return e.width=e.height=172*t,(e,r,i,a,o)=>{n.setTransform(t,0,0,t,0,0),n.fillStyle=`#4b7a3a`,n.fillRect(0,0,172,172),n.translate(86,103.2),n.rotate(-i-Math.PI/2),n.scale(6.2,6.2),n.translate(-r.x,-r.z),n.fillStyle=`#c07a4c`,n.fillRect(-a2.hx,-a2.hz,a2.hx*2,a2.hz*2);for(let e of s2)n.fillStyle=e.h>1.5?`#4a2f2a`:`#8a5a3c`,n.fillRect(e.x-e.hx,e.z-e.hz,e.hx*2,e.hz*2);let s=(e,t,r,i)=>{n.beginPath(),n.arc(e,t,r,0,7),n.fillStyle=i,n.fill(),n.lineWidth=.18,n.strokeStyle=`#150f33`,n.stroke()};for(let t of e.bottles)t.active&&s(l2[t.spot].x,l2[t.spot].z,t.big?.75:.5,`#3fb4ff`);if(e.gift.active){let t=u2[e.gift.spot];s(t.x,t.z,.95+.25*Math.sin(e.tick*.25),`#ffd93b`)}e.players.forEach((e,t)=>{t&&e.mode!==`soaked`&&(a[t]||e.spraying)&&s(e.x,e.z,.62,o[t])}),n.translate(r.x,r.z),n.rotate(i),n.beginPath(),n.moveTo(1.15,0),n.lineTo(-.75,.75),n.lineTo(-.35,0),n.lineTo(-.75,-.75),n.closePath(),n.fillStyle=o[0],n.fill(),n.lineWidth=.18,n.strokeStyle=`#f1ede2`,n.stroke()}}(Z(`#map`)),hD=[],gD=new nc(new bf(.75,1,36),new ds({color:0xfff8e7,transparent:!0,opacity:.85,depthWrite:!1,side:2}));tD.add(gD);var _D=`menu`,vD=!1,yD=`solo`,bD=yE,xD=function(){let e=[],t=Array.from({length:6},()=>({x:0,y:0,z:0})),n=t[0],r=e=>{e.x=e.y=e.z=0};return{offs:t,clear(){e=[],t.forEach(r)},tick(t,n,r){return e.push({seq:r,input:n}),e.length>45&&e.shift(),l6(t,t.players[0],n)},apply(i,a,o,s=!1){let c=i.players[0],l={x:c.x,y:c.y,z:c.z,px:c.prevX,py:c.prevY,pz:c.prevZ},u=s?i.players.map(({x:e,y:t,z:n})=>({x:e,y:t,z:n})):[];(function(e,t,n){let r=c6(n);e.tick=t.k,e.phase=a6[t.h],e.time=t.c,t.p.forEach((t,n)=>{let i=e.players[r(n)],[a,o,...s]=t;i.prevX=i.x,i.prevY=i.y,i.prevZ=i.z,i.mode=i6[a],i.grounded=(o&1)>0,i.spraying=(o&2)>0,i.slipping=(o&4)>0,s6.forEach((e,t)=>{i[e]=s[t]}),i.lastHitBy>=0&&(i.lastHitBy=r(i.lastHitBy)),Math.hypot(i.x-i.prevX,i.z-i.prevZ)>1.5&&(i.prevX=i.x,i.prevY=i.y,i.prevZ=i.z)}),t.b?.forEach(([t,n,r],i)=>Object.assign(e.bottles[i],{spot:t,big:n>0,active:r>0})),t.g&&Object.assign(e.gift,{spot:t.g[0],kind:o6[t.g[1]],active:t.g[2]>0}),e.events=t.e.map(e=>{let t={...e};return t.who!==void 0&&(t.who=r(t.who)),t.by!==void 0&&(t.by=r(t.by)),t})})(i,a,o),u.forEach((e,n)=>{let a=i.players[n],o=a.x-a.vx*K,s=a.z-a.vz*K,c=Math.hypot(e.x-o,e.z-s);if(n){if(c>1.5)return r(t[n]);t[n].x+=e.x-o,t[n].z+=e.z-s,a.prevX=o,a.prevZ=s}});let[d,f]=a.a[c6(o)(0)];e=e.filter(e=>e.seq>=d);let p=Math.min(f,e.filter(e=>e.seq===d).length);for(let t of e)t.seq===d&&p>0?p--:l6(i,c,t.input);let m=l.x-c.x,h=l.y-c.y,g=l.z-c.z,_=Math.hypot(m,g);return _>1.5?(r(n),c.prevX=c.x,c.prevY=c.y,c.prevZ=c.z,0):(n.x+=m,n.y+=h,n.z+=g,c.prevX=c.x-(l.x-l.px),c.prevY=c.y-(l.y-l.py),c.prevZ=c.z-(l.z-l.pz),_)},ease(e){let n=Math.exp(-9*e);for(let e of t)e.x*=n,e.y*=n,e.z*=n}}}(),SD=function(){let e=0,t=1,n=0,r=0,i=!1;return{alpha:()=>Math.min(1,e/K),want:()=>t,dry:()=>i&&n>=5,clear(){e=n=r=0,t=1,i=!1},advance(a,o,s,c){let l=o.length-t;for(e+=a*(l>1?Math.min(2.5,1+l*.08):l<0?.96:1),(r+=a)>6&&(r=0,t=Math.max(1,t-1));e>=K;){let a=o.shift();if(a){let t=n>0;i=!0,n=0,e-=K,s(a,t)}else{if(!i||n>=5){e=K;break}n++||(t=Math.min(7,t+1),r=0),e-=K,c()}}}}}(),CD=null,wD=0,TD=0,ED=0,eO=!1,tO=!1,nO=()=>vD&&!CD,$,rO,iO=[],aO=0,oO=0,sO=0,cO=0,lO=0,uO=0,dO=0,fO=0,pO=-1,mO=0,hO=0,gO=[],_O=[],vO=[],yO=[],bO=[],xO=0,SO=0,CO=0,wO=0;function TO(e){_D=e,vD=!1,document.documentElement.classList.remove(`paused`),document.body.className=_D,Z(`#result`).hidden=Z(`#pause`).hidden=!0,yA.show(!1),e!==`playing`&&fk.show(!1)}var EO=e=>e.team===$.players[Q].team;function ek(e,t){TO(e),CD=t?.link??null,wD=t?.start.id??0,TD=0,xD.clear(),SD.clear(),eO=tO=!1;let n=Math.random()*1e9|0,r,i;if(t){let{cast:e,you:n}=t.start,a=c6(n),o=e.map((t,n)=>e[a(n)]);ED=n,yD=t.start.rules,rO=[],iO=o.map(e=>e.name),r=o.map(e=>e.outfit),i=o.map(e=>e.team)}else r=yE.map((e,t)=>t===Q&&_D===`playing`?{...TE.outfit}:function(){let e=T2();return Math.random()<.5?e:{...e,...S2[Math.floor(Math.random()*S2.length)].wear}}()),iO=[TE.name,...SE],i=m2[yD],rO=CE.map((e,t)=>function(e,t){let n={seed:e},r=Math.min(1,Math.max(0,t)),i=Math.min(1,Math.max(0,-t)),a=(e,t)=>e+E2(n)*(t-e),o=null,s=0,c=-1,l=0,u=0,d=-1,f={x:0,z:0},p=-1,m=1,h=0,g=0,_=0,v=0,y=0,b=0,x=a(2,5),S=0,C=!0,w=0,T=0;return(e,t)=>{let E=e.players[t];(o===null||E.invulnT>q.invuln-.06666666666666667)&&(o=E.aim,s=0);let D=e.phase===`scout`;if(!(D||e.phase===`play`)||E.mode!==`normal`)return d=-1,{mx:0,mz:0,aim:o,pitch:s,spray:!1,jump:!1};l-=K,u-=K,h-=K,v-=K,h<=0&&(m=E2(n)<.5?-1:1,h=a(.5,1.4)),v<=0&&(g=a(-1,1)*(.3-.24*r+.25*i),_=a(-1,1)*(.12-.09*r+.12*i),v=a(.25,.6));let O=D?[]:e.players.filter(e=>e.team!==E.team&&e.mode!==`soaked`),k=e=>s3(E.x,E.z,e.x,e.z,0,1.6+E.y);if(l<=0||!O.some(e=>e.id===c)){let t=1/0,r=v4(e);for(let e of O){let n=Math.hypot(e.x-E.x,e.z-E.z)-e.wet*.05-(e.mode===`burst`?3:0)-(e.id===r?2:0)+(e.coat>0?2:0)+(k(e)?0:6)+a(0,3);n<t&&(t=n,c=e.id)}l=a(.8,1.8),e.gift.active||(C=E2(n)<.6)}let A=O.find(e=>e.id===c),j=A?Math.max(.1,Math.hypot(A.x-E.x,A.z-E.z)):99,M=!!A&&k(A);y=M?y+K:0;let N=e.bottles.filter(e=>e.active),P=e=>Math.hypot(l2[e.spot].x-E.x,l2[e.spot].z-E.z);if((!N.some(e=>e.id===d)||D&&E.tank>90)&&(d=-1),d<0&&N.length&&!(A&&M&&A.wet>70&&E.tank>8)){let e=N.reduce((e,t)=>P(t)-(t.big?2:0)<P(e)-(e.big?2:0)?t:e);(E.tank<20||E.tank<65&&!(D&&E.sip>0)&&P(e)<(D?9:4))&&(d=e.id)}let ee=N.find(e=>e.id===d),F=E.tank<q.minToStart&&!E.spraying;(S-=K)<-2&&A&&E.wet>60&&E.sinceHit<.15&&A.wet<E.wet-20&&E2(n)<.08&&(S=a(.9,1.6));let I=S>0&&!!A,L=u2[e.gift.spot],te=e.gift.active&&C&&Math.hypot(L.x-E.x,L.z-E.z)<11,R=E.x,ne=E.z,re=!1,ie=r4(E)*.6;if(I&&A)R=E.x+(E.x-A.x)/j*3,ne=E.z+(E.z-A.z)/j*3,(a3(R,ne,q.radius)||Math.abs(R)>a2.hx-1||Math.abs(ne)>a2.hz-1)&&(R=-Math.sign(A.x||1)*u3.x,ne=-Math.sign(A.z||1)*u3.z);else if(te)R=L.x,ne=L.z;else if(ee)R=l2[ee.spot].x,ne=l2[ee.spot].z;else if(A&&F)R=-Math.sign(A.x||1)*u3.x,ne=-Math.sign(A.z||1)*u3.z;else if(A)R=A.x,ne=A.z,re=M&&j<ie*.8;else if(D){let e=l2[p];if(!e||Math.hypot(e.x-E.x,e.z-E.z)<1.2){let e=l2.map((e,t)=>t).filter(e=>e!==p&&Math.hypot(l2[e].x-E.x,l2[e].z-E.z)<14);p=e[Math.floor(E2(n)*e.length)]??0,u=0}R=l2[p].x,ne=l2[p].z}let ae=0,oe=0;if(re&&A){let e=(A.x-E.x)/j,t=(A.z-E.z)/j,n=j<2?-.7:.15;ae=-t*m+e*n,oe=e*m+t*n,a3(E.x+ae*.6,E.z+oe*.6,q.radius)&&(m=-m)}else if(Math.hypot(R-E.x,ne-E.z)>.3){(u<=0||Math.hypot(f.x-E.x,f.z-E.z)<.25)&&(f=function(e,t,n){if(s3(e.x,e.z,t,n,q.radius))return{x:t,z:n};let r=i3(e.x,e.z),i=i3(t,n),a=new Int32Array(E4*e3).fill(-1),o=[i];a[i]=i;for(let e=0;e<o.length&&a[r]<0;e++){let t=o[e],n=t%E4;for(let e of[n>0?t-1:-1,n<E4-1?t+1:-1,t-E4,t+E4])e<0||e>=a.length||a[e]>=0||(!o3[e]||e===r||o3[t])&&(a[e]=t,o.push(e))}if(a[r]<0)return null;let s=a[r],c=s;for(let t=0;t<14&&s!==i&&(s=a[s],s3(e.x,e.z,n3(s),r3(s),q.radius));t++)c=s;return{x:n3(c),z:r3(c)}}(E,R,ne)??{x:R,z:ne},u=.25);let e=Math.hypot(f.x-E.x,f.z-E.z)||1;ae=(f.x-E.x)/e,oe=(f.z-E.z)/e}let se=Math.hypot(ae,oe)>.1;b=se&&Math.hypot(E.x-E.prevX,E.z-E.prevZ)<.02?b+K:0;let ce=se?Math.atan2(oe,ae)+(D?Math.sin(e.tick*.045+t*2)*.55:0):o,le=0,ue=!1;if(A&&M){let e=Math.min(.8,j/r4(E))*(.4+.6*r-.4*i),t=A.x+A.vx*e-E.x,n=A.z+A.vz*e-E.z;ce=Math.atan2(n,t)+g;let a=function(e,t,n){let r=i4(e,t,r4(n));return r===null?null:r-a4(n)}(Math.max(.3,Math.hypot(t,n)-q.muzzleForward),A.y+1.05-(E.y+q.muzzleHeight),E);le=(a??.5)+_,ue=(E.spraying||E.tank>25||A.wet>50)&&a!==null&&a<.3&&A.invulnT<=0&&y>.45-.35*r+.75*i&&Math.abs(c3(ce-o))<.25}i>0&&(T-=K,(w=ue?w+K:0)>1.6-.8*i&&(T=a(.6,1.6)*i,w=0),T>0&&(ue=!1));let de=(3.5+4.5*r-1.5*i)*K;if(o+=l3(0,c3(ce-o),de),s=l3(s,le,de),D)ae*=.62,oe*=.62;else if(i>0){let e=1-(re?.6:.2)*i;ae*=e,oe*=e}return I&&(ue=!1),E.overT>x&&(ue=!0),E.overT===0&&E.tank<50&&(x=E2(n)<.1?99:a(2,5)),{mx:ae,mz:oe,aim:o,pitch:s,spray:ue,jump:b>.4||E.wet>40&&E.sinceHit<.2&&E2(n)<.03}}}(n+t*1009,_D===`menu`?.5:E3[TE.level].skill+e));$=t4(iO,n,r.map(e=>e.pee),i);for(let e of hD)e.dispose();hD=r.map(e=>{let t=nT(e);return tD.add(t.root),t}),aD.build(r[Q]),_D===`menu`&&oD.build(TE.outfit),{aim:xO,pitch:SO}=$.players[Q],aO=oO=lO=CO=sO=dO=fO=0,_D===`menu`&&($.phase=`play`,$.time=q.matchTime),uD.hide(),sD.quiet(),gO=yE.map(()=>0),_O=yE.map(()=>0),vO=yE.map(()=>0),yO=yE.map(()=>0),bO=yE.map(()=>0),dD.clear(),cD.clear(),Z(`#feed`).replaceChildren(),Z(`#big`).textContent=``,bD=yD===`team`&&_D===`playing`?$.players.map(e=>EO(e)?bE:xE):yE,gk.forEach((e,t)=>{e.el.querySelector(`b`).textContent=iO[t]??``,e.el.style.setProperty(`--c`,bD[t]),e.el.hidden=!0}),vk.forEach((e,t)=>{e.previousElementSibling.textContent=iO[t]??``,e.parentElement.hidden=t>=iO.length,e.parentElement.style.setProperty(`--c`,bD[t])}),Z(`#hud`).classList.toggle(`team`,yD===`team`),_k.fill(0),fk.chatty(!!CD),CD&&!m6()&&Ck(`กด T ส่งอีโมต`);let a=r[Q].pee;Z(`#pee-name`).textContent=`ฉี่${C2(`pee`,a).name.replace(`ฉี่`,``)}`;for(let e of[Z(`.tank`),...xk])e.style.setProperty(`--fill`,`#${iw(a,3,new W).getHexString()}`)}var tk=!1,nk=!1,rk=()=>document.pointerLockElement===EE;async function ik(){if(m6())return void v6();try{await EE.requestPointerLock()}catch{ak()}}function ak(){(eO=!!CD&&!tO)||(tk?_D===`playing`&&$.phase!==`over`&&ok(!0):nk=!0)}function ok(e){(_D!==`playing`||$.phase===`over`)&&(e=!1),vD=e,Z(`#pause`).hidden=!e,Sk(Z(`#pause-title`),CD?`เกมยังเดินอยู่`:`พักเกม`),Sk(Z(`#quit`),CD?`ออกจากห้อง`:`ออกไปหน้าแรก`),document.documentElement.classList.toggle(`paused`,e),pk(),e&&CD?.order(hk(),$.tick,!0),e&&Z(`#resume`).focus()}document.addEventListener(`pointerlockerror`,ak),document.addEventListener(`pointerlockchange`,()=>{rk()?(tk=!0,nk=eO=!1,ok(!1)):ok(!0)}),Z(`#resume`).onclick=()=>{tO=!0,Z(`#resume`).blur(),ok(!1),ik()},Z(`#quit`).onclick=()=>{CD&&bA.leave(),ek(`menu`)};var sk=new Set,ck=!1,lk=.0022,uk=.0056;function dk(e,t,n){_D!==`playing`||vD||$.phase===`over`||(xO+=e*n*TE.sens,SO=Math.max(-q.maxPitch,Math.min(q.maxPitch,SO-t*n*TE.sens)))}var fk=function(e){let t=document.querySelector(`#pad`),n=t.querySelector(`#stick`),r=n.querySelector(`i`),i=[...t.querySelectorAll(`.t-pee`)],a=t.querySelector(`#t-jump`),o=t.querySelector(`#t-pause`),s=t.querySelector(`#t-say`),c=new Map,l={x:0,y:0,spray:!1,jump:!1},u=!1,d=()=>{let e=[...c.values()];l.spray=e.some(e=>e.job===`pee`),l.jump=e.some(e=>e.job===`jump`);for(let t of[...i,a])t.classList.toggle(`on`,e.some(e=>e.button===t));e.some(e=>e.job===`move`)||(l.x=0,l.y=+!!u,n.style.cssText=``,r.style.transform=u?`translateY(-48px)`:``),n.classList.toggle(`run`,u)};t.addEventListener(`pointerdown`,t=>{let f=t.target,p=[...c.values()].some(e=>e.job===`move`);if(o.contains(f))return e.pause();if(s.contains(f))return e.emote();let m=[...i,a].find(e=>e.contains(f)),h=m?m===a?`jump`:`pee`:t.clientX<innerWidth*.42&&!p?`move`:`look`;c.set(t.pointerId,{job:h,x:t.clientX,y:t.clientY,button:m}),h===`move`&&(u=!1,l.x=l.y=0,n.style.left=`${t.clientX}px`,n.style.top=`${t.clientY}px`,n.style.bottom=`auto`,r.style.transform=``),d()}),t.addEventListener(`pointermove`,t=>{let i=c.get(t.pointerId);if(!i)return;let a=t.clientX-i.x,o=t.clientY-i.y;if(i.job===`move`){let e=Math.hypot(a,o),t=Math.min(1,e/48),s=t<.14?0:t;l.x=e?a/e*s:0,l.y=e?-o/e*s:0,r.style.transform=e?`translate(${a/e*t*48}px, ${o/e*t*48}px)`:``,u=-o>Math.min(91.19999999999999,Math.max(48,i.y-14))&&Math.abs(a)<-o*.5,n.classList.toggle(`run`,u)}else i.x=t.clientX,i.y=t.clientY,e.look(a,o)});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{c.delete(e.pointerId)&&d()});return t.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),{input:l,chatty(e){s.hidden=!e},show(e){t.hidden===e&&(t.hidden=!e)},release(){c.clear(),u=!1,d()}}}({look:(e,t)=>dk(e,t,uk),pause:()=>ok(!0),emote:()=>{sD.pop(),yA.toggle()}}),pk=()=>{sk.clear(),ck=!1,fk.release()};(e=>f6.addEventListener(`change`,()=>{h6()&&e()}))(()=>{_D===`playing`&&ok(!0)}),addEventListener(`keydown`,e=>{if(!(_D!==`playing`||e.ctrlKey||e.metaKey)&&(e.code===`KeyM`&&!e.repeat&&tA(),e.code===`Escape`&&!rk()&&!e.repeat&&ok(!vD),!(vD||$.phase===`over`))){if(CD&&!e.repeat){e.code===`KeyT`&&yA.toggle();let t=Number(/^(?:Digit|Numpad)([1-8])$/.exec(e.code)?.[1]);t&&yA.pick(t-1)}(e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),sk.add(e.code)}}),addEventListener(`keyup`,e=>sk.delete(e.code)),addEventListener(`blur`,()=>{_D===`playing`&&!m6()&&ok(!0)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&_D===`playing`&&ok(!0)}),addEventListener(`mousemove`,e=>{m6()||!rk()&&!nk||Math.abs(e.movementX)>400||Math.abs(e.movementY)>400||dk(e.movementX,e.movementY,lk)}),EE.addEventListener(`mousedown`,e=>{_D!==`playing`||vD||e.button!==0||(ck=tO=!0,!rk()&&!nk&&$.phase!==`over`&&ik())}),addEventListener(`mouseup`,e=>{e.button===0&&(ck=!1)}),EE.addEventListener(`contextmenu`,e=>e.preventDefault());function mk(){let e=(...e)=>+!!e.some(e=>sk.has(e)),t=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`)+fk.input.y,n=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`)+fk.input.x,r=Math.cos(xO),i=Math.sin(xO);return{mx:r*t-i*n,mz:i*t+r*n,aim:xO,pitch:SO,spray:ck||fk.input.spray,jump:sk.has(`Space`)||fk.input.jump}}var hk=()=>({...mk(),mx:0,mz:0,spray:!1,jump:!1}),gk=yE.map(()=>{let e=document.createElement(`div`);return e.className=`tag`,e.innerHTML=`<span class="said" hidden></span><em hidden></em><b></b><div class="bar"><s></s><i></i></div>`,Z(`#tags`).append(e),{el:e,bar:e.querySelector(`.bar`),note:e.querySelector(`em`),said:e.querySelector(`.said`)}}),_k=yE.map(()=>0),vk=yE.map((e,t)=>{let n=document.createElement(`li`);return t===Q&&(n.className=`me`),n.innerHTML=`<span></span><span>0</span>`,Z(`#scores`).append(n),n.lastElementChild});function yk(e,t){let n=`scaleX(${Math.min(100,t)/100})`;for(let t of e.children)t.style.transform=n;e.dataset.level=t<40?`good`:t<70?`hurt`:`low`}var bk=Array.from({length:4},()=>{let e=document.createElement(`li`);return e.innerHTML=`<span></span><i></i>`,e.hidden=!0,Z(`#perks`).append(e),e}),xk=[...document.querySelectorAll(`.t-pee`)],Sk=(e,t)=>{e.textContent!==t&&(e.textContent=t)};function Ck(...e){let t=document.createElement(`p`);for(let n of e){if(typeof n==`string`){t.append(n);continue}let e=document.createElement(`span`);e.textContent=iO[n],e.style.setProperty(`--c`,bD[n]),t.append(e)}for(Z(`#feed`).append(t);Z(`#feed`).childElementCount>4;)Z(`#feed`).firstElementChild.remove();setTimeout(()=>t.remove(),4500)}function wk(e,t,n=!1,r=``){let i=Z(`#big`);i.textContent=e,i.className=`${n?`sm`:``} ${r}`,wE||i.animate([{scale:1.7,opacity:0},{scale:1,opacity:1}],{duration:220,easing:`cubic-bezier(.16, 1.2, .3, 1)`}),cO=uO+t}function Tk(e){let t=e=>$.players[e].pee;if(e.type===`splash`){e.hit<0&&e.y<.05&&(rD.puddles.paint(e.x,e.z,.75,t(e.by),$.tick),uO>vO[e.by]&&(vO[e.by]=uO+.11,rD.puddles.ripple(e.x,e.z,1)));let n=_D===`playing`&&e.hit===Q,r=iw(t(e.by),$.tick,ij);if(!n&&uO>yO[e.by]){yO[e.by]=uO+.055;let t=e.hit<0?null:$.players[e.hit],n=t?.6:0;dD.add(e.hit<0&&e.y<.05?`crown`:`burst`,e.x+(t?t.x-e.x:0)*n,e.y,e.z+(t?t.z-e.z:0)*n,(e.hit<0?.13:.17)+Math.random()*.09,r)}if(!n&&uO>bO[e.by]&&(bO[e.by]=uO+.2,dD.add(`mist`,e.x,e.y+.08,e.z,.3+Math.random()*.2,r,.12,.34,.05)),n){let n=$.players[e.by],r=$.players[Q];cD.hit(iw(t(e.by),$.tick,ij),Math.sin(Math.atan2(n.z-r.z,n.x-r.x)-xO)),pO=e.by,fO=uO+.5;return}return _D===`playing`&&e.by===Q&&e.hit>0&&(dO=uO+.12),iD.burst(e.x,e.y,e.z,e.hit>=0?3:2,e.hit>=0?2.4:1.5,t(e.by))}if(e.type===`soak`){let n=$.players[e.who];iD.burst(n.x,n.y+1.1,n.z,60,5,t(e.by))}if(e.type===`burst`){let t=$.players[e.who];rD.puddles.paint(t.x,t.z,1.6,t.pee,5),rD.puddles.ripple(t.x,t.z,2),iD.burst(t.x,.5,t.z,60,4,t.pee)}_D===`playing`&&(e.type===`soak`?(Ck(e.by,e.king?` ล้มราชา `:` ฉี่ใส่ `,e.who,` +${e.points}`),e.by===Q&&(sD.score(),wk(`${e.king?`ล้มราชา!`:e.combo>1?Ek[Math.min(e.combo,5)-2]:`${iO[e.who]} เปียกโชก!`} +${e.points}`,1.3,!0,`good`)),e.who===Q&&(cD.flood(iw(t(e.by),3,ij)),sD.soaked(),wk(`โดน ${iO[e.by]} ฉี่จนเปียกโชก`,2.4,!0,`bad`),sO=.4)):e.type===`burst`?(Ck(e.who,` อั้นไม่ไหว ราดกลางสนาม`),e.who===Q&&(sD.burst(),wk(`ราดแล้ว...`,1.8,!0,`bad`),sO=.3)):e.type===`respawn`&&e.who===Q?({aim:xO,pitch:SO}=$.players[Q],cD.wipe(),sD.pop()):e.type===`jet`?e.who===Q&&(sD.jet(e.power),e.power>.6&&(sO=Math.max(sO,.12))):e.type===`gift`?(sD.gift(),Ck(`${oE[e.kind].name} โผล่กลางสนาม`)):e.type===`take`?(Ck(e.who,` ได้${oE[e.kind].name}`),e.who===Q&&(sD.take(),wk(oE[e.kind].note,1.6,!0,`good`))):e.type===`torn`?e.who===Q&&(sD.torn(),wk(`เสื้อกันฝนขาดแล้ว!`,1.2,!0,`bad`)):e.type===`gold`?(sD.gold(),wk(`นาทีทอง! แต้มคูณสอง`,2,!0,`good`)):e.type===`drink`&&e.who===Q?sD.gulp(e.big):e.type===`jump`&&e.who===Q?sD.jump():e.type===`whistle`?(sD.whistle(),sD.unzip(),wk(`ถกกางเกง!`,q.dropTime,!0)):e.type===`go`?wk(`ฉี่!`,.8,!1,`good`):e.type===`over`&&(sD.beep(!0),wk(`หมดเวลา!`,1.4),pk()))}var Ek=[`โชกซ้อนสอง!`,`โชกซ้อนสาม!`,`โชกสี่คนรวด!`,`น้ำท่วมสนาม!`],eA=new U;function tA(){let e=Z(`#mute`),t=e.getAttribute(`aria-pressed`)!==`true`;e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,t?`เปิดเสียง`:`ปิดเสียง`),sD.setMuted(t)}var nA=()=>{sD.unlock(),document.activeElement?.blur(),pk(),ek(`playing`),ik()},rA=0,iA=e=>{e?(document.body.dataset.page=`bots`,rA=performance.now()):delete document.body.dataset.page,Z(e?`#play`:`#solo`).focus({preventScroll:!0})},aA=e=>{performance.now()-rA<350||(delete document.body.dataset.page,yD=e,nA())};Z(`#solo`).onclick=()=>iA(!0),Z(`#b-back`).onclick=()=>iA(!1);var oA=E3.map(({name:e,hint:t},n)=>{let r=document.createElement(`button`),i=document.createElement(`small`);return r.type=`button`,i.textContent=t,r.append(e,i),r.onclick=()=>{TE.level=n,dE(TE),sD.unlock(),sD.pop(),sA()},r}),sA=()=>oA.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===TE.level)));Z(`#b-levels`).append(...oA),sA(),Z(`#play`).onclick=()=>aA(`solo`),Z(`#team`).onclick=()=>aA(`team`),addEventListener(`keydown`,e=>{e.code===`Escape`&&document.body.classList.contains(`menu`)&&document.body.dataset.page===`bots`&&iA(!1)}),Z(`#again`).onclick=()=>{CD?ek(`menu`):nA()},Z(`#home`).onclick=()=>{CD&&bA.leave(),ek(`menu`)};var cA=e=>{Z(`#help`).hidden=!e,Z(`#menu`).inert=e,Z(e?`#help-close`:`#how`).focus({preventScroll:!0}),Z(`#help`).scrollTop=0};Z(`#how`).onclick=()=>cA(!0),Z(`#help-close`).onclick=()=>cA(!1),addEventListener(`keydown`,e=>{e.code===`Escape`&&!Z(`#help`).hidden&&cA(!1)}),function(){let e=hb(`#coffee`),t=hb(`#c-qr`),n=hb(`#c-less`),r=hb(`#c-more`),i=1,a=0,o=()=>i*70,s=e=>{hb(`#c-note`).textContent=e,clearTimeout(a),a=window.setTimeout(()=>{hb(`#c-note`).textContent=``},5e3)};function c(){let e=function(e){let t=[...new TextEncoder().encode(e)],n=1;for(;n<=10&&(db(n)-lb[n]*ub[n])*8<4+(n<10?8:16)+t.length*8;)n++;if(n>10)throw Error(`ข้อความยาวเกินไปสำหรับ QR`);let r=[],i=(e,t)=>{for(let n=t-1;n>=0;n--)r.push(e>>>n&1)},a=db(n)-lb[n]*ub[n];i(4,4),i(t.length,n<10?8:16),t.forEach(e=>i(e,8)),i(0,Math.min(4,a*8-r.length)),i(0,(8-r.length%8)%8);for(let e=236;r.length<a*8;e^=253)i(e,8);let o=Array.from({length:a},(e,t)=>r.slice(t*8,t*8+8).reduce((e,t)=>e*2+t,0)),s=a%ub[n],c=Math.floor(a/ub[n]),l=[],u=[];for(let e=0,t=0;e<ub[n];e++){let r=c+ +(e>=ub[n]-s);l.push(o.slice(t,t+=r)),u.push(pb(l[e],lb[n]))}let d=[];for(let e=0;e<=c;e++)for(let t of l)e<t.length&&d.push(t[e]);for(let e=0;e<lb[n];e++)for(let t of u)d.push(t[e]);let f=n*4+17,p=Array.from({length:f},()=>Array(f).fill(!1)),m=Array.from({length:f},()=>Array(f).fill(!1)),h=(e,t,n)=>{e>=0&&t>=0&&e<f&&t<f&&(p[t][e]=n,m[t][e]=!0)};for(let e=0;e<f;e++)h(6,e,e%2==0),h(e,6,e%2==0);for(let[e,t]of[[3,3],[f-4,3],[3,f-4]])for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n));h(e+r,t+n,i!==2&&i!==4)}if(n>1){let e=Math.floor(n/7)+2,t=Math.ceil((f-13)/(e*2-2))*2,r=[6,...Array.from({length:e-1},(n,r)=>f-7-(e-2-r)*t)];r.forEach((t,n)=>r.forEach((r,i)=>{if(!(!n&&!i||!n&&i===e-1||n===e-1&&!i))for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)h(r+n,t+e,Math.max(Math.abs(n),Math.abs(e))!==1)}))}if(n>=7){let e=n;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=n<<12|e;for(let e=0;e<18;e++){let n=f-11+e%3,r=Math.floor(e/3),i=(t>>>e&1)==1;h(n,r,i),h(r,n,i)}}let g=e=>{let t=e;for(let e=0;e<10;e++)t=t<<1^(t>>>9)*1335;let n=(e<<10|t)^21522,r=e=>(n>>>e&1)==1;for(let e=0;e<=5;e++)h(8,e,r(e));h(8,7,r(6)),h(8,8,r(7)),h(7,8,r(8));for(let e=9;e<15;e++)h(14-e,8,r(e));for(let e=0;e<8;e++)h(f-1-e,8,r(e));for(let e=8;e<15;e++)h(8,f-15+e,r(e));h(8,f-8,!0)};g(0);for(let e=f-1,t=0;e>=1;e-=2){e===6&&(e=5);for(let n=0;n<f;n++)for(let r=0;r<2;r++){let i=e-r,a=e+1&2?n:f-1-n;!m[a][i]&&t<d.length*8&&(p[a][i]=(d[t>>>3]>>>7-(t&7)&1)==1,t++)}}let _=[(e,t)=>(e+t)%2,(e,t)=>t%2,e=>e%3,(e,t)=>(e+t)%3,(e,t)=>(Math.floor(e/3)+Math.floor(t/2))%2,(e,t)=>e*t%2+e*t%3,(e,t)=>(e*t%2+e*t%3)%2,(e,t)=>((e+t)%2+e*t%3)%2],v=e=>{for(let t=0;t<f;t++)for(let n=0;n<f;n++)!m[t][n]&&_[e](n,t)===0&&(p[t][n]=!p[t][n])},y=0,b=1/0;for(let e=0;e<8;e++){v(e),g(e);let t=mb(p);t<b&&(b=t,y=e),v(e)}return v(y),g(y),p}(function(e,t){let n=e.replace(/\D/g,``);if(!/^0\d{9}$/.test(n)||!(t>0))throw Error(`เบอร์หรือจำนวนเงินไม่ถูกต้อง`);let r=cb(`00`,`01`)+cb(`01`,`12`)+cb(`29`,cb(`00`,`A000000677010111`)+cb(`01`,`0066${n.slice(1)}`))+cb(`53`,`764`)+cb(`54`,t.toFixed(2))+cb(`58`,`TH`)+`6304`;return r+function(e){let t=65535;for(let n=0;n<e.length;n++){t^=e.charCodeAt(n)<<8;for(let e=0;e<8;e++)t=(t&32768?t<<1^4129:t<<1)&65535}return t.toString(16).toUpperCase().padStart(4,`0`)}(r)}(`0936027014`,o())),a=e.length+8,s=t.getContext(`2d`);t.width=t.height=a*12,s.fillStyle=`#fff`,s.fillRect(0,0,a*12,a*12),s.fillStyle=`#000`,e.forEach((e,t)=>e.forEach((e,n)=>{e&&s.fillRect((n+4)*12,(t+4)*12,12,12)})),t.setAttribute(`aria-label`,`QR พร้อมเพย์ ${o()} บาท`),hb(`#c-cups`).textContent=`${i} แก้ว`,hb(`#c-total`).textContent=`${o().toLocaleString(`th-TH`)} บาท`,n.disabled=i<=1,r.disabled=i>=20}let l=e=>{i=Math.max(1,Math.min(20,i+e)),c()},u=t=>{t&&(i=1,c(),hb(`#c-note`).textContent=``),e.hidden=!t,e.scrollTop=0,hb(`#menu`).inert=t,hb(t?`#c-close`:`#treat`).focus({preventScroll:!0})};async function d(){let e=document.createElement(`canvas`),n=e.getContext(`2d`),r=t.width,i=o();e.width=r,e.height=r+130,n.fillStyle=`#fff`,n.fillRect(0,0,r,e.height),n.drawImage(t,0,0),n.fillStyle=`#17102f`,n.textAlign=`center`,n.font=`600 40px Mitr, sans-serif`,n.fillText(`เลี้ยงกาแฟ ${i} บาท`,r/2,r+25),n.font=`400 28px Mitr, sans-serif`,n.fillText(`Take A Pee`,r/2,r+75);let a=await new Promise(t=>e.toBlob(t,`image/png`));if(!a)return s(`บันทึกรูปไม่ได้ ลองจับภาพหน้าจอแทน`);let c=new File([a],`take-a-pee-coffee-${i}.png`,{type:`image/png`});if(m6()&&navigator.canShare?.({files:[c]}))try{await navigator.share({files:[c]});return}catch(e){if(e.name===`AbortError`)return}let l=document.createElement(`a`);l.href=URL.createObjectURL(a),l.download=c.name,l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e4),s(`บันทึกรูปแล้ว เปิดรูปนี้ในแอปธนาคารได้เลย`)}hb(`#treat`).onclick=()=>u(!0),hb(`#c-close`).onclick=()=>u(!1),n.onclick=()=>l(-1),r.onclick=()=>l(1),hb(`#c-save`).onclick=()=>void d(),addEventListener(`keydown`,t=>{t.code===`Escape`&&!e.hidden&&u(!1)})}(),Z(`#turn`).hidden=!_6,Z(`#turn`).onclick=()=>void v6(),Z(`#mute`).onclick=()=>{tA(),Z(`#mute`).blur()};var lA=Z(`#sens`),uA=()=>{Z(`#sens-out`).textContent=TE.sens.toFixed(1),lA.style.setProperty(`--v`,`${(TE.sens-.2)/2.8*100}%`)};lA.value=String(TE.sens),uA(),lA.oninput=()=>{TE.sens=Number(lA.value),uA(),dE(TE)};var dA=null,fA=`classic`,pA=`pee`,mA=[],hA=0,gA={...t4([``],1).players[0],tank:45},_A=function(e,t){let n=`pee`,r=``,i=null,a=e=>S2.find(t=>t.id===e),o=t=>({...e.outfit,...n===`set`?a(t)?.wear:{[n]:t}}),s=t=>Object.entries(n===`set`?a(t)?.wear??{shirt:``}:{[n]:t}).every(([t,n])=>e.outfit[t]===n),c=()=>n===`set`?S2.find(e=>s(e.id))?.id??``:e.outfit[n],l=t=>{if(n===`set`){let n=a(t);return n?mE(e,n):0}return fE(e,n,t)?0:C2(n,t).price},u=hE.map(([e,t])=>{let i=document.createElement(`button`);return i.type=`button`,i.role=`tab`,i.innerHTML=`<svg class="icon" aria-hidden="true"><use href="#i-${e}" /></svg>${t}`,i.onclick=()=>{n=e,r=c(),d(!0)},vE(`#w-tabs`).append(i),{slot:e,b:i}});function d(c){f();for(let e of u)e.b.setAttribute(`aria-selected`,String(e.slot===n)),e.b.tabIndex=e.slot===n?0:-1;c&&(n!==`pee`&&(i??=function(){let e=new i2({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setPixelRatio(1),e.setSize(144,144,!1),e.toneMapping=4;let t=new wi,n=new ih(26,1,.1,20),r=new dh(0xffe9cc,3.2),i=new dh(0xbcd4ff,2);r.position.set(-2,3,4),i.position.set(3,2,-3),t.add(new ym(0xf4f6ff,9075814,1.7),r,i);let a=[1.63,.85],o={hair:a,dye:a,beard:[1.58,.75],hat:[1.66,.95],glasses:[1.63,.75],skin:a,shirt:[1.22,1.75],pants:[.55,2.4],shoes:[.1,.95]},s={aim:Math.PI/2,pitch:0,tank:30,wet:0,slipping:!1,spraying:!1,sip:0,vx:0,vz:0,invulnT:0,mode:`normal`,grounded:!0},c=new W;return(r,i)=>{let a=nT(i),[l,u]=(r===`set`?void 0:o[r])??[.88,4.2];t.add(a.root),a.update(s,0,0,0,.5,.5,{hold:0,cheer:!1,wetColor:c}),a.root.rotation.y=-.45,n.position.set(0,l+.08*u,u),n.lookAt(0,l,0),e.render(t,n);let d=e.domElement.toDataURL();return a.dispose(),d}}()),vE(`#w-items`).className=n===`pee`?`pees`:``,vE(`#w-items`).replaceChildren(...(n===`set`?S2:y2[n]).map(a=>{let s=document.createElement(`button`);if(s.type=`button`,s.dataset.id=a.id,n===`pee`){let e=v2[a.id],t=document.createElement(`i`),n=document.createElement(`b`);t.className=`drop`,n.textContent=a.name,t.style.background=e.color===`rainbow`?`linear-gradient(#ff6b6b,#ffd42a,#5fd38d,#5aa9ff,#b07cf0)`:`#${e.color.toString(16).padStart(6,`0`)}`,s.append(t,n)}else{let e=document.createElement(`img`);e.alt=``,e.width=e.height=88,e.src=i(n,o(a.id));let t=document.createElement(`b`);t.textContent=a.name,s.append(e,t)}let c=document.createElement(`em`);return s.append(c),s.onclick=()=>function(n){r=n,l(n)===0&&(e.outfit=o(n),dE(e)),t.sound(`pick`),d(!1)}(a.id),s})));for(let e of vE(`#w-items`).querySelectorAll(`button`)){let t=e.dataset.id,n=l(t);e.setAttribute(`aria-pressed`,String(t===r));let i=e.querySelector(`em`);i.className=n?`cost`:``,n?gE(i,String(n)):i.textContent=s(t)?`ใช้อยู่`:``,e.classList.toggle(`locked`,n>0)}vE(`#w-about`).hidden=n!==`pee`,n===`pee`&&(vE(`#w-about p`).textContent=v2[r].note,vE(`#w-about dl`).replaceChildren(...function(e){let t=v2[e],n=_E(e),r=e=>`${Math.round(e*100)}%`;return[[`ไกล`,`${n.toFixed(1)} ม.`,n/_E(`classic`)],[`เปียก`,r(t.wet*t.strands),t.wet*t.strands],[`ประหยัด`,r(1/t.drain),1/t.drain]]}(r).map(([e,t,n])=>{let r=document.createElement(`div`),i=document.createElement(`dt`),a=document.createElement(`dd`),o=document.createElement(`i`);return i.textContent=e,a.textContent=t,r.className=n>1.02?`more`:n<.98?`less`:``,o.style.setProperty(`--k`,String(Math.min(1,n/1.4))),r.append(i,a,o),r})));let p=l(r),m=p>0,h=p-e.coins,g=n===`set`?`เซ็ต${a(r)?.name??``}`:C2(n,r).name;vE(`#w-buy`).hidden=!m,vE(`#w-buy`).disabled=h>0;let _=document.createElement(`span`);_.className=`cost`,gE(_,String(p)),vE(`#w-buy`).replaceChildren(`ซื้อ${n===`set`?``:` `}${g}`,_),vE(`#w-note`).classList.toggle(`short`,m&&h>0),vE(`#w-note`).textContent=m&&h>0?`ขาดอีก ${h} เหรียญ ลงแข่งเพื่อเก็บเพิ่ม`:m?`กำลังลองใส่ ยังไม่ได้ซื้อ`:``,t.change(o(r),n)}function f(){for(let t of document.querySelectorAll(`#wallet, #wardrobe .coins`))gE(t,String(e.coins))}vE(`#w-tabs`).onkeydown=e=>{let t=e.key===`ArrowDown`||e.key===`ArrowRight`?1:e.key===`ArrowUp`||e.key===`ArrowLeft`?-1:0;if(!t)return;e.preventDefault();let r=u[(u.findIndex(e=>e.slot===n)+t+u.length)%u.length].b;r.click(),r.focus()},vE(`#w-buy`).onclick=()=>{let i=a(r);(n===`set`?i&&function(e,t){let n=mE(e,t);return e.coins<n?!1:(e.coins-=n,e.owned.push(...pE(e,t).map(([e,t])=>`${e}:${t}`)),Object.assign(e.outfit,t.wear),dE(e),!0)}(e,i):function(e,t,n){let{price:r}=C2(t,n);return fE(e,t,n)||e.coins<r?!1:(e.coins-=r,e.owned.push(`${t}:${n}`),e.outfit[t]=n,dE(e),!0)}(e,n,r))&&(t.sound(`buy`),d(!1),vE(`#w-items [data-id="${r}"]`).focus())};let p=vE(`#w-name`);return p.value=e.name,p.onchange=()=>{e.name=p.value.trim().slice(0,12)||m3(),p.value=e.name,dE(e)},vE(`#w-done`).onclick=()=>t.close(),f(),{open(){n=`pee`,r=c(),d(!0)},setCoins:f}}(TE,{change(e,t){dA?.dispose(),dA=nT(e),tD.add(dA.root),t!==pA&&(sj.zoom=1),(fA!==e.pee||t!==pA)&&(mA=[],EA=0);let n=t!==pA;fA=e.pee,pA=t,n&&!sj.used&&uj()},close:()=>{bA.dressed(),ek(`menu`)},sound:e=>{sD.unlock(),e===`buy`?sD.buy():sD.pop()}}),vA=()=>{TO(`wardrobe`),lj.clear(),uj();for(let e of hD)e.root.visible=!1;_A.open(),Z(`#w-done`).focus({preventScroll:!0})};Z(`#dress`).onclick=Z(`#shop`).onclick=Z(`#r-dress`).onclick=vA;var yA=function(e){let t=document.querySelector(`#emotes`),n=-1500,r,i=e=>{clearTimeout(r),t.hidden=!e,e&&document.body.classList.contains(`playing`)&&(r=setTimeout(()=>i(!1),6e3))},a=t=>{i(!1);let r=performance.now();r-n<1500||(n=r,e(t))};return t.append(...e6.map((e,n)=>{let r=document.createElement(`button`),i=document.createElement(`kbd`);return r.type=`button`,r.innerHTML=pT(n),i.textContent=String(n+1),r.append(e,i),r.onpointerdown=e=>{e.pointerType===`touch`&&document.body.classList.contains(`playing`)&&(e.preventDefault(),a(n))},r.onclick=()=>{t.hidden||a(n)},r})),addEventListener(`pointerdown`,e=>{!t.hidden&&document.body.classList.contains(`menu`)&&!e.target.closest(`#emotes, #r-emote`)&&i(!1)}),addEventListener(`keydown`,e=>{e.code===`Escape`&&i(!1)}),{pick:a,show:i,toggle:()=>i(!!t.hidden),get open(){return!t.hidden}}}(e=>bA.emote(e)),bA=function(e,t){let n=null,r=null,i=0,a=!1,o=!1,s,c,l=new Map,u=new Set,d=!1,f=`solo`,p=``,m=e=>{clearTimeout(c),nE(`#f-say`).textContent=nE(`#r-say`).textContent=e},h=(e,t=5)=>{m(e),c=setTimeout(()=>m(``),t*1e3)};function g(e){clearInterval(s),t.emotes(!1),e?document.body.dataset.page=e:delete document.body.dataset.page,e===`rooms`&&(_(),s=setInterval(()=>{!document.hidden&&!o&&document.body.classList.contains(`menu`)&&_()},8e3))}async function _(){try{let e=await bT();nE(`#rooms`).classList.toggle(`closed`,!e.open),!e.open&&d&&(d=!1,w()),v(e.rooms)}catch(e){v([],_T(e instanceof vT?e.message:`down`))}}function v(e,n=``){let r=document.activeElement?.dataset.k;nE(`#f-list`).replaceChildren(...e.map(e=>{let n=document.createElement(`button`),r=document.createElement(`b`),i=document.createElement(`small`),a=document.createElement(`em`);return n.type=`button`,n.dataset.k=e.code,n.disabled=e.people>=6,r.textContent=`ห้องของ ${e.host||`ผู้เล่น`}`,i.textContent=[rE[e.rules],e.people>=6?`เต็มแล้ว`:e.playing?`กำลังแข่ง เข้าไปรอรอบหน้า`:`รอเริ่ม`,e.bots?`มีบอท ${e.bots}`:``].filter(Boolean).join(` · `),a.textContent=`${e.people}/6`,n.append(r,i,a),n.onclick=()=>{t.tap(),b(e.code)},n})),nE(`#f-empty`).textContent=n||(e.length?``:`ยังไม่มีห้องเปิดอยู่ กดเข้าเล่นด่วนเพื่อเปิดห้องแรก`),r&&nE(`#f-list`).querySelector(`[data-k="${r}"]`)?.focus()}async function y(e){if(!a){a=!0,m(``),nE(`#rooms`).setAttribute(`aria-busy`,`true`);try{await e()}catch(e){m(_T(e instanceof vT?e.message:`down`))}a=!1,nE(`#rooms`).removeAttribute(`aria-busy`)}}let b=e=>y(()=>S(e)),x=`เน็ตหลุด กำลังต่อกลับ`;async function S(a,o=``){n?.close(),n=null,l.clear(),n=await tE(a,e,{room(e,t){r=e,i=t,T()},start(e){n&&!t.back(e.id)&&t.start(n,e)},missed(){t.lost(),m(`แมตช์จบไปแล้วระหว่างที่เน็ตหลุด`)},sorry(e){m(_T(e))},say(e,n,r){let i=performance.now()+2600;l.set(e,{n:r,until:i}),T(),setTimeout(()=>{l.get(e)?.until===i&&(l.delete(e),T())},2600),t.emote(n,r)},cut(e){e?m(x):nE(`#r-say`).textContent===x&&m(``)},lost(e){e===`kicked`&&u.add(a),n=r=null,t.lost(),g(`rooms`),m(_T(e))}},o),g(`room`),nE(`#r-go`).focus({preventScroll:!0})}function C(e){o=e,m(``),nE(`#f-tab-join`).setAttribute(`aria-selected`,String(!e)),nE(`#f-tab-make`).setAttribute(`aria-selected`,String(e)),nE(`#f-join`).hidden=e,nE(`#f-make`).hidden=!e}function w(){for(let e of document.querySelectorAll(`#f-make [data-open]`))e.setAttribute(`aria-pressed`,String(e.dataset.open===`1`===d));for(let e of document.querySelectorAll(`#f-make [data-rules]`))e.setAttribute(`aria-pressed`,String(e.dataset.rules===f))}function T(){if(!r)return;let a=r,o=a.host===i,s=((e,t)=>t===e.host||e.open)(a,i),c=document.activeElement?.dataset.k,u=a.seats.findIndex(e=>e?.kind===`human`&&e.key===i),d=a.rules===`team`,f=(e,r)=>()=>{t.tap(),n?.ask({t:e,seat:r})};nE(`#r-kind`).textContent=a.open?`ห้องสาธารณะ`:`ห้องส่วนตัว`,nE(`#r-code`).textContent=a.code,nE(`#r-seats`).classList.toggle(`team`,d),nE(`#r-seats`).replaceChildren(...a.seats.map((e,t)=>{let n=document.createElement(`li`),r=document.createElement(`b`),s=document.createElement(`span`);if(s.className=`tools`,n.className=e?e.kind:`empty`,d&&(n.dataset.side=m2.team[t]===m2.team[Math.max(0,u)]?`us`:`them`),!e)o?s.append(aE(`bot${t}`,`เพิ่มบอท`,`เพิ่มบอทช่อง ${t+1}`,f(`bot`,t),`bot`)):r.textContent=`ว่าง`,d&&m2.team[t]!==m2.team[u]&&s.append(aE(`move${t}`,`ย้ายมา`,`ย้ายมานั่งช่อง ${t+1}`,f(`move`,t)));else{let c=e.kind===`human`&&e.key===i,u=e.kind===`human`&&e.key===a.host;if(r.textContent=e.name,e.kind===`human`&&e.away){n.classList.add(`away`);let e=document.createElement(`em`);e.textContent=`เน็ตหลุด`,s.append(e)}c&&n.classList.add(`me`);let d=e.kind===`human`?l.get(e.key):void 0;if(d&&n.append(mT(d.n)),n.append(iE(u?`crown`:e.kind===`bot`?`bot`:`solo`)),u&&(r.title=`เจ้าของห้อง`),e.kind===`bot`){let{name:n,hint:r}=E3[e.level];if(o)s.append(aE(`level${t}`,n,`ความเก่งของ ${e.name} ตอนนี้ ${n} (${r}) กดเพื่อเปลี่ยน`,f(`level`,t)));else{let e=document.createElement(`em`);e.textContent=n,s.append(e)}}o&&!c&&s.append(aE(`clear${t}`,``,e.kind===`bot`?`เอาบอท ${e.name} ออก`:`ให้ ${e.name} ออกจากห้อง`,f(`clear`,t),`x`))}return n.append(r,s),n}));for(let e of document.querySelectorAll(`#r-rules button`))e.setAttribute(`aria-pressed`,String(e.dataset.rules===a.rules)),e.disabled=!o||a.playing;let m=function(e){let t=e.seats.flatMap((t,n)=>t?[m2[e.rules][n]]:[]);return t.length<2?`few`:new Set(t).size<2?`side`:null}(a),g=a.seats.find(e=>e?.kind===`human`&&e.key===a.host)?.name??``;nE(`#r-go`).disabled=!s||a.playing||m!==null,nE(`#r-go`).hidden=!s,nE(`#r-wait`).textContent=a.playing?`กำลังแข่งอยู่ รอเล่นรอบถัดไป`:s?m===`few`?`เพิ่มบอท หรือรอเพื่อนเข้ามาอย่างน้อย 1 คน`:m===`side`?`ต้องมีผู้เล่นทั้งสองทีม`:`ผู้เล่น ${a.seats.filter(e=>e?.kind===`human`).length} คน พร้อมเริ่ม`:`รอ ${g} กดเริ่ม`;let _=a.seats[u]?.name,v=_&&C3(e.name)?`ชื่อที่ตั้งไว้ใช้ในห้องไม่ได้ เพื่อนเห็นคุณเป็น ${_}`:``;nE(`#r-name`).textContent=m6()?``:v,m6()&&v&&p!==a.code&&(p=a.code,h(v,8)),c&&nE(`#r-seats`).querySelector(`[data-k="${c}"]`)?.focus()}async function E(){if(!r)return;let e=`${location.origin}${location.pathname}#room=${r.code}`;if(m6()&&navigator.share)try{await navigator.share({title:`Take A Pee`,text:`มาฉี่ใส่กัน รหัสห้อง ${r.code}`,url:e});return}catch(e){if(e.name===`AbortError`)return}try{await navigator.clipboard.writeText(e),h(`คัดลอกลิงก์แล้ว ส่งให้เพื่อนได้เลย`)}catch{h(`คัดลอกไม่ได้ บอกรหัส ${r.code} ให้เพื่อนแทน`)}}function D(){n?.close(),n=r=null,m(``),g(`rooms`)}let O=nE(`#online`);O.disabled=!1,O.querySelector(`use`).setAttribute(`href`,`#i-globe`),O.querySelector(`small`).textContent=`ออนไลน์ สูงสุด 6 คน`,O.onclick=()=>{t.tap(),m(``),g(`rooms`),nE(`#f-back`).focus({preventScroll:!0})},nE(`#f-back`).onclick=()=>{g(null),O.focus({preventScroll:!0})},nE(`#f-tab-join`).onclick=()=>{t.tap(),C(!1),_()},nE(`#f-tab-make`).onclick=()=>{t.tap(),C(!0)};let k=nE(`#f-code`),A=()=>{k.value=T3(k.value),nE(`#f-enter`).disabled=k.value.length<4};k.oninput=A,k.onkeydown=e=>{let t=/^(?:Key([A-Z])|Digit(\d))$/.exec(e.code);!t||e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1||e.key<=`~`||(e.preventDefault(),k.setRangeText(t[1]??t[2],k.selectionStart??0,k.selectionEnd??0,`end`),A())},nE(`#f-form`).onsubmit=e=>{e.preventDefault(),k.value.length===4&&(t.tap(),b(k.value))};for(let e of document.querySelectorAll(`#f-make [data-open]`))e.onclick=()=>{t.tap(),d=e.dataset.open===`1`,w()};for(let e of document.querySelectorAll(`#f-make [data-rules]`))e.onclick=()=>{t.tap(),f=e.dataset.rules,w()};nE(`#f-create`).onclick=()=>{t.tap(),y(async()=>{let e=await((e,t)=>yT(`/rooms`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({device:ST(),open:e,rules:t})}))(d,f);await S(e.code),h(e.left?`วันนี้สร้างได้อีก ${e.left} ห้อง`:`ห้องนี้เป็นห้องสุดท้ายของวันนี้`)})};for(let e of document.querySelectorAll(`#r-rules button`))e.onclick=()=>{t.tap(),n?.ask({t:`rules`,rules:e.dataset.rules})};function j(){let e=T3(/^#room=([^&]*)/.exec(location.hash)?.[1]??``),t=function(){try{let e=JSON.parse(sessionStorage.getItem(TT)??`null`);return typeof e?.code==`string`&&typeof e.pass==`string`?e:null}catch{return null}}();!e&&t&&!r?(g(`rooms`),y(async()=>{try{await S(t.code,t.pass)}catch{g(null)}})):e.length===4&&(history.replaceState(null,``,location.pathname+location.search),r?.code!==e&&(g(`rooms`),k.value=e,A(),b(e)))}return nE(`#r-go`).onclick=()=>{t.tap(),n?.ask({t:`start`})},nE(`#f-quick`).onclick=()=>{t.tap(),y(async()=>{m(`กำลังหาห้อง`);for(let t=0;t<4;t++){let{code:t,made:n}=await xT([...u]);try{await S(t)}catch(e){if(!(e instanceof vT)||![`full`,`kicked`,`none`].includes(e.message))throw e;u.size>15&&u.clear(),u.add(t);continue}if(m6()&&C3(e.name))return;n?h(`เปิดห้องใหม่ให้แล้ว เพิ่มบอทเล่นรอคนอื่นได้เลย`,8):m(``);return}throw new vT(`noroom`)})},nE(`#r-emote`).onclick=()=>{t.tap(),t.emotes()},nE(`#r-invite`).onclick=()=>{t.tap(),E()},nE(`#r-leave`).onclick=()=>{t.tap(),D()},addEventListener(`keydown`,e=>{e.code===`Escape`&&document.body.classList.contains(`menu`)&&document.body.dataset.page===`rooms`&&nE(`#f-back`).click()}),w(),addEventListener(`hashchange`,j),{leave:D,fromLink:j,emote(e){n?.ask({t:`say`,n:e})},dressed(){n?.ask({t:`me`,name:e.name,outfit:e.outfit})}}}(TE,{start:(e,t)=>{sD.unlock(),document.activeElement?.blur(),pk(),ek(`playing`,{link:e,start:t}),ik()},lost:()=>{CD&&(rk()&&document.exitPointerLock(),ek(`menu`))},back:e=>!CD||e!==wD?!1:(xD.clear(),SD.clear(),!0),tap:()=>{sD.unlock(),sD.pop()},emote:function(e,t){if(!CD||_D!==`playing`||!(t in e6))return;let n=c6(ED)(e),r=gk[n];if(!(e<0||!iO[n])){if(sD.pop(),n===Q||r.el.hidden)return Ck(n,`: ${e6[t]}`);r.said.replaceChildren(mT(t)),_k[n]=uO+2.6}},emotes:e=>{e===void 0?yA.toggle():yA.show(e)}}),xA=-.2,SA=-.42,CA=Math.max(...Object.keys(v2).map(_E)),wA=new lu(1,48).rotateX(-Math.PI/2);for(let e=1,t=wA.attributes.position;e<t.count;e++){let n=Math.atan2(t.getZ(e),t.getX(e)),r=.86+.09*Math.sin(n*3+1)+.05*Math.sin(n*5);t.setXYZ(e,t.getX(e)*r,0,t.getZ(e)*r)}var TA=[0,1,2].map(()=>{let e=new nc(wA,new sp({roughness:.22,envMapIntensity:.35,transparent:!0,opacity:.78,depthWrite:!1}));return e.visible=!1,tD.add(e),e}),EA=0,ej=0,tj=0,nj=new U,rj=new U,ij=new W,aj=new U(0,.8,3.6),oj={yaw:0,pitch:.09,zoom:1},sj={...oj,y:0,p:.09,z:1,used:!1},cj=e=>{sj.zoom=hn.clamp(sj.zoom*e,.35,1.9)},lj=new Map;EE.addEventListener(`pointerdown`,e=>{_D===`wardrobe`&&e.button===0&&(lj.set(e.pointerId,{x:e.clientX,y:e.clientY}),EE.setPointerCapture(e.pointerId))}),EE.addEventListener(`pointermove`,e=>{let t=lj.get(e.pointerId);if(_D!==`wardrobe`||!t)return;let n=()=>{let[e,t]=[...lj.values()];return Math.hypot(e.x-t.x,e.y-t.y)};if(lj.size===2){let r=n();return t.x=e.clientX,t.y=e.clientY,cj(r/Math.max(1,n()))}sj.yaw-=(e.clientX-t.x)*.008,sj.pitch=hn.clamp(sj.pitch+(e.clientY-t.y)*.006,-.35,1.25),sj.used=!0,t.x=e.clientX,t.y=e.clientY});for(let e of[`pointerup`,`pointercancel`])EE.addEventListener(e,e=>lj.delete(e.pointerId));function uj(){let e=pA===`pee`?SA:0;sj.yaw=e+Math.round((sj.yaw-e)/(Math.PI*2))*Math.PI*2,Object.assign(sj,{pitch:pA===`pee`?.17:oj.pitch,zoom:1,used:!1})}EE.addEventListener(`wheel`,e=>{_D===`wardrobe`&&(e.preventDefault(),cj(Math.exp(hn.clamp(e.deltaY*(e.deltaMode?30:1),-120,120)*.0018)))},{passive:!1}),EE.addEventListener(`dblclick`,()=>{_D===`wardrobe`&&uj()});var dj=new U,fj=g6(),pj=16,mj=p6?1.5:2,hj=0,gj=0,_j=null,vj=!1,yj=p6?`half`:`full`,bj=0,xj=!1;function Sj(e){if(yj=e,e!==`baked`)return;let t=hD.map(e=>e.root.visible);for(let e of hD)e.root.visible=!1;eD.shadowMap.needsUpdate=!0,eD.render(tD,nD),hD.forEach((e,n)=>{e.root.visible=t[n]})}function Cj(){fj=g6(),pj=parseFloat(getComputedStyle(document.documentElement).fontSize),eD.setPixelRatio(Math.min(devicePixelRatio,mj)),eD.setSize(innerWidth,fj,!1),nD.aspect=innerWidth/fj}eD.shadowMap.autoUpdate=!1,addEventListener(`resize`,Cj),Cj();var wj=()=>innerWidth>640?Math.min(30*pj,innerWidth/2):0,Tj=()=>_D===`menu`&&m6()&&[void 0,`bots`].includes(document.body.dataset.page),Ej=e=>s2.reduce((t,n)=>n.h>t&&n.h<=e.y+.05&&Math.abs(e.x-n.x)<n.hx+.2&&Math.abs(e.z-n.z)<n.hz+.2?n.h:t,0);function eM(e,t,n){_D===`playing`&&sD.step(e,Math.hypot(t.vx,t.vz)/q.speed,t.slipping),t.slipping?rD.puddles.ripple(n.x,n.z,1.5):n.y<.05&&Math.hypot(t.vx,t.vz)>3.5&&e!==null&&dD.add(`dust`,n.x,.06,n.z,.2,pD,-t.vx*.05,.15,-t.vz*.05)}function tM(e){uO+=e,f9.value=uO;let t=function(e){let t=$.players[Q],n=_D===`playing`&&!wE&&!t.spraying?hn.smoothstep(Math.hypot(t.vx,t.vz),3,5.2):0;mO+=(n-mO)*(1-Math.exp(-7*e));let r=_D!==`playing`&&!Tj()?wj():0;return nD.fov=_D===`playing`?71+6*mO:40,_D===`playing`&&m6()&&(nD.fov=Math.min(nD.fov,2*Math.atan(1.33/(innerWidth/fj))*hn.RAD2DEG+4*mO)),r?nD.setViewOffset(innerWidth,fj,-r/2,0,innerWidth,fj):nD.clearViewOffset(),nD.updateProjectionMatrix(),Math.max(1,1.45/((innerWidth-r)/fj))}(nO()?0:e),n=_D===`wardrobe`;dA&&(dA.root.visible=n),EE.style.cursor=n?lj.size?`grabbing`:`grab`:``,rD.lightAt(n?gw:dj),n?(gD.visible=!1,uD.hide(),function(e){let t=pA===`pee`;for(Object.assign(gA,{pitch:0,pee:fA,spraying:t,aim:t?xA:Math.PI/2-(sj.used?0:.35-Math.sin(uO*.7)*.5)}),aO+=e;aO>=K;){if(aO-=K,hA++,t)for(let e=0;e<v2[fA].strands;e++)mA.push(o4({...gA,x:gw.x,y:0,z:gw.z},gA.aim+g4(gA,hA)+(e-(v2[fA].strands-1)/2)*v2[fA].fan,gA.pitch,hA,e));mA=mA.filter(e=>(e.x+=e.vx*K,e.y+=e.vy*K-.5*q.gravity*K*K,e.z+=e.vz*K,e.vy-=q.gravity*K,e.y<=0&&EA===0&&(EA=.05),e.y>0))}dA?.update(gA,gw.x,0,gw.z,e,uO,{hold:+!!t,sway:t?g4(gA,hA):0,cheer:!1,wetColor:ij.set(0xffffff)}),dA?.grip(nj),rj.copy(nj).sub(eA.set(gw.x+Math.cos(gA.aim)*q.muzzleForward,q.muzzleHeight,gw.z+Math.sin(gA.aim)*q.muzzleForward)),lD.forEach((e,n)=>e(n?[]:mA,fA,aO/K,{tick:hA+1,from:t&&!n?nj:null,shift:rj}));let n=pA===`skin`||pA===`hair`||pA===`dye`||pA===`beard`||pA===`hat`||pA===`glasses`,r=n?1.25:pA===`shirt`?2.5:pA===`shoes`?1.8:3.7,i=n?1.6:pA===`shirt`?1.22:pA===`shoes`?.22:pA===`pants`?.75:.9,a=1-Math.exp(-7*e),o=1-Math.exp(-16*e),s=0,c=r;if(t){let e=Math.tan(20*hn.DEG2RAD)*(innerWidth-wj())/fj,t=Math.cos(-.62)/e,n=-Math.sin(-.62);s=((t-n)*CA+.1/e)/(2*t),c=Math.min(10.5,(t+n)*s+.5/e)}aj.lerp(eA.set(gw.x+s*Math.cos(xA),i,c),a),ej+=(gw.z+s*Math.sin(xA)-ej)*a,sj.y+=(sj.yaw-sj.y)*o,sj.p+=(sj.pitch-sj.p)*o,sj.z+=(sj.zoom-sj.z)*o;let l=Math.cos(sj.p),u=Math.sin(sj.y)*l,d=Math.cos(sj.y)*l,f=hn.clamp(aj.z*sj.z,.6,t?11:9);d<0&&(f=Math.min(f,4.6/-d)),nD.position.set(aj.x+u*f,Math.max(.12,aj.y+Math.sin(sj.p)*f),ej+d*f),nD.lookAt(aj.x,aj.y,ej),nD.updateMatrixWorld(),function(e,t){let n=v2[fA],r=n.swing?3:n.strands,i=n.swing?n.swing*.6:n.fan,a=_E(fA),o=Z(`#w-range`);if(t&&hA%2==0&&EA>0)for(let e=0;e<r;e++)Math.random()<.5&&iD.burst(TA[e].position.x,.04,TA[e].position.z,1,1.4,fA);EA>0&&(EA=Math.min(1,EA+e*.55)),TA.forEach((e,o)=>{e.visible=t&&EA>0&&o<r;let s=xA+(o-(r-1)/2)*i;e.position.set(gw.x+Math.cos(s)*a,.025+o*.002,gw.z+Math.sin(s)*a),e.rotation.y=o*2,e.scale.setScalar((n.swing?.55:r>1?.34:.5)*n.puddle*Math.sqrt(EA)),iw(fA,hA*.5,e.material.color)}),o.hidden=!t||EA===0,o.hidden||=(o.textContent=`${a.toFixed(1)} เมตร`,eA.set(gw.x+Math.cos(xA)*a,0,gw.z+Math.sin(xA)*a).project(nD),o.style.transform=`translate(${Math.min((eA.x+1)/2*innerWidth,innerWidth-o.offsetWidth/2-12)}px, ${(1-eA.y)/2*fj}px) translate(-50%, 1.2rem)`,eA.z>1||(eA.x+1)/2*innerWidth<wj()+30)}(e,t)}(e),sD.stream(pA===`pee`?.6:0)):function(e,t){let n=nO();if(!n){if(aO+=e,CD){let t=CD,n=()=>vD?hk():mk();for(t.tap(n()),SD.advance(e,t.snaps,(e,t)=>{xD.apply($,e,ED,t),S4($,!1,$.tick);for(let e of $.events)(e.type!==`jump`||e.who!==Q)&&Tk(e);rD.puddles.update($.puddles)},()=>{u6($),S4($,!1,$.tick),$.events.forEach(Tk)});aO>=K;){if(aO-=K,SD.dry()){$.players[Q].prevX=$.players[Q].x,$.players[Q].prevY=$.players[Q].y,$.players[Q].prevZ=$.players[Q].z,$.players[Q].spraying=!1;continue}let{input:e,seq:r}=t.order(n(),$.tick);xD.tick($,e,r)&&Tk({type:`jump`,who:Q}),$.events=[],S4($,!0,++TD),$.events.forEach(Tk)}}else for(;aO>=K;)b4($,rO.map((e,t)=>_D===`playing`&&t===Q?mk():e($,t))),aO-=K,$.events.forEach(Tk),rD.puddles.update($.puddles);if($.phase===`over`){let t=oO;if(oO+=e,_D===`menu`){if(oO>2)return ek(`menu`)}else t<1.6&&oO>=1.6&&function(){let e=C4($),t=$.players[Q].team,n=w4($,t),r=w4($,1-t),i=yD===`team`,a=i?n>r?1:n===r?2:3:e.findIndex(e=>e.id===Q)+1,o=w2($.players[Q].score,a);TE.coins+=o,dE(TE),_A.setCoins(),rk()&&document.exitPointerLock(),fk.show(!1),Z(`#result-title`).textContent=i?a===1?`ทีมคุณชนะ!`:a===2?`เสมอกัน`:`ทีมคุณแพ้`:a===1?`คุณชนะ!`:`คุณได้ที่ ${a}`,Z(`#result-sub`).textContent=i?`${n} ต่อ ${r}`:a===1?`ฉี่แม่นที่สุดในสนาม`:`${e[0].name} ชนะรอบนี้`,gE(Z(`#earned`),`+${o}`),Z(`#result`).classList.toggle(`win`,a===1),Z(`#result tbody`).replaceChildren(...e.map((e,t)=>{let n=document.createElement(`tr`),r=document.createElement(`span`);e.id===Q&&(n.className=`me`),n.dataset.rank=String(t+1),n.style.setProperty(`--c`,bD[e.id]),r.className=`medal`,r.textContent=String(t+1),n.insertCell().append(r);for(let t of[e.name,e.score,e.soaked,e.bursts])n.insertCell().textContent=String(t);return n})),document.body.classList.add(`ended`),Sk(Z(`#again`),CD?`กลับห้องรอ`:`เล่นอีกรอบ`),Sk(Z(`#home`),CD?`ออกจากห้อง`:`หน้าแรก`),Z(`#result`).hidden=!1,Z(`#again`).focus()}()}}let r=Math.min(1,aO/K),i=CD?SD.alpha():r,a=CD?i*K:aO,o=_D===`playing`,s=C4($)[0].id,c=yD===`team`?Math.sign(w4($,0)-w4($,1)):0,l=$.players[Q],u=$.players.map(e=>{let t=e.id===Q?r:i;return{x:e.prevX+(e.x-e.prevX)*t,y:e.prevY+(e.y-e.prevY)*t,z:e.prevZ+(e.z-e.prevZ)*t}});CD&&(xD.ease(e),u.forEach((e,t)=>{let n=xD.offs[t];e.x+=n.x,e.y+=n.y,e.z+=n.z})),o?function(e,t,n){let r=CO;CO=e.mode===`soaked`?CO+n:0,r<.44&&CO>=.44&&(sD.thud(null),sO=Math.max(sO,.3));let i=d5(wE&&CO?9:CO);sO=Math.max(0,sO-n);let a=e.grounded?Math.hypot(e.vx,e.vz):0,o=wE?0:sO*.16;wO+=a*n*1.9;let s=Math.floor(wO/Math.PI);s!==hO&&(hO=s,a>.8&&eM(null,e,t));let c=wE?0:Math.abs(Math.sin(wO))*.035*Math.min(1,a/5);nD.position.set(t.x+(Math.random()-.5)*o,t.y+(q.eye+c)*i.eye,t.z+(Math.random()-.5)*o);let l=$.phase===`drop`&&!wE?Math.sin(Math.min(1,(1-$.time/q.dropTime)*1.25)*Math.PI)*.3:0;tj+=((e.spraying&&!wE?g4(e,$.tick):0)-tj)*.12,nD.rotation.set(CO?SO*Math.max(0,1-CO*4)+i.look:SO-l,-xO-Math.PI/2,i.roll+(e.slipping&&!CO&&!wE?Math.sin(uO*9)*.03:0)+tj*.35)}(l,u[Q],e):(nD.position.set(Math.sin(uO*.05)*21*t,9*t,Math.cos(uO*.05)*18.5*t),nD.lookAt(0,.4,0)),nD.updateMatrixWorld();let d=$.phase===`scout`?0:1,f=$.phase===`drop`?1-Math.max(0,$.time-a)/q.dropTime:void 0;if(o&&aD.update(l,nD,n?0:e,uO,d,f),$.players.forEach((t,a)=>{let l=o&&a===Q;l?hD[a].root.visible=!1:hD[a].update(t,u[a].x,u[a].y,u[a].z,e,uO+a*.7,{hold:d,drop:f,sway:t.spraying?g4(t,$.tick):0,cheer:$.phase===`over`&&(yD===`team`?c===(t.team?-1:1):a===s),wetColor:iw(t.lastHitBy>=0?$.players[t.lastHitBy].pee:`classic`,3,ij)}),!n&&!l&&t.wet>40&&Math.random()<e*t.wet*.12&&iD.burst(u[a].x,u[a].y+1,u[a].z,1,.8,t.lastHitBy>=0?$.players[t.lastHitBy].pee:`classic`);let p=l?xO:t.aim,m=u[a].x+Math.cos(p)*q.muzzleForward,h=u[a].y+q.muzzleHeight,g=u[a].z+Math.sin(p)*q.muzzleForward;l?aD.muzzle(nj):hD[a].grip(nj),rj.copy(nj).sub(eA.set(m,h,g)),lD[a]($.drops.filter(e=>e.owner===a),t.pee,l?r:i,{tick:(l&&CD?TD:$.tick)+1,from:t.spraying?nj:null,shift:rj,thick:(l?.5:.75)*(1+.75*t.power+(t.melonT>0?.25:0))}),!n&&t.boostT>0&&!l&&Math.random()<e*14&&dD.add(`dust`,u[a].x,.1,u[a].z,.26,pD,0,.25,0)}),uD.update($,hD,v4($),o?Q:-1,uO),fD(hD,u.map(e=>e.y>.3&&$.players.length?Ej(e):0)),n||(iD.update(e),dD.update(e),rD.puddles.frame(e)),rD.updateBottles($,uO),gD.visible=o&&l.mode===`normal`&&l.tank>q.minToStart&&$.phase!==`over`&&$.phase!==`scout`,gD.visible){let e=function(e,t,n){let r=o4(e,t,n,0);for(let e=0;e<200&&!c4(r);e++)s4(r,K/2);return{x:r.x,y:Math.max(0,r.y),z:r.z}}({...l,...u[Q]},xO,SO),t=e.y<.03;gD.position.set(e.x,e.y+(t?.03:0),e.z),t?gD.rotation.set(-Math.PI/2,0,0):(gD.quaternion.copy(nD.quaternion),gD.position.lerp(nD.position,.02)),gD.scale.setScalar(.09+.018*nD.position.distanceTo(gD.position))}if($.players.forEach((e,t)=>{!(o&&t===Q)&&hD[t].steps!==gO[t]&&(gO[t]=hD[t].steps,n||eM(t,e,u[t]))}),$.players.forEach((e,t)=>{if(o&&t===Q||hD[t].falls===_O[t]||(_O[t]=hD[t].falls,n))return;let r=iw(e.lastHitBy>=0?$.players[e.lastHitBy].pee:`classic`,3,ij);for(let e=0;e<6;e++){let n=e*1.05+Math.random(),i=.12+Math.random()*.28;dD.add(`crown`,u[t].x+Math.cos(n)*i,.02,u[t].z+Math.sin(n)*i,.1+Math.random()*.1,r)}dD.add(`dust`,u[t].x,.1,u[t].z,.55,pD,0,.3,0),iD.burst(u[t].x,u[t].y+.1,u[t].z,14,2.2,e.lastHitBy>=0?$.players[e.lastHitBy].pee:`classic`),o&&sD.thud(t)}),!o)return sD.quiet();{let e=u,t=$.players[Q],n=v4($),r=$.players.map((t,n)=>n!==Q&&s3(e[Q].x,e[Q].z,e[n].x,e[n].z,0,Math.max(e[Q].y,t.y)+1.6)),i=[],a=t=>(e[t].x-e[Q].x)**2+(e[t].z-e[Q].z)**2;$.players.map((e,t)=>t).sort((e,t)=>a(e)-a(t)).forEach(t=>{let a=gk[t],o=$.players[t];if(eA.set(e[t].x,e[t].y+(o.mode===`soaked`?.7:2),e[t].z).project(nD),a.el.hidden=t===Q||!(r[t]||yD===`team`&&EO(o))||eA.z>1||Math.abs(eA.x)>1.1||Math.abs(eA.y)>1.1,Sk(vk[t],String(o.score)),a.el.hidden)return;a.el.classList.toggle(`far`,!r[t]),yk(a.bar,o.mode===`soaked`?100:o.wet);let s=o.mode===`burst`?`ราด!`:o.overT>0?`อั้น...`:o.chillT>0?`หนาว!`:t===n?`ค่าหัว +2`:o.charge>.75&&$.phase===`play`?`อั้นแรงดัน`:``;a.note.hidden=!s,Sk(a.note,s);let c=uO<_k[t];a.said.hidden=!c;let l=(eA.x+1)/2*innerWidth,u=pj*((s?2.9:1.8)+(c?3.4:0)),d=(1-eA.y)/2*fj;for(let e of i)Math.abs(e.x-l)<pj*3.6&&d>e.y-e.h&&d-u<e.y&&(d=e.y-e.h);i.push({x:l,y:d,h:u}),i.sort((e,t)=>t.y-e.y),a.el.style.transform=`translate(${l}px, ${d}px) translate(-50%, -100%)`}),mD($,e[Q],xO,$.players.map((e,t)=>r[t]||EO(e)),bD),yD===`team`&&(Sk(Z(`#us`),String(w4($,t.team))),Sk(Z(`#them`),String(w4($,1-t.team))));let o=$.phase===`scout`,s=Math.ceil($.phase===`drop`?q.matchTime:$.time);Sk(Z(`#clock`),`${Math.floor(s/60)}:${String(s%60).padStart(2,`0`)}`),Z(`#timer`).className=o?`scout`:$.phase===`play`?s<=10?`low`:s<=q.goldTime?`gold`:``:``;let c=t.spraying?t.power:t.charge,l=Z(`#charge`);l.hidden=t.mode!==`normal`||o||c<.04,l.style.setProperty(`--p`,c.toFixed(3)),l.className=t.spraying?`out`:c>=q.chargeMin?`ready`:``,[[`ชูกำลัง`,t.boostT/q.boostTime,oE.boost.color],[`แตงโม`,t.melonT/q.melonTime,oE.melon.color],[`เสื้อกันฝน`,t.coat/q.coat,oE.coat.color],[`มีค่าหัว ระวังโดนรุม`,+(n===Q),`#ffc83a`]].forEach(([e,t,n],r)=>{let i=bk[r];i.hidden=t<=0,t>0&&(Sk(i.firstElementChild,e),i.style.setProperty(`--c`,n),i.style.setProperty(`--k`,t.toFixed(3)))});let d=t.mode===`soaked`?100:Math.min(99,Math.floor(t.wet));yk(Z(`.hp .track`),t.mode===`soaked`?100:t.wet),Sk(Z(`.hp b`),`${d}%`),fk.show(m6()&&!vD&&$.phase!==`over`),Sk(Z(`.tank b`),String(Math.round(t.tank))),Z(`.tank i`).style.transform=`scaleX(${t.tank/100})`;let f=t.overT>0,p=t.tank<15&&t.sip<=0;if(Z(`.tank`).classList.toggle(`warn`,f||p),m6())for(let e of xk)e.style.setProperty(`--t`,(t.tank/100).toFixed(3)),e.classList.toggle(`low`,f||p),e.classList.toggle(`off`,$.phase!==`play`||t.mode!==`normal`),e.classList.toggle(`charged`,!t.spraying&&t.charge>=q.chargeMin&&$.phase===`play`),Sk(e.querySelector(`b`),String(Math.round(t.tank)));let m=C4($).map(e=>e.id),h=m.indexOf(Q);yD===`team`&&m.sort((e,t)=>Number(EO($.players[t]))-Number(EO($.players[e]))),m.forEach((e,t)=>{let n=vk[e].parentElement;n.style.order=String(t),n.hidden=m6()&&!(e===Q||t<(h<2?3:2))});let g=CD&&eO&&!m6()?`คลิกที่จอเพื่อเริ่มบังคับ`:o?ck||fk.input.spray?`ใจเย็น ยังไม่ได้ถกกางเกง`:`สำรวจสนาม ดื่มน้ำตุนไว้ รอเสียงนกหวีด`:``;$.phase===`play`&&t.mode===`normal`&&(f?g=`รีบฉี่! จะราดใน ${(q.holdLimit-t.overT).toFixed(1)} วิ`:t.chillT>0?g=`โดนฉี่เย็น วิ่งช้าลง`:t.charge>.9&&!t.spraying?g=`แรงดันเต็ม ปล่อยเลย!`:p&&!t.spraying&&(g=`ถังใกล้หมด หาขวดน้ำ (จุดสีฟ้าในแผนที่)`));let _=CD?.state()??`ok`,v=_===`cut`&&$.phase!==`over`;v?g=`เน็ตหลุด กำลังต่อกลับ บอทเล่นแทนให้ก่อน`:_===`weak`&&(g=`สัญญาณไม่ดี`),Sk(Z(`#hint`),g),Z(`#hint`).className=f||v?`alarm`:``;let y=CD?.rtt()??0;Sk(Z(`#net`),y?`${y} ms`:``),Z(`#net`).className=y>250?`bad`:y>120?`so`:``,Z(`#cross`).hidden=t.mode===`soaked`||o,Z(`#cross`).className=uO<dO?`hit`:``;let b=Z(`#dir`),x=uO<fO&&pO>=0;b.className=x?`on`:``,x&&(b.style.transform=`rotate(${Math.atan2(e[pO].z-e[Q].z,e[pO].x-e[Q].x)-xO}rad)`),o&&s!==lO&&s>0&&(!CD||$.tick)&&(lO?s<=3?(wk(String(s),1),sD.beep(!1)):sD.tick():wk(`สำรวจสนามก่อน!`,1.8,!0),lO=s),uO>cO&&Sk(Z(`#big`),``)}for(let e of $.players){if(e.id===Q)continue;let t=u[e.id].x-u[Q].x,r=u[e.id].z-u[Q].z,i=Math.cos(xO),a=Math.sin(xO),o=!s3(u[Q].x,u[Q].z,u[e.id].x,u[e.id].z,0,1.6);sD.hear(e.id,r*i-t*a,t*i+r*a,o,!n&&e.spraying)}sD.stream(!n&&l.spraying?1:0)}(e,t),function(){if(_D===`wardrobe`)xj=!0;else if(yj===`baked`){xj&&Sj(`baked`),xj=!1;return}(yj===`full`||++bj%2||_D===`wardrobe`)&&(eD.shadowMap.needsUpdate=!0)}(),eD.clear(),eD.render(tD,nD),_D===`menu`&&wj()&&oD.render(eD,gA,innerWidth,fj,Tj()?0:wj(),e,uO),_D===`playing`&&aD.scene.visible&&(eD.clearDepth(),eD.render(aD.scene,nD)),_D===`playing`&&cD.render(nO()?0:e)}S6(`กำลังเตรียมฉาก`,.85);try{await sb()}catch(e){throw C6(`โหลดฉากไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่`),e}aD.build(x2),ek(`menu`),rD.puddles.update(new Float32Array($.puddles.length).fill(1)),tM(0),cD.hit(ij.set(0xffffff),0),cD.render(1/60),cD.clear(),Z(`#loading`).remove(),function(){if(!location.protocol.startsWith(`http`))return;navigator.serviceWorker?.register(`./sw.js`).catch(()=>{});let e=gb(`#install`),t=window,n=[`standalone`,`fullscreen`].some(e=>matchMedia(`(display-mode: ${e})`).matches&&!document.fullscreenElement)||navigator.standalone===!0,r=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.userAgent.includes(`Macintosh`)&&navigator.maxTouchPoints>1;if(n)return;let i=()=>{e.hidden=!(t.installPrompt||r)};i(),addEventListener(`installable`,i),addEventListener(`appinstalled`,()=>{t.installPrompt=void 0,e.hidden=!0}),e.onclick=async()=>{let e=t.installPrompt;e?(await e.prompt(),await e.userChoice,t.installPrompt=void 0,i()):gb(`#ios`).hidden=!1},gb(`#ios-close`).onclick=()=>{gb(`#ios`).hidden=!0}}(),bA.fromLink();var nM=performance.now();eD.setAnimationLoop(e=>{if(p6&&e-nM<(_D===`menu`?30:10))return;let t=Math.max(0,Math.min(.1,(e-nM)/1e3));(function(e){if(vj||_D!==`playing`||vD||e>200||(hj+=e,++gj<60))return;let t=hj/gj;if(hj=gj=0,_j&&t>_j.ms*.88){if(mj=_j.sharp,Cj(),yj===`full`){Sj(`half`),_j=null;return}if(yj===`half`){Sj(`baked`),_j=null;return}vj=!0;return}_j=null;let n=Math.min(mj,devicePixelRatio);t>25&&n>.75&&(_j={sharp:n,ms:t},mj=Math.max(.75,n*.72),Cj())})(e-nM),nM=e,h6()||tM(t)});