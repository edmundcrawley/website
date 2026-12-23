(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,te=33778,P=33779,F=35840,ne=35841,re=35842,ie=35843,ae=36196,I=37492,oe=37496,L=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,R=2301,at=2302,ot=2303,st=2400,z=2401,ct=2402,lt=3200,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=35048,_t=`300 es`,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Et(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function en(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,Et(...e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Et(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new H,vn=new gn,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=xt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return Et(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Et(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new H,or=class e extends an{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=ln(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Et(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new H,pr=new U,mr=new H(0,0,0),hr=new H(1,1,1),gr=new H,_r=new H,vr=new H,yr=new U,br=new gn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Et(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new H,Tr=new gn,Er=new U,ei=new H,ti=new H,ni=new H,ri=new gn,ii=new H(1,0,0),ai=new H(0,1,0),oi=new H(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new xr,r=new gn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new yn}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(en(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):en(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new H(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&Et(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Et(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Et(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=_i[e.toLowerCase()];return n===void 0?Et(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Cn.workingToColorSpace(xi.copy(this),e),Math.round(B(xi.r*255,0,255))*65536+Math.round(B(xi.g*255,0,255))*256+Math.round(B(xi.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=ut){Cn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=dn(vi.h,yi.h,t),r=dn(vi.s,yi.s,t),i=dn(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new W;W.NAMES=_i;var Si=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ci=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new H,Ti=new H,Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new sr,ca=new sr,la=new sr,ua=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new H,new H,new H,new H,new H,new H,new H,new H],pa=new H,ma=new da,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new H,to=new V,no=0,ro=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new da,so=new H,co=new H,lo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new U,po=new pi,mo=new H,ho=new da,go=new da,_o=new H,vo=new H,yo=new H,bo=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Et(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)en(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&en(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)en(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&en(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){en(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return Et(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ht,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function So(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Co=new H,wo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ro(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},To=new H,Eo=new H,es=new yn,ts=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Et(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,os=new H,ss=new H,cs=new H,ls=new V,us=new V,ds=new U,fs=new H,ps=new H,ms=new H,hs=new V,gs=new V,_s=new V,vs=class extends pi{constructor(e=new is){if(super(),this.isSprite=!0,this.type=`Sprite`,as===void 0){as=new bo;let e=new xo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);as.setIndex([0,1,2,0,2,3]),as.setAttribute(`position`,new wo(e,3,0,!1)),as.setAttribute(`uv`,new wo(e,2,3,!1))}this.geometry=as,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&en(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ss.setFromMatrixScale(this.matrixWorld),ds.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-cs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ys(fs.set(-.5,-.5,0),cs,a,ss,r,i),ys(ps.set(.5,-.5,0),cs,a,ss,r,i),ys(ms.set(.5,.5,0),cs,a,ss,r,i),hs.set(0,0),gs.set(1,0),_s.set(1,1);let o=e.ray.intersectTriangle(fs,ps,ms,!1,os);if(o===null&&(ys(ps.set(-.5,.5,0),cs,a,ss,r,i),gs.set(0,1),(o=e.ray.intersectTriangle(fs,ms,ps,!1,os))===null))return;let s=e.ray.origin.distanceTo(os);s<e.near||s>e.far||t.push({distance:s,point:os.clone(),uv:ua.getInterpolation(os,fs,ps,ms,hs,gs,_s,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ys(e,t,n,r,i,a){ls.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?us.copy(ls):(us.x=a*ls.x-i*ls.y,us.y=i*ls.x+a*ls.y),e.copy(t),e.x+=us.x,e.y+=us.y,e.applyMatrix4(ds)}var bs=new H,xs=new H,Ss=new H,Cs=new H,ws=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,F=T-N*D,ne=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*M,I=ee-te*M,oe=ae*ie-I*re,L=F*I-ne*ae,se=re*ne-ie*F;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=P*(oe*D+L*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Es=new U,ec=new ws,tc=new lo,nc=new H,rc=new H,ic=new H,ac=new H,oc=new H,sc=new H,cc=new H,lc=new V,uc=new V,dc=new V,fc=new sr,pc=new sr,mc=new H,hc=new H,K=class extends pi{constructor(e=new bo,t=new Ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fc.fromBufferAttribute(a[e],t),o?pc.addScaledVector(fc,r):pc.addScaledVector(fc.sub(n),r))}n.add(pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(i),ec.copy(e.ray).recast(e.near),tc.containsPoint(ec.origin)===!1&&(ec.intersectSphere(tc,nc)===null||ec.origin.distanceToSquared(nc)>(e.far-e.near)**2)||(Es.copy(i).invert(),ec.copy(e.ray).applyMatrix4(Es),(n.boundingBox===null||ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_c(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_c(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_c(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_c(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hc.copy(s),hc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hc);return c<n.near||c>n.far?null:{distance:c,point:hc.clone(),object:e}}function _c(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rc),e.getVertexAttribute(`position`,c,ic),e.getVertexAttribute(`position`,l,ac);let u=gc(e,t,n,r,rc,ic,ac,mc);if(u){let t=new H;ua.getBarycoord(mc,rc,ic,ac,t),i&&(e.getVertexAttribute(`uv`,s,lc),e.getVertexAttribute(`uv`,c,uc),e.getVertexAttribute(`uv`,l,dc),u.uv=new V().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lc),e.getVertexAttribute(`uv1`,c,uc),e.getVertexAttribute(`uv1`,l,dc),u.uv1=new V().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),o&&(e.getVertexAttribute(`normal`,s,oc),e.getVertexAttribute(`normal`,c,sc),e.getVertexAttribute(`normal`,l,cc),u.normal=new H().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ua.getNormal(rc,ic,ac,n.normal),u.face=n,u.barycoord=t}return u}var vc=new sr,yc=new sr,bc=new sr,xc=new sr,Sc=new sr,Cc=new H,wc=new lo,Tc=new U,Ec=new ws,el=class extends K{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new da),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new lo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(r),e.ray.intersectsSphere(wc)!==!1&&(Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc),this.boundingBox===null||Ec.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ec))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Sc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Sc),n.x=Sc.x,n.y=Sc.y,n.z=Sc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():Et(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yc.fromBufferAttribute(r.attributes.skinIndex,e),bc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vc.copy(t),t.set(0,0,0,0)):(vc.set(t.x,t.y,t.z,1),t.set(0,0,0)),vc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=bc.getComponent(e);if(r!==0){let i=yc.getComponent(e);xc.copy(vc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(xc,r)}}return t.isVector4&&(t.w=vc.w),t.applyMatrix4(this.bindMatrixInverse)}},tl=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},nl=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rl=new U,il=new U,al=class e{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Et(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:il;rl.multiplyMatrices(i,t[r]),rl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nl(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(Et(`Skeleton: No bone found with UUID:`,r),i=new tl),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ol=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sl=new U,cl=new U,ll=[],ul=new da,dl=new U,fl=new K,pl=new lo,ml=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),ul.copy(e.boundingBox).applyMatrix4(sl),this.boundingBox.union(ul)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),pl.copy(e.boundingSphere).applyMatrix4(sl),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(n),e.ray.intersectsSphere(pl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sl),cl.multiplyMatrices(n,sl),fl.matrixWorld=cl,fl.raycast(e,ll);for(let e=0,n=ll.length;e<n;e++){let n=ll[e];n.instanceId=i,n.object=this,t.push(n)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nl(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hl=new lo,gl=new V(.5,.5),_l=new H,vl=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hl)}intersectsSprite(e){return hl.center.set(0,0,0),hl.radius=.7071067811865476+gl.distanceTo(e.center),hl.applyMatrix4(e.matrixWorld),this.intersectsSphere(hl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_l.x=r.normal.x>0?e.max.x:e.min.x,_l.y=r.normal.y>0?e.max.y:e.min.y,_l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yl=new U,bl=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vl),n[e].setFromProjectionMatrix(yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xl=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new H,Cl=new H,wl=new U,Tl=new ws,El=new lo,eu=new H,tu=new H,nu=class extends pi{constructor(e=new bo,t=new xl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Sl.fromBufferAttribute(t,e-1),Cl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Sl.distanceTo(Cl);e.setAttribute(`lineDistance`,new G(n,1))}else Et(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=i,e.ray.intersectsSphere(El)===!1)return;wl.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(wl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ru(this,e,Tl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ru(this,e,Tl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ru(this,e,Tl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ru(this,e,Tl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ru(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Sl.fromBufferAttribute(s,i),Cl.fromBufferAttribute(s,a),n.distanceSqToSegment(Sl,Cl,eu,tu)>r)return;eu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(eu);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var iu=new H,au=new H,ou=class extends nu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)iu.fromBufferAttribute(t,e),au.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+iu.distanceTo(au);e.setAttribute(`lineDistance`,new G(n,1))}else Et(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},su=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cu=new U,lu=new ws,uu=new lo,du=new H,fu=class extends pi{constructor(e=new bo,t=new su){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(r),uu.radius+=i,e.ray.intersectsSphere(uu)===!1)return;cu.copy(r).invert(),lu.copy(e.ray).applyMatrix4(cu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);du.fromBufferAttribute(l,n),pu(du,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)du.fromBufferAttribute(l,a),pu(du,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pu(e,t,n,r,i,a,o){let s=lu.distanceSqToPoint(e);if(s<n){let n=new H;lu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mu=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hu=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gu=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_u=class extends gu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vu=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yu=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bu=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xu=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Su=class e extends xu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cu=class e extends bo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tu=class extends wu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eu=class extends Tu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ed(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var td=new H,nd=new H,rd=new ed,id=new ed,ad=new ed,od=class extends wu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(nd.subVectors(r[0],r[1]).add(r[0]),c=nd);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(td.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=td),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),rd.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),id.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ad.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(rd.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),id.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ad.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(rd.calc(s),id.calc(s),ad.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function cd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ld(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ud=class extends wu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ld(e,r.x,i.x,a.x,o.x),ld(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dd=class extends wu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ld(e,r.x,i.x,a.x,o.x),ld(e,r.y,i.y,a.y,o.y),ld(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fd=class extends wu{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pd=class extends wu{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},md=class extends wu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cd(e,r.x,i.x,a.x),cd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hd=class extends wu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cd(e,r.x,i.x,a.x),cd(e,r.y,i.y,a.y),cd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends wu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(sd(o,s.x,c.x,l.x,u.x),sd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},_d=Object.freeze({__proto__:null,ArcCurve:Eu,CatmullRomCurve3:od,CubicBezierCurve:ud,CubicBezierCurve3:dd,EllipseCurve:Tu,LineCurve:fd,LineCurve3:pd,QuadraticBezierCurve:md,QuadraticBezierCurve3:hd,SplineCurve:gd}),vd=class extends wu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new _d[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _d[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},yd=class extends vd{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fd(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new md(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ud(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new gd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Tu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bd=class extends yd{constructor(e){super(e),this.uuid=ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new yd().fromJSON(n))}return this}};function xd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Sd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=nf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wd(a,o,n,s,c,l,0),o}function Sd(e,t,n,r,i){let a;if(i===ep(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wf(i/r|0,e[i],e[i+1],a);return a&&gf(a,a.next)&&(Tf(a),a=a.next),a}function Cd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(gf(n,n.next)||hf(n.prev,n,n.next)===0)){if(Tf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&cf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ed(e,r,i,a):Td(e))t.push(c.i,e.i,l.i),Tf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ef(Cd(e),t),wd(e,t,n,r,i,a,2)):o===2&&tf(e,t,n,r,i,a):wd(Cd(e),t,n,r,i,a,1);break}}}function Td(e){let t=e.prev,n=e,r=e.next;if(hf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&pf(i,s,a,c,o,l,m.x,m.y)&&hf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ed(e,t,n,r){let i=e.prev,a=e,o=e.next;if(hf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=uf(p,m,t,n,r),v=uf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pf(s,u,c,d,l,f,y.x,y.y)&&hf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pf(s,u,c,d,l,f,b.x,b.y)&&hf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pf(s,u,c,d,l,f,y.x,y.y)&&hf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pf(s,u,c,d,l,f,b.x,b.y)&&hf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ef(e,t){let n=e;do{let r=n.prev,i=n.next.next;!gf(r,i)&&_f(r,n,n.next,i)&&xf(r,i)&&xf(i,r)&&(t.push(r.i,n.i,i.i),Tf(n),Tf(n.next),n=e=i),n=n.next}while(n!==e);return Cd(n)}function tf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&mf(o,e)){let s=Cf(o,e);o=Cd(o,o.next),s=Cd(s,s.next),wd(o,t,n,r,i,a,0),wd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function nf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Sd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(df(o))}i.sort(rf);for(let e=0;e<i.length;e++)n=af(i[e],n);return n}function rf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function af(e,t){let n=of(e,t);if(!n)return t;let r=Cf(n,e);return Cd(r,r.next),Cd(n,n.next)}function of(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gf(e,n))return n;do{if(gf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ff(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&sf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function sf(e,t){return hf(e.prev,e,t.prev)<0&&hf(t.next,e,e.next)<0}function cf(e,t,n,r){let i=e;do i.z===0&&(i.z=uf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,lf(i)}function lf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function uf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function df(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ff(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ff(e,t,n,r,i,a,o,s)}function mf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!bf(e,t)&&(xf(e,t)&&xf(t,e)&&Sf(e,t)&&(hf(e.prev,e,t.prev)||hf(e,t.prev,t))||gf(e,t)&&hf(e.prev,e,e.next)>0&&hf(t.prev,t,t.next)>0)}function hf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gf(e,t){return e.x===t.x&&e.y===t.y}function _f(e,t,n,r){let i=yf(hf(e,t,n)),a=yf(hf(e,t,r)),o=yf(hf(n,r,e)),s=yf(hf(n,r,t));return!!(i!==a&&o!==s||i===0&&vf(e,n,t)||a===0&&vf(e,r,t)||o===0&&vf(n,e,r)||s===0&&vf(n,t,r))}function vf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yf(e){return e>0?1:e<0?-1:0}function bf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_f(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function xf(e,t){return hf(e.prev,e,e.next)<0?hf(e,t,e.next)>=0&&hf(e,e.prev,t)>=0:hf(e,t,e.prev)<0||hf(e,e.next,t)<0}function Sf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Cf(e,t){let n=Ef(e.i,e.x,e.y),r=Ef(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wf(e,t,n,r){let i=Ef(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Tf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ef(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ep(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var tp=class{static triangulate(e,t,n=2){return xd(e,t,n)}},np=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rp(e),ip(n,e);let a=e.length;t.forEach(rp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ip(n,t[e]);let o=tp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ip(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ap=class e extends bo{constructor(e=new bd([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?op:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;np.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];np.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||en(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=np.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=np.triangulateShape(e,t)}let P=te.length,F=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];ie(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return sp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _d[i.type]().fromJSON(i)),new e(r,t.options)}},op={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function sp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var cp=class e extends bo{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lp=class e extends Cu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},up=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dp=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fp=class e extends bo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},pp=class e extends bo{constructor(e=new hd(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _d[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function mp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gp(i))i.isRenderTargetTexture?(Et(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hp(e){let t={};for(let n=0;n<e.length;n++){let r=mp(e[n]);for(let e in r)t[e]=r[e]}return t}function gp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _p(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var yp={clone:mp,merge:hp},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sp=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mp(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cp=class extends Sp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wp=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tp=class extends wp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ep=class extends rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},em=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tm=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var im=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},am=class extends im{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case z:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case z:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},om=class extends im{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cm=class extends im{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dm(n,t,g,y,r);i[p]=lm(x,o,_,b,m)}return i}};function lm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function um(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=um(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nm(t,this.TimeBufferType),this.values=nm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nm(e.times,Array),values:nm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rm(e.settings)&&(n.settings={inTangents:nm(e.settings.inTangents,Array),outTangents:nm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case R:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Et(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return R;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rm(this.settings)&&(pm(this.settings.inTangents,e),pm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rm(this.settings)&&(mm(this.settings.inTangents,e),mm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(en(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(en(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){en(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){en(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){en(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fm.prototype.ValueTypeName=``,fm.prototype.TimeBufferType=Float32Array,fm.prototype.ValueBufferType=Float32Array,fm.prototype.DefaultInterpolation=R;var hm=class extends fm{constructor(e,t,n){super(e,t,n)}};hm.prototype.ValueTypeName=`bool`,hm.prototype.ValueBufferType=Array,hm.prototype.DefaultInterpolation=it,hm.prototype.InterpolantFactoryMethodLinear=void 0,hm.prototype.InterpolantFactoryMethodSmooth=void 0;var gm=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}};gm.prototype.ValueTypeName=`color`;var _m=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}};_m.prototype.ValueTypeName=`number`;var vm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ym=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vm(this.times,this.values,this.getValueSize(),e)}};ym.prototype.ValueTypeName=`quaternion`,ym.prototype.InterpolantFactoryMethodSmooth=void 0;var bm=class extends fm{constructor(e,t,n){super(e,t,n)}};bm.prototype.ValueTypeName=`string`,bm.prototype.ValueBufferType=Array,bm.prototype.DefaultInterpolation=it,bm.prototype.InterpolantFactoryMethodLinear=void 0,bm.prototype.InterpolantFactoryMethodSmooth=void 0;var xm=class extends fm{constructor(e,t,n,r){super(e,t,n,r)}};xm.prototype.ValueTypeName=`vector`;var Sm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Tm=class{constructor(e){this.manager=e===void 0?wm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Em=new WeakMap,eh=class extends Tm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Em.get(a);e===void 0&&(e=[],Em.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=Em.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Em.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sm.remove(`image:${e}`);let n=Em.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Em.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},th=class extends Tm{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new eh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nh=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rh=class extends nh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ih=new U,ah=new H,oh=new H,sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ih,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ch=new H,lh=new gn,uh=new H,dh=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ch,lh,uh),uh.x===1&&uh.y===1&&uh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ch,lh,uh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ch,lh,uh),uh.x===1&&uh.y===1&&uh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ch,lh,uh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fh=new H,ph=new V,mh=new V,hh=class extends dh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fh.x,fh.y).multiplyScalar(-e/fh.z),fh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fh.x,fh.y).multiplyScalar(-e/fh.z)}getViewSize(e,t){return this.getViewBounds(e,ph,mh),t.subVectors(mh,ph)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gh=class extends dh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends sh{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vh=class extends nh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yh=class extends bo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bh=-90,xh=1,Sh=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hh(bh,xh,e,t);r.layers=this.layers,this.add(r);let i=new hh(bh,xh,e,t);i.layers=this.layers,this.add(i);let a=new hh(bh,xh,e,t);a.layers=this.layers,this.add(a);let o=new hh(bh,xh,e,t);o.layers=this.layers,this.add(o);let s=new hh(bh,xh,e,t);s.layers=this.layers,this.add(s);let c=new hh(bh,xh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ch=class extends hh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Th=`[^\\[\\]\\.:\\/]`,Eh=`((?:WC+[\\/:])*)`.replace(`WC`,Th),eg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Th),tg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Th),ng=RegExp(`^`+Eh+`([^\\[\\]:\\/]+)?`+eg+tg+`$`),rg=[`material`,`materials`,`bones`,`map`],ig=[`__proto__`,`constructor`,`prototype`],ag=class{constructor(e,t,n){let r=n||og.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},og=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wh,``)}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ig.includes(r)||ig.includes(n.objectIndex)||ig.includes(i)||ig.includes(a)){en(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){en(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){en(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){en(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){en(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){en(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){en(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){en(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){en(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){en(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){en(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){en(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};og.Composite=ag,og.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},og.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},og.prototype.GetterByBindingType=[og.prototype._getValue_direct,og.prototype._getValue_array,og.prototype._getValue_arrayElement,og.prototype._getValue_toArray],og.prototype.SetterByBindingTypeAndVersioning=[[og.prototype._setValue_direct,og.prototype._setValue_direct_setNeedsUpdate,og.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[og.prototype._setValue_array,og.prototype._setValue_array_setNeedsUpdate,og.prototype._setValue_array_setMatrixWorldNeedsUpdate],[og.prototype._setValue_arrayElement,og.prototype._setValue_arrayElement_setNeedsUpdate,og.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[og.prototype._setValue_fromArray,og.prototype._setValue_fromArray_setNeedsUpdate,og.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function sg(e,t,n,r){let i=cg(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case F:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case I:case L:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cg(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Et(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ug(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var dg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},fg=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yu(5,5,5),i=new Sp({name:`CubemapFromEquirect`,uniforms:mp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sh(1,10,null),this._boxMesh=new K(new yu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_g(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_g(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mg(e,t,n){return new fg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:dt,depthBuffer:n})}function hg(e,t,n){return new Sp({name:e,uniforms:t,vertexShader:dg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gg(e){return hg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _g(e){return hg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vg=256,yg=256,bg=512,xg=class{constructor(e){this._cubeMapGenerator=new pg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),vg),o=Math.min(2*a,yg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mg(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),yg),bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sg(){return hg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},Cg={basic:{uniforms:hp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:dg.meshbasic_vert,fragmentShader:dg.meshbasic_frag},lambert:{uniforms:hp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:dg.meshlambert_vert,fragmentShader:dg.meshlambert_frag},phong:{uniforms:hp([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dg.meshphong_vert,fragmentShader:dg.meshphong_frag},standard:{uniforms:hp([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dg.meshphysical_vert,fragmentShader:dg.meshphysical_frag},toon:{uniforms:hp([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:dg.meshtoon_vert,fragmentShader:dg.meshtoon_frag},matcap:{uniforms:hp([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:dg.meshmatcap_vert,fragmentShader:dg.meshmatcap_frag},points:{uniforms:hp([q.points,q.fog]),vertexShader:dg.points_vert,fragmentShader:dg.points_frag},dashed:{uniforms:hp([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dg.linedashed_vert,fragmentShader:dg.linedashed_frag},depth:{uniforms:hp([q.common,q.displacementmap]),vertexShader:dg.depth_vert,fragmentShader:dg.depth_frag},normal:{uniforms:hp([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:dg.meshnormal_vert,fragmentShader:dg.meshnormal_frag},sprite:{uniforms:hp([q.sprite,q.fog]),vertexShader:dg.sprite_vert,fragmentShader:dg.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dg.background_vert,fragmentShader:dg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:dg.backgroundCube_vert,fragmentShader:dg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dg.cube_vert,fragmentShader:dg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dg.equirect_vert,fragmentShader:dg.equirect_frag},distance:{uniforms:hp([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dg.distance_vert,fragmentShader:dg.distance_frag},shadow:{uniforms:hp([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:dg.shadow_vert,fragmentShader:dg.shadow_frag}};Cg.physical={uniforms:hp([Cg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:dg.meshphysical_vert,fragmentShader:dg.meshphysical_frag};var wg={r:0,b:0,g:0},Tg=new U,Eg=new yn;Eg.set(-1,0,0,0,1,0,0,0,1);function e_(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(wg,vp(e)),n.buffers.color.setClear(wg.r,wg.g,wg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new yu(1,1,1),new Sp({name:`BackgroundCubeMaterial`,uniforms:mp(Cg.backgroundCube.uniforms),vertexShader:Cg.backgroundCube.vertexShader,fragmentShader:Cg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eg),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new up(2,2),new Sp({name:`BackgroundMaterial`,uniforms:mp(Cg.background.uniforms),vertexShader:Cg.background.vertexShader,fragmentShader:Cg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function t_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function n_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function r_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Et(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Et(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Et(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function i_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var a_=256,o_=3,s_=20,c_=256,l_=16,u_=3,d_=new H,f_=new W,p_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=d_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(f_));let h=new Sh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(a_,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?a_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mg(e,!1,!1),n=Math.log2(e)-o_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m_(),this._integrationMaterial=h_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/l_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-u_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(c_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function m_(){return hg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c_}u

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
	`)}function h_(){return hg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l_}},`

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
	`)}function g_(){return hg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function __(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new p_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new p_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function v_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function y_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function b_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function x_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:en(`WebGLInfo: Unknown draw mode:`,r)}}}}function S_(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function C_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var w_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function T_(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new Cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new gh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=w_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var E_=new or,e1=new gu(1,1),t1=new _u(1),n1=new ur,r1=new dr,i1=new mu,a1=[],o1=[],s1=new Float32Array(16),c1=new Float32Array(9),l1=new Float32Array(4);function u1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=a1[i];if(a===void 0&&(a=new Float32Array(i),a1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function d1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function f1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function p1(e,t){let n=o1[t];n===void 0&&(n=new Int32Array(t),o1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d1(n,t))return;e.uniform2fv(this.addr,t),f1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(d1(n,t))return;e.uniform3fv(this.addr,t),f1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d1(n,t))return;e.uniform4fv(this.addr,t),f1(n,t)}}function v1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),f1(n,t)}else{if(d1(n,r))return;l1.set(r),e.uniformMatrix2fv(this.addr,!1,l1),f1(n,r)}}function y1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),f1(n,t)}else{if(d1(n,r))return;c1.set(r),e.uniformMatrix3fv(this.addr,!1,c1),f1(n,r)}}function b1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),f1(n,t)}else{if(d1(n,r))return;s1.set(r),e.uniformMatrix4fv(this.addr,!1,s1),f1(n,r)}}function x1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d1(n,t))return;e.uniform2iv(this.addr,t),f1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d1(n,t))return;e.uniform3iv(this.addr,t),f1(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d1(n,t))return;e.uniform4iv(this.addr,t),f1(n,t)}}function T1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d1(n,t))return;e.uniform2uiv(this.addr,t),f1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d1(n,t))return;e.uniform3uiv(this.addr,t),f1(n,t)}}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d1(n,t))return;e.uniform4uiv(this.addr,t),f1(n,t)}}function n0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n0(e1):E_,n.setTexture2D(t||a,i)}function i0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||r1,i)}function a0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n0(t1):i1,n.setTextureCube(t||a,i)}function o0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||n1,i)}function s0(e){switch(e){case 5126:return m1;case 35664:return h1;case 35665:return g1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return x1;case 35667:case 35671:return S1;case 35668:case 35672:return C1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return E1;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(e,t){e.uniform1fv(this.addr,t)}function l0(e,t){let n=u1(t,this.size,2);e.uniform2fv(this.addr,n)}function u0(e,t){let n=u1(t,this.size,3);e.uniform3fv(this.addr,n)}function d0(e,t){let n=u1(t,this.size,4);e.uniform4fv(this.addr,n)}function f0(e,t){let n=u1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p0(e,t){let n=u1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m0(e,t){let n=u1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h0(e,t){e.uniform1iv(this.addr,t)}function g0(e,t){e.uniform2iv(this.addr,t)}function _0(e,t){e.uniform3iv(this.addr,t)}function v0(e,t){e.uniform4iv(this.addr,t)}function y0(e,t){e.uniform1uiv(this.addr,t)}function b0(e,t){e.uniform2uiv(this.addr,t)}function x0(e,t){e.uniform3uiv(this.addr,t)}function S0(e,t){e.uniform4uiv(this.addr,t)}function C0(e,t,n){let r=this.cache,i=t.length,a=p1(n,i),o;d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n0(e1):E_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w0(e,t,n){let r=this.cache,i=t.length,a=p1(n,i);d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||r1,a[e])}function T0(e,t,n){let r=this.cache,i=t.length,a=p1(n,i),o;d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n0(t1):i1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E0(e,t,n){let r=this.cache,i=t.length,a=p1(n,i);d1(r,a)||(e.uniform1iv(this.addr,a),f1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||n1,a[e])}function ev(e){switch(e){case 5126:return c0;case 35664:return l0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return h0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return v0;case 5125:return y0;case 36294:return b0;case 36295:return x0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}var tv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}},nv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ev(t.type)}},rv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iv=/(\w+)(\])?(\[|\.)?/g;function av(e,t){e.seq.push(t),e.map[t.id]=t}function ov(e,t,n){let r=e.name,i=r.length;for(iv.lastIndex=0;;){let a=iv.exec(r),o=iv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){av(n,l===void 0?new tv(s,e,t):new nv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rv(s),av(n,e)),n=e}}}var sv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ov(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lv=37297,uv=0;function dv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fv=new yn;function pv(e){Cn._getMatrix(fv,Cn.workingColorSpace,e);let t=`mat3( ${fv.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return Et(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function mv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+dv(e.getShaderSource(t),r)}return i}var hv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},gv=new H;function _v(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yv(e){return e!==``}function bv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cv(e){return e.replace(Sv,wv)}function wv(e,t){let n=dg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cv(n)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ev(e){return e.replace(Tv,ey)}function ey(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ty(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ny={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ry={302:`ENVMAP_MODE_REFRACTION`},iy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ay(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ny[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ry[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:iy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yv).join(`
`),p=_v(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yv).join(`
`)).length>0&&(g+=`
`)):(h=[ty(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yv).join(`
`),g=[ty(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=hv[t];return n===void 0?(Et(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dg.colorspace_pars_fragment,function(e,t){let n=pv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(gv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gv.x.toFixed(4)}, ${gv.y.toFixed(4)}, ${gv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yv).join(`
`)),o=Cv(o),o=bv(o,n),o=xv(o,n),s=Cv(s),s=bv(s,n),s=xv(s,n),o=Ev(o),s=Ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cv(i,i.VERTEX_SHADER,v),x=cv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=mv(i,b,`vertex`),n=mv(i,x,`fragment`);en(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Et(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sv(i,m),w=vv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var oy=0,sy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cy(e),t.set(e,n)),n}},cy=class{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}};function ly(e,t,n,r,i,a){let o=new Sr,s=new sy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Et(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cg[t];n=yp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ay(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function uy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function py(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dy),r.length>1&&r.sort(t||fy),i.length>1&&i.sort(t||fy)}}}function my(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new py,e.set(t,[i])):n>=r.length?(i=new py,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function gy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _y=0;function vy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function yy(e){let t=new hy,n=gy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(vy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_y++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function by(e){let t=new yy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function xy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new by(e),t.set(n,[a])):r>=i.length?(a=new by(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`,wy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ty=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ey=new U,e2=new H,t2=new H;function n2(e,t,n){let r=new vl,a=new V,o=new V,c=new sr,l=new em,u=new tm,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Sp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Sy,fragmentShader:Cy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new bo;y.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Et(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Et(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Et(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new gu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new fg(a.x),p.map.depthTexture=new _u(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new gu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e2.setFromMatrixPosition(d.matrixWorld),e.position.copy(e2),t2.copy(e.position),t2.add(wy[t]),e.up.copy(Ty[t]),e.lookAt(t2),e.updateMatrixWorld(),n.makeTranslation(-e2.x,-e2.y,-e2.z),Ey.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ey,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r2(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),F=new sr().fromArray(te),ne=new sr().fromArray(P);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:en(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:en(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:en(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:en(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){en(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){en(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i2(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Et(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Et(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];Et(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||Et(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?ft:Cn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Et(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,F),P(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&I(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function I(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)Et(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Et(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ue={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},de={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,ue[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ue[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ue[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,de[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,de[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,fe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=he(r.start,n.width,4),c=he(t.start,n.width,4);r.start<=i+1&&s===c&&he(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function _e(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=me(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=Ee(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=ee(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);pe(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=N(n,c);if(n.isDepthTexture)f=M(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&ge(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=sg(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=sg(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=et(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=et(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ve(t,n,r){if(n.image.length!==6)return;let i=me(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Cn.getPrimaries(Cn.workingColorSpace),s=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ee(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=N(n,h),C;if(pe(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=M(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=et(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Te(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,we(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?le(n.depthTexture,0):ce(n.depthTexture,0);let s=a.__webglTexture,c=we(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Te(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Te(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)xe(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(n.__webglFramebuffer[0],t,0):xe(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),be(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),be(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Et(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):en(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&Et(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=le,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ye(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Se(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ne),te(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Te(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),be(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),pe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ye(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),pe(s,i),ye(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),pe(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ye(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function a2(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`,c2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sp({vertexShader:o2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new up(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l2=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new c2,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,k=null,A=null,j=new hh;j.viewport=new sr;let ee=new hh;ee.viewport=new sr;let M=[j,ee],N=new Ch,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getHandSpace()};function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Et(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Et(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new gu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let I=null,oe=new lg;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new hh,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new vu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},u2=new U,d2=new yn;d2.set(-1,0,0,0,1,0,0,0,1);function f2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,vp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function p2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Et(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Et(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var m2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h2=null;function g2(){return h2===null&&(h2=new nl(m2,16,16,A,_),h2.name=`DFG_LUT`,h2.minFilter=s,h2.magFilter=s,h2.wrapS=n,h2.wrapT=n,h2.generateMipmaps=!1,h2.needsUpdate=!0),h2}var _2=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ee,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,A=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=ut;let I=0,oe=0,L=null,se=-1,ce=null,le=new sr,ue=new sr,de=null,fe=new W(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new sr(0,0,me,he),be=new sr(0,0,me,he),xe=!1,Se=new vl,Ce=new bl,we=!1,Te=!1,Ee=new U,et=new H,tt=new sr,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return L===null?ge:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,lt,dt,ft,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,tn,rn,an,on,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),en(`WebGLRenderer: `+e.message),e}function ln(){ot=new v_(R),ot.init(),on=new a2(R,ot),st=new r_(R,ot,e,on),z=new r2(R,ot),st.reversedDepthBuffer&&m&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),ct=new x_(R),lt=new uy,dt=new i2(R,ot,z,lt,st,on,ct),ft=new __(P),pt=new ug(R),sn=new t_(R,pt),mt=new y_(R,pt,ct,sn),ht=new C_(R,mt,pt,sn,ct),tn=new S_(R,st,dt),xt=new i_(lt),gt=new ly(P,ft,ot,st,sn,xt),_t=new f2(P,lt),yt=new my,bt=new xy(ot),Tt=new e_(P,ft,z,ht,x,s),Ct=new n2(P,ht,st),cn=new p2(R,ct,st,z),rn=new n_(R,ot,ct),an=new b_(R,ot,ct),ct.programs=gt.programs,P.capabilities=st,P.extensions=ot,P.properties=lt,P.renderLists=yt,P.shadowMap=Ct,P.state=z,P.info=ct}S!==1009&&(te=new T_(S,t.width,t.height,o,r,i));let B=new l2(P,R);this.xr=B,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){B.isPresenting?Et(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)en(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Et(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),te!==null&&te.dispose(),Tt.dispose(),yt.dispose(),bt.dispose(),dt.dispose(),lt.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),sn.dispose(),cn.dispose(),gt.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,V),B.removeEventListener(`sessionend`,gn),_n.stop()};function un(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),F=!0}function dn(){wt(`WebGLRenderer: Context Restored.`),F=!1;let e=ct.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;ln(),ct.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function fn(e){en(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=lt.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),lt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=pt.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=lt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),we===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),A=bt.get(n),A.init(t),N.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ne!==null&&ne.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,(we=xt.init(this.clippingPlanes,Te))===!0&&xt.setGlobalState(this.clippingPlanes,t),ne!==null&&Ct.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),A=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=lt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function V(){_n.stop()}function gn(){_n.start()}let _n=new lg;_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,B.setAnimationLoop(e),e===null?_n.stop():_n.start()},B.addEventListener(`sessionstart`,V),B.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){en(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;ne!==null&&ne.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=te!==null&&(L===null||n)&&te.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),A=bt.get(e,N.length),A.init(t),A.state.textureUnits=dt.getTextureUnits(),N.push(A),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,vt,t.reversedDepth),Te=this.localClippingEnabled,we=xt.init(this.clippingPlanes,Te),O=yt.get(e,M.length),O.init(),M.push(O),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,P.sortObjects)}vn(e,t,0,P.sortObjects),O.finish(),ne!==null&&ne.updateLights(A.state.lightsArray),P.sortObjects===!0&&O.sort(_e,ve),(rt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&Tt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&xt.beginShadows();let i=A.state.shadowsArray;if(Ct.render(i,e,t),we===!0&&xt.endShadows(),(r&&te.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);rt&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),rt&&Tt.render(e),yn(O,e,t)}L!==null&&oe===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),sn.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(A=N[N.length-1],dt.setTextureUnits(A.state.textureUnits),we===!0&&xt.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,M.pop(),O=M.length>0?M[M.length-1]:null,ne!==null&&ne.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ht.update(e),a=e.material;a.visible&&O.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,tt.z,s,t)}}else a.visible&&O.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),we===!0&&xt.setGlobalState(P.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(fe),(pe=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),rt&&Tt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),we===!0&&xt.setGlobalState(P.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),P.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=nt);let r=lt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=gt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,P),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=lt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=lt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=nt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=lt.get(r),y=A.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;xt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,dt),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,dt),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,dt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=g2()),w){if(E.setValue(R,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&_t.refreshFogUniforms(O,a),_t.refreshMaterialUniforms(O,r,ge,he,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}sv.upload(R,er(v),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sv.upload(R,er(v),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=lt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),lt.get(e.texture).__webglTexture=t,lt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=lt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,I=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=lt.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,lt.get(e.texture).__webglTexture,lt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&lt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=lt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?lt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=lt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=lt.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=lt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function ir(e){let t=lt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){en(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){en(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){en(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await nn(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=lt.get(e),r=lt.get(t),h=lt.get(n.__renderTarget),g=lt.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||lt.has(e)){let n=lt.get(e),r=lt.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){lt.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){I=0,oe=0,L=null,z.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}};dg.tonemapping_pars_fragment=dg.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 c ) {
  c = max(c * toneMappingExposure, vec3(0.)); vec3 toe = .22 * pow(c / .22, vec3(1.22)), sh = 1. - .47 * exp(-2.128 * (c - .53));
  return saturate(mix(mix(toe, c, smoothstep(vec3(0.), vec3(.22), c)), sh, step(vec3(.53), c))); }`),dg.fog_fragment=``,dg.tonemapping_fragment=`
#ifdef USE_FOG
  { vec3 airT = exp(-fogDensity * vFogDepth * vec3(.80, 1., 1.38)); gl_FragColor.rgb = gl_FragColor.rgb * airT + pow(fogColor, vec3(2.2)) * (1. - airT); }
#endif
`+dg.tonemapping_fragment;var v2=Math.PI/180;function y2(e){let t=40.82*v2,n=-23.43*v2,r=(e-11.97)*15*v2,i=Math.asin(Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(t)-Math.tan(n)*Math.cos(t));return{el:i,az:a,dir:new H(-Math.sin(a)*Math.cos(i),Math.sin(i),Math.cos(a)*Math.cos(i))}}var b2={uTime:{value:0},uBake:{value:null},uLamps:{value:null},uLampOn:{value:0},uMask:{value:null},uSnow:{value:null},uSun:{value:new H},uSunCol:{value:new W},uRect:{value:new sr},uSkyCol:{value:new W},uBakeAmt:{value:1},uWear:{value:null},uStreak:{value:new H(1,0,0)},uLocal:{value:0},uNear:{value:null},uFlash:{value:new W(0,0,0)},uFlashDir:{value:new H(0,1,0)}},J=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function x2(){let e=new Float32Array(262144),n=new Uint8Array(1048576);for(let t=0,n=8,r=1;t<6;t++,n*=2,r*=.55)for(let i=0;i<512;i++)for(let a=0;a<512;a++){let o=a/512*n,s=i/512*n,c=o|0,l=s|0,u=e=>e*e*(3-2*e),d=u(o-c),f=u(s-l),p=(e,r)=>J(e%n+t*97,r%n+t*31);e[i*512+a]+=r*((p(c,l)*(1-d)+p(c+1,l)*d)*(1-f)+(p(c,l+1)*(1-d)+p(c+1,l+1)*d)*f)}for(let t=0;t<512;t++)for(let r=0;r<512;r++){let i=(t,n)=>e[(n+512)%512*512+(t+512)%512],a=(t*512+r)*4;n[a]=Math.max(0,Math.min(255,128+(i(r+1,t)-i(r-1,t))*420)),n[a+1]=Math.max(0,Math.min(255,128+(i(r,t+1)-i(r,t-1))*420)),n[a+2]=Math.min(255,e[t*512+r]/2.1*255),n[a+3]=J(r*7+3,t*13+5)*255}let r=new nl(n,512,512,T);return r.wrapS=r.wrapT=t,r.magFilter=s,r.minFilter=l,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function S2(){let e=1024,n=e/24,r=e/48,i=t=>{let n=new OffscreenCanvas(e,e).getContext(`2d`,{willReadFrequently:!0});return n.fillStyle=t,n.fillRect(0,0,e,e),n.lineCap=`butt`,n},a=i(`rgb(128,128,128)`),o=i(`#000`),c=i(`#000`),u=11,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff,f=(t,i,a,o,s,c,l,u)=>{t.strokeStyle=l,t.globalAlpha=u,t.lineWidth=c*n;for(let c of[-1024,0,e])Math.min(i,o)*n+c>1064||Math.max(i,o)*n+c<-40||(t.beginPath(),t.moveTo(i*n+c,a*r),t.lineTo(o*n+c,s*r),t.stroke())};for(let e=0;e<24;e++){let t=e%4==0,i=1+(d()*4|0),s=(t?1.6:3.4)/Math.sqrt(i)*(.5+d()),l=d()*6.28,u=d()*24,p=.35+d()*.6,m=.06+d()*.2,h=d()*6.28,g=.19,_=e=>u+s*Math.sin(e/48*6.2832*i+l)+.35*Math.sin(e/48*6.2832*(i+2)+h);for(let e=0;e<48;e+=g){let s=_(e),u=_(e+g),h=Math.sin(e/48*6.2832*i+l),v=t?.24:.05+Math.max(0,Math.abs(h)-.45)*m*3,y=Math.sign(h)||1;for(let n of[-1,1]){let r=n*(t?.3:.13);f(o,s+r,e-.02,u+r,e+g+.02,v+.14,`#fff`,.5*p),f(a,s+r+y*(v*.5+.035),e-.02,u+r+y*(v*.5+.035),e+g+.02,.06+v*.3,`rgb(186,186,186)`,.55*p),f(a,s+r,e-.02,u+r,e+g+.02,v,`rgb(84,84,84)`,.75*p)}if(Math.abs(h)>.8&&d()<.5&&f(c,s,e,u,e+g,.3+d()*.7,`#fff`,.12),d()<v*2){a.globalAlpha=.8,a.fillStyle=`rgb(196,196,196)`,a.beginPath();let t=.015+d()*.03;a.ellipse((s+y*(.2+d()*.5))*n,e*r,t*n,t*r,0,0,7),a.fill()}}}let p=t=>t.getImageData(0,0,e,e).data,m=p(a),h=p(o),g=p(c),_=new Uint8Array(e*e*4),v=e=>Math.max(0,Math.min(255,128+e));for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=(t*e+n)*4,i=(t,n)=>m[((n+e)%e*e+(t+e)%e)*4];_[r]=v((i(n+1,t)-i(n-1,t))*.9),_[r+1]=v((i(n,t+1)-i(n,t-1))*.45),_[r+2]=h[r],_[r+3]=g[r]}let y=new nl(_,e,e,T);return y.wrapS=y.wrapT=t,y.magFilter=s,y.minFilter=l,y.generateMipmaps=!0,y.anisotropy=8,y.needsUpdate=!0,y}var C2=`
  // forest.js plants by these same rules: h2 is its integer hash, copse its woodlots, and farm's hedge lines get its hedgerow trees
  float h2(vec2 p){ ivec2 i=ivec2(floor(p)); uint h=uint(i.x)*374761393u+uint(i.y)*668265263u; h=(h^(h>>13u))*1274126177u; return float(h^(h>>16u))/4294967296.; } float h1(float n){return h2(vec2(n,17.));}
  float copse(vec2 p){ p+=vec2(55.*sin(p.y*.019+1.)+24.*sin(p.y*.047+p.x*.02),48.*sin(p.x*.023+2.)+22.*sin(p.x*.052)); return sin(p.x*.011)*cos(p.y*.013)+sin(p.x*.031+p.y*.023)*.5; }
  vec3 farm(vec2 p,vec4 a,vec4 b,out float hedge){ vec2 q=mat2(.94,.34,-.34,.94)*p+(a.rg-.5)*14.; float r=floor(q.y/165.); q.x+=h1(r)*400.; vec2 c=vec2(floor(q.x/(170.+h1(r+9.)*160.)),r); vec2 e=vec2(fract(q.x/(170.+h1(r+9.)*160.)),fract(q.y/165.)); float k=h2(c), ed=min(min(e.x,1.-e.x)*200.,min(e.y,1.-e.y)*165.);
    hedge=smoothstep(7.,2.,ed+(b.b-.5)*10.)*smoothstep(.47,.60,a.b+(h2(c+7.)-.5)*.35); vec3 s=vec3(.80,.82,.86)*(.86+.22*a.b); vec3 stub=mix(vec3(.55,.49,.40),s,.35+.5*b.b); return mix(s,k<.34?s:k<.66?mix(s,stub,.42):k<.84?mix(s,vec3(.36,.36,.25),.55*b.b+.15):mix(s,vec3(.33,.26,.21),.5),smoothstep(1.,14.,ed+(b.g-.5)*16.)); }
  vec3 hardwood(vec4 a,vec4 b,vec4 c){ float g=b.b*.62+c.b*.38; vec3 t=mix(vec3(.125,.098,.082),vec3(.34,.28,.24),smoothstep(.24,.76,g)); t=mix(t,vec3(.66,.68,.74),smoothstep(.50,.64,b.g*.45+c.b*.55)*.55); return mix(t,vec3(.05,.07,.055),smoothstep(.56,.72,a.b*.5+b.b*.5)*.6*smoothstep(.45,.6,a.g)); }`,w2=class e{static async load(t=()=>{}){let n=new URL(`./data/`,document.baseURI).href,r=e.cur=new e,[i,a,o,s]=await Promise.all([fetch(n+`mountain.json`).then(e=>e.json()),fetch(n+`height.bin`).then(e=>e.arrayBuffer()),fetch(n+`far.bin`).then(e=>e.arrayBuffer()),fetch(n+`mask.png`).then(e=>e.blob()).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`}))]);t(.3),Object.assign(r,i),r.info=i;let c=new Uint16Array(a),l=r.H=new Float32Array(c.length),u=(r.hmax-r.hmin)/65535;for(let e=0;e<c.length;e++)l[e]=r.hmin+c[e]*u;r.far=new Int16Array(o),r.cell=r.size/(r.n-1);let d=r.M=s.width,f=new OffscreenCanvas(d,d).getContext(`2d`,{willReadFrequently:!0});f.drawImage(s,0,0);let p=f.getImageData(0,0,d,d).data;r.sd=new Float32Array(d*d),r.pk=new Uint8Array(d*d),r.cl=new Uint8Array(d*d),r.rgba=new Uint8Array(p.buffer.slice(0));for(let e=0;e<d*d;e++)r.sd[e]=(p[e*4]-128)/2,r.pk[e]=p[e*4+1],r.cl[e]=p[e*4+2];let m=(e,t,n)=>Math.hypot(e-n[0],t-n[1])<1.5;for(let[e,t]of[[[-3.4,143.5],20],[[-8.9,217],8]]){let n=r.lifts.find(t=>t.kind===`magic_carpet`&&m(...t.pts[0],e));n&&(n.pts=n.pts.map(e=>[e[0]+t,e[1]]))}let h=r.buildings.find(e=>/Warming/.test(e.name||``));h&&(h.pts=h.pts.map(e=>[e[0],e[1]-5]));for(let e in r.routes)r.routes[e]=new T2(r.routes[e],r);return r}height(e,t){let n=this.n,r=Math.min(n-1.001,Math.max(0,(e-this.x0)/this.cell)),i=Math.min(n-1.001,Math.max(0,(t-this.z0)/this.cell)),a=r|0,o=i|0,s=r-a,c=i-o,l=this.H,u=o*n+a;return s+c<1?l[u]+(l[u+1]-l[u])*s+(l[u+n]-l[u])*c:l[u+n+1]+(l[u+n]-l[u+n+1])*(1-s)+(l[u+1]-l[u+n+1])*(1-c)}grad(e,t,n=2.5){return[(this.height(e+n,t)-this.height(e-n,t))/(2*n),(this.height(e,t+n)-this.height(e,t-n))/(2*n)]}sdf(e,t){let n=this.M,r=Math.min(n-2,Math.max(0,(e-this.x0)/this.size*n-.5)),i=Math.min(n-2,Math.max(0,(t-this.z0)/this.size*n-.5)),a=r|0,o=i|0,s=r-a,c=i-o,l=this.sd,u=o*n+a;return(l[u]*(1-s)+l[u+1]*s)*(1-c)+(l[u+n]*(1-s)+l[u+n+1]*s)*c}mi(e,t){let n=this.M;return Math.min(n-1,Math.max(0,(t-this.z0)/this.size*n|0))*n+Math.min(n-1,Math.max(0,(e-this.x0)/this.size*n|0))}build(e){let t=new nl(this.rgba,this.M,this.M,T);t.magFilter=s,t.minFilter=l,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,b2.uMask.value=t,b2.uSnow.value=x2(),b2.uWear.value=S2(),b2.uRect.value.set(this.x0,this.z0,1/this.size,1/this.size);let n=this.material=new Ep({color:0xffffff});n.onBeforeCompile=e=>{Object.assign(e.uniforms,b2),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz; vWN=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vW; varying vec3 vWN; uniform sampler2D uMask,uSnow,uBake,uLamps,uWear,uNear; uniform vec3 uFlash,uFlashDir; uniform vec4 uRect; uniform float uTime,uLampOn,uBakeAmt,uLocal; uniform vec3 uSun,uSunCol,uSkyCol,uStreak;
        float gTrail,gSpark,gBake,gSnow,gIce,gCav,gDist; vec3 gLamp,gWn; vec2 gUV; float gL0;${C2}
        uint uh(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;return v.x^(v.y>>16u);}`).replace(`#include <color_fragment>`,`
        gUV=(vW.xz-uRect.xy)*uRect.zw; vec4 mk=texture2D(uMask,gUV); float inside=step(0.,gUV.x)*step(gUV.x,1.)*step(0.,gUV.y)*step(gUV.y,1.);
        gDist=length(vW-cameraPosition); float dist=gDist; vec2 dx=dFdx(vW.xz), dy=dFdy(vW.xz); vec4 s1=texture2D(uSnow,vW.xz*.021), s2=texture2D(uSnow,vW.xz*.23), s3=texture2D(uSnow,vW.zx*1.3), s0=texture2D(uSnow,vW.zx*.0031);
        // where groomed snow ends: a ragged line of tumbled snow, not a contour
        float sd=(mk.r*255.-128.)*.5+(s1.b-.5)*9.+(s2.b-.5)*3.2+(s3.b-.5)*1.1; gTrail=smoothstep(-.5,.7,sd)*inside;
        float slope=1.-normalize(vWN).y;
        vec3 snow=mix(vec3(.83,.86,.91),vec3(.95,.955,.96),s2.b*.45+s1.b*.35+s3.b*.2);
        // under the trees: snow with leaves, twigs and leaning grass coming through in small ragged pieces
        // thin cover shows where the trees keep the snow off, on steep banks and round the lift towers; elsewhere the odd tuft
        float bare=0.; vec3 litter=vec3(.3); if(sd<1.&&dist<400.){ mat2 R=mat2(.47,.37,-.37,.47); vec4 s4=textureGrad(uSnow,R*vW.xz+.3,R*dx,R*dy); vec2 k5=vec2(6.3,1.9), p5=vec2(vW.x*.8+vW.z*.6,vW.z*.8-vW.x*.6); vec4 s5=textureGrad(uSnow,p5*k5,vec2(dx.x*.8+dx.y*.6,dx.y*.8-dx.x*.6)*k5,vec2(dy.x*.8+dy.y*.6,dy.y*.8-dy.x*.6)*k5);
          float prox=texture2D(uNear,gUV).r*inside, th=.645-prox*.095-smoothstep(.07,.22,slope)*.04+(vW.y-140.)*.00010, lf=s3.b*.14+s4.b*.30+s2.b*.24+s1.b*.32, blade=((s5.b-.5)*.26+(s3.b-.5)*.10)*exp(-dist*.025);
          float e5=.022+min(dist,120.)*.0005; bare=smoothstep(-e5,e5*1.4,lf-th-.012+blade)*(.50+.45*smoothstep(-.01,.06,lf-th))*exp(-dist*.004)*(1.-smoothstep(300.,400.,dist)); litter=mix(vec3(.20,.145,.095),vec3(.56,.45,.30),clamp(s5.b*.9+s2.b*.5-.25,0.,1.)); }
        vec3 woods=mix(snow*vec3(.93,.94,.96),litter,bare*.72);
        float hedge=0.; vec3 fm=vec3(.8); float deep=smoothstep(-2.,-10.,sd), low=smoothstep(176.,166.,vW.y), open=low*step(copse(vW.xz),.55)*deep; if(open>0.){ fm=farm(vW.xz,s1,s2,hedge); fm=mix(fm,vec3(.24,.195,.165),hedge*.8); }
        float farTone=smoothstep(250.,1300.,dist)*deep; woods=mix(mix(woods,farTone>0.?hardwood(s0,s1,s2):woods,farTone*.80),mix(woods,fm*(.86+.28*s2.b),.8),open*(1.-mk.g));
        vec3 road=mix(vec3(.20,.205,.22),vec3(.66,.68,.72),smoothstep(.38,.62,s1.b*.4+s2.b*.4+s3.b*.2));
        vec3 col=mix(woods,snow,gTrail); col=mix(col,road,mk.g*inside*.85*(1.-gTrail)); gSnow=mix(1.-bare*.8,1.,gTrail)*(1.-mk.g*.6);
        // the long shadows: ridge from the bake, and tree shadows broken into the stripes and flecks that bare branches throw
        vec4 bk=mix(vec4(1.),texture2D(uBake,gUV),inside*uBakeAmt); { vec2 al=vec2(uStreak.x,uStreak.y), ac=vec2(-al.y,al.x); float u=dot(vW.xz,al), v=dot(vW.xz,ac)+uStreak.z; float n1=texture2D(uSnow,vec2(v*.055,u*.006)).b, n2=texture2D(uSnow,vec2(v*.21,u*.022)+.37).b; float n=n1*.55+n2*.45; if(dist<130.&&bk.g<.995){ vec2 k=vec2(.75,.085); n+=(textureGrad(uSnow,vec2(v,u)*k+.7,vec2(dot(dx,ac),dot(dx,al))*k,vec2(dot(dy,ac),dot(dy,al))*k).b-.5)*.55*exp(-dist*.03)*(1.-bk.b*.7); } float w=.035+bk.b*.12+dist*.0006; float br=smoothstep(-w,w,(bk.g-.5)*.62+.5-n+.02); gBake=bk.r*mix(br,bk.g,clamp(dist/420.,0.,1.)*.85); gBake=mix(gBake,bk.r*bk.g,.12); }
        diffuseColor.rgb=col; gLamp=texture2D(uLamps,gUV).rgb; gL0=gLamp.g; gLamp*=inside*uLampOn; { float l=dot(gLamp,vec3(.3,.6,.1)); gLamp=mix(vec3(l),gLamp,.62)*vec3(1.,1.02,1.08); } gIce=0.; gCav=1.;`).replace(`#include <lights_lambert_pars_fragment>`,`#include <lights_lambert_pars_fragment>
        // light enters snow and comes out somewhere else: soft terminator, blue going deepest, plus a glaze where it is scraped
        void RE_Direct_Snow(const in IncidentLight L,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cN,const in LambertMaterial m,inout ReflectedLight r){
          vec3 lc=L.color*mix(1.,.62*exp(-gDist*gDist*.0011),uLocal); float nl=dot(N,L.direction); vec3 w=vec3(.17,.20,.25)*gSnow; r.directDiffuse+=max(vec3(0.),(nl+w)/(1.+w))*lc*BRDF_Lambert(m.diffuseColor);
          vec3 h=normalize(L.direction+V); float nh=saturate(dot(N,h)), F=.02+.98*pow(1.-saturate(dot(V,h)),5.), e=mix(22.,130.,gIce); r.directDiffuse+=lc*(e+8.)*.04*pow(nh,e)*F*max(nl+.05,0.)*gSnow*(.45+gIce); }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Snow`).replace(`#include <normal_fragment_maps>`,`
        { float near=exp(-dist*.05), mid=exp(-dist*.010), wild=1.-gTrail, lip=exp(-abs(sd+.2)*.75)*inside; vec2 b=(s1.rg-.5)*.26*exp(-dist*.0025)+(s2.rg-.5)*(.18+wild*.30+lip*.55)*mid+(s3.rg-.5)*(.24+lip*.75+wild*.15)*near;
          // wind has combed the open snow across the hill
          if(dist<200.){ mat2 R=mat2(.072,-.33,.054,.44); vec4 wd=textureGrad(uSnow,R*vW.xz,R*dx,R*dy); b+=vec2(-.6,.8)*(wd.g-.5)*(.10+.34*wild)*exp(-dist*.02); }
          // groomer passes, corduroy and other people's tracks run down the fall line, blended over a fan of fixed directions so they never smear
          vec2 g=normalize(vWN.xz+vec2(1e-5)); float an=atan(g.y,g.x)/3.14159265*10.; float a0=floor(an),f=smoothstep(.42,.58,an-a0), in1=dist<260.?gTrail*smoothstep(1.,3.5,sd)*(1.-smoothstep(180.,260.,dist)):0., patchy=smoothstep(.40,.60,s0.b*.55+s1.b*.45), rub=0.;
          for(int i=0;i<2;i++){ float w=(i==0?1.-f:f)*in1; if(w<.01)continue; float a=(a0+float(i))*.314159265; vec2 dn=vec2(cos(a),sin(a)), pd=vec2(-dn.y,dn.x); float u=dot(vW.xz,pd), v=dot(vW.xz,dn); vec2 k=vec2(1./24.,1./48.);
            vec4 t=textureGrad(uWear,vec2(u,v)*k,vec2(dot(dx,pd),dot(dx,dn))*k,vec2(dot(dy,pd),dot(dy,dn))*k); float worn=mix(.30,1.,patchy); vec2 ts=(t.rg-.50196)*2.4*worn*w*exp(-dist*.012); b+=pd*ts.x+dn*ts.y; float rb=clamp(t.b*1.3*worn+smoothstep(.56,.70,s2.b*.6+s0.b*.4)*.8,0.,1.); rub+=rb*w; gIce+=w*(t.a*1.5*worn+smoothstep(.53,.66,s1.b*.6+s2.b*.4)*.55*patchy);
            float ps=u/5.4+(s1.b-.5)*.05, id=floor(ps), e=(ps-id-.5)*5.4, fw=(abs(dot(dx,pd))+abs(dot(dy,pd)))*114.; float c=smoothstep(2.9,.7,fw)*(1.-rb*.92)*(.45+.9*s3.b)*w*smoothstep(-.1,.3,2.62-abs(e)); float ph=(u+(s2.b-.5)*.05)*114.+h1(id)*6.28; b+=pd*(cos(ph)+.38*cos(ph*2.+.6))*.34*c; gCav-=(.5-.5*sin(ph))*.16*c;
            float se=2.7-abs(e); b+=pd*sign(e)*(smoothstep(.0,.05,se)-smoothstep(.07,.2,se))*.32*w*exp(-dist*.02)*(.4+s2.b); diffuseColor.rgb*=1.+(h1(id+3.)-.5)*.045*w; }
          gIce=clamp(gIce,0.,1.)*exp(-dist*.004); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.815,.89),gIce*.42); b*=1.-gIce*.55; gCav=clamp(gCav-lip*(.5-s2.b)*.5,0.,1.);
          vec3 wn=normalize(vec3(vWN.x-b.x,vWN.y,vWN.z-b.y)); gWn=wn; normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
          // snow crystals: one mirror per pixel-sized cell, so glints stay pinpoints at any distance
          gSpark=0.; float ft=sqrt(length(dx)*length(dy)), lv=max(ceil(log2(max(ft,1e-5)*1.1/.005)),0.), cs=.005*exp2(lv); if(dist<45.){ vec2 q=vW.xz/cs, ce=floor(q); uint r=uh(uvec2(ivec2(ce)+ivec2(1<<20))); vec4 rn=vec4(float(r&255u),float((r>>8u)&255u),float((r>>16u)&255u),float(r>>24u))/255.; vec3 fn=normalize(vec3(rn.x*2.-1.,.9,rn.y*2.-1.)), hv=normalize(uSun+normalize(cameraPosition-vW)); float d=max(dot(fn,hv),0.); gSpark=smoothstep(.9975,.9998,d)*step(.55,rn.z)*(.4+rn.w*rn.w*3.)*smoothstep(.55,.2,length(q-ce-.5))*exp(-dist*.05)*2.2; } }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.directDiffuse*=mix(gBake,1.,uLocal); reflectedLight.indirectDiffuse*=gCav*mix(mix(.86,1.,gTrail),1.,smoothstep(200.,900.,dist)); reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*gBake*.02*(1.-uLocal);
        // the sky is brightest around the sun, or where it went down, so shade and dusk still have a direction
        { vec2 sh=normalize(uSun.xz+1e-5); vec2 r=gWn.xz-vWN.xz*.6; float a=dot(r,sh)+.45*dot(r,vec2(-sh.y,sh.x)), low=1.-smoothstep(.04,.42,uSun.y), k=mix(.75,1.55,low)*mix(.45,1.,smoothstep(-.26,-.06,uSun.y)); vec3 warm=mix(vec3(1.),vec3(1.10,1.,.90),low); reflectedLight.indirectDiffuse*=max(vec3(.40),1.+a*k*warm); }
        if(uFlash.r+uFlash.g+uFlash.b>.002) reflectedLight.directDiffuse+=diffuseColor.rgb*uFlash*(.20*max(0.,dot(gWn,uFlashDir)+.12)+gSpark*.5);
        reflectedLight.directDiffuse+=gSpark*(uSunCol*gBake*(1.-uLocal)*.6+gLamp*1.5)*gSnow;
        { float back=pow(max(dot(normalize(vW-cameraPosition),uSun),0.),6.); reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*back*.09*gBake*(1.-uLocal); }
        // floodlight pools: held below white, and leaning away from the nearest lamp so the grooming shows
        if(uLampOn>.01){ float l=dot(gLamp,vec3(.34)), a=0.; if(dist<160.&&l>.01){ vec2 e=vec2(5.*uRect.z,0.); vec2 g=(vec2(texture2D(uLamps,gUV+e.xy).g,texture2D(uLamps,gUV+e.yx).g)-gL0)*2.*uLampOn/max(l,.06); g*=1./max(1.,length(g)); a=dot(gWn.xz-vWN.xz*.6,g+.25*vec2(-g.y,g.x)); }
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*gLamp*(.47/(1.+.55*l))*max(.15,gWn.y+a*1.7)*gCav; }`)};let r=this.n,i=[1,2,4,8].map(e=>{let t=[],n=(e,t)=>t*65+e;for(let r=0;r<64;r+=e)for(let i=0;i<64;i+=e)t.push(n(i,r),n(i,r+e),n(i+e,r),n(i+e,r),n(i,r+e),n(i+e,r+e));let r=(e,t)=>4225+e*65+t;for(let i=0;i<64;i+=e)for(let[a,o,s,c]of[[0,n(i,0),n(i+e,0),0],[1,n(i,64),n(i+e,64),1],[2,n(0,i),n(0,i+e),1],[3,n(64,i),n(64,i+e),0]]){let n=r(a,i),l=r(a,i+e);c?t.push(o,n,s,s,n,l):t.push(o,s,n,s,l,n)}return new ro(new Uint16Array(t),1)});this.chunks=[];for(let t=0;t<(r-1)/64;t++)for(let a=0;a<(r-1)/64;a++){let o=new Float32Array(13455),s=new Float32Array(o.length),c=0,l=(e,n,i)=>{let l=a*64+e,u=t*64+n,d=this.H,f=d[u*r+l],p=this.cell,m=d[u*r+Math.max(0,l-1)],h=d[u*r+Math.min(r-1,l+1)],g=d[Math.max(0,u-1)*r+l],_=d[Math.min(r-1,u+1)*r+l],v=(m-h)/(2*p),y=(g-_)/(2*p),b=1/Math.hypot(v,1,y);o.set([this.x0+l*p,f-i,this.z0+u*p],c),s.set([v*b,b,y*b],c),c+=3};for(let e=0;e<65;e++)for(let t=0;t<65;t++)l(t,e,0);for(let e=0;e<65;e++)l(e,0,5);for(let e=0;e<65;e++)l(e,64,5);for(let e=0;e<65;e++)l(0,e,5);for(let e=0;e<65;e++)l(64,e,5);let u=new bo;u.setAttribute(`position`,new ro(o,3)),u.setAttribute(`normal`,new ro(s,3)),u.setIndex(i[3]),u.computeBoundingSphere();let d=new K(u,n);d.receiveShadow=!0,d.matrixAutoUpdate=!1,e.add(d),this.chunks.push(d)}this.idx=i;let a=new Ep({color:0xffffff});a.onBeforeCompile=e=>{Object.assign(e.uniforms,b2),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position; vWN=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vWN; uniform sampler2D uSnow; uniform vec4 uRect; uniform float uLocal; float gWood;${C2}`).replace(`#include <color_fragment>`,`
        vec4 s0=texture2D(uSnow,vW.zx*.0031), s1=texture2D(uSnow,vW.xz*.021), s2=texture2D(uSnow,vW.xz*.23), sL=texture2D(uSnow,vW.xz*.00021), sR=texture2D(uSnow,mat2(.78,.62,-.62,.78)*vW.xz*.0127+s0.rg*.04), sQ=texture2D(uSnow,mat2(.31,-.95,.95,.31)*vW.xz*.0071+.3); s1=mix(s1,sR,.5+.35*smoothstep(900.,3000.,length(vW-cameraPosition))); s1=mix(s1,sQ,.35); s1=clamp((s1-.5)*1.3+.5,0.,1.);
        vec2 c=(vW.xz-uRect.xy)*uRect.zw, o=max(vec2(0.),abs(c-.5)-.5)/uRect.z; float out1=length(o), k=smoothstep(200.,2600.,out1), slope=1.-normalize(vWN).y; float line=mix(170.,205.+(sL.b-.5)*120.,k);
        gWood=max(smoothstep(line-4.,line+6.,vW.y+(s1.b-.5)*16.+slope*600.*k),smoothstep(.50,.60,mix(copse(vW.xz),(s0.b*.6+sL.g*.4-.5)*4.+.35,k)+(s1.b-.5)*.5)); float hedge; vec3 f=farm(vW.xz,s1,s2,hedge); gWood=max(gWood,hedge*.85);
        vec3 t=hardwood(s0,s1,s2); diffuseColor.rgb=mix(f,t*(.82+.36*s1.b),gWood);`).replace(`#include <normal_fragment_maps>`,`{ vec2 b=((s0.rg-.5)*.22+(s1.rg-.5)*.16)*(.25+gWood); normal=normalize((viewMatrix*vec4(normalize(vec3(vWN.x*1.25-b.x,vWN.y,vWN.z*1.25-b.y)),0.)).xyz); }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directDiffuse*=(1.-uLocal)*mix(1.,.8,gWood);`)};let o=41e3,c=o/256,u=this.x0+this.size,d=this.z0+this.size,f=new up(o,o,256,256).rotateX(-Math.PI/2),p=f.attributes.position,m=(e,t)=>{let n=Math.min(255.999,Math.max(0,(e+o/2)/c)),r=Math.min(255.999,Math.max(0,(t+o/2)/c)),i=n|0,a=r|0,s=n-i,l=r-a,u=this.far,d=a*257+i;return(u[d]*(1-s)+u[d+1]*s)*(1-l)+(u[d+257]*(1-s)+u[d+257+1]*s)*l};f.computeVertexNormals();for(let e=0;e<66049;e++){let t=p.getX(e),n=p.getZ(e),r=479.84375;p.setY(e,this.far[e]-(t>this.x0-r&&t<u+r&&n>this.z0-r&&n<d+r?70:0))}let h=(e,t)=>{for(let n=0;n<e.count;n++){let r=e.getX(n),i=e.getZ(n),a=(m(r-90,i)-m(r+90,i))/180,o=(m(r,i-90)-m(r,i+90))/180,s=1/Math.hypot(a,1,o);t.attributes.normal.setXYZ(n,a*s,s,o*s)}};h(p,f);let g=new K(f,a);g.frustumCulled=!1,e.add(g);let _=this.size+1280,v=new up(_,_,192,192).rotateX(-Math.PI/2).translate(this.x0+this.size/2,0,this.z0+this.size/2),y=v.attributes.position,b=[],x=new Float32Array(y.count);for(let e=0;e<y.count;e++){let t=y.getX(e),n=y.getZ(e),r=Math.min(u,Math.max(this.x0,t)),i=Math.min(d,Math.max(this.z0,n)),a=x[e]=Math.hypot(t-r,n-i),o=Math.min(1,a/620),s=o*o*(3-2*o),c=this.height(r,i),l=c>172||Math.sin(t*.011)*Math.cos(n*.013)+Math.sin(t*.031+n*.023)*.5>.55;y.setY(e,(c+m(t,n)-m(r,i))*(1-s)+(m(t,n)+.5)*s+(a>0&&l?(7+J(e,3)*9)*(1-s)*Math.min(1,a/30):0)-(a===0?1.5:0))}for(let e=0;e<192;e++)for(let t=0;t<192;t++){let n=e*193+t,r=n+1,i=n+193,a=i+1;(x[n]||x[r]||x[i]||x[a])&&b.push(n,i,r,r,i,a)}v.setIndex(b),h(y,v),e.add(new K(v,a))}lod(e,t=1){for(let n of this.chunks){let r=n.geometry.boundingSphere,i=e.position.distanceTo(r.center)-r.radius,a=i<60*t?0:i<320*t?1:i<900*t?2:3;n.userData.l!==a&&(n.userData.l=a,n.geometry.setIndex(this.idx[a]))}}setupBake(e,t){let n=new nl(this.H,this.n,this.n,O,g);n.magFilter=n.minFilter=s,n.needsUpdate=!0;let r=new nl(t,this.M,this.M,O);r.magFilter=r.minFilter=s,r.needsUpdate=!0;{let e=new Float32Array(262144),n=this.M/512,r=new Float32Array(262144);for(let r=0;r<512;r++)for(let i=0;i<512;i++){let a=0;for(let e=0;e<n;e++)for(let o=0;o<n;o++)a+=t[(r*n+e)*this.M+i*n+o]>0;e[r*512+i]=Math.min(1,a/(n*n)*1.6)}for(let t of this.lifts)if(t.kind===`chair_lift`)for(let[n,r]of t.pts)e[((r-this.z0)/this.size*512|0)*512+((n-this.x0)/this.size*512|0)]=.8;for(let t=0;t<2;t++){for(let t=1;t<511;t++)for(let n=1;n<511;n++){let i=t*512+n;r[i]=(e[i]*4+(e[i-1]+e[i+1]+e[i-512]+e[i+512])*2+e[i-512-1]+e[i-512+1]+e[i+512-1]+e[i+512+1])/16}e.set(r)}let i=new nl(Uint8Array.from(e,e=>Math.min(1,e)*255),512,512,O);i.magFilter=i.minFilter=s,i.unpackAlignment=1,i.needsUpdate=!0,b2.uNear.value=i}this.canopy=t,b2.uStreak.value.z=0,this.rt=new lr(2048,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:l}),b2.uBake.value=this.rt.texture,this.bm=new Sp({uniforms:{h:{value:n},c:{value:r},sun:b2.uSun,size:{value:this.size}},vertexShader:`varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,depthTest:!1,fragmentShader:`varying vec2 u; uniform sampler2D h,c; uniform vec3 sun; uniform float size;
      void main(){ float y=texture2D(h,u).r+.3; float hl=max(length(sun.xz),.01); vec2 d=sun.xz/hl; float rise=max(sun.y,.004)/hl, lit=1., tr=1., bd=1., t=1.6;
        for(int i=0;i<90;i++){ vec2 q=u+d*t/size; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)break; float r=y+t*rise, g=texture2D(h,q).r; lit=min(lit,clamp(.5+(r-g)/(t*.03+.4),0.,1.)); float top=texture2D(c,q).r*30.; float st=1.1+t*.045; if(top>1.&&r<g+top){ tr*=exp(-st*(r<g+top*.35?.018:.062)); bd=min(bd,t/160.); } t+=st; if(lit<.02)break; }
        gl_FragColor=vec4(lit,max(tr,.10),bd,1.); }`}),this.bs=new Ci;let i=new K(new up(2,2),this.bm);i.frustumCulled=!1,this.bs.add(i),this.bc=new dh,this.rnd=e,this.lastBake=new H}sunSeen(e){let t=b2.uSun.value;if(t.y<-.02)return 0;let n=Math.hypot(t.x,t.z),r=t.x/n,i=t.z/n,a=t.y/n,o=1;for(let t=2;t<700&&o>.02;t+=2+t*.06){let n=e.x+r*t,s=e.z+i*t;if(n<this.x0||s<this.z0||n>this.x0+this.size||s>this.z0+this.size)break;let c=this.height(n,s),l=e.y+a*t;if(l<c)return 0;l<c+(this.canopy?this.canopy[this.mi(n,s)]/255*30:0)&&(o*=.72)}return o}bake(e){if(!(!e&&this.lastBake.distanceTo(b2.uSun.value)<.012)){this.lastBake.copy(b2.uSun.value);{let e=b2.uSun.value,t=b2.uStreak.value,n=Math.hypot(e.x,e.z)||1,r=this.eye||e,i=e.x/n,a=e.z/n;t.z+=-t.y*r.x+t.x*r.z-(-a*r.x+i*r.z),t.x=i,t.y=a}this.rnd.setRenderTarget(this.rt),this.rnd.render(this.bs,this.bc),this.rnd.setRenderTarget(null)}}},T2=class{constructor(e,t){this.p=e,this.m=t,this.L=[0];for(let t=1;t<e.length;t++)this.L.push(this.L[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));this.len=this.L.at(-1)}at(e){e=Math.max(0,Math.min(this.len-.01,e));let t=0,n=this.L.length-1;for(;n-t>1;){let r=t+n>>1;this.L[r]<=e?t=r:n=r}let r=(e-this.L[t])/(this.L[n]-this.L[t]),i=this.p[t],a=this.p[n],o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s);return{x:i[0]+o*r,z:i[1]+s*r,dx:o/c,dz:s/c,yaw:Math.atan2(o,-s)}}off(e,t){let n=this.at(e);return{...n,x:n.x-n.dz*t,z:n.z+n.dx*t}}nearest(e,t,n=null){let r=0,i=1e9;for(let a=0;a<this.p.length;a++){if(n!==null&&Math.abs(this.L[a]-n)>60)continue;let o=(this.p[a][0]-e)**2+(this.p[a][1]-t)**2;o<i&&(i=o,r=a)}let a=this.at(this.L[r]),o=this.L[r]+(e-a.x)*a.dx+(t-a.z)*a.dz,s=this.at(o);return{s:o,side:-(e-s.x)*s.dz+(t-s.z)*s.dx,...s}}},E2=1,e4=e=>{E2=(e*7919+13)%0x7fffffff},t4=()=>(E2=E2*16807%0x7fffffff)/0x7fffffff,Y=(e,t)=>e+t4()*(t-e),n4=4096,r4=2304,i4=256;function a4(){let e=document.createElement(`canvas`);e.width=e.height=i4*4;let t=e.getContext(`2d`,{willReadFrequently:!0});t.lineCap=`round`;let n=(e,t,n,r=.25)=>{let i=1+(t4()-.5)*2*r;return`rgb(${e*i|0},${t*i|0},${n*i|0})`},r=(e,n,r,i,a,o)=>{t.strokeStyle=o,t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(r,i),t.stroke()},i=(e,t,a,o,s,c,l,u)=>{let d=Math.max(3,o/11|0),f=t4()<.5?1:-1;for(let p=0;p<d;p++){a+=Y(-.16,.16)-a*.03;let m=e+Math.sin(a)*o/d,h=t-Math.cos(a)*o/d;r(e,t,m,h,Math.max(.8,s*.8*(1-p/d*.6)),n(...c)),e=m,t=h,l<3&&p>0&&t4()<.95&&(i(e,t,a+f*Y(.45,.95),o*Y(.28,.5)*(1.1-p/d*.5),s*.58,c,l+1,u),f=-f)}u?.(e,t,a,l)},a=(e,r,i,a,o,s,c)=>{t.save(),t.translate(e,r),t.rotate(i),t.scale(1,1),t.fillStyle=n(...s,.3),t.beginPath(),t.moveTo(0,0);let l=c?9:5;for(let e of[1,-1])for(let n=1;n<=l;n++){let r=e>0?n/l:1-n/l,i=Math.sin(Math.PI*r**.8)*o*(c?n%2?1.15:.55:1);t.lineTo(e*i,-r*a)}t.closePath(),t.fill(),t.strokeStyle=`rgba(60,35,15,.45)`,t.lineWidth=.8,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-a*.9),t.stroke(),t.restore()},o=[()=>i(128,256,0,215,3.6,[112,98,89],0),()=>i(128,256,.1,205,3.4,[104,90,82],0),()=>{i(128,256,-.05,220,2.4,[104,78,70],0),i(128,256,.25,170,2,[104,78,70],1)},()=>i(128,256,0,195,3,[100,84,72],0,(e,t,n,r)=>{r>0&&t4()<.42&&a(e+Y(-3,3),t+Y(-3,3),n+Y(-1.2,1.2)+(t4()<.6?2.6:0),Y(12,23),Y(3,6),[116,86,64],1)}),()=>i(128,256,0,200,2.6,[120,110,100],0,(e,t,n,r)=>{r>0&&t4()<.6&&a(e,t,n+Y(.5,2.2)*(t4()<.5?1:-1),Y(11,20),Y(2.4,4.6),[158,138,114],0)}),...[0,1].map(e=>()=>{let t=(e,i,a,o,s,c)=>{let l=o/7|0;for(let u=0;u<l;u++){let d=e+Math.sin(a)*o/l,f=i-Math.cos(a)*o/l;r(e,i,d,f,s,n(84,66,50));let p=u/l;for(let t=0;t<4;t++)for(let o of[1,-1]){let s=a+o*Y(.9,1.45),c=Y(5,8.5)*(1-p*.35),l=e+(d-e)*t/5,u=i+(f-i)*t/5,m=.7+p*.5;r(l,u,l+Math.sin(s)*c,u-Math.cos(s)*c,1.6,n(62*m,74*m,52*m,.3))}if(e=d,i=f,a+=Y(-.09,.09),c<2&&u>0&&u%(c?3:2)==0)for(let n of u/(c?3:2)%2?[1]:[-1])t(e,i,a+n*Y(.65,1),o*Y(.3,.5)*(1.15-p*.7),s*.6,c+1)}};t(128,254,e?.08:-.05,215,2.6,0)}),()=>{let e=(e,r,i)=>{for(let a=0;a<52;a++){let a=i+Y(-1.25,1.25),o=Y(30,66),s=Y(.65,1.35),c=a+Y(-.12,.12);t.strokeStyle=n(72*s,88*s,62*s,.15),t.lineWidth=1.25,t.beginPath(),t.moveTo(e,r),t.quadraticCurveTo(e+Math.sin(a)*o*.5,r-Math.cos(a)*o*.5,e+Math.sin(c)*o,r-Math.cos(c)*o+4),t.stroke()}},i=(t,a,o,s,c)=>{for(let l=0;l<5;l++){let u=t+Math.sin(o)*s/5,d=a-Math.cos(o)*s/5;r(t,a,u,d,3-c,n(96,80,64)),t=u,a=d,o+=Y(-.12,.12),c<1&&l>0&&i(t,a,o+(l%2?1:-1)*Y(.5,.9),s*.42,1),(c?l%2==0:l>3)&&e(t,a,o)}};i(128,254,0,175,0)},()=>{for(let e=0;e<30;e++){let e=128+Y(-62,62),t=256,a=(e-128)*.006+Y(-.35,.35),o=Y(.8,1.9),s=Y(0,.15)*Math.sign(a),c=n(112,96,88),l=Y(9,24);for(let n=0;n<l;n++){let l=e+Math.sin(a)*10,u=t-Math.cos(a)*10;if(r(e,t,l,u,o*(1-n/32),c),n>2&&t4()<.3&&i(l,u,a+Y(-1,1),Y(14,46),1.1,[122,106,96],2),e=l,t=u,a+=s*n*.1,t>250||e<8||e>248)break}}},()=>{for(let e=0;e<74;e++){let e=128+Y(-1,1)*Y(10,88),t=256,i=(e-128)*.005+Y(-.35,.35),a=Y(40,1)+t4()*t4()*190,o=n(152,138,114,.3),s=Y(-.14,.14);for(let n=0;n<8;n++){let c=e+Math.sin(i)*a/8,l=t-Math.cos(i)*a/8;r(e,t,c,l,1.5*(1-n/8*.6),o),e=c,t=l,i+=s}if(a>120)for(let i=0;i<7;i++)r(e,t,e+Y(-6,6),t-Y(-3,11),1.4,n(138,116,90))}}];o.forEach((e,n)=>{e4(41+n*17),t.save(),t.translate(n%4*i4,(n>>2)*i4),t.beginPath(),t.rect(1,1,254,255),t.clip(),e(),t.restore()});let c=t.getImageData(0,0,e.width,e.height).data,u=e.width;for(let e=0;e<o.length;e++){let t=e%4*i4,n=(e>>2)*i4,r=0,i=0,a=0,o=1;for(let e=0;e<2;e++)for(let s=0;s<i4;s++)for(let l=0;l<i4;l++){let d=((n+s)*u+t+l)*4;e?c[d+3]<40&&(c[d]=r/o,c[d+1]=i/o,c[d+2]=a/o):c[d+3]>128&&(r+=c[d],i+=c[d+1],a+=c[d+2],o++)}}let d=new nl(new Uint8Array(c.buffer),u,u,T);return d.colorSpace=ut,d.generateMipmaps=!0,d.minFilter=l,d.magFilter=s,d.anisotropy=4,d.needsUpdate=!0,d}function o4(){let e=new Uint8Array(262144),n=new Float32Array(196608);e4(5),[[8,5],[32,3],[96,1]].forEach(([e,t],r)=>{for(let i=0,a=e,o=.55;i<t;i++,a*=2,o*=.5){let e=Float32Array.from({length:a*a},t4);for(let t=0;t<256;t++){let i=t/256*a,s=i|0,c=i-s,l=c*c*(3-2*c),u=s%a*a,d=(s+1)%a*a;for(let i=0;i<256;i++){let s=i/256*a,c=s|0,f=s-c,p=f*f*(3-2*f),m=(c+1)%a;n[(t*256+i)*3+r]+=o*((e[u+c]*(1-p)+e[u+m]*p)*(1-l)+(e[d+c]*(1-p)+e[d+m]*p)*l)}}}});for(let t=0;t<65536;t++){for(let r=0;r<3;r++)e[t*4+r]=Math.min(255,n[t*3+r]*(r===2?1.8:1)*255);e[t*4+3]=255}let r=new nl(e,256,256,T);return r.wrapS=r.wrapT=t,r.magFilter=s,r.minFilter=l,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var s4=class{constructor(){this.p=[],this.n=[],this.k=[],this.u=[],this.i=[],this.v=0}vert(e,t,n,r,i,a,o,s){return this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.k.push(n,r,i,a),this.u.push(o,s),this.v++}tube(e,t,n,r,i,a=0){let o=null,s=0,c=e.length,l=-1;for(let u=0;u<c;u++){let d=e[Math.max(0,u-1)],f=e[Math.min(c-1,u+1)],p=l4([f[0]-d[0],f[1]-d[1],f[2]-d[2]]);o||=Math.abs(p[1])>.9?[1,0,0]:[0,1,0];let m=l4(c4(p,o)),h=c4(m,p);o=h,u&&(s+=Math.hypot(e[u][0]-e[u-1][0],e[u][1]-e[u-1][1],e[u][2]-e[u-1][2]));let g=this.v;for(let o=0;o<=n;o++){let c=o/n*Math.PI*2,l=Math.cos(c),d=Math.sin(c);this.vert(e[u],[m[0]*l+h[0]*d,m[1]*l+h[1]*d,m[2]*l+h[2]*d],t[u],r,typeof i==`function`?i(e[u]):i,a,o/n,s)}if(l>=0)for(let e=0;e<n;e++)this.i.push(l+e,g+e,l+e+1,l+e+1,g+e,g+e+1);l=g}}card(e,t,n,r,i,a,o,s,c=1,l=0){let u=[[0,0,0],t.map((e,t)=>e*r*.5+(t===1?-l*r*.12:0)),t.map((e,t)=>e*r+(t===1?-l*r*.5:0))],d=this.v;u.forEach((t,r)=>{for(let l of[-.5,.5])this.vert([e[0]+t[0]+n[0]*l*i,e[1]+t[1]+n[1]*l*i,e[2]+t[2]+n[2]*l*i],o,0,10+a,s,c,l+.5,r/2)}),l?this.i.push(d,d+1,d+2,d+2,d+1,d+3,d+2,d+3,d+4,d+4,d+3,d+5):this.i.push(d,d+1,d+4,d+4,d+1,d+5)}done(e=.24){let t=0,n=0;for(let e=0;e<this.v;e++)t=Math.max(t,Math.hypot(this.p[e*3],this.p[e*3+2])),n=Math.max(n,this.p[e*3+1]);let r=.985/n,i=Math.min(r,e/t);for(let e=0;e<this.v;e++)this.p[e*3]*=i,this.p[e*3+1]*=r,this.p[e*3+2]*=i;let a=new bo;return a.setAttribute(`position`,new G(this.p,3)),a.setAttribute(`normal`,new G(this.n,3)),a.setAttribute(`k`,new G(this.k,4)),a.setAttribute(`uv`,new G(this.u,2)),a.setIndex(this.v>65535?new ao(this.i,1):new io(this.i,1)),a}},c4=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],l4=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},u4=()=>{let e;do e=[Y(-1,1),Y(-1,1),Y(-1,1)];while(e[0]**2+e[1]**2+e[2]**2>1);return l4(e)},d4=e=>1+.9*Math.exp(-e/.012);function f4(e){e4(e.seed);let t=e.step||.021,n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=(e,t,u,d,f)=>(n.push(e),r.push(t),i.push(u),a.push(f[0]),o.push(f[1]),s.push(f[2]),c.push(d),l.push(0),d>=0&&l[d]++,n.length-1);for(let n=0;n<(e.stems||1);n++){let r=l4([Y(-.05,.05)+(n?Y(-.3,.3):0),1,Y(-.05,.05)+(n?Y(-.3,.3):0)]),i=0,a=0,o=0,s=u(0,0,0,-1,r);for(;a<e.lead*(n?.9:1);)r=l4([r[0]*.93+Y(-1,1)*e.gnarl*.35,r[1]+.12,r[2]*.93+Y(-1,1)*e.gnarl*.35]),i+=r[0]*t,a+=r[1]*t,o+=r[2]*t,s=u(i,a,o,s,r)}let d=e.n||1e3,f=[],p=[Y(0,6),Y(0,6),Y(0,6)];for(;f.length<d;){let t=t4()**.85,n=Y(0,6.283),r=e.base+(1-e.base)*t,i=Math.sin(Math.PI*Math.min(.999,(t*.93+.05)**e.peak))**.7,a=Math.max(.25,.95+.34*Math.sin(n*2+p[0]+t*5)+.3*Math.sin(n*3+p[1]-t*8)+.2*Math.sin(t*15+p[2])),o=e.w*i*a*t4()**.42;f.push([Math.cos(n)*o,r,Math.sin(n)*o,-1,1e9])}let m=0,h=.3**2,g=(t*2.1)**2,_=e.base*.82;for(let c=0;c<90&&f.length&&n.length<4200;c++){let c=n.length;for(let e of f)for(let t=m;t<c;t++){if(r[t]<_)continue;let a=(n[t]-e[0])**2+(r[t]-e[1])**2+(i[t]-e[2])**2;a<e[4]&&(e[4]=a,e[3]=t)}m=c;let d=new Map;for(let e=f.length-1;e>=0;e--){let t=f[e];if(t[4]<g){f[e]=f[f.length-1],f.pop();continue}if(t[4]>h||t[3]<0)continue;let a=t[3],o=Math.sqrt(t[4]),s=d.get(a);s||d.set(a,s=[0,0,0]),s[0]+=(t[0]-n[a])/o,s[1]+=(t[1]-r[a])/o,s[2]+=(t[2]-i[a])/o}if(!d.size)break;let p=0;for(let[c,m]of d){if(l[c]>2){for(let e of f)e[3]===c&&(e[4]=1e9,e[3]=-1);continue}let d=l4(m),h=e.gnarl,g=l4([d[0]+a[c]*.75+Y(-h,h),d[1]+o[c]*.75+e.up+Y(-h,h),d[2]+s[c]*.75+Y(-h,h)]);u(n[c]+g[0]*t,r[c]+g[1]*t,i[c]+g[2]*t,c,g),p++}if(!p)break}let v=n.length,y=new Float32Array(v),b=new Int32Array(v).fill(-1),x=0;for(let e=v-1;e>=0;e--)l[e]||(y[e]=1),c[e]>=0?(y[c[e]]+=y[e],(b[c[e]]<0||y[e]>y[b[c[e]]])&&(b[c[e]]=e)):x=Math.max(x,y[e]);let S=e.r0||42e-5,C=Math.log(e.r/S)/Math.log(x),w=e=>S*y[e]**+C*d4(r[e]),T=e=>[n[e],r[e],i[e]],E=new s4,D=t=>.55+.45*Math.min(1,Math.max(Math.hypot(t[0],t[2])/e.w,(t[1]-e.base)/(1-e.base))+(t[1]<e.base?.5:0));for(let t=0;t<v;t++){if(c[t]>=0&&b[c[t]]===t)continue;let n=t,r=[],i=[];c[t]>=0&&(r.push(T(c[t])),i.push(Math.min(w(c[t]),w(t)*1.25)));let a=0;for(;n>=0;){let e=w(n),t=b[n];(t<0||e>.004||a%2==0||l[n]>1)&&(r.push(T(n)),i.push(t<0?e*.5:e)),a++,n=t}if(r.length>1){let t=i[1];E.tube(r,i,t>.007?8:t>.003?5:3,e.bark,D,Math.max(0,1-t/.004))}}for(let t=0;t<v;t++){if(r[t]<e.base||y[t]>7)continue;let c=l[t]?+(t4()<e.tw):1+ +(t4()<e.tw);for(let u=0;u<c;u++){let c=u4(),u=l[t]?.9:.5,d=l4([a[t]+c[0]*u,o[t]+c[1]*u+e.up*.7,s[t]+c[2]*u]),f=l4(c4(d,u4())),p=Y(.05,.088)*(e.tl||1),m=T(t),h=c4(d,f),g=l4([n[t],(r[t]-(e.base+1)/2)*.8,i[t]]);h[0]*g[0]+h[1]*g[1]+h[2]*g[2]<0&&(h=h.map(e=>-e)),E.card(m,d,f,p,p*.95,e.leafCell&&t4()<e.leaf*(1.25-(r[t]-e.base)/(1-e.base)*.7)?e.leafCell:e.cells[t4()*e.cells.length|0],l4([h[0]+g[0],h[1]+g[1],h[2]+g[2]]),D(m))}}return E.done(e.half)}function p4(e){e4(e.seed);let t=new s4,n=e.w,r=[Y(-.02,.02),1,Y(-.02,.02)],i=e=>[r[0]*e*e,e,r[2]*e*e],a=[],o=[];for(let t=0;t<=12;t++){let n=t/12*.985;a.push(i(n)),o.push(e.r*(1-n*.96)*d4(n))}t.tube(a,o,8,3,e=>.5+.3*(e[1]<.1));let s=e.n,c=t4()*6,l=Y(0,6);for(let r=0;r<s;r++){let a=((r+.5)/s)**1.12,o=e.base+(.975-e.base)*a;c+=2.4+Y(-.4,.4);let u=1-(o-e.base)/(1-e.base),d=(n*u**.72*(u>.9?.85:1)+.012)*Y(.66,1.12)*(1+.13*Math.sin(c+l)),f=Math.cos(c),p=Math.sin(c),m=i(o),h=Y(.05,.3)*(1-u)+.12*Y(0,1),g=Y(.28,.5)*(e.droop||1),_=e=>[m[0]+f*d*e,o+d*(h*e-g*e*e),m[2]+p*d*e];d>.03&&t.tube([m,_(.35),_(.7),_(.98)],[.0022*(d/.15+.4),.0016*(d/.15+.4),.001,4e-4],3,3,.55,.4);let v=Math.max(2,Math.round(d/.0105));for(let e=0;e<v;e++){let n=((e+Y(.2,.9))/v)**.8,r=_(n),i=e%2?1:-1,a=e>v-3?Y(-.3,.3):i*Y(.55,1.1),o=Math.cos(a),s=Math.sin(a),c=l4([f*o-p*s,h-2*g*n-Y(.05,.3),p*o+f*s]),l=Y(-.55,.55),u=l4([-c[2],l,c[0]]),m=Math.min(.068,Math.max(.03,d*Y(.32,.5)*(1.2-n*.5))),y=l4([f*.55*n,1,p*.55*n]);t.card(r,c,u,m,m*.78,5+(t4()*2|0),y,.34+.66*n**1.3,1,Y(.35,.9))}}for(let e=0;e<5;e++){let n=e*1.3,r=l4([Math.cos(n)*.35,1-e*.12,Math.sin(n)*.35]);t.card(i(.955-e*.008),r,l4([-r[2],.1,r[0]]),.045,.026,5,[Math.cos(n)*.7,.7,Math.sin(n)*.7],1,1,.5)}return t.done()}function m4(e){e4(e.seed);let t=new s4,n=[Y(-.03,.03),Y(-.03,.03)],r=e=>[n[0]*Math.sin(e*4),e,n[1]*Math.sin(e*3.3)],i=[],a=[];for(let t=0;t<=14;t++){let n=t/14*.97;i.push(r(n)),a.push(e.r*(1-n*.95)*d4(n))}t.tube(i,a,8,3,.75);let o=e.whorls,s=(e,n,r,i)=>{let a=l4(c4(n,u4()));t.card(e,n,a,r,r*.95,7,l4([n[0]*.8,.9,n[2]*.8]),i)};for(let n=0;n<o;n++){let i=e.base+(.96-e.base)*n/(o-1)+Y(-.008,.008),a=1-(i-e.base)/(1-e.base),c=4+(t4()*3|0),l=Y(0,6.28);for(let n=0;n<c;n++){let o=l+n/c*6.283+Y(-.35,.35),u=e.w*Math.sin(Math.PI*Math.min(.98,.12+a*.72))**.8*Y(.45,1.2),d=Math.cos(o),f=Math.sin(o),p=r(i),m=e=>[p[0]+d*u*e,i+u*(.12*e+.22*e*e)-u*a*.28*e,p[2]+f*u*e];if(u<.015)continue;t.tube([p,m(.33),m(.66),m(1)],[.0036,.0027,.0017,7e-4].map(e=>e*(u/.2+.35)),4,3,.6,.3);let h=Math.max(3,Math.round(u/.0085));for(let e=0;e<h;e++){let t=.3+.7*Math.sqrt((e+t4())/h),n=m(t),r=Y(-1,1)*(1.15-t),i=u*.42*r;s([n[0]-f*i,n[1]+Y(-.004,.012),n[2]+d*i],l4([d*.8-f*r*.9+Y(-.3,.3),Y(.2,1),f*.8+d*r*.9+Y(-.3,.3)]),Y(.034,.055),.42+.58*t)}}}for(let e=0;e<6;e++)s(r(.93+e*.006),l4([Y(-.5,.5),1,Y(-.5,.5)]),.05,1);for(let n=0;n<7;n++){let n=e.base*Y(.4,.95),i=Y(0,6.28),a=Y(.02,.06),o=r(n);t.tube([o,[o[0]+Math.cos(i)*a,n-a*.1,o[2]+Math.sin(i)*a]],[.0013,4e-4],3,3,.7)}return t.done()}function h4(e,t){if(e===0)return f4({seed:t,base:.16,w:.33,lead:.75,peak:.8,gnarl:.1,up:.1,half:.47,r:.009,r0:.0016,n:90,step:.05,bark:1,cells:[1,0],leafCell:4,leaf:.6,tw:.9,tl:2.8});e4(t);let n=new s4;if(e<3)for(let t=0;t<(e===1?11:9);t++){let t=Y(0,6.28),r=Y(0,.16),i=Y(0,6.28),a=Y(.6,.97);n.card([Math.cos(t)*r,-.03,Math.sin(t)*r],l4([Math.cos(t)*r*1.6,1,Math.sin(t)*r*1.6]),[Math.cos(i),0,Math.sin(i)],a,e===1?a*.95:a*.8,7+e,l4([Math.cos(t)*.5,.9,Math.sin(t)*.5]),.85)}if(e===3){let e=[],t=[];for(let n=0;n<5;n++)e.push([n*.004,-.1+n*.075,0]),t.push(.24*(1+.45*Math.exp(-n*1.1)));e.push([.02,.235,0]),t.push(.004),n.tube(e,t,11,0,.9),n.tube([[-.5,.03,.28],[-.15,.07,.3],[.2,.1,.22],[.5,.2,.1]],[.05,.046,.036,.012],6,0,.8),n.tube([[.2,.1,.22],[.34,.3,.3],[.4,.46,.3]],[.02,.013,.005],4,0,.9);for(let e=0;e<4;e++)n.card([Y(.1,.5),.1,Y(.1,.4)],l4([Y(-.3,.8),1,Y(-.4,.4)]),l4([1,0,Y(-1,1)]),.4,.4,e%2,[0,1,0],.9)}return n.done(.48)}var g4=(e,t)=>({seed:e,base:.34,w:.27,lead:.5,peak:.95,gnarl:.22,up:.02,r:.0135,r0:5e-4,bark:0,cells:[0,1],tw:.62,...t}),_4=(e,t)=>({seed:e,base:.32,w:.235,lead:.58,peak:.85,gnarl:.1,up:.16,r:.0115,r0:45e-5,bark:1,cells:[1,0],tw:.62,...t}),v4=[()=>f4(g4(3)),()=>f4(g4(12,{w:.25,base:.4,lead:.62})),()=>f4(g4(27,{w:.28,base:.28})),()=>f4(_4(5)),()=>f4(_4(16,{w:.22,base:.4})),()=>f4(_4(33,{stems:2,base:.3,w:.25})),()=>f4(_4(8,{lead:.93,w:.19,base:.46,r:.0095,peak:.8,up:.1})),()=>f4(_4(21,{lead:.92,w:.2,base:.4,r:.0105,peak:.75,bark:0})),()=>f4(_4(9,{bark:2,cells:[2],w:.17,base:.32,r:.0078,lead:.85,up:.1,tw:.55})),()=>f4(_4(44,{bark:2,cells:[2],stems:3,w:.2,base:.3,r:.0062,lead:.75,up:.1,tw:.55})),()=>f4(g4(18,{leafCell:3,leaf:.5,base:.28,w:.225,tw:.55})),()=>f4(_4(14,{leafCell:4,leaf:.62,base:.16,w:.22,r:.009,up:.03,lead:.8,bark:1,tw:.55})),()=>p4({seed:4,w:.235,r:.012,n:150,base:.05}),()=>p4({seed:15,w:.195,r:.011,n:140,base:.12,droop:1.2}),()=>m4({seed:6,w:.235,r:.012,whorls:15,base:.2}),()=>m4({seed:23,w:.2,r:.0115,whorls:14,base:.34})],y4=[0,1,2,3].map(e=>()=>h4(e,50+e)),b4=`
  uniform sampler2D uDet,uN,uLamps,uBake; uniform vec3 uSunCol,amb,uSun; uniform vec4 uRect; uniform float uLampOn,uTime;
  float hash2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  vec3 shade(vec3 alb,vec3 N,float ao,vec3 P,float hy,float leafy,vec3 V){
    vec2 u=(P.xz-uRect.xy)*uRect.zw; float b=texture2D(uBake,u).r; b=mix(b,sqrt(b),clamp(hy*1.3,0.,1.));
    float nl=dot(N,uSun), dif=max(mix(nl,nl*.7+.3,leafy*.6),0.), back=leafy*.35*pow(max(dot(-V,uSun),0.),3.);
    vec3 am=mix(amb,vec3(dot(amb,vec3(.3,.6,.1))),.55); vec3 L=am*ao*(1.+1.3*uLampOn)*(.80+.18*N.y)+uSunCol*(dif*mix(.42,1.,ao)+back)*.50*b;
    if(uLampOn>.01){ vec3 l=texture2D(uLamps,u).rgb; L+=l*uLampOn*sqrt(ao)*(.80-.12*N.y+.2*dot(N.xz,V.xz))*exp(-max(hy*18.-7.,0.)*.12); }
    return alb*L; }`,x4=`float wide(float s){ return .84+.42*fract(s*3.71); } vec2 lean(float s){ float a=s*39.7; return vec2(cos(a),sin(a))*(.015+.07*fract(s*7.13)*fract(s*7.13)); }`,S4=`
  attribute vec4 k; attribute vec4 a; attribute vec4 b; uniform float uPx; uniform vec2 uFade; uniform vec3 uEye; uniform float uTime;
  varying vec3 vN,vW,vL; varying vec2 vUv; varying vec4 vK; varying float vA,vT,vF,vHy; ${x4}
  #ifndef BAKE
  #include <fog_pars_vertex>
  #endif
  void main(){ float c=cos(b.z),s=sin(b.z); vec3 p=position; p.xz=mat2(c,s,-s,c)*p.xz; vec3 n=normal; n.xz=mat2(c,s,-s,c)*n.xz;
    p.xz*=wide(b.w); p.xz+=lean(b.w)*p.y*p.y; float R=k.x*a.w; vec3 w=a.xyz+p*a.w;
    #ifndef BAKE
    w.xz+=vec2(sin(uTime*1.3+a.x+position.x*9.),sin(uTime*1.1+a.z+position.z*9.))*k.w*.012*p.y*(1.+.6*sin(uTime*.4+a.x*.02));
    float d=distance(w,uEye); vF=1.-smoothstep(uFade.x,uFade.y,distance(a.xz,uEye.xz)); if(vF<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
    #else
    float d=1.; vF=1.;
    #endif
    float rc=max(R,d*uPx); vA=k.x>0.?R/rc:1.; w+=n*(k.x>0.?rc:0.); vN=n; vW=w; vL=position*17.; vUv=uv; vK=k; vT=b.y; vHy=position.y;
    vec4 mvPosition=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mvPosition;
    #ifndef BAKE
    #include <fog_vertex>
    #endif
  }`,C4=`
  varying vec3 vN,vW,vL; varying vec2 vUv; varying vec4 vK; varying float vA,vT,vF,vHy; uniform float uSnowy;
  void surface(out vec3 alb,out float al,out vec3 N,out float leafy){
    N=normalize(vN); al=vA; leafy=0.;
    if(vK.y<9.5){ // bark
      float r=vK.x, thick=smoothstep(.0012,.006,r), v=vUv.y*17.; vec3 T=normalize(vec3(-N.z,.001,N.x)); vec2 q=vec2(vUv.x*2.,v*.16); float n1=texture2D(uN,q).g, n2=texture2D(uN,q+vec2(.012,0.)).g, big=texture2D(uN,vec2(vUv.x,v*.11)).r, fine=texture2D(uN,vec2(vUv.x*2.,v*.7)).b; vec3 twig=vec3(.135,.108,.093);
      if(vK.y<.5){ float f=smoothstep(.36,.62,n1); alb=mix(vec3(.052,.041,.034),vec3(.205,.176,.150),f)*(.75+.5*big); alb=mix(alb,vec3(.20,.215,.17),smoothstep(.60,.74,big)*.45); N=normalize(N+T*(n1-n2)*3.4*thick); }
      else if(vK.y<1.5){ float f=smoothstep(.30,.6,n1); alb=mix(vec3(.105,.090,.078),vec3(.235,.212,.188),f)*(.72+.55*big); N=normalize(N+T*(n1-n2)*1.8*thick); }
      else if(vK.y<2.5){ float len=texture2D(uN,vec2(vUv.x*.7,v*1.6)).g, peel=texture2D(uN,vec2(vUv.x*.5,v*.4)).r; alb=mix(vec3(.55,.51,.46),vec3(.46,.36,.28),smoothstep(.5,.72,peel)*.6)*(.85+.3*fine); alb*=mix(.13,1.,smoothstep(.27,.36,len)); alb*=mix(.35,1.,smoothstep(.0,.05,vHy+big*.03)); twig=vec3(.135,.085,.072); thick=smoothstep(.0014,.0036,r); }
      else { float f=smoothstep(.34,.6,n1); alb=mix(vec3(.045,.034,.028),vec3(.165,.128,.105),f)*(.75+.5*big); N=normalize(N+T*(n1-n2)*3.*thick); }
      alb=mix(twig*(.8+.4*big),alb,thick);
      float sn=smoothstep(.62,.86,N.y+(texture2D(uN,vL.xz*.13+vL.y*.07).r-.5)*1.5)*uSnowy*smoothstep(.0016,.004,r)*.75; sn=max(sn,smoothstep(.90,.97,N.x*.35+texture2D(uN,vec2(vUv.x*1.5,v*.22)).r*.95)*.7*thick*uSnowy); sn=max(sn,smoothstep(.010,.003,vHy+step(r,.001)+(big-.5)*.02)*.8*step(.5,uSnowy)); alb=mix(alb,vec3(.80,.84,.90),sn);
    } else { float c=vK.y-10.; vec2 uv=vec2(mod(c+.01,4.)+.004+.992*vUv.x,floor((c+.01)*.25)+1.-vUv.y*.992)*.25; uv.x=(floor(mod(c+.5,4.))+.006+.988*vUv.x)*.25; vec4 t=texture2D(uDet,uv); vec2 g=fwidth(uv)*1024.; float lod=clamp(.5*log2(max(dot(g,g)*.5,1.)),0.,5.); al=t.a*(1.+lod*.14); bool thin=c<4.5||c>6.5; if(thin) al=min(1.,t.a*(c>2.5&&c<7.5?1.12:1.15+.22*lod)); alb=t.rgb;
      leafy=c>2.5?1.:.35; if(c>4.5&&c<7.5){ float s=texture2D(uN,vL.xz*.11+vL.y*vec2(.05,.07)).r, f=texture2D(uN,vL.xy*.5+vL.z*.3).g; alb*=(.52+.5*f)*(c>6.5?vec3(.84,.92,1.):vec3(.92,.95,1.)); float sn=smoothstep(.61,.80,s*.62+f*.42+texture2D(uN,vUv*.9+vL.xy*.1).b*.16-abs(vUv.x-.5)*.16)*uSnowy; alb=mix(alb,vec3(.74,.79,.86),sn*(c>6.5?.55:.82)); }
      #ifndef BAKE
      float fw=fwidth(al); if(!thin) al=clamp((al-.42)/max(fw,.12)+.5,0.,1.);
      #endif
    } }`,w4=`${b4} ${C4}
  #include <common>
  #include <fog_pars_fragment>
  void main(){ if(vF<1.&&hash2(floor(gl_FragCoord.xy))>vF) discard; vec3 alb,N; float al,lf; surface(alb,al,N,lf); al+=(hash2(gl_FragCoord.xy+3.)-.5)*.2*step(al,.98); if(al<.12) discard; vec3 V=normalize(cameraPosition-vW);
    gl_FragColor=vec4(shade(alb*vT,N,vK.z,vW,vHy,lf,V),al);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,T4=`precision highp float; layout(location=0) out vec4 oC; layout(location=1) out vec4 oN;
  uniform sampler2D uDet,uN; float hash2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  ${C4.replace(/varying/g,`in`)}
  void main(){ vec3 alb,N; float al,lf; surface(alb,al,N,lf); if(hash2(gl_FragCoord.xy)>=al) discard; vec3 n=normalize((viewMatrix*vec4(N,0.)).xyz); oC=vec4(alb,1.); oN=vec4(n.xy*.5+.5,vK.z,1.); }`,E4=`uniform sampler2D map; varying vec3 vUv; varying float vF;
  void main(){ float a=texture2D(map,vUv.xy).a; if(a<.03) discard; vec2 e=abs(gl_FragCoord.xy/1024.-1.); if(fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)>min(1.,a*1.3)*vF*(1.-smoothstep(.72,.99,max(e.x,e.y)))) discard; gl_FragColor=vec4(1.); }`;function e3(e){let t=e.attributes.position.array,n=[.02,.02,.02,.02],r=[0,1/3,2/3,1];for(let e=0;e<t.length;e+=3){let i=Math.min(1,(Math.hypot(t[e],t[e+2])+.008)/.25);for(let a=0;a<4;a++)Math.abs(t[e+1]-r[a])<1/3+.01&&(n[a]=Math.max(n[a],i))}return new sr(...n)}function t3(e,t,n,r){let i=(e,t,n,r=1)=>{let i=new lr(e,t,{count:r,depthBuffer:r>1,generateMipmaps:!0,minFilter:l,magFilter:s,anisotropy:2});return n&&(i.textures[0].colorSpace=ut),i},a=i(1024,2048,!0,2),o=i(n4,r4,!0),c=i(n4/2,r4/2,!1),u=e.getRenderTarget(),d=e.autoClear,f=e.getClearColor(new W),p=e.getClearAlpha(),m=e.shadowMap.autoUpdate;for(let e of[o,c])e.texture.generateMipmaps=!1;a.textures[1].colorSpace=``;let h=new Sp({glslVersion:_t,defines:{BAKE:1},uniforms:{...r,uPx:{value:.5/2048}},side:2,vertexShader:S4.replace(/attribute/g,`in`).replace(/varying/g,`out`),fragmentShader:T4}),g=new gh(-.25,.25,.995,-.005,-2,2),_=new Ci,v=new yh,y=new K(v,h);y.frustumCulled=!1,_.add(y),v.instanceCount=1,v.setAttribute(`a`,new ol(new Float32Array([0,0,0,1]),4));let b=new ol(new Float32Array([0,1,0,0]),4);v.setAttribute(`b`,b);let x=new Sp({uniforms:{t:{value:null},l:{value:2}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u; uniform sampler2D t; uniform float l; void main(){gl_FragColor=textureLod(t,u,l);}`}),S=new Ci,C=new K(new up(2,2),x);C.frustumCulled=!1,S.add(C),e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),e.autoClear=!0;for(let t of[o,c])t.scissorTest=!1,t.viewport.set(0,0,t.width,t.height),e.setRenderTarget(t),e.clear();[...t,...n].forEach((n,r)=>{let i=r-t.length;v.index=n.index;for(let e of[`position`,`normal`,`k`,`uv`])v.setAttribute(e,n.attributes[e]);i>=0?(g.left=-.5,g.right=.5):(g.left=-.25,g.right=.25),g.updateProjectionMatrix();for(let t=0;t<4;t++){b.array[2]=t*Math.PI/4,b.needsUpdate=!0,e.autoClear=!0,e.setRenderTarget(a),e.render(_,g),e.autoClear=!1;let n=i<0?r*256:(i*4+t)*256,s=i<0?t*512:2048,l=i<0?512:256;for(let[t,r,i]of[[o,1,2],[c,2,3]])t.viewport.set(n/r,s/r,256/r,l/r),t.scissor.copy(t.viewport),t.scissorTest=!0,x.uniforms.t.value=a.textures[r-1],x.uniforms.l.value=i,e.setRenderTarget(t),e.render(S,g)}});for(let t of[o,c])t.scissorTest=!1,t.viewport.set(0,0,t.width,t.height),t.texture.generateMipmaps=!0,e.setRenderTarget(t),C.visible=!1,e.render(S,g),C.visible=!0;return e.setRenderTarget(u),e.autoClear=d,e.setClearColor(f,p),e.shadowMap.autoUpdate=m,a.dispose(),x.dispose(),h.dispose(),[o.texture,c.texture]}var n3=`
  attribute vec4 a; attribute vec4 b; uniform vec2 uFade,uFar; uniform float uUG; uniform vec3 uEye,uTo; uniform vec4 uTrim[16]; varying vec3 vUv; varying vec4 vUv2; varying vec3 vW,vR,vD; varying float vT,vF,vHy,vM,vLeafy; ${x4}
  #include <fog_pars_vertex>
  void main(){ vec2 e=uEye.xz-a.xz; float dist=length(e); vec2 d=e/max(dist,.01), pos=position.xy;
    #ifdef SHADOW
    d=normalize(uTo.xz+1e-5);
    #endif
    // hug the silhouette: most of a tree picture is empty air
    if(uUG<.5&&dist<260.){ vec4 t=uTrim[int(b.x+.5)]; float l=position.y+.5; pos.x*=l<.2?t.x:l<.5?t.y:l<.8?t.z:t.w; } vec3 r=vec3(d.y,0.,-d.x);
    vF=smoothstep(uFade.x,uFade.y,dist)*(1.-smoothstep(uFar.x,uFar.y,dist)); if(vF<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
    float h=position.y+.5, wd=mix(.5,1.,uUG)*wide(b.w); vec3 w=a.xyz+vec3(0.,h*a.w,0.)+r*pos.x*a.w*wd; w.xz+=lean(b.w)*h*h*a.w;
    // a model turned by yaw and seen from direction d is atlas view q; views past half a turn are the same silhouettes mirrored
    float q=mod((atan(d.x,d.y)+b.z)/3.14159265*4.+16.,8.); float q0=floor(q+.5), f=q-q0, q1=q0+(f>0.?1.:-1.); vM=dist<60.?smoothstep(.30,.70,abs(f)):0.;
    q0=mod(q0+8.,8.); q1=mod(q1+8.,8.); float m0=q0<4.-.5?1.:-1., m1=q1<4.-.5?1.:-1.; float v0=mod(q0,4.), v1=mod(q1,4.);
    vec2 S=vec2(${n4}.,${r4}.);
    if(uUG<.5){ vUv=vec3((b.x*256.+128.+pos.x*m0*253.)/S.x,((v0+.012+h*.976)*512.)/S.y,m0); vUv2=vec4((b.x*256.+128.+pos.x*m1*253.)/S.x,((v1+.012+h*.976)*512.)/S.y,m1,0.); }
    else { vUv=vec3(((b.x*4.+v0)*256.+128.+pos.x*m0*253.)/S.x,(2048.+(.014+h*.972)*256.)/S.y,m0); vUv2=vec4(((b.x*4.+v1)*256.+128.+pos.x*m1*253.)/S.x,vUv.y,m1,0.); }
    vW=w; vR=r; vD=vec3(d.x,0.,d.y); vT=b.y; vHy=mix(h,h*.15,uUG); vLeafy=uUG>.5?.8:(b.x>9.5?.9:.15); vec4 mvPosition=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`,r3=`${b4} uniform sampler2D map,nmap; varying vec3 vUv; varying vec4 vUv2; varying vec3 vW,vR,vD; varying float vT,vF,vHy,vM,vLeafy;
  #include <common>
  #include <fog_pars_fragment>
  void main(){ if(vF<1.&&hash2(floor(gl_FragCoord.xy))<=1.-vF) discard;
    vec4 t=texture2D(map,vUv.xy); if(vM>.01){ vec4 t2=texture2D(map,vUv2.xy); t=mix(t,t2,vM); } if(t.a<.03) discard;
    vec4 n=texture2D(nmap,vUv.xy); vec3 q=n.a>.01?n.xyz/n.a:vec3(.5,.5,.8); vec2 nx=(q.xy*2.-1.)*vec2(vUv.z,1.); float nz=sqrt(max(0.,1.-dot(nx,nx)))*.86;
    vec2 g=fwidth(vUv.xy)*vec2(${n4}.,${r4}.); float lod=.5*log2(max(dot(g,g)*.5,.01)); float al=t.a; al=mix(clamp((al-.40)/max(fwidth(al),.25)+.5,0.,1.),min(1.,al*1.08),clamp(lod+.6,0.,1.)); al+=(hash2(gl_FragCoord.xy+7.)-.5)*.24*step(al,.97); if(al<.10) discard;
    vec3 N=vR*nx.x+vec3(0.,nx.y,0.)+vD*nz; gl_FragColor=vec4(shade(t.rgb/t.a*vT,N,q.z,vW,vHy,vLeafy,normalize(cameraPosition-vW)),al);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,i3=[17,22],a3=[9,13],o3=[85,115],s3=16,c3=64,l3=6e3,u3=e=>{let t=new nl(new Uint8Array(e),1,1);return t.needsUpdate=!0,t};function d3(e,t){let n=new Uint8Array(t.M*t.M),r=new Map,i=5.6,a=t.trees=new Map,o=new Map;for(let e=t.z0+8;e<t.z0+t.size-8;e+=i)for(let s=t.x0+8;s<t.x0+t.size-8;s+=i){let c=Math.round(s*3),l=Math.round(e*3),u=s+(J(c,l)-.5)*i*1.1,d=e+(J(l,c+9)-.5)*i*1.1,f=t.mi(u,d),p=t.sd[f];if(p>-3.5||t.pk[f]>25||t.cl[f]<50)continue;let m=t.height(u,d),h=p>-14,g=J(c+5,l+3),_=u+55*Math.sin(d*.019+1)+24*Math.sin(d*.047+u*.02),v=d+48*Math.sin(u*.023+2)+22*Math.sin(u*.052),y=Math.sin(_*.011)*Math.cos(v*.013)+Math.sin(_*.031+v*.023)*.5,b=d*.94-u*.34,x=Math.floor(b/165),S=u*.94+d*.34+J(x,17)*400,C=170+J(x+9,17)*160,w=S/C-Math.floor(S/C),T=b/165-x,E=Math.min(Math.min(w,1-w)*200,Math.min(T,1-T)*165)<4.5&&J(Math.floor(S/C)+7,x+7)>.5;if(m<170){if(p<-12&&y<.55&&!(E&&g<.7))continue}else if(g>(h?.92:.74))continue;let D=J(c+1,l+7)<(h?.13:.06)+Math.max(0,y-.7)*.7,O=J(c,l+2),k=Math.sin(u*.017+2)*Math.sin(d*.014+1),A,j;if(D)A=(O<.55?12:14)+(J(c,l+4)*2|0),j=8+J(c+2,l)**1.3*14;else{let e=h?.13:.07;A=O<e?11:O<e+.07?10:O<e+.07+(k>.25?.22:.06)?8+(J(c+4,l)*2|0):J(c+6,l)*8|0,j=(A===11?6:A>7&&A<10?11:14)+J(c+2,l)*(A===11?8:9)-!!h,J(c+14,l+2)<.24&&(j*=.55)}let ee=Math.hypot(...t.grad(u,d)),M=[u,m-.06-ee*.16,d,j,A,.78+J(c+8,l)*.42,J(c+11,l+5)*6.283,J(c+21,l+8),g],N=((u-t.x0)/160|0)+`,`+((d-t.z0)/160|0);r.has(N)||r.set(N,[]),r.get(N).push(M);let te=(u/s3|0)*4096+(d/s3|0),P=o.get(te);P||o.set(te,P=[]),P.push(M);let F=t.M,ne=(u-t.x0)/t.size*F|0,re=(d-t.z0)/t.size*F|0,ie=D?1:2;for(let e=-ie;e<=ie;e++)for(let t=-ie;t<=ie;t++)if(e*e+t*t<=ie*ie&&J(ne+e,re+t)<(D?1:.55)){let r=(re+t)*F+ne+e;n[r]!==void 0&&(n[r]=Math.max(n[r],j/30*255))}if(p>-30){let e=(u>>3)+`,`+(d>>3);a.has(e)||a.set(e,[]),a.get(e).push([u,d])}}let s=v4.map(e=>e()),c=y4.map(e=>e()),l=new H,u={value:new H(0,1e5,0)},d={value:new H},f={value:u3([0,0,0,0])},p={value:u3([128,128,255,255])},m={value:a4()},h={value:o4()},g={value:.001},_={...yp.clone(q.fog),...b2,map:f,nmap:p,uDet:m,uN:h,uPx:g,amb:{value:new W},uEye:u,uSnowy:{value:1},uTo:{value:l},uTrim:{value:s.map(e3)}},v=e=>({value:new V(...e)}),y={alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201},b=(e,t,n)=>new Sp({uniforms:{..._,uUG:{value:e},uFade:v(t),uFar:v(n)},fog:!0,side:2,...y,vertexShader:n3,fragmentShader:r3}),x=e=>new Sp({uniforms:{..._,uFade:v(e)},fog:!0,side:2,...y,vertexShader:S4,fragmentShader:w4}),S=b(0,[i3[0],i3[0]+2.5],[1e5,2e5]),C=x([i3[1]-2.5,i3[1]]),w=b(1,a3,o3),T=x(a3),E=new Sp({defines:{SHADOW:1},uniforms:{..._,uEye:d,uUG:{value:0},uFade:v([-2,-1]),uFar:v([40,50])},side:2,vertexShader:n3,fragmentShader:E4}),D=new up(1,1,1,3),O=D.index,k=new io([0,6,1,6,7,1],1),A=e=>{let t=new ol(new Float32Array(e*4),4);return t.setUsage(gt),t},j=(e,t,n,r)=>{e[n*4]=r[0],e[n*4+1]=r[1],e[n*4+2]=r[2],e[n*4+3]=r[3],t[n*4]=r[4],t[n*4+1]=r[5],t[n*4+2]=r[6],t[n*4+3]=r[7]},ee=(e,t,n)=>{let r=new yh;r.index=e.index;for(let t in e.attributes)r.setAttribute(t,e.attributes[t]);return r.setAttribute(`a`,t),r.setAttribute(`b`,n),r},M=[],N=[],te=0;for(let[n,i]of r){i.sort((e,t)=>e[8]-t[8]);let r=new Float32Array(i.length*4),a=new Float32Array(i.length*4),o=1e9,s=-1e9;i.forEach((e,t)=>{j(r,a,t,e),o=Math.min(o,e[1]),s=Math.max(s,e[1]+e[3])});let c=ee(D,new ol(r,4),new ol(a,4)),[l,u]=n.split(`,`).map(Number),d=new K(c,S);d.position.set(t.x0+(l+.5)*160,(o+s)/2,t.z0+(u+.5)*160),c.boundingSphere=new lo(new H,Math.hypot(120,(s-o)/2)),d.userData={n:i.length,c:d.position.clone(),r:c.boundingSphere.radius,a:i,far:[c.attributes.a,c.attributes.b],sorted:[],dir:-1},d.matrixAutoUpdate=!1,d.updateMatrix(),e.add(d),M.push(d),N.push(d),te+=i.length}let P=(t,n,r,i)=>{let a=ee(t,A(r),A(r));a.instanceCount=0;let o=new K(a,n);return o.frustumCulled=!1,o.visible=!1,o.userData.n=0,i&&(o.castShadow=!0,o.customDepthMaterial=E,o.onBeforeShadow=()=>{a.instanceCount=o.userData.n},o.onAfterShadow=()=>{a.instanceCount=0}),e.add(o),N.push(o),o},F=s.map(e=>P(e,C,c3)),ne=P(D,C,400,1),re=c.map(e=>P(e,T,160)),ie=P(D,w,l3),ae=(e,t)=>{let n=e.geometry,r=Math.min(t.length,n.attributes.a.count),i=n.attributes.a,a=n.attributes.b;for(let e=0;e<r;e++)j(i.array,a.array,e,t[e]);e.userData.n=r,e.visible=r>0,e.castShadow||(n.instanceCount=r);for(let e of[i,a])e.clearUpdateRanges(),e.addUpdateRange(0,r*4),e.needsUpdate=r>0},I=new Map,oe=(e,n)=>{let r=e*4096+n,i=I.get(r);if(i)return i;i=[];let a=1.9;for(let r=0;r<8;r++)for(let o=0;o<8;o++){let s=e*8+o,c=n*8+r,l=(s+J(s,c+50))*a,u=(c+J(c,s+77))*a,d=t.mi(l,u),f=t.sd[d],p=J(s+13,c+31);if(f>-2.2||t.pk[d]>25||t.cl[d]<50||l<t.x0+9||u<t.z0+9||l>t.x0+t.size-9||u>t.z0+t.size-9)continue;let m=Math.exp((f+2)*.11),h=.5+.9*Math.sin(l*.19+1)*Math.sin(u*.23+2);if(p>(.1+.5*m)*(.45+h))continue;let g=J(s+3,c+9),_=J(s+6,c+2),v=g<.3?0:g<.55?1:g<.985?2:3;i.push([l,t.height(l,u)-.03,u,[1.4+_*2.8,.7+_*1.2,.4+_*.6,1.2+_*.8][v],v,.75+J(s,c)*.45,_*40%6.283,g*9%1])}return I.set(r,i),i},L=(e,t)=>{let n=t<2?0:2,r=t%2?-1:1,i=new Float32Array(e.length*4),a=new Float32Array(e.length*4);return[...e].sort((e,t)=>(e[n]-t[n])*r).forEach((e,t)=>j(i,a,t,e)),[new ol(i,4),new ol(a,4)]},se=!1,ce=1e9,le=1e9,ue=null,de=[],fe=new vl,pe=new U,me=new lo(new H,1),he=new H,ge=e=>{se=!0,[f.value,p.value]=t3(e,s,c,{uDet:m,uN:h,uSnowy:_.uSnowy,uTime:b2.uTime})},_e=(e,t,n,r)=>{let i=s3,a=(e-n)/i|0,s=(e+n)/i|0,c=(t-n)/i|0,l=(t+n)/i|0;for(let i=a-1;i<=s;i++)for(let a=c-1;a<=l;a++)for(let s of o.get(i*4096+a)||[]){let i=Math.hypot(s[0]-e,s[2]-t);i<n&&r(s,i)}},ve=F.map(()=>[]),ye=[],be=re.map(()=>[]);return{canopy:n,mat:S,count:te,meshes:N,bake:ge,update(n,r){!se&&t.rnd&&ge(t.rnd);let i=n.position;u.value.copy(i),g.value=Math.tan(n.fov*Math.PI/360)/Math.max(400,t.rnd?t.rnd.domElement.height:810)*.75;for(let e of M){let t=e.userData,n=i.distanceTo(t.c)-t.r,a=e.geometry,o=t.c.x-i.x,s=t.c.z-i.z,c=n>420?-1:Math.abs(o)>Math.abs(s)?o>0?0:1:s>0?2:3;if(a.index=n<260?O:k,a.instanceCount=Math.ceil(t.n*(n<450*r?1:n<1e3*r?.85:.7)),c!==t.dir){t.dir=c;let[e,n]=c<0?t.far:t.sorted[c]??=L(t.a,c);a.setAttribute(`a`,e),a.setAttribute(`b`,n)}}n.updateMatrixWorld(),fe.setFromProjectionMatrix(pe.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let a=(e,t)=>(me.center.set(e[0],e[1]+e[3]*.5,e[2]),me.radius=e[3]*t,fe.intersectsSphere(me));for(let e of[...ve,ye,...be])e.length=0;let o=i.y-t.height(i.x,i.z)<60;if(o&&_e(i.x,i.z,i3[1],(e,t)=>{a(e,.56)&&(e.d=t,ve[e[4]].push(e))}),(ue??=e.children.find(e=>e.isDirectionalLight&&e.castShadow))&&o){let e=d.value.copy(ue.target.position);l.copy(ue.position).sub(e).normalize(),_e(e.x,e.z,50,t=>{let n=1e9;for(let r=0;r<=1;r+=.125)he.set(t[0]-e.x,t[1]+t[3]*r-e.y,t[2]-e.z),n=Math.min(n,he.lengthSq()-he.dot(l)**2);n<(20+t[3]*.2)**2&&ye.push(t)})}if(ve.forEach((e,t)=>{e.sort((e,t)=>e.d-t.d),ae(F[t],e)}),ae(ne,ye),Math.hypot(i.x-ce,i.z-le)>5){ce=i.x,le=i.z;let e=15.2,t=[],n=o3[1]+5;if(de=[],o){for(let r=Math.floor((ce-n)/e);r<=(ce+n)/e;r++)for(let i=Math.floor((le-n)/e);i<=(le+n)/e;i++)if(!(Math.hypot((r+.5)*e-ce,(i+.5)*e-le)>n+e))for(let e of oe(r,i)){let r=Math.hypot(e[0]-ce,e[2]-le);r<n&&t.push(e),r<a3[1]+5&&de.push(e)}}I.size>4e3&&I.clear(),ae(ie,t)}for(let e of de)a(e,.9)&&be[e[4]].push(e);be.forEach((e,t)=>ae(re[t],e))}}}function f3(e,t,n,r=.55){let i=t>>3,a=n>>3;for(let o=-1;o<2;o++)for(let s=-1;s<2;s++)for(let c of e.trees.get(i+o+`,`+(a+s))||[])if((c[0]-t)**2+(c[1]-n)**2<r*r)return c;return null}var p3=e=>new W(e),m3=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,i]=e[n],[a,o]=e[n+1],s=Math.min(1,Math.max(0,(t-r)/(a-r)));return i.map((e,t)=>e?.isColor?e.clone().lerp(o[t],s):e+(o[t]-e)*s)},h3=[[-14,[p3(`#070c1c`),p3(`#111a30`),p3(`#161d34`),p3(`#8fa6d8`),.1,p3(`#4a5f94`),.3,13e-5]],[-7,[p3(`#142248`),p3(`#46466e`),p3(`#8a5f72`),p3(`#8b9ad0`),.14,p3(`#6474a8`),.52,13e-5]],[-2,[p3(`#24477f`),p3(`#c79a9e`),p3(`#f0a070`),p3(`#ff9a66`),.35,p3(`#a3acd0`),1.05,13e-5]],[3,[p3(`#3a66a4`),p3(`#dcbcb0`),p3(`#f8c48c`),p3(`#ffb070`),3.6,p3(`#a2b4da`),1.12,12e-5]],[11,[p3(`#2760aa`),p3(`#bfd2e4`),p3(`#e6e4de`),p3(`#ffe6c8`),6.4,p3(`#8fb6f0`),.94,105e-6]],[26,[p3(`#1f56a6`),p3(`#bad1e8`),p3(`#cfdfec`),p3(`#fff3e2`),6.5,p3(`#92b9f1`),.96,1e-4]]];function g3(e){let n=new lr(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:l,wrapS:t,wrapT:t,anisotropy:8}),r=new Ci,i=new K(new up(2,2),new Sp({depthTest:!1,vertexShader:`varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u;
    vec2 g(vec2 p){ uvec2 v=uvec2(ivec2(p))*1664525u+1013904223u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; float a=float(v.x)*1.4629181e-9; return vec2(cos(a),sin(a)); }
    float n(vec2 p,vec2 w){ vec2 i=floor(p),f=p-i,k=f*f*f*(f*(f*6.-15.)+10.); 
      #define G(o) dot(g(floor(mod(i+o+.5,w))),f-o)
      return mix(mix(G(vec2(0)),G(vec2(1,0)),k.x),mix(G(vec2(0,1)),G(vec2(1,1)),k.x),k.y); }
    float fb(vec2 p,vec2 w,int o){ float s=0.,a=.5; for(int i=0;i<o;i++){ s+=a*n(p*w,w); w*=2.; a*=.52; p+=.137; } return s; }
    void main(){ vec2 w1=vec2(fb(u,vec2(3),4),fb(u+.31,vec2(3),4)), w2=vec2(fb(u+.6,vec2(8),4),fb(u+.17,vec2(8),4));
      vec2 c=u+w1*.16+w2*.018; float fib=fb(c,vec2(4,26),6)*1.5+fb(c+.4,vec2(7,70),4)*.7, body=fb(u+w1*.10,vec2(4,7),5); float ci=smoothstep(-.10,.55,body+fib*.55);
      float cu=fb(u+w2*.05,vec2(7),7)+abs(fb(u+w2*.03+.5,vec2(14),6))*-.35; float map=fb(u+.77,vec2(2),4);
      gl_FragColor=vec4(ci,clamp(cu*1.3+.5,0.,1.),clamp(map*1.2+.5,0.,1.),1.); }`}));return i.frustumCulled=!1,r.add(i),e.setRenderTarget(n),e.render(r,new dh),e.setRenderTarget(null),n.texture}var _3=class{constructor(e,t){this.scene=e,this.r=t,e.fog=new Si(0xc3d8ef,1e-4),this.sun=new vh(0xffffff,3),this.sun.castShadow=!0;let n=this.sun.shadow;n.mapSize.set(2048,2048),n.camera.left=-17,n.camera.right=17,n.camera.top=17,n.camera.bottom=-17,n.camera.near=1,n.camera.far=170,n.bias=-15e-5,n.normalBias=.014,n.radius=1.6,e.add(this.sun,this.sun.target),this.hemi=new rh(0xffffff,0xffffff,1),e.add(this.hemi),this.u={zen:{value:p3(`#225fb8`)},hor:{value:p3(`#c3d8ef`)},horS:{value:p3(`#c3d8ef`)},sunc:{value:p3(`#fff`)},sun:b2.uSun,t:b2.uTime,night:{value:0},cover:{value:.5},cl:{value:g3(t)},sp:{value:1}},this.dome=new K(new dp(3e4,48,32),new Sp({uniforms:this.u,side:1,depthWrite:!1,vertexShader:`varying vec3 d; void main(){d=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww;}`,fragmentShader:`varying vec3 d; uniform vec3 zen,hor,horS,sunc,sun; uniform float t,night,cover,sp; uniform sampler2D cl;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.), m=max(dot(v,sun),0.), day=1.-night; vec2 az=normalize(v.xz+1e-5), sz=normalize(sun.xz+1e-5); float side=.5+.5*dot(az,sz); vec3 hz=mix(hor,horS,side*side*side);
        // the pale band is thin and the blue deepens quickly: what cold dry air looks like
        float k=1.-exp(-y*3.9), k2=1.-exp(-y*1.9); vec3 c=mix(hz,mix(hz,zen,.62)*vec3(.96,1.,1.04),k); c=mix(c,zen,k2*.92);
        float low=1.-smoothstep(.0,.30,sun.y); float belt=exp(-pow((y-.10)*13.,2.))*(1.-side)*(1.-smoothstep(.02,.10,abs(sun.y+.01))); c=mix(c,c*vec3(1.22,.98,1.02),belt*.35);
        if(night>.01&&v.y>0.){ vec2 g=v.xz/(v.y+.35)*170.; vec2 i=floor(g); float r=h(i); if(r>.982){ vec2 o=fract(g)-.5-(vec2(h(i+3.),h(i+5.))-.5)*.5; float b=fract(r*77.); c+=mix(vec3(1.,.9,.78),vec3(.78,.88,1.),fract(r*331.))*smoothstep(.20,0.,length(o))*night*(.10+b*b*b*1.5)*(.85+.15*sin(t*2.5+r*400.))*smoothstep(.03,.4,v.y); } c+=vec3(.060,.052,.045)*night*exp(-y*9.)*.45; }
        if(v.y>.004){ vec2 p=v.xz/(v.y+.10); vec2 a=mat2(.86,.5,-.5,.86)*p*.095+vec2(t*.00022,0.), b=p*.13+vec2(t*.0004,t*.0001); float map=texture2D(cl,p*.017+.13).b, fade=smoothstep(.004,.13,v.y);
          float ci=texture2D(cl,a).r*smoothstep(.30,.62,map+cover-.5); ci=pow(ci,1.5); float lum=dot(sunc,vec3(.3,.6,.1)); vec3 lit=mix(sunc,vec3(lum),.35)*(.80+.55*pow(m,6.))*sp; c=mix(c,mix(lit,hz,.25+.5*(1.-fade)),ci*.74*fade*mix(1.,.25,night));
          vec4 q=texture2D(cl,b+.4); float th=.765-(map-.5)*.35+(.5-cover)*.3-(1.-smoothstep(.03,.22,v.y))*.07, dn=smoothstep(th,th+.20,q.g); if(dn>.002){ float e=textureLod(cl,b+.4+sz*.012,2.).g; float sh=clamp(.72+(q.g-e)*3.4-(q.g-th)*.9,.30,1.15); vec3 cc=mix(mix(hz,zen,.30)*.80,lit*1.05,sh); c=mix(c,mix(cc,hz,.55*(1.-fade)),dn*.80*fade*mix(1.,.3,night)); } }
        c+=sunc*day*sp*(pow(m,6.)*.07*(1.+low*1.2)+pow(m,42.)*.16+pow(m,420.)*.55+pow(m,5000.)*3.)+sunc*smoothstep(.99994,.99998,m)*30.*day;
        c+=(h(gl_FragCoord.xy)-.5)*.004; gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=1,e.add(this.dome),this.gu={sun:b2.uSun,k:{value:0},c:{value:p3(`#fff`)},asp:{value:1.7}},this.glare=new K(new up(2,2),new Sp({uniforms:this.gu,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`uniform vec3 sun; uniform float asp; varying vec2 q; void main(){ q=position.xy; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*sun,0.); gl_Position=p.w>0.?vec4(p.xy/p.w+position.xy*vec2(1.25/asp,1.25),0.,1.):vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec2 q; uniform vec3 c; uniform float k; void main(){ float r=length(q); if(r>1.)discard; float a=atan(q.y,q.x), e=1.-r; float ray=pow(.5+.5*cos(a*7.+.6),14.)*.6+pow(.5+.5*cos(a*11.+2.),22.)*.4; float g=.16*e*e+.10*exp(-r*7.)+.55*exp(-r*26.)+ray*exp(-r*9.)*.16*e; gl_FragColor=vec4(c*g*k,1.); }`})),this.glare.frustumCulled=!1,this.glare.renderOrder=50,this.glare.visible=!1,e.add(this.glare);let r=new H,i=e.onBeforeRender;e.onBeforeRender=(t,n,a,...o)=>{i.call(e,t,n,a,...o),a.getWorldDirection(r),(n.userData.eye??=new H).copy(a.position),this.gu.asp.value=a.aspect||1.7;let s=Math.hypot(r.x,r.z)||1,c=b2.uSun.value,l=Math.hypot(c.x,c.z)||1,u=(.5+.5*(r.x*c.x+r.z*c.z)/s/l)**3;e.fog.color.copy(this.u.hor.value).lerp(this.u.horS.value,u)},this.set(10)}set(e){this.hour=e;let t=y2(e),n=t.el/Math.PI*180,[r,i,a,o,s,c,l,u]=m3(h3,n);this.el=n,b2.uSun.value.copy(t.dir),this.u.zen.value.copy(r),this.u.hor.value.copy(i),this.u.horS.value.copy(a),this.u.sunc.value.copy(o),this.u.night.value=Math.min(1,Math.max(0,(-n-3)/8)),this.u.sp.value=Math.min(1,.38+s/9),this.sun.color.copy(o),this.sun.intensity=this.sp=s,b2.uSunCol.value.copy(o).multiplyScalar(s*.55),this.hemi.color.copy(c),this.hemi.groundColor.copy(c).lerp(o,.3).multiplyScalar(.8),this.hemi.intensity=l*1.35,this.fp=l,b2.uSkyCol.value.copy(c).multiplyScalar(l),this.scene.fog.color.copy(i),this.scene.fog.density=u,this.lamp=Math.min(1,Math.max(0,(2-n)/5)),b2.uLampOn.value=this.lamp*(this.power??1),b2.uBakeAmt.value=Math.min(1,Math.max(0,(n+1.5)/2.5)),this.amb=c.clone().multiplyScalar(l*.62)}follow(e,t,n){let r=this._d??=new H;if(r.copy(b2.uSun.value),b2.uLocal.value=this.el<0&&t?1:0,this.el<0&&t){r.copy(t);let e=this.lamp*(this.power??1)*n;this.sun.color.set(`#fff0db`),this.sun.intensity=(.08+2.1*e)*Math.min(1,-this.el/1.2)}else this.sun.color.copy(this.u.sunc.value),this.sun.intensity=this.sp*Math.min(1,Math.max(0,this.el)/1.2),r.y<.12&&(r.y=.12,r.normalize());this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(r,80),this.sun.target.updateMatrixWorld();let i=w2.cur;if(i){i.eye=i.eye||new H,i.eye.copy(e);let t=this._e??=new H;t.copy(this.scene.userData.eye||e);let n=this.el>-.6?i.sunSeen(t):0;this.vis=(this.vis??n)+(n-(this.vis??n))*.15,this.glare.visible=this.vis>.02,this.gu.k.value=this.vis,this.gu.c.value.copy(this.u.sunc.value).multiplyScalar(Math.min(1,.35+this.el/14))}}};function v3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=y3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=y3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function y3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ro(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var b3=await fetch(new URL(`./data/people.bin`,document.baseURI)).then(e=>e.arrayBuffer()),x3=new DataView(b3).getUint32(0,!0),S3=JSON.parse(new TextDecoder().decode(new Uint8Array(b3,4,x3))),C3=4+x3,w3=e=>new W(e),T3={F:1.04,M:1},E3={0:[`jacket`,.74,0],1:[`accent`,.74,0],2:[`pants`,.8,0],3:[`skin`,.52,0],4:[`helmet`,.3,0],5:[`glove`,.62,0],6:[`boot`,.34,0],7:[`#15171a`,.7,0],8:[`lens`,.06,.75],9:[`#1a1c20`,.5,0],10:[`hair`,.5,0],11:[`#cfc8c0`,.16,0],12:[`iris`,.08,0],13:[`#020202`,.04,0],14:[`#a9afb5`,.3,.85],15:[`gaiter`,.9,0],17:[`#cfc6b4`,.6,0],18:[`#120c0a`,.8,0],19:[`strap`,.8,0],20:[`panel`,.7,0]};function e6(e,t,n){let r=e.n,i=new Int16Array(b3,C3+e.pos,r*3),a=new Float32Array(r*3),o=new Float32Array(r*3);for(let e=0;e<r*3;e++)a[e]=i[e]*1.5/32767*t;for(let e=0;e<r*3;e+=3)o[e]=a[e],o[e+1]=a[e+1]-n.y0,o[e+2]=a[e+2],n.p&&(a[e]-=n.p.x,a[e+1]-=n.p.y,a[e+2]-=n.p.z);let s=new Uint8Array(b3,C3+e.reg,r),c=new Uint8Array(b3,C3+e.ao,r),l=new Uint8Array(r*4);for(let e=0;e<r;e++){let t=E3[s[e]];l[e*4]=s[e],l[e*4+1]=c[e],l[e*4+2]=t[1]*255,l[e*4+3]=t[2]*255}let u={n:r,reg:s,parts:e.parts,idx:e.wide?new Uint32Array(b3,C3+e.idx,e.i):new Uint16Array(b3,C3+e.idx,e.i),a:{position:new ro(a,3),normal:new ro(new Int8Array(b3,C3+e.nrm,r*3),3,!0),rest:new ro(o,3),aux:new ro(l,4,!0)}};for(let e=0;e<u.idx.length;e+=3){let t=u.idx[e],n=t*3;s[t]===15&&o[n+1]<.1&&Math.hypot(o[n],o[n+2])>.105&&(u.idx[e+1]=u.idx[e+2]=t)}return e.si!==void 0&&(u.a.skinIndex=new ro(new Uint8Array(b3,C3+e.si,r*4),4),u.a.skinWeight=new ro(new Uint8Array(b3,C3+e.sw,r*4),4,!0)),e.morph&&(u.morph=e.morph.map(e=>{let n=new Int16Array(b3,C3+e,r*3),i=new Float32Array(r*3);for(let e=0;e<r*3;e++)i[e]=n[e]*.05/32767*t;return new G(i,3)})),e.uv!==void 0&&(u.a.uv=new ro(new Float32Array(b3,C3+e.uv,r*2),2)),u}var t6={};function n6(e){if(t6[e])return t6[e];let t=S3.figs[e],n=T3[e],r={};for(let e in t.j)r[e]=new H(...t.j[e]).multiplyScalar(n);let i={y0:r.sho.y},a=t6[e]={kind:e,K:n,j:r,zw:t.zw*n,tex:t.tex.map(e=>e*n)};for(let e of[`hi`,`lo`,`xs`])a[`body_`+e]=e6(t[`body_`+e]||t.body_lo,n,i),a[`head_`+e]=e6(t[`head_`+e]||t.head_lo,n,{...i,p:r.hd});return a.front=e6(t.front,n,i),a.back=e6(t.back,n,i),a}var r6=()=>t6.glove??=e6(S3.glove,1,{y0:0});function i6(e,t,n=()=>!0){let r=new bo;for(let t in e.a)r.setAttribute(t,e.a[t]);e.morph&&(r.morphAttributes.position=e.morph,r.morphTargetsRelative=!0);let i=new Uint16Array(e.n*3),a={};for(let n=0;n<e.n;n++){let r=e.reg[n],o=a[r]??=(()=>{let e=E3[r][0],n=w3(e[0]===`#`?e:t[e]||`#888`);return[n.r*65535,n.g*65535,n.b*65535]})();i[n*3]=o[0],i[n*3+1]=o[1],i[n*3+2]=o[2]}r.setAttribute(`color`,new ro(i,3,!0));let o=Object.entries(e.parts).filter(([e])=>n(e)).map(([,e])=>e),s=new e.idx.constructor(o.reduce((e,t)=>e+t[1],0)),c=0;for(let[t,n]of o)s.set(e.idx.subarray(t,t+n),c),c+=n;return r.setIndex(new ro(s,1)),r}function a6(e,t,n=.5,r=0,i=63){e=e.index?e:(()=>{let t=[];for(let n=0;n<e.attributes.position.count;n++)t.push(n);return e.setIndex(t),e})();let a=e.attributes.position.count,o=new Uint16Array(a*3),s=new Uint8Array(a*4),c=w3(t);for(let e=0;e<a;e++)o.set([c.r*65535,c.g*65535,c.b*65535],e*3),s.set([i,255,n*255,r*255],e*4);for(let t in e.attributes)/^(position|normal)$/.test(t)||e.deleteAttribute(t);return e.setAttribute(`color`,new ro(o,3,!0)),e.setAttribute(`aux`,new ro(s,4,!0)),e.setAttribute(`rest`,new ro(new Float32Array(e.attributes.position.array),3)),e}var o6=e=>t6[`t`+e]??=(()=>{let t=new th().load(new URL(`./data/face${e}.jpg`,document.baseURI).href);return t.colorSpace=ut,t.anisotropy=4,t})(),s6=()=>({uSkyCol:b2.uSkyCol,uSunCol:b2.uSunCol,uBake:b2.uBake,uBakeAmt:b2.uBakeAmt,uRect:b2.uRect,uLocal:b2.uLocal||{value:0}}),c6={pars:`uniform vec3 uSkyCol,uSunCol; uniform sampler2D uBake; uniform float uBakeAmt,uLocal; uniform vec4 uRect;`,frag:(e,t=`vAux`)=>`{ float ao=${t}.y; vec2 gu=(vWP.xz-uRect.xy)*uRect.zw; float gb=1.; if(uBakeAmt>.001&&gu.x>0.&&gu.x<1.&&gu.y>0.&&gu.y<1.){ vec4 bk=texture2D(uBake,gu); gb=mix(1.,bk.r*mix(.45,1.,bk.g),uBakeAmt*(1.-uLocal)); } reflectedLight.directDiffuse*=mix(.55,1.,ao)*gb; reflectedLight.directSpecular*=ao*gb; reflectedLight.indirectDiffuse*=ao;
        vec3 vd=normalize(vViewPosition), wn=inverseTransformDirection(normal,viewMatrix), rf=reflect(-inverseTransformDirection(vd,viewMatrix),wn); float up=smoothstep(-.12,.16,rf.y), day=1.-uLocal; vec3 snow=uSkyCol*.62+uSunCol*.13*gb*day, skyc=mix(uSkyCol*.95+uSunCol*.05*day,uSkyCol*.42,smoothstep(.05,.7,rf.y)); float trees=smoothstep(.20,.08,rf.y)*smoothstep(-.03,.03,rf.y)*(1.-roughnessFactor); vec3 env=mix(snow,skyc,up)*(1.-.62*trees);
        float fr=pow(1.-clamp(dot(vd,normal),0.,1.),5.); vec3 F0=mix(vec3(.04),diffuseColor.rgb,metalnessFactor); float sm=1.-roughnessFactor; reflectedLight.indirectSpecular+=env*(F0+(max(vec3(sm),F0)-F0)*fr)*mix(.35,1.,sm)*ao*.72;
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*gb*day*ao*(.05-.05*wn.y); // sunlight thrown back up by the snow
        if(${e}==3) reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.55,.42)*uSunCol*.03*gb*day; }`};function l6(e={}){let t=new wp({vertexColors:!0,roughness:1,metalness:1});t.uFP={value:0};let n={};return e.face&&(n.FACE=1),e.glove&&(n.GLOVE=1),e.fp&&(n.FPCUT=1),t.defines={...t.defines,...n},t.customProgramCacheKey=()=>`fig`+Object.keys(n),t.onBeforeCompile=n=>{Object.assign(n.uniforms,s6(),{uFP:t.uFP,uLamps:b2.uLamps,uLampOn:b2.uLampOn}),e.face&&(n.uniforms.uFace={value:o6(e.face.kind)},n.uniforms.uFR={value:new sr(e.face.tex[0],e.face.tex[1]-e.face.j.sho.y,e.face.tex[2],e.face.tex[3])}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 rest; attribute vec4 aux; varying vec3 vRest; varying vec4 vAux; varying vec3 vWP;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vRest=rest; vAux=aux; vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vRest; varying vec4 vAux; varying vec3 vWP; uniform float uFP,uLampOn; uniform sampler2D uLamps; ${c6.pars}
      #ifdef FACE
      uniform sampler2D uFace; uniform vec4 uFR;
      #endif
      float fH; float hh(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float sgm(vec2 p,vec2 a,vec2 b){ vec2 d=b-a; return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      int rg=int(vAux.x*255.+.5); vec3 R=vRest; float ax=abs(R.x), dist=length(vViewPosition), fine=1.-smoothstep(1.5,6.,dist); fH=0.;
      #ifdef FPCUT
      if(uFP>1.5) discard; if(uFP>.5){ bool sleeve=rg<2&&ax>.275; bool leg=(rg==2&&R.y<-.60)||rg==6||rg==14||(rg==7&&R.y<-.8); if(!sleeve&&!leg) discard; }
      #endif
      #ifdef FACE
      if(rg==3){ vec2 fu=(R.xy-uFR.xy)/uFR.zw; if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.&&R.z<.02) diffuseColor.rgb*=pow(texture2D(uFace,fu).rgb*1.78,vec3(1.)); }
      #endif
      #ifndef GLOVE
      if(rg<3){ // cloth: soft creases, then seams
        fH+=(1.-abs(n3(R*vec3(34.,22.,34.))*2.-1.))*.0013+n3(R*vec3(75.,60.,75.))*.0005*fine; float ln=1.;
        if(rg<2){ float body=1.-smoothstep(.155,.175,ax+R.y*.10); bool front=R.z<-.02;
          if(front&&body>.5){ float z=abs(ax); float zip=1.-smoothstep(.0042,.0056,z); float flap=smoothstep(.0215,.0195,z); fH+=flap*.0022-zip*.0018; ln*=1.-.93*zip; ln*=1.-.35*smoothstep(.0012,.0,abs(z-.0165))*fine*step(.35,fract(R.y*160.)); 
            float pk=sgm(vec2(ax,R.y),vec2(.078,-.30),vec2(.118,-.415)); float pz=1.-smoothstep(.0035,.005,pk); fH+=smoothstep(.013,.010,pk)*.0018-pz*.002; ln*=1.-.90*pz;}
          float arm=abs(ax-.158-.06*smoothstep(-.02,-.17,R.y)-.0*R.y); if(R.y<.10&&R.y>-.19){ float se=smoothstep(.0035,.0,arm); fH-=se*.0022; ln*=1.-.35*se; }
          if(R.z>.0){ float yk=abs(R.y+.055); float se=smoothstep(.0032,.0,yk)*step(ax,.16); fH-=se*.002; ln*=1.-.3*se; }
        } else { float si=abs(R.z-.012-.0*R.y); float se=smoothstep(.0032,.0,si)*step(.10,ax); fH-=se*.0018; ln*=1.-.3*se; float kn=abs(abs(R.y+.86)-.10); float s2=smoothstep(.003,.0,kn)*step(R.z,-.0); fH-=s2*.0018; ln*=1.-.28*s2; }
         diffuseColor.rgb*=ln; }
      if(rg==10){ float st=n3(vec3(R.x*420.,R.y*38.,R.z*420.)); diffuseColor.rgb*=.55+.9*st; fH+=st*.0009; }
      if(rg==5){ fH+=n3(R*420.)*.0004*fine; float pl=n3(R*60.); diffuseColor.rgb*=.86+.28*pl; }
      if(rg==15){ fH+=sin(R.y*1500.)*.0002*fine; }
      if(rg==6||rg==4) diffuseColor.rgb*=.94+.10*n3(R*70.);
      if(rg==12){ float a=atan(R.y,R.x); diffuseColor.rgb*=.7+.6*hh(vec3(floor(a*60.),1.,1.)); }
      #else
      if(rg==5){ // leather palm and fingers, softshell back, double-stitched seams
        float grain=n3(R*760.)*.6+n3(R*1700.)*.4; float back=smoothstep(.010,.016,R.x)*smoothstep(-.036,-.028,R.z); float crease=1.-abs(n3(R*vec3(70.,55.,95.))*2.-1.); fH+=mix(grain*.00035+crease*.0011,sin(R.z*2600.)*sin(R.y*2600.)*.00014+crease*.0009,back);
        float e=abs(back-.5); float seam=smoothstep(.42,.0,e); fH-=seam*.0010; vec3 leather=diffuseColor.rgb*2.1*(.80+.38*grain)*mix(1.,.72,crease*.5); vec3 shellc=mix(vec3(.022,.025,.030),vec3(.045),grain); diffuseColor.rgb=mix(leather,shellc,back);
        float d1=abs(R.z+.0415); float stitch=smoothstep(.0011,.0005,abs(d1-.0))*step(.38,fract(R.y*210.))*step(.004,R.x)*step(R.z,.0); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.42,.24),stitch*.8); fH+=stitch*.0006;
        float d2=abs(R.x-.0065-.004*sin(R.z*40.)); float st2=smoothstep(.0011,.0005,d2)*step(.38,fract(R.z*210.))*step(R.z,.045)*step(-.03,R.z); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.42,.24),st2*.8); fH+=st2*.0006;
        float el=smoothstep(.0,.0,0.); }
      if(rg==7){ fH+=sin(R.y*1900.)*.00018; }
      #endif
      `).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vAux.z;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vAux.w;`).replace(`#include <normal_fragment_maps>`,`{ float dhx=dFdx(fH),dhy=dFdy(fH); vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 g=sign(dt)*(dhx*r1+dhy*r2); float fade=1.-smoothstep(5.,14.,length(vViewPosition)); normal=normalize(abs(dt)*normal-g*fade); }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      ${c6.frag(`rg`)} { vec2 lu=(vWP.xz-uRect.xy)*uRect.zw; if(uLampOn>.01) reflectedLight.indirectDiffuse+=diffuseColor.rgb*texture2D(uLamps,lu).rgb*uLampOn*.32*vAux.y; }`)},t}var X=(e=0,t=0,n=0)=>new H(e,t,n);X(0,1,0);var u6=(e,t,n)=>e+(t-e)*n,d6=(e,t,n)=>Math.min(n,Math.max(t,e)),f6=(e,t,n)=>(n=d6((n-e)/(t-e),0,1))*n*(3-2*n),p6=X(1,0,0);X(0,0,1);var m6=(e,t,n,r=!0)=>{let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new hu(i);return r&&(a.colorSpace=ut),a.anisotropy=8,a};function h6(e){let t=[],n=[],r=[],i=e=>{let t=e>.5?.0365+.0225*((e-.5)/.4)**2:.0365+.0165*((.5-e)/.46)**2,n=e>.9?Math.sqrt(Math.max(0,1-((e-.9)/.1)**2.6)):e<.025?Math.sqrt(Math.max(0,1-((.025-e)/.025)**2*.75)):1;return Math.min(t,.0585)*n+.0012};for(let r=0;r<=60;r++){let a=r/60,o=(.47-a)*e,s=i(a),c=(a>.84?((a-.84)/.16)**2.1*.085:0)+(a<.05?((.05-a)/.05)**2*.018:0),l=.008+.01*Math.sin(Math.PI*d6(a,.03,.97))**.8;for(let[e,r,i]of[[-s,0,.86],[-s,l*.75,.9],[-s*.9,l,.02],[s*.9,l,.78],[s,l*.75,.9],[s,0,.86],[-s,0,.96],[s,0,.96]])t.push(e,c+r,o),n.push(i,a)}let a=(e,t)=>{for(let n=0;n<60;n++){let i=n*8+e,a=n*8+t;r.push(i,a,i+8,a,a+8,i+8)}};a(0,1),a(1,2),a(2,3),a(3,4),a(4,5),a(7,6);let o=new bo;o.setAttribute(`position`,new G(t,3)),o.setAttribute(`uv`,new G(n,2)),o.setIndex(r);let s=o.toNonIndexed();return s.computeVertexNormals(),s}var g6=(e,t,n,r,i,a,o=.004,s=0)=>{let c=new bd,l=e/2-o,u=t/2-o;return c.moveTo(-l,-u-o),c.lineTo(l,-u-o),c.quadraticCurveTo(l+o,-u-o,l+o,-u),c.lineTo(l+o,u),c.quadraticCurveTo(l+o,u+o,l,u+o),c.lineTo(-l,u+o),c.quadraticCurveTo(-l-o,u+o,-l-o,u),c.lineTo(-l-o,-u),c.quadraticCurveTo(-l-o,-u-o,-l,-u-o),new ap(c,{depth:n-o*2,bevelEnabled:!0,bevelThickness:o,bevelSize:0,bevelSegments:1,curveSegments:2}).translate(0,0,-n/2+o).rotateX(s).translate(r,i,a)},_6=(e,t,n,r,i,a,o=10,s=0,c=0)=>new xu(e,t,n,o).rotateX(s).rotateZ(c).translate(r,i,a),v6=(e,t,n=16,r=6,i=!1)=>new pp(new od(e.map(e=>X(...e)),i,`catmullrom`,.5),n,t,r,i),y6=(e,t,n)=>{let r=e.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,t,n);return e.index?e.toNonIndexed():e},b6=()=>[[g6(.074,.01,.37,0,.022,0),.9],[g6(.066,.022,.075,0,.038,-.185),.9],[g6(.07,.03,.034,0,.052,-.212,.006,.25),.9],[g6(.02,.014,.05,0,.07,-.205,.004,.2),.93],[g6(.086,.016,.02,0,.056,-.172,.005),.93],[g6(.066,.026,.12,0,.04,.175),.9],[g6(.056,.05,.05,0,.072,.172,.008,-.25),.9],[g6(.04,.014,.075,0,.096,.196,.005,.5),.93],...[-1,1].map(e=>[v6([[e*.046,.03,.1],[e*.05,.03,.02],[e*.05,.046,-.05]],.0032,8,5),.93])],x6,S6=()=>x6??=(()=>{let e=e=>v3([h6(e),...b6().map(([e,t])=>y6(e,t,.5))].map(e=>{for(let t in e.attributes)/position|normal|uv/.test(t)||e.deleteAttribute(t);return e})),t=()=>[a6(_6(.0125,.0145,.115,0,0,0,12),`#1a1b1e`,.8),a6(new dp(.0175,12,8).scale(1,.7,1.1).translate(0,.062,-.002),`#1a1b1e`,.7),a6(_6(.018,.0155,.012,0,-.058,0,12),`#1a1b1e`,.8)],n=()=>a6(v6([[0,.058,.012],[.012,.02,.045],[.014,-.045,.055],[-.004,-.06,.05],[-.01,0,.042],[0,.05,.014]],.0032,26,4,!0).scale(1.5,1,1),`#24262a`,.9);return{ski:e,pole:e=>v3([...t(),n(),a6(_6(.0085,.0085,.3,0,-.21,0),e,.3,.25),a6(_6(.0083,.0072,.34,0,-.53,0),`#c9ced4`,.28,.75),a6(_6(.0072,.0055,.3,0,-.84,0),`#23262b`,.35,.2),a6(_6(.0055,.002,.05,0,-1.01,0,6),`#b9bec4`,.3,.8),a6(new xu(.043,.047,.007,14).translate(0,-.945,0),`#1b1d21`,.6),...[0,1,2].map(e=>a6(g6(.006,.008,.044,0,-.938,.022).rotateY(e*2.1),`#1b1d21`,.6))]),torch:()=>v3([a6(_6(.017,.013,.46,0,.09,0,10),`#6d4a2c`,.85),a6(_6(.026,.02,.09,0,.31,0,12),`#2a2320`,.9),a6(_6(.03,.03,.014,0,.27,0,12),`#8d9298`,.35,.8)]),cache:{}}})(),C6=(e,t)=>S6().cache[e]??=t(),w6=(e,t)=>{let n=new W(e);return t<0?n.multiplyScalar(1+t):n.lerp(new W(`#fff`),t),`#`+n.getHexString()},T6=(e,t)=>C6(`t`+e+t,()=>m6(256,2048,(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,205,i);let a=n.createLinearGradient(0,0,0,i);a.addColorStop(0,w6(e,.1)),a.addColorStop(.35,e),a.addColorStop(.55,w6(e,-.55)),a.addColorStop(1,w6(e,-.25)),n.fillStyle=a,n.fillRect(0,0,205,i);let o=(e,...t)=>{n.fillStyle=e,n.beginPath(),t.forEach((e,t)=>t?n.lineTo(...e):n.moveTo(...e)),n.fill()};o(t,[0,330],[205,210],[205,270],[0,390]),o(`#f3efe6`,[0,400],[205,280],[205,296],[0,416]),o(w6(t,-.2),[0,1500],[205,1380],[205,1520],[0,1640]),o(`#f3efe6`,[0,1655],[205,1535],[205,1547],[0,1667]);for(let e=0;e<7;e++){let t=60+e*20;o(`rgba(255,255,255,${.24-e*.03})`,[0,t+100],[102.5,t],[205,t+100],[205,t+108],[102.5,t+8],[0,t+108])}n.save(),n.translate(106.5,690),n.rotate(-Math.PI/2),n.font=`900 104px Archivo, Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#f3efe6`,n.fillText(`FIRST TRACKS`,0,0,480),n.restore(),n.strokeStyle=`rgba(255,255,255,.35)`,n.lineWidth=3,n.strokeRect(5,5,195,i-10);for(let e=0;e<160;e++){n.strokeStyle=`rgba(${e%2?`255,255,255`:`0,0,0`},.07)`,n.lineWidth=1;let t=Math.random()*205,r=Math.random()*i;n.beginPath(),n.moveTo(t,r),n.lineTo(t+14-Math.random()*28,r+30+Math.random()*60),n.stroke()}let s=(e,t,a)=>{n.fillStyle=a,n.fillRect(e*r,0,(t-e)*r,i)};s(.81,.875,`#c3c8cd`),s(.875,.915,`#17181b`),s(.915,.945,`#a9afb5`),s(.945,1,`#22252a`)})),E6=(e,t)=>m6(512,384,(n,r,i)=>{t.plate&&(n.fillStyle=t.plate,n.beginPath(),n.roundRect(4,4,r-8,i-8,26),n.fill(),n.fillStyle=t.bar,n.fillRect(4,58,r-8,14),n.fillRect(4,i-72,r-8,14)),n.fillStyle=t.ink,n.textAlign=`center`,n.textBaseline=`middle`,e.forEach(([e,t,i])=>{n.font=`900 ${i}px Archivo, Arial`,n.fillText(e,r/2,t,r*.86)})}),eb={lean:0,sink:0,wedge:0,spread:0,edge:0,tilt:0,headX:0,headTilt:0,look:0,arms:null,wave:0,sit:0,hold:0,torch:0,armsUp:0,back:0,roll:0,smile:0,talk:0,blink:0,nod:0,lift:0,click:0,side:0,fallen:0,noSkis:0},tb=[`pelvis`,`spine`,`chest`,`neck`,`head`,`uaR`,`faR`,`haR`,`thR`,`shR`,`ftR`,`uaL`,`faL`,`haL`,`thL`,`shL`,`ftL`],nb=e=>X(-e.x,e.y,e.z),rb=(e,t,n=new U)=>{let r=e.clone().normalize(),i=X().crossVectors(r,t);return i.lengthSq()<1e-6&&i.set(1,0,0),i.normalize(),n.makeBasis(i,r,X().crossVectors(i,r))},ib={};function ab(e){if(ib[e])return ib[e];let t=n6(e),n=t.j,r=X(0,n.hip.y,n.hip.z),i=r.clone().lerp(n.nk,.35),a={},o=(e,t=new U)=>t.clone().setPosition(e);a.pelvis=o(r),a.spine=o(i),a.chest=o(n.nk),a.neck=o(n.nk),a.head=o(n.hd);for(let e of[`R`,`L`]){let t=t=>e===`R`?n[t].clone():nb(n[t]),r=t(`sho`),i=t(`elb`),s=t(`wri`),c=t(`hip`),l=t(`kne`),u=t(`ank`),d=X().crossVectors(i.clone().sub(r),s.clone().sub(i)).normalize(),f=s.clone().sub(i).normalize();a[`ua`+e]=o(r,rb(i.clone().sub(r),d)),a[`fa`+e]=o(i,rb(f,d));let p=X(1,0,0).addScaledVector(f,-f.x).normalize(),m=X().crossVectors(p,f);a[`ha`+e]=o(t(`hand`),new U().makeBasis(p,m,f.clone().negate())),a[`th`+e]=o(c,rb(l.clone().sub(c),X(0,0,-1))),a[`sh`+e]=o(l,rb(u.clone().sub(l),X(0,0,-1))),a[`ft`+e]=o(u)}return ib[e]={F:t,R:a,d:{hipX:n.hip.x,neck:n.nk.clone().sub(r),sho:n.sho.clone().sub(n.nk),ua:n.sho.distanceTo(n.elb),fa:n.elb.distanceTo(n.wri)+t.zw,th:n.hip.distanceTo(n.kne),sh:n.kne.distanceTo(n.ank),ank:n.ank.y-n.boot.y,hd:n.hd.clone().sub(n.nk),eye:X(0,n.eye.y,n.eye.z).sub(n.hd),L:e===`F`?1.58:1.7},inv:tb.map(e=>a[e].clone().invert())}}var ob=(e,t)=>{let n=e.goggles===`up`,r=e.braid||e.hairOn;return t=>!(/Up$/.test(t)&&!n)&&!(/Dn$/.test(t)&&n)&&!(t===`hair`&&!r)&&!(t===`braid`&&!e.braid)},sb=(e,t)=>{let n={...e,sho:e.sho.clone(),hd:e.hd.clone()};n.sho.x*=1-.24*t,n.hipX*=1-.14*t;for(let e of[`th`,`sh`])n[e]*=1-.12*t;for(let e of[`ua`,`fa`])n[e]*=1-.12*t;return n.hd.y+=.012*t,n},cb=class{constructor(e={}){let t=this.o={jacket:`#1d5f8a`,accent:`#f2b134`,pants:`#23272e`,helmet:`#22262c`,glove:`#3a2c24`,ski:`#d8442f`,skin:`#d9a88a`,hair:`#4a2c1a`,iris:`#5b4632`,lens:`#b5652a`,boot:`#d9dcdf`,gaiter:`#2a2d33`,kind:e.braid||e.name?`F`:`M`,goggles:e.braid||e.name?`up`:`down`,...e};t.strap??=t.accent,t.panel??=`#222`,this.g=new mi,this.head=new mi,this.g.rotation.order=`YXZ`,this.m={};let n=ab(t.kind),r=t.kid||0,i=this.S=r?{...n,d:sb(n.d,r)}:n,a=i.F;this.D0=n.d,r&&(this.slim=X(1-.24*r,1,1-.12*r),this.head.scale.setScalar(t.headK));let o=t=>(t.castShadow=t.receiveShadow=!e.ghost,t);this.wear=ob(t,a);let s=e.ghost?new Ts({color:`#9fd8ff`,transparent:!0,opacity:.3,depthWrite:!1,blending:2}):null,c=e.ghost?`lo`:`hi`;this.bones=tb.map(e=>{let t=new tl;return t.name=e,t.matrixAutoUpdate=!1,this.g.add(t),t}),this.B=Object.fromEntries(tb.map((e,t)=>[e,this.bones[t]])),this.fig=s||l6({fp:1});let l=this.m.body=o(new el(i6(a[`body_`+c],t,this.wear),this.fig));if(l.boundingSphere=new lo(X(0,.9,0),1.9),l.geometry.boundingSphere=l.boundingSphere,this.g.add(l),l.bind(new al(this.bones,i.inv),new U),this.head.rotation.order=`YXZ`,this.g.add(this.head),this.m.head=o(new K(i6(a[`head_`+(t.goggles===`up`?c:`lo`)],t,this.wear),s||l6({face:a}))),this.head.add(this.m.head),this.eyes=a.head_hi&&t.goggles===`up`&&!e.ghost,this.eyes&&t.kind===`F`){let e=a.head_hi,t=new da,n=X();for(let r=0;r<e.n;r++)e.reg[r]===17&&t.expandByPoint(n.fromBufferAttribute(e.a.position,r));let r=t.getCenter(X()),i=t.getSize(X()),o=new K(new dp(1,16,12),new Ts({color:`#1c0808`}));o.position.set(r.x,r.y,t.min.z+i.z*.62),o.scale.set(i.x*.54,i.y*.62,i.z*.5),this.head.add(o)}let u=S6(),d=s||new wp({map:T6(t.ski,t.accent),roughness:.26,metalness:.05});for(let e of[`R`,`L`]){let n=this[`foot`+e]=new mi;this.g.add(n);let r=this.m[`sk`+e]=o(new K(C6(`ski`+i.d.L,()=>u.ski(i.d.L)),d));n.add(r);let a=this.m[`po`+e]=o(new K(C6(`po`+t.accent,()=>u.pole(t.accent)),s||(this.hard??=l6())));this.g.add(a)}t.bib&&this.panel(`front`,E6([[t.bib.toUpperCase(),198,104]],{plate:`#f7f3ea`,bar:`#c8372d`,ink:`#1b2430`})),t.name&&this.panel(`back`,E6([[t.name.toUpperCase(),200,165]],{plate:`#fffaf0`,bar:t.jacket,ink:`#16202c`})),this.J={};for(let e of`hip neck head shR elR haR hiR knR anR shL elL haL hiL knL anL`.split(` `))this.J[e]=X();this.p={...eb},this.ph=Math.random()*9,this.pose(eb)}panel(e,t){let n=this.S.F[e],r=new bo;for(let e of[`position`,`normal`,`uv`])r.setAttribute(e,n.a[e]);r.setIndex(new ro(n.idx,1));let i=this.m[e]=new K(r,new wp({map:t,roughness:.85,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));i.receiveShadow=!0,i.position.setFromMatrixPosition(this.S.R.chest).negate(),this.B.chest.add(i)}ik(e,t,n,r,i,a){let o=t.clone().sub(e),s=d6(o.length(),Math.abs(n-r)+.02,(n+r)*.999),c=o.normalize(),l=(n*n-r*r+s*s)/(2*s),u=Math.sqrt(Math.max(0,n*n-l*l)),d=i.clone().addScaledVector(c,-i.dot(c)).normalize();return a.copy(e).addScaledVector(c,l).addScaledVector(d,u)}bone(e,t,n){let r=this.B[e].matrix;r.copy(n).setPosition(t),this.slim&&/pelvis|spine|chest/.test(e)&&r.scale(this.slim)}pose(e){let t=Object.assign(this.p,eb,e),n=this.J,r=this.S.d,i=t.sit,a=Math.min(1,t.wedge),o=Math.abs(t.fallen),s=t.fallen<0?-1:1,c=f6(0,.55,o)*(1-i),l=f6(.42,1,o)*(1-i),u=1-i,d=u6(r.hipX+.025+a*.205+d6(t.spread,0,.8)*.16,.1,l),f=.052000000000000005+r.ank-t.noSkis*.045,p=r.th+r.sh,m=Math.abs(t.lift),h=Math.max(m,Math.abs(t.click)),g=(t.lift||t.click)>0?-1:1,_=u6(f+p*(.945-Math.max(-.05,t.sink)*.44-a*.045),.615,i),v=u6(.045+t.sink*.19+t.back*.16,.2,i),y=(t.lean*.13+t.side*.09+g*h*.085)*u;o&&(_=u6(u6(_,f+.24,c),.135,l),v=u6(u6(v,.2,c),.1,l),y=u6(y,s*.44,l)),n.hip.set(y,_,v);let b=u6(u6(.2+t.sink*.62+a*.05-t.back*.35,.06,i),.62,c*(1-l))*(1-l*.35),x=(t.lean*-.09-t.side*.2+g*h*-.05)*u+(t.roll||0)+s*l*.34,S=X(Math.sin(x),Math.cos(x)*Math.cos(b),-Math.sin(b)).normalize(),C=X(Math.cos(x),-Math.sin(x),0).normalize(),w=X().crossVectors(S,C).normalize(),T=x*.35+t.lean*.05*u,E=b*u6(.55,1,i)-i*.25,D=X(Math.sin(T),Math.cos(T)*Math.cos(E),-Math.sin(E)).normalize(),O=X(Math.cos(T),-Math.sin(T),0).normalize(),k=new U().makeBasis(C,S,w.clone().negate()),A=new U().makeBasis(O,D,X().crossVectors(O,D)),j=r.neck.y,ee=n.hip.clone().addScaledVector(D,j*.35),M=new gn().setFromRotationMatrix(k),N=new gn().setFromRotationMatrix(A),te=new U().makeRotationFromQuaternion(N.clone().slerp(M,.5));n.neck.copy(ee).addScaledVector(S,j*.65).addScaledVector(w,-r.neck.z);let P=this.head;P.rotation.set(-.04-b*.1+i*.05-t.nod,t.look,-t.headTilt*.8+x*-.4,`YXZ`);let F=P.quaternion,ne=M.clone().slerp(F,.5);if(P.position.copy(r.hd).applyQuaternion(ne).add(n.neck),P.position.x+=t.headX*.4,n.head.copy(r.eye).applyQuaternion(new gn().setFromEuler(new xr(-.05,0,x*-.4))).add(P.position),n.head.y-=.055,n.head.z+=.02,this.bone(`pelvis`,n.hip,A),this.bone(`spine`,ee,te),this.bone(`chest`,n.neck,k),this.bone(`neck`,n.neck,new U().makeRotationFromQuaternion(ne)),this.bone(`head`,P.position,new U().makeRotationFromQuaternion(F)),this.m.head.morphTargetInfluences&&this.eyes){let e=(performance.now()/1e3+this.ph)%3.9,n=this.m.head.morphTargetInfluences;n[0]=t.smile,n[1]=t.talk,n[2]=Math.max(t.blink,e<.16?Math.sin(e/.16*Math.PI):0)}let re=(r.ua+r.fa)/.56,ie=this.fpOn&&!i?.5:0;for(let[e,o]of[[`R`,1],[`L`,-1]]){n[`sh`+e].copy(n.neck).addScaledVector(C,r.sho.x*o).addScaledVector(S,r.sho.y).addScaledVector(w,-r.sho.z),n[`hi`+e].copy(n.hip).addScaledVector(O,r.hipX*o);let c=n[`an`+e],m=Math.max(0,t.lift*o),h=Math.max(0,t.click*o),g=o*a*.33*u,_=this[`foot`+e];_.position.set(o*u6(d,.12,i)+m*o*.02,.012+m*.21,u6(0,-.36,i)-m*.03),_.rotation.set(i*-.12-m*.12,g,0,`YXZ`),_.rotation.z=(o*a*.22-t.edge*.3-t.side*.3)*u-s*l*.3;let v=new U().makeRotationFromEuler(_.rotation);c.set(0,f-.012,0).applyMatrix4(v).add(_.position),h&&(c.y+=h*.13,c.z+=h*.05,v.multiply(new U().makeRotationX(-h*.3))),ie&&(c.z-=ie);let y=X(o*(.16-a*.3)-t.lean*.1,0,-1);l&&y.lerp(X(-s*.35+o*.1,1,-.55),l);let b=n[`hi`+e],x=this.ik(b,c,r.th,r.sh,y,n[`kn`+e]),T=c.distanceTo(b)/(p*.999);T>1&&!ie&&b.clone().lerp(c,1/T);let E=(e,t,n,r)=>{let i=n.clone().sub(t),a=i.length()/r;this.bone(e,t,rb(i,X(0,0,-1).applyMatrix4(new U().makeRotationY(g*.7)).addScaledVector(y,.6)).scale(X(1,a,1)))};ie&&T>1&&x.lerpVectors(b,c,.5),E(`th`+e,b,x,this.D0.th),E(`sh`+e,x,c,this.D0.sh),this.bone(`ft`+e,c,v);let D=n[`el`+e],k=n[`ha`+e],A=n[`sh`+e],j=X(o*.75,-1,.35);k.copy(n.neck).add(X(o*.285,-.335+o*-t.tilt*.22,-.4).multiplyScalar(re)),t.hold&&(k.copy(n.neck).add(X(o*.215,-.235-o*Math.sin(t.tilt)*.21,-.4)),j.set(+o,-.8,.3)),i&&k.lerp(X(o*.17,.8,-.1),i*.85*(1-t.armsUp)*!t.hold),t.back&&k.add(X(o*.08*t.back,-.18*t.back,.3*t.back)),t.armsUp&&!t.arms&&k.lerp(A.clone().add(X(o*.16,.47*re,-.1)),t.armsUp),t.wave&&o>0&&(k.copy(A).add(X(.2+Math.sin(t.wave*9)*.09,.36,-.14)),j.set(1,-.5,-.2)),t.torch&&o>0&&!this.fpOn&&!t.arms&&k.copy(A).add(X(.12,.22,-.33)),l&&!t.wave&&(k.lerp(o===s?X(s*.8,.07,.16):X(-s*.02,.46,-.22),l),o===s&&j.lerp(X(s*.5,.2,1),l));let ee=(r.ua+r.fa)*.985;if(k.distanceTo(A)>ee&&k.sub(A).setLength(ee).add(A),this.ik(A,k,r.ua,r.fa,j,D),t.torch&&o>0&&this.fpOn)k.copy(A).add(X(.19,-.03,-.5)),k.distanceTo(A)>ee&&k.sub(A).setLength(ee).add(A),this.ik(A,k,r.ua,r.fa,X(1,-.8,.3),D);else if(t.arms&&!t.hold){let n=t.arms[e],i=d6((t.arms[`v`+e]-.35)*3,0,1);if(i>0){let e=A.clone().addScaledVector(X(...n[0]),r.ua),t=e.clone().addScaledVector(X(...n[1]),r.fa);D.lerp(e,i),k.lerp(t,i)}}let M=D.clone().sub(A),N=k.clone().sub(D),te=X().crossVectors(M,N),P=te.length()/(M.length()*N.length()+1e-6),F=X().crossVectors(M,X().copy(j).negate()).normalize();te.normalize().lerp(F,1-f6(.08,.3,P)),te.lengthSq()<.01&&te.copy(F),te.normalize();let ne=(e,t,n,r)=>this.bone(e,t,rb(n,te).scale(X(1,n.length()/r,1)));ne(`ua`+e,A,M,this.D0.ua),ne(`fa`+e,D,N,this.D0.fa);let ae=N.normalize(),I=t.hold?X(-o,0,0):X(o*-.1,1,-.1).lerp(X(0,.2,-1),l*+(o===s)),oe=I.addScaledVector(ae,-I.dot(ae)).normalize(),L=X().crossVectors(oe,ae.clone().negate()).normalize(),se=new U().makeBasis(L,oe,ae.clone().negate());this.bone(`ha`+e,k,se);let ce=this.m[`fp`+e];ce&&(ce.matrix.copy(this.B[`ha`+e].matrix),o<0&&ce.matrix.scale(X(-1,1,1)),ce.matrixWorldNeedsUpdate=!0);let le=this.m[`po`+e],ue=new gn().setFromEuler(new xr(-.62+i*.3-t.back*.3,0,o*.1)),de=new gn().setFromRotationMatrix(se);le.position.copy(k).addScaledVector(ae,.02).addScaledVector(L,-.021*o).addScaledVector(oe,.012),le.quaternion.copy(de).multiply(new gn().setFromAxisAngle(p6,-.42)).slerp(ue,.55*(1-l)),t.wave&&o>0&&le.quaternion.setFromEuler(new xr(-.12,0,.16+Math.sin(t.wave*9-.6)*.1)),l&&le.quaternion.slerp(new gn().setFromEuler(new xr(-1.35,o*.5,0)),l),le.visible=!t.hold&&!(t.torch&&o>0)&&!this.noPoles,this.m[`sk`+e].visible=t.noSkis<.5,this.m[`sk`+e].position.z=ie?-ie-.1:0}return this}firstPerson(e){if(e===this.fpOn)return;this.fpOn=e,this.o.ghost||(this.fig.uFP.value=+!!e);let t=this.m.head;t.userData.full??=t.material,t.material=e?this.inv??=new Ts({colorWrite:!1,depthWrite:!1}):t.userData.full;for(let t of[`front`,`back`])this.m[t]&&(this.m[t].visible=!e);if(e&&!this.m.fpR)for(let e of[`R`,`L`]){let t=this.m[`fp`+e]=new K(C6(`fpg`+this.o.glove,()=>i6(r6(),this.o)),C6(`fpm`,()=>l6({glove:1})));t.matrixAutoUpdate=!1,t.receiveShadow=!0,t.frustumCulled=!1,this.g.add(t)}for(let t of[`R`,`L`])this.m[`fp`+t]&&(this.m[`fp`+t].visible=e)}baked(e=`lo`){let t=this.S.F,n=this.o,r=[],i=this.bones.map((e,t)=>e.matrix.clone().multiply(this.S.inv[t])),a=i6(t[`body_`+e],n,this.wear),o=a.attributes.position,s=a.attributes.normal,c=a.attributes.skinIndex.array,l=a.attributes.skinWeight.array,u=new Float32Array(o.count*3),d=new Float32Array(o.count*3),f=X(),p=X(),m=X(),h=X(),g=X();for(let e=0;e<o.count;e++){f.fromBufferAttribute(o,e),h.fromBufferAttribute(s,e),p.set(0,0,0),m.set(0,0,0);for(let t=0;t<4;t++){let n=l[e*4+t]/255;if(!n)continue;let r=i[c[e*4+t]];p.addScaledVector(g.copy(f).applyMatrix4(r),n),m.addScaledVector(g.copy(h).transformDirection(r),n)}p.toArray(u,e*3),m.normalize().toArray(d,e*3)}a.setAttribute(`position`,new ro(u,3)),a.setAttribute(`normal`,new ro(d,3)),a.deleteAttribute(`skinIndex`),a.deleteAttribute(`skinWeight`),r.push(a);let _=(e,t)=>{e.applyMatrix4(t),e.attributes.normal=new ro(new Float32Array(e.attributes.normal.array),3),r.push(e)},v=(e,t)=>{let r=i6(e,n,t),i=r.attributes,a=new Float32Array(i.normal.count*3);for(let e=0;e<a.length;e++)a[e]=i.normal.array[e]/127;return r.setAttribute(`position`,i.position.clone()),r.setAttribute(`normal`,new ro(a,3)),r.deleteAttribute(`skinIndex`),r.deleteAttribute(`skinWeight`),r},y=e=>(e.updateMatrix(),e.matrix.clone()),b=n.headK||1;_(v(t[`head_`+e],this.wear),y(this.head).multiply(new U().makeScale(b,b,b)));for(let e of[`R`,`L`])this.m[`sk`+e].visible&&_(a6(v3([lb(this.S.d.L),new yu(.07,.03,.3).translate(0,.035,0)].map(e=>(e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e))),n.ski,.3,.05),y(this[`foot`+e])),this.m[`po`+e].visible&&_(a6(v3([new xu(.009,.006,1.06,5,1).translate(0,-.47,0),new xu(.045,.045,.01,6).translate(0,-.945,0)]),`#6d7378`,.4,.5),y(this.m[`po`+e]));return this.p.torch&&_(C6(`torch`,S6().torch).clone(),new U().makeRotationX(-.2).setPosition(this.J.haR)),v3(r.map(e=>(e.setAttribute(`normal`,new ro(new Float32Array(e.attributes.normal.array),3)),e)))}},lb=e=>{let t=[],n=[];[[.47,.045,.018],[.3,.042,0],[-.05,.036,0],[-.36,.054,0],[-.44,.056,.02],[-.5,.04,.055],[-.53,.006,.085]].forEach(([r,i,a],o)=>{if(t.push(-i,a,r*e,i,a,r*e,i,a+.016,r*e,-i,a+.016,r*e),o)for(let e=0;e<4;e++){let t=(o-1)*4+e,r=(o-1)*4+(e+1)%4;n.push(t,r,t+4,r,r+4,t+4)}});let r=new bo;r.setAttribute(`position`,new G(t,3)),r.setIndex(n);let i=r.toNonIndexed();return i.computeVertexNormals(),i.setAttribute(`uv`,new G(new Float32Array(i.attributes.position.count*2),2)),i};function ub(){let e=new mi,t=new wp({map:m6(512,512,(e,t,n)=>{e.fillStyle=`#9a6a40`,e.fillRect(0,0,t,n);for(let r=0;r<6;r++)e.fillStyle=`rgba(${r%2?`60,32,14`:`214,160,104`},.13)`,e.fillRect(0,r*n/6,t,n/6),e.fillStyle=`rgba(40,20,8,.55)`,e.fillRect(0,r*n/6,t,2);for(let r=0;r<420;r++){e.strokeStyle=`rgba(${r%3?`58,30,12`:`225,180,125`},${.05+Math.random()*.12})`,e.lineWidth=.6+Math.random()*1.6;let i=Math.random()*n;e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i+Math.random()*14-7,t*.6,i+Math.random()*14-7,t,i+Math.random()*8-4),e.stroke()}}),roughness:.55}),n=[`#b5352a`,`#ece4d2`,`#2b6585`].map(e=>new Tp({color:e,roughness:.22,clearcoat:.6,clearcoatRoughness:.15,side:2})),r=new wp({map:m6(256,256,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,20,t/2,t/2,t/2);n.addColorStop(0,`#5b2f18`),n.addColorStop(.8,`#4a2412`),n.addColorStop(1,`#8a5a38`),e.fillStyle=n,e.fillRect(0,0,t,t);for(let n=0;n<90;n++){let n=Math.random()*6.3,r=t*(.3+Math.random()*.18);e.strokeStyle=`rgba(205,160,120,.45)`,e.beginPath(),e.arc(t/2+Math.cos(n)*r,t/2+Math.sin(n)*r,1.5+Math.random()*5,0,7),e.stroke()}}),roughness:.16}),i=new wp({color:`#fff4e6`,roughness:.85}),a=-.1,o=(t,n,r=0,i=0,a=0,o=e)=>{let s=new K(t,n);return s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,o.add(s),s};return o(v3([g6(.42,.014,.25,0,0,a),...[-.125,.125].map(e=>g6(.436,.036,.013,0,.012,e+a)),...[-.212,.212].map(e=>g6(.013,.036,.25,e,.012,a)),_6(.0125,.0125,.5,0,-.028,0,14,0,Math.PI/2),...[-.12,.12].map(e=>g6(.026,.02,.06,e,-.02,-.012))].map(e=>{let t=e.index?e.toNonIndexed():e,n=t.attributes.position;return t.setAttribute(`uv`,new G(Array.from({length:n.count},(e,t)=>[n.getX(t)*2.2+.5,n.getZ(t)*2.2+n.getY(t)*2+.5]).flat(),2)),t})),t),e.cups=[],[-.125,0,.125].forEach((t,s)=>{let c=new mi;c.position.set(t,.008,(s===1?-.035:.02)+a),e.add(c);let l=new cp([[0,0],[.03,0],[.034,.002],[.04,.01],[.0425,.024],[.0432,.086],[.0425,.0895],[.041,.0895],[.04,.087],[.0392,.014],[0,.01]].map(e=>new V(...e)),40),u=new pp(new od([[.04,.07,0],[.056,.076,0],[.069,.062,0],[.068,.04,0],[.055,.024,0],[.04,.026,0]].map(e=>X(...e))),22,.0058,9).scale(1,1,1.25);u.rotateY([.5,-.2,-.5][s]),o(v3([l,u]),n[s],0,0,0,c);let d=new mi;d.position.y=.072,c.add(d),o(new bu(.04,32).rotateX(-Math.PI/2),r,0,0,0,d);let f=[];for(let e=0;e<6;e++){let t=e*1.05+s,n=e===5?0:.019+e%2*.004;f.push(db(e).rotateY(t*2).translate(Math.cos(t)*n,.004,Math.sin(t)*n))}o(v3(f),i,0,0,0,d),e.cups.push({liq:d,c})}),e}var db=e=>new cp([[0,-.0065],[.0055,-.0065],[.0075,-.0045],[.0078,0],[.0075,.0045],[.0055,.0065],[0,.0065]].map(e=>new V(...e)),14).rotateX(e%3*.7),Z=(e=0,t=0,n=0)=>new H(e,t,n),fb=(e,t,n)=>Math.min(n,Math.max(t,e)),pb=(e,t,n)=>(n=fb((n-e)/(t-e),0,1))*n*(3-2*n),mb=(e,t,n=0)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=(e,t)=>J(e+n*131,t-n*57);return(l(r,i)*(1-s)+l(r+1,i)*s)*(1-c)+(l(r,i+1)*(1-s)+l(r+1,i+1)*s)*c},hb=(e,t,n,r)=>{let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(e,t)=>(e%t+t)%t,d=(e,t)=>J(u(e,n[0])+r*131,u(t,n[1])+r*71);return(d(i,a)*(1-c)+d(i+1,a)*c)*(1-l)+(d(i,a+1)*(1-c)+d(i+1,a+1)*c)*l},gb={SIDING:0,STONE:1,SNOW:2,BEAM:3,PLAIN:4,SHINGLE:5,DECK:6,RUBBER:7,LAMP:15},_b=[2.24,1.8,3,1,2,1.6,1.68,.5];function vb(){let e=new Uint8Array(8388608),n=(e,t,n,r=1)=>hb(e*96*r,t*5,[96*r,5],n)*.55+hb(e*192*r,t*11,[192*r,11],n+3)*.45,r=[];{let e=0,t=0;for(;e<1;){let n=Math.min(1-e,.11+J(t,41)*.07),i=[],a=0;for(;a<1;){let e=.12+J(t*17+i.length,43)*.2;1-a-e<.1&&(e=1-a),i.push([a,e,J(t*31+i.length,47)]),a+=e}r.push([e,1-e-n<.06?1-e:n,i]),e+=r.at(-1)[1],t++}}[(e,t)=>{let r=e*16,i=r|0,a=r-i,o=Math.min(a,1-a),s=.72+J(i,5)*.34,c=n(e,t,7),l=pb(.93,.97,hb(e*40,t*9,[40,9],12)),u=+(i%2==0&&a<.3),d=s*(.66+c*.5)*(1-l*.4)*(1-pb(.06,0,o)*.55)*(u?1.12:1);return[d,d*.97,d*.93,(u?.85:.45)*pb(0,.07,o)+c*.14]},(e,t)=>{let n=r[0];for(let e of r)t>=e[0]&&(n=e);let i=n[2][0];for(let t of n[2])e>=t[0]&&(i=t);let a=(hb(e*24,t*24,[24,24],3)-.5)*.012,o=Math.min(e-i[0],i[0]+i[1]-e)+a,s=Math.min(t-n[0],n[0]+n[1]-t)+a,c=Math.min(o,s),l=pb(.004,.014,c),u=i[2],d=hb(e*64,t*64,[64,64],5)*.5+hb(e*160,t*160,[160,160],6)*.5,f=(.42+u*.42)*(.72+d*.5),p=[1,.93+u*7%1*.06,.84+u*13%1*.14],m=.34*(.8+d*.3);return[f*p[0]*l+m*(1-l),f*p[1]*l+m*(1-l),f*p[2]*l+m*.95*(1-l),pb(0,.035,c)*.7+d*.25*l]},(e,t)=>{let n=hb(e*12,t*12,[12,12],8)*.5+hb(e*48,t*48,[48,48],9)*.3+hb(e*170,t*170,[170,170],10)*.2;return[.93+n*.05,.95+n*.04,.985+n*.015,n]},(e,t)=>{let r=n(e,t,21,.5),i=pb(.9,.96,hb(e*22,t*3,[22,3],23)),a=(.66+r*.52)*(1-i*.55);return[a,a*.96,a*.9,.6+r*.25-i*.5]},(e,t)=>{let n=hb(e*8,t*8,[8,8],31)*.6+hb(e*90,t*90,[90,90],32)*.4;return[.92+n*.1,.92+n*.1,.92+n*.1,n*.12]},(e,t)=>{let n=t*10,r=n|0,i=n-r,a=(e*12+r%2*.5)%12,o=a|0,s=Math.min(a-o,1-a+o),c=.6+J(o,r+60)*.5;return[c,c,c,(1-i)*.7*pb(0,.05,s)]},(e,t)=>{let r=t*12,i=r|0,a=r-i,o=Math.min(a,1-a),s=n(t,e,51),c=(.7+J(i,55)*.3)*(.68+s*.45)*pb(0,.05,o);return[c,c*.97,c*.93,pb(0,.06,o)*.7+s*.1]},(e,t)=>{let n=t*20%1,r=pb(0,.15,n)*pb(.6,.45,n),i=hb(e*60,t*60,[60,60],63),a=.75+i*.25-(1-r)*.15;return[a,a,a,r*.8+i*.1]}].forEach((t,n)=>{for(let r=0;r<512;r++)for(let i=0;i<512;i++){let a=t((i+.5)/512,(r+.5)/512),o=((n*512+r)*512+i)*4;for(let t=0;t<4;t++)e[o+t]=fb(a[t]*232,0,255)}});let i=new ur(e,512,512,8);return i.wrapS=i.wrapT=t,i.magFilter=s,i.minFilter=l,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}var yb,bb=()=>{let e=new wp({vertexColors:!0,roughness:1,metalness:1});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,s6(),{uT:{value:yb??=vb()},uLamps:b2.uLamps,uLampOn:b2.uLampOn}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aux; attribute vec2 kuv; varying vec2 vK; varying vec4 vAux; varying vec3 vWP;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vAux=aux; vK=kuv; { vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWP=(modelMatrix*w).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray; varying vec2 vK; varying vec4 vAux; varying vec3 vWP; uniform sampler2DArray uT; uniform sampler2D uLamps; uniform float uLampOn; float kH; ${c6.pars}`).replace(`#include <color_fragment>`,`#include <color_fragment>
int ly=int(vAux.x*255.+.5); kH=0.; if(ly<8){ vec4 t=texture(uT,vec3(vK,float(ly))); t.rgb*=1.1; diffuseColor.rgb*=t.rgb*t.rgb; kH=t.a*(ly==2?.012:ly==1?.020:.008); }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vAux.z;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vAux.w;`).replace(`#include <normal_fragment_maps>`,`{ float far=1.-smoothstep(18.,60.,length(vViewPosition)); if(far>0.){ float dhx=dFdx(kH),dhy=dFdy(kH); vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); normal=normalize(abs(dt)*normal-sign(dt)*(dhx*r1+dhy*r2)*far); } }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${c6.frag(`int(1)`)} { vec2 lu=(vWP.xz-uRect.xy)*uRect.zw; if(uLampOn>.01) reflectedLight.indirectDiffuse+=diffuseColor.rgb*(texture2D(uLamps,lu).rgb*.8+vec3(.075,.055,.036))*uLampOn*vAux.y; if(ly==15) totalEmissiveRadiance+=diffuseColor.rgb*(.25+1.5*uLampOn); }`)},e},xb=()=>{let e=new wp({roughness:.06,metalness:0,emissive:`#ffffff`,emissiveIntensity:.18,color:`#0a0d10`});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,s6()),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 room; varying vec4 vRoom; varying vec3 vWP; varying vec3 vN0;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vRoom=room; vN0=normal; vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vRoom; varying vec3 vWP; varying vec3 vN0; ${c6.pars} float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }`).replace(`#include <emissivemap_fragment>`,`{ vec3 n=normalize(vN0), t=normalize(vec3(n.z,0.,-n.x)); vec3 vd=normalize(vWP-cameraPosition); vec3 d=vec3(dot(vd,t),vd.y,-dot(vd,n)); vec3 box=vec3(4.6,2.9,5.5); vec2 cell=floor(vRoom.xy/box.xy); vec3 p=vec3(fract(vRoom.xy/box.xy)*box.xy,0.); float seed=h1(cell+vRoom.z*17.);
      vec3 iv=1./(d+vec3(1e-5)), q=max(-p*iv,(box-p)*iv); float k=min(q.x,min(q.y,q.z)); vec3 h=p+d*k; vec3 c; vec3 wood=vec3(.46,.27,.14)*(.85+.25*h1(floor(vec2(h.z*5.+h.x*5.,1.)))); 
      if(k==q.y) c=d.y>0.?vec3(.52,.38,.25)*(.55+1.2*smoothstep(.9,.0,abs(fract(h.x/2.3)-.5)*2.3+abs(fract(h.z/2.7)-.5)*2.7)):vec3(.20,.12,.075); else { c=wood; if(k==q.z){ vec2 w=abs(vec2(h.x-2.3,h.y-1.65)); if(w.x<.75&&w.y<.42) c=mix(vec3(.75,.62,.4),vec3(.30,.38,.42),h1(cell+9.)); if(h.y<.9) c*=.62; } c*=.75+.5*smoothstep(3.,.4,h.y); }
      float fig=h1(cell+3.); vec2 o=vec2(1.1+fig*2.4,1.5+fig*1.8); vec3 e=p+d*(o.y/max(d.z,.05)); if(o.y/max(d.z,.05)<k){ vec2 z=(e.xy-vec2(o.x,.78))/vec2(.21,.78); vec2 zz=(e.xy-vec2(o.x,1.66))/vec2(.12,.14); if(dot(z,z)<1.&&e.y<1.5||dot(zz,zz)<1.) c=mix(vec3(.12,.07,.06),vec3(.30,.12,.08),h1(cell+21.)); }
      c*=exp(-h.z*.10); float on=step(.10,h1(cell+vRoom.z+31.)); vec3 lit=c*vec3(1.35,.98,.60)*(on*.92+.08); float lv=emissive.r; totalEmissiveRadiance=lit*(lv*1.05+.02); }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${c6.frag(`int(1)`,`vec4(1.,1.,.06,0.)`)}`)},e};new U;var Sb=class{constructor(){this.P=[],this.N=[],this.K=[],this.C=[],this.A=[],this.I=[],this.gl={P:[],N:[],R:[],I:[]},this.M=new U,this.st=[],this.cc={}}push(e){return this.st.push(this.M.clone()),this.M.multiply(e),this}pop(){return this.M=this.st.pop(),this}at(e,t,n,r=0,i=0,a=0){return this.push(new U().makeRotationFromEuler(new xr(i,r,a,`YXZ`)).setPosition(e,t,n))}col(e){return this.cc[e]??=(()=>{let t=new W(e);return[t.r*65535,t.g*65535,t.b*65535]})()}vert(e,t,n,r,i,a,o,s,c){let l=_b[a]||1;return this.P.push(e.x,e.y,e.z),this.N.push(t.x,t.y,t.z),this.K.push(n/l,r/l),this.C.push(...i),this.A.push(a,o*255,s*255,c*255),this.P.length/3-1}quad(e,t,n,r,i={}){let[a,o,s,c]=[e,t,n,r].map(e=>Z(...e).applyMatrix4(this.M)),l=Z().crossVectors(Z().subVectors(o,a),Z().subVectors(c,a));l.lengthSq()<1e-10&&l.crossVectors(Z().subVectors(s,o),Z().subVectors(c,o)),l.normalize();let u=Z().subVectors(o,a).normalize(),d=Z().crossVectors(l,u),f=this.col(i.c||`#888`),p=i.l??gb.PLAIN,m=i.ao||[1,1,1,1],h=i.off||[0,0],g=[a,o,s,c].map((e,t)=>{let n=Z().subVectors(e,a),r=n.dot(u)+h[0],o=n.dot(d)+h[1];return i.turn&&([r,o]=[o,r]),this.vert(e,l,r,o,f,p,m[t],i.r??.85,i.m??0)});return this.I.push(g[0],g[1],g[2],g[0],g[2],g[3]),this}box(e,t,n,r,i,a,o={}){let s=r-e/2,c=r+e/2,l=i,u=i+t,d=a-n/2,f=a+n/2,p=o.turn??+(e>t&&e>n),m={...o,turn:p},h={...o,turn:0,off:[J(r*97|0,a*31|0),0]};return this.quad([s,l,f],[c,l,f],[c,u,f],[s,u,f],e>t?{...m,turn:1}:h),this.quad([c,l,d],[s,l,d],[s,u,d],[c,u,d],e>t?{...m,turn:1}:h),this.quad([c,l,f],[c,l,d],[c,u,d],[c,u,f],n>t?{...m,turn:1}:h),this.quad([s,l,d],[s,l,f],[s,u,f],[s,u,d],n>t?{...m,turn:1}:h),this.quad([s,u,f],[c,u,f],[c,u,d],[s,u,d],{...m,turn:+(e>n)}),o.open||this.quad([s,l,d],[c,l,d],[c,l,f],[s,l,f],{...m,turn:+(e>n)}),this}geom(e,t={}){let n=e.attributes.position,r=e.attributes.normal,i=new yn().getNormalMatrix(this.M),a=this.P.length/3,o=this.col(t.c||`#888`),s=Z(),c=Z();for(let e=0;e<n.count;e++){s.fromBufferAttribute(n,e),c.fromBufferAttribute(r,e);let a=Math.abs(c.x),l=Math.abs(c.y),u=Math.abs(c.z),d=l>a&&l>u?[s.x,s.z]:a>u?[s.z,s.y]:[s.x,s.y];this.vert(s.applyMatrix4(this.M),c.applyMatrix3(i).normalize(),d[0],d[1],o,t.l??gb.PLAIN,t.aoF?t.aoF(n.getX(e),n.getY(e),n.getZ(e)):t.ao1??1,t.r??.85,t.m??0)}if(e.index)for(let t of e.index.array)this.I.push(t+a);else for(let e=0;e<n.count;e++)this.I.push(a+e);return this}cyl(e,t,n,r,i,a,o={},s=10){return this.at(r,i+n/2,a).geom(new xu(e,t,n,s,1,!!o.open),o).pop()}rod(e,t,n,r={},i=8){let a=Z(...e),o=Z(...t),s=o.clone().sub(a),c=s.length();return this.push(new U().makeRotationFromQuaternion(new gn().setFromUnitVectors(Z(0,1,0),s.normalize())).setPosition(a.lerp(o,.5))),this.geom(new xu(n,n,c,i,1),r),this.pop()}tube(e,t,n={},r=24,i=7,a=.5){return this.geom(new pp(new od(e.map(e=>Z(...e)),!!n.closed,`catmullrom`,a),r,t,i,!!n.closed),n)}grid(e,t,n,r={}){let i=[],a=[];for(let r=0;r<=t;r++)for(let a=0;a<=e;a++)i.push(...n(a/e,r/t));for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t;r.flip?a.push(i,i+e+1,i+1,i+1,i+e+1,i+e+2):a.push(i,i+1,i+e+1,i+1,i+e+2,i+e+1)}let o=new bo;return o.setAttribute(`position`,new G(i,3)),o.setIndex(a),o.computeVertexNormals(),this.geom(o,r)}pillow(e,t,n,r,i,a,o=1,s=0,c=0){return s||=fb(Math.round(e/.22),3,60),c||=fb(Math.round(t/.22),3,40),this.grid(s+2,c+2,(l,u)=>{let d=fb((l*(s+2)-1)/s,0,1),f=fb((u*(c+2)-1)/c,0,1),p=l<=0||l>=1||u<=0||u>=1,m=Math.min(Math.min(d,1-d)*e,Math.min(f,1-f)*t),h=mb(r+d*e*1.3+o*9,a+f*t*1.3,3),g=Math.sqrt(1-(1-fb(m/(n*1.1),0,1))**2),_=1+(h-.4)*.06;return[r+(d-.5)*e*_,p?i:i+n*(.35+.65*g)*(.72+h*.5),a-(f-.5)*t*_]},{c:`#f4f8ff`,l:gb.SNOW,r:.92})}glass(e,t,n,r,i,a){let o=this.gl,s=o.P.length/3,c=Z(0,0,1).transformDirection(this.M);for(let[s,l]of[[0,0],[1,0],[1,1],[0,1]]){let u=Z(e+(s-.5)*n,t+l*r,i).applyMatrix4(this.M);o.P.push(u.x,u.y,u.z),o.N.push(c.x,c.y,c.z),o.R.push(e+(s-.5)*n+100,t+l*r-(t>3.6?3.7:.3)+29,a,1)}return o.I.push(s,s+1,s+2,s,s+2,s+3),this}pane(e,t,n){let r=this.gl,i=r.P.length/3,a=Z(0,0,1).transformDirection(this.M);for(let[i,o]of e){let e=Z(i,o,t).applyMatrix4(this.M);r.P.push(e.x,e.y,e.z),r.N.push(a.x,a.y,a.z),r.R.push(i+100,o-.3+29,n,1)}for(let t=2;t<e.length;t++)r.I.push(i,i+t-1,i+t);return this}geometry(){let e=new bo;return e.setAttribute(`position`,new G(this.P,3)),e.setAttribute(`normal`,new ro(new Int8Array(this.N.map(e=>e*127)),3,!0)),e.setAttribute(`kuv`,new G(this.K,2)),e.setAttribute(`color`,new ro(new Uint16Array(this.C),3,!0)),e.setAttribute(`aux`,new ro(new Uint8Array(this.A),4,!0)),e.setIndex(this.I),e}glassGeometry(){let e=this.gl,t=new bo;return t.setAttribute(`position`,new G(e.P,3)),t.setAttribute(`normal`,new G(e.N,3)),t.setAttribute(`room`,new G(e.R,4)),t.setIndex(e.I),t}},Cb=`#8f6644`,wb=`#4a3324`,Tb=`#e6dfd0`,Eb=`#7a4f30`,e8=`#b9b2a6`,t8=`#24483a`,n8=`#dcebf7`,r8={c:`#9aa3ab`,r:.45,m:.55},i8={c:`#1b1e22`,r:.6},a8=(e,t={})=>({c:e,l:gb.BEAM,r:.85,...t}),o8=(e,t={})=>({c:e,l:gb.SIDING,r:.88,...t});function s8(e,t,n,r,i,a,o,s,c=Tb,l=1){let u=.11,d=.1;e.glass(t,n,r,i,.015,s);let f=a8(c,{r:.7});e.box(r+u*2,u*1.3,d,t,n+i,d/2,f),e.box(r+u*2.6,u*.8,d*1.7,t,n-u*.8,d*.85,f);for(let a of[-1,1])e.box(u,i,d,t+a*(r+u)/2,n,d/2,f);for(let o=1;o<a;o++)e.box(.055,i,.06,t-r/2+r*o/a,n,.035,f);for(let a=1;a<o;a++)e.box(r,.045,.05,t,n+i*a/o,.032,f);l&&e.pillow(r+u*2,d*1.6,.07,t,n,d*.85,s)}function c8(e,t,n,r,i,a,o=t8){e.box(r+.24,i+.12,.1,t,n,.05,a8(Tb));for(let s of[-1,1])e.box(r/2-.03,i,.08,t+s*r/4,n,.09,a8(o,{r:.6})),e.glass(t+s*r/4,n+i*.4,r/2-.26,i*.5,.135,a),e.box(.03,.35,.05,t+s*.08,n+i*.42,.14,r8)}function l8(e,t,n,r,i,a=3.2,o=.5,s=1){let c=Math.floor(Math.abs(n-t)*a);for(let a=0;a<c;a++){let l=(a+J(a,s+5))/c,u=mb(l*Math.abs(n-t)*.55,s,4);if(u<.42)continue;let d=o*(.25+J(a,s)*.75)*pb(.42,.75,u),f=.012+d*.035;e.at(t+(n-t)*l,r-d/2,i+(J(a,s+9)-.5)*.06,0,Math.PI).geom(new Su(f,d,5,1,!0),{c:n8,r:.06}).pop()}}function u8(e,t,n,r,i={}){let a=i.ov??1.1,o=i.oe??.9,s=i.snow??.42,c=Math.hypot(n,r),l=n/c,u=r/c,d=t/2+o,f=n+a,p=-a*r/n,m=i.seed||1;a8(wb);for(let t of[1,-1]){let n=(e,n,i)=>[e*t,r+.1-(r-p)*n+i*l,t*(f*n+i*u)];e.quad(n(-d,1,0),n(d,1,0),n(d,0,0),n(-d,0,0),{c:wb,l:gb.DECK}),e.quad(n(d,1,-.12),n(-d,1,-.12),n(-d,0,-.12),n(d,0,-.12),{c:`#8a5c38`,l:gb.DECK,r:.9,ao:[.75,.75,.45,.45]}),e.quad(n(-d,1,-.24),n(d,1,-.24),n(d,1,.02),n(-d,1,.02),a8(i.fascia||Tb,{turn:1}));for(let t of[-1,1]){let r=n(t*d,1,-.24),a=n(t*d,0,-.24),o=n(t*d,0,.02),s=n(t*d,1,.02);+t>0?e.quad(r,a,o,s,a8(i.fascia||Tb,{turn:1})):e.quad(a,r,s,o,a8(i.fascia||Tb,{turn:1}))}if(!i.plain)for(let r=-d+.3;r<d;r+=1.15){let i=n(r,1,-.2),a=n(r,.72,-.2),o=.055;e.quad([i[0]-o*t,i[1],i[2]],[i[0]+o*t,i[1],i[2]],[a[0]+o*t,a[1],a[2]],[a[0]-o*t,a[1],a[2]],a8(wb))}let a=fb(Math.round(d*2/(i.res||.7)),4,130),o=[[0,.92],[.1,1],[.25,1],[.45,1],[.65,1],[.82,1.02],[.93,1],[.985,.88],[1.015,.58],[1.02,.22],[1,-.04]];if(e.grid(a,o.length-1,(e,r)=>{let[i,a]=o[Math.round(r*(o.length-1))],c=Math.min(e,1-e)*d*2,l=Math.sqrt(1-(1-fb(c/.42,0,1))**2),u=(e*2-1)*(d+.1),p=mb(u*.42+m*7,i*f*.5+t*5,3)*.7+mb(u*1.7+m,i*f*1.6,5)*.3,h=i>.9?(mb(u*.8+m*3,t,9)-.35)*.22:0;return n(u,i+Math.max(0,h)/f*(i>.98?1:.4),Math.max(-.04,a*s*(.62+p*.7)*(i>=.999&&a<0?0:1)*(.12+.88*l))-(i>.98?Math.max(0,h)*.5:0))},{c:`#f4f8ff`,l:gb.SNOW,r:.92,flip:1}),i.ice!==0){let r=n(0,1,-.12);l8(e,-d*t,d*t,r[1],r[2]+t*.1,i.iceN||2.6,i.ice||.55,m+t*3)}}}function d8(e,t,n,r){let i=r.stone??1.15,a=Math.max(1,Math.round(t/(r.bay||5.8))),o=t/a,s=n>6,c=r.c||Cb;e.quad([0,-1.6,.14],[t,-1.6,.14],[t,i,.14],[0,i,.14],{c:e8,l:gb.STONE,r:.92,ao:[.55,.55,1,1]}),e.box(t+.1,.09,.24,t/2,i,.1,{c:`#cfc9be`,r:.9}),e.quad([0,i,0],[t,i,0],[t,n,0],[0,n,0],o8(c,{ao:[.95,.95,.5,.5]})),s&&e.box(t,.3,.12,t/2,n*.5,.06,a8(wb)),e.box(t,.28,.12,t/2,n-.3,.06,a8(wb,{ao:[.6,.6,.6,.6]}));for(let r=0;r<=a;r++)e.box(.26,n+1.6,.18,fb(r*o,.13,t-.13),-1.6,.09,a8(Eb));for(let t=0;t<a;t++){let a=(t+.5)*o,c=r.id*31+t,l=r.pat?r.pat[t%r.pat.length]:`w`;if(r.skip?.(a))continue;if(s){let i=r.up?r.up[t%r.up.length]:`p`,s=n*.5+.95,l=n*.5-1.75;if(i===`p`)for(let t of[-1,1])s8(e,a+t*o*.21,s,1.25,l,1,2,c+7);else i===`b`?s8(e,a,s-.15,o*.68,l+.15,4,1,c+7):i===`s`&&s8(e,a,s+.3,1,l-.4,1,1,c+7)}let u=i+.32,d=s?n*.5-u-.45:n-u-.75;if(l===`w`)s8(e,a,u,o*.66,d,3,1,c);else if(l===`W`)s8(e,a,.35,o-.75,n*.5-.75,4,2,c,Tb,0);else if(l===`d`)c8(e,a,.15,2,2.4,c);else if(l===`n`)s8(e,a,u,1.1,d,1,2,c);else if(l===`s`){e.box(o-.5,3,.1,a,.1,.06,a8(wb));for(let t of[-1,1])e.box((o-.7)/2,2.7,.1,a+t*(o-.7)/4,.15,.14,a8(t8,{l:gb.SIDING})),s8(e,a+t*(o-.7)/4,1.35,1.2,1.1,2,2,c,Tb,0);e.box(o-.2,.1,.1,a,3,.2,i8)}}}function f8(e,t,n,r,i){let a=t/2;if(i.trim,e.quad([0,n,0],[t,n,0],[a,n+r,0],[a,n+r,0],o8(i.c||Cb,{ao:[.75,.75,.45,.45]})),i.glaze){let o=t*.62,s=a-o/2;for(let t=0;t<6;t++){let c=s+o*t/6+.06,l=s+o*(t+1)/6-.06,u=e=>n+r*(1-Math.abs(e-a)/a)-.85;e.pane([[c,n+.1],[l,n+.1],[l,u(l)],[c,u(c)]],.03,i.id)}for(let t=0;t<=6;t++){let i=s+o*t/6;e.box(.12,Math.max(.1,r*(1-Math.abs(i-a)/a)-.75),.14,i,n,.07,a8(Tb))}e.box(o,.14,.12,a,n+r*.3,.06,a8(Tb))}else i.vent!==0&&s8(e,a,n+r*.22,1.3,r*.36,2,2,i.id,Tb,0);let o=i.oe??.9,s=.13;if(i.truss){e.rod([a,n+.2,o],[a,n+r-.1,o],s,a8(Eb)),e.rod([a-t*.3,n+r*.3,o],[a+t*.3,n+r*.3,o],s,a8(Eb));for(let i of[-1,1])e.rod([a,n+.45,o],[a+i*t*.22,n+r*.52,o],s*.8,a8(Eb)),e.rod([a+i*(a+.7),n-r*.7/a+.02,o],[a,n+r-.06,o],s*1.15,a8(Eb))}}var p8=(e,t,n)=>{let r=Z(t.x-e.x,0,t.z-e.z).normalize();return new U().makeBasis(r,Z(0,1,0),Z(-r.z,0,r.x)).setPosition(e.x,n,e.z)};function m8(e){let t=e.map(e=>Z(e[0],0,e[1]));t[0].distanceTo(t[1])<t[1].distanceTo(t[2])&&(t=[t[1],t[2],t[3],t[0]]);let n=t[0].clone().add(t[2]).multiplyScalar(.5);((e,t)=>Z(-(t.z-e.z),0,t.x-e.x).dot(e.clone().sub(n)))(t[0],t[1])<0&&(t=[t[1],t[0],t[3],t[2]]);let r=(e,t)=>e.z+t.z;return r(t[0],t[1])<r(t[2],t[3])&&(t=[t[2],t[3],t[0],t[1]]),t}function h8(e,t,n,r,i,a={}){let[o,s,c,l]=m8(t),u=o.distanceTo(s),d=s.distanceTo(c),f=a.id||1,p=a.oe??.9;[[o,s,u,0],[s,c,d,1],[c,l,u,2],[l,o,d,3]].forEach(([t,o,s,c])=>{e.push(p8(t,o,i));let l=a.sides?.[c]||{};d8(e,s,n,{id:f*7+c,c:a.c,stone:a.stone,bay:a.bay,pat:a.pat,up:a.up,...l}),c%2&&f8(e,s,n,r,{id:f*7+c,c:a.c,glaze:a.glaze?.[c],truss:a.truss,oe:p}),e.pop()});let m=o.clone().add(c).multiplyScalar(.5),h=p8(o,s,i);return h.setPosition(m.x,i+n,m.z),e.push(h),u8(e,u,d/2,r,{seed:f,...a.roof,oe:p}),e.pop(),{a:o,b:s,c,d:l,l:u,w:d,F:p8(o,s,i)}}function g8(e,t,n,r,i,a,o){let s=o.z??.7,c=n/2,l=o.n||5;e.at(t-c,0,s);let u=e=>r+i*(1-Math.abs(e-c)/c),d=.16;for(let t=0;t<l;t++){let i=n*t/l+d/2,a=n*(t+1)/l-d/2,s=e=>u(e)-.55;e.pane([[i,.35],[a,.35],[a,r*.5-.2],[i,r*.5-.2]],.02,o.id),e.pane([[i,r*.5+.12],[a,r*.5+.12],[a,s(a)],...i<c-.01&&a>c+.01?[[c,s(c)]]:[],[i,s(i)]],.02,o.id)}for(let t=0;t<=l;t++){let i=n*t/l;e.box(t%l?.16:.34,Math.max(r,u(i)-.3)+1.5,t%l?.2:.36,i,-1.5,.06,a8(Eb))}e.box(n,.34,.24,c,r*.5-.2,.08,a8(Eb)),e.box(n,.55,.2,c,-.2,.06,{c:e8,l:gb.STONE});for(let t of[0,1])e.push(new U().makeRotationY(t?Math.PI/2:-Math.PI/2).setPosition(t?n:0,0,t?0:-s)),e.quad([0,-1.5,0],[s,-1.5,0],[s,r,0],[0,r,0],o8(o.c||Cb)),e.pop();for(let t of[-1,1])e.rod([c+t*(c+.9),r-i*.9/c,.95],[c,r+i,.95],.17,a8(Eb));e.rod([c,r+i*.42,.95],[c,r+i,.95],.13,a8(Eb)),e.rod([c-c*.58,r+i*.42,.95],[c+c*.58,r+i*.42,.95],.14,a8(Eb)),e.pop(),e.push(new U().makeBasis(Z(0,0,1),Z(0,1,0),Z(-1,0,0)).setPosition(t,r,(s+1.1-a)/2)),u8(e,a+s+1.1,n/2,i,{seed:o.id+3,oe:0,ov:.9,res:.5,plain:1}),e.pop()}function _8(e,t,n,r,i,a,o,s,c){e.at(t,n,r),e.quad([-i/2,0,0],[i/2,0,0],[i/2,a,0],[-i/2,a,0],o8(Cb,{ao:[1,1,.7,.7]})),e.quad([-i/2,a,0],[i/2,a,0],[0,a+o,0],[0,a+o,0],o8(Cb,{ao:[.7,.7,.5,.5]}));for(let t of[-1,1])t>0?e.quad([i/2,0,0],[i/2,0,-s],[i/2,a,-s],[i/2,a,0],o8(Cb)):e.quad([-i/2,0,-s],[-i/2,0,0],[-i/2,a,0],[-i/2,a,-s],o8(Cb));s8(e,0,.35,i*.62,a-.45,2,2,c),e.push(new U().makeBasis(Z(0,0,1),Z(0,1,0),Z(-1,0,0)).setPosition(0,a,(.45-s)/2)),u8(e,s+.45,i/2,o,{seed:c,oe:0,ov:.35,res:.35,snow:.3,plain:1,ice:.3,iceN:4}),e.pop(),e.pop()}function v8(e,t,n,r,i){e.box(1.5,i,1.1,t,n,r,{c:e8,l:gb.STONE,r:.95}),e.box(1.75,.16,1.35,t,n+i,r,{c:`#cfc9be`}),e.box(.5,.5,.5,t,n+i+.16,r,{c:`#6b4334`}),e.pillow(1.7,1.3,.3,t,n+i+.16,r,4)}function y8(e,t,n,r,i,a=1){let o=Math.max(1,Math.round(Math.abs(n-t)/1.7)),s=(e,t)=>a?[e,t,i]:[i,t,e];for(let i=0;i<=o;i++){let a=t+(n-t)*i/o,c=s(a,r);if(e.box(.12,1.12,.12,c[0],c[1]-.02,c[2],a8(Eb)),i<o)for(let i=1;i<7;i++){let c=s(a+(n-t)/o*i/7,r+.12);e.box(.035,.86,.035,c[0],c[1],c[2],a8(wb,{open:1}))}}let c=s((t+n)/2,0),l=Math.abs(n-t);for(let t of[.08,.98])e.box(a?l:.07,.08,a?.07:l,c[0],r+t,c[2],a8(Eb));e.box(a?l:.17,.05,a?.17:l,c[0],r+1.08,c[2],a8(Eb)),e.pillow(a?l:.17,a?.17:l,.11,c[0],r+1.12,c[2],t)}function b8(e,t,n,r,i,a=1){e.at(t,n,r,i);let o=a8([`#8a5f3c`,`#9a6d48`,`#7c5535`][a%3],{l:gb.DECK});e.box(1.85,.05,.78,0,.73,0,o);for(let t of[-1,1]){e.box(1.85,.05,.27,0,.43,t*.68,o);for(let n of[-1,1])e.rod([n*.62,0,t*.66],[n*.62,.74,t*.24],.045,a8(wb),5);e.pillow(1.8,.25,.06+J(a,3)*.06,0,.48,t*.68,a)}for(let t of[-1,1])e.box(.07,.07,1.55,t*.62,.37,0,a8(wb));if(a%3)e.pillow(1.8,.74,.13,0,.78,0,a);else for(let t=0;t<3;t++)e.cyl(.042,.036,.11,-.4+t*.4,.78,t%2*.3-.15,{c:[`#c43c2f`,`#f1ead9`,`#2f6f8f`][t],r:.4});e.pop()}var x8=[`#c8372d`,`#1f5fa8`,`#e2a52b`,`#23272e`,`#2c8c7c`,`#e8e6e0`,`#7a3f8c`,`#e2672a`];function S8(e,t,n,r,i,a=3.4,o=1,s=.8){e.at(t,n,r,i);let c=a8(Eb);for(let t of[-1,1])e.box(.1,1.15,.1,t*a/2,0,0,c),e.box(.12,.08,.9,t*a/2,0,0,c);e.box(a,.09,.12,0,1,0,c),e.box(a,.07,.1,0,.42,0,c),e.pillow(a,.13,.07,0,1.09,0,o);let l=Math.floor(a/.19);for(let t=0;t<l;t++)if(J(t,o)<s){let n=-a/2+.16+t*.19,r=x8[Math.floor(J(t,o+2)*8)],i=1.5+J(t,o+4)*.25;for(let t of[0,1])e.at(n+t*.035,.03,.13-t*.02,0,-.13),e.box(.022,i*.9,.075,0,0,0,{c:r,r:.3}),e.box(.018,i*.1,.06,0,i*.9,.03,{c:r,r:.3}),e.box(.05,.1,.06,0,i*.4,0,i8),e.pop();t%2&&e.rod([n+.08,.02,.2],[n+.08,1.18,.06],.008,r8,5)}e.pop()}function C8(e,t,n,r=.5,i=14){let a=e=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e-4*e*(1-e)*r,t[2]+(n[2]-t[2])*e];e.tube([0,.2,.4,.6,.8,1].map(a),.008,i8,12,3);for(let t=0;t<i;t++){let n=a((t+.5)/i);e.at(n[0],n[1]-.05,n[2]).geom(new lp(.038,1),{c:`#ffd08a`,l:gb.LAMP}).pop()}}function w8(e,t,n,r){let i=h8(e,[[5,-24],[75,-52],[82,-32],[12,-5]],8.5,6.5,n,{id:1,glaze:{1:1},truss:1,sides:{0:{pat:[`w`,`W`,`s`,`s`,`W`,`w`,`d`,`W`,`W`,`w`,`n`,`w`,`w`],up:[`p`,`b`,`p`,`s`,`b`,`p`,`s`,`p`,`b`,`b`,`p`,`s`,`p`],skip:e=>Math.abs(e-41)<7},1:{pat:[`W`,`d`,`W`,`w`],up:[`b`,`b`,`b`,`b`]}}});e.push(i.F),g8(e,41,12.6,8.4,5.2,10,{id:88,n:6});for(let[t,n]of[[9,1],[16.5,2],[24,3],[54,4],[61.5,5],[69,6]])_8(e,t,9.45,-1.3,2.7,1.9,1.25,5.2,200+n);v8(e,31,12,-7,5),v8(e,63,11.5,-14.2,5),Z(0,0,3).applyMatrix4(i.F);let a=5.4,o=.62,s=32.5;e.box(31.5,.1,a,16.75,.52,2.8000000000000003,{c:`#9b7450`,l:gb.DECK}),e.box(31.5,.3,.08,16.75,.26,5.5,a8(wb));for(let t=1.2;t<s;t+=2.6)e.box(.2,1.6,.2,t,-1,a,a8(Eb));e.quad([1,-.9,5.1000000000000005],[s,-.9,5.1000000000000005],[s,.52,5.1000000000000005],[1,.52,5.1000000000000005],{c:`#2a2522`,ao:[.4,.4,.4,.4]}),y8(e,1,12,o,5.42),y8(e,15,s,o,5.42),y8(e,.3,a,o,s,0),y8(e,.3,a,o,1,0);for(let t=0;t<4;t++)e.box(2.9,.16,.34,13.5,o-.16*(t+1),5.65+t*.32,{c:`#9b7450`,l:gb.DECK});e.pillow(10.5,.9,.2,6.6,o,.75,5),e.pillow(16,.8,.18,24,o,.7,6),[[4,3.2,.1,0],[8.6,3.4,-.1,1],[18,3.3,.05,2],[22.6,3.1,.12,4],[27.4,3.4,-.06,3]].forEach(([t,n,r,i])=>b8(e,t,o,n,r,i));for(let t of[1.1,11.9,15.1,23.5,32.4])e.box(.14,3.3,.14,t,o,5.42,a8(Eb));let c=[1.1,11.9,15.1,23.5,32.4];for(let t=0;t<4;t++)C8(e,[c[t],3.8200000000000003,5.42],[c[t+1],3.8200000000000003,5.42],.4,t===1?6:16);for(let t of c)C8(e,[t,3.8200000000000003,a],[t,5.4,.2],.4,9);for(let[t,n]of[[36.5,11],[47,12],[51.2,13],[57,14],[66,15]])S8(e,t,-.02,3.2,.06*(n%3-1),3.6,n,n%2?.85:.55);for(let[t,n,r]of[[61,7.5,1],[55.4,8.2,5],[67.5,8.6,3]])b8(e,t,-.05,n,r*.4,r);for(let t of[35,47.2,5.8,29,58,75])t<i.l&&(e.box(.2,.34,.2,t,2.7,.28,{c:`#ffcf87`,l:gb.LAMP}),e.box(.26,.05,.26,t,3.04,.28,i8),e.box(.05,.05,.25,t,2.9,.12,i8));if(r){let e=r(`VALLEY LODGE`,`BLUE MOUNTAIN, PALMERTON PA`);e.scale.set(6.4,1.15,1),e.position.copy(Z(41,4.6,.98).applyMatrix4(i.F)),e.rotation.y=Math.atan2(i.F.elements[8],i.F.elements[10]);let t=r(`LESSONS MEET HERE`,``,{bg:`#c8372d`,h:200});t.scale.set(3.4,.66,1),t.position.copy(Z(20.4,3.95,.3).applyMatrix4(i.F)),t.rotation.y=e.rotation.y;let n=r(`RENTALS`,``,{h:200});n.scale.set(3,.58,1),n.position.copy(Z(14.6,3.92,.3).applyMatrix4(i.F)),n.rotation.y=e.rotation.y}e.pop();let l=h8(e,[[-20,-5],[-11,-26],[14,-20],[5,4]],7,5,n-.01,{id:2,glaze:{3:1},truss:1,sides:{0:{pat:[`W`,`w`,`d`,`W`,`w`],up:[`b`,`p`,`s`,`b`,`p`]},3:{pat:[`W`,`W`,`W`,`w`],up:[`b`,`b`,`b`,`b`]}}});e.push(l.F),_8(e,8,7.75,-1.3,2.6,1.7,1.15,4,301),_8(e,17.5,7.75,-1.3,2.6,1.7,1.15,4,302),v8(e,21,9.5,-8,5.2),e.pop()}function T8(e,t,n,r={}){h8(e,t,r.h||3.1,r.rh||1.7,n,{stone:.45,bay:4.2,oe:.6,id:r.id||5,c:r.c,pat:r.pat||[`n`,`d`,`w`],roof:{ov:.7,snow:.36,res:.4,ice:.35},sides:{1:{pat:[`n`]},3:{pat:[`n`]}}})}function E8(e,t,n,r,i,a){h8(e,t,n,r,i,{id:a,c:a%2?`#8d6a4a`:`#7b7f78`,pat:[`w`,`n`,`s`,`w`,`x`],up:[`p`,`s`,`x`],roof:{res:1.2,ice:.4,iceN:1.2}})}function ex(e,t){let n={c:`#c9ced3`,r:.4,m:.35},r={c:`#23262b`,l:gb.RUBBER,r:.72};if(!t){e.box(.07,2,.07,.16,-2.05,.3,n),e.box(1.95,.07,.5,0,-3.08,.08,r),e.box(1.95,.55,.08,0,-2.95,.4,r),e.box(1.95,.06,.06,0,-2.08,.44,n);for(let t of[-1,1])e.box(.05,1,.05,t*.98,-3.05,.42,n),e.box(.05,.05,.6,t*.98,-2.8,.15,n);return e}e.box(.1,.14,.46,.05,-.06,0,{c:`#6d747b`,r:.4,m:.7}),e.cyl(.05,.05,.24,.12,-.16,0,{c:`#b9402f`,r:.5},10),e.tube([[.1,-.02,0],[.3,-.12,.02],[.34,-.55,.1],[.26,-1.1,.3],[.06,-1.6,.47],[0,-2.02,.5]],.034,n,30,9),e.tube([[-1,-2.96,.47],[-1,-2.25,.5],[-.93,-2.08,.5],[0,-2.03,.5],[.93,-2.08,.5],[1,-2.25,.5],[1,-2.96,.47]],.027,n,48,8,.2),e.tube([[-1,-2.96,.47],[-1,-3.12,.36],[-1,-3.13,-.12],[-1,-3.06,-.24]],.025,n,14,7,.3),e.tube([[1,-2.96,.47],[1,-3.12,.36],[1,-3.13,-.12],[1,-3.06,-.24]],.025,n,14,7,.3);for(let t of[-1,1])e.tube([[+t,-2.62,.48],[+t,-2.74,.3],[+t,-2.76,0],[+t,-2.95,-.13],[+t,-3.12,-.12]],.022,n,16,7,.4);e.box(2,.04,.04,0,-3.15,-.05,n),e.box(2,.04,.04,0,-3.15,.28,n);let i=(t,n)=>{e.grid(8,12,(e,r)=>{let i=Math.PI*2*r,a=.1+Math.cos(i)*.27*(1-.04*Math.abs(e*2-1)**6),o=1-Math.abs(e*2-1)**8*.55;return[t+(e-.5)*n,-3.045+Math.sin(i)*.055*o-(a<-.05?(a+.05)**2*.5:0),a]},{...r,flip:1}),e.at(0,-2.93,.405,0,.16).grid(8,12,(e,r)=>{let i=Math.PI*2*r,a=1-Math.abs(e*2-1)**8*.55;return[t+(e-.5)*n,.28+Math.cos(i)*.27,Math.sin(i)*.045*a]},{...r}).pop()};for(let e of[-.65,0,.65])i(e,.635);return e}function tx(e){let t={c:`#d5a02a`,r:.45,m:.1},n={c:`#c9ced3`,r:.4,m:.35};for(let t of[-1,1])e.tube([[t*1.05,0,0],[t*1.05,-.16,-.34],[t*1.04,-.36,-.74],[t*.98,-.4,-.8]],.02,n,14,7);return e.tube([[-1,-.395,-.79],[0,-.4,-.8],[1,-.395,-.79]],.026,{c:`#1d2024`,r:.7},6,9),e.tube([[0,-.4,-.8],[0,-.72,-.92],[0,-1.07,-.9]],.02,n,10,7),e.tube([[-.92,-1.1,-.9],[.92,-1.1,-.9]],.022,t,4,8),e}function nx(e,t){let n={c:`#a7afb6`,r:.42,m:.5},r={c:`#1f2226`,r:.7};e.box(t*2-.3,.34,.42,0,-.98,0,n),e.box(.62,1,.62,0,-1.6,0,n);for(let i of[-1,1]){let a=i*t;e.box(.16,.3,.3,a-i*.24,-.9,0,n),e.rod([a-i*.3,-.8,0],[a-i*.16,-.4,0],.07,n),e.box(.07,.16,2.7,a-i*.13,-.42,0,n);for(let t=0;t<6;t++){let i=-1.2+t*.48;e.at(a,-.215,i,0,0,Math.PI/2),e.geom(new xu(.19,.19,.055,18),r),e.geom(new xu(.13,.13,.062,14),n),e.geom(new xu(.035,.035,.16,8).translate(0,.06,0),n),e.pop()}e.box(.42,.04,3,a-i*.62,-.8,0,{c:`#8b9299`,r:.6,m:.4});for(let t of[-1.45,0,1.45])e.box(.03,.95,.03,a-i*.82,-.78,t,n);e.box(.03,.03,2.95,a-i*.82,.16,0,n),e.box(.03,.03,2.95,a-i*.82,-.3,0,n),e.pillow(.3,.4,.1,a-i*.5,-.64,0,i+3)}e.pillow(t*2-2.4,.4,.14,0,-.64,0,2);for(let t of[-1,1])e.box(.1,1.5,.1,t*.55,-.66,0,n);return e.box(1.9,.12,.12,0,.82,0,n),e}function rx(e,t){let n=t?`#e0641e`:`#2b5ea8`;e.cyl(.62,.66,1.9,0,0,0,{c:n,r:.6,l:gb.RUBBER},18);for(let t of[.35,1,1.6])e.cyl(.645,.645,.05,0,t,0,i8,18);return e.geom(new dp(1.5,18,8,0,7,0,1.2).scale(1,.22,1).translate(0,-.05,0),{c:`#f4f8ff`,l:gb.SNOW,r:.9}),e}function ix(e,t,n,r,i,a){let o={c:`#a7afb6`,r:.42,m:.5},s=r?-1:1,c=t;e.cyl(c,c,.16,0,3.9499999999999997,0,{c:`#3a4047`,r:.5,m:.4,open:1},40),e.at(0,4.03,0,0,Math.PI/2).geom(new fp(c,.07,8,44),{c:`#1f2226`,r:.7}).pop();for(let t=0;t<8;t++)e.at(0,3.9499999999999997,0,t*Math.PI/4).box(.12,.14,c-.1,0,0,c/2,o).pop();e.cyl(.42,.42,.34,0,3.8499999999999996,0,o,16);let l=n?11:6.4,u=n?4:2.6,d=n?2.2:1.5,f=s*(n?-1.2:.3),p=[[-1,0],[-1,.3],[-.97,.62],[-.86,.86],[-.62,.98],[0,1.03],[.62,.98],[.86,.86],[.97,.62],[1,.3],[1,0]];e.at(0,4.6,f),e.grid(28,10,(e,t)=>{let[n,r]=p[Math.round(t*10)],i=e*2-1,a=Math.sqrt(1-(Math.max(0,Math.abs(i)-.72)/.28)**2*.75);return[-n*u*(.8+.2*a),r*d*(.55+.45*a),i*l/2]},{c:`#e9edf0`,r:.35,flip:0});for(let t of[-1,1])for(let n=0;n<10;n++){let r=p[n],i=p[n+1],a=e=>[e[0]*u*.9*t,e[1]*d*.775,t*l/2-t*.01];e.quad(a(r),a(i),[0,0,t*l/2-t*.01],[0,0,t*l/2-t*.01],{c:`#d5dade`,r:.5})}for(let t of[-1,1]){e.box(.03,.42,l*.7,t*u*1.004,.22,0,{c:i,r:.4});for(let n=0;n<5;n++)e.box(.03,.05,1.2,t*u*.985,.95+n*.07-.2,-l*.16,{c:`#6d747b`})}e.box(u*2-.1,.06,l-.2,0,-.03,0,{c:`#5d646b`,r:.7}),e.pillow(u*1.35,l*.84,.34,0,d*.98,0,7),e.pop();for(let t of n?[-3.4,2.2]:[0])e.box(.9,5.6,.7,0,-1,f+t,{c:`#8f979e`,r:.5,m:.3}),e.box(1.4,.5,1.2,0,-.15,f+t,{c:`#b7b4ae`,l:gb.STONE});for(let t of[-1,1])e.box(.16,.7,.16,t*(u-.4),4.4,f,o);e.at(t+3.7,0,r?1.5:-1,-Math.PI/2);let m=2.3;d8(e.at(-1.2,0,1.1),2.4,m,{id:61,stone:.2,bay:2.4,pat:[`w`],c:`#8d5f3a`}),e.pop();for(let[t,n,r,i,a]of[[1.2,1.1,Math.PI/2,2.2,`n`],[1.2,-1.1,Math.PI,2.4,`d`],[-1.2,-1.1,-Math.PI/2,2.2,`n`]])e.at(t,0,n,r),d8(e,i,m,{id:62+i,stone:.2,bay:9,pat:[`n`],c:`#8d5f3a`}),e.pop();e.at(0,m,0),u8(e,2.4,1.1,.7,{ov:.45,oe:.4,snow:.3,res:.3,seed:12,ice:.3}),e.pop(),e.pop(),e.box(.35,1.1,.3,t+1.35,0,r?1:-1.4,{c:`#d6a21f`,r:.5}),e.box(.3,.5,.06,t+1.35,1.1,r?1:-1.4,i8),e.cyl(.05,.05,.08,t+1.27,1.6,r?1:-1.4,{c:`#ff3b2a`,l:gb.LAMP}),e.cyl(.05,.05,.08,t+1.43,1.6,r?1:-1.4,{c:`#3bff6a`,l:gb.LAMP})}function ax(e){let t={c:`#6f767c`,r:.5,m:.5};e.cyl(.085,.15,9,0,0,0,t,10),e.box(1.5,.09,.09,0,8.95,0,t);for(let t of[-1,1])e.at(t*.62,9,0,0,.5),e.box(.5,.16,.4,0,0,0,{c:`#33383d`,r:.5}),e.box(.42,.02,.32,0,-.02,0,{c:`#fff0d0`,l:gb.LAMP}),e.pop();return e.cyl(.3,.33,1.6,0,.05,0,{c:`#e0641e`,l:gb.RUBBER,r:.7},12),e.geom(new dp(.9,12,6,0,7,0,1.2).scale(1,.25,1),{c:`#f4f8ff`,l:gb.SNOW}),e}function ox(e){e.cyl(.09,.12,4.6,0,0,0,{c:`#7c848b`,r:.45,m:.5},10),e.box(.5,.35,.5,0,4.4,0,{c:`#4a5057`}),e.at(0,5.3,0,0,-.55),e.at(0,0,0,0,Math.PI/2).geom(new xu(.46,.4,1.15,22,1,!0),{c:`#e8b72c`,r:.45}).geom(new xu(.4,.43,1.14,22,1,!0).scale(-1,1,1),i8).pop(),e.at(0,0,-.56).geom(new fp(.47,.055,8,24),{c:`#c9ced3`,r:.3,m:.7}).pop(),e.cyl(.12,.12,.1,0,-.05,.1,i8);for(let t=0;t<5;t++)e.at(0,0,.1,0,0,t*1.257).box(.1,.38,.03,0,.05,0,{c:`#30353a`}).pop();return e.pop(),e}var sx=(e,t=.8,n=0,r={})=>new wp({color:e,roughness:t,metalness:n,...r});function cx(e,t=``,n={}){return m6(1024,n.h||300,(r,i,a)=>{let o=n.fg||`#f6f1e4`;r.fillStyle=n.bg||`#1d3f31`,r.fillRect(0,0,i,a);for(let e=0;e<260;e++)r.fillStyle=`rgba(${e%2?`255,255,255`:`0,0,0`},.022)`,r.fillRect(Math.random()*i,Math.random()*a,40+Math.random()*260,1+Math.random()*3);r.strokeStyle=o,r.lineWidth=9,r.beginPath(),r.roundRect(20,20,i-40,a-40,24),r.stroke(),r.fillStyle=`rgba(210,215,220,.9)`;for(let e of[44,i-44])for(let t of[44,a-44])r.beginPath(),r.arc(e,t,7,0,7),r.fill();let s=60;if(n.sym){r.save(),r.translate(150,a/2);let e=Math.min(1,a/300);r.scale(e,e),r.lineWidth=9,r.strokeStyle=`#fff`,n.sym===`green`?(r.fillStyle=`#2fa34e`,r.beginPath(),r.arc(0,0,74,0,7),r.fill(),r.stroke()):n.sym===`blue`?(r.fillStyle=`#1f6fd0`,r.fillRect(-64,-64,128,128),r.strokeRect(-64,-64,128,128)):(r.save(),r.translate(0,0),r.rotate(Math.PI/4),r.fillStyle=`#0c0d10`,r.fillRect(-52,-52,104,104),r.strokeRect(-52,-52,104,104),r.restore()),r.restore(),s=262}r.fillStyle=o,r.textBaseline=`middle`,r.font=`800 ${t?104:128}px Archivo, Arial`,r.textAlign=n.sym?`left`:`center`;let c=n.sym?s:i/2;r.fillText(e,c,t?a*.4:a*.53,i-s-60),t&&(r.font=`600 50px Archivo, Arial`,r.fillText(t,c,a*.74,i-s-60))})}function lx(e,t){let n={lifts:{},tick:[],cheer:0},r=e=>Math.min(...e.map(e=>t.height(e[0],e[1]))),i=(e,n)=>t.height(e,n),a=n.kit=bb(),o=n.wall=xb(),c=new U,l=new gn,u=Z(0,1,0),d=Z(1,1,1),f=(t,r=1e9)=>{let i=new mi,s=new K(t.geometry(),a);if(s.castShadow=s.receiveShadow=!0,i.add(s),t.gl.I.length){let e=new K(t.glassGeometry(),o);e.receiveShadow=!0,i.add(e)}if(s.geometry.computeBoundingSphere(),i.traverse(e=>{e.matrixAutoUpdate=!1}),e.add(i),r<1e9){let e=s.geometry.boundingSphere.center;n.tick.push((t,n)=>{i.visible=n.position.distanceToSquared(e)<r*r})}return i},p=(t,r,i,o=0)=>{let s=new ml(t.geometry(),a,r.length);if(r.forEach((e,t)=>s.setMatrixAt(t,i(e))),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,e.add(s),o){let e=r.map((e,t)=>(s.getMatrixAt(t,c),{m:c.clone(),p:Z().setFromMatrixPosition(c)})),t=0;n.tick.push((n,r)=>{if(t++%20)return;let i=0;for(let t of e)r.position.distanceToSquared(t.p)<o*o&&s.setMatrixAt(i++,t.m);s.count=i,s.instanceMatrix.needsUpdate=!0})}return s},m=(e,t,n,r=!1)=>{let a=[],o=[],s=e.length;e.forEach((c,l)=>{let u=e[r?(l+s-1)%s:Math.max(0,l-1)],d=e[r?(l+1)%s:Math.min(s-1,l+1)],f=Math.hypot(d[0]-u[0],d[1]-u[1])||1,p=(d[1]-u[1])/f,m=-(d[0]-u[0])/f;for(let e=0;e<=7;e++){let r=e/7,o=n*(.75+mb(l*.31,5,2)*.5),u=c[0]+p*r*o,d=c[1]+m*r*o;a.push(u,i(u,d)-.06+t(l/(s-1),l)*(typeof t.shape==`function`?t.shape(r):1-pb(0,1,r))*(.8+mb(u*1.7,d*1.7,4)*.4),d)}if(l||r){let e=l*8,t=(l?l-1:s-1)*8;for(let n=0;n<7;n++)o.push(t+n,e+n,t+n+1,e+n,e+n+1,t+n+1)}});let c=new bo;c.setAttribute(`position`,new G(a,3)),c.setIndex(o),c.computeVertexNormals();let l=c.attributes.normal,u=0;for(let e=0;e<l.count;e++)u+=l.getY(e);if(u<0){for(let e=0;e<o.length;e+=3)[o[e],o[e+1]]=[o[e+1],o[e]];c.setIndex(o),c.computeVertexNormals()}return c},h=[],g=(e,t,n=.7)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1]),i=Math.max(2,Math.ceil(r/n));return Array.from({length:i+1},(n,r)=>[e[0]+(t[0]-e[0])*r/i,e[1]+(t[1]-e[1])*r/i])},_=(e,t,n)=>{let r=m8(e).map(e=>[e.x,e.z]);for(let e=0;e<4;e++){let i=r[e],a=r[(e+1)%4],o=g(i,a),s=e===0?.35:1,c=m(o,(n,r)=>t*s*(.25+mb(r*.16,e*9,6)*1.1),n);h.push(c)}},v=(t,n,r)=>{let i=new K(new up(1,1),sx(`#fff`,.75,0,{map:cx(t,n,r)}));return i.receiveShadow=!0,e.add(i),i},y=9;for(let e of t.buildings){let t=r(e.pts),a=e.pts,o=new Sb,s;if(y++,e.name===`Valley Lodge`)w8(o,i,t,v),f(o),n.lodge=Z(20,t,2),_([[5,-24],[75,-52],[82,-32],[12,-5]],.55,2.2),_([[-20,-5],[-11,-26],[14,-20],[5,4]],.5,2.2);else{for(let e=0;e<90;e+=5){let t=Math.cos(e*.01745),n=Math.sin(e*.01745),r=a.map(e=>e[0]*t+e[1]*n),i=a.map(e=>-e[0]*n+e[1]*t),o=[Math.min(...r),Math.max(...r),Math.min(...i),Math.max(...i)],c=(o[1]-o[0])*(o[3]-o[2]);(!s||c<s.A)&&(s={A:c,q:[[0,2],[1,2],[1,3],[0,3]].map(([e,r])=>[o[e]*t-o[r]*n,o[e]*n+o[r]*t])})}if(s.A>400?E8(o,s.q,8,5,t,y):T8(o,s.q,t,{id:y,c:[`#9a6a42`,`#7d5a3e`,`#8a4a36`][y%3],pat:s.A>150?[`w`,`d`,`w`,`n`]:[`d`,`n`]}),f(o,900),_(s.q,.5,1.8),/First Aid|Patrol/.test(e.name||``)){let n=m8(s.q),r=n[1].clone().sub(n[0]),i=Z(-r.z,0,r.x).normalize(),a=v(/Patrol/.test(e.name)?`SKI PATROL`:/Warming/.test(e.name)?`WARMING HUT`:`FIRST AID`,/Warming/.test(e.name)?`FIRST AID`:``,{bg:`#b3261e`,h:260});a.scale.set(3,.76,1),a.position.copy(n[0]).lerp(n[1],.5).addScaledVector(i,.74),a.position.y=t+3.32,a.rotation.y=Math.atan2(i.x,i.z)}}}let b=sx(`#30353a`,.5,.6),x=[],S=[],C=2.7,w=ex(new Sb,!0).geometry(),E=ex(new Sb,!1).geometry(),D=tx(new Sb).geometry(),O={"Main Street Express":`#c8372d`,"Challenge Express":`#1f5fa8`,"Comet Quad":`#e2872a`},k=e=>{let t=e.length,n=[],r=[],i=[],a=Z(),o=Z(),s=Z();e.forEach((c,l)=>{a.subVectors(e[Math.min(t-1,l+1)],e[Math.max(0,l-1)]).normalize(),o.crossVectors(a,u).normalize(),s.crossVectors(o,a);for(let e=0;e<4;e++){let t=e/4*6.283,a=o.clone().multiplyScalar(Math.cos(t)).addScaledVector(s,Math.sin(t));if(n.push(c.x+a.x*.024,c.y+a.y*.024,c.z+a.z*.024),r.push(a.x,a.y,a.z),l){let t=(l-1)*4+e,n=(l-1)*4+(e+1)%4;i.push(t,t+4,n,n,t+4,n+4)}}});let c=new bo;return c.setAttribute(`position`,new G(n,3)),c.setAttribute(`normal`,new G(r,3)),c.setIndex(i),c},A=n.riders={near:[],far:[]},j=[[[-.65,0],[0,1]],[[-.62,2],[.62,3]],[[-.66,4],[0,5],[.66,6]],[[0,7],[.64,8]],[[.05,9]],[[-.65,10],[.02,11],[.65,12]]],ee=Z();n.tick.push((e,t)=>{t.getWorldDirection(ee);for(let e of[...A.near,...A.far])e.count=0});let M=[],N=[],te=[],P=new Sb;for(let r of t.lifts)if(r.kind===`chair_lift`){let o=r.pts,s=o.length,p=o[0],m=o[s-1],h=Math.hypot(m[0]-p[0],m[1]-p[1]),g=[(m[0]-p[0])/h,(m[1]-p[1])/h],_=[-g[1],g[0]],v=[];o.forEach((e,n)=>{let i=n===0||n===s-1?4.05:n===1||n===s-2?6.2:9.5,a=t.height(...e);v.push(Z(e[0],a+i,e[1])),n&&n<s-1&&(x.push([e[0],a-1,e[1],i-.6,r.name.length%2]),S.push([e[0],a+i,e[1],Math.atan2(g[0],-g[1])]))});let y=[],b=[0];for(let e=0;e<s-1;e++){let t=v[e],n=v[e+1],r=t.distanceTo(n);for(let e=0;e<12;e++){let i=e/12;y.push(t.clone().lerp(n,i).add(Z(0,-4*i*(1-i)*r*.022,0)))}}y.push(v[s-1]);{let e=[...y],n=e.map((n,r)=>{let i=Math.min(n.distanceTo(e[0]),n.distanceTo(e.at(-1)));return Math.max(...[-2.7,0,C].map(e=>t.height(n.x+_[0]*e,n.z+_[1]*e)))+4.05+Math.min(1.2,i*.05)});for(let e=1;e<y.length-1;e++)y[e].y=Math.max(y[e].y,n[e]);for(let e=0;e<40;e++)for(let e=1;e<y.length-1;e++){let t=(y[e-1].y+y[e+1].y)/2;y[e].y<t-.9&&(y[e].y=t-.9)}}for(let e=1;e<y.length;e++)b.push(b[e-1]+y[e].distanceTo(y[e-1]));let T=b.at(-1),P=(e,t,n=Z())=>{e=Math.max(0,Math.min(T-.01,e));let r=0,i=b.length-1;for(;i-r>1;){let t=r+i>>1;b[t]<=e?r=t:i=t}return n.copy(y[r]).lerp(y[i],(e-b[r])/(b[i]-b[r])).add(Z(_[0]*C*t,0,_[1]*C*t))};for(let e of[1,-1]){let t=y.map(t=>t.clone().add(Z(_[0]*C*e,0,_[1]*C*e)));N.push(k(t)),te.push(t)}let F=Math.floor(2*T/17),ne=Math.atan2(g[0],-g[1]),re=(t,n)=>{let r=new ml(t,a,n);return r.frustumCulled=!1,r.count=0,r.receiveShadow=!0,e.add(r),r},ie=re(w,26),ae=re(D,26),I=re(E,F);ie.castShadow=ae.castShadow=!0;let oe=n.lifts[r.name]={name:r.name,T,at:P,yaw:ne,nc:F,im:I,off:0,speed:2.6,d:g,r:_,bottom:p,top:m,rider:-1,skip:0,clear:1,load:e=>J(e*7+3,r.name.length*5+1)<.36?J(e,r.name.length+40)*j.length|0:-1,chair(e){return(e*2*T/F+this.off)%(2*T)}},L=Z(),se=new gn,ce=Z(1,0,0),le=Z(),ue=Z((p[0]+m[0])/2,(v[0].y+v[s-1].y)/2,(p[1]+m[1])/2);n.tick.push((e,t)=>{oe.off=(oe.off+oe.speed*e)%(2*T);let n=t.position.distanceTo(ue)<T/2+1500;if(ie.visible=ae.visible=I.visible=n,!n)return;let r=0,i=0;for(let e=0;e<F;e++){let n=oe.chair(e),a=n<T,o=a?n:2*T-n;if(P(o,a?1:-1,L),l.setFromAxisAngle(u,-(a?ne:ne+Math.PI)),c.compose(L,l,d),r<26&&t.position.distanceToSquared(L)<4900){ie.setMatrixAt(r,c);let e=a?pb(16,30,o)*(1-pb(T-26,T-12,o)):0;le.set(0,-2.45,.49).applyMatrix4(c),se.setFromAxisAngle(ce,(1-e)*2.25),c.compose(le,l.multiply(se),d),ae.setMatrixAt(r++,c)}else I.setMatrixAt(i++,c);if(a&&o>1&&o<T-2){let n=oe.load(e),r=Math.abs(e-oe.skip),i=t.position.distanceToSquared(L);if(n>=0&&Math.min(r,F-r)>oe.clear&&i<122500&&(i<1100||(L.x-t.position.x)*ee.x+(L.y-t.position.y)*ee.y+(L.z-t.position.z)*ee.z>0)){let e=(i<1100?A.near:A.far)[n];e&&e.count<64&&(l.setFromAxisAngle(u,-ne),e.setMatrixAt(e.count++,c.compose(L,l,d)))}}}ie.count=ae.count=r,I.count=i,ie.instanceMatrix.needsUpdate=ae.instanceMatrix.needsUpdate=I.instanceMatrix.needsUpdate=!0});let de=/Express/.test(r.name);for(let[e,t]of[[p,0],[m,1]]){let n=new Sb;n.at(e[0],i(...e),e[1],-ne),ix(n,C,de,t,O[r.name]||`#2b5ea8`,r.name),n.pop(),f(n,700);let a=C+(t?1.9:3.9),o=[e[0]+_[0]*a+g[0]*(t?-7:5),e[1]+_[1]*a+g[1]*(t?-7:5)];t?M.push([cx(`UNLOAD HERE`,`KEEP TIPS UP`,{bg:`#e2a52b`,fg:`#17130a`,h:340}),o[0],o[1],ne,1.7,.56,1.75]):M.push([cx(`LOAD HERE`,r.name.toUpperCase(),{bg:`#f3efe4`,fg:`#17202a`,h:340}),o[0],o[1],ne,1.7,.56,1.75])}}else if(/carpet|drag/.test(r.kind)){let e=r.pts,t=e[0],n=e.at(-1),a=Math.hypot(n[0]-t[0],n[1]-t[1]),o=(n[0]-t[0])/a,s=(n[1]-t[1])/a,c=Math.ceil(a/2.5),l=P,u=/carpet/.test(r.kind),d=e=>[t[0]+o*e,t[1]+s*e],f=Math.atan2(o,-s),p=.42,_={c:`#b4bbc1`,r:.5,m:.45};if(!u){te.push([Z(t[0],i(...t)+2.6,t[1]),Z(n[0],i(...n)+2.6,n[1])]),N.push(k(te.at(-1)));continue}let v=(e,t,n)=>{let r=d(e),a=r[0]-s*t,c=r[1]+o*t;return[a,i(...r)+n,c]};for(let e=0;e<c;e++){let t=a*e/c,n=a*(e+1)/c;l.quad(v(t,-.42,.13),v(t,p,.13),v(n,p,.13),v(n,-.42,.13),{c:`#33373c`,l:gb.RUBBER,r:.8,turn:0,off:[0,t]});for(let e of[-1,1]){let r=v(t,e*.55,.17),i=v(n,e*.55,.17),a=v(n,e*p,.17),o=v(t,e*p,.17);e<0?l.quad(r,o,a,i,_):l.quad(o,r,i,a,_);let s=v(t,e*p,0),c=v(n,e*p,0);e<0?l.quad(o,s,c,a,_):l.quad(s,o,a,c,_)}}for(let[e,t]of[[-.5,1],[a+.5,-1]]){let n=d(e);l.at(n[0],i(...n),n[1],-f),l.box(1.5,.32,1.3,0,-.12,0,{c:`#4f575e`,r:.6,m:.2}),l.box(.88,.03,.96,0,.2,-t*.16,{c:`#e2b02b`,r:.7}),l.box(.34,1.05,.3,.95,0,0,{c:`#d6a21f`,r:.5}),l.cyl(.055,.055,.07,.95,1.05,0,{c:`#d02a20`,r:.4}),l.pillow(1.5,.34,.1,0,.19,t*.48,3),l.pop()}for(let e of[-1,1]){let t=(t,n)=>(.42+mb(n*.22,e*3,8)*.34)*pb(0,.03,t)*pb(1,.97,t);t.shape=e=>pb(0,.22,e)*(1-pb(.3,1,e));let n=g(d(0),d(a),1.1).map(t=>[t[0]-s*e*.52,t[1]+o*e*.52]);e>0&&n.reverse(),h.push(m(n,t,2.3))}}f(P);{let t=new K(v3(N),b);t.castShadow=!1,e.add(t);let n=te.flatMap(e=>e.slice(1).flatMap((t,n)=>[e[n],t])),r=new ou(new bo().setFromPoints(n),new xl({color:3817542,transparent:!0,opacity:.55}));e.add(r)}n.towers=x,p(new Sb().cyl(.29,.44,1,0,0,0,{c:`#a7afb6`,r:.42,m:.5},16),x,e=>c.compose(Z(e[0],e[1],e[2]),l.identity(),Z(1,e[3],1))),p(nx(new Sb,C),S,e=>c.compose(Z(e[0],e[1],e[2]),l.setFromAxisAngle(u,-e[3]),d),500),p(rx(new Sb,1),x,e=>c.compose(Z(e[0],e[1]+1,e[2]),l.identity(),d),300);let F=n.lamps=[],ne=(e,n)=>{F.some(t=>(t[0]-e)**2+(t[2]-n)**2<900)||F.push([e,t.height(e,n),n])},re=(e,n)=>{let r=4;for(;r<30&&t.sdf(e.x-e.dz*n*r,e.z+e.dx*n*r)>-.5;)r++;return[e.x-e.dz*n*r,e.z+e.dx*n*r]};n.edge=re;for(let e of[t.routes.school,t.routes.grad])for(let t=12,n=0;t<e.len;t+=40,n++)ne(...re(e.at(t),n%2?1:-1));for(let e of t.trails)if(!/Free|Shot|Scol|Chute|Conn/.test(e.name)){let t=0,n=1;for(let r=1;r<e.pts.length;r++){let i=e.pts[r-1],a=e.pts[r],o=Math.hypot(a[0]-i[0],a[1]-i[1]);for(let e=55-t;e<o;e+=55)ne(...re({x:i[0]+(a[0]-i[0])*e/o,z:i[1]+(a[1]-i[1])*e/o,dx:(a[0]-i[0])/o,dz:(a[1]-i[1])/o},n)),n=-n;t=(t+o)%55}}[[-14,12],[25,14],[50,0],[95,5]].forEach(e=>ne(...e));let ie=1024,ae=new Float32Array(ie*ie*3),I=[[14,4],[22,1],[30,-2.5],[37,-5],[44,-7],[51,-10],[58,-12.5],[66,-16],[74,-19],[-14,5],[-6,8],[1,11],[1,123],[2.5,100]].map(e=>[e[0],0,e[1],.3]);for(let e of[...F,...I]){let n=(e[0]-t.x0)/t.size*ie,r=(e[2]-t.z0)/t.size*ie,i=J(e[0]|0,3)<.75?[1,.8,.52]:[.78,.9,1];for(let t=-16;t<=16;t++)for(let a=-16;a<=16;a++){let o=Math.round(n+a),s=Math.round(r+t);if(o<0||s<0||o>=ie||s>=ie)continue;let c=((o-n)**2+(s-r)**2)*6.25*(e[3]?2.5:1),l=(e[3]||1)*1.5/(1+c/95)**1.5*Math.max(0,1-c/1600);for(let e=0;e<3;e++)ae[(s*ie+o)*3+e]+=l*i[e]}}let oe=new Uint8Array(ie*ie*4);for(let e=0;e<ie*ie;e++)for(let t=0;t<3;t++)oe[e*4+t]=Math.min(255,ae[e*3+t]*130);let L=new nl(oe,ie,ie,T);L.magFilter=L.minFilter=s,L.needsUpdate=!0,b2.uLamps.value=L,p(ax(new Sb),F,e=>c.makeTranslation(...e),420);let se=new bo;se.setAttribute(`position`,new G(F.flatMap(e=>[e[0],e[1]+9,e[2]]),3));let ce=n.lampPts=new fu(se,new su({size:9,map:n.halo=m6(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.1,`rgba(255,240,210,.95)`),t.addColorStop(.25,`rgba(255,215,150,.30)`),t.addColorStop(1,`rgba(255,190,110,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,blending:2,color:`#ffe2b0`,fog:!1}));ce.frustumCulled=!1,e.add(ce);let le={},ue=(t,n,r,o,s=2.6,c=.78,l=1.9)=>{let u=new mi;u.position.set(n,i(n,r),r),u.rotation.y=-o;let d=[s,c,l].join(),f=new K(le[d]??=(()=>{let e=new Sb,t={c:`#6b4a30`,l:gb.BEAM};e.box(s+.1,c+.1,.06,0,l-c/2-.05,-.012,t);for(let n of[-1,1])e.box(.12,l+c/2+.75,.12,n*s*.4,-.5,-.1,t);return e.pillow(s+.16,.15,.12,0,l+c/2+.05,-.02,s*7),e.geom(new dp(.9,12,6,0,7,0,1.2).scale(s*.55,.22,.7).translate(0,-.03,-.1),{c:`#f4f8ff`,l:gb.SNOW}),e.geometry()})(),a);f.castShadow=f.receiveShadow=!0;let p=new K(new up(s,c),sx(`#fff`,.7,0,{map:t}));return p.position.set(0,l,.021),p.receiveShadow=!0,u.add(f,p),e.add(u),u};n.sign=ue;let de=(e,t=260)=>(n.tick.push((n,r)=>{e.visible=r.position.distanceToSquared(e.position)<t*t}),e);for(let e of M)de(ue(...e),160);let fe={novice:`green`,easy:`green`,intermediate:`blue`};for(let e of t.trails){if(!e.name||e.name===`School Hill`)continue;let t=e.pts,n=i(...t[0])>i(...t.at(-1))?t:[...t].reverse(),r=n[0],a=n[1],o=Math.hypot(a[0]-r[0],a[1]-r[1]),s={x:r[0]+(a[0]-r[0])/o*9,z:r[1]+(a[1]-r[1])/o*9,dx:(a[0]-r[0])/o,dz:(a[1]-r[1])/o},c=re(s,1),l=.82;de(ue(cx(e.name,``,{sym:fe[e.diff]||`black`}),s.x+(c[0]-s.x)*l,s.z+(c[1]-s.z)*l,Math.atan2(s.dx,-s.dz)))}let pe=(e,t,n,r=.8)=>{let i=e.at(t),a=re(i,n);return{x:i.x+(a[0]-i.x)*r,z:i.z+(a[1]-i.z)*r,yaw:i.yaw}},me=m6(1024,256,(e,t,n)=>{e.fillStyle=`#ff6a13`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(120,30,0,.10)`;for(let r=0;r<60;r++)e.fillRect(Math.random()*t,0,2+Math.random()*8,n);e.fillStyle=`#16120e`,e.font=`900 190px Archivo, Arial`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`SLOW`,t/2,n*.54),e.strokeStyle=`#16120e`,e.lineWidth=6,e.strokeRect(14,14,t-28,n-28)}),he=[],ge=new Sb,_e=t.routes.school,ve=t.routes.grad;for(let[e,t,n,r]of[[_e,_e.len-60,1,.72],[_e,_e.len-60,-1,.72],[_e,_e.len-215,1,.8],[ve,ve.len-95,1,.7],[ve,ve.len-95,-1,.7],[ve,ve.len-420,1,.8],[ve,ve.len-900,-1,.8]]){let a=pe(e,t,n,r),o=3.6,s=.9,c=new up(o,s,24,6),l=c.attributes.position;for(let e=0;e<l.count;e++){let n=l.getX(e)/o+.5,r=l.getY(e)/s+.5,i=4*n*(1-n);l.setY(e,l.getY(e)-i*.07*(.4+r)),l.setZ(e,Math.sin(n*9+t)*.05*i+i*.16*(1-Math.abs(r-.5)))}c.computeVertexNormals(),c.rotateY(-a.yaw).translate(a.x,i(a.x,a.z)+1.25,a.z),he.push(c);for(let e of[-1,1]){let t=a.x+Math.cos(a.yaw)*e*o/2,n=a.z+Math.sin(a.yaw)*e*o/2;ge.cyl(.022,.022,2.2,t,i(t,n)-.3,n,{c:`#e8602a`,r:.5},8)}}let ye=new K(v3(he),sx(`#fff`,.7,0,{map:me,side:2}));ye.castShadow=ye.receiveShadow=!0,e.add(ye);{let e=pe(_e,_e.len-235,1,.86);de(ue(cx(`Learning Area`,`SLOW SKIING ONLY`,{bg:`#1f5fa8`,h:320}),e.x,e.z,e.yaw,2.6,.82));let t=pe(ve,ve.len-380,-1,.84);de(ue(cx(`Family Zone`,`SLOW DOWN. PEOPLE BELOW HAVE THE RIGHT OF WAY`,{bg:`#e2a52b`,fg:`#17130a`,h:340}),t.x,t.z,t.yaw,2.9,.96))}for(let[e,t,n,r]of[[-9.5,15,.3,21],[-15,12.5,.25,22],[13,103,1.5,23],[3.5,124.5,.16,24]])S8(ge,e,i(e,t),t,n,3.4,r,.6);for(let[e,t,n,r]of[[-3.5,13,.5,1],[-6.8,17.6,-.3,3],[15,118,.4,2],[15.6,113.4,.2,6]])b8(ge,e,i(e,t),t,n,r);for(let e of Object.values(n.lifts))if(/Triple|Main/.test(e.name))for(let t of[-1,1]){let n;for(let r=0;r<6;r++){let a=-7-r*2.6,o=e.bottom[0]+e.d[0]*a+e.r[0]*(C+t*1.9),s=e.bottom[1]+e.d[1]*a+e.r[1]*(C+t*1.9),c=i(o,s);if(ge.cyl(.025,.025,1.35,o,c-.25,s,{c:`#1f5fa8`,r:.5},7),n){for(let e=0;e<6;e++){let t=e=>[n[0]+(o-n[0])*e,n[1]+(c-n[1])*e+1-4*e*(1-e)*.13,n[2]+(s-n[2])*e];ge.rod(t(e/6),t((e+1)/6),.008,{c:`#e2672a`,r:.7},4)}let e=[(n[0]+o)/2,(n[1]+c)/2+.86,(n[2]+s)/2],t={c:`#e2672a`,r:.7};ge.quad([e[0]-.12,e[1],e[2]],[e[0]+.12,e[1],e[2]],[e[0],e[1]-.26,e[2]],[e[0],e[1]-.26,e[2]],t),ge.quad([e[0]+.12,e[1],e[2]],[e[0]-.12,e[1],e[2]],[e[0],e[1]-.26,e[2]],[e[0],e[1]-.26,e[2]],t)}n=[o,c,s]}}f(ge);{let n=new K(v3(h),t.material);n.receiveShadow=!0,e.add(n)}let be=[];for(let e=60;e<t.routes.grad.len-200;e+=150){let n=t.routes.grad.at(e),r=re(n,(e/150|0)%2?-1:1);be.push([r[0],t.height(...r),r[1],n.yaw])}p(ox(new Sb),be,e=>c.compose(Z(e[0],e[1],e[2]),l.setFromAxisAngle(u,-e[3]+.8),d),500);let xe=[`#b8322a`,`#1f6b5c`,`#d8932a`,`#4a3f8c`,`#c4587e`,`#2660a0`,`#7f9a35`,`#dcd7ca`,`#33373e`,`#1c2f52`,`#8a2f4a`,`#3f8fa8`],Se=[`#1d2126`,`#38414c`,`#4a3a32`,`#1c2c48`,`#8a7a60`,`#5a6068`],Ce=[`#b5652a`,`#2a5a8a`,`#3a7a5a`,`#8a3a6a`,`#22262c`],we=l6(),Te=(e,t,n=`lo`,r=0)=>{let i=new cb({jacket:xe[(e*5+1)%12],accent:xe[(e*7+4)%12],pants:Se[(e*5+2)%6],helmet:xe[(e*11+8)%12],ski:xe[(e*3+1)%12],skin:[`#e0b294`,`#b9835f`,`#8a5a3c`,`#d9a07c`,`#c79274`][e%5],lens:Ce[e%5],gaiter:xe[(e*3+7)%12],hair:[`#4a2c1a`,`#1d1512`,`#a8793f`,`#6b2f18`][e%4],boot:[`#d9dcdf`,`#23272c`,`#b9402f`,`#e8e6df`][e%4],kind:e%2?`F`:`M`,hairOn:e%2,headK:r?1.22:1,goggles:e%7==3?`up`:`down`});return t.map(e=>i.pose(e).baked(n))};{let t=l6(),r=t.onBeforeCompile;t.customProgramCacheKey=()=>`figRiders`,t.onBeforeCompile=e=>{r(e),e.vertexShader=e.vertexShader.replace(`vWP=(modelMatrix*vec4(transformed,1.)).xyz;`,`vWP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`)};let i=(e,t)=>{let n=e.attributes.position,r=new Map,i=[],a=[],o=[];for(let e=0;e<n.count;e++){let o=Math.round(n.getX(e)/t)+`,`+Math.round(n.getY(e)/t)+`,`+Math.round(n.getZ(e)/t);r.has(o)||(r.set(o,a.length),a.push(e)),i.push(r.get(o))}let s=e.index.array;for(let e=0;e<s.length;e+=3){let t=i[s[e]],n=i[s[e+1]],r=i[s[e+2]];t!==n&&n!==r&&t!==r&&o.push(t,n,r)}let c=new bo;for(let t in e.attributes){let n=e.attributes[t],r=n.itemSize,i=new n.array.constructor(a.length*r);a.forEach((e,t)=>{for(let a=0;a<r;a++)i[t*r+a]=n.array[e*r+a]}),c.setAttribute(t,new ro(i,r,n.normalized))}return c.setIndex(o),c};for(let n of j){let r=v3(n.map(([e,t])=>{let n=t%5==4,r=n?.74:1;return Te(t+2,[{sit:1,look:(J(t,31)-.5)*1.5,headTilt:(J(t,32)-.5)*.35,smile:1}],`xs`,n)[0].scale(r,r,r).translate(e,n?-3.36:-3.5,0)})),a=i(r,.1);for(let[n,i,o]of[[A.near,r,1],[A.far,a,0]]){let r=new ml(i,t,64);r.count=0,r.frustumCulled=!1,r.castShadow=!!o,r.receiveShadow=!0,e.add(r),n.push(r)}}n.tick.push(()=>{for(let e of[...A.near,...A.far])(e.visible=e.count>0)&&(e.instanceMatrix.needsUpdate=!0)})}n.people=[],n.place=(n,r,i,a,o={},s=1)=>{let c=new K(Te(a,[o],`lo`,s<.9)[0],we);return c.position.set(n,t.height(n,r),r),c.rotation.y=-i,c.scale.setScalar(s),c.castShadow=c.receiveShadow=!0,e.add(c),c},n.mk=Te,n.pm=we;{let t=[[14,14,2.6],[15.4,13,-2],[28,6,2.9],[30,7.5,-1.2],[47,2,3.4],[-9,22,1],[-7.5,23,-2.2],[60,-2,2.8],[20,30,3.1],[-25,60,0],[90,30,2.5],[4,19,1.2],[5.6,18.2,-1.9],[5.2,20.4,-.4],[36,13,-.6],[-12,14.6,2.2]],r={};t.forEach((e,t)=>{let n=t%3==1,a=t>10,o=Te(t,[{lean:(J(t,1)-.5)*.6,wave:t%6==0?1+t:0,noSkis:+!!a,look:J(t,4)-.5,headTilt:(J(t,6)-.5)*.3,back:J(t,7)*.4,smile:1}],`lo`,n)[0],s=n?.7:.95+J(t,9)*.1;o.applyMatrix4(c.compose(Z(e[0],i(e[0],e[1]),e[1]),l.setFromAxisAngle(u,-e[2]),Z(s,s,s))),(r[e[1]>40||e[0]>55?`b`:`a`]??=[]).push(o)});for(let t of Object.values(r)){let r=new K(v3(t),we);r.castShadow=r.receiveShadow=!0,e.add(r),n.people.push(r)}}let Ee=[{lean:-.8,wedge:.25,sink:.15,edge:-.5},{sink:.05,wedge:.2},{lean:.8,wedge:.25,sink:.15,edge:.5}];n.movers=[];for(let r=0;r<12;r++){let i=r%4==2,a=Te(r+3,Ee,`lo`,i),o=Te(r+3,Ee,`xs`,i),s=new K(a[1],we);s.castShadow=s.receiveShadow=!0,s.scale.setScalar(i?.7:1),e.add(s);let c=r<5?t.routes.school:t.routes.grad;n.movers.push({e:s,gs:a,xs:o,r:c,s:J(r,77)*c.len,v:3.2+J(r,8)*4,amp:3+J(r,6)*4,w:.05+J(r,5)*.04,ph:r*2,side:(J(r,4)-.5)*5})}return n.tick.push((e,r,i)=>{for(let a of n.movers){a.s+=a.v*e,a.s>a.r.len-5&&(a.s=2);let o=a.s*a.w*6.28*.5+a.ph,s=a.r.at(a.s),c=a.side+Math.sin(o)*a.amp,l=a.r.off(a.s,c),u=0;if(i&&a.r===i.route){let e=Math.hypot(l.x-i.x,l.z-i.z);if(e>26)a.way=0;else if(e<18){a.way||=c>=i.side?1:-1;let e=(c-i.side)*a.way;e<5.5&&(u=(5.5-e)*a.way)}}a.dod=(a.dod||0)+(u-(a.dod||0))*Math.min(1,e*2.2);let d=a.r.off(a.s,c+a.dod),f=t.height(d.x,d.z),p=Math.cos(o);a.e.position.set(d.x,f,d.z),a.e.rotation.y=-(s.yaw+Math.atan(p*a.amp*a.w*3.14)),a.e.visible=!n.hideMovers&&!(i&&!i.chair&&Math.hypot(d.x-i.x,d.z-i.z)<2.2)&&r.position.distanceToSquared(a.e.position)<16e4;let m=(r.position.distanceToSquared(a.e.position)<700?a.gs:a.xs)[p>.45?0:p<-.45?2:1];a.e.geometry!==m&&(a.e.geometry=m)}}),n}var ux=(e,t,n)=>Math.min(n,Math.max(t,e)),dx=class e{constructor(t,n,r=420){this.m=n,this.n=r,this.i=0,this.seg=0,this.len=0,this.last=null,this.raw=new Float32Array(r*5),this.on=new Uint8Array(r),this.S=new Float32Array(r);let i=this.g=new bo,a=[];for(let e=0;e<r-1;e++)for(let t of[0,2]){let n=e*4+t;a.push(n,n+1,n+4,n+1,n+5,n+4)}this.P=new ro(new Float32Array(r*12),3),this.A=new ro(new Float32Array(r*16),4),this.D=new ro(new Float32Array(r*8),2),i.setAttribute(`position`,this.P),i.setAttribute(`k`,this.A),i.setAttribute(`lat`,this.D),i.setIndex(a),i.setDrawRange(0,0);let o=this.mesh=new K(i,e.mat??=new Sp({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,blending:5,blendSrc:208,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uSnow:b2.uSnow,uBake:b2.uBake,uRect:b2.uRect,uBakeAmt:b2.uBakeAmt,uLocal:b2.uLocal,L:{value:new H(0,1,0)},K:{value:1}},vertexShader:`attribute vec4 k; attribute vec2 lat; varying vec4 v; varying vec2 vl; varying vec3 w; varying float d; void main(){ v=k; vl=lat; w=position; vec4 q=viewMatrix*vec4(position,1.); d=-q.z; gl_Position=projectionMatrix*q; }`,fragmentShader:`varying vec4 v; varying vec2 vl; varying vec3 w; varying float d; uniform sampler2D uSnow,uBake; uniform vec4 uRect; uniform float uBakeAmt,uLocal,K; uniform vec3 L;
      void main(){ float x=v.x, hw=v.y, on=v.w*exp(-d*.022)*smoothstep(95.,70.,d); if(on<.01) discard; float px=length(vec2(dFdx(x),dFdy(x))), fine=smoothstep(.055,.010,px), wide=smoothstep(.06,.15,hw);
        vec4 n1=texture2D(uSnow,vec2(v.z*.55,x*.9+.3)), n2=texture2D(uSnow,vec2(v.z*2.3,x*3.1)), st=texture2D(uSnow,vec2(v.z*.045,x*2.3+.6));
        float ed=hw+(n1.b-.5)*.030*(1.+wide)+(n2.b-.5)*.014, ax=abs(x), sg=sign(x), soft=max(.013,px*.7), rim=.022+.018*wide;
        float in1=1.-smoothstep(ed-soft,ed+soft,ax), wall=exp(-pow(abs(ax-ed)/soft,2.)), berm=exp(-pow(abs(ax-ed-rim*1.5)/(rim+px*.5),2.))*(.45+1.1*n2.b);
        float side=dot(normalize(vl),L.xz)/max(L.y,.22), slope=sg*(berm*.55-wall*.95)*fine+(st.g-.5)*wide*in1*1.5*fine; // which way each wall leans, across the track
        vec4 bk=texture2D(uBake,(w.xz-uRect.xy)*uRect.zw); float lit=K*mix(mix(1.,bk.r*bk.g,uBakeAmt),1.,uLocal);
        float len=clamp(.026*abs(side),0.,.09), shade=in1*(1.-smoothstep(len-soft,len+soft,ed-x*sign(side)))*lit; // the sunward wall shades the floor
        float f=1.+clamp(slope*side*mix(.22,.34,lit),-.26,.14)+berm*.05*fine; f*=1.-in1*mix(.085,.05+.05*st.b,wide); f*=1.-shade*.30; f*=1.-(1.-fine)*in1*.10;
        vec3 c=f*mix(vec3(1.),vec3(.93,.975,1.03),clamp(in1*.6+(1.-f)*1.6,0.,1.)); gl_FragColor=vec4(mix(vec3(1.),c,on)*.5,1.); }`}));o.frustumCulled=!1,t.add(o),o.onBeforeRender=()=>{let n=this.sun??=t.children.find(e=>e.isDirectionalLight&&e.castShadow),r=e.mat.uniforms;if(!n)return;let i=ux(n.intensity*.7,0,1),a=r.L.value.copy(n.position).sub(n.target.position).normalize();if(i<.3){let t=b2.uSun.value,n=Math.hypot(t.x,t.z)||1;a.lerp(e.v.set(t.x/n*.8,.6,t.z/n*.8),1-i/.3).normalize()}r.K.value=i,e.mat.uniformsNeedUpdate=!0}}put(e,t,n,r,i){this.raw.set([t.x,t.z,n.x,n.z,r],e*5),this.on[e]=i}add(e,t,n,r,i=1){let a=this.last,o=a?Math.hypot(e.x-a.x,e.z-a.z):1e9,s=o>3;if(!(!i&&!s&&o<.22)){if(this.i>this.n-4){let e=this.i-60+1;this.raw.copyWithin(0,300),this.on.copyWithin(0,60),this.S.copyWithin(0,60),this.P.array.copyWithin(0,720),this.A.array.copyWithin(0,960),this.D.array.copyWithin(0,480),this.i-=60,this.seg=Math.max(0,this.seg-60);for(let t of[this.P,this.A,this.D])t.clearUpdateRanges(),t.addUpdateRange(0,e*4*t.itemSize),t.needsUpdate=!0}s&&(this.i&&(this.raw.copyWithin(this.i*5,(this.i-1)*5,this.i*5),this.on[this.i]=0,this.S[this.i]=this.S[this.i-1],this.row(this.i++,n)),this.seg=this.i,this.S[this.i]=this.len,this.put(this.i,e,t,r,0),this.row(this.i++,n),this.last={x:e.x,z:e.z}),this.put(this.i,e,t,r,i),this.S[this.i]=this.len+(s?0:o);for(let e=Math.max(this.seg,this.i-6);e<=this.i;e++)this.row(e,n);this.g.setDrawRange(0,this.i*12),!s&&o>=.24&&(this.len+=o,this.last={x:e.x,z:e.z},this.i++)}}mid(e,t){let n=Math.min(5,e-this.seg,this.i-e),r=0,i=0;for(let a=-n;a<=n;a++){let n=Math.exp(-a*a/9);r+=this.raw[(e+a)*5+t]*n,i+=n}return r/i}row(e,t){let n=Math.max(this.seg,e-1),r=Math.min(this.i,e+1),i=.044+ux(this.mid(e,4),0,1)*.13,a=i+.1;for(let o of[0,1]){let s=this.mid(e,o*2),c=this.mid(e,o*2+1),l=this.mid(r,o*2)-this.mid(n,o*2),u=this.mid(r,o*2+1)-this.mid(n,o*2+1),d=Math.hypot(l,u);d>.02?(l/=d,u/=d):(l=Math.sin(t),u=-Math.cos(t));for(let t of[0,1]){let n=t?a:-a,r=s-u*n,d=c+l*n,f=e*4+o*2+t;this.P.array.set([r,this.m.height(r,d)+.014,d],f*3),this.A.array.set([n,i,this.S[e],this.on[e]],f*4),this.D.array.set([-u,l],f*2)}}for(let t of[this.P,this.A,this.D])t.updateRanges.length>40&&(t.clearUpdateRanges(),t.addUpdateRange(0,t.array.length)),t.addUpdateRange(e*4*t.itemSize,4*t.itemSize),t.needsUpdate=!0}clear(){this.i=this.seg=0,this.last=null,this.g.setDrawRange(0,0)}};dx.v=new H;var fx=(e,t)=>{let n=document.createElement(`canvas`);return n.width=n.height=e,t(n.getContext(`2d`),e),new hu(n)},px=(e,t,n,r,i)=>{let a=e.createRadialGradient(t,n,0,t,n,r);for(let[e,t]of i)a.addColorStop(e,t);e.fillStyle=a,e.fillRect(t-r,n-r,r*2,r*2)},mx=()=>fx(64,e=>px(e,32,32,32,[[0,`rgba(255,255,255,1)`],[.4,`rgba(255,255,255,.55)`],[1,`rgba(255,255,255,0)`]])),hx=6.2832,gx=(e=1,t=0)=>t+Math.random()*(e-t),_x=()=>{let e=gx(1,-1),t=gx(hx),n=Math.sqrt(1-e*e);return[Math.cos(t)*n,e,Math.sin(t)*n]},vx={peony:{R:70,k:1.75,g:8,stars:()=>[...Array.from({length:150},()=>({d:_x(),v:gx(1.04,.94),trail:.32,life:gx(2.5,1.9),w:.8,c:0,g:0})),...Array.from({length:56},()=>({d:_x(),v:gx(.5,.42),trail:.26,life:gx(2.1,1.6),w:.74,c:1,g:0}))]},chrys:{R:82,k:1.45,g:9,stars:()=>Array.from({length:170},()=>({d:_x(),v:gx(1.05,.82),trail:.95,life:gx(2.9,2.2),w:.64,c:+(gx()<.25),g:.35}))},willow:{R:80,k:1.05,g:13,stars:()=>Array.from({length:130},()=>{let e=_x();return e[1]=e[1]*.8+.22,{d:e,v:gx(1.02,.72),trail:1.9,life:gx(4.6,3.4),w:.62,c:+(gx()<.2),g:.8}})},ring:{R:74,k:1.75,g:7,stars:()=>[...Array.from({length:76},(e,t)=>({d:[Math.cos(t/76*hx),gx(.02,-.02),Math.sin(t/76*hx)],v:gx(1.02,.98),trail:.4,life:gx(2.5,2.2),w:.74,c:0,g:0})),...Array.from({length:84},()=>({d:_x(),v:gx(.56,.46),trail:.3,life:gx(2.2,1.7),w:.58,c:1,g:0}))]},crackle:{R:72,k:1.6,g:9,pop:1.25,stars:()=>Array.from({length:160},()=>({d:_x(),v:gx(1.05,.6),trail:.6,life:gx(3.1,2.5),w:.56,c:+(gx()<.5),g:.5}))},palm:{R:84,k:1.25,g:12,stars:()=>[...Array.from({length:22},(e,t)=>{let n=t*2.4,r=gx(.75,-.15),i=Math.sqrt(1-r*r);return{d:[Math.cos(n)*i,r,Math.sin(n)*i],v:gx(1.05,.9),trail:1.35,life:gx(3.3,2.8),w:1.15,c:0,g:.55}}),...Array.from({length:60},()=>({d:_x(),v:gx(.4,.3),trail:.25,life:gx(1.9,1.4),w:.5,c:1,g:0}))]}},yx={peony:[[`#ff2234`,`#ffb84a`],[`#2f6bff`,`#bcd4ff`],[`#a838ff`,`#ff7ad0`],[`#1fd860`,`#ffd45a`]],chrys:[[`#ff6a1e`,`#ffcf70`],[`#38b4ff`,`#d8f0ff`],[`#ff2f78`,`#ffb87a`]],willow:[[`#ffa02e`,`#ffd080`]],ring:[[`#38e0c8`,`#ff5a8c`],[`#ff4a3a`,`#7fb4ff`],[`#ffd04a`,`#a060ff`]],crackle:[[`#ffcf70`,`#fff4d8`],[`#ff6a4a`,`#ffe6b0`]],palm:[[`#ffb04a`,`#ff4a5a`],[`#ffc766`,`#58d6ff`]]},bx=[`peony`,`willow`,`ring`,`crackle`,`chrys`,`palm`,`peony`,`willow`,`crackle`,`ring`,`chrys`];function xx(e){let t=[],n=[],r=[],i=[];for(let a of vx[e].stars()){let e=Math.random(),o=t.length/3;for(let i=0;i<=9;i++)for(let o of[-1,1])t.push(a.d[0]*a.v,a.d[1]*a.v,a.d[2]*a.v),n.push((i/9)**1.3,o,e,a.w),r.push(a.trail,a.life,a.c,a.g);for(let e=0;e<9;e++){let t=o+e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}}let a=new bo;return a.setAttribute(`position`,new G(t,3)),a.setAttribute(`a`,new G(n,4)),a.setAttribute(`b`,new G(r,4)),a.setIndex(i),a}var Sx=`attribute vec4 a,b; uniform vec3 o,c0,c1; uniform mat3 rot; uniform float t,R,kd,gr,pop,ph,asp; varying vec3 vc; varying float vs,vh;
  float h(float n){ return fract(sin(n*127.1)*43758.5453); }
  vec3 at(vec3 v,float u){ float e=1.-exp(-kd*u); return o+v*e+vec3(1.3*u,-gr/kd*(u-e/kd),.5*u); }
  void main(){ vec3 v=rot*position*R; float f=a.x, id=a.z, trail=min(b.x,t*.92), u=max(0.,t-f*trail), life=b.y; vec4 p=projectionMatrix*viewMatrix*vec4(at(v,u),1.), q=projectionMatrix*viewMatrix*vec4(at(v,u+.03),1.);
    vec2 s=(q.xy/q.w-p.xy/p.w)*vec2(asp,1.); float l=length(s); s=l>1e-6?s/l:vec2(0.,1.); float w=a.w*mix(1.,.45,f)*projectionMatrix[1][1]/p.w, wm=max(w,2.6*ph), dim=min(1.,w/wm*1.15);
    vec2 off=(vec2(-s.y,s.x)*a.y+s*(f==0.?1.:0.))*wm; p.xy+=off/vec2(asp,1.)*p.w; gl_Position=p; vs=a.y; vh=1.-f;
    float fl=h(id*91.+floor(f*9.)*7.+floor(t*22.+id*9.)), die=1.-smoothstep(life*.55,life,t+f*trail*.35); float br=die*dim*(1.-.72*exp(-t*3.5))*pow(1.-f,1.35)*mix(1.,fl*fl*1.9,b.w*smoothstep(.15,.6,f+t*.12));
    vec3 c=mix(c0,c1,b.z); c=mix(c,vec3(1.,.95,.86),exp(-t*7.)*.6); c=mix(c,c*vec3(1.,.62,.40),smoothstep(life*.45,life,t)*.6);
    if(pop>0.){ float x=t-pop-id*.9, k=step(0.,x)*step(.72,h(id*37.+floor(t*26.)))*step(f,.12)*step(x,1.3); br=br*(1.-.7*step(0.,x))+k*2.6; c=mix(c,vec3(1.,.97,.9),k); }
    vc=c*br; }`,Cx=`varying vec3 vc; varying float vs,vh; void main(){ float r=vs*vs, a=exp(-r*3.2)-.04, k=exp(-r*13.)*vh*vh; gl_FragColor=vec4(max(vec3(0.),vc*a*1.35+dot(vc,vec3(.33))*k*.30),1.); }`,wx=class e{constructor(t,n=2600){this.n=n,this.k=0,this.p=new Float32Array(n*3).fill(-9999),this.v=new Float32Array(n*3),this.c=new Float32Array(n*4),this.s=new Float32Array(n),this.l=new Float32Array(n*3);let r=this.g=new bo;r.setAttribute(`position`,new ro(this.p,3)),r.setAttribute(`c`,new ro(this.c,4)),r.setAttribute(`s`,new ro(this.s,1));let i=new fu(r,new Sp({transparent:!0,depthWrite:!1,uniforms:{m:{value:mx()},h:{value:800}},vertexShader:`attribute vec4 c; attribute float s; varying vec4 vc; uniform float h; void main(){vc=c; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(90.,s*h/max(.3,-v.z));}`,fragmentShader:`uniform sampler2D m; varying vec4 vc; void main(){float a=texture2D(m,gl_PointCoord).a*vc.a; if(a<.01)discard; gl_FragColor=vec4(vc.rgb,a);}`}));i.frustumCulled=!1,this.e=i,t.add(i),this.scene=t,this.flash=new W(0,0,0),this.onBurst=null,this.shot=0;let a=Object.fromEntries(Object.keys(vx).map(e=>[e,xx(e)])),o=fx(128,e=>px(e,64,64,64,[[0,`rgba(255,255,255,1)`],[.06,`rgba(255,255,255,.62)`],[.2,`rgba(255,255,255,.22)`],[.5,`rgba(255,255,255,.06)`],[1,`rgba(255,255,255,0)`]])),s=fx(128,e=>{for(let t=0;t<46;t++){let t=gx(hx),n=Math.sqrt(gx())*34,r=gx(26,12);px(e,64+Math.cos(t)*n,64+Math.sin(t)*n,r,[[0,`rgba(255,255,255,.11)`],[1,`rgba(255,255,255,0)`]])}});this.shells=Array.from({length:18},()=>{let n={o:{value:new H},c0:{value:new W},c1:{value:new W},rot:{value:new yn},t:{value:0},R:{value:50},kd:{value:1.6},gr:{value:8},pop:{value:0},ph:{value:1/810},asp:{value:1.7}},r={transparent:!0,depthWrite:!1,blending:2,fog:!1,toneMapped:!1},i=new K(a.peony,new Sp({uniforms:n,vertexShader:Sx,fragmentShader:Cx,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}));i.onBeforeRender=t=>{t.getDrawingBufferSize(e.v2),n.ph.value=1/e.v2.y,n.asp.value=e.v2.x/e.v2.y,i.material.uniformsNeedUpdate=!0};let c=new vs(new is({map:o,...r})),l=new vs(new is({map:s,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));i.renderOrder=4,c.renderOrder=3,l.renderOrder=2;for(let e of[i,c,l])e.frustumCulled=!1,e.visible=!1,t.add(e);return{m:i,gl:c,sm:l,u:n,G:a,on:!1,t:0,from:new H}})}emit(e,t,n,r,i,a,o,s,c,l,u,d,f=9){let p=this.k=(this.k+1)%this.n;this.p.set([e,t,n],p*3),this.v.set([r,i,a],p*3),this.c.set([o,s,c,l],p*4),this.s[p]=u,this.l.set([d,l,f],p*3)}update(e){this.sky(e);for(let t=0;t<this.n;t++){let n=t*3;if(this.l[n]<=0){this.c[t*4+3]=0;continue}this.l[n]-=e;let r=Math.exp(-e*1.3);this.v[n]*=r,this.v[n+1]=this.v[n+1]*r-this.l[n+2]*e,this.v[n+2]*=r;for(let t=0;t<3;t++)this.p[n+t]+=this.v[n+t]*e;this.c[t*4+3]=this.l[n+1]*Math.min(1,this.l[n]*1.6)}for(let e of[`position`,`c`,`s`])this.g.attributes[e].needsUpdate=!0}puff(e,t,n,r,i=2,a=1.6,o=[.95,.97,1]){for(let s=0;s<r;s++){let r=Math.random()*6.28,s=Math.random()*i;this.emit(e,t,n,Math.cos(r)*s,Math.random()*a,Math.sin(r)*s,...o,.5,.05+Math.random()*.13,.5+Math.random()*.6,5)}}firework(e,t,n,r){let i=r||bx[this.shot++%bx.length];this.launch(i,e,t+14,n,0),!r&&this.shot%2==0&&this.launch(i===`willow`?`peony`:`chrys`,e+(gx()<.5?-1:1)*gx(115,60),t+gx(10,-22),n-20,.28,.62)}launch(e,t,n,r,i,a=1){let o=this.shells.find(e=>!e.on)||this.shells.reduce((e,t)=>e.t>t.t?e:t),s=vx[e],c=o.u,l=yx[e][Math.random()*yx[e].length|0];o.on=!0,o.rise=gx(1.35,1.1),o.t=-o.rise-i,o.end=e===`willow`?7:5.5,o.size=a*gx(1.08,.92),o.burst=!1,o.m.geometry=o.G[e],o.kind=e,c.o.value.set(t,n,r),o.from.set(t+gx(14,-14),n-105,r+gx(10,-10)),c.c0.value.set(l[0]).convertLinearToSRGB(),c.c1.value.set(l[1]).convertLinearToSRGB(),o.col=new W(l[0]).lerp(new W(l[1]),.2),c.R.value=s.R*o.size,c.kd.value=s.k,c.gr.value=s.g,c.pop.value=s.pop||0,c.rot.value.setFromMatrix4(new U().makeRotationFromEuler(new xr(e===`ring`?gx(1.25,.55):0,gx(hx),e===`ring`?gx(.6,-.6):0,`ZXY`)));for(let e of[o.m,o.gl,o.sm])e.visible=!1}sky(t){let n=this.flash.setRGB(0,0,0),r=0,i=e.d.set(0,0,0);for(let a of this.shells){if(!a.on)continue;a.t+=t;let o=a.u,s=o.o.value,c=a.t;if(c<0){if(c<-a.rise)continue;let e=1+c/a.rise,n=1-(1-e)**2,r=Math.sin(c*9)*.7;for(let i=0;i<6;i++){let o=Math.max(0,n-Math.random()*t/a.rise*2*(1-e)),c=a.from.x+(s.x-a.from.x)*o,l=a.from.y+(s.y-a.from.y)*o,u=a.from.z+(s.z-a.from.z)*o;this.emit(c+r+(i?gx(.4,-.4):0),l,u,gx(1.5,-1.5),gx(4,-3)*(1-e),gx(1.5,-1.5),1,.74+gx(.2),.38,i?.9:1,i?gx(1.5,.7):3,i?gx(.8,.3):.06,5)}continue}if(a.burst||(a.burst=!0,a.m.visible=a.gl.visible=a.sm.visible=!0,a.sm.material.rotation=gx(hx),this.onBurst?.(s.x,s.y,s.z,a.kind,a.size)),c>a.end){a.on=a.m.visible=a.gl.visible=a.sm.visible=!1;continue}o.t.value=c;let l=Math.exp(-c*9)*.7+Math.exp(-c*1.5)*.26,u=o.R.value;a.m.visible=c<a.end-.6,a.gl.position.copy(s),a.gl.position.y-=c*3,a.gl.scale.setScalar(u*(3.4-Math.exp(-c*6)*1.2)),a.gl.material.color.copy(a.col).lerp(e.w,Math.exp(-c*9)*.7).multiplyScalar(l*.85),a.gl.visible=l>.03,a.sm.position.set(s.x+c*2.6,s.y-c*2.2,s.z),a.sm.scale.setScalar(u*(1+Math.min(1.1,c*.34))),a.sm.material.opacity=.2*Math.min(1,c*2.5)*Math.min(1,(a.end-c)*.4);let d=(Math.exp(-c*4.5)*1.1+Math.exp(-c*1.1)*.32)*a.size;n.r+=a.col.r*d,n.g+=a.col.g*d,n.b+=a.col.b*d,i.addScaledVector(s,d),r+=d}for(let e of this.shells)e.sm.visible&&e.sm.material.color.setRGB(.1+n.r*.3,.1+n.g*.3,.12+n.b*.3);let a=b2.uFlash.value,o=this.hemi??=this.scene.children.find(e=>e.isHemisphereLight);if(r<.004&&a.r+a.g+a.b===0)return;if(a.copy(n).multiplyScalar(r<.004?0:1),r>.004){let e=this.scene.userData.eye;i.multiplyScalar(1/r),e&&i.sub(e),b2.uFlashDir.value.copy(i).normalize()}if(!o)return;this.hw&&o.color.equals(this.hw)||((this.h0??=new W).copy(o.color),(this.g0??=new W).copy(o.groundColor));let s=.22/Math.max(.2,o.intensity);o.color.copy(this.h0),o.color.r+=a.r*s,o.color.g+=a.g*s,o.color.b+=a.b*s,o.groundColor.copy(this.g0),o.groundColor.r+=a.r*s*.6,o.groundColor.g+=a.g*s*.6,o.groundColor.b+=a.b*s*.6,this.hw=(this.hw??=new W).copy(o.color)}};wx.v2=new V,wx.d=new H,wx.w=new W(1,1,1);function Tx(e){let t=new Float32Array(15e3);for(let e=0;e<t.length;e++)t[e]=Math.random();let n=new bo;n.setAttribute(`position`,new ro(t,3));let r={t:b2.uTime,amt:{value:0},h:{value:800},col:{value:new W(`#fff`)}},i=new fu(n,new Sp({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`uniform float t,h,amt; varying float a; void main(){ vec3 B=vec3(44.,26.,44.); vec3 q=position*B+vec3(sin(t*.7+position.y*40.)*.7+t*.8,-t*(1.1+position.x*.7),cos(t*.6+position.x*30.)*.7); q=mod(q-cameraPosition,B)-B*.5; vec4 v=viewMatrix*vec4(q+cameraPosition,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=clamp(.028*h/max(d,.4),1.2,16.); a=step(position.z,amt)*smoothstep(22.,12.,d)*smoothstep(.4,1.5,d)*.8; }`,fragmentShader:`varying float a; uniform vec3 col; void main(){ float r=length(gl_PointCoord-.5); if(a<.02||r>.5)discard; gl_FragColor=vec4(col,a*smoothstep(.5,.15,r)); }`}));return i.frustumCulled=!1,e.add(i),{e:i,u:r}}var Ex=(e=0,t=0,n=0)=>new H(e,t,n),e5=Ex(0,1,0),t5=(e,t,n)=>Math.min(n,Math.max(t,e)),n5=e=>Math.atan2(Math.sin(e),Math.cos(e)),r5=(e,t)=>1-Math.exp(-e*t);function i5(e,t,n,r,i,a=1){let[o,s]=t.grad(n,r,1.2),c=Ex(-o*a,1,-s*a).normalize();e.g.position.set(n,t.height(n,r),r),e.g.quaternion.setFromUnitVectors(e5,c).multiply(new gn().setFromAxisAngle(e5,-i))}var a5=1.7,o5={jacket:`#1f5fa8`,accent:`#f0b429`,pants:`#252a31`,helmet:`#e9ecef`,glove:`#4a2f20`,ski:`#e2452f`,bib:`Michael`,name:`Michael`,kind:`M`,goggles:`down`},s5=class{get body(){return this.own||this.G.body}on(e){this.G.on(e)}constructor(e,t={}){this.G=e,this.own=t.body,this.cam=t.cam||e.cam,this.rig=new cb(t.kit||o5),this.rig.g.scale.setScalar(t.kit?.tall||1),this.lift=this.spin=this.nose=0,e.scene.add(this.rig.g);for(let e of[`R`,`L`]){let t=this.rig.m[`sk`+e];t.material=t.material.clone()}this.tracks=new dx(e.scene,e.m,900),this.x=this.z=this.yaw=this.v=this.steer=0,this.fp=localStorage.view===`eyes`,this.camQ=new gn,this.eye=Ex(),this.shake=0,this.top=0,this.glow=[0,0],this.stuck=0,this.side=0,this.s=0}put(e,t,n=0,r=0){let i=e.off(t,n);this.route=e,this.x=i.x,this.z=i.z,this.yaw=i.yaw,this.v=r,this.s=t,this.side=n,this.steer=0,this.idle=this.saved=this.lost=0,this.fall=this.wreck=0,this.chair=null,this.tracks.last=null,this.snap=!0}step(e,t,n){let r=this.G.m;if(this.chair)return;let i=this.route.nearest(this.x,this.z,this.s);this.s=i.s,this.side=i.side;let a=this.route.at(this.s+8+this.v*1.6);if(this.fall){this.fallT+=e;let n=this.wreck?a5:.6;this.wreck&&this.fallT<n+.5?this.tumble(e):this.v*=Math.exp(-e*3),this.fall===1&&(t.sink>.2||t.sink<-.02||t.armsUp)&&this.fallT>n+.4&&(this.fall=2),this.fall===2&&(t.sink<.16||this.fallT>n+2)&&(this.fall=0,this.on(`up`)),this.fallT>(this.G.fallDrill?this.body.mode===`camera`?22:1e9:n+(this.quick||1.9))&&(this.fall=0,this.helped=1,this.on(`up`));return}if(n.frozen){this.v*=Math.exp(-e*5),this.steer*=Math.exp(-e*5);return}let[o,s]=r.grad(this.x,this.z,2),c=t.slow??t.wedge,l=n.hands?t5(.8+t.hands*.3,.8,1):1,u=-t.lean*l;this.steer+=(u-this.steer)*r5(this.body.mode===`camera`?11:6,e);let d=n5(a.yaw+Math.atan2(-this.side*.9,14)-this.yaw),f=r.sdf(this.x,this.z),p=n.assist??.25,m=Math.hypot(o,s),h=t5((m-.02)/.08,0,1)*.6,g=n5(this.yaw-Math.atan2(-o/(m||1)*h+Math.sin(a.yaw)*(1-h),-(-s/(m||1)*h-Math.cos(a.yaw)*(1-h)))),_=Math.abs(g),v=this.steer*g>0,y=1-t5(this.v/2.5,0,1);this.off=g,this.idle=this.idle>=9?this.v>1.5?0:9:this.v<.6?(this.idle||0)+e:0;let b=v&&Math.abs(u)>.25,x=this.idle>(c>.55?2.6:b?1.5:c>.2?1:.3)&&c<.8,S=this.steer*(1-.2*c)*(.95+.8*t5(this.v/2.4,0,1))*(n.auto?.15:1)*(v?t5((1.25-_)/.35,0,1):1+y*.7*t5(_,0,1)),C=1-Math.min(1,Math.abs(this.steer)*1.6);if(S+=t5(d,-1,1)*(n.auto?1.6:Math.abs(u)>.15?0:p*C),n.auto||(_>.5&&Math.abs(u)<.2&&(S-=Math.sign(g)*(.35+.9*t5(_-.7,0,1))*C),_>1.27&&(S-=Math.sign(g)*t5((_-1.27)*4,.1,2.4)),x&&_>.35&&(S-=Math.sign(g)*1.5)),!n.auto&&f<7){let t=r.sdf(this.x+3,this.z)-r.sdf(this.x-3,this.z),a=r.sdf(this.x,this.z+3)-r.sdf(this.x,this.z-3),o=Math.hypot(t,a)||1,s=n.free&&this.body.mode!==`camera`,c=g-this.yaw,l=-Math.sin(c),d=-Math.cos(c),p=t5((7-f)/7,0,1),m=i.x-this.x,h=i.z-this.z,_=Math.hypot(m,h)||1,v=+(f<0&&_<150),y=t/o+m/_*v,b=a/o+h/_*v,x=Math.hypot(y,b)||1;y/=x,b/=x;let C=f<0?1.3:p*.8,w=n5(t5(n5(Math.atan2(y*C+l*.6,-(b*C+d*.6))+c),-1.2,1.2)-c-this.yaw),T=-(Math.sin(this.yaw)*y-Math.cos(this.yaw)*b);if(this.lost=f<0?(this.lost||0)+e:0,f<0&&this.lost>(this.v<1.2?.5:s?1e9:.8)&&!(s&&Math.abs(u)>.2&&this.v>.6)&&(this.saved||=.001),this.saved)this.saved+=e,S=t5(w*3,-2.4,2.4),this.steer*=Math.exp(-e*6),(Math.abs(w)<1.2||this.saved>2)&&(this.v+=(6-this.v)*r5(2.5,e)),(f>5||f>2.5&&this.saved>4)&&(this.saved=0);else if(!s&&T>-.1){let e=p*p;S=S*(1-e)+t5(w*2.2,-1.8,1.8)*e}f<-2&&this.on(`edge`)}else this.saved=this.lost=0;this.rate=S,this.yaw=n5(this.yaw+S*e);let w=Math.sin(this.yaw),T=-Math.cos(this.yaw),E=-(o*w+s*T),D=Math.abs(this.steer),O=9.81*E/Math.hypot(1,E)-.34*Math.sign(this.v)-this.v*this.v*(n.drag??.011)-D*(this.v*.055+.55*(1-t5(E/Math.max(.02,Math.hypot(o,s)),0,1)))-+!this.saved*c**2.1*(1+2.1*t5(this.v,0,1.2))-(f<-1&&!this.saved?Math.min(6,-f)*this.v*.25:0);this.v<.05&&O<0&&(O=0),this.v=t5(this.v+O*e,0,24),n.maxV&&this.v>n.maxV&&(this.v+=(n.maxV-this.v)*r5(2.2,e)),x&&_<1.35&&this.v<1.8&&(this.v=Math.min(1.8,this.v+e*3.2)),x&&(this.idle=9),(this.v>1.5||c>=.8)&&(this.idle=0),this.x+=w*this.v*e,this.z+=T*this.v*e,this.top=Math.max(this.top,this.v),this.dist=(this.dist||0)+this.v*e,this.drop=(this.drop||0)+Math.max(0,E*this.v*e),f<0&&this.v>1.3&&!this.saved&&f3(r,this.x,this.z)&&this.crash(this.v>2.6);let k=this.lift>.05?0:Math.max(0,c*.8+D*.7-.25)*this.v;for(let t=0;t<k*e*45;t++){let e=Math.random()<.5?1:-1,t=.2+c*.25,n=D>.3?-Math.sign(this.steer):e,i=this.x+Math.cos(this.yaw)*t*n-w*.5,a=this.z+Math.sin(this.yaw)*t*n-T*.5,o=this.G.snowLum;this.G.fx.emit(i,r.height(i,a)+.03,a,w*this.v*.5+Math.cos(this.yaw)*n*(1+Math.random()*2),.5+Math.random()*1.6,T*this.v*.5+Math.sin(this.yaw)*n*(1+Math.random()*2),o[0],o[1],o[2],.34,.025+Math.random()*.07,.3+Math.random()*.5,7)}}crash(e=!0){let t=this.G,n=t.m.height(this.x,this.z);this.fall=1,this.fallT=0,this.wreck=e,this.shake=e?2.4:1,this.dir=this.yaw-(this.off||0)*.8,this.v=e?t5(this.v,5,9):0,this.roll=Math.random()<.5?1:-1,this.bang=0,this.saved=this.idle=0,t.fx.puff(this.x,n+.5,this.z,e?260:80,e?7:3,e?7:3),e&&(this.cloud(420,6,7),this.scatter(),t.snd.crash(),t.split||(t.slowmo=.5)),this.on(`fall`)}cloud(e,t,n){let r=this.G,i=r.snowLum,a=r.m.height(this.x,this.z)+.3,o=Math.sin(this.dir)*this.v*.5,s=-Math.cos(this.dir)*this.v*.5;for(let c=0;c<e;c++){let e=Math.random()*6.28,c=Math.sqrt(Math.random())*t,l=.78+Math.random()*.22;r.fx.emit(this.x,a,this.z,o+Math.cos(e)*c,Math.random()*n,s+Math.sin(e)*c,i[0]*l,i[1]*(l+.03),i[2]*(l+.08),.85,.16+Math.random()*.5,.8+Math.random()*1.1,3.5)}}scatter(){let e=this.G,t=Math.sin(this.dir),n=-Math.cos(this.dir);this.gear??=[0,1,2,3].map(t=>{let n=new K(t<2?new yu(.09,.02,1.65):new xu(.009,.007,1.15,6).rotateX(Math.PI/2),t<2?new wp({color:this.rig.o.ski,roughness:.4}):new wp({color:`#20262c`,roughness:.5}));return n.castShadow=!0,n.visible=!1,e.scene.add(n),{e:n,v:Ex(),w:Ex()}});for(let r of this.gear){r.e.visible=!0,r.e.position.set(this.x,e.m.height(this.x,this.z)+.9,this.z);let i=(Math.random()-.5)*2.4;r.v.set((t*Math.cos(i)-n*Math.sin(i))*(3+Math.random()*6),4+Math.random()*4.5,(n*Math.cos(i)+t*Math.sin(i))*(3+Math.random()*6)),r.w.set(Math.random()*16-8,Math.random()*12-6,Math.random()*16-8),r.down=0}}tumble(e){let t=this.G,n=t.m,r=Math.sin(this.dir),i=-Math.cos(this.dir);this.v*=Math.exp(-e*1.15),this.x+=r*this.v*e,this.z+=i*this.v*e;let a=Math.floor(this.fallT/(a5/3));a!==this.bang&&this.fallT<1.8&&(this.bang=a,this.shake=Math.max(this.shake,1.7-a*.35),t.fx.puff(this.x,n.height(this.x,this.z)+.3,this.z,170-a*30,5.5,5),this.cloud(200-a*40,4.5,5),t.snd.thud());let o=t.snowLum;for(let e=0;e<5;e++){let e=Math.random()*6.28;t.fx.emit(this.x,n.height(this.x,this.z)+.2+Math.random()*.6,this.z,r*this.v*.5+Math.cos(e)*2.5,1+Math.random()*4,i*this.v*.5+Math.sin(e)*2.5,o[0],o[1],o[2],.5,.06+Math.random()*.16,.6+Math.random()*.8,6)}}loose(e){if(!this.gear)return;let t=this.G.m;for(let n of this.gear){if(!n.e.visible)continue;if(!this.fall){n.e.visible=!1;continue}if(n.down)continue;n.v.y-=9.8*e,n.e.position.addScaledVector(n.v,e),n.e.rotation.x+=n.w.x*e,n.e.rotation.y+=n.w.y*e,n.e.rotation.z+=n.w.z*e;let r=t.height(n.e.position.x,n.e.position.z);n.e.position.y<r+.03&&(n.e.position.y=r+.03,Math.abs(n.v.y)<2.5&&(n.down=1,n.e.rotation.x*=.1,n.e.rotation.z*=.1),n.v.multiplyScalar(.45),n.v.y=Math.abs(n.v.y),n.w.multiplyScalar(.6),this.G.fx.puff(n.e.position.x,r,n.e.position.z,14,1.5,2))}}pose(e,t,n){let r=this.rig,i=this.G.m,a=this.chair,o=n.hands||n.frozen?0:t5(1-t.hands*1.3,0,1)*.6,s={lean:t.lean,sink:Math.max(-.05,Math.min(.75,t.sink)),wedge:t.wedge,spread:t.spread,edge:this.steer*Math.min(1,this.v/3),tilt:t.tilt,headX:t.headX,headTilt:t.headTilt,arms:t.arms,armsUp:t.armsUp,back:this.body.mode===`camera`?0:o,hold:+!!n.tray,torch:+!!n.torch};if(this.fall){let e=this.wreck&&this.fallT<a5;s.fallen=e?0:this.fall===1?1:.35,e&&(s.armsUp=+(Math.sin(this.fallT*9)>-.2),s.spread=.5+.5*Math.sin(this.fallT*11),s.lean=Math.sin(this.fallT*13),s.arms=null),s.sink=Math.max(.5,t.sink)}if(a?(s.sit=this.sit=(this.sit||0)+(+!!a.seated-(this.sit||0))*r5(6,e),s.lean*=.3,s.sink*=1-s.sit,s.wedge*=.2,s.edge=0):this.sit=0,this.fall&&this.wreck&&(s.noSkis=1),this.show&&Object.assign(s,this.show),r.pose(s),a?(r.g.position.copy(a.pos),r.g.rotation.set(0,-this.yaw,0)):i5(r,i,this.x,this.z,this.yaw,+!this.level),(this.lift||this.spin)&&(r.g.position.y+=this.lift,r.g.rotateY(-this.spin),this.nose&&r.g.rotateX(this.nose)),this.fall===1&&this.wreck&&this.fallT<a5&&!a){let e=this.fallT/a5,t=1-(1-e)**1.7,n=Math.abs(Math.sin(e*Math.PI*3))*(1-e)*1.35;r.g.position.y+=n+.75*Math.sin(Math.PI*Math.min(1,e*1.02)),r.g.rotateY(this.yaw-this.dir+t*2.2*this.roll),r.g.rotateX(-t*Math.PI*4),r.g.rotateZ(Math.sin(e*9)*.5*(1-e))}this.loose(e),this.fall&&this.wreck?(r.m.poR.visible=r.m.poL.visible=!1,this.bare=1):this.bare&&(this.bare=0,r.m.poR.visible=r.m.poL.visible=!0),r.g.updateMatrixWorld(!0);let c=!a&&this.v>.2&&!this.fall&&this.lift<.05;a||this.tracks.add(r.footR.getWorldPosition(this._a??=Ex()),r.footL.getWorldPosition(this._b??=Ex()),this.yaw,t.wedge,+!!c);let l=t5(t.lean,-1,1);[l,-l].forEach((t,i)=>{this.glow[i]+=(Math.max(0,t)*(n.glow??0)-this.glow[i])*r5(9,e);let a=r.m[i?`skL`:`skR`].material;a.emissive.set(`#ffb52e`),a.emissiveIntensity=this.glow[i]*1.7});let u=this.cam;r.firstPerson(this.fp&&!n.showBody),this.fp&&!n.showBody&&(r.fig.uFP.value=Math.abs(n.look||0)>.75?2:1),this.shake*=Math.exp(-e*2);let d=a?0:Math.atan(-(()=>{let[e,t]=i.grad(this.x,this.z,6);return e*Math.sin(this.yaw)-t*Math.cos(this.yaw)})()),f=this.route.at(this.s+14+this.v*2),p=a?this.yaw+(n.look||0):this.yaw+(n.noLead?0:t5(n5(f.yaw-this.yaw),-.8,.8)*.3)+(n.look||0),m=a?n.pitch??-.16:-d*.8-.25+(n.pitch||0),h=a?0:-this.steer*.035*Math.min(1,this.v/4)-(this.fall===1?.22:0)+Math.sin(performance.now()/23)*this.shake*.05,g=new gn().setFromEuler(new xr(m,-p,h,`YXZ`));if(this.fp){let e=r.g.localToWorld(r.J.head.clone().add(Ex(0,.055,-.02)));this.fall&&(e.y=Math.max(i.height(e.x,e.z)+.5,e.y-.55)),this.snap&&(this.eyeOff=0),this.eye.copy(e)}else{let t=Ex((a?a.pos.x:this.x)-Math.sin(p)*3.5,0,(a?a.pos.z:this.z)+Math.cos(p)*3.5);t.y=(a?a.pos.y+1:Math.max(i.height(t.x,t.z),i.height(this.x,this.z)))+1.95+this.lift*.6,this.snap?this.eye.copy(t):this.eye.lerp(t,r5(7,e))}this.snap?this.camQ.copy(g):this.camQ.slerp(g,r5(7,e)),this.snap=!1,this.G.freeCam||(u.position.copy(this.eye),u.quaternion.copy(this.camQ))}},c5={a:{name:`Alex`,tall:.81,kid:.9,headK:1.28,jacket:`#c8402f`,accent:`#f4e9d2`,pants:`#1d2430`,helmet:`#f4e9d2`,glove:`#2a2220`,ski:`#2c8c7c`,braid:1,hairOn:1},b:{name:`Willa`,tall:.74,kid:1.02,headK:1.4,jacket:`#1f8f86`,accent:`#ffd23f`,pants:`#3a2f5c`,helmet:`#ffd23f`,glove:`#3a2f5c`,ski:`#d8642f`,hairOn:1},g:{name:`Georgie`,tall:.665,kid:1.15,headK:1.55,jacket:`#8a4fc4`,accent:`#ff9ec4`,pants:`#24407a`,helmet:`#ff7fb0`,glove:`#24407a`,ski:`#e0b030`,braid:1,hairOn:1}};function l5(e){e.crew={};for(let t in c5)e.crew[t]=new u5(e,t);e.lead=t=>{e.nell=e.crew[t];let n=0;for(let t of Object.values(e.crew))t.at=null,t.demo={},t.rank=t===e.nell?-1:n++,t.rank>=0&&(t.mode=`crew`)},e.lead(`a`)}var u5=class{constructor(e,t){this.G=e,this.key=t;let n=c5[t];this.tall=n.tall,this.rig=new cb(n),this.rig.g.scale.setScalar(n.tall),e.scene.add(this.rig.g),this.rank=-1,this.tracks=new dx(e.scene,e.m,420),this.gap=9,this.s=0,this.side=0,this.ph=0,this.mode=`wait`,this.face=1,this.v=0,this.demo={}}put(e=6,t=1.6){let n=this.G.p;this.s=n.s+e,this.side=t,this.home=t,this.v=0,this.tracks.last=null,this.face=1}follow(e){let t=this.G,n=t.p,r=this.rig,i=t.nell,a=this.rank,o=t.who===this.key&&t.talk||0,s=(a?1:-1)*(a?4.3:3.7),c=n.chair,l=i.mode===`off`||t.o.solo;if(r.g.visible=!l,l){this.in=0;return}if(c&&i.mode===`chair`){let e=(a?null:c)||c.L&&this.ahead(c);if(!e){r.g.visible=!1;return}r.pose({sit:1,look:a?Math.sin(t.t*.5)*.3:.35+Math.sin(t.t*.5)*.3,smile:.8,talk:o,armsUp:a&&Math.sin(t.t*.31)>.75?1:0}),r.g.position.copy(a?e:c.pos),a||r.g.position.add(Ex(Math.cos(n.yaw)*1.18,.06,Math.sin(n.yaw)*1.18)),r.g.rotation.set(0,-n.yaw,0),this.in=0;return}let u=n.v>.5,d=n.s+(u?i.gap+3+a*4+n.v*.55:7+a*.9);(!this.in||Math.abs(this.s-d)>40||this.rt!==n.route)&&(this.in=1,this.rt=n.route,this.s=d,this.side=n.side+s,this.v=0,this.tracks.last=null);let f=t5((d-this.s)*.9+(u?n.v:0),0,16);this.v+=(f-this.v)*r5(3,e),this.s=Math.min(n.route.len-2,this.s+this.v*e),this.ph+=this.v*e*(.15+a*.03),this.face+=(+(this.v<.4)-this.face)*r5(2.5,e);let p=Math.min(1,this.v/3),m=1.3,h=Math.sin(this.ph);this.side+=((this.v>.4?s+h*m:t5(n.side+s,-7,7))-this.side)*r5(1.2,e);let g=n.route.off(this.s,this.side),_=Math.atan2(n.x-g.x,-(n.z-g.z)),v=g.yaw+Math.atan(Math.cos(this.ph)*m*.16)*p,y=v+n5(_-v)*this.face*.85,b=-h*p,x=o>.05&&this.v<.4&&this.key===`g`?Math.abs(Math.sin(t.t*7))*.05:0;r.pose({lean:-b*.7,edge:b,wedge:.18*p,sink:.08+Math.abs(b)*.07+x,smile:.75,talk:o,headTilt:Math.sin(t.t*.8+a*2)*.06,armsUp:+(this.cheer>t.t),torch:+!!t.o.torch}),i5(r,t.m,g.x,g.z,y),r.g.updateMatrixWorld(!0),this.x=g.x,this.z=g.z,this.v>.4&&this.tracks.add(r.footR.getWorldPosition(Ex()),r.footL.getWorldPosition(Ex()),y,.15)}ahead(e){let t=e.L,n=e.s+17.1;return n<t.T-2&&e.seated?t.at(n,1).add(Ex(0,-3.5,0)):null}update(e){if(this.rank>=0)return this.follow(e);let t=this.G,n=t.p,r=this.rig;if(r.g.visible=this.mode!==`off`,this.mode===`off`)return;if(this.mode===`chair`){let e=n.chair;r.pose({sit:1,look:.5+Math.sin(t.t*.4)*.2+(Math.abs(t.o.look||0)>.4?.5:0),sink:0,smile:.8,talk:t.who===this.key&&t.talk||0}),r.g.position.copy(e.pos).add(Ex(Math.cos(n.yaw)*.62,.06,Math.sin(n.yaw)*.62)),r.g.rotation.set(0,-n.yaw,0);return}if(this.rig.m&&[1,-1].forEach(e=>{let t=r.m[e>0?`skR`:`skL`].material;t.emissive?.set(`#ffb52e`),t.emissiveIntensity=Math.max(0,(this.demo.lean||0)*e)*1.5}),this.at){let n=this.at,i=n.snap?1:r5(5,e);n.snap=0,this.ax===void 0&&(this.ax=n.x,this.az=n.z,this.ay=n.yaw),this.ax+=(n.x-this.ax)*i,this.az+=(n.z-this.az)*i,this.ay=n5(this.ay+n5(n.yaw-this.ay)*i),r.pose({sink:.1,smile:.7,talk:t.who===this.key&&t.talk||0,...this.demo,wave:this.demo.wave?t.t:0}),i5(r,t.m,this.ax,this.az,this.ay),r.g.updateMatrixWorld(!0),this.x=this.ax,this.z=this.az,n.trail&&this.tracks.add(r.footR.getWorldPosition(Ex()),r.footL.getWorldPosition(Ex()),this.ay,this.demo.wedge||0),this.v=0;return}this.ax=void 0;let i=this.mode===`guide`&&n.v>.5?t5(n.v*1.02+(n.s+this.gap+n.v*.55-this.s)*.8,0,16):0;this.v+=(i-this.v)*r5(3,e),this.s=Math.min(n.route.len-2,this.s+this.v*e),this.ph+=this.v*e*.17,this.face+=(+(this.v<.4&&!this.demo.away)-this.face)*r5(2.5,e);let a=t.o.amp??2.2,o=Math.sin(this.ph),s=Math.cos(this.ph);this.side+=((this.v>.4?o*a:this.home)-this.side)*r5(1.6,e);let c=n.route.off(this.s,this.side),l=s*a*.17,u=Math.min(1,this.v/3),d=c.yaw+Math.atan(l)*u,f=Math.atan2(n.x-c.x,-(n.z-c.z)),p=d+n5(f-(this.demo.wedge>.8?.12:.5)-d)*this.face,m=-o*u;r.pose({lean:-m*.8*(1-this.face),edge:m,wedge:Math.max((t.o.nellWedge??.2)*u,this.demo.wedge||0),sink:.1+Math.abs(m)*.08+(this.demo.wedge||0)*.18,wave:this.demo.wave?t.t:0,look:this.face>.5?-.45:t5(n5(f-p)*-.2,-.9,.9)*(Math.sin(t.t*.7)>.75?2:0),torch:+!!t.o.torch,talk:t.who===this.key&&t.talk||0,smile:.7,...this.demo,wave:this.demo.wave?t.t:0}),i5(r,t.m,c.x,c.z,p),r.g.updateMatrixWorld(!0),this.x=c.x,this.z=c.z,this.v>.4&&this.tracks.add(r.footR.getWorldPosition(Ex()),r.footL.getWorldPosition(Ex()),p,.15)}},d5=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),f5=class{constructor(e=1.6,t=4){this.min=e,this.beta=t,this.x=null,this.dx=0}f(e,t){if(this.x===null)return this.x=e,e;let n=e=>{let n=2*Math.PI*e*t;return n/(n+1)},r=(e-this.x)/t;return this.dx+=n(1.2)*(r-this.dx),this.x+=n(this.min+this.beta*Math.abs(this.dx))*(e-this.x),this.x}},p5=e=>{let t=[...e].sort((e,t)=>e-t);return t[t.length>>1]||0},m5=(e,t)=>1-Math.exp(-e*t),h5=(e,t)=>Math.sign(e)*Math.max(0,Math.abs(e)-t),g5=[`lean`,`bank`,`wedge`,`sink`,`knees`,`foot`,`step`,`hands`,`tilt`,`arms`,`head`],_5=class{constructor(){this.mode=`keys`,this.keys={},this.seen=!1,this.lastSeen=-1e9,this.lat=[],this.latency=0,this.p95=0,this.fps=0,this.view=0,this.s={lean:0,leanRaw:0,bank:0,wedge:0,toes:0,brake:0,sink:0,knees:0,foot:0,step:0,stepDir:0,still:1,tilt:0,hands:1,armsUp:0,oneUp:0,headX:0,headTilt:0,wave:0,spread:0,arms:null,conf:{}};for(let e of g5)this.s.conf[e]=1;this.filters={},this.tall=this.dy=0,this.cal=null,this.samples=null,this.range={l:.16,r:.16},this.reset(),addEventListener(`keydown`,e=>{e.repeat||(this.keys[e.code]=1,/Arrow|Space/.test(e.code)&&!e.target?.closest?.(`button, #end, #menu`)&&e.preventDefault())}),addEventListener(`keyup`,e=>{this.keys[e.code]=0}),addEventListener(`blur`,()=>{this.keys={}})}async startCamera(e){this.stream=await navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:640},height:{ideal:480},frameRate:{ideal:60},facingMode:`user`}}),e.srcObject=this.stream,await e.play(),await this.watch(e)}async watch(e){this.video=e,this.gen=(this.gen||0)+1;let t=this.gen;await this.startWorker(),this.mode=`camera`,this.lastGood=performance.now();let n=0,r=async(i,a)=>{if(this.mode!==`camera`||t!==this.gen)return;if(e.requestVideoFrameCallback(r),this.direct){this.caps.push(a.captureTime??i),this.caps.length>12&&this.caps.shift();return}if(this.busy||i<=n)return;this.busy=!0,this.sentAt=n=i;let o=this.worker;try{let t=this.crop,n=e.videoWidth,r=await(t?createImageBitmap(e,Math.round(n*t[0]),0,Math.round(n*t[1]),e.videoHeight):createImageBitmap(e));o.postMessage({frame:r,t:i,captured:a.captureTime??i},[r])}catch{this.busy=!1}};e.requestVideoFrameCallback(r)}startWorker(e=`lite`,t=`CPU`){let n=new URL(`./`,document.baseURI).href,r=new Worker(n+`pose-worker.js`);return new Promise((i,a)=>{let o=e=>{r.terminate(),a(e instanceof Error?e:Error(String(e)))};r.onerror=e=>o(Error(e.message)),r.onmessage=({data:e})=>{if(e.error)return o(e.error);if(e.ready){if(this.stopped)return r.terminate(),a(Error(`stopped`));this.worker?.terminate(),this.worker=r,this.engine=e,this.busy=!1,this.lat=[],this.lastGood=performance.now(),this.fresh=!0,r.onerror=()=>{this.lastGood=-1e9},r.onmessage=({data:e})=>{this.lastGood=performance.now(),this.fresh=!1,e.tooSlow?this.lite||(this.lite=!0,this.startWorker(`lite`,`GPU`).catch(()=>{})):e.direct===void 0?(this.busy=!1,e.error||(e.captured=this.when(e),this.result(e))):this.direct=e.direct},this.feed(r),i()}},r.postMessage({init:n,model:e,delegate:t})})}feed(e){this.direct=!1,this.caps=[],this.off=this.offs=void 0;let t=this.stream?.getVideoTracks()[0];if(!(!t||typeof MediaStreamTrackProcessor>`u`||this.noDirect||this.crop))try{this.tap?.stop(),this.tap=t.clone();let{readable:n}=new MediaStreamTrackProcessor({track:this.tap,maxBufferSize:1});e.postMessage({readable:n},[n]),this.direct=!0}catch{this.direct=!1}}when(e){if(e.captured!==void 0)return e.captured;let t=e.got-performance.timeOrigin-e.ts;this.off=Math.min(this.off??t,t);let n=e.ts+this.off,r=null;for(let e of this.caps)(r===null||Math.abs(e-n)<Math.abs(r-n))&&(r=e);return r!==null&&Math.abs(r-n)<12&&((this.offs??=[]).push(r-e.ts),this.offs.length>31&&this.offs.shift()),Math.min(e.ts+(this.offs?.length>5?p5(this.offs):this.off),e.got-performance.timeOrigin)}stop(){this.mode=`keys`,this.stopped=!0,setTimeout(()=>{this.stopped=!1}),this.tap?.stop(),this.stream?.getTracks().forEach(e=>e.stop()),this.worker?.terminate(),this.worker=null,this.seen=!1,this.img=null,this.view=0;let e=this.s;for(let t in e)typeof e[t]==`number`&&t!==`step`&&(e[t]=0);e.hands=e.still=1,e.arms=null;for(let t of g5)e.conf[t]=1}F(e,t,n,r,i){return(this.filters[e]??=new f5(r,i)).f(t,n)}reset(){this.hd=0,this.filters={},this.guess=null,this.zero=0,this.rezero=0,this.fc=this.anchor=this.wAnchor=null,this.pf={},this.bias=0,this.gain=0,this.view=0,this.wantN=0,this.moving=0,this.settle=0,this.k=1,this.last=null,this.odd=0,this.tgt=0,this.vel=0}result({img:e,world:t,aspect:n,captured:r,ms:i,model:a}){let o=performance.now(),s=Math.min(r,o);if(this.capT&&s<=this.capT)return;let c=d5((s-(this.capT||s-33))/1e3,.008,.2),l=this.cal;if(this.capT=s,this.fps+=(1/c-this.fps)*.1,this.ms=i,this.model=a,this.lat.push(o-s),this.lat.length>60&&this.lat.shift(),this.latency=p5(this.lat),this.p95=[...this.lat].sort((e,t)=>e-t)[this.lat.length*.95|0],this.mirrored&&e){let n=(e,t)=>e.map((n,r)=>t(e[r===0||r>32?r:r<7?r<4?r+3:r-3:r%2?r+1:r-1]));e=n(e,e=>({...e,x:1-e.x})),t&&=n(t,e=>({...e,x:-e.x}))}if(!e||Math.min(e[11].visibility,e[12].visibility)<.5)return;let u=t=>({x:-e[t].x*n,y:e[t].y,v:e[t].visibility}),d=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),f=u(12),p=u(11),m=u(24),h=u(23),g=u(26),_=u(25),v=u(28),y=u(27),b=u(16),x=u(15),S=d(f,p),C=d(m,h),w=(e,t,r,i)=>Math.min(e.v,t.v)>r&&Math.max(e.y,t.y)<i&&Math.max(e.x,t.x)<.02&&Math.min(e.x,t.x)>-n-.02,T=Math.min(m.v,h.v)>.5&&C.y<1,E=T&&w(v,y,.55,1),D=T&&w(g,_,.5,.97),O=Math.hypot(f.x-p.x,f.y-p.y),k=Math.hypot(S.x-C.x,S.y-C.y),A=Math.max(k,O*1.35),j=this.last,ee=o-this.lastSeen;if(j&&ee<3e3&&T){let e=Math.hypot(S.x-j.x,S.y-j.y)/j.size,t=A/j.size,n=.35+5*Math.min(1,c+ee/1e3);if(e>Math.min(n,1.4)||t>1.45||t<.66){if(this.odd+=c,this.odd<(t<.72?2.5:.5))return;this.reset()}this.odd=0}(ee>700||!this.seen)&&this.reset(),this.seen=!0,this.lastSeen=o,this.img=e,this.last={x:S.x,y:S.y,size:j?j.size+(A-j.size)*m5(4,c):A},this.gain=Math.min(1,this.gain+c/.4);let M={shW:O,torso:k,sy:S.y,hy:C.y,hx:C.x,sx:S.x,ax:(v.x+y.x)/2,ay:Math.max(v.y,y.y),kx:(g.x+_.x)/2,feet:E,knees:D,spread:Math.abs(v.x-y.x),kSpread:2*Math.abs(g.x-_.x)-Math.abs(m.x-h.x),dA:y.y-v.y,dK:(_.y-g.y)/k+(t?t[25].y-t[26].y:0)};M.tilt=Math.min(b.v,x.v)>.35?Math.atan2(b.y-x.y,Math.max(.3*k,b.x-x.x)):0,M.toeIn=E?Math.abs(u(30).x-u(29).x)-Math.abs(u(32).x-u(31).x):0,M.toeV=E?Math.min(u(29).v,u(30).v,u(31).v,u(32).v):0,this.raw=M,this.samples&&this.samples.push(M);let N=this.s,te=N.conf,P=(e,t)=>{te[e]+=(t-te[e])*m5(8,c)};!l&&!this.guess&&(this.guess=v5([M]));let F=l||this.guess,ne=k/F.torso,re=O/F.shW,ie=Math.sqrt(Math.max(0,1-Math.min(1,ne/re+.03)**2)),ae=d5(Math.max(ne,re*(1-.22*ie)),.4,2.5);this.k=this.last&&this.gain<.1?ae:this.k+(ae-this.k)*m5((E&&F.leg?(M.ay-M.hy)/(F.leg*F.torso)>.93*ae:this.hd<.1)?3:.1,c);let I=F.torso*this.k,oe=E?3:D?2:+!!T,L=this.view;oe===L?this.wantN=0:(!L||(this.wantN+=c)>(oe<L?.06:.3))&&(L=oe,this.wantN=0),L>oe&&(L=oe);let se=L!==this.view;this.view=L;let ce=L===3?M.dA/I-F.dA:L===2?M.dK-F.dK:0,le=this.F(`foot`,ce,c,2.5,6);N.foot=d5(L===2?h5(le,.06)/.13:h5(le,.07)/.2,-1,1)*this.gain;let ue=M.hx*.9+M.sx*.1,de=this.pf,fe=this.fc,pe=0,me=0;if(L===3){for(let[e,t,n]of[[`R`,v,le>.09],[`L`,y,le<-.09]])de[e]===void 0||!n?(pe=Math.max(pe,Math.abs(this.D(`f`+e,t.x,c))/I),de[e]=t.x):me=1;this.fc=(de.R+de.L)/2+F.off3*I}else this.pf={},L===2?(this.fc===null||Math.abs(le)<.09)&&(this.fc=2*M.kx-M.hx+F.off2*I):this.fc===null&&(this.fc=ue);se&&fe!==null&&(this.bias=d5(fe-this.fc+this.bias,-.6*I,.6*I)),this.bias*=Math.exp(-c*1.2);let he=this.F(`fc`,this.fc+this.bias,c,.7,5/I);this.zero??=0;let ge=L?(ue-he)/I-this.zero:0;this.moving=Math.max(this.moving*Math.exp(-c*7),d5((pe-.9)/.9));let _e=(Math.abs(this.D(`mh`,ue,c))+Math.abs(this.D(`ms`,M.sx,c))+Math.abs(this.D(`my`,M.sy,c))+(L===3?.5*Math.abs(this.D(`ma`,M.ax,c)):0))/I;N.still+=(1-d5((_e-.12)/.7)-N.still)*m5(7,c);let ve=L>1?he:ue;this.anchor??=ve,this.wAnchor??=ve;let ye=L===3?M.spread/I:L===2?M.kSpread/I:F.spread,be=(ve-this.anchor)/I,xe=Math.abs(this.D(`place`,ve,c))/I;this.settle=!me&&xe<.45&&ye<(L===2?F.kSpread:F.spread)+.32?this.settle+c:0,this.settle>.1&&Math.abs(be)>(L>1?.26:.42)?(N.step++,N.stepDir=Math.sign(be),this.anchor=this.wAnchor=ve,this.rezero=.7,L===1&&(this.fc=ue-this.zero*I)):this.settle>.3&&L>1&&(this.anchor+=(ve-this.anchor)*m5(.5,c)),this.wAnchor+=(ve-this.wAnchor)*m5(xe<.5?2.5:.3,c),L===1&&Math.abs(be)>.38&&(this.moving=Math.max(this.moving,d5((Math.abs(be)-.38)/.08))),this.rezero=Math.max(0,(this.rezero||0)-c),this.rezero&&N.still>.5&&Math.abs(ge)<.14?this.zero+=ge*m5(5,c):L===1?this.fc+=ge*I*m5(Math.abs(ge)<.06?1/12:1/60,c):Math.abs(ge)<.06&&(this.zero+=ge*m5(1/15,c));let Se=L>1&&N.still>.6&&Math.abs(ge)>.015&&Math.abs(ge)<.085&&Math.sign(ge)===this.lazyK;this.lazyK=Math.sign(ge),this.lazy=Se?(this.lazy||0)+c:0,this.lazy>5&&(this.zero+=ge*m5(.5,c));let Ce=L>1?Math.max(1,ye/Math.max(.35,L===2?F.kSpread:F.spread)):1,we=(M.sx-M.hx)/I-F.tip,Te=we*ge>=0||Math.abs(ge)<.06,Ee=ge/Math.sqrt(Math.min(Ce,1.25))+(Te?d5(h5(we,.02)*.5,-.13,.13):0)-d5(h5(le,.03)*1.1,-.12,.12),et=this.F(`lean`,Ee,c,3,24),tt=this.D(`now`,et,c),nt=(et-this.tgt)/c,rt=this.filters.lean.dx;this.tgt=et,this.vel=[tt,nt,rt].every(e=>e>0)?Math.min(tt,nt,rt):[tt,nt,rt].every(e=>e<0)?Math.max(tt,nt,rt):0,this.tgtAt=o,this.leanGain=this.gain*(L?1-this.moving:0);let it=this.F(`bank`,(M.sx-M.hx)/I-F.tip,c,2,5),R=Math.sign(it)===Math.sign(ge)?d5(1-Math.abs(ge)/.16):1;N.bank=T?d5(h5(it,.08)/.25,-1,1)*R*this.gain:0;let at=.45,ot=at+(F.hy-at)*this.k,st;L===3&&F.leg?(st=F.leg-(Math.max(v.y,y.y)-M.hy)/I,this.dy=M.hy-st*I-ot):st=(M.hy-ot-(this.dy||0))/I,T||(st=(M.sy-(at+(F.sy-at)*this.k))/I);let z=T?st+F.tv-(M.hy-M.sy)/I:st,ct=l&&N.still>.4?st-this.tall:0;this.rise=ct<(this.rise?-.005:-.13),(this.rise||ct<-.03)&&(this.tall=Math.max(-.35,this.tall+ct*m5(this.rise?1:.3,c))),st-=this.tall||0,st=this.hd=this.F(`hd`,st,c,1.8,5),N.sink=d5(this.F(`sink`,Math.min(z-this.tall,st*1.4+.03),c,1.8,5),-.15,1.2)*this.gain,N.knees=d5(.17+(st<0?Math.min(0,st+.03)*6:st*3.6))*this.gain;let lt=L===3?M.spread/I-F.spread:L===2?M.kSpread/I-F.kSpread-Math.max(0,st)*.5:0;N.spread=this.F(`spread`,lt,c,2,5),N.toes=d5((this.F(`toe`,L===3&&M.toeV>.3?M.toeIn/I-F.toeIn:0,c,1.6,3)-.06)/.2);let ut=d5((Math.abs(ve-this.wAnchor)/I-.09)/.09),dt=d5(1.4-Math.abs(N.foot)*1.6),ft=d5((N.spread-.12)/.42),pt=(L===3?d5(ft*(.62+.38*N.toes)+d5((N.spread-.05)/.1)*N.toes*.3):L===2?ft:0)*(1-ut)*dt*this.gain;N.wedge+=(pt-N.wedge)*m5(18,c),N.brake=L<2?d5((N.sink-.1)/.3):0;let mt=Math.min(b.v,x.v)>.35,ht=u(14),gt=u(13),_t=e=>(M.hy-e)/I;mt&&(this.F(`tilt`,Math.atan2(b.y-x.y,Math.max(.3*I,b.x-x.x))-(F.tilt||0),c,2,3),this.F(`hands`,d5((Math.min(_t(b.y),_t(x.y))+.02)/.2),c)),N.tilt=d5(this.filters.tilt?.x||0,-1.2,1.2)*this.gain,N.hands=this.filters.hands?.x??.8;let vt=u(0).y,yt=(e,t,n,r)=>e.v>.4&&e.y<r||t.v>.4&&t.y<n.y-.12*I&&(e.v<.4||e.y<t.y),bt=yt(b,ht,f,vt)&&yt(x,gt,p,vt),xt=yt(b,ht,f,f.y)||yt(x,gt,p,p.y);this.u2=bt?(this.u2||0)+1:0,this.u1=xt?(this.u1||0)+1:0,N.armsUp=+(this.u2>1),N.oneUp=+(this.u1>1),N.headX=this.F(`hx`,(u(0).x-M.sx)/I*.5+(L?ge*.3:0),c,1.5,4);let St=u(8),Ct=u(7);N.headTilt=this.F(`ht`,Math.atan2(St.y-Ct.y,Math.max(.01,St.x-Ct.x)),c);let wt=[0,.7,.85,1][L],Tt=l?1:.5,Et=1-.7*this.moving,en=N.sink>.5?.3:1;if(P(`lean`,wt*Tt*Et*en*this.gain),P(`bank`,+!!L*Tt*en*this.gain),P(`wedge`,[0,0,.65,1][L]*Tt*(1-ut)*en*this.gain),P(`sink`,(T?1:.4)*Tt),P(`knees`,[0,.6,.8,1][L]*Tt),P(`foot`,[0,0,.7,1][L]*Tt*Et*en),P(`step`,[0,.4,.7,1][L]*Tt*en),P(`hands`,mt&&T?1:0),P(`tilt`,+!!mt),P(`arms`,mt||xt?1:.3),P(`head`,+(u(0).v>.5)),t){let e=e=>[-t[e].x,-t[e].y,t[e].z],n=(t,n,r)=>{let i=e(t),a=e(n),o=[a[0]-i[0],a[1]-i[1],(a[2]-i[2])*.8];o=o.map((e,t)=>this.F(r+t,e,c,2.2,6));let s=Math.hypot(...o)||1;return o.map(e=>e/s)};N.arms={R:[n(12,14,`ru`),n(14,16,`rf`)],L:[n(11,13,`lu`),n(13,15,`lf`)],vR:Math.min(ht.v,b.v),vL:Math.min(gt.v,x.v)}}}D(e,t,n){let r=this.filters[`d`+e]??={x:t,dx:0};return r.dx+=((t-r.x)/n-r.dx)*m5(9,n),r.x=t,r.dx}fitRange(e,t){this.range={r:d5((e||0)*.6,.09,.14),l:d5((t||0)*.6,.09,.14)}}adapt(e,t){let n=this.sw??={k:0,p:0,t:0},r=e>.03?1:e<-.03?-1:0;if(r&&r===n.k)n.p=Math.max(n.p,Math.abs(e)),n.t+=t;else{if(n.k&&n.t>.45&&n.t<6&&n.p>.045){let e=n.k>0?`r`:`l`;this.range[e]+=(d5(n.p*.85,.075,.15)-this.range[e])*.3}n.k=r,n.p=Math.abs(e),n.t=0}}beginCal(){this.samples=[]}endCal(){let e=this.samples;if(this.samples=null,!e||e.length<8)return!1;let t=p5(e.map(e=>e.torso)),n=e.map(e=>e.hx).sort((e,t)=>e-t),r=n.length;if(n[r*.95|0]-n[r*.05|0]>t*.2)return!1;this.cal=v5(e),this.zero=0,this.dy=this.tall=0;let i=this.seen;return this.reset(),this.gain=+!!i,!0}update(e){let t=this.keys,n=this.pad===`L`?{ArrowLeft:t.KeyA,ArrowRight:t.KeyD,ArrowUp:t.KeyW,ArrowDown:t.KeyS}:this.pad===`R`?{ArrowLeft:t.ArrowLeft,ArrowRight:t.ArrowRight,ArrowUp:t.ArrowUp,ArrowDown:t.ArrowDown}:t,r=this.s,i=(t,n,i)=>{r[t]+=(n-r[t])*(1-Math.exp(-e*i))};if(this.mode===`camera`){let t=performance.now(),n=t-this.lastSeen;if(n>700&&(this.seen=!1,this.view=0,this.img=null),t-this.lastGood>(this.fresh?2e4:4e3)&&!document.hidden&&!this.reviving&&(this.reviving=!0,this.noDirect=!0,this.startWorker(this.engine?.model,this.engine?.delegate).catch(()=>{}).finally(()=>{this.reviving=!1,this.lastGood=performance.now()})),n>250){for(let e of[`lean`,`leanRaw`,`bank`,`foot`,`tilt`,`headX`])i(e,0,9);for(let t of g5)r.conf[t]*=Math.exp(-e*12);return this.vel=0,r.armsUp=r.oneUp=this.u1=this.u2=0,this.seen||(i(`wedge`,1,2),i(`brake`,1,2),i(`sink`,0,3),i(`knees`,0,3),i(`toes`,0,3),i(`hands`,.8,3),i(`still`,0,5),r.arms=null),r}let a=d5((t-this.capT)/1e3+.012,0,.045),o=d5((Math.abs(this.vel)-.08)/.2),s=this.leanGain??1,c=(this.tgt||0)+d5((this.vel||0)*a*o,-.05,.05),l=c*(this.sens||1)/(c>0?this.range.r:this.range.l),u=Math.min(1,Math.max(0,Math.abs(l)-.2)/.75);return r.leanRaw=(this.tgt||0)*s,i(`lean`,Math.sign(l)*u**.85*s,120),this.adapt(this.leanRaw=r.leanRaw,e),r}let a=(n.ArrowRight||n.KeyD?1:0)-(n.ArrowLeft||n.KeyA?1:0),o=n.ArrowDown||n.KeyS?1:0,s=+!!n.Digit2-!!n.Digit1,c=n.KeyC?-a||1:0;i(`lean`,c?0:-a,6),r.leanRaw=r.lean*.16,i(`bank`,c,6),i(`wedge`,Math.max(o,this.kw||0),5),i(`toes`,o,5),i(`sink`,n.Space?.75:o*.25-(n.ArrowUp||n.KeyW?.06:0),6),r.knees=d5(r.sink*3),r.foot=s,i(`headX`,-a*.07,5),r.brake=0;let l=n.KeyX||s>0?1:n.KeyZ?-1:0;l&&l!==this.stK&&(r.step++,r.stepDir=l),this.stK=l,i(`still`,a||o||s||l||n.Space||n.KeyE?0:1,6);let u=performance.now()/1e3;return i(`tilt`,a*.1+Math.sin(u*1.3)*.03,5),i(`hands`,+!n.KeyH,6),r.armsUp=r.oneUp=+!!n.KeyE,r.arms=null,r.spread=o*.4,r}};function v5(e){let t=(t,n=e)=>p5(n.map(e=>e[t])),n=t(`torso`),r=e.filter(e=>e.feet),i=e.filter(e=>e.knees),a=r.length>e.length*.6,o=i.length>e.length*.6,s=e=>e.hx*.9+e.sx*.1,c=(e,t)=>p5(e.map(t))/n;return{tilt:Math.max(-.15,Math.min(.15,t(`tilt`))),torso:n,shW:t(`shW`),sy:t(`sy`),hy:t(`hy`),hx:t(`hx`),sx:t(`sx`),tv:(t(`hy`)-t(`sy`))/n,tip:c(e,e=>e.sx-e.hx),feet:a,knees:o,off3:a?c(r,e=>s(e)-e.ax):0,off2:o?c(i,e=>s(e)-(2*e.kx-e.hx)):0,spread:a?c(r,e=>e.spread):.5,kSpread:o?c(i,e=>e.kSpread):.5,toeIn:a?c(r,e=>e.toeIn):-.1,dA:a?c(r,e=>e.dA):0,dK:o?t(`dK`,i):0,leg:a?c(r,e=>e.ay-e.hy):0}}var y5={a:`Alex`,b:`Willa`,g:`Georgie`},b5={boots:`a`,glide:`g`,pizza:`b`,turns:`a`,chair:`g`,cello:`b`,summit:`a`,paradise:`b`,free:`g`},x5={cam_hi:`a: Hi, Uncle Michael!`,cam_hi__2:`a: Step back until we can see all of you. Move the coffee table, and no slippery socks.`,cam_hi__3:`g: You have to do everything we say. It's the rules.`,cam_still:`b: Now stand like you're waiting for ice cream. Soft knees, hands in front. And freeze!`,cam_right:`a: Lean onto your right foot. The way that feels normal. Don't show off.`,cam_left:`a: And onto your left.`,cam_done:`b: Your ski boots are fitted! [laugh] They look so silly.`,arrive:`a: Welcome to Blue Mountain! It's the real one, Uncle Michael. Same slopes, same lifts, same lodge.`,arrive__2:`g: You're our favorite uncle. So we're not going to let you crash. Much.`,shadow1:`b: See that shadow on the snow? That's you! It copies everything you do, so you can check if you look good.`,shadow2:`g: Wave at it! Wave, wave, wave!`,shadow3:`g: Look, your shadow waved back! [laugh]`,boots1:`a: Okay, ski boots. They only bend forward. So bend your ankles and your knees, and feel your shins press on the front of the boot. Now hold it.`,boots_ok:`a: That's it! Shins on the front. That's how you steer, and how you stop.`,boots_hint:`b: Knees forward, over your toes! Squish a grape with your shin. And don't stick your bottom out.`,click1:`a: Now your skis. Start with the right. Toe in, lift, and stamp your heel!`,click2:`g: Clunk! Now the left.`,click_ok:`b: Clunk! Now your feet are longer than Georgie.`,click_ok__2:`g: Hey!`,click_hint:`g: Big stamp! Like there's a spider!`,stance1:`a: This is how you stand for everything. Feet as wide as your hips. Knees soft. Hands up in front, like you're holding a big steering wheel. Weight in the middle of both feet.`,stance2:`a: Hold it there. I'm checking.`,stance_ok:`a: Perfect. If you ever feel wobbly, come back to that.`,step1:`b: To get up a hill, turn your skis across it, so they can't slide away. Then walk up sideways, like a crab.`,step2:`g: Four crab steps! Up to your right. Go!`,step_ok:`g: [laugh] You're a really good crab.`,step_ok__2:`b: That's how you go back for a glove you dropped. You will drop a glove.`,step_hint:`b: Step to your right. Little steps, and bring the other foot over to join it.`,fall1:`a: Now, falling over. Everybody does it. Sit down to the side, the uphill side. Arms forward, don't put a hand down, and stay down until you've stopped sliding.`,fall2:`a: Watch me. Down I go. Skis across the hill, and below me. Feet tucked in close, hands forward, and up I come.`,fall3:`g: Your turn! You stay on your feet, and we'll do the falling for you. Ready? Timber!`,fall4:`a: Skis across the hill. Crouch down small, hands in front of you, and stand up over your feet.`,fall_ok:`b: You're up! That's the most tiring part of the whole day, and you already did it.`,gl_intro:`g: Now we slide! And you get a job. Hold out both hands, like you're carrying a tray.`,gl_go:`g: It's three hot chocolates, and they're ours. So don't spill. It gets flat at the bottom, and you'll stop all by yourself.`,gl_go__2:`b: Hands level, knees soft, look at the lodge. Go!`,gl_look:`a: Look where you want to go, Uncle Michael! Not at your skis. They're still there.`,spill:`g: [gasp] My marshmallows!`,gl_good:`b: You skied! You actually skied!`,gl_good__2:`g: And I still have my marshmallows. [laugh] Best uncle ever.`,gl_retry:`g: Uncle Michael, the snow is drinking my hot chocolate. Hands level, and out in front. Try again.`,gl_ok:`g: You spilled some of mine.`,gl_ok__2:`a: But you skied down a hill! We'll keep an eye on those hands.`,pf_balance:`a: Look, this is us practicing balance! Eyes up, knees soft, arms out. Skiing starts exactly like that.`,pf_balance__2:`g: I never fall off. [laugh] Almost never.`,pf_treat:`g: Remember this? Learning to ski means ice cream after. That's the rule.`,pf_treat__2:`b: That is not a rule. [laugh] But it should be.`,pf_turn:`a: See this picture? Everybody's leaning! Turning starts like that. Your weight goes over onto one foot.`,pf_ride:`b: You've been on rides with us before, so a chairlift is easy. It's slow, and nobody screams.`,pf_ride__2:`g: I might scream. [laugh]`,pf_cello:`a: And we know you can play! Look. Long, smooth bows. That's just how your turns should feel.`,pf_top:`b: We've been to the top of something with you before, remember? This one has snow on it.`,pf_love:`g: This is my favorite one. You're our favorite uncle. We voted.`,pf_love__2:`a: It was unanimous. [laugh]`,pz_photo:`b: We found a picture of you making pizza. [laugh] So you're going to be great at this.`,pz1:`b: Because pizza is how you stop! Watch me. Tips of your skis close together, heels pushed apart. See? One big slice.`,pz2:`b: You try. Push both heels out, toes in, and bend your knees a little.`,pz_ok:`b: That's a slice! Same weight on both feet. Those are your brakes.`,pz_hint:`b: Heels out wider! Toes stay close. Knees forward, and don't sit back.`,pz_dial1:`a: Now use it to pick your speed. Little slice, you go faster. Big slice, you go slower. Keep the needle in the green.`,pz_big:`b: Bigger slice!`,pz_small:`b: Smaller slice! Let it run.`,pz_nice:`a: Just right. Hold it there.`,pz_dial_ok:`a: You're choosing your own speed! That's real skiing.`,pz_dial_no:`a: Almost. It's not just on or off. You can do a medium slice, too.`,pz3:`b: Now stopping. Four hungry people, four red boxes. Stop in the box, and they get their pizza.`,pz_hit1:`b: Delivered! Still hot!`,pz_hit2:`g: Can I have a slice?`,pz_hit3:`a: They gave you a tip! I'll look after it.`,pz_hit4:`b: Four out of four! You're our best pizza guy. [laugh]`,pz_long:`g: Uncle Michael! You skied right past them! [laugh]`,pz_long__2:`b: Start your slice earlier. Stopping takes longer than you think.`,pz_short:`b: Too soon! They can smell it, but they can't reach it. Let it run a tiny bit more.`,pz_retry:`b: Let's do that again. Start your slice way before the box.`,pz_done:`a: You can stop wherever you want. That's what makes a mountain fun.`,pz_done2:`a: You're getting it. On real snow, spend your first half hour just doing this.`,t1:`a: Turning! Make a small pizza, and keep it. To go left, lean on your right foot. To go right, lean on your left.`,t2:`a: I know it sounds backwards. But in a pizza, your right ski already points left. So stand on it, and that's where you go. Lean on your right foot now.`,t3:`b: There it goes! Now the left foot.`,t_hint:`a: Really stand on that foot, until the other one feels light. Move your whole body over it.`,t_one_l:`a: One turn. Small pizza, lean on your right foot, and stay on it. You'll come around to the left, across the hill, and stop.`,t_one_r:`a: Now the other way. Lean on your left foot, and stay on it till you stop.`,t_one_ok:`a: See? Pointing across the hill stopped you. Turning is a brake, too!`,t_one_no:`a: You let go a little early. Stay on that foot until you've come all the way around.`,t4:`g: Now ring the cowbells! Turn at each one, and ding it!`,t_r:`a: Right foot!`,t_l:`a: Left foot!`,t_bank:`a: You're tipping just your shoulders. It works, but it's wobbly. Move your hips over that foot, too.`,t_retry:`a: Let's try those again. Start each turn a little sooner, and stay on that foot.`,t_done:`g: Ding, ding, ding! You did it!`,t_done__2:`a: You're steering a real turn. With your feet. I'm so proud of you.`,t_done2:`b: You rang some of them. The rest are still waiting. [laugh]`,t_done2__2:`a: Linking turns takes a while, and that's normal. We'll keep practicing.`,bt_boots:`g: Can I be the teacher now?`,bt_boots__2:`a: You are a teacher. We're all teachers.`,bt_boots__3:`g: Then I say it's snack time.`,bt_boots__4:`b: Denied!`,bt_pizza:`g: What kind of pizza is it?`,bt_pizza__2:`b: It's a ski pizza. It's pretend.`,bt_pizza__3:`g: [gasp] So there's no pizza?`,bt_pizza__4:`a: Georgie. Focus.`,bt_turn:`b: He's better than Alex was on her first day.`,bt_turn__2:`a: I was four!`,bt_turn__3:`b: You skied into a snowman. [laugh]`,bt_turn__4:`a: He was in my way.`,bt_lift:`g: I spy, with my little eye, something white.`,bt_lift__2:`b: Is it snow?`,bt_lift__3:`g: How did you know?`,bt_lift__4:`a: It's been snow every time, Georgie. [laugh]`,bt_top:`b: Who's the best skier? Be honest, Uncle Michael.`,bt_top__2:`a: He can't say. We'd all be mad.`,bt_top__3:`g: He can whisper it to me.`,bt_top__4:`b: He's our favorite uncle, so he gets to pick. After hot chocolate.`,bt_par:`g: Alex, Willa's skiing in my spot!`,bt_par__2:`b: It's a mountain! There are lots of spots!`,bt_par__3:`a: Both of you, watch Uncle Michael. He's actually doing it right.`,cup_hi:`g: It's the Blue Mountain Cup! Two skiers, one trophy, and no crying!`,cup_hi__2:`b: You cried last time.`,cup_hi__3:`g: That was different!`,cup_fit:`a: Stand side by side, with lots of room between you. Red on the left, blue on the right.`,cup_still:`b: Now stand still. Both of you. No tickling!`,cup_right:`a: Everybody lean on your right foot.`,cup_left:`a: And your left.`,cup_fitted:`g: You're both ready! Let's race!`,cup_sl:`a: The first race is the slalom! You have to ski between the flags. If you miss a gate, we add two seconds.`,cup_sl__2:`g: And no pushing!`,cup_pz:`b: Pizza Panic! Go as fast as you dare, then stop as close to the line as you can.`,cup_pz__2:`a: But if you slide over it, it doesn't count.`,cup_round:`a: One more try. Your best one counts.`,cup_jp:`g: The jump park! My favorite!`,cup_jp__2:`a: Bend down low before the jump, then stand up tall at the top. Keep your real feet on the floor.`,cup_jp__3:`b: In the air, arms up for a starfish, crouch for a cannonball, or lean to spin!`,cup_safe:`a: This part is pretend. On real snow, no jumps until your instructor teaches you.`,cup_red1:`a: Red wins that one!`,cup_red2:`g: Red, red, red! Go red!`,cup_blue1:`b: Blue wins that one!`,cup_blue2:`g: Blue is so fast!`,cup_tie:`a: It's a tie! I've never seen that before.`,cup_close:`b: It's so close!`,cup_over:`b: Way over the line! [laugh]`,cup_miss:`a: You missed a gate! Keep going!`,cup_air1:`g: [gasp] So high!`,cup_air2:`b: Ooh, style points!`,cup_air3:`g: Ten! Ten out of ten!`,cup_tumble:`b: Snow face! [laugh]`,cup_champ_r:`a: The champion of Blue Mountain is red!`,cup_champ_b:`a: The champion of Blue Mountain is blue!`,cup_champ_t:`a: You both win! You have to share the trophy.`,cup_end:`g: Loser makes the hot chocolate! [laugh]`,tz_up1:`g: Uncle Michael, that's up. The mountain goes down.`,tz_up1__2:`a: Lean on the other foot, and your skis will swing around.`,tz_up2:`b: Are you parked? [laugh] Lean on one foot, and let's go!`,tz_up3:`g: I'm growing old over here!`,tz_lean1:`a: You're going straight. Lean onto one foot, and wait for the skis to come around.`,tz_lean2:`b: Lean more, Uncle Michael! Like you're trying to look around a tree.`,tz_lean3:`g: Lean, lean, lean!`,tz_bell1:`g: You missed it! It was right there!`,tz_bell2:`b: That bell is so sad now. [laugh]`,tz_bell3:`a: Start the next one sooner. You've got it.`,tz_good1:`b: Did you see that? That's our uncle!`,tz_good2:`g: You're almost as good as me.`,tz_good3:`a: That was a really good turn. I'm not just saying it.`,c1:`g: Chairlift! Go get a real chair, and put it right behind you. A strong one. Not the one with wheels.`,c1__2:`a: Seriously, not the one with wheels. Raise a hand when you're back.`,c1k:`g: Chairlift! Look over your shoulder, and wait for the chair to come to you.`,c2:`a: Don't move your feet. Look behind you, and put a hand on the chair back there. Got it? Here it comes, and, sit!`,c_sit:`g: This is the best part! You get to sit down.`,c_sit__2:`b: Bar down! And no swinging, Georgie.`,c_quiz:`a: There's a code that everybody on the mountain follows. This is a test, Uncle Michael. Lean left or right to answer.`,q1:`a: Somebody is skiing below you. Who has the right of way?`,q1y:`a: They do! Always. They can't see you coming, so it's your job to miss them.`,q2:`b: You need a rest. Where should you stop?`,q2y:`b: At the side, where people can see you from above. Never in the middle, and never under a bump.`,q3:`g: You're about to go again. Where do you look first?`,q3y:`g: Up the hill! See who's coming, then go. Then snacks.`,q4:`a: You're not sure how to get on a lift. What do you do?`,q4y:`a: Tell the lift person it's your first time. They'll slow it down. It's their job, and they're really nice.`,q_no:`g: Nope! [laugh] I knew that one, and I'm little.`,c_ready:`a: Here comes the top. Bar up, tips up, and stay sitting until your skis touch the snow.`,c_stand:`a: Now! Stand up, and let them slide!`,c_off:`b: Yes! No pizza on the ramp, just glide. And keep moving, so nobody lands on your head.`,ce1:`b: Now the whole run, top to bottom, linking your turns. And you get a cello.`,ce1__2:`g: A real one?`,ce1__3:`b: Shh. It's magic. Just listen.`,ce2:`b: Every turn plays a note. Lean on one foot until you're pointing almost across the hill, then the other. The more you finish the turn, the slower you go.`,ce_slow:`b: No rush! Finish that turn.`,ce_fast:`a: You're going fast! Finish the turn, all the way across the hill. Still too fast? Make a pizza!`,ce_end:`b: That was you! You played that! With your feet!`,ce_end__2:`g: I did a dance to it! [laugh]`,ce_end2:`b: I could hear the song in there! Rounder, slower turns will bring it out.`,b1:`a: One more lift, and it's the big one. All the way to the top! Real chair behind you again, please. Raise a hand when it's there.`,b2:`b: Look at the light! These slopes face north, so in winter the sun goes to bed behind the mountain.`,b2__2:`g: I don't want to go to bed.`,b3:`a: The trail down is called Paradise. It's green, and it's a mile long. You'll use everything we taught you.`,b4:`a: If it feels too fast, you've got two brakes. Finish your turn across the hill, and make a bigger pizza. Use them early.`,b5:`a: And on the real mountain, stay on the beginner slopes until your real instructor says you're ready. You're only up here because you're in your living room.`,b5__2:`g: We're still the best instructors, though.`,g1:`b: Paradise! Before we go, what do we do first?`,g_people:`a: Slower skier ahead. They have the right of way, so give them lots of room.`,g_people_ok:`a: That was perfect. Lots of room, and no surprises.`,g_people_no:`a: Too close! Give them more room. Slow down behind them, then go wide.`,g_rest:`b: Let's take a breather. You pick the spot. Where would you stop?`,g_rest_ok:`b: Perfect parking! Out of the way, and easy to see. When you're ready, look uphill, and go.`,g_rest_no:`b: Next time, get closer to the edge, so people can get past. But good stopping!`,g_ghost:`g: Look who's next to you! That's you, on your first run today. [laugh] Look how scared he is! Wave at him!`,g_lights:`b: Ooh, the lights are coming on! You're a night skier now.`,g_dark:`g: Um. Who turned off the mountain?`,g_dark__2:`a: It's okay. That one was on purpose.`,g_torch:`a: On special nights, the instructors ski down together in the dark, carrying fire. Put your hand up, Uncle Michael. This one's yours.`,g_home:`g: There's the lodge! They all came out to see you! Finish with your biggest pizza!`,g_end:`b: You did it! You did it! Best uncle in the whole world!`,g_end__2:`a: Real snow is slipperier, and the boots are heavier. So start small, take the lesson, and it'll all come back to you.`,g_end__3:`g: And then you buy us hot chocolate. [laugh]`,k_hands:`a: Hands up! Out in front, where you can see them.`,k_knees:`a: Soften your knees. Shins on the front of the boots.`,k_fast:`b: Whoa! Big slice of pizza! Slow it down!`,k_better:`a: There it is. Much better!`,k_better2:`b: Yes! Did you feel that?`,edge:`a: Too close to the trees! Look at the middle of the trail, and turn towards it.`,fall:`b: [gasp] Are you okay?`,fall__2:`g: That was AWESOME! Do it again! [laugh]`,up:`g: He's alive! [laugh]`,lost:`g: Uncle Michael? Where did you go? Come back in the picture! Did you get snacks?`,t_watch:`a: Watch me do one first. Right foot, and wait for it. Wait for it. And, stop!`,t_watch2:`a: Now the other way. Left foot, around I come, and stop.`,b6:`b: See everybody down there? Every one of them was terrible at this, once.`,b6__2:`g: Not as terrible as Uncle Michael. [laugh]`,g_mid1:`a: Big, round turns. You're really skiing, Uncle Michael!`,g_mid2:`b: Listen. It's so quiet.`,g_mid2__2:`g: I can be quiet!`,g_mid2__3:`a: You really can't.`,g_mid3:`g: See all the fire up ahead? They're all waiting for you! We told them you're famous.`,g_mid4:`b: This is my favorite part. Hold your fire up high!`,c_clear:`a: Now push that real chair way out of the way. You're going to need the room.`,r_intro1:`a: Quick question, before we go. Two answers on the screen. Lean left or right to pick one, and hold it.`,ce_retry:`b: I could hear the song in there! Once more, from the top. Longer turns this time.`,b4q:`a: Pop quiz! Halfway down, it starts to feel too fast. What do you do?`,t_wedge:`a: Keep a small pizza while you turn. It holds you steady.`,c_poles:`g: Poles in one hand. Here we go!`,c_early:`a: Not yet! Stay sitting. Wait for the snow.`,c_missed:`b: You missed it! [laugh] Stay sitting. They'll stop the lift for you. It happens every day.`,pz_feet:`a: We can't see your feet from here. So push your heels out, and bend your knees as you do it. Then we'll know.`,r_look:`a: Always. Up the hill first.`,r_intro:`a: Quick question, before we go.`,r_slow:`a: Two good brakes. A bigger pizza, or finishing your turn across the hill.`,r_foot:`a: Right foot, to go left. Weird, but true.`,r_stance:`a: Hands in front, shins on the boots. Start there, every time.`,p1:`a: Nice one!`,p2:`b: Yes! Just like that.`,p3:`a: Ooh, that was a good one.`,p4:`g: Go, Uncle Michael!`,p5:`b: [laugh] You love this!`,tryagain:`a: Let's do that one again, from the top.`,moveon:`a: We'll come back to that one. Let's keep going.`,free1:`a: You can ski the whole mountain in here! On the real one, stay on the greens until an instructor moves you up.`,free1__2:`g: Race you to the bottom!`},S5=e=>x5[e][0],C5=e=>e.replace(/^[abg]: /,``).replace(/\s*\[(laugh|chuckle|gasp)\]\s*/g,` `).trim(),w5={C:0,D:2,E:4,F:5,G:7,A:9,B:11},T5=e=>{let t=/([A-G])(#?)(\d)/.exec(e);return 440*2**((w5[t[1]]+ +!!t[2]+(+t[3]+1)*12-69)/12)},E5=`G2 D3 B3 A3 B3 D3 B3 D3|G2 D3 B3 A3 B3 D3 B3 D3|G2 E3 C4 B3 C4 E3 C4 E3|G2 E3 C4 B3 C4 E3 C4 E3|G2 F#3 C4 B3 C4 F#3 C4 F#3|G2 F#3 C4 B3 C4 F#3 C4 F#3|G2 G3 B3 A3 B3 G3 B3 G3|G2 G3 B3 A3 B3 G3 B3 F#3|G2 E3 B3 A3 B3 G3 F#3 G3|E3 G3 F#3 G3 B2 D3 C#3 B2|C#3 G3 A3 G3 A3 G3 A3 G3|C#3 G3 A3 G3 A3 G3 A3 G3|F#3 A3 D4 C#4 D4 A3 G3 A3|F#3 A3 G3 A3 D3 F#3 E3 D3|E2 B2 G3 F#3 G3 B2 G3 B2|E2 B2 G3 F#3 G3 B2 G3 B2|E2 C#3 D3 E3 D3 C#3 B2 A2|G3 F#3 E3 D4 C#4 B3 A3 G3|F#3 E3 D3 D4 A3 D4 F#3 A3|D3 E3 F#3 A3 G3 F#3 E3 D3`.split(`|`).map(e=>e.trim().split(` `)),e7=[`G3 B3 D4`,`G3 B3 D4`,`G3 C4 E4`,`G3 C4 E4`,`A3 C4 F#4`,`A3 C4 F#4`,`G3 B3 D4`,`G3 B3 D4`,`G3 B3 E4`,`G3 B3 E4`,`A3 C#4 G4`,`A3 C#4 G4`,`A3 D4 F#4`,`A3 D4 F#4`,`G3 B3 E4`,`G3 B3 E4`,`G3 C#4 E4`,`A3 C#4 G4`,`A3 D4 F#4`,`A3 C4 F#4`],t7=class{constructor(){this.bar=0,this.voices={},this.vol=1}async start(){if(this.ac)return this.ac.resume();let e=this.ac=new AudioContext({latencyHint:`interactive`});this.master=e.createDynamicsCompressor(),this.master.threshold.value=-14,this.out=e.createGain(),this.master.connect(this.out).connect(e.destination),this.sfx=e.createGain(),this.music=e.createGain(),this.music.gain.value=.9,this.talk=e.createGain(),this.talk.gain.value=1.25,this.an=e.createAnalyser(),this.an.fftSize=256,this.talk.connect(this.an),this.ab=new Uint8Array(256);for(let e of[this.sfx,this.music,this.talk])e.connect(this.master);let t=e.sampleRate*2.6,n=e.createBuffer(2,t,e.sampleRate);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let e=0;e<t;e++){let n=e/t;i+=(Math.random()*2-1-i)*(.75-n*.6),r[e]=i*(1-n)**3.2}}this.verb=e.createConvolver(),this.verb.buffer=n;let r=e.createGain();r.gain.value=.55,this.verb.connect(r).connect(this.music);let i=this.nb=e.createBuffer(1,e.sampleRate*3,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=(t,n,r)=>{let a=e.createBufferSource();a.buffer=i,a.loop=!0;let o=e.createBiquadFilter();o.type=t,o.frequency.value=n,o.Q.value=r;let s=e.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.sfx),a.start(0,Math.random()*2),{b:o,g:s}};this.wind=o(`bandpass`,380,.7),this.air=o(`lowpass`,240,.4),this.glide=o(`bandpass`,1500,.5),this.scrape=o(`highpass`,2400,.4),this.air.g.gain.value=.05,this.body=e.createGain();let s=this.body;for(let[t,n,r]of[[102,5,5],[196,5,6],[300,3,3],[560,2.5,4],[1050,1.6,2.5],[2300,1.2,2]]){let i=e.createBiquadFilter();i.type=`peaking`,i.frequency.value=t,i.Q.value=n,i.gain.value=r,s.connect(i),s=i}let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=4200,s.connect(c);let l=e.createGain();l.gain.value=.75,c.connect(l).connect(this.music),c.connect(this.verb)}async loadVoices(){await Promise.all(Object.keys(x5).map(async e=>{try{let t=await fetch(new URL(`./voice/${e}.mp3`,document.baseURI));t.ok&&(this.voices[e]=await this.ac.decodeAudioData(await t.arrayBuffer()))}catch{}}))}len(e){return this.voices[e]?.duration||Math.max(1.2,C5(x5[e]).length*.06)}speak(e){let t=this.voices[e],n=this.ac;if(this.hush(),!t||!n)return this.len(e);let r=this.cur=n.createBufferSource();r.buffer=t,r.connect(this.talk),r.start();let i=n.currentTime;return this.music.gain.setTargetAtTime(.45,i,.15),this.music.gain.setTargetAtTime(.9,i+t.duration,.4),t.duration}level(){if(!this.an)return 0;this.an.getByteTimeDomainData(this.ab);let e=0;for(let t of this.ab)e=Math.max(e,Math.abs(t-128));return Math.min(1,e/60)}hush(){try{this.cur?.stop()}catch{}this.cur=null}ski(e,t,n,r=!0){if(!this.ac)return;let i=this.ac.currentTime,a=r?Math.min(1,e/12):0,o=(e,t)=>e.setTargetAtTime(t,i,.09);o(this.wind.g.gain,a*a*.34),o(this.wind.b.frequency,280+a*800),o(this.glide.g.gain,a*.07),o(this.glide.b.frequency,900+a*1700),o(this.scrape.g.gain,Math.min(1,a*2.4)*(t*.1+n*.06))}burst(e=900,t=.35,n=.4,r=`lowpass`){let i=this.ac;if(!i)return;let a=i.createBufferSource();a.buffer=this.nb;let o=i.createBiquadFilter();o.type=r,o.frequency.value=e;let s=i.createGain(),c=i.currentTime;s.gain.setValueAtTime(n,c),s.gain.exponentialRampToValueAtTime(8e-4,c+t),a.connect(o).connect(s).connect(this.sfx),a.start(c,Math.random()*2,t+.1)}tone(e,t=.8,n=.12,r=`sine`,i=0,a){let o=this.ac;if(!o)return;let s=o.createOscillator(),c=o.createGain(),l=o.currentTime+i;s.type=r,s.frequency.value=e,c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+.008),c.gain.exponentialRampToValueAtTime(4e-4,l+t),s.connect(c),c.connect(a||this.sfx),c.connect(this.verb),s.start(l),s.stop(l+t+.05)}bell(){let e=520+Math.random()*70;for(let t of[0,.16,.27])for(let[n,r]of[[1,.1],[1.51,.07],[2.26,.05],[3.4,.03]])this.tone(e*n,.5,r,`triangle`,t)}chime(e=0){[`G4`,`B4`,`D5`,`G5`].slice(0,2+e).forEach((e,t)=>this.tone(T5(e),1.4,.09,`sine`,t*.09))}thud(){this.burst(300,.5,.9),this.burst(2600,.8,.25,`highpass`)}crash(){this.burst(120,1.1,1.1),this.burst(700,.7,.9),this.burst(3e3,1.5,.4,`highpass`);for(let[e,t]of[[90,1900],[170,2600],[330,1500],[520,2200],[800,1700],[1050,2500]])setTimeout(()=>{this.burst(t,.07,.5,`bandpass`),this.tone(t*.12,.1,.15,`square`)},e)}click(){this.burst(3200,.05,.3,`bandpass`),this.tone(210,.09,.2,`square`)}boom(e=0){setTimeout(()=>{this.burst(130,1.3,1),this.burst(4200,1.1,.1,`highpass`)},e)}bow(e,t,n,r,i=0,a=1){let o=this.ac,s=T5(e),c=o.createGain(),l=o.createBiquadFilter();l.type=`lowpass`,l.Q.value=.8,l.frequency.setValueAtTime(s*2.5,t),l.frequency.linearRampToValueAtTime(Math.min(6500,s*(4+r*7*a)),t+.07),l.frequency.linearRampToValueAtTime(s*3,t+n),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+.045),c.gain.setValueAtTime(r*.9,t+n*.75),c.gain.linearRampToValueAtTime(0,t+n+.1);let u=o.createOscillator(),d=o.createGain();u.frequency.value=5.1+Math.random()*.5,d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(n>.35?7:3,t+Math.min(n,.4)),u.connect(d),u.start(t),u.stop(t+n+.15);for(let[e,r,i]of[[`sawtooth`,-3,.5],[`sawtooth`,4,.4],[`triangle`,0,.35]]){let a=o.createOscillator(),c=o.createGain();a.type=e,a.frequency.value=s,a.detune.value=r+(Math.random()-.5)*4,d.connect(a.detune),c.gain.value=i,a.connect(c).connect(l),a.start(t),a.stop(t+n+.15)}let f=o.createBufferSource(),p=o.createBiquadFilter(),m=o.createGain();f.buffer=this.nb,p.type=`bandpass`,p.frequency.value=2600,m.gain.setValueAtTime(r*.1,t),m.gain.exponentialRampToValueAtTime(r*.012,t+.12),f.connect(p).connect(m).connect(c),f.start(t,Math.random(),n+.1);let h=o.createStereoPanner();h.pan.value=i,l.connect(c).connect(h).connect(this.body)}stroke(e=.6,t=2.4,n=0){let r=this.ac;if(!r)return;let i=this.bar++%E5.length,a=E5[i],o=Math.max(.17,Math.min(.31,t/8)),s=Math.max(r.currentTime+.02,this.next||0);if(!(s-r.currentTime>1.2)&&(a.forEach((t,n)=>{let r=n===0?1.25:n===4?1.08:.9;this.bow(t,s+n*o,o*(n===0?1.7:1.05),.16*(.55+e*.6)*r,-.1)}),this.next=s+8*o,n>0&&(e7[i].split(` `).forEach((e,t)=>this.bow(e,s,o*7.6,.045*n,[-.6,.1,.6][t],.5)),n>.6&&this.bow(a[0].replace(/\d/,e=>Math.max(1,e-+(e>2))),s,o*7.6,.09*n,.3,.6),n>.85))){let e=e7[i].split(` `)[2];this.bow(e.replace(`4`,`5`),s+o*2,o*5.4,.035,.45,.6)}}cadence(e=1){let t=this.ac;if(!t)return;let n=Math.max(t.currentTime+.05,Math.min(this.next||0,t.currentTime+1.5));[[`G2`,.16],[`D3`,.13],[`B3`,.11],[`G4`,.08*e],[`D4`,.07*e]].forEach(([e,t],r)=>this.bow(e,n+r*.07,3.8,t,(r-2)*.25)),this.next=n+4}pad(e,t=6,n=.035){let r=this.ac;r&&e.split(` `).forEach((e,i)=>this.bow(e,r.currentTime+.05+i*.25,t,n,(i-1)*.4,.35))}},n7=(e=0,t=0,n=0)=>new H(e,t,n),r7=(e,t,n)=>Math.min(n,Math.max(t,e)),i7=e=>e[Math.random()*e.length|0],a7=e=>Math.atan2(Math.sin(e),Math.cos(e)),o7=[[`boots`,`Boots and balance`],[`glide`,`First slide`],[`pizza`,`Stopping`],[`turns`,`Turning`],[`chair`,`The chairlift`],[`cello`,`Linking turns`],[`summit`,`To the top`],[`paradise`,`Paradise`]],s7={stance:`Balanced stance`,step:`Side-stepping uphill`,getup:`Getting up after a fall`,glide:`Gliding with quiet hands`,wedge:`Setting your speed with a wedge`,stop:`Stopping where you choose`,park:`Choosing a safe place to stop`,turn:`Turning both ways`,link:`Linking turns`,shape:`Slowing down by finishing turns`,lift:`Riding a chairlift`,code:`The skier’s code`,space:`Giving others room`},c7=class{constructor(e){this.G=e;let t={};try{t=JSON.parse(localStorage.firstTracks||`{}`)}catch{}this.score={skills:{},...t},this.stuff=[],this.hooks=[]}get cam(){return this.G.body.mode===`camera`}save(){try{localStorage.firstTracks=JSON.stringify(this.score)}catch{}}mark(e,t,n){let r=this.score.skills[e];(!r||t>=r[0])&&(this.score.skills[e]=[t,n]),this.save()}add(e){return this.G.scene.add(e),this.stuff.push(e),e}wipe(){for(let e of this.stuff)e.removeFromParent(),e.traverse(e=>e.geometry?.dispose());this.stuff=[]}clean(){this.told=new Set,this.wipe(),this.hooks=[];let e=this.G;e.ui.checks(null),e.ui.ring(0),e.nell.gap=9,e.nell.at=null,e.o={frozen:!0},e.p.chair=null,e.p.fall=e.p.spin=0,e.fallDrill=!1,e.nell.demo={},e.nell.fixed=null,e.body.kw=0,e.p.helped=0,e.props.hideMovers=!1,e.sky.power=1,e.snow.u.amt.value=.12,e.torchK=0,e.ghost.g.visible=!1;for(let t of[`stat`,`prompt`])e.ui[t](``);e.ui.choice(null),e.ui.dial(null),e.ui.card(null),e.p.tracks.clear();for(let t of Object.values(e.crew))t.tracks.clear(),t.in=0;for(let t of Object.values(e.props.lifts))t.speed=2.6}async play(e){let t=this.G;t.newRun();let n=o7.map(e=>e[0]);try{if(e===`free`)return this.current=`free`,await t.fadeTo(()=>{t.lead(b5.free),this.clean(),this.free_set()}),await this.free();for(let r=Math.max(0,n.indexOf(e));r<n.length;r++)this.current=n[r],this.score.at=n[r],this.save(),await t.fadeTo(()=>{t.lead(b5[n[r]]),this.clean(),this[n[r]+`_set`]()}),await this[n[r]]()}catch(e){if(e!==`stop`)throw console.error(e),e}}school(e,t=0){let n=this.G.m.routes.school;this.G.p.put(n,n.len-e,t),this.G.nell.mode=`guide`,this.G.nell.put(4.4,t+1.1)}async ask([,e,t,n],r,i,a){let o=this.G,s=o.body;o.ui.choice([e,t],0,r),i&&o.say(i);let c=0,l=0,u=0,d=0,f=0,p=await o.until(n=>{d+=n;let i=this.cam?r7(s.s.lean*.8+s.s.headX*3+(s.s.sink>.45&&s.s.bank||0),-1,1):-s.s.lean,a=Math.abs(i)<.45?0:Math.sign(i)*Math.min(1,(Math.abs(i)-.45)/.35+.55);a||(f=1),u+=((f||d>4?a:0)-u)*(1-Math.exp(-n*2.6)),o.p.chair||(o.p.spin=u*1.1);let p=Math.abs(u)>.55?Math.sign(u):0;return c=p&&p===l&&a===0?Math.max(0,c-n*2):p&&p===l?c+n:0,l=p,o.ui.choice([e,t],l,r,c/1.4),c>1.4},30),m=e=>{o.p.spin*=Math.exp(-e*5),Math.abs(o.p.spin)<.01&&(o.p.spin=0,this.hooks=this.hooks.filter(e=>e!==m))};this.hooks.push(m);let h=p&&l===n;return o.snd[h?`chime`:`click`](2),o.ui.choice([e,t],n,r),p&&!h&&await o.say(`q_no`),a&&await o.say(a),o.ui.choice(null),h}async recall(e,t,n){let r=!this.asked;return this.asked=1,this.ask(e,t,r?`r_intro1`:`r_intro`,n)}async photo(e,t){let n=this.G,r=n.photos?.[e];r&&(n.ui.card(r),n.snd.click(1),await n.say(t),await n.sleep(1.2),n.ui.card(null))}once(e,t){let n=this.G;return this.told.has(e)?(t&&n.ui.prompt(t,``,``,2),Promise.resolve()):(this.told.add(e),n.say(e,1))}async fetchChair(e){let t=this.G,n=t.body;t.say(e),t.o.away=1,t.ui.prompt(`Put a sturdy chair behind you`,`Raise a hand when it’s there`),await t.sleep(3),await t.until(()=>n.seen&&(n.s.oneUp||n.s.armsUp),60),t.o.away=0,t.ui.prompt(``),t.snd.chime(0)}async hold(e,t,n={}){let r=this.G;n.prompt&&r.ui.prompt(n.prompt,n.sub||``);let i=0,a=0,o=n.every||9,s=0,c=await r.until(c=>(a+=c,i=e()&&(!this.cam||r.body.seen)?i+c:Math.max(0,i-c*1.5),r.ui.ring(r7(i/t,0,1)),a>o&&i<.15&&(o=a+(n.every||9),s++,n.hint&&r.say(n.hint,1)),i>=t),n.max||45);return r.ui.ring(0),r.ui.prompt(``),c&&r.snd.chime(1),!!c}async attempts(e,t,n){let r;for(let i=0;i<e;i++){if(i&&await this.G.fadeTo(()=>n(i)),(r=await t(i)).ok)return r;i<e-1&&(this.G.o.frozen=!0,await this.G.say(r.say||`tryagain`))}return r}coach(e){let t=this.G,n={},r={},i=null,a=0;this.hooks.push(o=>{if(t.o.frozen||t.p.fall||this.cam&&!t.body.seen)return;let s=t.body.s;for(let[c,l,u]of e)n[c]=l(s)?(n[c]||0)+o:0,i===c?!n[c]&&t.t-a>1.2?(i=null,t.ui.prompt(``),t.t-a<9&&(t.snd.chime(0),t.say(i7([`k_better`,`k_better2`]),1))):t.t-a>9&&(i=null,t.ui.prompt(``)):!i&&n[c]>1.3&&t.t>(r[c]||0)&&t.t>(t.talkEnd||0)&&(i=c,a=t.t,r[c]=t.t+20,t.say(c,1),t.ui.prompt(u))})}get kHands(){return[`k_hands`,e=>this.cam&&e.hands<.35&&(e.conf?.hands??1)>.6,`Hands up in front`]}get kKnees(){return[`k_knees`,e=>this.cam&&(e.knees??1)<.1&&(e.conf?.knees??0)>.6,`Soften your knees`]}get kBank(){return[`t_bank`,e=>this.cam&&Math.abs(e.bank??0)>.55&&(e.conf?.bank??1)>.6,`Shoulders level, press the foot`]}get kFast(){return[`k_fast`,()=>(this.G.o.maxV||13)>8&&this.G.p.v>(this.G.o.maxV||13)*.9&&this.G.body.s.slow<.3,`Slow down: pizza`]}nudge(e){let t=this.G,n=t.p,r={up:[`tz_up1`,`tz_up2`,`tz_up3`],lean:[`tz_lean1`,`tz_lean2`,`tz_lean3`]},i=0,a=0,o=t.t+5,s=(e,n)=>{o=t.t+9;let i=r[e].find(e=>!this.told.has(e));i&&t.t>t.talkEnd&&(this.told.add(i),t.say(i,1)),t.ui.prompt(n,``,``,2.5)};this.hooks.push(r=>{if(t.o.frozen||n.fall||n.chair||this.cam&&!t.body.seen){i=a=0;return}let c=t.body.s;i=n.v<.7&&c.slow<.5&&Math.abs(n.off||0)>.8?i+r:0,a=Math.abs(c.lean)<.25&&n.v>1.5&&c.slow<.6?a+r:0,t.t<o||(i>.9?s(`up`,n.off>0?`Lean on your right foot`:`Lean on your left foot`):a>(e?7:9)&&(a=0,s(`lean`,`Lean onto one foot`)))})}boots_set(){this.G.sky.set(9.9),this.school(172),this.G.o={frozen:!0,pitch:-.04}}async boots(){let e=this.G,t=e.body,n=e.p,r=t.s,i=this.cam,a=e.nell;await this.swoop(),e.o.pitch=-.16,await e.say(`shadow1`),a.demo={wave:1},e.say(`shadow2`),await this.hold(()=>r.armsUp||r.oneUp,.6,{prompt:`Wave at your shadow`,sub:i?``:`Hold E`,max:14}),a.demo={},await e.say(`shadow3`),await this.photo(`balance`,`pf_balance`),a.demo={sink:.32},await e.say(`boots1`),await this.hold(()=>(r.knees??r.sink*3)>.3&&r.sink<.5,2,{prompt:`Knees and ankles forward`,sub:i?``:`Hold the down arrow`,hint:`boots_hint`,max:40})&&await e.say(`boots_ok`),e.o.pitch=-.2;let o=async(t,o,s,c)=>{a.demo={lift:t*.8},e.say(o);let l=!1,u=0,d=0,f=await e.until(n=>{let a=r.foot*t;return a>.4&&(l=!0),i&&(r.conf?.foot??1)<.4&&(u+=n),!l&&(d+=n)>9&&(d=-30,e.say(`click_hint`,1)),l&&a<.15||u>7},30);return e.snd.click(),e.snd.thud(),n.shake=.25,e.ui.prompt(``),f};e.ui.prompt(`Right foot up, then stamp`,i?``:`Tap 2`),await o(1,`click1`),e.ui.prompt(`Now the left`,i?``:`Tap 1`),await o(-1,`click2`),a.demo={},await e.say(`click_ok`),e.o.pitch=-.06,await e.say(`bt_boots`),await e.say(`stance1`),e.say(`stance2`);let s=()=>i&&r.conf.knees>.5,c=()=>(!i||t.seen)&&(!s()||r.knees>.1)&&r.hands>.45&&Math.abs(r.lean)<.4&&r.wedge<.75;this.checks=!0;let l=()=>[...i&&!s()?[]:[[`Knees soft`,i?r.knees>.1:1]],[`Hands in front`,r.hands>.45],[`Weight in the middle`,Math.abs(r.lean)<.4]],u=0,d=await e.until(t=>(u=c()?u+t:0,e.ui.checks(l()),u>3),40);e.ui.checks(null),d?(e.snd.chime(2),this.mark(`stance`,i?2:1,i?`Held all three parts of the stance together`:`The keyboard cannot see you stand. Try this one with the camera on`),await e.say(`stance_ok`)):(this.mark(`stance`,1,`Practise knees soft, hands in front, weight in the middle`),await e.say(`moveon`));let f=a7(n.route.at(n.s).yaw+Math.PI/2);a.demo={side:1},a.demo={side:-1};let p=Math.cos(f),m=Math.sin(f),h=n.x+Math.sin(f)*4.4,g=n.z-Math.cos(f)*4.4,_=0,v=0,y=()=>({x:h+p*(_*.42+.3),z:g+m*(_*.42+.3),yaw:a7(f+Math.PI)});a.at={...y(),snap:1},e.props.hideMovers=!0;let b=e=>{v+=e;let t=v/1.3%1;_=Math.min(4,Math.floor(v/1.3)+(t>.5?1:t*2)),a.demo={side:-1,lift:v>5.2?0:t<.5?-Math.sin(t*2*Math.PI):Math.sin((t-.5)*2*Math.PI)*.7},a.at=y()};e.say(`step1`),e.o.noLead=1;let x=0,S=n.yaw;await e.until(t=>(x=Math.min(1,x+t*.55),n.yaw=a7(S+a7(f-S)*(x*x*(3-2*x))),x>=1&&b(t),x>=1&&e.t>e.talkEnd&&v>5.2),16),e.say(`step2`),a.demo={side:-1};let C=r.step||0,w=0,T=0,E=n.x,D=n.z,O=0;e.ui.prompt(`Side-step up the hill`,i?`Small steps to your right`:`Tap 2, then 1`),this.hooks.push(t=>{e.o.noLead&&(n.x+=(E-n.x)*Math.min(1,t*6),n.z+=(D-n.z)*Math.min(1,t*6))});let k=await e.until(t=>{r.step!==C&&((!i||(r.stepDir??1)>0)&&(w+=r.step-C),C=r.step);let a=w;return a>T&&(T=Math.min(4,a),E+=Math.cos(n.yaw)*.42,D+=Math.sin(n.yaw)*.42,e.snd.burst(1500,.16,.3),e.fx.puff(n.x,e.m.height(n.x,n.z),n.z,8,1,1)),e.ui.stat(T+` of 4`,`steps up`),(O+=t)>10&&(O=0,e.say(`step_hint`,1)),T>=4},40);e.ui.prompt(``),e.ui.stat(``),this.mark(`step`,k?2:1,k?`Climbed four steps sideways`:`Skis across the hill, small steps up sideways`),await e.say(k?`step_ok`:`moveon`),await e.say(`fall1`);let A=0,j=1,ee=e=>{A=r7(A+e*j*1.2,0,1),a.demo={fallen:-A}};this.hooks.push(ee);let M=e.say(`fall2`);await e.sleep(6.2),j=-1,await M,this.hooks.splice(this.hooks.indexOf(ee),1),a.demo={},e.fallDrill=!0,await e.say(`fall3`),n.fall=1,n.fallT=0,n.shake=.7,e.snd.thud(),e.fx.puff(n.x,e.m.height(n.x,n.z)+.2,n.z,60,2.5,2.5),e.say(`fall4`),e.ui.prompt(`Crouch small, then stand up`,i?`Hands forward, over your feet`:`Hold space, then let go`);let N=await e.until(()=>!n.fall,45);e.ui.prompt(``),e.fallDrill=!1,n.fall=0,e.props.hideMovers=!1,this.mark(`getup`,N&&!n.helped?2:1,N&&!n.helped?`Crouched, hands forward, and stood up over the skis`:`Skis across the hill, crouch small, hands forward, stand`),e.snd.chime(2),await e.say(N&&!n.helped?`fall_ok`:`moveon`)}glide_set(){this.G.sky.set(10.4),this.school(172)}async glide(){let e=this.G,t=e.body,n=e.p,r=t.s;await e.say(`gl_intro`);let i=this.add(ub());i.scale.setScalar(1.25),e.o.tray=1;let a=1,o=0,s=0,c=0,l=[],u=0,d=!1,f=0,p=0;e.snd.chime(0),this.hooks.push(t=>{let m=n.rig,h=m.g.localToWorld(m.J.haR.clone()),g=m.g.localToWorld(m.J.haL.clone()),_=r7(r.tilt*.9,-.6,.6);i.position.copy(h).add(g).multiplyScalar(.5).y+=.035,i.quaternion.copy(m.g.quaternion).multiply(new gn().setFromEuler(new xr(0,0,-_)));let v=-_*9+(n.rate||0)*n.v*.35+Math.sin(e.t*9)*n.v*.02;s+=(-v*5-o*90-s*5)*t,o+=s*t;let y=Math.max(0,Math.abs(_-o*.5)-.2)+(this.cam&&r.hands<.3?.12:0);for(let e of i.cups)e.liq.rotation.z=_+o,e.liq.position.y=.03+.046*a;if(d&&y>0&&a>.05){a=Math.max(.05,a-y*t*.5);let r=Math.sign(_)||1;if(Math.random()<t*40){let t=i.localToWorld(n7(r*.2,.09,0));e.fx.emit(t.x,t.y,t.z,Math.cos(n.yaw)*r,.4,Math.sin(n.yaw)*r,.22,.1,.05,1,.02,.7,9)}e.t-c>12&&(c=e.t,e.snd.burst(700,.2,.3),this.once(`spill`))}d&&(p+=t,r.hands<.4&&(f+=t),e.ui.stat(Math.round(a*100)+`%`,`chocolate still in the cups`),(u+=t)>.1&&(u=0,l.push([n.s,n.side,r.lean,r.sink,r.wedge,r.tilt])))}),this.coach([this.kHands,this.kKnees]);let m=await this.attempts(2,async t=>{a=1,l=[],f=p=0,e.o.tray=1,e.ui.prompt(`Hands level, eyes on the lodge`,this.cam?`The tray follows your real hands`:`Tap the arrows to keep it level`,``,5),t||await e.say(`gl_go`),d=!0,Object.assign(e.o,{frozen:!1,auto:!0,maxV:3.9,assist:1,nellWedge:.5,amp:.5}),n.v=.6;let r=!1;return await e.until(()=>(!r&&n.v>2.5&&n.s>n.route.len-122&&(r=!0,e.say(`gl_look`,1)),n.s>n.route.len-38),90),d=!1,e.o.frozen=!0,{ok:n.s>n.route.len-40&&a>.5&&f<p*.4,say:`gl_retry`}},()=>{e.p.put(n.route,n.route.len-172),e.nell.put(6.2,1.5),n.tracks.clear()});this.score.choc=Math.max(this.score.choc||0,Math.round(a*100)),this.ghost=l;try{localStorage.firstGhost=JSON.stringify(l)}catch{}this.mark(`glide`,m.ok?2:1,`Slid 440 feet with ${Math.round(a*100)}% of the hot chocolate left`),e.snd.chime(2),await e.say(m.ok?`gl_good`:`gl_ok`),await this.photo(`treat`,`pf_treat`),await e.sleep(.4)}box(e,t){let n=this.G,r=n.p.route,i=new mi,a=(e,t,a,s)=>{let c=[],l=[];for(let i=0;i<=14;i++)for(let o of[0,1]){let l=i/14,u=s-a>t-e?r.off(e+(t-e)*o,a+(s-a)*l):r.off(e+(t-e)*l,a+(s-a)*o);c.push(u.x,n.m.height(u.x,u.z)+.035,u.z)}for(let e=0;e<14;e++)l.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);let u=new bo;u.setAttribute(`position`,new G(c,3)),u.setIndex(l),u.computeVertexNormals(),i.add(new K(u,o))},o=new Ep({color:`#d8352a`,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,emissive:`#5a0f08`});return a(e-5.5,e-5.5+.5,-4,4),a(e+5.5-.5,e+5.5,-4,4),a(e-5.5,e+5.5,-4,-3.5),a(e-5.5,e+5.5,3.5,4),this.add(i),{s:e,L:11,W:8,mat:o,people:[0,1].map(i=>{let a=r.off(e+5.5+1.9+i*.5,2.2+i*1.15),o=i&&t%2,s=n.props.place(a.x,a.z,a.yaw+Math.PI+.35,t*2+i+1,{noSkis:1,smile:1},o?.72:1);return s.cheer=n.props.mk(t*2+i+1,[{noSkis:1,armsUp:1,smile:1}],`lo`,!!o)[0],this.stuff.push(s),s}),state:0}}pizza_set(){this.G.sky.set(12),this.school(345)}async pizza(){let e=this.G,t=e.body,n=e.p,r=t.s,i=this.cam,a=e.nell,o=n.route;await this.recall([0,`Hands in front, shins on the boots`,`Lean back and relax`,-1],`You feel wobbly. What do you do?`,`r_stance`),await this.photo(`pizza`,`pz_photo`),e.props.hideMovers=!0,a.demo={wedge:1},e.o.pitch=-.2,await e.say(`pz1`);let s=i&&t.cal&&!t.cal.feet;s&&await e.say(`pz_feet`),e.say(`pz2`),await this.hold(()=>r.slow>.6,1.2,{prompt:`Make a pizza`,sub:i?`Heels out, toes in`:`Hold the down arrow`,hint:s?`pz_feet`:`pz_hint`,max:50})&&await e.say(`pz_ok`),a.demo={},e.o.pitch=-.05,e.say(`pz_dial1`),await e.sleep(3),e.ui.prompt(`Relax and go`,i?`Stand tall, feet under you`:`Let go of the arrow`),await e.until(()=>r.slow<.3&&e.t>e.talkEnd,12),e.ui.prompt(``),Object.assign(e.o,{frozen:!1,auto:!0,assist:1,drag:.008,maxV:8,nellWedge:.6,amp:.4}),n.v=1;let c=[[2.4,3.8],[4.2,5.6],[2,3.2]],l=0,u=0,d=0,f=0,p=0;await e.until(t=>{let[r,i]=c[l];d+=t;let a=n.v>r&&n.v<i;return p=a?p+t:Math.max(0,p-t*.5),e.ui.dial(n.v*2.237,r*2.237,i*2.237,p/2.2),e.t>f&&d>1&&(a?p>.8&&p<1&&(e.say(`pz_nice`,1),f=e.t+3):(e.say(n.v>i?`pz_big`:`pz_small`,1),f=e.t+4.5)),p>2.2?(u++,e.snd.chime(1),p=0,d=0,l++):d>16&&(l++,d=0,p=0),l>=3||n.s>o.len-55},80),e.ui.dial(null),e.o.frozen=!0,this.mark(`wedge`,u>=2?2:1,`Matched ${u} of 3 target speeds with your wedge`),await e.say(u>=2?`pz_dial_ok`:`pz_dial_no`);let m,h=()=>{e.props.hideMovers=!1,this.wipe(),e.p.put(o,o.len-330),e.nell.put(6.2,1.5),e.o={frozen:!0},m=[262,184,128,72].map((e,t)=>this.box(o.len-e,t))};await e.fadeTo(h),await e.say(`pz3`),await e.say(`bt_pizza`);let g=await this.attempts(2,async a=>{Object.assign(e.o,{frozen:!1,auto:!1,assist:.9,drag:.02,maxV:a?4.6:5.6,nellWedge:.7,amp:1}),n.v=1;let o=0,s=!1,c=m.length;e.ui.prompt(`Relax and go`,``,``,2);for(let[a,l]of m.entries()){let u=!1,d=0,f=0,p=await e.until(o=>{let p=l.s-n.s;!u&&p<7+n.v*2&&(u=!0,a<2||s)&&e.ui.prompt(`Pizza!`,``,``,1.8),e.ui.stat(p>0?Math.max(0,Math.round(p*3.28))+` ft`:`here`,`delivery ${a+1} of ${c}`);let m=Math.abs(p)<l.L/2&&Math.abs(n.side)<l.W/2+1;return d=m&&n.v<.45&&r.slow>.2&&(!i||t.seen)?d+o:0,l.mat.emissive.set(m?`#c25a10`:`#5a0f08`),p>l.L/2&&u&&n.v<.3&&r.slow>.3&&(f+=o)>.8&&(f=-20,e.say(`pz_short`,1),e.ui.prompt(`Smaller slice`,``,``,2)),d>.35?`hit`:p<-l.L/2-1?`miss`:0},80);if(s=p!==`hit`,p===`hit`){o++,l.mat.color.set(`#2f9e5b`),l.mat.emissive.set(`#0d4a26`),e.snd.chime(2);let t=l.people[0].position;for(let n=0;n<40;n++)e.fx.emit(t.x,t.y+1.8,t.z,(Math.random()-.5)*3,1+Math.random()*3,(Math.random()-.5)*3,1,.5+Math.random()*.4,.1,1,.07,1.4,4);this.fly(n,t),setTimeout(()=>l.people.forEach(e=>{e.geometry=e.cheer}),700);let r=`pz_hit`+Math.min(4,o);this.told.has(r)?await e.say(i7([`p1`,`p2`,`p3`,`p5`])):(this.told.add(r),await e.say(r)),a<c-1&&e.ui.prompt(`Small slice, off you go`,i?`Stand tall again`:`Let go of the arrow`,``,2.5)}else this.once(`pz_long`,`Start your slice earlier`)}return this.score.pizza=Math.max(this.score.pizza||0,o),{ok:o>=3,hits:o,say:`pz_retry`}},h);e.o.frozen=!0,this.mark(`stop`,g.ok?2:1,`Stopped inside ${this.score.pizza} of 4 boxes`),await e.say(g.ok?`pz_done`:`pz_done2`)}fly(e,t){let n=this.add(new K(new yu(.42,.06,.42),new Ep({color:`#e8d6b4`}))),r=new K(new bu(.14,20).rotateX(-Math.PI/2),new Ts({color:`#c8402f`}));r.position.y=.032,n.add(r);let i=n7(e.x,this.G.m.height(e.x,e.z)+1.1,e.z),a=t.clone().add(n7(0,1.1,0)),o=0;this.hooks.push(e=>{o=Math.min(1,o+e*1.1),n.position.lerpVectors(i,a,o).y+=Math.sin(o*Math.PI)*1.4,n.rotation.y=o*7})}layBells(){let e=this.G.p.route;this.bells=[];for(let t=0;t<9;t++){let n=e.len-292+t*27,r=t%2?4.6:-4.6,i=e.off(n,r),a=new mi;a.position.set(i.x,this.G.m.height(i.x,i.z),i.z),a.rotation.y=-i.yaw;let o=new wp({color:`#6b4a30`}),s=new wp({color:`#e0a83a`,roughness:.28,metalness:.75,emissive:`#7a4a08`,emissiveIntensity:.5}),c=(e,t,n,r,i)=>{let a=new K(e,t);return a.position.set(n,r,i),a.castShadow=!0,a},l=Math.sign(r);a.add(c(new xu(.05,.06,2.5,8),o,l*.9,1.25,0),c(new xu(.035,.035,1.1,8).rotateZ(Math.PI/2),o,l*.4,2.35,0));let u=new mi;u.position.set(0,2.3,0),u.add(c(new xu(.13,.24,.42,4,1).rotateY(Math.PI/4).scale(1.1,1,.75),s,0,-.32,0),c(new fp(.08,.02,8,14),s,0,-.08,0),c(new dp(.055,10,8),o,0,-.55,0));let d=c(new up(.55,.8),new Ep({color:r<0?`#c8402f`:`#1f5fa8`,side:2}),l*1.2,1.9,0);a.add(u,d),a.scale.setScalar(1.25),this.add(a),this.bells.push({s:n,side:r,bell:u,sw:0,hit:0})}this.hooks.push(e=>{for(let t of this.bells)t.sw*=Math.exp(-e*.9),t.bell.rotation.z=Math.sin(this.G.t*11)*t.sw})}turns_set(){this.G.sky.set(12.1),this.school(345)}async turns(){let e=this.G,t=e.body,n=e.p,r=t.s,i=this.cam,a=n.route,o=e.nell;await this.recall([0,`Point my skis down the hill`,`Big pizza`,1],`You’re going too fast. What do you do?`,`r_slow`),await this.photo(`turn`,`pf_turn`),t.kw=.3,this.wf=[0,0,0];let s=0,c=()=>this.hooks.push(t=>{if(e.o.frozen||n.v<.3||i&&!(r.conf.wedge>.6))return;s=n.v<1.6&&r.wedge>.35?s+t:0,i&&s>3&&(s=-4,e.ui.prompt(`Smaller pizza`,`Bring your heels in a little`,``,2.5));let a=r.wedge>.13&&r.wedge<.75;this.wf[0]+=t,a&&(this.wf[1]+=t),this.wf[2]=a?0:this.wf[2]+t,i&&this.wf[2]>3.5&&(this.wf[2]=-9,e.say(`t_wedge`,1),e.ui.prompt(`Small pizza`,``,``,1.6))});c(),e.o.glow=1,e.o.pitch=-.12,o.demo={lean:1,wedge:.4,away:1},await e.say(`t1`),e.say(`t2`),await e.until(()=>e.t>e.talkEnd-1,14),await this.hold(()=>r.lean>.4,.8,{prompt:`Press your right foot`,sub:i?``:`Left arrow: you go left by pressing right`,hint:`t_hint`}),o.demo={lean:-1,wedge:.4,away:1},e.say(`t3`),await this.hold(()=>r.lean<-.4,.8,{prompt:`Now your left foot`,sub:i?``:`Right arrow`,hint:`t_hint`}),o.demo={},e.o.pitch=0;let l=0;for(let[t,r,o,s]of[[-1,`t_one_l`,`Press right and stay on it`,`Hold the left arrow`],[1,`t_one_r`,`Press left and stay on it`,`Hold the right arrow`]])(await this.attempts(3,async c=>{e.o.frozen=!0,c||(await this.nellTurn(t),e.ui.prompt(``),await e.say(r)),Object.assign(e.o,{frozen:!1,auto:!1,assist:0,drag:.02,maxV:4.4,glow:1}),n.v=1.6,e.ui.prompt(o,i?``:s,t<0?`right`:`left`);let l=0,u=await e.until(()=>{let e=a7(n.yaw-a.at(n.s).yaw)*t;return(l=Math.max(l,e))>.95&&n.v<1.1},22);return e.ui.prompt(``),e.o.frozen=!0,{ok:!!u,say:`t_one_no`}},()=>{e.p.put(a,a.len-345,t*-5),n.tracks.clear()})).ok?(l++,e.snd.chime(2),t<0?await e.say(`t_one_ok`):await e.say(i7([`p1`,`p2`,`p3`]))):await e.say(`moveon`),e.nell.at=null,t<0&&await e.fadeTo(()=>{n.tracks.clear(),e.nell.tracks.clear(),e.p.put(a,a.len-345,-5),e.nell.put(6.2,-2)});let u=!i||this.wf[0]<3||this.wf[1]>this.wf[0]*.4;this.mark(`turn`,l===2&&u?2:1,l===2?u?`Turned to a stop on both sides, holding a small wedge`:`Turned both ways. Keep a small wedge while you do it`:`Stay on the outside foot until you point across the hill`);let d=0,f=()=>{e.props.hideMovers=!1,n.tracks.clear(),e.nell.tracks.clear(),this.wipe(),this.hooks=[],c(),this.layBells(),e.p.put(a,a.len-340),e.nell.put(6.2,1.5),e.o={frozen:!0,glow:1}};await e.fadeTo(f),await e.say(`bt_turn`),await e.say(`t4`);let p=await this.attempts(2,async t=>{this.coach([this.kBank,this.kHands,this.kKnees,this.kFast]),this.nudge(1);let r=0;Object.assign(e.o,{frozen:!1,assist:.22,drag:.02,maxV:t?5:6,nellWedge:.35,amp:3.6}),e.nell.gap=11,n.v=1;let i=0;for(let[t,a]of this.bells.entries()){let o=!1;if(await e.until(()=>{let r=a.s-n.s;if(!o&&r<7+n.v*2.4&&(o=!0,t<4&&e.say(a.side<0?`t_r`:`t_l`,1),t<4||t&&!this.bells[t-1].hit)&&e.ui.prompt(a.side<0?`Right foot`:`Left foot`,``,a.side<0?`right`:`left`,1.7),!a.hit&&Math.abs(r)<1.8&&Math.abs(n.side-a.side)<3&&(a.hit=1,a.sw=1.1,i++,e.snd.bell(),i%3==0)){let t=[`tz_good1`,`tz_good3`,`tz_good2`][i/3-1];for(let t of Object.values(e.crew))t.cheer=e.t+1.5;e.say(this.told.has(t)?i7([`p1`,`p2`,`p3`,`p4`,`p5`]):t,1),this.told.add(t)}return e.ui.stat(i+` of `+this.bells.length,`bells rung`),r<-2},60),!a.hit){let e=[`tz_bell1`,`tz_bell3`,`tz_bell2`][r++];e&&this.once(e)}}return d=Math.max(d,i),await e.until(()=>n.s>a.len-40,20),e.o.frozen=!0,{ok:i>=6,say:`t_retry`}},f);this.score.bells=Math.max(this.score.bells||0,d),this.mark(`link`,p.ok?2:1,`Turned to ${d} of 9 cowbells`),await e.say(p.ok?`t_done`:`t_done2`)}board(e){let t=this.G,n=this.lift=t.props.lifts[e],r=n.bottom[0]+n.r[0]*2.25+n.d[0]*3,i=n.bottom[1]+n.r[1]*2.25+n.d[1]*3,a=t.p;a.route=t.m.routes.school,a.x=r,a.z=i,a.yaw=n.yaw,a.v=0,a.snap=!0,a.chair={L:n,s:3,seated:!1,pos:n7(r,t.m.height(r,i),i)},n.off=0,n.off=(-10+2*n.T)%(2*n.T),n.speed=0,this.ci=0,t.nell.mode=`chair`,t.o={frozen:!0,pitch:-.1},this.hooks.push(e=>{let r=a.chair;if(r&&r.L&&(r.seated&&(t.t<(this.glance||0)?t.o.pitch+=(-.56-t.o.pitch)*Math.min(1,e*4):t.o.pitch+=((this.up?-.02:-.27)-t.o.pitch)*Math.min(1,e*2)),r.seated)){let t=n.chair(this.ci);r.s=t<n.T?t:n.T;let i=n.at(r.s,1).add(n7(-n.r[0]*.45,-3.5,-n.r[1]*.45));r.pos.lerp(i,r.k=Math.min(1,(r.k||.05)+e*.8)),a.x=r.pos.x,a.z=r.pos.z}})}async sitDown(e){let t=this.G,n=t.body,r=this.lift,i=n.mode===`camera`;r.speed=1.9,!e&&i&&t.say(`c2`),t.o.look=-2.62;let a=()=>{let e=r.chair(0);return e>r.T?2*r.T-e+3:3-e};await t.until(()=>(r.speed=r7(a()*.6,0,1.9),a()<2.6),9),t.o.look=0;let o=()=>{let e=r.chair(0);return e>r.T?2*r.T-e+3:3-e},s=0,c=await t.until(()=>{let e=o();return r.speed=r7(e*.9,0,1.9),!s&&e<3&&t.t>t.talkEnd-.9&&(s=1,t.ui.prompt(`Sit down`,i?`On your real chair`:`Press space`)),s&&(n.s.sink>.45||n.keys.Space)},25);return t.ui.prompt(``),t.p.chair.seated=!0,this.glance=t.t+2.6,t.snd.click(),r.speed=2.2,!!c}async getOff(){let e=this.G,t=e.body,n=this.lift,r=e.p,i=this.cam,a=()=>i?t.seen&&t.s.sink<.22:t.keys.ArrowUp||t.keys.KeyW,o=()=>n.T-r.chair.s;await e.until(()=>(n.speed=r7(o()*.35,1,Math.max(4.5,n.speed)),o()<26),120),e.say(`c_ready`),await e.until(()=>(n.speed=r7(o()*.2,1.2,4),o()<9),30),e.ui.prompt(`Tips up`,`Stay sitting`),this.glance=e.t+2.5;let s=0,c=!i||!a();await e.until(t=>(n.speed=r7((o()-1.5)*.3,.7,1.8),c&&a()&&(s+=t),s>.5&&s<9&&(s=9,e.say(`c_early`,1)),o()<3.6),25),e.ui.prompt(`Stand up`,i?``:`Press the up arrow`),e.say(`c_stand`);let l=await e.until(()=>(n.speed=r7((o()-2)*.4,0,.8),a()),14);e.ui.prompt(``),r.chair.seated=!1,e.snd.click();let u=r.chair.pos.clone(),d=n7(n.top[0]+n.r[0]*2.2+n.d[0]*5,0,n.top[1]+n.r[1]*2.2+n.d[1]*5);d.y=e.m.height(d.x,d.z);let f=0;return await e.until(e=>(f=Math.min(1,f+e*.5),r.chair.pos.lerpVectors(u,d,f*f*(3-2*f)),f>=1),5),await e.say(l?`c_off`:`c_missed`),!!l&&s<9}chair_set(){this.G.sky.set(13.3),this.board(`Valley School Triple`)}async chair(){let e=this.G;e.body;let t=this.lift,n=e.p;await this.photo(`ride`,`pf_ride`),this.cam?(await this.fetchChair(`c1`),await e.say(`c_poles`)):await e.say(`c1k`);let r=await this.sitDown(),i=e.say(`c_sit`);t.speed=4.5,await e.sleep(2.8),e.o.look=.85,await i,e.say(`c_quiz`),await e.sleep(1.6),e.o.look=0,await e.until(()=>e.t>e.talkEnd);let a=0,o=()=>{let e=t.T-n.chair.s;t.speed=r7((e-16)*.1,.3,4.5)},s=[...this.hooks];this.hooks.push(o);let c=[];for(let e of[[`q1`,`They do`,`I do`,-1],[`q2`,`In the middle, below a bump`,`At the side, in plain sight`,1],[`q3`,`Up the hill`,`At the café`,-1],[`q4`,`Copy whoever’s in front`,`Tell the lift attendant`,1]])await this.ask(e,l7[e[0]],e[0],e[0]+`y`)?a++:c.push(e);let l=0;for(let e of c)await this.ask(e,l7[e[0]],e[0],e[0]+`y`)&&l++;this.hooks=s,this.score.quiz=Math.max(this.score.quiz||0,a),this.mark(`code`,a+l===4?2:1,`${a} of 4 right first time${l?`, ${l} more on the second go`:``}`),await e.say(`bt_lift`),t.speed=9;let u=await this.getOff();this.cam&&await e.say(`c_clear`),this.mark(`lift`,r&&u?2:1,r&&u?`Sat down, rode up and stood off cleanly`:`Tell the attendant it’s your first time and they’ll slow it down`)}cello_set(){this.G.sky.set(14.6);let e=this.G.m.routes.school;this.G.p.put(e,6),this.G.nell.mode=`guide`,this.G.nell.put(6.2,1.5),this.G.snd.bar=0}bowing(e){let t=this.G,n=t.p,r=0;this.turnsOk=0;let i=n.route,a=0,o=t.t,s=0,c=0,l=0,u=-20;this.hooks.push(d=>{if(t.o.frozen)return;let f=Math.abs(n.steer)>.32&&n.v>1.2?Math.sign(n.steer):0;if(l=Math.max(l*Math.exp(-d),Math.abs(n.steer)),a&&(r=Math.max(r,a7(n.yaw-i.at(n.s).yaw)*a)),f&&f!==a){let n=t.t-o;a&&n>1.2&&r>.5&&this.turnsOk++,r=0,o=t.t,a=f,s++,n>1.5&&n<5.5&&c++,t.snd.stroke(r7(l,.3,1),r7(n,1.4,2.6),e()),this.gold=1,l=0,this.strokes=s,n<1&&s>3&&t.t-u>14&&(u=t.t,t.say(`ce_slow`,1)),this.smooth=Math.round(c/Math.max(1,s-1)*100)}if(this.gold=(this.gold||0)*Math.exp(-d*.8),this.gold>.15&&n.v>1)for(let e=0;e<d*70*this.gold;e++){let e=-Math.sign(n.steer||1)*.3,r=n.x+Math.cos(n.yaw)*e+Math.sin(n.yaw)*(.6+Math.random()*1.2),i=n.z+Math.sin(n.yaw)*e-Math.cos(n.yaw)*(.6+Math.random()*1.2);t.fx.emit(r,t.m.height(r,i)+.06,i,(Math.random()-.5)*.7,.5+Math.random()*1.1,(Math.random()-.5)*.7,1,.68,.22,.85,.035,1.5,-.25)}})}async cello(){let e=this.G,t=e.p,n=t.route;await this.recall([0,`My left foot`,`My right foot`,1],`You want to go left. Which foot do you press?`,`r_foot`),e.body.kw=.2,await e.say(`ce1`),await this.photo(`cello`,`pf_cello`),await e.say(`ce2`);let r=await this.attempts(2,async()=>{this.melody(),this.strokes=0,this.smooth=0;let r=0,i=0,a=0,o=0,s=0;return this.bowing(()=>r7((this.strokes-5)/8,0,.55)),this.hooks.push(c=>{e.o.frozen||(a+=c,e.body.s.slow>.5&&(i+=c),s=Math.max(s*Math.exp(-c*.25),Math.abs(a7(t.yaw-n.at(t.s).yaw))),r+=s*c,t.v>6.2&&e.t>o&&(o=e.t+11,this.once(`ce_fast`,`Finish the turn`)))}),this.coach([this.kBank,this.kHands]),this.nudge(),Object.assign(e.o,{frozen:!1,glow:.8,assist:.12,drag:.014,maxV:9,nellWedge:.15,amp:4.4}),e.nell.gap=12,t.v=1.2,e.ui.prompt(`Every turn is a bow stroke`,``,``,4),await e.until(()=>(this.strokes&&e.ui.stat(this.strokes,this.strokes===1?`bow stroke`:`bow strokes`),t.s>n.len-118),200),e.o.frozen=!0,e.snd.cadence(1),this.score.strokes=Math.max(this.score.strokes||0,this.strokes),this.score.smooth=Math.max(this.score.smooth||0,this.smooth),this.w=[r/a,i/a],await e.sleep(3.2),{ok:this.turnsOk>=6,say:`ce_retry`}},()=>{e.p.put(n,6),e.nell.put(6.2,1.5),e.snd.bar=0,this.hooks=[]}),[i,a]=this.w,o=r.ok&&i>.5&&a<.5;r.ok&&this.mark(`link`,2,`Linked ${this.turnsOk} full turns in one run`),this.mark(`shape`,o?2:1,o?`Finished your turns across the hill to keep your speed down`:`Stay in each turn until you point nearly across the hill`),await e.say(r.ok?`ce_end`:`ce_end2`)}summit_set(){this.G.sky.set(15.3),this.board(`Comet Quad`)}async summit(){let e=this.G,t=this.lift,n=e.p;this.cam?await this.fetchChair(`b1`):await e.say(`c1k`),await this.sitDown(),await e.sleep(2),t.speed=13,this.hooks.push(t=>{e.sky.set(Math.min(16.25,e.sky.hour+t*.018))}),e.snd.pad(`G2 D3 B3`,9),await e.sleep(4),e.o.look=.7,this.up=1,await e.say(`b2`),this.up=0,e.o.look=0,await e.until(()=>n.chair.s>t.T*.2,60),e.snd.pad(`C3 G3 E4`,9),await e.say(`b3`),await this.photo(`top`,`pf_top`),e.o.look=0,await this.ask([0,`Lean back and hope`,`Finish the turn, bigger pizza`,1],`It starts to feel too fast. What do you do?`,`b4q`,`b4`),e.snd.pad(`G2 D3 B3 G4`,9),e.o.look=.85,await e.say(`b5`),t.speed=17,await e.sleep(2),this.below(),t.speed=9,await e.say(`b6`),e.o.look=0,await e.say(`bt_top`),t.speed=20,await e.until(()=>n.chair.s>t.T-60,90),await this.getOff(),this.cam&&await e.say(`c_clear`)}paradise_set(){let e=this.G;if(e.sky.set(16.25),e.p.put(e.m.routes.grad,178),e.nell.mode=`guide`,e.nell.put(6.5,1.8),e.snd.bar=0,!this.ghost)try{this.ghost=JSON.parse(localStorage.firstGhost||`null`)}catch{}}async paradise(){let e=this.G,t=e.p,n=t.route,r=e.body,i=this.cam;this.strokes=0;let a=.25,o=!1;await this.ask([0,`Point the skis down`,`Look up the hill`,1],`Before we set off, what’s first?`,`g1`),e.o.look=2.6,await e.say(`r_look`),await e.sleep(.6),e.o.look=0,await e.sleep(1.2),r.kw=.15,this.bowing(()=>a),Object.assign(e.o,{frozen:!1,glow:.5,assist:.22,drag:.0095,maxV:13,nellWedge:.05,amp:5}),e.nell.gap=15,t.v=1.5;let s=e.t,c=t.drop||0,l=t.s;t.top=0,this.coach([this.kFast,this.kBank,this.kHands]),this.nudge(),this.over=0,this.hooks.push(()=>{if(this.over)return;let r=r7((t.s-l)/(n.len*.56),0,1);o||e.sky.set(16.25+r*1.25),e.snow.u.amt.value=.1+r*.3,e.ui.stat(Math.round(t.v*2.237)+` mph`,Math.max(0,Math.round((n.len-t.s)*3.28/10)*10).toLocaleString()+` ft to the lodge`)}),await e.until(()=>t.s>215,120);let u=e.props.mk(5,[{lean:-.7,wedge:.6,sink:.15},{wedge:.6},{lean:.7,wedge:.6,sink:.15}]),d=this.add(new K(u[1],e.props.pm));d.castShadow=!0;let f=t.s+42,p=99;e.say(`g_people`,1),e.o.maxV=6.5,e.ui.prompt(`Pass wide`,``,``,5),this.hooks.push(r=>{if(!d.parent)return;f+=(f-t.s>24?.9:2)*r;let i=f*.1,a=Math.sin(i)*2.6,o=n.off(f,a);d.position.set(o.x,e.m.height(o.x,o.z),o.z),d.rotation.y=-(o.yaw+Math.atan(Math.cos(i)*.26)),d.geometry=u[Math.sin(i)>.4?0:Math.sin(i)<-.4?2:1],p=Math.min(p,Math.hypot(o.x-t.x,o.z-t.z)),t.s<f&&Math.hypot(o.x-t.x,o.z-t.z)<1.3&&(t.v=Math.min(t.v,1.5))});let m=await e.until(()=>t.s>f+5,75);m&&this.mark(`space`,p>4?2:1,p>4?`Passed a slower skier with ${Math.round(p*3.28)} feet to spare`:`Slow down behind people, then pass wide`),e.o.maxV=13,m&&e.say(p>4?`g_people_ok`:`g_people_no`,1),await e.until(()=>t.s>420,120),await e.say(`g_rest`),e.ui.prompt(`Choose a place to stop`);let h=await e.until(()=>!t.fall&&(t.v<.5&&r.s.slow>.15||t.v<.35),40),g=e.m.sdf(t.x,t.z);if(e.ui.prompt(``),h){e.o.frozen=!0;let n=g>-1&&g<8;this.mark(`park`,n?2:1,n?`Chose the side of the trail, in plain view`:`Stop at the edge, where people above can see you`),e.o.look=2.6,await e.say(n?`g_rest_ok`:`g_rest_no`),e.o.look=0,e.o.frozen=!1,t.v=1}this.ghost?.length>20&&(await e.until(()=>t.s>560,120),this.haunt(this.ghost),await e.sleep(1.6),e.say(`g_ghost`,1)),a=.4,await e.until(()=>e.sky.lamp>.75,200),e.say(`g_lights`,1),e.snd.boom(),a=.6,await e.until(()=>t.s>n.len*.47,120),e.say(`g_mid1`,1),await e.until(()=>t.s>n.len*.5,60),await e.until(()=>e.t>e.talkEnd,6),e.say(`bt_par`,1),await e.until(()=>t.s>n.len*.54,120),e.say(`g_mid2`,1),await e.until(()=>t.s>n.len*.6,200),o=!0,e.props.hideMovers=!0;let _=1;this.hooks.push(r=>{_=Math.max(0,_-r*.8),t.s<n.len*.88?e.sky.power=_:e.sky.power=Math.min(1,e.sky.power+r*.25),e.sky.set(17.9)}),e.snd.thud(),await e.say(`g_dark`),this.procession(),e.say(`g_torch`),await e.sleep(6),e.ui.prompt(`Raise your hand`,i?``:`Hold E`);let v=0;await e.until(e=>(v+=r.s.oneUp||r.s.armsUp?e:0)>.4,12),e.ui.prompt(``),e.o.torch=1,e.snd.burst(500,.9,.7),e.snd.chime(2),this.flames.push({me:1});for(let n=0;n<90;n++){let n=t.rig.g.localToWorld(t.rig.J.haR.clone().add(n7(0,.25,-.045)));e.fx.emit(n.x,n.y,n.z,(Math.random()-.5)*2.4,Math.random()*2.6,(Math.random()-.5)*2.4,1.5,.6+Math.random()*.4,.15,1,.03,.5+Math.random()*.7,3)}e.flash=.5,a=1,await e.until(()=>t.s>n.len*.69,120),e.say(`g_mid3`,1),await e.until(()=>t.s>n.len*.78,120),e.say(`g_mid4`,1),await e.until(()=>t.s>n.len*.86,240),e.say(`g_home`,1),this.welcome(),await e.until(()=>t.s>n.len-52,120),e.ui.prompt(`Big pizza!`,``,``,4),e.o.maxV=6,await e.until(()=>!t.fall&&(t.v<.6||t.s>n.len-14),60),e.o.frozen=!0,this.over=1,e.ui.prompt(``),e.ui.stat(``);let y=e.t-s;e.snd.cadence(1.6),this.show(),this.score.top=Math.max(this.score.top||0,Math.round(t.top*2.237)),this.score.drop=Math.round((t.drop-c)*3.28),this.score.time=Math.round(y),this.score.done=1,this.save(),await e.sleep(3.5),await e.say(`g_end`),await e.sleep(2.5),await this.photo(`love`,`pf_love`),await e.sleep(3),e.ui.end(this.score)}haunt(e){let t=this.G,n=t.ghost,r=t.p,i=0,a=20,o=r.yaw;n.g.visible=!0,this.hooks.push(s=>{if(!n.g.visible)return;i+=s;let c=Math.min(e.length-1.01,i*10%(e.length-1)),l=e[c|0],u=e[(c|0)+1],d=c%1,f=e=>l[e]+(u[e]-l[e])*d;if(a+=((i<11?9.5:-14)-a)*Math.min(1,s*(i<11?.9:.35)),o=a7(o+a7(r.yaw-o)*Math.min(1,s*1.6)),a<-8){n.g.visible=!1;return}let p=2.4+f(1)*.3,m={x:r.x+Math.sin(o)*a-Math.cos(o)*p,z:r.z-Math.cos(o)*a-Math.sin(o)*p,yaw:o};n.pose({lean:f(2),sink:f(3),wedge:f(4),tilt:f(5),hold:1}),t.stand(n,m.x,m.z,m.yaw),Math.random()<s*40&&t.fx.emit(m.x+Math.random()-.5,t.m.height(m.x,m.z)+Math.random()*1.6,m.z+Math.random()-.5,0,.3,0,.5,.8,1,.5,.04,1.2,0)})}async nellTurn(e){let t=this.G,n=t.nell,r=t.p,i=r.route.off(r.s+3.8,r.side+e*-.8),a=i.yaw,o=a,s=2.6,c=i.x,l=i.z,u=0;t.props.hideMovers=!0,n.tracks.last=null,n.at={x:c,z:l,yaw:o,snap:1},t.say(e<0?`t_watch`:`t_watch2`),await t.sleep(1.4),await t.until(t=>{u+=t;let r=a7(o-a)*e;return r<1.35&&(o=a7(o+e*t*.55)),s=Math.max(0,s-t*(r>.9?1.5:.1)),c+=Math.sin(o)*s*t,l-=Math.cos(o)*s*t,n.demo={lean:-e*(s>.3?.9:.2),wedge:.35,edge:e*.6},n.at={x:c,z:l,yaw:o,snap:1,trail:1},s<.05},9),n.demo={lean:0,wedge:.1},await t.until(()=>t.t>t.talkEnd,5),n.at={x:c,z:l,yaw:o}}melody(){let e=this.G,t=e.nell,n=new Float32Array(2340),r=new Float32Array(3120),i=new bo,a=[];for(let e=0;e<259;e++)for(let t of[0,1]){let n=e*3+t;a.push(n,n+1,n+3,n+1,n+4,n+3)}i.setAttribute(`position`,new ro(n,3)),i.setAttribute(`color`,new ro(r,4)),i.setIndex(a);let o=this.add(new K(i,new Ts({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})));o.frustumCulled=!1;let s=[],c=.3;this.hooks.push(a=>{if(t.x===void 0)return;c+=(.38+(this.gold||0)*.9-c)*Math.min(1,a*5);let o=s[0];t.v>.5&&(!o||Math.hypot(t.x-o.x,t.z-o.z)>.35)&&(s.unshift({x:t.x,z:t.z,h:e.m.height(t.x,t.z)}),s.length>260&&s.pop());for(let t=0;t<s.length;t++){let i=s[t],a=s[Math.min(s.length-1,t+1)],o=i.x-a.x,l=i.z-a.z,u=Math.hypot(o,l)||1,d=.16+c*.12,f=.7+.3*Math.sin(t*.35-e.t*6),p=Math.min(1,c*f*1.25)*Math.min(1,t/5)*(1-t/260);for(let e of[0,1,2]){let a=(e-1)*d,s=t*9+e*3;n[s]=i.x-l/u*a,n[s+1]=i.h+.05,n[s+2]=i.z+o/u*a,r.set(e===1?[1,.86,.42,p]:[1,.62,.08,0],t*12+e*4)}}i.setDrawRange(0,Math.max(0,s.length-1)*12),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0})}flame(){let e=this.fmat??=new Sp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ float y=u.y; vec2 q=vec2(u.x*4.,y*3.-t*3.4); float d=n(q)*.6+n(q*2.3+7.)*.4; float x=(u.x-.5)*2.+(d-.5)*1.1*y+(n(vec2(t*1.7,1.))-.5)*.5*y; float w=.46*pow(clamp(1.-y,0.,1.),.55)*smoothstep(-.02,.16,y)+.02; float b=smoothstep(w,w*.15,abs(x))*smoothstep(1.,.5,y+(d-.5)*.7); vec3 c=mix(vec3(1.,.20,.02),vec3(1.,.62,.14),smoothstep(.1,.6,b)); c=mix(c,vec3(1.,.93,.66),smoothstep(.55,1.,b)*(1.-y)); gl_FragColor=vec4(c*b*1.7,b); }`}),t=new mi;for(let n of[0,1,2]){let r=new K(new up(.24,.44).translate(0,.19,0),e);r.rotation.y=n*Math.PI/3,t.add(r)}return t.traverse(e=>{e.frustumCulled=!1,e.renderOrder=5}),this.hooks.push(t=>{e.uniforms.t.value+=t/(this.flames?.length?2:1)}),t}below(){let e=this.G,t=this.lift,n=e.p.chair,r=[];for(let t=0;t<9;t++){let n=e.props.mk(t+4,[{lean:-.8,wedge:.3,sink:.15,edge:-.4},{lean:.8,wedge:.3,sink:.15,edge:.4}],`lo`,t%4==1),i=this.add(new K(n[0],e.props.pm));i.castShadow=!0,t%4==1&&i.scale.setScalar(.7),r.push({e:i,gs:n,a:26+t*17%62,o:11+t*7%17,ph:t*1.7,v:3+t%3})}let i=[n.pos.x,n.pos.z],a=0;this.hooks.push(n=>{a+=n;for(let n of r){let r=n.a+40-n.v*a,o=n.ph+a*.8,s=i[0]+t.d[0]*r+t.r[0]*(n.o+Math.sin(o)*3),c=i[1]+t.d[1]*r+t.r[1]*(n.o+Math.sin(o)*3);n.e.position.set(s,e.m.height(s,c),c),n.e.rotation.y=-(t.yaw+Math.PI-Math.cos(o)*.6),n.e.geometry=n.gs[+(Math.sin(o)>0)]}})}async swoop(){let e=this.G,t=e.p,n=e.nell,r=e.cam,i=n7(t.x,e.m.height(t.x,t.z)+1.7,t.z),a=n7(Math.sin(t.yaw),0,-Math.cos(t.yaw)),o=[n7(60,600,-800),i.clone().addScaledVector(a,330).add(n7(-70,120,0)),i.clone().addScaledVector(a,-46).add(n7(16,24,0)),i],s=[n7(60,250,900),i.clone().addScaledVector(a,-260).add(n7(0,60,0)),i.clone().addScaledVector(a,40),i.clone().addScaledVector(a,9).add(n7(0,-2.9,0))],c=(e,t,n)=>{let r=1-t;return n.set(0,0,0).addScaledVector(e[0],r*r*r).addScaledVector(e[1],3*r*r*t).addScaledVector(e[2],3*r*t*t).addScaledVector(e[3],t*t*t)},l=n7(),u=n7(),d=0;n.mode=`off`,e.o.solo=1,e.o.showBody=!0,e.o.pitch=-.16,e.freeCam=t=>{d=Math.min(1,d+t/8.5);let n=d*d*(3-2*d);c(o,n,l),l.y=Math.max(l.y,e.m.height(l.x,l.z)+1.7),r.position.copy(l),r.lookAt(c(s,n,u)),e.o.showBody=l.distanceTo(i)>.45},e.snd.pad(`G2 D3 B3 G4`,9),e.say(`arrive`),await e.until(()=>d>=1,12),e.o.showBody=!1,t.snap=!0,e.freeCam=!1,await e.sleep(.5);let f=t.route.off(t.s+4.4,t.side+1.1),p=t.yaw,m=25,h=9,g=0;n.mode=`guide`,n.put(4.4,1.1),n.tracks.last=null,e.snd.burst(900,.7,.5),await e.until(t=>{h=Math.max(m<5?1.2:9,m*1.9),(m=Math.max(0,m-Math.min(9,h)*t))<5&&(g=Math.min(1,g+t*2.4));let r=f.x-Math.sin(p)*m+Math.cos(p)*m*.1,i=f.z+Math.cos(p)*m+Math.sin(p)*m*.1,a=p+g*1.45;if(n.demo={sink:.1+g*.25,edge:g*.8},n.at={x:r,z:i,yaw:a,snap:1,trail:1},m<5&&m>.05)for(let t=0;t<9;t++){let t=Math.random()-.5,n=e.snowLum;e.fx.emit(r+Math.cos(a)*t,e.m.height(r,i)+.06,i+Math.sin(a)*t,Math.sin(p)*(2+Math.random()*3)+t*2,1+Math.random()*2.6,-Math.cos(p)*(2+Math.random()*3)+t*2,n[0],n[1],n[2],.5,.04+Math.random()*.1,.5+Math.random()*.6,6)}return m<=.02},8),e.snd.burst(1500,.5,.8),n.demo={},await e.until(()=>e.t>e.talkEnd,6),n.at=null,n.put(4.4,1.1),e.o.solo=0}welcome(){let e=this.G,t=e.p.route;for(let n=0;n<14;n++){let r=n%2?1:-1,i=t.off(t.len-34+(n>>1)*3.2,r*(6+n%3*.5)),a=n%5==3;this.stuff.push(e.props.place(i.x,i.z,i.yaw+(r>0?-1:1)*1.9,n*3+2,n%3?{armsUp:1,noSkis:1}:{wave:1+n,noSkis:1},a?.7:1))}}procession(){let e=this.G,t=e.p,n=[{lean:-.8,sink:.12,edge:-.4,torch:1},{torch:1,sink:.05},{lean:.8,sink:.12,edge:.4,torch:1}];this.flames=[{nell:1}];let r=new wp({color:`#5a3a22`,roughness:.9}),i=new wp({color:`#2a1a12`,roughness:1,emissive:`#ff4a08`,emissiveIntensity:.05}),a=n=>{let a=this.add(new mi),o=new K(new xu(.016,.013,.5,10).translate(0,.12,0),r),s=new K(new xu(.034,.024,.12,12).translate(0,.33,0),i);o.castShadow=s.castShadow=!0,a.add(o,s);let c=this.flame();c.position.y=.36,a.add(c),n===t.rig&&a.scale.setScalar(.62),this.hooks.push(()=>{a.visible=n===e.nell.rig||!!e.o.torch,a.position.copy(n.g.localToWorld(n.J.haR.clone())),a.quaternion.copy(n.g.quaternion),a.rotateX(-.18)})};a(t.rig);for(let t of Object.values(e.crew))a(t.rig);let o=[0,1,2,3].map(t=>e.props.mk(t*2+1,n)),s=Array.from({length:22},(t,n)=>{let r=this.add(new K(o[n%4][1],e.props.pm)),i={x:0,y:0,z:0,gs:o[n%4],e:r,gap:26+n*11};return this.flames.push(i),i}),c=e.props.halo,l=new bo,u=new Float32Array(78);l.setAttribute(`position`,new ro(u,3));let d=this.add(new fu(l,new su({size:3.2,map:c,color:`#ff9a3c`,transparent:!0,depthWrite:!1,blending:2,fog:!1})));d.frustumCulled=!1;let f=new bu(1,24).rotateX(-Math.PI/2),p=this.add(new ml(f,new Ts({map:c,color:`#a8591c`,transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),26));p.frustumCulled=!1;let m=0,h=new U,g=new gn,_=n7(),v=n7();this.hooks.push(n=>{m=Math.min(1,m+n*.35),e.torchK=(e.o.torch?1:.35)*m;for(let r of s){let i=t.s+r.gap;r.s=r.s===void 0?i:r.s+(Math.max(t.v,2.5)+(i-r.s)*.6)*n,r.s>t.route.len-6&&(r.s=t.route.len-6);let a=r.s*.075,o=t.route.off(r.s,Math.sin(a)*5.5),s=e.m.height(o.x,o.z),c=o.yaw+Math.atan(Math.cos(a)*5.5*.075);r.e.position.set(o.x,s,o.z),r.e.rotation.y=-c;let l=-Math.sin(a);r.e.geometry=r.gs[l>.4?0:l<-.4?2:1],r.x=o.x+Math.cos(c)*.32+Math.sin(c)*.35,r.y=s+2,r.z=o.z+Math.sin(c)*.32-Math.cos(c)*.35}let r=0;for(let i of this.flames){if(i.me||i.nell){let n=i.me?t.rig:e.nell.rig,r=n.g.localToWorld(n.J.haR.clone().add(n7(0,i.me?.25:.37,i.me?-.045:-.07)));i.x=r.x,i.y=r.y,i.z=r.z,i.nell&&e.o.torch}let a=.8+Math.random()*.25;u.set([i.x,i.me?-999:i.y,i.z],r*3);let o=Math.hypot(i.x-t.x,i.z-t.z)<40;Math.random()<n*(o?45:10)&&e.fx.emit(i.x,i.y,i.z,(Math.random()-.5)*.5,1+Math.random(),(Math.random()-.5)*.5,1.5,.55+Math.random()*.3,.12,.8,i.me?.025:o?.07:.16,.35+Math.random()*.3,-1.5);let s=e.m.height(i.x,i.z),[c,l]=e.m.grad(i.x,i.z);g.setFromUnitVectors(n7(0,1,0),n7(-c,1,-l).normalize()),h.compose(_.set(i.x,s+.1,i.z),g,v.setScalar(6.5*a*m)),p.setMatrixAt(r++,h)}p.count=r,p.instanceMatrix.needsUpdate=!0,l.setDrawRange(0,r),l.attributes.position.needsUpdate=!0,d.material.opacity=m})}show(){let e=this.G,t=e.props.lodge,n=0,r=0;e.o.pitch=.32,e.fx.onBurst=()=>e.snd.boom(420),this.hooks.push(()=>{if(e.t>r&&n<46){n++,r=e.t+.35+Math.random()*.6;let i=t.x-40+Math.random()*120,a=t.z-130-Math.random()*60,o=t.y+55+Math.random()*38;e.fx.firework(i,o,a)}})}free_set(e=this.freeTrail||`Paradise`){let t=this.G;this.freeTrail=e,this.fr??=t.m.trails.filter(e=>e.name&&e.pts.length>1).map(e=>{let n=e.pts;t.m.height(...n[0])<t.m.height(...n.at(-1))&&(n=[...n].reverse());let r=[n[0]];for(let e=1;e<n.length;e++){let t=n[e-1],i=n[e],a=Math.hypot(i[0]-t[0],i[1]-t[1]),o=Math.max(1,Math.round(a/6));for(let e=1;e<=o;e++)r.push([t[0]+(i[0]-t[0])*e/o,t[1]+(i[1]-t[1])*e/o])}return Object.assign(new T2(r,t.m),{name:e.name,diff:e.diff})}),t.sky.set(11.5),t.nell.mode=`off`;let n=this.fr.find(t=>t.name===e)||this.fr[0];t.p.put(n,5)}async free(){let e=this.G,t=e.p;e.say(`free1`),e.o={frozen:!1,assist:0,drag:.0075,maxV:24,free:1};let n=0,r=0;for(this.hooks.push(r=>{if(e.ui.stat(Math.round(t.v*2.237)+` mph`,t.route.name||``),(n+=r)>.5&&!t.chair){n=0;let e=null,r=t.side**2*.6;for(let n of this.fr){let i=n.nearest(t.x,t.z),a=(i.x-t.x)**2+(i.z-t.z)**2;a<r&&(r=a,e=[n,i])}e&&e[0]!==t.route&&(t.route=e[0],t.s=e[1].s,t.side=e[1].side)}});;){let n;await e.until(()=>(n=Object.values(e.props.lifts).find(e=>Math.hypot(e.bottom[0]-t.x,e.bottom[1]-t.z)<32))&&t.v<5&&e.t>r),e.ui.prompt(`Ride ${n.name}?`,this.cam?`Raise your hand`:`Press E`);let i=await e.until(()=>e.body.s.oneUp||e.body.s.armsUp?1:Math.hypot(n.bottom[0]-t.x,n.bottom[1]-t.z)>40?2:0);if(e.ui.prompt(``),r=e.t+6,i!==1)continue;await e.fadeTo(()=>{this.board(n.name),e.nell.mode=`off`}),await this.sitDown(!0),n.speed=11,await this.getOff(),t.chair=null;let a=this.fr.map(e=>[e,Math.hypot(e.p[0][0]-t.x,e.p[0][1]-t.z)]).sort((e,t)=>e[1]-t[1])[0][0];await e.fadeTo(()=>{t.put(a,5),this.hooks=this.hooks.slice(0,1),n.speed=2.6,e.o={frozen:!1,assist:0,drag:.0075,maxV:24,free:1}}),r=e.t+6}}},l7={q1:`Someone is skiing below you. Who has the right of way?`,q2:`You need a rest. Where do you stop?`,q3:`Setting off again. Where do you look first?`,q4:`Not sure how to get on a lift?`},u7=(e,t,n)=>Math.min(n,Math.max(t,e)),d7=e=>Math.atan2(Math.sin(e),Math.cos(e)),f7=e=>document.getElementById(e),p7=Math.PI*2,m7=[`#d8352a`,`#2166d1`],h7=[`Red`,`Blue`],g7={slalom:`Slalom`,pizza:`Pizza Panic`,jump:`Jump park`},_7={Michael:o5,Alex:c5.a,Willa:c5.b,Georgie:c5.g,Guest:{jacket:`#3d4a57`,accent:`#9fe0c8`,pants:`#20262d`,helmet:`#dfe5ea`,glove:`#22282e`,kind:`M`,goggles:`down`,name:`Guest`}},v7={camera:`Camera`,keys:`Keyboard`,ai:`Computer`},y7=class{constructor(){this.mode=`ai`,this.seen=!0,this.s={lean:0,leanRaw:0,wedge:0,brake:0,sink:.05,knees:.2,foot:0,spread:0,tilt:0,hands:1,armsUp:0,headX:0,headTilt:0,arms:null,conf:{}},this.w={}}update(e){for(let t of[`lean`,`wedge`,`sink`,`armsUp`])this.s[t]+=((this.w[t]??(t===`sink`?.05:0))-this.s[t])*(1-Math.exp(-e*11))}},b7=class{constructor(e,t,n){this.G=e,this.L=t,this.ui=n,this.on=!1,this.pool={},this.pick=[{who:`Michael`,by:`camera`},{who:`Alex`,by:`camera`}];try{this.pick=JSON.parse(localStorage.cup)||this.pick}catch{}}setup(){let e=f7(`setup`),t=this.pick,n=()=>{let n=e=>`<section style="--c:${m7[e]}"><h3>${h7[e]}<small>${e?`right`:`left`}</small></h3><div class="opts">${Object.keys(_7).map(n=>`<button data-i="${e}" data-who="${n}" aria-pressed="${t[e].who===n}">${n}</button>`).join(``)}</div><p>Plays with</p><div class="opts">${Object.entries(v7).filter(([t])=>e||t!==`ai`).map(([n,r])=>`<button data-i="${e}" data-by="${n}" aria-pressed="${t[e].by===n}">${r}</button>`).join(``)}</div><p class="how">${t[e].by===`camera`?`Stand where the camera sees you, head to toe if you can`:t[e].by===`keys`?e?`Arrow keys`:`W A S D`:`The computer skis for blue`}</p></section>`;e.innerHTML=`<div class="panel wide"><h2>Blue Mountain Cup</h2><div class="two">${n(0)}${n(1)}</div><div class="row go"><button class="main" data-go="all">Start the Cup</button>${Object.entries(g7).map(([e,t])=>`<button data-go="${e}">Just ${t}</button>`).join(``)}<button data-go="">Cancel</button></div><p id="cupErr" role="alert"></p></div>`};n(),e.hidden=!1,this.G.paused=!0,e.querySelector(`.main`).focus(),e.onclick=async r=>{let i=r.target.closest(`button`)?.dataset;if(!i)return;if(i.i){let r=t[+i.i],a=i.who?`[data-i="${i.i}"][data-who="${i.who}"]`:`[data-i="${i.i}"][data-by="${i.by}"]`;i.who&&(r.who=i.who),i.by&&(r.by=i.by),n(),e.querySelector(a).focus();return}if(i.go===``){e.hidden=!0,this.L.current&&this.ui.menu(),this.G.paused=!1;return}localStorage.cup=JSON.stringify(t),r.target.disabled=!0,r.target.textContent=`Getting ready…`,await this.G.snd.start();let a=this.G.snd.loadVoices();try{await this.cameras(t),await a}catch(e){console.error(e),n(),f7(`cupErr`).textContent=/denied|NotAllowed/i.test(e.name+e.message)?`The browser blocked the camera. Allow it from the icon in the address bar, or choose Keyboard.`:`The camera did not start. Close other apps using it, or choose Keyboard.`;return}e.hidden=!0,this.start(t.map(e=>({...e})),i.go===`all`?null:[i.go])}}async cameras(e){let t=this.G.body,n=this.body2??=new _5,r=e.map(e=>e.by===`camera`),i=r.filter(Boolean).length,a=f7(`cam`);if(!i){t.stop(),n.stop();return}a.srcObject?.active||await t.startCamera(a);let o=t.stream||=a.srcObject;this.stream=o;let s=async(e,n,r)=>{if(e.gen=(e.gen||0)+1,e.tap?.stop(),!n){e.worker?.terminate(),e.worker=null,e.mode=`keys`,e.seen=!1,e.img=null;for(let t of[`lean`,`wedge`,`sink`,`brake`,`foot`,`bank`])e.s[t]=0}else e.crop=r,e.stream=o,e.cal=null,e.reset(),e.sens=t.sens,e.mirrored=t.mirrored,e.mode=`camera`,await e.watch(a),e.mode=`camera`};await s(t,r[0],i===2?[.5,.5]:null),await s(n,r[1],i===2?[0,.5]:null)}player(e,t){let n=this.G,r=e+t,i=this.pool[r];if(!i){let a=_7[t];i=this.pool[r]=new s5(n,{kit:{...a,name:t,ski:m7[e]},cam:new hh(64,1,.05,6e4)}),i.fp=!1,i.quick=.7,i.on=e=>{e===`fall`&&(n.snd.thud(),this.tell(i,`WIPEOUT!`,1.6),this.live&&n.say(`cup_tumble`,1)),e===`up`&&(i.put(i.route,i.s,u7(i.side,-2,2),3),this.tell(i,``))}}return i}async start(e,t){let n=this.G;this.on=!0,this.last=[e,t],f7(`end`).hidden=!0,f7(`title`).classList.add(`off`),f7(`title`).inert=!0,f7(`bMenu`).hidden=!1,f7(`hud`).classList.add(`on`),f7(`fade`).style.opacity=0,n.paused=!1,n.freeCam=!1,this.L.resume=null,f7(`view`).focus(),this.lesson??=n.p,n.newRun(),this.L.current=`cup`,this.L.clean(),this.lesson.rig.g.visible=!1,n.props.hideMovers=!0,n.sky.set(11.2),n.sky.bakeNow=!0;for(let e of Object.values(this.pool))e.rig.g.visible=!1;let r=e.map((e,t)=>{if(e.by===`ai`)return this.robot??=new y7;let r=t?this.body2??=new _5:n.body;return r.pad=e.by===`keys`?`LR`[t]:null,r});this.P=e.map((e,t)=>{let n=this.player(t,e.who);return n.own=r[t],n.who=e.who,n.i=t,n.rig.g.visible=!0,n.o={frozen:!0},n.points=0,n.show=null,n.lift=n.spin=0,n.map=e=>this.signals(n,e),n.tracks.clear(),n}),n.p=this.P[0],n.split=this.P,n.whole=!1,this.ui.size(),this.board(),this.lanes();let i=f7(`mirror`);i.hidden=!e.some(e=>e.by===`camera`),i.classList.add(`mid`),this.crewAt(60);try{this.place(20),e.some(e=>e.by===`camera`)&&!r.every(e=>e.mode!==`camera`||e.cal)&&await this.fit(),await this.play(t||Object.keys(g7),!t)}catch(e){if(e!==`stop`)throw console.error(e),e}}again(e){if(e)for(let e of this.P)e.own.mode===`camera`&&(e.own.cal=null);return this.start(...this.last)}async leave(){let e=this.G;this.on=!1,this.live=!1,e.split=null,e.whole=!1,e.p=this.lesson,e.p.rig.g.visible=!0;for(let e of Object.values(this.pool))e.rig.g.visible=!1;if(f7(`duel`).hidden=!0,f7(`mirror`).classList.remove(`mid`),e.body.pad=null,this.wipe(),this.ui.size(),this.stream?.active){let t=this.body2;t&&(t.gen=(t.gen||0)+1,t.worker?.terminate(),t.worker=null,t.mode=`keys`),(e.body.crop||e.body.mode!==`camera`)&&(e.body.crop=null,e.body.stream=this.stream,e.body.mode=`camera`,await e.body.watch(f7(`cam`)),e.body.mode=`camera`,f7(`title`).classList.add(`off`),await this.ui.fit())}}wipe(){this.L.wipe()}board(){let e=f7(`duel`);e.hidden=!1,e.innerHTML=this.P.map((e,t)=>`<section style="--c:${m7[t]}"><header><b></b><span></span></header><p></p><div class="press"><i></i><i></i></div></section>`).join(``),this.P.forEach((t,n)=>{let r=e.children[n];t.ui={name:r.querySelector(`b`),num:r.querySelector(`span`),tell:r.querySelector(`p`),feet:r.querySelectorAll(`i`)},t.ui.name.textContent=t.who})}tell(e,t,n=0,r=``){let i=e.ui.tell;if(i.textContent=t,r){let e=document.createElement(`small`);e.textContent=r,i.append(e)}e.told=n?this.G.t+n:0}num(e,t){e.ui.num.textContent!==t&&(e.ui.num.textContent=t)}tick(e){for(let e of this.P){e.told&&this.G.t>e.told&&(e.told=0,e.ui.tell.textContent=``);let t=e.own.s.lean;e.ui.feet[0].style.height=Math.round(Math.max(0,.5-t/2)*100)+`%`,e.ui.feet[1].style.height=Math.round(Math.max(0,.5+t/2)*100)+`%`;let n=e.own.mode===`camera`&&!e.own.seen;n&&!e.gone&&this.tell(e,`Step back in`,0,`The camera has lost you`),!n&&e.gone&&this.tell(e,``),e.gone=n}}hook(e){this.L.hooks=[e=>this.tick(e)],e&&this.L.hooks.push(e)}lanes(){let e=this.G,t=e.m.routes.school;this.lane=[-12.6,3.7].map(n=>{let r=[];for(let e=16;e<t.len-6;e+=4){let i=t.off(e,n);r.push([i.x,i.z])}return new T2(r,e.m)})}place(e,t=0){this.P.forEach((n,r)=>{n.lift=n.spin=n.nose=0,n.air=null,n.show=null,n.level=!1,n.put(this.lane[r],e,0,t),n.o={frozen:!0},n.done=null,n.tracks.clear()})}add(e){return this.L.add(e)}mesh(e,t,n,r=0,i=null){let a=new K(e,t);return a.position.set(n.x,this.G.m.height(n.x,n.z)+r,n.z),a.rotation.y=-(i??n.yaw),a.castShadow=!0,a.receiveShadow=!0,this.add(a)}mat(e,t={}){return new wp({color:e,roughness:.6,...t})}banner(e,t,n){let r=this.lane[e],i=8.4;for(let e of[-1,1])this.mesh(new xu(.09,.11,4.4,12),this.mat(`#e8edf2`),r.off(t,e*i/2),2.2);let a=document.createElement(`canvas`);a.width=1024,a.height=150;let o=a.getContext(`2d`);o.fillStyle=m7[e],o.fillRect(0,0,1024,150),o.fillStyle=`#fff`,o.font=`900 112px "Archivo Variable", Arial`,o.textAlign=`center`,o.fillText(n,512,115);let s=new hu(a);s.colorSpace=ut,s.anisotropy=8,this.mesh(new yu(i,1.2,.06),this.mat(`#fff`,{map:s}),r.off(t,0),3.8)}stripe(e,t,n,r,i){let a=this.lane[e],o=this.G.m,s=[],c=[];for(let e=0;e<=10;e++)for(let i of[0,1]){let c=a.off(t+(i-.5)*r,(e/10-.5)*n);s.push(c.x,o.height(c.x,c.z)+.035,c.z)}for(let e=0;e<10;e++)c.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);let l=new bo;l.setAttribute(`position`,new G(s,3)),l.setIndex(c),l.computeVertexNormals();let u=new K(l,this.mat(i,{side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return u.receiveShadow=!0,this.add(u)}crewAt(e){let t=this.G,n=this.P.map(e=>e.who),r=0;for(let i of Object.values(t.crew)){i.rank=-1;let t={a:`Alex`,b:`Willa`,g:`Georgie`}[i.key];if(n.includes(t)){i.mode=`off`,i.rig.g.visible=!1;continue}let a=this.lane[0].off(e+r*1.5,6+(r-1)*1.3);i.mode=`guide`,i.at={x:a.x,z:a.z,yaw:a.yaw+Math.PI,snap:1},i.demo={smile:.9},r++}}cheer(e=3){let t=this.G;for(let e of Object.values(t.crew))e.demo={smile:1,armsUp:1};t.sleep(e).then(()=>{for(let e of Object.values(t.crew))e.demo={smile:.9}},()=>{})}async fit(){let e=this.G,t=f7(`mirror`),n=this.P.filter(e=>e.own.mode===`camera`),r=e=>n.every(t=>e(t.own));this.hook(),t.classList.add(`big`),e.ui.prompt(n.length>1?`Stand side by side`:`Step back into the frame`,n.length>1?`Red on the left, blue on the right, one each side of the line`:``),n.length>1&&e.say(`cup_fit`);let i=0;await e.until(t=>(i=r(e=>e.seen&&e.raw&&e.raw.torso<.45&&e.raw.torso>.06&&e.img?.[24].visibility>.5)?i+t:0)>1.3&&e.t>e.talkEnd-.6);for(let t=!1;!t;)e.ui.prompt(`Hold still`),await e.say(`cup_still`),n.forEach(e=>e.own.beginCal()),await e.sleep(1.5),t=n.map(e=>e.own.endCal()).every(Boolean);e.snd.chime(1);let a=new Map(n.map(e=>[e,[0,0]]));for(let[t,r,i,o]of[[0,`cup_right`,1,`Right foot`],[1,`cup_left`,-1,`Left foot`]]){e.ui.prompt(o),e.say(r);let s=new Map;await e.until(r=>{for(let o of n){let n=o.own,c=a.get(o);c[t]=Math.max(c[t],n.s.leanRaw*i),(s.get(o)<.7||!s.has(o))&&(s.set(o,n.s.lean*i>.45?(s.get(o)||0)+r:0),s.get(o)>=.7&&(this.tell(o,`✓`,1.2),e.snd.chime(0)))}return n.every(e=>s.get(e)>=.7)},9)}for(let e of n)e.own.fitRange(...a.get(e));e.ui.prompt(``),t.classList.remove(`big`),await e.say(`cup_fitted`)}signals(e,t){let n=e.air,r=e.sg??={};for(let e in t)r[e]=t[e];return e.own.mode===`keys`&&(r.sink=e.own.s.wedge*(this.event===`jump`?.62:.25),this.event===`jump`&&(r.armsUp=+!!e.own.keys[e.i?`ArrowUp`:`KeyW`],r.wedge=r.slow=0)),this.event===`jump`&&(r.wedge=r.slow=0,n&&(r.sink=n.ball?.85:e.fall?t.sink:.06,r.spread=n.star?.8:0,r.armsUp=+!!n.star,r.lean=0,n.star&&(r.arms=null))),this.event===`slalom`&&e.done===null&&(r.wedge=r.slow=r.wedge*.8),e.done!==null&&e.done!==void 0&&(r.lean=0,r.wedge=r.slow=e.brake?1:r.wedge),r}async play(e,t){let n=this.G;this.hook(),this.score=[0,0],n.lead(`g`),this.crewAt(60),t&&(n.ui.prompt(`Blue Mountain Cup`),await n.say(`cup_hi`),n.ui.prompt(``));for(let t of e){this.event=t,f7(`duel`).className=t;let e=await this[t]();this.live=!1,e===2?(this.score[0]+=2,this.score[1]+=2):(this.score[e]+=3,this.score[1-e]+=1),this.cheer(),n.ui.prompt(e===2?`It’s a tie!`:this.P[e].who+` wins!`,this.P.map(e=>`${e.who} ${e.result}`).join(`   `)),n.snd.chime(2),await n.say(e===2?`cup_tie`:(e?`cup_blue`:`cup_red`)+(Math.random()<.5?1:2)),await n.sleep(1.8),n.ui.prompt(``)}await this.podium(t)}async ready(e=!0){let t=this.G;for(let e of[3,2,1])t.ui.prompt(String(e)),t.snd.tone(440,.16,.25),await t.sleep(.8);t.ui.prompt(`GO!`,``,``,.9),t.snd.tone(880,.5,.3),this.live=!0}gap(e,t){return e.s<t.s-3?.003:.0095}async slalom(){let e=this.G;await e.fadeTo(()=>{this.wipe(),this.place(20),this.crewAt(214),this.gates=this.P.map((e,t)=>{let n=[];for(let e=0;e<10;e++){let r=42+e*18,i=(e%2?1:-1)*2.7,a=m7[t],o=[];for(let e of[-2.1,2.1]){let n=this.lane[t].off(r,i+e);this.mesh(new xu(.028,.028,1.9,8),this.mat(a),n,.95),o.push(this.mesh(new yu(.72,.5,.02),this.mat(a,{side:2}),this.lane[t].off(r,i+e+Math.sign(e)*.36),1.55))}n.push({s:r,side:i,fl:o})}return this.banner(t,226,`FINISH`),n})}),e.ui.prompt(`Slalom`,`Ski between the flags`),await e.say(`cup_sl`),await this.ready();let t=e.t,n=0;for(let e of this.P)e.v=2.5,e.n=0,e.miss=0,e.o={frozen:!1,assist:.15,maxV:10,drag:.0095};this.hook(r=>{this.P.forEach((r,i)=>{let a=this.P[1-i];if(r.done!==null)return;r.o.drag=this.gap(r,a);let o=this.gates[i][r.n];if(o&&r.s>o.s){let t=Math.abs(r.side-o.side)<2.5&&!r.fall;r.n++,t?(e.snd.bell(),o.fl.forEach(e=>e.material.emissive.set(`#3a3a3a`))):(r.miss++,this.tell(r,`+2 seconds`,1.1),e.snd.burst(200,.3,.3),e.say(`cup_miss`,1))}let s=this.gates[i][r.n];if(this.num(r,(e.t-t+r.miss*2).toFixed(1)+` s`),s&&!r.told&&r.n<3&&s.s-r.s<13&&this.tell(r,s.side<r.side?`Right foot`:`Left foot`,.9),r.own.mode===`ai`){let e=s?Math.atan2(s.side-r.side,Math.max(4,s.s-r.s)):Math.atan2(-r.side,14),t=d7(r.yaw-r.route.at(r.s).yaw);r.own.w={lean:u7((t-e)*2.4,-1,1),wedge:.12},r.o.maxV=8.2}r.s>=226&&(r.time=e.t-t+r.miss*2,r.done=1,r.brake=1,r.result=r.time.toFixed(1)+` s`,this.num(r,r.result),e.fx.puff(r.x,e.m.height(r.x,r.z)+1.5,r.z,60,4,4,i?[.3,.5,1]:[1,.35,.3]),this.tell(r,r.miss?`${r.result}`:`Clean run!`,3),e.snd.chime(1),n||=e.t)}),!this.near&&e.t-t>14&&Math.abs(this.P[0].s-this.P[1].s)<6&&(this.near=1,e.say(`cup_close`,1))}),this.near=0,await e.until(()=>this.P.every(e=>e.done!==null)||n&&e.t-n>25||e.t-t>110);for(let e of this.P)e.done===null&&(e.time=999,e.result=`did not finish`,e.done=1,e.brake=1);await e.sleep(1.6);let[r,i]=this.P.map(e=>e.time);return Math.abs(r-i)<.05?2:r<i?0:1}async pizza(){let e=this.G,t=[null,null],n=()=>{this.wipe(),this.place(24),this.crewAt(135),this.P.forEach((e,t)=>{this.stripe(t,132,9,.5,m7[t]),this.stripe(t,129,9,1.6,`#f4b73f`),this.stripe(t,124,9,.8,`#8fc7a0`);for(let e of[-1,1]){let n=this.lane[t].off(132,e*4.8);this.mesh(new xu(.05,.05,2.2,8),this.mat(m7[t]),n,1.1),this.mesh(new Su(.3,.7,16),this.mat(`#f07a1f`),this.lane[t].off(112,e*4.4),.35)}})};for(let r=0;r<2;r++){await e.fadeTo(n),e.ui.prompt(`Pizza Panic`,r?`Best one counts`:`Stop just before the line`),await e.say(r?`cup_round`:`cup_pz`),await this.ready();let i=e.t;for(let e of this.P)e.v=3,e.brake=0,e.o={frozen:!1,auto:!0,assist:1,maxV:10.5,drag:.004},e.nerve=1.2+Math.random()*4-(Math.random()<.2?3:0);this.hook(n=>{this.P.forEach((n,r)=>{let a=132-n.s;if(n.done!==null)return;this.num(n,a>0?Math.round(a*3.28)+` ft`:`over!`),a<24&&a>16&&!n.told&&this.tell(n,`Pizza!`,1.1),n.own.mode===`ai`&&(n.own.w={wedge:+(a<n.nerve+n.v*n.v/5.4)});let o=a<-.15,s=n.v<.35&&e.t-i>3&&n.s>45;(o||s)&&(n.done=a,n.brake=1,o?(this.tell(n,`Too far!`,2.5),e.say(`cup_over`,1),e.snd.burst(180,.5,.5)):(n.v=0,n.o.frozen=!0,t[r]=t[r]===null?a:Math.min(t[r],a),this.tell(n,`${Math.max(0,a*3.28).toFixed(1)} ft`,3,a<1?`Unbelievable!`:a<3?`So close!`:``),e.snd.chime(a<3?2:1)))})}),await e.until(()=>this.P.every(e=>e.done!==null),45),await e.sleep(2.4)}this.P.forEach((e,n)=>{e.result=t[n]===null?`over the line`:Math.max(0,t[n]*3.28).toFixed(1)+` ft`});let[r,i]=t.map(e=>e??999);return Math.abs(r-i)<.03?2:r<i?0:1}kicker(e,t){let n=this.G.m,r=this.lane[e],i=[],a=[],o=2.6;for(let e=0;e<=14;e++){let a=e/14,s=t-x7*(1-a);for(let e of[-1,1]){let t=r.off(s,e*o),c=n.height(t.x,t.z);i.push(t.x,c-.3,t.z,t.x,c+S7*a*a+.02,t.z)}}for(let e=0;e<14;e++){let t=e*4,n=t+4;a.push(t+1,n+1,t+3,n+1,n+3,t+3,t,t+1,n,t+1,n+1,n,t+2,n+2,t+3,n+2,n+3,t+3)}a.push(56,57,58,57,59,58);let s=new bo;s.setAttribute(`position`,new G(i,3)),s.setIndex(a),(s=s.toNonIndexed()).computeVertexNormals();let c=new K(s,this.mat(`#e6eef7`,{roughness:.85,side:2}));c.castShadow=c.receiveShadow=!0,this.add(c);{let i=[];for(let[e,a]of[[.955,-1],[.955,1],[1,-1],[1,1]]){let s=r.off(t-x7*(1-e),a*o);i.push(s.x,n.height(s.x,s.z)+S7*e*e+.045,s.z)}let a=new bo;a.setAttribute(`position`,new G(i,3)),a.setIndex([0,1,2,1,3,2]),a.computeVertexNormals(),this.add(new K(a,this.mat(m7[e],{side:2})))}for(let n of[-1,1])this.mesh(new xu(.03,.03,2.4,8),this.mat(m7[e]),r.off(t,n*2.9),1.2+S7*.4),this.mesh(new yu(.6,.42,.02),this.mat(m7[e],{side:2}),r.off(t,n*3.2),2.2+S7*.4)}async jump(){let e=this.G,t=[66,126,186];await e.fadeTo(()=>{this.wipe(),this.place(22),this.crewAt(74),this.P.forEach((e,n)=>{t.forEach(e=>this.kicker(n,e)),this.banner(n,232,`FINISH`)})}),e.ui.prompt(`Jump park`,`Crouch before the jump, stand up tall at the top`),await e.say(`cup_jp`),await e.say(`cup_safe`),await this.ready(),e.t;for(let e of this.P)e.v=4,e.n=0,e.pts=0,e.low=0,e.pop=null,e.brake=0,e.o={frozen:!1,auto:!0,assist:1,maxV:8.6,drag:.006};let n=(t,n,r)=>{t.pts+=n,this.num(t,t.pts+` pts`),this.tell(t,r,1.3,`+`+n),e.snd.chime(+(n>150))};this.hook(r=>{for(let i of this.P){if(i.done!==null)continue;let a=i.own.s,o=i.own.mode===`keys`?i.own.s.wedge>.5?.5:.02:a.sink,s=i.own.mode===`keys`?i.own.keys[i.i?`ArrowUp`:`KeyW`]:a.armsUp,c=t[i.n],l=c-i.s;if(i.pts||this.num(i,`0 pts`),i.low=Math.max(i.low-r*.35,o),i.low>.2&&o<i.low*.55&&o<i.low-.12&&(i.pop=e.t,i.low=o),i.own.mode===`ai`){let e=i.air;e?i.own.w={armsUp:+(i.trick<.4&&e.t<e.T-.55),sink:i.trick>.4&&i.trick<.7&&e.t>.25||e.t>e.T-.5?.45:.02,lean:i.trick>.6&&e.t<.5?i.trick>.8?1:-1:0}:(l>12&&(i.trick=Math.random()),i.own.w={sink:l<10&&l>.6+i.trick*1.6?.5:.05})}if(!i.air){if(i.lift=0,i.fall||c===void 0){i.s>=232&&(i.done=1,i.brake=1,i.result=i.pts+` pts`,this.tell(i,i.result,3));continue}if(l<13&&l>5&&i.cue!==i.n&&(i.cue=i.n,this.tell(i,`Crouch!`,1.6)),l<i.v*.38&&i.cue2!==i.n&&l>0&&(i.cue2=i.n,this.tell(i,`STAND UP!`,.9)),l<x7&&l>0){let e=1-l/x7;i.lift=S7*e*e+.04,i.nose=Math.atan(2*S7*e/x7)}else i.nose=0;if(l<=0){let t=i.pop&&e.t-i.pop<.65?u7(1.15-(e.t-i.pop)/.65,.35,1):0;i.air={t:0,vy:2.7+t*2.3,k:t,star:0,ball:0,ts:0,tb:0,tl:0,spin:null,spins:0,T:0},i.lift=S7,i.air.T=(i.air.vy+Math.sqrt(i.air.vy**2+2*C7*S7))/C7,i.n++,e.snd.burst(500,.5,.4),e.fx.puff(i.x,e.m.height(i.x,i.z)+S7,i.z,40,2.5,2),i.low=0,t&&n(i,Math.round(t*10)*10,t>.85?`HUGE AIR!`:`Nice pop!`),t>.8&&e.say(`cup_air1`,1)}continue}let u=i.air;u.t+=r,i.nose=.36*Math.max(-.35,1-1.5*u.t/u.T),u.t<.3&&!u.k&&i.pop&&e.t-i.pop<.1&&(u.k=.6,u.vy+=1.5,u.T+=.45,n(i,60,`Late pop!`)),u.vy-=C7*r,i.lift+=u.vy*r;let d=u.T-u.t;if(u.ts=s?u.ts+r:0,u.tb=o>.24&&u.t>.3&&d>.3?u.tb+r:0,u.ts>.12&&!u.star?(u.star=1,n(i,200,`Starfish!`)):!u.ts&&u.star===1&&(u.star=0),u.tb>.15&&!u.ballDone&&(u.ball=u.ballDone=1,n(i,200,`Cannonball!`),e.say(`cup_air2`,1)),u.tb||(u.ball=0),u.tl=Math.abs(a.lean)>.45?u.tl+r:0,u.spin===null&&u.tl>.12&&d>.25&&(u.spin=0,u.dir=a.lean>0?-1:1),u.spin!==null&&(u.spin+=r/w7,i.spin=u.dir*p7*(u.spin<1?u.spin*u.spin*(3-2*u.spin):0),u.spin>=1&&(u.spin=null,u.tl=-.2,u.spins++,n(i,300,u.spins>1?`DOUBLE SPIN!`:`360!`),e.say(`cup_air3`,1))),i.lift<=0){i.lift=i.nose=0,i.air=null;let t=u.spin!==null&&u.spin>.22&&u.spin<.82;i.spin=0,t?i.crash(!0):(e.fx.puff(i.x,e.m.height(i.x,i.z)+.1,i.z,60,3,2.5),e.snd.burst(400,.35,.5),o>.12&&!s?n(i,100,`Soft landing!`):this.tell(i,`Wobbly!`,1.1,`Bend your knees to land`))}}}),await e.until(()=>this.P.every(e=>e.done!==null),90),await e.sleep(1.8);for(let e of this.P)e.result=e.pts+` pts`;let[r,i]=this.P.map(e=>e.pts);return r===i?2:r>i?0:1}async podium(e){let t=this.G,[n,r]=this.score,i=n===r?2:n>r?0:1;await t.fadeTo(()=>{this.event=`podium`,this.wipe(),t.whole=!0,f7(`duel`).hidden=!0,f7(`mirror`).hidden=!0;let e=this.lane[0],n=e.off(232,6);this.P.forEach((t,r)=>{let a=i===2||i===r?.95:.5,o=e.off(232,6+(r?1.05:-1.05));t.put(this.lane[0],232,6+(r?1.05:-1.05)),t.yaw=n.yaw,t.level=!0,t.lift=a,t.spin=0,t.o={frozen:!0},t.done=1,t.show={noSkis:1,lean:0,sink:.02,wedge:0,spread:0,arms:null,armsUp:+(i===2||i===r),smile:1,headTilt:i===r||i===2?0:.12},t.rig.m.poR.visible=t.rig.m.poL.visible=!1,t.bare=1,this.mesh(new yu(1.9,a,1.5),this.mat(m7[r]),o,a/2-.02)});let r=0;for(let i of Object.values(t.crew))if(i.mode!==`off`){let t=e.off(232.4,6+[-3.4,3.4,4.8][r++]);i.at={x:t.x,z:t.z,yaw:n.yaw,snap:1},i.demo={smile:1,armsUp:1}}let a=t.m.height(n.x,n.z),o=0;t.freeCam=e=>{o+=e;let r=n.yaw+Math.sin(o*.25)*.35,i=6.6;t.cam.position.set(n.x+Math.sin(r)*i,a+1.75,n.z-Math.cos(r)*i),t.cam.lookAt(n.x,a+1.45,n.z)},this.L.hooks=[e=>{for(let e=0;e<3;e++){let e=[[1,.3,.25],[.25,.5,1],[1,.75,.2],[.4,.85,.5]][Math.random()*4|0];t.fx.emit(n.x+(Math.random()-.5)*8,a+4.5,n.z+(Math.random()-.5)*5,0,-.4,0,...e,1,.05,3,.7)}}]}),t.ui.prompt(i===2?`Champions, both of you!`:this.P[i].who+(e?` wins the Cup!`:` wins!`),e?`${this.P[0].who} ${n}   ${this.P[1].who} ${r}`:``),t.snd.chime(2),(e||i===2)&&await t.say([`cup_champ_r`,`cup_champ_b`,`cup_champ_t`][i]);let a=t.photos?.cup||[];a.length&&t.ui.card(a[Math.random()*a.length|0]),await t.say(`cup_end`),this.after()}after(){let e=f7(`setup`),t=this.G;e.innerHTML=`<div class="again"><button class="main" data-x="again">Play again</button><button data-x="pick">Change players or event</button><button data-x="home">Back to the start</button></div>`,e.hidden=!1,e.firstChild.firstChild.focus(),e.onclick=n=>{let r=n.target.dataset.x;if(r){if(e.hidden=!0,t.ui.card(null),t.freeCam=!1,r===`home`)return location.reload();for(let e of this.P)e.rig.m.poR.visible=e.rig.m.poL.visible=!0;r===`again`?this.again():this.setup()}}}},x7=6,S7=1.15,C7=5.2,w7=.85,Q=e=>document.getElementById(e),T7=new URLSearchParams(location.search),E7=(e,t,n)=>Math.min(n,Math.max(t,e)),e9=new _2({canvas:Q(`view`),antialias:!0,powerPreference:`high-performance`});e9.shadowMap.enabled=!0,e9.shadowMap.type=1,e9.toneMapping=5,e9.toneMappingExposure=1;var t9=new Ci,n9=new hh(66,1,.05,6e4),$={scene:t9,cam:n9,t:0,o:{frozen:!0},body:new _5,snd:new t7,flash:0,torchK:0,run:0,ghost:null,snowLum:[1,1,1]},r9=devicePixelRatio>1.3?.75:1,i9=1,a9=()=>{let e=innerWidth,t=innerHeight;if(e9.setPixelRatio(Math.min(devicePixelRatio,1.6)*r9),e9.setSize(e,t,!1),n9.aspect=e/t,n9.fov=e/t<1?84:70,n9.updateProjectionMatrix(),$.split)for(let n of $.split)n.cam.aspect=e/2/t,n.cam.fov=64,n.cam.updateProjectionMatrix();let n=t*e9.getPixelRatio()*.8;$.fx&&($.fx.e.material.uniforms.h.value=n,$.snow.u.h.value=n)};addEventListener(`resize`,a9);var o9;$.ui={prompt(e,t=``,n=``,r=0){clearTimeout(o9);let i=Q(`prompt`);if(i.className=e?`on `+n:``,e&&(i.textContent=e,t)){let e=document.createElement(`small`);e.textContent=t,i.append(e)}r&&(o9=setTimeout(()=>i.className=``,r*1e3))},stat(e,t=``){let n=e+`|`+t;if(n!==this._s&&(this._s=n,Q(`stat`).textContent=e,t)){let e=document.createElement(`small`);e.textContent=t,Q(`stat`).append(e)}},choice(e,t,n,r=0){if(Q(`choice`).hidden=!e,Q(`qText`).hidden=!e||!n,!e)return;Q(`qText`).textContent=n||``,Q(`chL`).textContent=e[0],Q(`chR`).textContent=e[1];let i=Q(`choice`).children;i[0].className=t===-1?`on`:``,i[1].className=t===1?`on`:``;for(let e of i)e.style.setProperty(`--k`,(e.className?Math.min(1,r)*100:0)+`%`)},sub(e,t){let n=Q(`sub`);if(n.classList.toggle(`on`,!!e),e&&(n.textContent=e,t)){let e=document.createElement(`b`);e.textContent=t,e.className=t,n.prepend(e)}},feet(e){let t=Q(`feet`);if(t.hidden=e===null,e===null)return;let[n,r]=t.querySelectorAll(`i`);n.style.height=Math.round(Math.max(0,.5-e/2)*100)+`%`,r.style.height=Math.round(Math.max(0,.5+e/2)*100)+`%`;let i=e>.25?`r`:e<-.25?`l`:``;i!==t.dataset.on&&(t.dataset.on=i,t.querySelector(`small`).textContent=i===`r`?`◀ turning left`:i===`l`?`turning right ▶`:`your weight`)},dial(e,t,n,r){let i=Q(`dial`);if(i.hidden=e==null,i.hidden)return;let a=i.querySelector(`.zone`);a.style.left=t/18*100+`%`,a.style.width=(n-t)/18*100+`%`,i.querySelector(`b`).style.left=Math.min(100,e/18*100)+`%`,i.querySelector(`p`).textContent=Math.round(e)+` mph`},ring(e){Q(`ring`).hidden=!(e>.02),Q(`ring`).firstChild.style.width=e*100+`%`},checks(e){let t=Q(`checks`);t.hidden=!e,e&&(t.children.length!==e.length&&t.replaceChildren(...e.map(()=>document.createElement(`span`))),e.forEach(([e,n],r)=>{let i=t.children[r];i.textContent!==e&&(i.textContent=e),i.className=n?`on`:``}))},card(e){let t=Q(`card`),n=t.firstChild;t.want=e,t.className=$.split?`small`:``,e?(n.src=new URL(`./photos/`+e,document.baseURI),n.decode().then(()=>{t.want===e&&(t.hidden=!1)},()=>{})):t.hidden=!0},async end(e){let t=Q(`end`),n=(e,t)=>t===void 0?``:`<tr><td>${e}</td><td>${t}</td></tr>`,r=e=>`${e/60|0}:${String(e%60).padStart(2,`0`)}`,i=$.photos?.wall||[],a=Object.entries(s7).map(([t,n])=>[n,e.skills[t]]),o=a.filter(e=>e[1]?.[0]===2).length,s=o>=9&&[`stance`,`wedge`,`stop`,`turn`].every(t=>e.skills[t]?.[0]===2);t.innerHTML=`<h2>${s?`Ready for your first real lesson`:`A great first day`}</h2><p>Michael, in the game you managed ${o} of ${a.length} first-timer skills, and you skied ${(e.drop||0).toLocaleString()} vertical feet from the top of Blue Mountain, the last of it in the dark, carrying fire.${s?``:` Have another go at the ones marked “practise this” before you head for the mountain.`}</p><p><button class="main" data-e="again">Ski Paradise again</button><button data-e="free">Ski anywhere</button></p>${i.length?`<div class="wall"></div>`:``}
    <h3>What you can do, and what to work on</h3><table class="skills">${a.map(([e,t])=>`<tr><td>${e}<small>${t?t[1]:`Not tried yet`}</small></td><td class="${t?.[0]===2?`got">Got it in the game`:t?`not">Practise this`:`not">Not yet`}</td></tr>`).join(``)}</table><p>Show this list to your instructor. It tells them where to start.</p>
    <h3>Five things to remember on the snow</h3><ul><li><b>Shins on the front of your boots, hands where you can see them.</b> When anything feels wrong, go back to this.</li><li><b>Pizza to slow down.</b> Heels out, tips close, weight even on both feet. Start earlier than you think.</li><li><b>Press right to go left. Press left to go right.</b> Stand on the outside foot and wait for the turn.</li><li><b>Finish the turn.</b> The more your skis point across the hill, the slower you go.</li><li><b>Look where you want to go.</b> Never at your skis.</li></ul>
    <h3>What the game can’t teach you</h3><p>How slippery it feels, how heavy the boots are, and how much your thighs will complain. Pressing your foot at home is only a stand-in for a ski gripping snow. Take the real lesson, start on the Valley carpets, and leave Paradise until your instructor says you’re ready.</p>
    <h3>Your first day at Blue Mountain</h3><ul><li>Go to <b>Valley Lodge</b> at the bottom, 1660 Blue Mountain Drive, Palmerton. The Summit Lodge is a different parking lot at the top.</li><li>Arrive at least 30 minutes before your lesson. Rentals are through the big sliding doors, and lessons meet at the “Lessons Meet Here” sign outside.</li><li>Book the beginner package online first, because lessons fill up. It has included a one-hour group lesson, rentals and a beginner lift ticket. Check the current price, and ask whether a helmet is included. Wear one.</li><li>Your first lift will probably be a moving carpet. Shuffle on, stand still with soft knees, and let it slide you off at the top.</li><li>Wear waterproof pants and jacket, waterproof gloves, goggles, and one pair of thin socks that aren’t cotton.</li><li>Boots should be snug at the heel and never numb. If they hurt, go back and swap them. Everyone does.</li></ul>
    <h3>The code every skier follows</h3><ul><li>Stay in control. Be able to stop or avoid people and objects.</li><li>People ahead of you or below you have the right of way.</li><li>Stop only where you can be seen from above.</li><li>Look uphill before you set off or join a trail.</li><li>Obey signs and hazard markings, and keep off closed trails.</li><li>Don’t let a loose ski or pole run away down the hill.</li><li>No skiing or riding lifts after alcohol or drugs.</li><li>If you’re in a collision, exchange names and contact information with the other person and with resort staff.</li><li>Know how to use the lift. If you’re unsure, ask the attendant.</li></ul>
    <h3>For the record</h3><table>${n(`Hot chocolate saved`,e.choc===void 0?void 0:e.choc+`%`)}${n(`Pizzas delivered`,e.pizza===void 0?void 0:e.pizza+` of 4`)}${n(`Cowbells rung`,e.bells===void 0?void 0:e.bells+` of 9`)}${n(`Bow strokes on the cello run`,e.strokes)}${n(`Paradise, top to bottom`,e.time&&r(e.time))}${n(`Top speed`,e.top&&e.top+` mph`)}</table>
    <p><button class="main" id="eAgain">Ski Paradise again</button><button id="eFree">Ski anywhere</button><button id="eTop">Start from the beginning</button><button id="ePrint">Print this</button></p><p class="credit">Trails, lifts and buildings © OpenStreetMap contributors (ODbL). Elevation: USGS 3D Elevation Program and AWS Terrain Tiles. Music: J.S. Bach, Cello Suite No. 1. An unofficial family project, not connected with Blue Mountain Resort.</p>`;let c=t.querySelector(`.wall`);for(let e of i){let t=new Image;t.src=new URL(`./photos/`+e,document.baseURI),t.alt=`Family photo`,c.append(t)}t.hidden=!1,t.tabIndex=-1,t.scrollTop=0,t.focus(),Q(`hud`).classList.remove(`on`),Q(`mirror`).hidden=!0,Q(`bMenu`).hidden=!0;for(let e of t.querySelectorAll(`[data-e]`))e.onclick=()=>Q(e.dataset.e===`again`?`eAgain`:`eFree`).click();Q(`eAgain`).onclick=()=>u9(`paradise`),Q(`eTop`).onclick=()=>u9(`boots`),Q(`eFree`).onclick=()=>{f9.freeTrail??=`Paradise`,u9(`free`)},Q(`ePrint`).onclick=()=>print()}};var s9=[];$.newRun=()=>{let e=s9;s9=[],$.run++,e.forEach(e=>e.no(`stop`)),$.snd.hush(),$.ui.sub(``),$.talkEnd=0},$.until=(e,t=1e9)=>new Promise((n,r)=>s9.push({f:e,ok:n,no:r,left:t})),$.sleep=e=>{let t=0;return $.until(n=>(t+=n)>=e)},$.say=(e,t)=>{if(t&&$.t<($.talkEnd||0))return Promise.resolve();let n=[e];for(let t=2;x5[e+`__`+t];t++)n.push(e+`__`+t);let r=$.t,i=()=>{let e=n.shift();$.who=S5(e),$.snd.speak(e),$.ui.sub(C5(x5[e]),y5[$.who]),r+=$.snd.len(e)+.18};$.talkEnd=$.t+n.reduce((e,t)=>e+$.snd.len(t)+.18,.07);let a=$.talkEnd;return i(),$.until(()=>{if($.talkEnd!==a)return!0;if($.t>=r&&n.length&&i(),$.t>=a)return $.ui.sub(``),!0})},$.fadeTo=async e=>{Q(`fade`).style.opacity=1,await $.sleep(.6),e(),$.sky.bakeNow=!0,await $.sleep(.25),Q(`fade`).style.opacity=0,await $.sleep(.35)};var c9={};$.on=e=>{$.t-(c9[e]||-99)<(e===`edge`?12:1)||(c9[e]=$.t,e===`edge`&&$.say(`edge`,1),e===`fall`&&($.snd.thud(),$.fallDrill?$.ui.prompt(`Crouch, then stand`,$.body.mode===`camera`?``:`Hold space, then let go`):($.say(`fall`),$.ui.prompt(`CRASH!`,``,``,1.8))),e===`up`&&!$.fallDrill&&($.ui.prompt(``),$.say(`up`),$.snd.chime(1),$.p.put($.p.route,$.p.s,0,2),$.fx.puff($.p.x,$.m.height($.p.x,$.p.z)+.4,$.p.z,60,2.5,3)))},$.stand=(e,t,n,r)=>i5(e,$.m,t,n,r);async function l9(e){$.newRun(),f9.clean(),Q(`fade`).style.opacity=0,Q(`bMenu`).hidden=!1;let t=$.body,n=Q(`mirror`);n.hidden=!1,n.classList.add(`big`),Q(`hud`).classList.add(`on`),t.cal=null,t.range={l:.1,r:.1},$.say(`cam_hi`),$.ui.prompt(`Step back into the frame`);let r=0,i=0;await $.until(e=>((i+=e)>22&&(i=-25,$.ui.prompt(`Tilt the screen, or step back`,`I need to see your head and your hips. Press Esc to use the keyboard instead`)),(r=t.seen&&t.raw&&t.raw.torso<.42&&t.raw.torso>.08&&t.img?.[24].visibility>.5?r+e:0)>1.2&&$.t>$.talkEnd-1));for(let e=!1,n=0;!e;n++)$.ui.prompt(`Stand easy, hands forward`,n>2?`More light helps. Or press Esc to use the keyboard`:``),await $.say(`cam_still`),$.ui.prompt(`Hold still`),t.beginCal(),await $.sleep(1.5),e=t.endCal();$.snd.chime(1),await $.sleep(.4);let a={},o=0;for(let[n,r,i,s]of[[`r`,`cam_right`,1,`Press your right foot`],[`l`,`cam_left`,-1,`Press your left foot`]]){$.ui.prompt(s),$.say(r);let c=0,l=0,u=0;if(await $.until(e=>(c=t.s.lean*i>.45?c+e:0,u=t.s.lean*i<-.45?u+e:0,l=Math.max(l,t.s.leanRaw*i),c>.8||u>1.2),12),a[n]=l,u>1.2&&++o===2&&!e)return t.mirrored=!t.mirrored,localStorage.mirrored=t.mirrored?1:``,l9(!0);$.snd.chime(0)}t.fitRange(a.r,a.l),$.ui.prompt(``),n.classList.remove(`big`),await $.say(`cam_done`)}async function u9(e){if(e===`cup`)return $.cup.again();if($.cup.on){$.newRun();try{await $.cup.leave()}catch(e){if(e===`stop`)return;throw e}}Q(`end`).hidden=!0,Q(`title`).classList.add(`off`),Q(`title`).inert=!0,Q(`bMenu`).hidden=!1,Q(`hud`).classList.add(`on`),Q(`menu`).hidden=!0,$.paused=!1,$.freeCam=!1,f9.resume=null,Q(`mirror`).classList.remove(`big`),Q(`mirror`).hidden=$.body.mode!==`camera`,Q(`view`).focus(),f9.play(e)}var d9=()=>{$.p.fp=!$.p.fp,$.p.snap=!0,localStorage.view=$.p.fp?`eyes`:`behind`},f9,p9=e=>{Q(`title`).classList.contains(`off`)&&Q(`end`).hidden&&($.paused=e,Q(`menu`).hidden=!e,Q(`mCal`).hidden=Q(`mSens`).hidden=Q(`mKeys`).hidden=$.body.mode!==`camera`,$.cup.on&&(Q(`mKeys`).hidden=!0),e?$.snd.ac?.suspend():$.snd.ac?.resume(),e&&Q(`menu`).querySelector(`.main`).focus())};Q(`bMenu`).onclick=()=>p9(!0),Q(`menu`).onclick=async e=>{let t=e.target.closest?.(`button`)?.dataset||{},n=t.a,r=t.c;if(t.trail&&(p9(!1),f9.freeTrail=t.trail,u9(`free`)),r&&(p9(!1),u9(r)),n===`resume`&&p9(!1),n===`view`&&(d9(),p9(!1)),n===`sens`){let e=[1,1.4,.75],t=$.body;t.sens=e[(e.indexOf(t.sens||1)+1)%3],localStorage.sens=t.sens,eS()}if(n===`mute`&&($.snd.out.gain.value=+!$.snd.out.gain.value),n===`cup`&&(p9(!1),$.cup.setup()),n===`keys`&&($.body.stop(),p9(!1),u9(f9.current||`boots`)),n===`cal`){if(p9(!1),$.cup.on)return $.cup.again(!0);try{await l9(),u9(f9.current||`boots`)}catch{}}},addEventListener(`keydown`,e=>{e.code===`Escape`&&p9(!$.paused),e.code===`KeyV`&&!$.cup?.on&&d9()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.m&&!$.paused&&p9(!0)});for(let[e,t]of o7){let n=document.createElement(`button`);n.dataset.c=e,n.textContent=t,Q(`chaps`).append(n)}var m9=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];function h9(){let e=$.body,t=Q(`skel`),n=Q(`cam`),r=$.split?$.split.map(e=>e.body).filter(e=>e.mode===`camera`):[e];if(!r.length||r[0].mode!==`camera`)return;t.width!==n.videoWidth&&(t.width=n.videoWidth,t.height=n.videoHeight);let i=t.getContext(`2d`);i.clearRect(0,0,t.width,t.height),Q(`lat`).textContent=r.every(e=>e.seen)?Math.round(Math.max(...r.map(e=>e.latency)))+` ms`:`Looking for you`,r.length>1&&(i.fillStyle=`#fff`,i.fillRect(t.width/2-1,0,3,t.height)),i.lineWidth=t.width/90,i.lineCap=`round`;for(let e of r)if(e.img&&e.seen)for(let[n,r]of m9){let a=t=>({x:e.crop?e.crop[0]+t.x*e.crop[1]:t.x,y:t.y,visibility:t.visibility}),o=a(e.img[n]),s=a(e.img[r]);Math.min(o.visibility,s.visibility)<.4||(i.strokeStyle=n%2==0&&r%2==0?`#f4b73f`:n%2&&r%2?`#6fd0ff`:`#fff`,i.beginPath(),i.moveTo(o.x*t.width,o.y*t.height),i.lineTo(s.x*t.width,s.y*t.height),i.stroke())}}var g9=0,_9=-1e9,v9=1,y9=performance.now(),b9=16,x9=0,S9=0;new W;function C9(e){if(requestAnimationFrame(C9),$.body.mode===`camera`&&e-y9<15.2)return;let t=(e-y9)/1e3;if(y9=e,!$.m||$.paused)return;$.slowmo=Math.max(0,($.slowmo||0)-t);let n=Math.min(.05,t)*($.speed||1)*($.slowmo?.35:1);$.tick(n),$.split&&!$.whole?w9():e9.render(t9,n9),document.hidden||T7.has(`fixed`)||(b9+=(Math.min(100,t*1e3)-b9)*.04,++x9>90&&(x9=0,g9=b9<17.6?g9+1:0,b9>18.6&&r9>.5?(e-_9<12e3&&(v9=Math.max(.5,r9*.93)),r9=Math.max(.5,r9*(b9>24?.8:.9)),b9=16,a9()):(b9<12||g9>4)&&r9<v9&&(g9=0,_9=e,r9=Math.min(v9,r9*1.08),a9())))}function w9(){let e=innerWidth,t=innerHeight;e9.setScissorTest(!0),$.split.forEach((n,r)=>{let i=r?Math.ceil(e/2)+1:0,a=Math.floor(e/2)-1;e9.setViewport(i,0,a,t),e9.setScissor(i,0,a,t),$.m.lod(n.cam,i9),$.forest.update(n.cam,i9),$.sky.follow(n.rig.g.position,$._l,$._lk||0),e9.render(t9,n.cam)}),e9.setScissorTest(!1),e9.setViewport(0,0,e,t)}$.draw=()=>$.split&&!$.whole?w9():e9.render(t9,n9);var T9=(e,t,n)=>{let r=e.body;r!==$.body&&r.update(t),r.s.slow=Math.max(r.s.wedge,r.s.brake||0);let i=e.map?e.map(r.s,t):r.s,a=e.o||$.o;for(let r=0;r<n;r++)e.step(t/n,i,a);e.pose(t,i,a)};$.tick=e=>{$.t+=e,b2.uTime.value=$.t,$.talk=$.t<($.talkEnd||0)?$.snd.level():0;let t=$.p,n=$.body,r=Math.max(1,Math.ceil(e/.017));n.update(e);let i=!$.split&&n.mode===`camera`&&!n.seen;for(let n of $.split||[t])T9(n,e,r);for(let t of Object.values($.crew))t.update(e);for(let n of $.props.tick)n(e,n9,t);if(f9)for(let t of[...f9.hooks])t(e);for(let t of[...s9]){i||(t.left-=e);let n;try{n=t.f(e)}catch(e){s9.splice(s9.indexOf(t),1),t.no(e);continue}if(n||t.left<=0){let e=s9.indexOf(t);e>=0&&s9.splice(e,1),t.ok(n)}}i&&!$.o.away&&Q(`title`).classList.contains(`off`)&&!Q(`mirror`).classList.contains(`big`)?(S9+=e)>3&&(S9=-14,$.say(`lost`,1)):S9=Math.min(0,S9),$.freeCam&&$.freeCam(e);let a=null,o=1e9,s=t.rig.g.position;for(let e of $.props.lamps){let t=(e[0]-s.x)**2+(e[2]-s.z)**2;t<o&&(o=t,a=e)}let c=($._l??=new H).set(a[0]-s.x,a[1]+9-s.y,a[2]-s.z).normalize();$.sky.follow(s,c,$._lk=E7(1.4-Math.sqrt(o)/34,0,1)),$.torchK>0&&$.sky.el<0&&($.sky.sun.intensity+=$.torchK*(1+Math.sin($.t*17)*.1+Math.sin($.t*29)*.08),$.sky.sun.color.set(`#ff9d4d`)),$.flash*=Math.exp(-e*5),$.flash>.02&&($.sky.hemi.intensity=$.sky.fp*1.35+$.flash*1.4);let l=b2.uLampOn.value;$.props.lampPts.visible=l>.02,$.props.lampPts.material.opacity=l,$.props.wall.emissiveIntensity=Math.max(.12,$.sky.lamp)*1.5,$.forest.mat.uniforms.amb.value.copy($.sky.amb);let u=$.scene.fog;$.forest.mat.uniforms.fogColor.value.copy(u.color),$.forest.mat.uniforms.fogDensity.value=u.density;let d=E7(.16+$.sky.fp*.5+b2.uSunCol.value.g*.13+l*.25,0,1);$.snowLum=[d*.97,d*.985,d],$.snow.u.col.value.setRGB(...$.snowLum),e9.toneMappingExposure=.87+E7((22-$.sky.el)/18,0,1)*.45+E7((2-$.sky.el)/6,0,1)*.25,$.fx.update(e),$.m.lod(n9,i9),$.forest.update(n9,i9),$.m.bake($.sky.bakeNow),$.sky.bakeNow=!1;let f=!$.o.frozen&&!t.chair;$.ui.feet($.split?null:f||Q(`mirror`).classList.contains(`big`)?n.s.lean:null),$.snd.ski(t.chair?3:t.v,f?n.s.wedge:0,f?Math.abs(t.steer):0),h9()};var E9=e=>/novice|easy/.test(e.diff)?0:e.diff===`intermediate`?1:2,eS=()=>{Q(`mSens`).textContent=`Steering: `+({1.4:`extra sensitive`,.75:`gentle`}[$.body.sens]||`normal`)};$.body.sens=+localStorage.sens||1,$.body.mirrored=!!localStorage.mirrored,eS();var tS=0;Q(`bCup`).onclick=()=>$.cup.setup(),Q(`bKey`).onclick=async()=>{tS++,await $.snd.start(),await $.snd.loadVoices(),u9(f9.resume||`boots`)},Q(`bCam`).onclick=async()=>{let e=++tS,t=()=>{r.disabled=!1,r.textContent=`Start the lesson`},n=Q(`camErr`),r=Q(`bCam`);r.disabled=!0,r.textContent=`Waking the camera…`,n.textContent=``,await $.snd.start();let i=$.snd.loadVoices();try{if(await $.body.startCamera(Q(`cam`)),e!==tS)return $.body.stop(),t();await i,t(),Q(`title`).classList.add(`off`),Q(`title`).inert=!0,await l9(),$.body.latency>170&&(await nS()||($.body.stop(),Q(`mirror`).hidden=!0)),u9(f9.resume||`boots`)}catch(r){if(r===`stop`||e!==tS)return t();console.error(r),Q(`title`).classList.remove(`off`),Q(`title`).inert=!1,$.body.stop(),n.textContent=/denied|NotAllowed/i.test(r.name+r.message)?`The browser blocked the camera. Allow it from the icon in the address bar, then try again. You can also play with the keyboard.`:/NotFound|NotReadable/i.test(r.name)?`No camera is free. Plug one in, or close any other app using it, then try again.`:`Body tracking could not start on this computer. You can still play with the keyboard.`,t()}};function nS(){return new Promise(e=>{let t=document.createElement(`div`);t.id=`slow`,t.style.cssText=`position:fixed;inset:0;display:grid;place-items:center;background:rgba(12,22,33,.55)`,t.innerHTML=`<div class="panel"><h2>The camera is lagging</h2><p>Your movements are reaching the game about ${Math.round($.body.latency)} milliseconds late, which makes skiing feel like steering a boat. More light in the room often fixes it, because the camera can run faster. So does closing other apps.</p><div class="row"><button class="main">Play with the keyboard</button><button>Use the camera anyway</button></div></div>`,document.body.append(t);let[n,r]=t.querySelectorAll(`button`);n.onclick=()=>{t.remove(),e(!1)},r.onclick=()=>{t.remove(),e(!0)}})}(async function(){let e=e=>{Q(`loadBar`).style.width=e*100+`%`},t=()=>new Promise(e=>setTimeout(e,10)),n=await w2.load(e);e(.35),await t(),n.build(t9),e(.5),await t(),$.sky=new _3(t9,e9),$.forest=d3(t9,n),n.setupBake(e9,$.forest.canopy),e(.7),await t(),$.props=lx(t9,n),e(.88),await t(),$.fx=new wx(t9),$.snow=Tx(t9),$.m=n,$.p=new s5($),l5($),$.ghost=new cb({ghost:!0}),$.ghost.g.visible=!1,t9.add($.ghost.g),f9=$.lesson=new c7($),$.cup=new b7($,f9,{size:a9,fit:l9,menu:()=>p9(!1)}),a9(),$.sky.set(9.3),f9.school(175),$.nell.mode=`off`;let r=0;$.freeCam=e=>{r+=e*.022;let t=1500;n9.position.set(120+Math.sin(r-.35)*t*.8,640,560-Math.cos(r-.35)*t),n9.lookAt(60,250,800)},$.sky.bakeNow=!0,$.tick(.001),e9.compile(t9,n9),e(1);for(let e of[...n.trails].sort((e,t)=>E9(e)-E9(t)||e.name.localeCompare(t.name)))if(e.name&&![...Q(`trails`).children].some(t=>t.dataset.trail===e.name)){let t=document.createElement(`button`),n=document.createElement(`i`);n.className=E9(e)===0?`g`:E9(e)===1?`b`:``,t.dataset.trail=e.name,t.append(n,e.name),Q(`trails`).append(t)}try{let e=await fetch(new URL(`./photos/photos.json`,document.baseURI));e.ok&&/json/.test(e.headers.get(`content-type`)||``)&&($.photos=await e.json());for(let e of $.photos?.wall||[])($.pre??=[]).push(Object.assign(new Image,{src:new URL(`./photos/`+e,document.baseURI)}))}catch{}Q(`load`).hidden=!0,Q(`go`).hidden=!1;let i=f9.score.at;if(i&&i!==`boots`){let e=o7.find(e=>e[0]===i),t=document.createElement(`button`);t.textContent=`Carry on from ${e[1]}`,t.setAttribute(`aria-pressed`,`false`),t.onclick=()=>{let e=f9.resume!==i;f9.resume=e?i:null,t.setAttribute(`aria-pressed`,e)},Q(`bKey`).after(t)}if(requestAnimationFrame(C9),window.G=$,window.ready=!0,T7.has(`cup`)){await $.snd.start(),$.snd.loadVoices();let[e=`ai`,t=`ai`]=T7.get(`cup`).split(`-`);$.cup.start([{who:`Michael`,by:e},{who:`Willa`,by:t}],T7.get(`events`)?.split(`,`))}T7.has(`chapter`)&&(await $.snd.start(),$.snd.loadVoices(),u9(T7.get(`chapter`)))})().catch(e=>{console.error(e),Q(`load`).hidden=!0;let t=document.createElement(`p`);t.textContent=`The mountain did not load. This needs a recent version of Chrome, Edge, Firefox or Safari with 3D graphics turned on.`,document.querySelector(`.start`).append(t),window.bootError=String(e.stack||e)});