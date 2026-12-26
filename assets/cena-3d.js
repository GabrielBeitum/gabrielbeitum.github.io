(()=>{var W0=0,jl=1,X0=2;var ki=1,q0=2,Ns=3,yi=0,Ge=1,mn=2,Vi=0,Ds=1,Ir=2,Ql=3,tc=4,Y0=5;var Hi=100,Z0=101,J0=102,$0=103,K0=104,j0=200,Q0=201,th=202,eh=203,ec=204,nc=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,hh=214,Ra=0,Ca=1,Pa=2,gs=3,Ia=4,La=5,Na=6,Da=7,ic=0,uh=1,dh=2,Bn=0,sc=1,rc=2,ac=3,Wi=4,oc=5,lc=6,cc=7;var hc=300,bn=301,Mi=302,Lr=303,Nr=304,Ua=1e3,Pn=1001,Fa=1002,Se=1003,co=1004;var uc=1005;var Ae=1006,fh=1007;var cn=1008;var je=1009,dc=1010,fc=1011,Us=1012,ho=1013,wn=1014,Qe=1015,tn=1016,uo=1017,fo=1018,Xi=1020,pc=35902,mc=35899,gc=1021,_c=1022,en=1023,In=1026,zn=1027,po=1028,mo=1029,Si=1030,go=1031;var _o=1033,Dr=33776,Ur=33777,Fr=33778,Or=33779,xo=35840,vo=35841,yo=35842,Mo=35843,So=36196,bo=37492,wo=37496,To=37488,Ao=37489,Br=37490,Eo=37491,Ro=37808,Co=37809,Po=37810,Io=37811,Lo=37812,No=37813,Do=37814,Uo=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,Go=37820,ko=37821,Vo=36492,Ho=36494,Wo=36495,Xo=36283,qo=36284,zr=36285,Yo=36286;var er=2300,Oa=2301,Aa=2302,Gl=2303,kl=2400,Vl=2401,Hl=2402;var ph=3200;var Zo=0,mh=1,ei="",Ie="srgb",Fi="srgb-linear",nr="linear",pe="srgb";var Ea=7680;var gh=519,_h=512,xh=513,vh=514,xc=515,yh=516,Mh=517,vc=518,yc=519,Mc=35044;var Sc="300 es",fn=2e3,_s=2001;function Uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Fu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fu.Float16Array=Float16Array);function Ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=ir("canvas");return i.style.display="block",i}var r0={},xs=null;function sr(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function bh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=bh(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=bh(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pn(...i){let t=i.join(" ");t in r0||(r0[t]=!0,qt(...i))}function wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Th={[Ra]:Ra,[Pa]:Na,[Ia]:Ia,[gs]:La,[Ca]:Ca,[Na]:Pa,[Da]:Da,[La]:gs},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,Ba=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Bu(i,t){return(i%t+t)%t}function fl(i,t,e){return(1-e)*i+e*t}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Eh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var st=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+d*y;p<0&&(u=-u,f=-f,_=-_,y=-y,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),A=Math.sin(S);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A,l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+y*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(a0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(a0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new D,a0=new Nn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],y=s[0],p=s[3],g=s[6],S=s[1],A=s[4],w=s[7],T=s[2],v=s[5],m=s[8];return r[0]=a*y+o*S+l*T,r[3]=a*p+o*A+l*v,r[6]=a*g+o*w+l*m,r[1]=c*y+h*S+d*T,r[4]=c*p+h*A+d*v,r[7]=c*g+h*w+d*m,r[2]=u*y+f*S+_*T,r[5]=u*p+f*A+_*v,r[8]=u*g+f*w+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ml=new Qt,o0=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l0=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){let i={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fi]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:o0,fromXYZ:l0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:o0,fromXYZ:l0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var ce=zu();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=ir("canvas")),Ki.width=t.width,Ki.height=t.height;let s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gu=0,vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var ku=0,_l=new D,Be=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Ae,a=cn,o=en,l=je,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=bi(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=hc;Be.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(f+1)/2,T=(g+1)/2,v=(h+u)/4,m=(d+y)/4,M=(_+p)/4;return A>w&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=v/n,r=m/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=v/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(d-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Hu)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ai.crossVectors(n,nn),ai.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ai.crossVectors(n,nn)),ai.normalize(),Jr.crossVectors(nn,ai),s[0]=ai.x,s[4]=Jr.x,s[8]=nn.x,s[1]=ai.y,s[5]=Jr.y,s[9]=nn.y,s[2]=ai.z,s[6]=Jr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],y=n[6],p=n[10],g=n[14],S=n[3],A=n[7],w=n[11],T=n[15],v=s[0],m=s[4],M=s[8],P=s[12],R=s[1],I=s[5],F=s[9],N=s[13],O=s[2],z=s[6],V=s[10],B=s[14],X=s[3],k=s[7],$=s[11],at=s[15];return r[0]=a*v+o*R+l*O+c*X,r[4]=a*m+o*I+l*z+c*k,r[8]=a*M+o*F+l*V+c*$,r[12]=a*P+o*N+l*B+c*at,r[1]=h*v+d*R+u*O+f*X,r[5]=h*m+d*I+u*z+f*k,r[9]=h*M+d*F+u*V+f*$,r[13]=h*P+d*N+u*B+f*at,r[2]=_*v+y*R+p*O+g*X,r[6]=_*m+y*I+p*z+g*k,r[10]=_*M+y*F+p*V+g*$,r[14]=_*P+y*N+p*B+g*at,r[3]=S*v+A*R+w*O+T*X,r[7]=S*m+A*I+w*z+T*k,r[11]=S*M+A*F+w*V+T*$,r[15]=S*P+A*N+w*B+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],y=t[7],p=t[11],g=t[15],S=l*f-c*u,A=o*f-c*d,w=o*u-l*d,T=a*f-c*h,v=a*u-l*h,m=a*d-o*h;return e*(y*S-p*A+g*w)-n*(_*S-p*T+g*v)+s*(_*A-y*T+g*m)-r*(_*w-y*v+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],y=t[13],p=t[14],g=t[15],S=e*o-n*a,A=e*l-s*a,w=e*c-r*a,T=n*l-s*o,v=n*c-r*o,m=s*c-r*l,M=h*y-d*_,P=h*p-u*_,R=h*g-f*_,I=d*p-u*y,F=d*g-f*y,N=u*g-f*p,O=S*N-A*F+w*I+T*R-v*P+m*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*N-l*F+c*I)*z,t[1]=(s*F-n*N-r*I)*z,t[2]=(y*m-p*v+g*T)*z,t[3]=(u*v-d*m-f*T)*z,t[4]=(l*R-a*N-c*P)*z,t[5]=(e*N-s*R+r*P)*z,t[6]=(p*w-_*m-g*A)*z,t[7]=(h*m-u*w+f*A)*z,t[8]=(a*F-o*R+c*M)*z,t[9]=(n*R-e*F-r*M)*z,t[10]=(_*v-y*w+g*S)*z,t[11]=(d*w-h*v-f*S)*z,t[12]=(o*P-a*I-l*M)*z,t[13]=(e*I-n*P+s*M)*z,t[14]=(y*A-_*T-p*S)*z,t[15]=(h*T-d*A+u*S)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,y=a*h,p=a*d,g=o*d,S=l*c,A=l*h,w=l*d,T=n.x,v=n.y,m=n.z;return s[0]=(1-(y+g))*T,s[1]=(f+w)*T,s[2]=(_-A)*T,s[3]=0,s[4]=(f-w)*v,s[5]=(1-(u+g))*v,s[6]=(p+S)*v,s[7]=0,s[8]=(_+A)*m,s[9]=(p-S)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,d=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,e.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===fn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_s)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===fn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===_s)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new D,xn=new de,Vu=new D(0,0,0),Hu=new D(1,1,1),ai=new D,Jr=new D,nn=new D,c0=new de,h0=new Nn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return c0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(c0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return h0.setFromEuler(this),this.setFromQuaternion(h0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wu=0,u0=new D,Qi=new Nn,Xn=new de,$r=new D,Hs=new D,Xu=new D,qu=new Nn,d0=new D(1,0,0),f0=new D(0,1,0),p0=new D(0,0,1),m0={type:"added"},Yu={type:"removed"},ts={type:"childadded",child:null},xl={type:"childremoved",child:null},vl=!0,yl=!0,Ke=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Kn,n=new Nn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(d0,t)}rotateY(t){return this.rotateOnAxis(f0,t)}rotateZ(t){return this.rotateOnAxis(p0,t)}translateOnAxis(t,e){return u0.copy(t).applyQuaternion(this.quaternion),this.position.add(u0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(d0,t)}translateY(t){return this.translateOnAxis(f0,t)}translateZ(t){return this.translateOnAxis(p0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Hs,$r,this.up):Xn.lookAt($r,Hs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(m0),ts.child=t,this.dispatchEvent(ts),ts.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(m0),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=t}};Ke.DEFAULT_UP=new D(0,1,0);var Yt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zu={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function Ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Bu(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ml(a,r,t+1/3),this.g=Ml(a,r,t),this.b=Ml(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ce.workingToColorSpace(We.copy(this),t),Math.round(re(We.r*255,0,255))*65536+Math.round(re(We.g*255,0,255))*256+Math.round(re(We.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ie){ce.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(Pi),vn.s===0&&(vn.h=Pi.h),Pi.s===0&&(Pi.h=vn.h);let n=fl(vn.h,Pi.h,e),s=fl(vn.s,Pi.s,e),r=fl(vn.l,Pi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new te;te.NAMES=Rh;var ar=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Oi=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new D,qn=new D,Sl=new D,Yn=new D,es=new D,ns=new D,g0=new D,bl=new D,wl=new D,Tl=new D,Al=new _e,El=new _e,Rl=new _e,Ss=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),qn.subVectors(n,e),Sl.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(qn),l=yn.dot(Sl),c=qn.dot(qn),h=qn.dot(Sl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Al.setScalar(0),El.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(El,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),qn.subVectors(t,e),yn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),yn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),bl.subVectors(t,n);let l=es.dot(bl),c=ns.dot(bl);if(l<=0&&c<=0)return e.copy(n);wl.subVectors(t,s);let h=es.dot(wl),d=ns.dot(wl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(es,a);Tl.subVectors(t,r);let f=es.dot(Tl),_=ns.dot(Tl);if(_>=0&&f<=_)return e.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(ns,o);let p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return g0.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(g0,o);let g=1/(p+y+u);return a=y*g,o=u*g,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ws),jr.subVectors(this.max,Ws),is.subVectors(t.a,Ws),ss.subVectors(t.b,Ws),rs.subVectors(t.c,Ws),!Cl(Ju,is,ss,rs,jr)))return!1;oi.subVectors(ss,is),li.subVectors(rs,ss),Ii.subVectors(is,rs);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ii.z,Ii.y,oi.z,0,-oi.x,li.z,0,-li.x,Ii.z,0,-Ii.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ii.y,Ii.x,0];return Cl(e,is,ss,rs,jr)?(Qr.crossVectors(oi,li),e=[Qr.x,Qr.y,Qr.z],Cl(e,is,ss,rs,jr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,Kr=new Dn,is=new D,ss=new D,rs=new D,oi=new D,li=new D,Ii=new D,Ws=new D,jr=new D,Qr=new D,Li=new D,Ju=[1,0,0,0,1,0,0,0,1];function Cl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new D,ta=new st,$u=0,$e=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?$o(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ah(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.array)}};var bs=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ku=new Dn,Xs=new D,Pl=new D,hi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Pl)),this.expandByPoint(Xs.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ju=0,dn=new de,Il=new Ke,as=new D,sn=new Dn,qs=new Dn,Rn=new D,ea=new D,na=new D,Le=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uu(t)?ws:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,sn.min),na.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(ea.addVectors(sn.min,qs.min),na.addVectors(sn.max,qs.max),sn.expandByPoint(ea),sn.expandByPoint(na)):(sn.expandByPoint(qs.min),sn.expandByPoint(qs.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),Rn.add(as)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,d=new D,u=new D,f=new st,_=new st,y=new st,p=new D,g=new D;function S(P,R,I){c[P]=c[R]=c[I]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(F),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(F),o[P].add(p),o[R].add(p),o[I].add(p),l[P].add(g),l[R].add(g),l[I].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,R=A.length;P<R;++P){let I=A[P],F=I.start,N=I.count;for(let O=F,z=Math.min(t.count,F+N);O<z;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new D,T=new D,v=new D,m=new D;function M(P){v.fromBufferAttribute(s,P),m.copy(v);let R=o[P];w.copy(R),w.sub(v.multiplyScalar(v.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),T.crossVectors(m,R);let F=T.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)u[_++]=c[f++]}return new $e(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mc,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ye=new D,Ts=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$o(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){sr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ah(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eh(t,this.data.array)}},Ll=new D,Qu=new D,td=new Qt,rn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ll.subVectors(n,e).cross(Qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||td.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ed=0,jn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Ds,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},As=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},os,Ys=new D,ls=new D,cs=new D,hs=new st,Zs=new st,Ch=new de,ia=new D,Js=new D,sa=new D,x0=new st,Nl=new st,v0=new st,lr=class extends Ke{constructor(t=new As){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new or(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new Ts(n,3,0,!1)),os.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=os,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ra(ia.set(-.5,-.5,0),cs,a,ls,s,r),ra(Js.set(.5,-.5,0),cs,a,ls,s,r),ra(sa.set(.5,.5,0),cs,a,ls,s,r),x0.set(0,0),Nl.set(1,0),v0.set(1,1);let o=t.ray.intersectTriangle(ia,Js,sa,!1,Ys);if(o===null&&(ra(Js.set(-.5,.5,0),cs,a,ls,s,r),Nl.set(0,1),o=t.ray.intersectTriangle(ia,sa,Js,!1,Ys),o===null))return;let l=t.ray.origin.distanceTo(Ys);l<t.near||l>t.far||e.push({distance:l,point:Ys.clone(),uv:Ss.getInterpolation(Ys,ia,Js,sa,x0,Nl,v0,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ra(i,t,e,n,s,r){hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zs.x=r*hs.x-s*hs.y,Zs.y=s*hs.x+r*hs.y):Zs.copy(hs),i.copy(t),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(Ch)}var Jn=new D,Dl=new D,aa=new D,oa=new D,cr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),l=-oa.dot(aa),c=oa.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dl).addScaledVector(aa,u),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,g=n.x-a.x,S=n.y-a.y,A=n.z-a.z,w=Math.abs(l),T=Math.abs(c),v=Math.abs(h),m,M,P,R,I,F,N,O,z,V,B,X;if(w>=T&&w>=v?(P=l,F=d,z=_,X=g,l>=0?(m=c,M=h,R=u,I=f,N=y,O=p,V=S,B=A):(m=h,M=c,R=f,I=u,N=p,O=y,V=A,B=S)):T>=v?(P=c,F=u,z=y,X=S,c>=0?(m=h,M=l,R=f,I=d,N=p,O=_,V=A,B=g):(m=l,M=h,R=d,I=f,N=_,O=p,V=g,B=A)):(P=h,F=f,z=p,X=A,h>=0?(m=l,M=c,R=d,I=u,N=_,O=y,V=g,B=S):(m=c,M=l,R=u,I=d,N=y,O=_,V=S,B=g)),P===0)return null;let k=m/P,$=M/P,at=1/P,_t=R-k*F,Gt=I-$*F,Z=N-k*z,ut=O-$*z,St=V-k*X,ht=B-$*X,ot=St*ut-ht*Z,bt=_t*ht-Gt*St,$t=Z*Gt-ut*_t;if(s){if(ot<0||bt<0||$t<0)return null}else if((ot<0||bt<0||$t<0)&&(ot>0||bt>0||$t>0))return null;let kt=ot+bt+$t;if(kt===0)return null;let Kt=at*(ot*F+bt*z+$t*X);return(kt>0?Kt<0:Kt>0)?null:this.at(Kt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},y0=new de,Ni=new cr,la=new hi,M0=new D,ca=new D,ha=new D,ua=new D,S0=new D,b0=new D,w0=new D,da=new st,fa=new st,pa=new st,Ul=new _e,ma=new _e,T0=new D,ga=new D,we=class extends Ke{constructor(t=new Le,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ma.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ul.fromBufferAttribute(a[c],e),o?ma.addScaledVector(Ul,d):ma.addScaledVector(Ul.sub(n),d))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(la.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(la,M0)===null||Ni.origin.distanceToSquared(M0)>(t.far-t.near)**2))&&(y0.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(y0),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],g=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=S,T=A;w<T;w+=3){let v=o.getX(w),m=o.getX(w+1),M=o.getX(w+2);s=_a(this,g,t,n,c,h,d,v,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=_,g=y;p<g;p+=3){let S=o.getX(p),A=o.getX(p+1),w=o.getX(p+2);s=_a(this,a,t,n,c,h,d,S,A,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],g=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=S,T=A;w<T;w+=3){let v=w,m=w+1,M=w+2;s=_a(this,g,t,n,c,h,d,v,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=_,g=y;p<g;p+=3){let S=p,A=p+1,w=p+2;s=_a(this,a,t,n,c,h,d,S,A,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function nd(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:i}}function _a(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,ua);let h=nd(i,t,e,n,ca,ha,ua,T0);if(h){let d=new D;Ss.getBarycoord(T0,ca,ha,ua,d),s&&(i.getVertexAttribute("uv",o,da),i.getVertexAttribute("uv",l,fa),i.getVertexAttribute("uv",c,pa),h.uv=new st().addScaledVector(da,d.x).addScaledVector(fa,d.y).addScaledVector(pa,d.z)),r&&(i.getVertexAttribute("uv1",o,da),i.getVertexAttribute("uv1",l,fa),i.getVertexAttribute("uv1",c,pa),h.uv1=new st().addScaledVector(da,d.x).addScaledVector(fa,d.y).addScaledVector(pa,d.z)),a&&(i.getVertexAttribute("normal",o,S0),i.getVertexAttribute("normal",l,b0),i.getVertexAttribute("normal",c,w0),h.normal=new D().addScaledVector(S0,d.x).addScaledVector(b0,d.y).addScaledVector(w0,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Ss.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=d}return h}var Bi=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Se,h=Se,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new de,A0=new de,xa=[],E0=new Dn,id=new de,$s=new we,Ks=new hi,hr=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,id)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),E0.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(E0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Ks.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),A0.multiplyMatrices(n,us),$s.matrixWorld=A0,$s.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let l=xa[a];l.instanceId=r,l.object=this,e.push(l)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,po,Qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Di=new hi,sd=new st(.5,.5),va=new D,ui=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],p=r[10],g=r[11],S=r[12],A=r[13],w=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-_,T-S).normalize(),s[1].setComponents(c+a,f+h,g+_,T+S).normalize(),s[2].setComponents(c+o,f+d,g+y,T+A).normalize(),s[3].setComponents(c-o,f-d,g-y,T-A).normalize(),n)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,f-u,g-p,T-w).normalize();else if(s[4].setComponents(c-l,f-u,g-p,T-w).normalize(),e===fn)s[5].setComponents(c+l,f+u,g+p,T+w).normalize();else if(e===_s)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);let e=sd.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},R0=new de,Va=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];R0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ui),n[s].setFromProjectionMatrix(R0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zi=class extends Be{constructor(t=[],e=bn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Be{constructor(t,e,n=wn,s,r,a,o=Se,l=Se,c,h=In,d=1){if(h!==In&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends Qn{constructor(t,e=wn,n=bn,s,r,a=Se,o=Se,l,c=In){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function _(y,p,g,S,A,w,T,v,m,M,P){let R=w/m,I=T/M,F=w/2,N=T/2,O=v/2,z=m+1,V=M+1,B=0,X=0,k=new D;for(let $=0;$<V;$++){let at=$*I-N;for(let _t=0;_t<z;_t++){let Gt=_t*R-F;k[y]=Gt*S,k[p]=at*A,k[g]=O,c.push(k.x,k.y,k.z),k[y]=0,k[p]=0,k[g]=v>0?1:-1,h.push(k.x,k.y,k.z),d.push(_t/m),d.push(1-$/M),B+=1}}for(let $=0;$<M;$++)for(let at=0;at<m;at++){let _t=u+at+z*$,Gt=u+at+z*($+1),Z=u+(at+1)+z*($+1),ut=u+(at+1)+z*$;l.push(_t,Gt,ut),l.push(Gt,Z,ut),X+=6}o.addGroup(f,X,P),f+=X,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pi=class i extends Le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=n*2+r,y=s+1,p=new D,g=new D;for(let S=0;S<=_;S++){let A=0,w=0,T=0,v=0;if(S<=n){let P=S/n,R=P*Math.PI/2;w=-h-t*Math.cos(R),T=t*Math.sin(R),v=-t*Math.cos(R),A=P*d}else if(S<=n+r){let P=(S-n)/r;w=-h+P*e,T=t,v=0,A=d+P*u}else{let P=(S-n-r)/n,R=P*Math.PI/2;w=h+t*Math.sin(R),T=t*Math.cos(R),v=t*Math.sin(R),A=d+u+P*d}let m=Math.max(0,Math.min(1,A/f)),M=0;S===0?M=-.5/s:S===_&&(M=.5/s);for(let P=0;P<=s;P++){let R=P/s,I=R*Math.PI*2,F=Math.sin(I),N=Math.cos(I);g.x=-T*N,g.y=w,g.z=T*F,o.push(g.x,g.y,g.z),p.set(-T*N,v,T*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+M,m)}if(S>0){let P=(S-1)*y;for(let R=0;R<s;R++){let I=P+R,F=P+R+1,N=S*y+R,O=S*y+R+1;a.push(I,F,N),a.push(F,O,N)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ha=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,y=[],p=n/2,g=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function S(){let w=new D,T=new D,v=0,m=(e-t)/n;for(let M=0;M<=r;M++){let P=[],R=M/r,I=R*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,O=N*l+o,z=Math.sin(O),V=Math.cos(O);T.x=I*z,T.y=-R*n+p,T.z=I*V,d.push(T.x,T.y,T.z),w.set(z,m,V).normalize(),u.push(w.x,w.y,w.z),f.push(N,1-R),P.push(_++)}y.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let R=y[P][M],I=y[P+1][M],F=y[P+1][M+1],N=y[P][M+1];(t>0||P!==0)&&(h.push(R,I,N),v+=3),(e>0||P!==r-1)&&(h.push(I,F,N),v+=3)}c.addGroup(g,v,0),g+=v}function A(w){let T=_,v=new st,m=new D,M=0,P=w===!0?t:e,R=w===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),_++;let I=_;for(let F=0;F<=s;F++){let O=F/s*l+o,z=Math.cos(O),V=Math.sin(O);m.x=P*V,m.y=p*R,m.z=P*z,d.push(m.x,m.y,m.z),u.push(0,R,0),v.x=z*.5+.5,v.y=V*.5*R+.5,f.push(v.x,v.y),_++}for(let F=0;F<s;F++){let N=T+F,O=I+F;w===!0?h.push(O,O+1,N):h.push(O+1,O,N),M+=3}c.addGroup(g,M,w===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class i extends Ha{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new de;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends on{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Es{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var C0=new D,P0=new D,Fl=new bc,Ol=new bc,Bl=new bc,Rs=class extends on{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(P0.subVectors(s[0],s[1]).add(s[0]),c=P0);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(C0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=C0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),Fl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,y,p),Ol.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,y,p),Bl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ol.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Bl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Fl.calc(l),Ol.calc(l),Bl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function I0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function rd(i,t){let e=1-i;return e*e*t}function ad(i,t){return 2*(1-i)*i*t}function od(i,t){return i*i*t}function Qs(i,t,e,n){return rd(i,t)+ad(i,e)+od(i,n)}function ld(i,t){let e=1-i;return e*e*e*t}function cd(i,t){let e=1-i;return 3*e*e*i*t}function hd(i,t){return 3*(1-i)*i*i*t}function ud(i,t){return i*i*i*t}function tr(i,t,e,n,s){return ld(i,t)+cd(i,e)+hd(i,n)+ud(i,s)}var pr=class extends on{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends on{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y),tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mr=class extends on{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends on{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends on{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends on{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(I0(o,l.x,c.x,h.x,d.x),I0(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Rs,CubicBezierCurve:pr,CubicBezierCurve3:Xa,EllipseCurve:Es,LineCurve:mr,LineCurve3:qa,QuadraticBezierCurve:gr,QuadraticBezierCurve3:_r,SplineCurve:xr}),Za=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ti=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mr(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new gr(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new pr(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Es(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ne=class extends ti{constructor(t){super(t),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ti().fromJSON(s))}return this}};function dd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ph(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_d(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return vr(r,a,e,o,l,c,0),a}function Ph(i,t,e,n,s){let r;if(s===Rd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=L0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=L0(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(Mr(r),r=r.next),r}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Me(e.prev,e,e.next)===0)){if(Mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Sd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?pd(i,n,s,r):fd(i)){t.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=md(Gi(i),t),vr(i,t,e,n,s,r,2)):a===2&&gd(i,t,e,n,s,r):vr(Gi(i),t,e,n,s,r,1);break}}}function fd(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&js(s,o,r,l,a,c,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function pd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Me(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),g=Wl(f,_,t,e,n),S=Wl(y,p,t,e,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=g&&w&&w.z<=S;){if(A.x>=f&&A.x<=y&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&js(o,h,l,d,c,u,A.x,A.y)&&Me(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=f&&w.x<=y&&w.y>=_&&w.y<=p&&w!==s&&w!==a&&js(o,h,l,d,c,u,w.x,w.y)&&Me(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=y&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&js(o,h,l,d,c,u,A.x,A.y)&&Me(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=S;){if(w.x>=f&&w.x<=y&&w.y>=_&&w.y<=p&&w!==s&&w!==a&&js(o,h,l,d,c,u,w.x,w.y)&&Me(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function md(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cs(n,s)&&Lh(n,e,e.next,s)&&yr(n,s)&&yr(s,n)&&(t.push(n.i,e.i,s.i),Mr(e),Mr(e.next),e=i=s),e=e.next}while(e!==i);return Gi(e)}function gd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Td(a,o)){let l=Nh(a,o);a=Gi(a,a.next),l=Gi(l,l.next),vr(a,t,e,n,s,r,0),vr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _d(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ph(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wd(c))}s.sort(xd);for(let r=0;r<s.length;r++)e=vd(s[r],e);return e}function xd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vd(i,t){let e=yd(i,t);if(!e)return t;let n=Nh(e,i);return Gi(n,n.next),Gi(e,e.next)}function yd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ih(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);yr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Md(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Md(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function Sd(i,t,e,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bd(s)}function bd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ih(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function js(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ih(i,t,e,n,s,r,a,o)}function Td(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ad(i,t)&&(yr(i,t)&&yr(t,i)&&Ed(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Cs(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function Lh(i,t,e,n){let s=Ma(Me(i,t,e)),r=Ma(Me(i,t,n)),a=Ma(Me(e,n,i)),o=Ma(Me(e,n,t));return!!(s!==r&&a!==o||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||a===0&&ya(e,i,n)||o===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ma(i){return i>0?1:i<0?-1:0}function Ad(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Ed(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nh(i,t){let e=Xl(i.i,i.x,i.y),n=Xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function L0(i,t,e,n){let s=Xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ql=class{static triangulate(t,e,n=2){return dd(t,e,n)}},Ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];N0(t),D0(n,t);let a=t.length;e.forEach(N0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,D0(n,e[l]);let o=ql.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function N0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function D0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mi=class i extends Le{constructor(t=new Ne([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Cd,A,w=!1,T,v,m,M;if(g){A=g.getSpacedPoints(h),w=!0,u=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,tt),v=new D,m=new D,M=new D}u||(p=0,f=0,_=0,y=0);let P=o.extractPoints(c),R=P.shape,I=P.holes;!Ui.isClockWise(R)&&(R=R.reverse());for(let tt=0,pt=I.length;tt<pt;tt++){let dt=I[tt];Ui.isClockWise(dt)&&(I[tt]=dt.reverse())}function N(tt){let dt=10000000000000001e-36,nt=tt[0];for(let rt=1;rt<=tt.length;rt++){let Ot=rt%tt.length,It=tt[Ot],Zt=It.x-nt.x,jt=It.y-nt.y,ie=Zt*Zt+jt*jt,C=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(nt.x),Math.abs(nt.y)),Nt=dt*C*C;if(ie<=Nt){tt.splice(Ot,1),rt--;continue}nt=It}}N(R),I.forEach(N);let O=I.length,z=R;for(let tt=0;tt<O;tt++){let pt=I[tt];R=R.concat(pt)}function V(tt,pt,dt){return pt||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(pt,dt)}let B=R.length;function X(tt,pt,dt){let nt,rt,Ot,It=tt.x-pt.x,Zt=tt.y-pt.y,jt=dt.x-tt.x,ie=dt.y-tt.y,C=It*It+Zt*Zt,Nt=It*ie-Zt*jt;if(Math.abs(Nt)>Number.EPSILON){let xt=Math.sqrt(C),Pt=Math.sqrt(jt*jt+ie*ie),et=pt.x-Zt/xt,Ht=pt.y+It/xt,vt=dt.x-ie/Pt,Rt=dt.y+jt/Pt,E=((vt-et)*ie-(Rt-Ht)*jt)/(It*ie-Zt*jt);nt=et+It*E-tt.x,rt=Ht+Zt*E-tt.y;let x=nt*nt+rt*rt;if(x<=2)return new st(nt,rt);Ot=Math.sqrt(x/2)}else{let xt=!1;It>Number.EPSILON?jt>Number.EPSILON&&(xt=!0):It<-Number.EPSILON?jt<-Number.EPSILON&&(xt=!0):Math.sign(Zt)===Math.sign(ie)&&(xt=!0),xt?(nt=-Zt,rt=It,Ot=Math.sqrt(C)):(nt=It,rt=Zt,Ot=Math.sqrt(C/2))}return new st(nt/Ot,rt/Ot)}let k=[];for(let tt=0,pt=z.length,dt=pt-1,nt=tt+1;tt<pt;tt++,dt++,nt++)dt===pt&&(dt=0),nt===pt&&(nt=0),k[tt]=X(z[tt],z[dt],z[nt]);let $=[],at,_t=k.concat();for(let tt=0,pt=O;tt<pt;tt++){let dt=I[tt];at=[];for(let nt=0,rt=dt.length,Ot=rt-1,It=nt+1;nt<rt;nt++,Ot++,It++)Ot===rt&&(Ot=0),It===rt&&(It=0),at[nt]=X(dt[nt],dt[Ot],dt[It]);$.push(at),_t=_t.concat(at)}let Gt;if(p===0)Gt=Ui.triangulateShape(z,I);else{let tt=[],pt=[];for(let dt=0;dt<p;dt++){let nt=dt/p,rt=f*Math.cos(nt*Math.PI/2),Ot=_*Math.sin(nt*Math.PI/2)+y;for(let It=0,Zt=z.length;It<Zt;It++){let jt=V(z[It],k[It],Ot);bt(jt.x,jt.y,-rt),nt===0&&tt.push(jt)}for(let It=0,Zt=O;It<Zt;It++){let jt=I[It];at=$[It];let ie=[];for(let C=0,Nt=jt.length;C<Nt;C++){let xt=V(jt[C],at[C],Ot);bt(xt.x,xt.y,-rt),nt===0&&ie.push(xt)}nt===0&&pt.push(ie)}}Gt=Ui.triangulateShape(tt,pt)}let Z=Gt.length,ut=_+y;for(let tt=0;tt<B;tt++){let pt=u?V(R[tt],_t[tt],ut):R[tt];w?(m.copy(T.normals[0]).multiplyScalar(pt.x),v.copy(T.binormals[0]).multiplyScalar(pt.y),M.copy(A[0]).add(m).add(v),bt(M.x,M.y,M.z)):bt(pt.x,pt.y,0)}for(let tt=1;tt<=h;tt++)for(let pt=0;pt<B;pt++){let dt=u?V(R[pt],_t[pt],ut):R[pt];w?(m.copy(T.normals[tt]).multiplyScalar(dt.x),v.copy(T.binormals[tt]).multiplyScalar(dt.y),M.copy(A[tt]).add(m).add(v),bt(M.x,M.y,M.z)):bt(dt.x,dt.y,d/h*tt)}for(let tt=p-1;tt>=0;tt--){let pt=tt/p,dt=f*Math.cos(pt*Math.PI/2),nt=_*Math.sin(pt*Math.PI/2)+y;for(let rt=0,Ot=z.length;rt<Ot;rt++){let It=V(z[rt],k[rt],nt);bt(It.x,It.y,d+dt)}for(let rt=0,Ot=I.length;rt<Ot;rt++){let It=I[rt];at=$[rt];for(let Zt=0,jt=It.length;Zt<jt;Zt++){let ie=V(It[Zt],at[Zt],nt);w?bt(ie.x,ie.y+A[h-1].y,A[h-1].x+dt):bt(ie.x,ie.y,d+dt)}}}St(),ht();function St(){let tt=s.length/3;if(u){let pt=0,dt=B*pt;for(let nt=0;nt<Z;nt++){let rt=Gt[nt];$t(rt[2]+dt,rt[1]+dt,rt[0]+dt)}pt=h+p*2,dt=B*pt;for(let nt=0;nt<Z;nt++){let rt=Gt[nt];$t(rt[0]+dt,rt[1]+dt,rt[2]+dt)}}else{for(let pt=0;pt<Z;pt++){let dt=Gt[pt];$t(dt[2],dt[1],dt[0])}for(let pt=0;pt<Z;pt++){let dt=Gt[pt];$t(dt[0]+B*h,dt[1]+B*h,dt[2]+B*h)}}n.addGroup(tt,s.length/3-tt,0)}function ht(){let tt=s.length/3,pt=0;ot(z,pt),pt+=z.length;for(let dt=0,nt=I.length;dt<nt;dt++){let rt=I[dt];ot(rt,pt),pt+=rt.length}n.addGroup(tt,s.length/3-tt,1)}function ot(tt,pt){let dt=tt.length;for(;--dt>=0;){let nt=dt,rt=dt-1;rt<0&&(rt=tt.length-1);for(let Ot=0,It=h+p*2;Ot<It;Ot++){let Zt=B*Ot,jt=B*(Ot+1),ie=pt+nt+Zt,C=pt+rt+Zt,Nt=pt+rt+jt,xt=pt+nt+jt;kt(ie,C,Nt,xt)}}}function bt(tt,pt,dt){l.push(tt),l.push(pt),l.push(dt)}function $t(tt,pt,dt){Kt(tt),Kt(pt),Kt(dt);let nt=s.length/3,rt=S.generateTopUV(n,s,nt-3,nt-2,nt-1);ee(rt[0]),ee(rt[1]),ee(rt[2])}function kt(tt,pt,dt,nt){Kt(tt),Kt(pt),Kt(nt),Kt(pt),Kt(dt),Kt(nt);let rt=s.length/3,Ot=S.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);ee(Ot[0]),ee(Ot[1]),ee(Ot[3]),ee(Ot[1]),ee(Ot[2]),ee(Ot[3])}function Kt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ee(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},Cd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-d),new st(u,1-_),new st(y,1-g)]:[new st(o,1-l),new st(h,1-d),new st(f,1-_),new st(p,1-g)]}};function Pd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ps=class i extends Le{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,u=new st,f=new D,_=new D,y=new D,p=0,g=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,f.x=g*1,f.y=-p,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(_)}for(let S=0;S<=e;S++){let A=n+S*h*s,w=Math.sin(A),T=Math.cos(A);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*w,d.y=t[v].y,d.z=t[v].x*T,a.push(d.x,d.y,d.z),u.x=S/e,u.y=v/(t.length-1),o.push(u.x,u.y);let m=l[3*v+0]*w,M=l[3*v+1],P=l[3*v+0]*T;c.push(m,M,P)}}for(let S=0;S<e;S++)for(let A=0;A<t.length-1;A++){let w=A+S*t.length,T=w,v=w+t.length,m=w+t.length+1,M=w+1;r.push(T,v,M),r.push(m,M,v)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Sn=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],y=[],p=[];for(let g=0;g<h;g++){let S=g*u-a;for(let A=0;A<c;A++){let w=A*d-r;_.push(w,-S,0),y.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let A=S+c*g,w=S+c*(g+1),T=S+1+c*(g+1),v=S+1+c*g;f.push(A,w,v),f.push(w,T,v)}this.setIndex(f),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sr=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],_=[],y=[],p=[];for(let g=0;g<=n;g++){let S=[],A=g/n,w=a+A*o,T=t*Math.cos(w),v=Math.sqrt(t*t-T*T),m=0;g===0&&a===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*r;d.x=-v*Math.cos(R),d.y=T,d.z=v*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(P+m,1-A),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let A=h[g][S+1],w=h[g][S],T=h[g+1][S],v=h[g+1][S+1];(g!==0||a>0)&&f.push(A,w,v),(g!==n-1||l<Math.PI)&&f.push(w,T,v)}this.setIndex(f),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,_=new D;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(S),f.y=(t+e*Math.cos(p))*Math.sin(S),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,S=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,w=(s+1)*y+p;l.push(g,S,w),l.push(S,A,w)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var br=class i extends Le{constructor(t=new _r(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new st,h=new D,d=[],u=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function y(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),S(),g()}function p(A){h=t.getPointAt(A/e,h);let w=a.normals[A],T=a.binormals[A];for(let v=0;v<=s;v++){let m=v/s*Math.PI*2,M=Math.sin(m),P=-Math.cos(m);l.x=P*w.x+M*T.x,l.y=P*w.y+M*T.y,l.z=P*w.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=e;A++)for(let w=1;w<=s;w++){let T=(s+1)*(A-1)+(w-1),v=(s+1)*A+(w-1),m=(s+1)*A+w,M=(s+1)*(A-1)+w;_.push(T,v,M),_.push(v,m,M)}}function S(){for(let A=0;A<=e;A++)for(let w=0;w<=s;w++)c.x=A/e,c.y=w/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(U0(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(U0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=qi(i[e]);for(let s in n)t[s]=n[s]}return t}function U0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Id(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Dh={clone:qi,merge:Xe},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends Fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $a=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,o=2*e-n;break;case Hl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,l=2*n-e;break;case Hl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,g=-u*p+2*u*y-u*_,S=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,A=(-1-f)*p+(1.5+f)*y+.5*_,w=f*p-f*y;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+S*a[c+T]+A*a[l+T]+w*a[d+T];return r}},Qa=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},to=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends gi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],g=f*u+_*2,S=d[g],A=d[g+1],w=t*u+_*2,T=h[w],v=h[w+1],m=Ud(n,e,S,T,s);r[_]=Uh(m,y,A,v,p)}return r}};function Uh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ud(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Uh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sa(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case Gl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Sa(this.settings)&&(F0(this.settings.inTangents,t),F0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sa(this.settings)&&(O0(this.settings.inTangents,t),O0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ou(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function F0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function O0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Oa;var _i=class extends ln{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=er;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},wr=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends ln{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=er;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fh=new ao,oo=class{constructor(t){this.manager=t!==void 0?t:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var zl=new de,B0=new D,z0=new D,Ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;B0.setFromMatrixPosition(t.matrixWorld),e.position.copy(B0),z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(z0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ba=new D,wa=new Nn,Cn=new D,Er=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,wa,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ba,wa,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ci=new D,G0=new st,k0=new st,Oe=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,G0,k0),e.subVectors(k0,G0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yl=class extends Ar{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Cr=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends Ar{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fs=-90,ps=1,Ls=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new Oe(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new Oe(fs,ps,t,e);a.layers=this.layers,this.add(a);let o=new Oe(fs,ps,t,e);o.layers=this.layers,this.add(o);let l=new Oe(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new Oe(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},lo=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tc="\\[\\]\\.:\\/",Fd=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",Od="[^"+Tc.replace("\\.","")+"]",Bd=/((?:WC+[\/:])*)/.source.replace("WC",Ac),zd=/(WCOD+)?/.source.replace("WCOD",Od),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Vd=new RegExp("^"+Bd+zd+Gd+kd+"$"),Hd=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],Jl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fd,"")}static parseTrackName(t){let e=Vd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(e.objectIndex)||Ta.includes(s)||Ta.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Jl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var V0=new de,Pr=class{constructor(t,e,n=0,s=1/0){this.ray=new cr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return V0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(V0),this}intersectObject(t,e=!0,n=[]){return $l(t,this,n,e),n.sort(H0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$l(t[s],this,n,e);return n.sort(H0),n}};function H0(i,t){return i.distance-t.distance}function $l(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$l(r[a],t,e,!0)}}var Kl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ec(i,t,e,n){let s=Wd(n);switch(e){case gc:return i*t;case po:return i*t/s.components*s.byteLength;case mo:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case go:return i*t*2/s.components*s.byteLength;case _c:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case _o:return i*t*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case So:case bo:case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Br:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zr:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wd(i){switch(i){case je:case dc:return{byteLength:1,components:1};case Us:case fc:case tn:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case wn:case ho:case Qe:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function su(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $d(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let y=u[f],p=u[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,y=u.length;_<y;_++){let p=u[_];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Sf=`vec3 transformedNormal = objectNormal;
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
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hf=`#ifdef USE_ANISOTROPY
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
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,Jf=`uniform sampler2D dfgLUT;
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
}`,$f=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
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
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform float backgroundBlurriness;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Kd,alphahash_pars_fragment:jd,alphamap_fragment:Qd,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:uf,bumpmap_pars_fragment:df,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:vf,color_vertex:yf,common:Mf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:bf,displacementmap_vertex:wf,emissivemap_fragment:Tf,emissivemap_pars_fragment:Af,colorspace_fragment:Ef,colorspace_pars_fragment:Rf,envmap_fragment:Cf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:If,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Hf,envmap_vertex:Nf,fog_vertex:Df,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:zf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:kf,lights_pars_begin:Vf,lights_toon_fragment:Wf,lights_toon_pars_fragment:Xf,lights_phong_fragment:qf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Zf,lights_physical_pars_fragment:Jf,lights_fragment_begin:$f,lights_fragment_maps:Kf,lights_fragment_end:jf,lightprobes_pars_fragment:Qf,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:vp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Tp,packing:Ap,premultiplied_alpha_fragment:Ep,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Dp,shadowmap_vertex:Up,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:zp,skinnormal_vertex:Gp,specularmap_fragment:kp,specularmap_pars_fragment:Vp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:qp,uv_pars_fragment:Yp,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:$p,background_vert:Kp,background_frag:jp,backgroundCube_vert:Qp,backgroundCube_frag:tm,cube_vert:em,cube_frag:nm,depth_vert:im,depth_frag:sm,distance_vert:rm,distance_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:vm,meshphong_frag:ym,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Tm,points_frag:Am,shadow_vert:Em,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},Vr=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Vi});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===cn&&(e.minFilter=Ae),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new we(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bn||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,t,e){return new Vr(i,{minFilter:cn,generateMipmaps:t,type:tn,colorSpace:Fi,depthBuffer:e})}function zs(i,t,e){return new Fn({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ge,blending:Vi,depthTest:!1,depthWrite:!1})}function Oh(i){return zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bh(i){return zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Im=256,zh=256,Lm=512,Pc=class{constructor(t){this._cubeMapGenerator=new Qo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),Im),o=Math.min(2*a,zh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=Ae);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bn||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(s),zh),Lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nm(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},kn={basic:{uniforms:Xe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Xe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Xe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Xe([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Xe([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new te(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Xe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Xe([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Xe([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Xe([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Xe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Xe([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Xe([Et.common,Et.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Xe([Et.lights,Et.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};kn.physical={uniforms:Xe([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ko={r:0,b:0,g:0},Dm=new de,ru=new Qt;ru.set(-1,0,0,0,1,0,0,0,1);function Um(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function y(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===bn||m===Mi||m===Lr||m===Nr)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(T):v=t.get(v)}return v}function p(T){let v=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let M=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==M){let P=v.image;if(!(P&&(v.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new Pc(i)),m.renderTarget=_.fromTexture(v,M,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function g(T){let v=!1,m=y(T);m===null?A(a,o):m&&m.isColor&&(A(m,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,v){let m=y(v);m&&m.isCubeTexture?(c===void 0&&(c=new we(new fi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:qi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ru),c.material.toneMapped=ce.getTransfer(m.colorSpace)!==pe,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new we(new Sn(2,2),new Fn({name:"BackgroundMaterial",uniforms:qi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ce.getTransfer(m.colorSpace)!==pe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,v){T.getRGB(Ko,wc(i)),e.buffers.color.setClear(Ko.r,Ko.g,Ko.b,v,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:g,addToRenderList:S,dispose:w}}function Fm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,F,N,O,z){let V=!1,B=d(I,O,N,F);r!==B&&(r=B,c(r.object)),V=f(I,O,N,z),V&&_(I,O,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(I,F,N,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,F,N,O){let z=O.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let B=I.isInstancedMesh===!0?I.id:0,X=V[B];X===void 0&&(X={},V[B]=X);let k=X[N.id];k===void 0&&(k={},X[N.id]=k);let $=k[z];return $===void 0&&($=u(l()),k[z]=$),$}function u(I){let F=[],N=[],O=[];for(let z=0;z<e;z++)F[z]=0,N[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:I,attributes:{},index:null}}function f(I,F,N,O){let z=r.attributes,V=F.attributes,B=0,X=N.getAttributes();for(let k in X)if(X[k].location>=0){let at=z[k],_t=V[k];if(_t===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor)),at===void 0||at.attribute!==_t||_t&&at.data!==_t.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function _(I,F,N,O){let z={},V=F.attributes,B=0,X=N.getAttributes();for(let k in X)if(X[k].location>=0){let at=V[k];at===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let _t={};_t.attribute=at,at&&at.data&&(_t.data=at.data),z[k]=_t,B++}r.attributes=z,r.attributesNum=B,r.index=O}function y(){let I=r.newAttributes;for(let F=0,N=I.length;F<N;F++)I[F]=0}function p(I){g(I,0)}function g(I,F){let N=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;N[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),z[I]!==F&&(i.vertexAttribDivisor(I,F),z[I]=F)}function S(){let I=r.newAttributes,F=r.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==I[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function A(I,F,N,O,z,V,B){B===!0?i.vertexAttribIPointer(I,F,N,z,V):i.vertexAttribPointer(I,F,N,O,z,V)}function w(I,F,N,O){y();let z=O.attributes,V=N.getAttributes(),B=F.defaultAttributeValues;for(let X in V){let k=V[X];if(k.location>=0){let $=z[X];if($===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let at=$.normalized,_t=$.itemSize,Gt=t.get($);if(Gt===void 0)continue;let Z=Gt.buffer,ut=Gt.type,St=Gt.bytesPerElement,ht=ut===i.INT||ut===i.UNSIGNED_INT||$.gpuType===ho;if($.isInterleavedBufferAttribute){let ot=$.data,bt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,$t=$.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let kt=0;kt<k.locationSize;kt++)g(k.location+kt,ot.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let kt=0;kt<k.locationSize;kt++)p(k.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let kt=0;kt<k.locationSize;kt++)A(k.location+kt,_t/k.locationSize,ut,at,bt*St,($t+_t/k.locationSize*kt)*St,ht)}else{if($.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)g(k.location+ot,$.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ot=0;ot<k.locationSize;ot++)A(k.location+ot,_t/k.locationSize,ut,at,_t*St,_t/k.locationSize*ot*St,ht)}}else if(B!==void 0){let at=B[X];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(k.location,at);break;case 3:i.vertexAttrib3fv(k.location,at);break;case 4:i.vertexAttrib4fv(k.location,at);break;default:i.vertexAttrib1fv(k.location,at)}}}}S()}function T(){P();for(let I in n){let F=n[I];for(let N in F){let O=F[N];for(let z in O){let V=O[z];for(let B in V)h(V[B].object),delete V[B];delete O[z]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let N in F){let O=F[N];for(let z in O){let V=O[z];for(let B in V)h(V[B].object),delete V[B];delete O[z]}}delete n[I.id]}function m(I){for(let F in n){let N=n[F];for(let O in N){let z=N[O];if(z[I.id]===void 0)continue;let V=z[I.id];for(let B in V)h(V[B].object),delete V[B];delete z[I.id]}}}function M(I){for(let F in n){let N=n[F],O=I.isInstancedMesh===!0?I.id:0,z=N[O];if(z!==void 0){for(let V in z){let B=z[V];for(let X in B)h(B[X].object),delete B[X];delete z[V]}delete N[O],Object.keys(N).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function Om(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==en&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==je&&m!==Qe&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:w,maxSamples:T,samples:v}}function zm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new rn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,A=S*4,w=g.clippingState||null;l.value=w,w=h(_,u,A,f);for(let T=0;T!==A;++T)w[T]=e[T];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let g=f+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,w=f;A!==y;++A,w+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Gh=256,Gm=3,km=20,au=256,ou=16,Vm=3,Hm=new D,Wm=new te,Os=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Wm));let p=new Ls(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gh,Jo(t))}_fromTexture(t,e){t.mapping===bn||t.mapping===Mi?this._setSize(t.image.length===0?Gh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-Gm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xm(),this._integrationMaterial=qm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ou);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(au*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ym());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Xm(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${au}u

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
	`)}function qm(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ou}},`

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
	`)}function Ym(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${km}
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
	`)}function Zm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Lr||f===Nr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Vr(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Lr||f===Nr,y=f===bn||f===Mi;if(_||y){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Os(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return _&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Os(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Lr?u.mapping=bn:f===Nr&&(u.mapping=Mi),u}function l(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pn("WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(_){let y=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let S=y!==null?y.count:p.count-1,A=p.count>=65535?ws:bs,w=new A(Math.ceil(S/3)*6,1),T=w.array;if(y!==null){let m=y.array;g=y.version;for(let M=0,P=0;M<S;M+=3){let R=m[M+0],I=m[M+1],F=m[M+2];T[P++]=R,T[P++]=I,T[P++]=I,T[P++]=F,T[P++]=F,T[P++]=R}}else{g=p.version;for(let m=0,M=0;m<S;m+=3){let P=m+0,R=m+1,I=m+2;T[M++]=P,T[M++]=R,T[M++]=R,T[M++]=I,T[M++]=I,T[M++]=P}}w.version=g;let v=r.get(_);v&&t.remove(v),r.set(_,w)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Km(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let w=o.attributes.position.count*A,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*T*4*d),m=new rr(v,w,T,d);m.type=Qe,m.needsUpdate=!0;let M=A*4;for(let R=0;R<d;R++){let I=p[R],F=g[R],N=S[R],O=w*T*4*R;for(let z=0;z<I.count;z++){let V=z*M;f===!0&&(s.fromBufferAttribute(I,z),v[O+V+0]=s.x,v[O+V+1]=s.y,v[O+V+2]=s.z,v[O+V+3]=0),_===!0&&(s.fromBufferAttribute(F,z),v[O+V+4]=s.x,v[O+V+5]=s.y,v[O+V+6]=s.z,v[O+V+7]=0),y===!0&&(s.fromBufferAttribute(N,z),v[O+V+8]=s.x,v[O+V+9]=s.y,v[O+V+10]=s.z,v[O+V+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new st(w,T)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var eg={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[Wi]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function ng(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,d),f=new Cr(-1,1,1,-1,0,1),_=null,y=null,p=!1,g,S=null,A=[],w=!1,T=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let M=0;M<A.length;M++){let P=A[M];P.setSize&&P.setSize(v,m)}},this.setEffects=function(v){A=v,w=A.length>0&&A[0].isRenderPass===!0;let m=a.width,M=a.height;A.length>0&&o===null&&(o=new an(m,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new an(m,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Qn(m,M),r===!0&&(c.format=zn,c.type=Xi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let I=A[R];I.setSize&&I.setSize(m,M),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,m){if(p||v.toneMapping===Bn&&A.length===0)return!1;if(S=m,m!==null){let M=m.width,P=m.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return w===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Bn,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=g,p=!0;let m=performance.now(),M=(m-T)/1e3;T=m;let P=a,R=o;for(let I=0;I<A.length;I++){let F=A[I];F.enabled!==!1&&(F.render(v,R,P,M),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(_!==v.outputColorSpace||y!==v.toneMapping){_=v.outputColorSpace,y=v.toneMapping,d.defines={},ce.getTransfer(_)===pe&&(d.defines.SRGB_TRANSFER="");let I=eg[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,v.setRenderTarget(S),v.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var lu=new Be,cu=new Qn(1,1),hu=new ur(1),uu=new rr,du=new ka,fu=new zi,kh=[],Vh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function el(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Xh.set(n),i.uniformMatrix2fv(this.addr,!1,Xh),Ue(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Wh.set(n),i.uniformMatrix3fv(this.addr,!1,Wh),Ue(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Ue(e,n)}}function hg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function nl(i){return i.version===0&&(i.compareFunction=yc,i.needsUpdate=!0),i}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nl(cu):r=lu,e.setTexture2D(t||r,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||du,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nl(hu):r=fu,e.setTextureCube(t||r,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uu,s)}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}function bg(i,t){i.uniform1fv(this.addr,t)}function wg(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Tg(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function Eg(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rg(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cg(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pg(i,t){i.uniform1iv(this.addr,t)}function Ig(i,t){i.uniform2iv(this.addr,t)}function Lg(i,t){i.uniform3iv(this.addr,t)}function Ng(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Ug(i,t){i.uniform2uiv(this.addr,t)}function Fg(i,t){i.uniform3uiv(this.addr,t)}function Og(i,t){i.uniform4uiv(this.addr,t)}function Bg(i,t,e){let n=this.cache,s=t.length,r=el(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nl(cu):a=lu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function zg(i,t,e){let n=this.cache,s=t.length,r=el(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||du,r[a])}function Gg(i,t,e){let n=this.cache,s=t.length,r=el(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nl(hu):a=fu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kg(i,t,e){let n=this.cache,s=t.length,r=el(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uu,r[a])}function Vg(i){switch(i){case 5126:return bg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Eg;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Ng;case 5125:return Dg;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return kg}}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},Lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function qh(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),a=Rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qh(e,c===void 0?new Ic(o,i,t):new Lc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Nc(o),qh(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Hg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wg=37297,Xg=0;function qg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zh=new Qt;function Yg(i){ce._getMatrix(Zh,ce.workingColorSpace,i);let t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qg(i.getShaderSource(t),o)}else return r}function Zg(i,t){let e=Yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jg={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[Wi]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function $g(i,t){let e=Jg[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new D;function Kg(){ce.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function kr(i){return i!==""}function $h(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(e1,n1)}function n1(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dc(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r1={[ki]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function a1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Mi]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[ic]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function h1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),d=h1(e),u=jg(e),f=Qg(r),_=s.createProgram(),y,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(kr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(y=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Bn?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=Dc(a),a=$h(a,e),a=Kh(a,e),o=Dc(o),o=$h(o,e),o=Kh(o,e),a=jh(a),o=jh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+y+a,A=g+p+o,w=Yh(s,s.VERTEX_SHADER,S),T=Yh(s,s.FRAGMENT_SHADER,A);s.attachShader(_,w),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(T)||"",O=I.trim(),z=F.trim(),V=N.trim(),B=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,T);else{let k=Jh(s,w,"vertex"),$=Jh(s,T,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+k+`
`+$)}else O!==""?qt("WebGLProgram: Program Info Log:",O):(z===""||V==="")&&(X=!1);X&&(R.diagnostics={runnable:B,programLog:O,vertexShader:{log:z,prefix:y},fragmentShader:{log:V,prefix:p}})}s.deleteShader(w),s.deleteShader(T),m=new Fs(s,_),M=t1(s,_)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,Wg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var d1=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fc(t),e.set(t,n)),n}},Fc=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function f1(i){return i===Si||i===Br||i===zr}function p1(i,t,e,n,s,r){let a=new ys,o=new Uc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,M,P,R,I,F){let N=R.fog,O=I.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||z,V),X=u[m.type],k=n.precision;m.precision!==null&&(k=n.getMaxPrecision(m.precision),k!==m.precision&&qt("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=$!==void 0?$.length:0,_t=0;O.morphAttributes.position!==void 0&&(_t=1),O.morphAttributes.normal!==void 0&&(_t=2),O.morphAttributes.color!==void 0&&(_t=3);let Gt,Z,ut,St;if(X){let At=kn[X];Gt=At.vertexShader,Z=At.fragmentShader}else{Gt=m.vertexShader,Z=m.fragmentShader;let At=o.getVertexShaderStage(m),se=o.getFragmentShaderStage(m);o.update(m,At,se),ut=At.id,St=se.id}let ht=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),bt=I.isInstancedMesh===!0,$t=I.isBatchedMesh===!0,kt=!!m.map,Kt=!!m.matcap,ee=!!B,tt=ee&&B.isPMREMTexture===!0,pt=!!m.aoMap,dt=!!m.lightMap,nt=!!m.bumpMap&&m.wireframe===!1,rt=!!m.normalMap,Ot=!!m.displacementMap,It=!!m.emissiveMap,Zt=!!m.metalnessMap,jt=!!m.roughnessMap,ie=m.anisotropy>0,C=m.clearcoat>0,Nt=m.diffuseRoughness>0,xt=m.dispersion>0,Pt=m.retroreflectivity>0,et=m.iridescence>0,Ht=m.sheen>0,vt=m.transmission>0,Rt=ie&&!!m.anisotropyMap,E=C&&!!m.clearcoatMap,x=C&&!!m.clearcoatNormalMap,G=C&&!!m.clearcoatRoughnessMap,it=Nt&&!!m.diffuseRoughnessMap,Q=et&&!!m.iridescenceMap,ft=et&&!!m.iridescenceThicknessMap,j=Ht&&!!m.sheenColorMap,q=Ht&&!!m.sheenRoughnessMap,J=!!m.specularMap,mt=!!m.specularColorMap,Lt=!!m.specularIntensityMap,L=vt&&!!m.transmissionMap,K=vt&&!!m.thicknessMap,lt=!!m.gradientMap,gt=!!m.alphaMap,wt=m.alphaTest>0,Tt=!!m.alphaHash,Xt=!!m.extensions,ct=Bn;m.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ne=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,zt={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:Gt,fragmentShader:Z,defines:m.defines,customVertexShaderID:ut,customFragmentShaderID:St,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:$t,batchingColor:$t&&I._colorsTexture!==null,instancing:bt,instancingColor:bt&&I.instanceColor!==null,instancingMorph:bt&&I.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:kt,matcap:Kt,envMap:ee,envMapMode:ee&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?ne.length-1:null,envMapSize:tt?ne[0].width:null,aoMap:pt,lightMap:dt,bumpMap:nt,normalMap:rt,displacementMap:Ot,emissiveMap:It,normalMapObjectSpace:rt&&m.normalMapType===mh,normalMapTangentSpace:rt&&m.normalMapType===Zo,packedNormalMap:rt&&m.normalMapType===Zo&&f1(m.normalMap.format),metalnessMap:Zt,roughnessMap:jt,anisotropy:ie,anisotropyMap:Rt,clearcoat:C,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:Nt,diffuseRoughnessMap:it,dispersion:xt,retroreflection:Pt,iridescence:et,iridescenceMap:Q,iridescenceThicknessMap:ft,sheen:Ht,sheenColorMap:j,sheenRoughnessMap:q,specularMap:J,specularColorMap:mt,specularIntensityMap:Lt,transmission:vt,transmissionMap:L,thicknessMap:K,gradientMap:lt,opaque:m.transparent===!1&&m.blending===Ds&&m.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:Tt,combine:m.combine,mapUv:kt&&f(m.map.channel),aoMapUv:pt&&f(m.aoMap.channel),lightMapUv:dt&&f(m.lightMap.channel),bumpMapUv:nt&&f(m.bumpMap.channel),normalMapUv:rt&&f(m.normalMap.channel),displacementMapUv:Ot&&f(m.displacementMap.channel),emissiveMapUv:It&&f(m.emissiveMap.channel),metalnessMapUv:Zt&&f(m.metalnessMap.channel),roughnessMapUv:jt&&f(m.roughnessMap.channel),anisotropyMapUv:Rt&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:j&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(m.sheenRoughnessMap.channel),specularMapUv:J&&f(m.specularMap.channel),specularColorMapUv:mt&&f(m.specularColorMap.channel),specularIntensityMapUv:Lt&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:K&&f(m.thicknessMap.channel),alphaMapUv:gt&&f(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(rt||ie),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(kt||gt),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&rt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:kt&&m.map.isVideoTexture===!0&&ce.getTransfer(m.map.colorSpace)===pe,decodeVideoTextureEmissive:It&&m.emissiveMap.isVideoTexture===!0&&ce.getTransfer(m.emissiveMap.colorSpace)===pe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===Ge,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Xt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&m.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function y(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)M.push(P),M.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(p(M,m),g(M,m)),M.push(m.customProgramCacheKey),M.join()}function p(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function g(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let M=u[m.type],P;if(M){let R=kn[M];P=Dh.clone(R.uniforms)}else P=m.uniforms;return P}function A(m,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new u1(i,M,m,s),c.push(P),h.set(M,P)),P}function w(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function v(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:v}}function m1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,p,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=_,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=p,S.group=g),t++,S}function l(u,f,_,y,p,g,S){S.reversedDepth===!0&&(p=-p);let A=o(u,f,_,y,p,g);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(u,f,_,y,p,g){let S=o(u,f,_,y,p,g);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||g1),n.length>1&&n.sort(f||tu),s.length>1&&s.sort(f||tu)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function _1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new eu,i.set(n,[a])):s>=r.length?(a=new eu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new te};break;case"SpotLight":e={position:new D,direction:new D,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function v1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S1(i){let t=new x1,e=v1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new de,a=new de;function o(c){let h=0,d=0,u=0,f=0,_=0,y=0,p=0,g=0,S=0,A=0,w=0,T=0,v=0,m=0,M=0,P=0;c.sort(M1);for(let I=0,F=c.length;I<F;I++){let N=c[I],O=N.color,z=N.intensity,V=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Si?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*z,d+=O.g*z,u+=O.b*z;else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,$=e.get(N);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[_]=$,n.sunShadowMap[_]=B;let at=k.getViewportCount();for(let _t=0;_t<at;_t++)n.sunShadowMatrix[y+_t]=k.getMatrix(_t),n.sunShadowCascade[y+_t]=k._cascadeData[_t];y+=at,_++}n.sun[f]=X,f++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,$=e.get(N);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=N.shadow.matrix,T++}n.directional[p]=X,p++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(O).multiplyScalar(z),X.distance=V,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[S]=X;let k=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,k.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[S]=k.matrix,N.castShadow){let $=e.get(N);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.spotShadow[S]=$,n.spotShadowMap[S]=B,m++}S++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(O).multiplyScalar(z),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=X,A++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let k=N.shadow,$=e.get(N);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,$.shadowCameraNear=k.camera.near,$.shadowCameraFar=k.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=N.shadow.matrix,v++}n.point[g]=X,g++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(z),X.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[w]=X,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=A,n.point.length=g,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=M,n.version=y1++)}function l(c,h){let d=0,u=0,f=0,_=0,y=0,p=0,g=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let w=c[S];if(w.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(w.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function nu(i){let t=new S1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nu(i),t.set(s,[o])):r>=a.length?(o=new nu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`,A1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],E1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],iu=new de,Gr=new D,Cc=new D;function R1(i,t,e){let n=new ui,s=new st,r=new st,a=new _e,o=new $a,l=new Ka,c={},h=e.maxTextureSize,d={[yi]:Ge,[Ge]:yi,[mn]:mn},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:w1,fragmentShader:T1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Le;_.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new we(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let g=this.type;this.render=function(v,m,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===q0&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ki);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Vi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==this.type;N&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=v.length;O<z;O++){let V=v[O],B=V.shadow;if(B===void 0){qt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ns){if(V.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new an(s.x,s.y,{format:Si,type:tn,minFilter:Ae,magFilter:Ae,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Qn(s.x,s.y,Qe),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=In,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se}else V.isPointLight?(B.map=new Vr(s.x),B.map.depthTexture=new ur(s.x,wn)):(B.map=new an(s.x,s.y),B.map.depthTexture=new Qn(s.x,s.y,wn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=In,this.type===ki?(B.map.depthTexture.compareFunction=k?vc:xc,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let _t=0;_t<$;_t++){let Gt=B.getCamera(_t);if(V.isPointLight){let Z=B.camera,ut=B.matrix,St=V.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),Gr.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Gr),Cc.copy(Z.position),Cc.add(A1[_t]),Z.up.copy(E1[_t]),Z.lookAt(Cc),Z.updateMatrixWorld(),ut.makeTranslation(-Gr.x,-Gr.y,-Gr.z),iu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(iu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=B.getFrustum(_t),w(m,M,Gt,V,at,this.type)}B.isPointLightShadow!==!0&&this.type===Ns&&S(B,M),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,I)};function S(v,m){let M=t.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new an(s.x,s.y,{format:Si,type:tn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,M,f,y,null)}function A(v,m,M,P){let R=null,I=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=R.uuid,N=m.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let z=O[N];z===void 0&&(z=R.clone(),O[N]=z,m.addEventListener("dispose",T)),R=z}if(R.visible=m.visible,R.wireframe=m.wireframe,P===Ns?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=M}return R}function w(v,m,M,P,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Ns)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let O=t.update(v),z=v.material;if(Array.isArray(z)){let V=O.groups;for(let B=0,X=V.length;B<X;B++){let k=V[B],$=z[k.materialIndex];if($&&$.visible){let at=A(v,$,P,I);v.onBeforeShadow(i,v,m,M,O,at,k),i.renderBufferDirect(M,null,O,at,v,k),v.onAfterShadow(i,v,m,M,O,at,k)}}}else if(z.visible){let V=A(v,z,P,I);v.onBeforeShadow(i,v,m,M,O,V,null),i.renderBufferDirect(M,null,O,V,v,null),v.onAfterShadow(i,v,m,M,O,V,null)}}let N=v.children;for(let O=0,z=N.length;O<z;O++)w(N[O],m,M,P,R,I)}function T(v){v.target.removeEventListener("dispose",T);for(let M in c){let P=c[M],R=v.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function C1(i,t){function e(){let L=!1,K=new _e,lt=null,gt=new _e(0,0,0,0);return{setMask:function(wt){lt!==wt&&!L&&(i.colorMask(wt,wt,wt,wt),lt=wt)},setLocked:function(wt){L=wt},setClear:function(wt,Tt,Xt,ct,ne){ne===!0&&(wt*=ct,Tt*=ct,Xt*=ct),K.set(wt,Tt,Xt,ct),gt.equals(K)===!1&&(i.clearColor(wt,Tt,Xt,ct),gt.copy(K))},reset:function(){L=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,lt=null,gt=null,wt=null;return{setReversed:function(Tt){if(K!==Tt){let Xt=t.get("EXT_clip_control");Tt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),K=Tt;let ct=wt;wt=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(Tt){Tt?ot(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(Tt){lt!==Tt&&!L&&(i.depthMask(Tt),lt=Tt)},setFunc:function(Tt){if(K&&(Tt=Th[Tt]),gt!==Tt){switch(Tt){case Ra:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Tt}},setLocked:function(Tt){L=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,K&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){L=!1,lt=null,gt=null,wt=null,K=!1}}}function s(){let L=!1,K=null,lt=null,gt=null,wt=null,Tt=null,Xt=null,ct=null,ne=null;return{setTest:function(zt){L||(zt?ot(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(zt){K!==zt&&!L&&(i.stencilMask(zt),K=zt)},setFunc:function(zt,At,se){(lt!==zt||gt!==At||wt!==se)&&(i.stencilFunc(zt,At,se),lt=zt,gt=At,wt=se)},setOp:function(zt,At,se){(Tt!==zt||Xt!==At||ct!==se)&&(i.stencilOp(zt,At,se),Tt=zt,Xt=At,ct=se)},setLocked:function(zt){L=zt},setClear:function(zt){ne!==zt&&(i.clearStencil(zt),ne=zt)},reset:function(){L=!1,K=null,lt=null,gt=null,wt=null,Tt=null,Xt=null,ct=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,p=!1,g=null,S=null,A=null,w=null,T=null,v=null,m=null,M=new te(0,0,0),P=0,R=!1,I=null,F=null,N=null,O=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=X>=2);let $=null,at={},_t=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Z=new _e().fromArray(_t),ut=new _e().fromArray(Gt);function St(L,K,lt,gt){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(L,Tt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<lt;Xt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(K+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let ht={};ht[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(gs),rt(!1),Ot(jl),ot(i.CULL_FACE),dt(Vi);function ot(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function bt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function $t(L,K){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[L]===K?!1:(i.bindFramebuffer(L,K),u[L]=K,!0)}function kt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function Kt(L,K){let lt=_,gt=!1;if(L){lt=f.get(K),lt===void 0&&(lt=[],f.set(K,lt));let wt=L.textures;if(lt.length!==wt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Xt=wt.length;Tt<Xt;Tt++)lt[Tt]=i.COLOR_ATTACHMENT0+Tt;lt.length=wt.length,gt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(lt)}function ee(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let tt={[Hi]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};tt[$0]=i.MIN,tt[K0]=i.MAX;let pt={[j0]:i.ZERO,[Q0]:i.ONE,[th]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(L,K,lt,gt,wt,Tt,Xt,ct,ne,zt){if(L===Vi){p===!0&&(bt(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),L!==Y0){if(L!==g||zt!==R){if((S!==Hi||T!==Hi)&&(i.blendEquation(i.FUNC_ADD),S=Hi,T=Hi),zt)switch(L){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}A=null,w=null,v=null,m=null,M.set(0,0,0),P=0,g=L,R=zt}return}wt=wt||K,Tt=Tt||lt,Xt=Xt||gt,(K!==S||wt!==T)&&(i.blendEquationSeparate(tt[K],tt[wt]),S=K,T=wt),(lt!==A||gt!==w||Tt!==v||Xt!==m)&&(i.blendFuncSeparate(pt[lt],pt[gt],pt[Tt],pt[Xt]),A=lt,w=gt,v=Tt,m=Xt),(ct.equals(M)===!1||ne!==P)&&(i.blendColor(ct.r,ct.g,ct.b,ne),M.copy(ct),P=ne),g=L,R=!1}function nt(L,K){L.side===mn?bt(i.CULL_FACE):ot(i.CULL_FACE);let lt=L.side===Ge;K&&(lt=!lt),rt(lt),L.blending===Ds&&L.transparent===!1?dt(Vi):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;o.setTest(gt),gt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Zt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Ot(L){L!==W0?(ot(i.CULL_FACE),L!==F&&(L===jl?i.cullFace(i.BACK):L===X0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),F=L}function It(L){L!==N&&(B&&i.lineWidth(L),N=L)}function Zt(L,K,lt){L?(ot(i.POLYGON_OFFSET_FILL),(O!==K||z!==lt)&&(O=K,z=lt,a.getReversed()&&(K=-K,lt=-lt),i.polygonOffset(K,lt))):bt(i.POLYGON_OFFSET_FILL)}function jt(L){L?ot(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function ie(L){L===void 0&&(L=i.TEXTURE0+V-1),$!==L&&(i.activeTexture(L),$=L)}function C(L,K,lt){lt===void 0&&($===null?lt=i.TEXTURE0+V-1:lt=$);let gt=at[lt];gt===void 0&&(gt={type:void 0,texture:void 0},at[lt]=gt),(gt.type!==L||gt.texture!==K)&&($!==lt&&(i.activeTexture(lt),$=lt),i.bindTexture(L,K||ht[L]),gt.type=L,gt.texture=K)}function Nt(){let L=at[$];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function et(){try{i.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function G(){try{i.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Q(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function ft(L,K){d[L]!==K&&(i.pixelStorei(L,K),d[L]=K)}function j(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function q(L){ut.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ut.copy(L))}function J(L,K){let lt=c.get(K);lt===void 0&&(lt=new WeakMap,c.set(K,lt));let gt=lt.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(K,L.name),i.uniformBlockBinding(K,gt,gt),lt.set(L,gt))}function mt(L,K,lt){let wt=c.get(K).get(L);l[wt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,lt),l[wt]=lt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,at={},u={},l={},f=new WeakMap,_=[],y=null,p=!1,g=null,S=null,A=null,w=null,T=null,v=null,m=null,M=new te(0,0,0),P=0,R=!1,I=null,F=null,N=null,O=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:bt,bindFramebuffer:$t,getBoundFramebuffer:kt,drawBuffers:Kt,useProgram:ee,setBlending:dt,setMaterial:nt,setFlipSided:rt,setCullFace:Ot,setLineWidth:It,setPolygonOffset:Zt,setScissorTest:jt,activeTexture:ie,bindTexture:C,unbindTexture:Nt,compressedTexImage2D:xt,compressedTexImage3D:Pt,texImage2D:G,texImage3D:it,pixelStorei:ft,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:mt,texStorage2D:E,texStorage3D:x,texSubImage2D:et,texSubImage3D:Ht,compressedTexSubImage2D:vt,compressedTexSubImage3D:Rt,scissor:j,viewport:q,reset:Lt}}function P1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(E=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):ir("canvas")}function S(E,x,G){let it=1,Q=Rt(E);if((Q.width>G||Q.height>G)&&(it=G/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ft=Math.floor(it*Q.width),j=Math.floor(it*Q.height);u===void 0&&(u=g(ft,j));let q=x?g(ft,j):u;return q.width=ft,q.height=j,q.getContext("2d").drawImage(E,0,0,ft,j),qt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ft+"x"+j+")."),q}else return"data"in E&&qt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function A(E){return E.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,x,G,it,Q,ft=!1){if(E!==null){if(i[E]!==void 0)return i[E];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j;it&&(j=t.get("EXT_texture_norm16"),j||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8),G===i.UNSIGNED_SHORT&&j&&(q=j.R16_EXT),G===i.SHORT&&j&&(q=j.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),x===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8),G===i.UNSIGNED_SHORT&&j&&(q=j.RG16_EXT),G===i.SHORT&&j&&(q=j.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&j&&(q=j.RGB16_EXT),G===i.SHORT&&j&&(q=j.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let J=ft?nr:ce.getTransfer(Q);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=J===pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&j&&(q=j.RGBA16_EXT),G===i.SHORT&&j&&(q=j.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function m(E,x){let G;return E?x===null||x===wn||x===Xi?G=i.DEPTH24_STENCIL8:x===Qe?G=i.DEPTH32F_STENCIL8:x===Us&&(G=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===wn||x===Xi?G=i.DEPTH_COMPONENT24:x===Qe?G=i.DEPTH_COMPONENT32F:x===Us&&(G=i.DEPTH_COMPONENT16),G}function M(E,x){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Se&&E.minFilter!==Ae?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function P(E){let x=new WeakRef(E);n.get(E).__ref=x,_.add(x),y.register(E,x,x)}function R(E){let x=n.get(E).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function I(E){N(E.target)}function F(E){O(E.target)}function N(E){E.removeEventListener("dispose",I),R(E),V(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),X(E)}function z(){for(let E of _){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):N(x))}_.clear(),d.clear()}function V(E){let x=n.get(E);if(x.__webglInit===void 0)return;let G=E.source,it=f.get(G);if(it){let Q=it[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(E),Object.keys(it).length===0&&f.delete(G)}n.remove(E)}function B(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let G=E.source,it=f.get(G);delete it[x.__cacheKey],a.memory.textures--}function X(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&N(G),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ft=0;ft<x.__webglFramebuffer[Q].length;ft++)i.deleteFramebuffer(x.__webglFramebuffer[Q][ft]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=E.textures;for(let Q=0,ft=it.length;Q<ft;Q++){let j=n.get(it[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(E)}let k=0;function $(){k=0}function at(){return k}function _t(E){k=E}function Gt(){let E=k;return E>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function Z(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function ut(E,x){let G=n.get(E);if(E.isVideoTexture&&Ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let it=E.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,E,x);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function St(E,x){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){dt(G,E,x);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function ht(E,x){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){dt(G,E,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function ot(E,x){let G=n.get(E);if(E.version>0&&G.__version!==E.version){nt(G,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let bt={[Ua]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},$t={[Se]:i.NEAREST,[co]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[Ae]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},kt={[_h]:i.NEVER,[yc]:i.ALWAYS,[xh]:i.LESS,[xc]:i.LEQUAL,[vh]:i.EQUAL,[vc]:i.GEQUAL,[yh]:i.GREATER,[Mh]:i.NOTEQUAL};function Kt(E,x){let G=x.magFilter,it=x.minFilter;if(x.type===Qe&&x.format!==In&&x.format!==zn&&t.has("OES_texture_float_linear")===!1&&((G!==Se||it!==Se&&it!==co)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Se,it=it!==Se&&it!==Ae&&x.mipmaps.length>0?co:Se),i.texParameteri(E,i.TEXTURE_WRAP_S,bt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,bt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,bt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,$t[G]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,$t[it]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Se||x.minFilter!==uc&&x.minFilter!==cn||x.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(E,x){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",I),P(x));let it=x.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let ft=Z(x);if(ft!==E.__cacheKey){Q[ft]===void 0&&(Q[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ft].usedTimes++;let j=Q[E.__cacheKey];j!==void 0&&(Q[E.__cacheKey].usedTimes--,j.usedTimes===0&&B(x)),E.__cacheKey=ft,E.__webglTexture=Q[ft].texture}return G}function tt(E,x,G){return Math.floor(Math.floor(E/G)/x)}function pt(E,x,G,it){let ft=E.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,it,x.data);else{ft.sort((Lt,L)=>Lt.start-L.start);let j=0;for(let Lt=1;Lt<ft.length;Lt++){let L=ft[j],K=ft[Lt],lt=L.start+L.count,gt=tt(K.start,x.width,4),wt=tt(L.start,x.width,4);K.start<=lt+1&&gt===wt&&tt(K.start+K.count-1,x.width,4)===gt?L.count=Math.max(L.count,K.start+K.count-L.start):(++j,ft[j]=K)}ft.length=j+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Lt=0,L=ft.length;Lt<L;Lt++){let K=ft[Lt],lt=Math.floor(K.start/4),gt=Math.ceil(K.count/4),wt=lt%x.width,Tt=Math.floor(lt/x.width),Xt=gt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Tt,Xt,ct,G,it,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function dt(E,x,G){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let Q=ee(E,x),ft=x.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+G);let j=n.get(ft);if(ft.version!==j.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ct=ce.getPrimaries(ce.workingColorSpace),ne=x.colorSpace===ei?null:ce.getPrimaries(x.colorSpace),zt=x.colorSpace===ei||ct===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=vt(x,J);let mt=r.convert(x.format,x.colorSpace),Lt=r.convert(x.type),L=v(x.internalFormat,mt,Lt,x.normalized,x.colorSpace,x.isVideoTexture);Kt(it,x);let K,lt=x.mipmaps,gt=x.isVideoTexture!==!0,wt=j.__version===void 0||Q===!0,Tt=ft.dataReady,Xt=M(x,J);if(x.isDepthTexture)L=m(x.format===zn,x.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,mt,Lt,null));else if(x.isDataTexture)if(lt.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Xt,L,lt[0].width,lt[0].height);for(let ct=0,ne=lt.length;ct<ne;ct++)K=lt[ct],gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,ct,L,K.width,K.height,0,mt,Lt,K.data);x.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,Xt,L,J.width,J.height),Tt&&pt(x,J,mt,Lt)):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,mt,Lt,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,L,lt[0].width,lt[0].height,J.depth);for(let ct=0,ne=lt.length;ct<ne;ct++)if(K=lt[ct],x.format!==en)if(mt!==null)if(gt){if(Tt)if(x.layerUpdates.size>0){let zt=Ec(K.width,K.height,x.format,x.type);for(let At of x.layerUpdates){let se=K.data.subarray(At*zt/K.data.BYTES_PER_ELEMENT,(At+1)*zt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,At,K.width,K.height,1,mt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,J.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,L,K.width,K.height,J.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,J.depth,mt,Lt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,L,K.width,K.height,J.depth,0,mt,Lt,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Xt,L,lt[0].width,lt[0].height);for(let ct=0,ne=lt.length;ct<ne;ct++)K=lt[ct],x.format!==en?mt!==null?gt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,L,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,ct,L,K.width,K.height,0,mt,Lt,K.data)}else if(x.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,L,J.width,J.height,J.depth),Tt)if(x.layerUpdates.size>0){let ct=Ec(J.width,J.height,x.format,x.type);for(let ne of x.layerUpdates){let zt=J.data.subarray(ne*ct/J.data.BYTES_PER_ELEMENT,(ne+1)*ct/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,J.width,J.height,1,mt,Lt,zt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,mt,Lt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,mt,Lt,J.data);else if(x.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,Xt,L,J.width,J.height,J.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,mt,Lt,J.data)):e.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,mt,Lt,J.data);else if(x.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,Xt,L,J.width,J.height);else{let ct=J.width,ne=J.height;for(let zt=0;zt<Xt;zt++)e.texImage2D(i.TEXTURE_2D,zt,L,ct,ne,0,mt,Lt,null),ct>>=1,ne>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ct){ct.appendChild(J),d.add(x),ct.onpaint=se=>{let Ee=se.changedElements;for(let gn of d)Ee.includes(gn.image)&&(gn.needsUpdate=!0)},ct.requestPaint();return}let ne;try{ne=ct.getElementImageDefaultSize(J)}catch(se){if(se.name!=="InvalidStateError")throw se;ct.requestPaint();return}let zt=Math.ceil(ne.width),At=Math.ceil(ne.height);if(zt===0||At===0)return;(wt||E.__width!==zt||E.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=zt,E.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:zt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(gt&&wt){let ct=Rt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,L,ct.width,ct.height)}for(let ct=0,ne=lt.length;ct<ne;ct++)K=lt[ct],gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,Lt,K):e.texImage2D(i.TEXTURE_2D,ct,L,mt,Lt,K);x.generateMipmaps=!1}else if(gt){if(wt){let ct=Rt(J);e.texStorage2D(i.TEXTURE_2D,Xt,L,ct.width,ct.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Lt,J)}else e.texImage2D(i.TEXTURE_2D,0,L,mt,Lt,J);A(x)&&x.mipmapsAutoUpdate===!0&&w(it),j.__version=ft.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function nt(E,x,G){if(x.image.length!==6)return;let it=ee(E,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let ft=n.get(Q);if(Q.version!==ft.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let j=ce.getPrimaries(ce.workingColorSpace),q=x.colorSpace===ei?null:ce.getPrimaries(x.colorSpace),J=x.colorSpace===ei||j===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let mt=x.isCompressedTexture||x.image[0].isCompressedTexture,Lt=x.image[0]&&x.image[0].isDataTexture,L=[];for(let At=0;At<6;At++)!mt&&!Lt?L[At]=S(x.image[At],!0,s.maxCubemapSize):L[At]=Lt?x.image[At].image:x.image[At],L[At]=vt(x,L[At]);let K=L[0],lt=r.convert(x.format,x.colorSpace),gt=r.convert(x.type),wt=v(x.internalFormat,lt,gt,x.normalized,x.colorSpace),Tt=x.isVideoTexture!==!0,Xt=ft.__version===void 0||it===!0,ct=Q.dataReady,ne=M(x,K);Kt(i.TEXTURE_CUBE_MAP,x);let zt;if(x.isDepthTexture){if(wt=m(x.format===zn,x.type),Xt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,K.width,K.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,K.width,K.height,0,lt,gt,null)}else if(mt){Tt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,wt,K.width,K.height);for(let At=0;At<6;At++){zt=L[At].mipmaps;for(let se=0;se<zt.length;se++){let Ee=zt[se];x.format!==en?lt!==null?Tt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Ee.width,Ee.height,lt,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,wt,Ee.width,Ee.height,0,Ee.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,0,0,Ee.width,Ee.height,lt,gt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se,wt,Ee.width,Ee.height,0,lt,gt,Ee.data)}}}else{if(zt=x.mipmaps,Tt&&Xt){zt.length>0&&ne++;let At=Rt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Lt){Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,L[At].width,L[At].height,lt,gt,L[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,L[At].width,L[At].height,0,lt,gt,L[At].data);for(let se=0;se<zt.length;se++){let gn=zt[se].image[At].image;Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,gn.width,gn.height,lt,gt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,wt,gn.width,gn.height,0,lt,gt,gn.data)}}else{Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,lt,gt,L[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,lt,gt,L[At]);for(let se=0;se<zt.length;se++){let Ee=zt[se];Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,0,0,lt,gt,Ee.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,se+1,wt,lt,gt,Ee.image[At])}}}A(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ft.__version=Q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function rt(E,x,G,it,Q,ft){let j=r.convert(G.format,G.colorSpace),q=r.convert(G.type),J=v(G.internalFormat,j,q,G.normalized,G.colorSpace),mt=n.get(x),Lt=n.get(G);if(Lt.__renderTarget=x,!mt.__hasExternalTextures){let L=Math.max(1,x.width>>ft),K=Math.max(1,x.height>>ft);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ft,J,L,K,x.depth,0,j,q,null):e.texImage2D(Q,ft,J,L,K,0,j,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),et(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,Lt.__webglTexture,0,Pt(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,Lt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(E,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let it=x.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ft=m(x.stencilBuffer,Q),j=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(x),ft,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(x),ft,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ft,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,E)}else{let it=x.textures;for(let Q=0;Q<it.length;Q++){let ft=it[Q],j=r.convert(ft.format,ft.colorSpace),q=r.convert(ft.type),J=v(ft.internalFormat,j,q,ft.normalized,ft.colorSpace);et(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(x),J,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(E,x,G){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let ft=it?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ft.width!==x.width||ft.height!==x.height)&&(ft.width=x.width,ft.height=x.height,x.depthTexture.needsUpdate=!0),it?ot(x.depthTexture,0):ut(x.depthTexture,0);let j=Q.__webglTexture,q=Pt(x),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,mt=x.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===In)et(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,J,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,J,j,0);else if(x.depthTexture.format===zn)et(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,J,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,J,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(E){let x=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=it}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)It(x.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?It(x.__webglFramebuffer[0],E,0):It(x.__webglFramebuffer,E,0);else if(G){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),Ot(x.__webglDepthbuffer[it],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ft)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ot(x.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(E,x,G){let it=n.get(E);x!==void 0&&rt(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Zt(E)}function ie(E){let x=E.texture,G=n.get(E),it=n.get(x);E.addEventListener("dispose",F),P(E);let Q=E.textures,ft=E.isWebGLCubeRenderTarget===!0,j=Q.length>1;if(j||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),ft){G.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){G.__webglFramebuffer[q]=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[q][J]=i.createFramebuffer()}else G.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)G.__webglFramebuffer[q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(j)for(let q=0,J=Q.length;q<J;q++){let mt=n.get(Q[q]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&et(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let J=Q[q];G.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[q]);let mt=r.convert(J.format,J.colorSpace),Lt=r.convert(J.type),L=v(J.internalFormat,mt,Lt,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),K=Pt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,G.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)rt(G.__webglFramebuffer[q][J],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else rt(G.__webglFramebuffer[q],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(j){for(let q=0,J=Q.length;q<J;q++){let mt=Q[q],Lt=n.get(mt),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),Kt(L,mt),rt(G.__webglFramebuffer,E,mt,i.COLOR_ATTACHMENT0+q,L,0),A(mt)&&w(L)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,it.__webglTexture),Kt(q,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)rt(G.__webglFramebuffer[J],E,x,i.COLOR_ATTACHMENT0,q,J);else rt(G.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,q,0);A(x)?w(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Zt(E)}function C(E){let x=E.textures;for(let G=0,it=x.length;G<it;G++){let Q=x[G];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ft=T(E),j=n.get(Q).__webglTexture;e.bindTexture(ft,j),w(ft),e.unbindTexture()}}}let Nt=[];function xt(E){if(E.samples>0){if(et(E)===!1){let x=E.textures,G=E.width,it=E.height,Q=i.COLOR_BUFFER_BIT,ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(E),q=x.length>1;if(q)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[mt]);let Lt=n.get(x[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,Q,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+mt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Nt.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,j.__webglColorRenderbuffer[mt]);let Lt=n.get(x[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Pt(E){return Math.min(s.maxSamples,E.samples)}function et(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ht(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function vt(E,x){let G=E.colorSpace,it=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Fi&&G!==ei&&(ce.getTransfer(G)===pe?(it!==en||Q!==je)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),x}function Rt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=$,this.getTextureUnits=at,this.setTextureUnits=_t,this.setTexture2D=ut,this.setTexture2DArray=St,this.setTexture3D=ht,this.setTextureCube=ot,this.rebindTextures=jt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=et,this.dispose=z}function I1(i,t){function e(n,s=ei){let r,a=ce.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return i.BYTE;if(n===fc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===_c)return i.RGB;if(n===en)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===go)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Dr||n===Ur||n===Fr||n===Or)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===wo||n===To||n===Ao||n===Br||n===Eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return r.COMPRESSED_RG11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Co||n===Po||n===Io||n===Lo||n===No||n===Do||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===Go||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Ho||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===zr||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:L1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",p=new Oc,g={},S=e.getContextAttributes(),A=null,w=null,T=[],v=[],m=new st,M=null,P=null,R=new Oe;R.viewport=new _e;let I=new Oe;I.viewport=new _e;let F=[R,I],N=new lo,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=T[Z];return ut===void 0&&(ut=new Ms,T[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=T[Z];return ut===void 0&&(ut=new Ms,T[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=T[Z];return ut===void 0&&(ut=new Ms,T[Z]=ut),ut.getHandSpace()};function V(Z){let ut=v.indexOf(Z.inputSource);if(ut===-1)return;let St=T[ut];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<T.length;Z++){let ut=v[Z];ut!==null&&(v[Z]=null,T[Z].disconnect(ut))}O=null,z=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,w=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,ht=null,ot=null;S.depth&&(ot=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=S.stencil?zn:In,ht=S.stencil?Xi:wn);let bt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new an(u.textureWidth,u.textureHeight,{format:en,type:je,depthTexture:new Qn(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new an(f.framebufferWidth,f.framebufferHeight,{format:en,type:je,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(Z){for(let ut=0;ut<Z.removed.length;ut++){let St=Z.removed[ut],ht=v.indexOf(St);ht>=0&&(v[ht]=null,T[ht].disconnect(St))}for(let ut=0;ut<Z.added.length;ut++){let St=Z.added[ut],ht=v.indexOf(St);if(ht===-1){for(let bt=0;bt<T.length;bt++)if(bt>=v.length){v.push(St),ht=bt;break}else if(v[bt]===null){v[bt]=St,ht=bt;break}if(ht===-1)break}let ot=T[ht];ot&&ot.connect(St)}}function k(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ut=Z.near,St=Z.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(St=p.depthFar)),N.near=I.near=R.near=ut,N.far=I.far=R.far=St,(O!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,z=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ht=Z.parent,ot=N.cameras;k(N,ht);for(let bt=0;bt<ot.length;bt++)k(ot[bt],ht);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,N,ht)};function $(Z,ut,St){St===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ba*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let at=null;function _t(Z,ut){if(h=ut.getViewerPose(c||a),_=ut,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ht=!1;St.length!==N.cameras.length&&(N.cameras.length=0,ht=!0);for(let kt=0;kt<St.length;kt++){let Kt=St[kt],ee=null;if(f!==null)ee=f.getViewport(Kt);else{let pt=d.getViewSubImage(u,Kt);ee=pt.viewport,kt===0&&(t.setRenderTargetTextures(w,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(w))}let tt=F[kt];tt===void 0&&(tt=new Oe,tt.layers.enable(kt),tt.viewport=new _e,F[kt]=tt),tt.matrix.fromArray(Kt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Kt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ee.x,ee.y,ee.width,ee.height),kt===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ht===!0&&N.cameras.push(tt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let kt=d.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(ot&&ot.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let kt=0;kt<St.length;kt++){let Kt=St[kt].camera;if(Kt){let ee=g[Kt];ee||(ee=new dr,g[Kt]=ee);let tt=d.getCameraImage(Kt);ee.sourceTexture=tt}}}}for(let St=0;St<T.length;St++){let ht=v[St],ot=T[St];ht!==null&&ot!==void 0&&ot.update(ht,ut,c||a)}at&&at(Z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),_=null}let Gt=new su;Gt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}},D1=new de,pu=new Qt;pu.set(-1,0,0,0,1,0,0,0,1);function U1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,wc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ge&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ge&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),A=S.envMap,w=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=A*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},r={};function a(S,A){let w=A.program;n.uniformBlockBinding(S,w,s[S.id])}function o(S,A){let w=s[S.id];w===void 0&&(_(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p));let T=A.program;n.updateUBOMapping(S,T);let v=t.render.frame;r[S.id]!==v&&(c(S),r[S.id]=v)}function l(S){let A=i.createBuffer(),w=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],w=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,m=w.length;v<m;v++){let M=w[v];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)h(M[P],v,P,T);else h(M,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,w,T){if(u(S,A,w,T)===!0){let v=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let P=0;P<m.length;P++){let R=m[P],I=y(R,!0);d(R,S.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,S.__data)}}function d(S,A,w){typeof S=="number"||typeof S=="boolean"?A[w]=S:S.isMatrix3?(A[w]=S.elements[0],A[w+1]=S.elements[1],A[w+2]=S.elements[2],A[w+3]=0,A[w+4]=S.elements[3],A[w+5]=S.elements[4],A[w+6]=S.elements[5],A[w+7]=0,A[w+8]=S.elements[6],A[w+9]=S.elements[7],A[w+10]=S.elements[8],A[w+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-w),w):S.toArray(A,w)}function u(S,A,w,T){let v=S.value,m=A+"_"+w;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let M=T[m],P=!1;for(let R=0;R<v.length;R++)f(v[R],M,R)===!0&&(P=!0);return P}return f(v,T,m)}function f(S,A,w){if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:ArrayBuffer.isView(S)?A[w]=S.slice():A[w]=S.clone(),!0;{let T=A[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function _(S){let A=S.uniforms,w=0,T=16;for(let m=0,M=A.length;m<M;m++){let P=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,I=P.length;R<I;R++){let F=P[R],N=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[m])||Array.isArray(F.value),z=w;for(let B=0,X=N.length;B<X;B++){let k=N[B],$=y(k,O),at=w%T,_t=at%$.boundary,Gt=at+_t;w+=_t,Gt!==0&&T-Gt<$.storage&&(w+=T-Gt),B===0&&(z=w),w+=$.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((w-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let v=w%T;return v>0&&(w+=T-v),S.__size=w,S.__cache={},this}function y(S,A){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(S){let A=S.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function B1(){return Gn===null&&(Gn=new Bi(O1,16,16,Si,tn),Gn.name="DFG_LUT",Gn.minFilter=Ae,Gn.magFilter=Ae,Gn.wrapS=Pn,Gn.wrapT=Pn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Bs=class{constructor(t={}){let{canvas:e=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=je}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,p=new Set([_o,go,mo]),g=new Set([je,wn,Us,Xi,uo,fo]),S=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,F=null,N=null,O=null,z=null;this._outputColorSpace=Ie;let V=0,B=0,X=null,k=-1,$=null,at=new _e,_t=new _e,Gt=null,Z=new te(0),ut=0,St=e.width,ht=e.height,ot=1,bt=null,$t=null,kt=new _e(0,0,St,ht),Kt=new _e(0,0,St,ht),ee=!1,tt=new ui,pt=new Va,dt=!1,nt=!1,rt=new de,Ot=new D,It=new _e,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function ie(){return X===null?ot:1}let C=n;function Nt(b,U){return e.getContext(b,U)}let xt,Pt,et,Ht,vt,Rt,E,x,G,it,Q,ft,j,q,J,mt,Lt,L,K,lt,gt,wt,Tt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",At,!1),C===null){let U="webgl2";if(C=Nt(U,b),C===null)throw Nt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(b){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Wt("WebGLRenderer: "+b.message),b}function Xt(){xt=new Jm(C),xt.init(),gt=new I1(C,xt),Pt=new Bm(C,xt,t,gt),et=new C1(C,xt),Pt.reversedDepthBuffer&&u&&et.buffers.depth.setReversed(!0),N=C.createFramebuffer(),O=C.createFramebuffer(),z=C.createFramebuffer(),Ht=new jm(C),vt=new m1,Rt=new P1(C,xt,et,vt,Pt,gt,Ht),E=new Zm(R),x=new $d(C),wt=new Fm(C,x),G=new $m(C,x,Ht,wt),it=new tg(C,G,x,wt,Ht),L=new Qm(C,Pt,Rt),J=new zm(vt),Q=new p1(R,E,xt,Pt,wt,J),ft=new U1(R,vt),j=new _1,q=new b1(xt),Lt=new Um(R,E,et,it,_,l),mt=new R1(R,it,Pt),Tt=new F1(C,Ht,Pt,et),K=new Om(C,xt,Ht),lt=new Km(C,xt,Ht),Ht.programs=Q.programs,R.capabilities=Pt,R.extensions=xt,R.properties=vt,R.renderLists=j,R.shadowMap=mt,R.state=et,R.info=Ht}y!==je&&(P=new ng(y,e.width,e.height,o,s,r));let ct=new Bc(R,C);this.xr=ct,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(b){b===void 0||b===ot||(ot=b,this.setSize(St,ht,!1))},this.getSize=function(b){return b.set(St,ht)},this.setSize=function(b,U,Y=!0){if(ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,ht=U,e.width=Math.floor(b*ot),e.height=Math.floor(U*ot),Y===!0&&(e.style.width=b+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(St*ot,ht*ot).floor()},this.setDrawingBufferSize=function(b,U,Y){St=b,ht=U,ot=Y,e.width=Math.floor(b*Y),e.height=Math.floor(U*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(y===je){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(at)},this.getViewport=function(b){return b.copy(kt)},this.setViewport=function(b,U,Y,H){b.isVector4?kt.set(b.x,b.y,b.z,b.w):kt.set(b,U,Y,H),et.viewport(at.copy(kt).multiplyScalar(ie()).round())},this.getScissor=function(b){return b.copy(Kt)},this.setScissor=function(b,U,Y,H){b.isVector4?Kt.set(b.x,b.y,b.z,b.w):Kt.set(b,U,Y,H),et.scissor(_t.copy(Kt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(b){et.setScissorTest(ee=b)},this.setOpaqueSort=function(b){bt=b},this.setTransparentSort=function(b){$t=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let H=0;if(b){let W=!1;if(X!==null){let yt=X.texture.format;W=p.has(yt)}if(W){let yt=X.texture.type,Dt=g.has(yt),Mt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),Vt=Mt.r,Jt=Mt.g,le=Mt.b;Dt?(S[0]=Vt,S[1]=Jt,S[2]=le,S[3]=Ct,C.clearBufferuiv(C.COLOR,0,S)):(A[0]=Vt,A[1]=Jt,A[2]=le,A[3]=Ct,C.clearBufferiv(C.COLOR,0,A))}else H|=C.COLOR_BUFFER_BIT}U&&(H|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),P!==null&&P.dispose(),Lt.dispose(),j.dispose(),q.dispose(),Rt.dispose(),vt.dispose(),E.dispose(),it.dispose(),G.dispose(),wt.dispose(),Tt.dispose(),Q.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Jc),ct.removeEventListener("sessionend",$c),Ei.stop()};function ne(b){b.preventDefault(),sr("WebGLRenderer: Context Lost."),I=!0}function zt(){sr("WebGLRenderer: Context Restored."),I=!1;let b=Ht.autoReset,U=mt.enabled,Y=mt.autoUpdate,H=mt.needsUpdate,W=mt.type;Xt(),Ht.autoReset=b,mt.enabled=U,mt.autoUpdate=Y,mt.needsUpdate=H,mt.type=W}function At(b){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let U=b.target;U.removeEventListener("dispose",se),Ee(U)}function Ee(b){gn(b),vt.remove(b)}function gn(b){let U=vt.get(b).programs;U!==void 0&&(U.forEach(function(Y){Q.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Y,H,W,yt){U===null&&(U=Zt);let Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,Mt=Lu(b,U,Y,H,W);et.setMaterial(H,Dt);let Ct=Y.index,Vt=1;if(H.wireframe===!0){if(Ct=G.getWireframeAttribute(Y),Ct===void 0)return;Vt=2}let Jt=Y.drawRange,le=Y.attributes.position,Bt=Jt.start*Vt,oe=(Jt.start+Jt.count)*Vt;yt!==null&&(Bt=Math.max(Bt,yt.start*Vt),oe=Math.min(oe,(yt.start+yt.count)*Vt)),Ct!==null?(Bt=Math.max(Bt,0),oe=Math.min(oe,Ct.count)):le!=null&&(Bt=Math.max(Bt,0),oe=Math.min(oe,le.count));let be=oe-Bt;if(be<0||be===1/0)return;wt.setup(W,H,Mt,Y,Ct);let xe,ge=K;if(Ct!==null&&(xe=x.get(Ct),ge=lt,ge.setIndex(xe)),W.isMesh)H.wireframe===!0?(et.setLineWidth(H.wireframeLinewidth*ie()),ge.setMode(C.LINES)):ge.setMode(C.TRIANGLES);else if(W.isLine){let ke=H.linewidth;ke===void 0&&(ke=1),et.setLineWidth(ke*ie()),W.isLineSegments?ge.setMode(C.LINES):W.isLineLoop?ge.setMode(C.LINE_LOOP):ge.setMode(C.LINE_STRIP)}else W.isPoints?ge.setMode(C.POINTS):W.isSprite&&ge.setMode(C.TRIANGLES);if(W.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ke=W._multiDrawStarts,Ut=W._multiDrawCounts,qe=W._multiDrawCount,fe=Ct?x.get(Ct).bytesPerElement:1,Ri=vt.get(H).currentProgram.getUniforms();for(let Ve=0;Ve<qe;Ve++)Ri.setValue(C,"_gl_DrawID",Ve),ge.render(ke[Ve]/fe,Ut[Ve])}else if(W.isInstancedMesh)ge.renderInstances(Bt,be,W.count);else if(Y.isInstancedBufferGeometry){let ke=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,ke);ge.renderInstances(Bt,be,Ut)}else ge.render(Bt,be)};function Zc(b,U,Y,H){F!==null&&b.isNodeMaterial&&F.setObject(H,b),dt===!0&&J.setState(b,Y,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,Vs(b,U,H),b.side=yi,b.needsUpdate=!0,Vs(b,U,H),b.side=mn):Vs(b,U,H)}this.compile=function(b,U,Y=null){Y===null&&(Y=b),F!==null&&F.renderStart(b,U,Y),v=q.get(Y),v.init(U),M.push(v),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),nt=this.localClippingEnabled,dt=J.init(this.clippingPlanes,nt),dt===!0&&J.setGlobalState(this.clippingPlanes,U),F!==null&&mt.render(v.state.shadowsArray,Y,U);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let yt=W.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let Mt=yt[Dt];Zc(Mt,Y,U,W),H.add(Mt)}else Zc(yt,Y,U,W),H.add(yt)}),v=M.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(b,U,Y=null){let H=this.compile(b,U,Y);return new Promise(W=>{function yt(){if(H.forEach(function(Dt){let Ct=vt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&H.delete(Dt)}),H.size===0){W(b);return}setTimeout(yt,10)}xt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let hl=null;function Pu(b){hl&&hl(b)}function Jc(){Ei.stop()}function $c(){Ei.start()}let Ei=new su;Ei.setAnimationLoop(Pu),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(b){hl=b,ct.setAnimationLoop(b),b===null?Ei.stop():Ei.start()},ct.addEventListener("sessionstart",Jc),ct.addEventListener("sessionend",$c),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(b,U);let Y=ct.enabled===!0&&ct.isPresenting===!0,H=P!==null&&(X===null||Y)&&P.begin(R,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(U),U=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,U,X),v=q.get(b,M.length),v.init(U),v.state.textureUnits=Rt.getTextureUnits(),M.push(v),rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):tt.setFromProjectionMatrix(rt,fn,U.reversedDepth),nt=this.localClippingEnabled,dt=J.init(this.clippingPlanes,nt),T=j.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&ul(Dt,U,-1/0,R.sortObjects)}ul(b,U,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(bt,$t),jt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,jt&&Lt.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),dt===!0&&J.beginShadows();let W=v.state.shadowsArray;if(mt.render(W,b,U),dt===!0&&J.endShadows(),(H&&P.hasRenderPass())===!1){let Dt=T.opaque,Mt=T.transmissive;if(v.setupLights(),U.isArrayCamera){let Ct=U.cameras;if(Mt.length>0)for(let Vt=0,Jt=Ct.length;Vt<Jt;Vt++){let le=Ct[Vt];jc(Dt,Mt,b,le)}jt&&Lt.render(b);for(let Vt=0,Jt=Ct.length;Vt<Jt;Vt++){let le=Ct[Vt];Kc(T,b,le,le.viewport)}}else Mt.length>0&&jc(Dt,Mt,b,U),jt&&Lt.render(b),Kc(T,b,U)}X!==null&&B===0&&(Rt.updateMultisampleRenderTarget(X),Rt.updateRenderTargetMipmap(X)),H&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,U),wt.resetDefaultState(),k=-1,$=null,M.pop(),M.length>0?(v=M[M.length-1],Rt.setTextureUnits(v.state.textureUnits),dt===!0&&J.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,F!==null&&F.renderEnd()};function ul(b,U,Y,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let Dt=U.isArrayCamera?pt:tt;if(!b.frustumCulled||b.intersectsFrustum(Dt)){H&&It.setFromMatrixPosition(b.matrixWorld).applyMatrix4(rt);let Mt=it.update(b),Ct=b.material;Ct.visible&&T.push(b,Mt,Ct,Y,It.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Dt=U.isArrayCamera?pt:tt;if(!b.frustumCulled||b.intersectsFrustum(Dt)){let Mt=it.update(b),Ct=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),It.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),It.copy(Mt.boundingSphere.center)),It.applyMatrix4(b.matrixWorld).applyMatrix4(rt)),Array.isArray(Ct)){let Vt=Mt.groups;for(let Jt=0,le=Vt.length;Jt<le;Jt++){let Bt=Vt[Jt],oe=Ct[Bt.materialIndex];oe&&oe.visible&&T.push(b,Mt,oe,Y,It.z,Bt,U)}}else Ct.visible&&T.push(b,Mt,Ct,Y,It.z,null,U)}}}let yt=b.children;for(let Dt=0,Mt=yt.length;Dt<Mt;Dt++)ul(yt[Dt],U,Y,H)}function Kc(b,U,Y,H){let{opaque:W,transmissive:yt,transparent:Dt}=b;v.setupLightsView(Y),dt===!0&&J.setGlobalState(R.clippingPlanes,Y),H&&et.viewport(at.copy(H)),W.length>0&&Yr(W,U,Y),yt.length>0&&Yr(yt,U,Y),Dt.length>0&&Yr(Dt,U,Y),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function jc(b,U,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[H.id]===void 0){let Bt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[H.id]=new an(1,1,{generateMipmaps:!0,type:Bt?tn:je,minFilter:cn,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let yt=v.state.transmissionRenderTarget[H.id],Dt=H.viewport||at;yt.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Vt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Z),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),jt&&Lt.render(Y);let Jt=R.toneMapping;R.toneMapping=Bn;let le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),v.setupLightsView(H),dt===!0&&J.setGlobalState(R.clippingPlanes,H),Yr(b,Y,H),Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let oe=0,be=U.length;oe<be;oe++){let xe=U[oe],{object:ge,geometry:ke,material:Ut,group:qe}=xe;if(Ut.side===mn&&ge.layers.test(H.layers)){let fe=Ut.side;Ut.side=Ge,Ut.needsUpdate=!0,Qc(ge,Y,H,ke,Ut,qe),Ut.side=fe,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(Rt.updateMultisampleRenderTarget(yt),Rt.updateRenderTargetMipmap(yt))}R.setRenderTarget(Mt,Ct,Vt),R.setClearColor(Z,ut),le!==void 0&&(H.viewport=le),R.toneMapping=Jt}function Yr(b,U,Y){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,yt=b.length;W<yt;W++){let Dt=b[W],{object:Mt,geometry:Ct,group:Vt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&H!==null&&(Jt=H),Mt.layers.test(Y.layers)&&Qc(Mt,U,Y,Ct,Jt,Vt)}}function Qc(b,U,Y,H,W,yt){F!==null&&W.isNodeMaterial&&F.setObject(b,W),b.onBeforeRender(R,U,Y,H,W,yt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(R,U,Y,H,b,yt),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=Ge,W.needsUpdate=!0,R.renderBufferDirect(Y,U,H,W,b,yt),W.side=yi,W.needsUpdate=!0,R.renderBufferDirect(Y,U,H,W,b,yt),W.side=mn):R.renderBufferDirect(Y,U,H,W,b,yt),b.onAfterRender(R,U,Y,H,W,yt)}function t0(b){let U=0;for(let Y of b)Y.texture!==null&&U++;return U}function Vs(b,U,Y){U.isScene!==!0&&(U=Zt);let H=vt.get(b),W=v.state.lights,yt=v.state.shadowsArray,Dt=W.state.version,Mt=Q.getParameters(b,W.state,yt,U,Y,v.state.lightProbeGridArray),Ct=Q.getProgramCacheKey(Mt),Vt=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=E.get(b.envMap||H.environment,Jt),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",se),Vt=new Map,H.programs=Vt,H.programVariants=new Map);let le=Vt.get(Ct);if(le!==void 0){if(H.currentProgram===le&&H.lightsStateVersion===Dt)return n0(b,Mt),le}else Mt.uniforms=Q.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Y,Mt),b.onBeforeCompile(Mt,R),le=Q.acquireProgram(Mt,Ct),Vt.set(Ct,le),H.uniforms=Mt.uniforms;let Bt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Bt.clippingPlanes=J.uniform),n0(b,Mt),H.needsLights=Du(b),H.lightsStateVersion=Dt,H.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.sunLights.value=W.state.sun,Bt.sunLightShadows.value=W.state.sunShadow,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.sunShadowMatrix.value=W.state.sunShadowMatrix,Bt.sunShadowCascade.value=W.state.sunShadowCascade,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=t0(v.state.lightProbeGridArray),H.currentProgram=le,H.uniformsList=null,le}function Iu(b,U,Y,H,W){let yt=vt.get(b),Dt=yt.currentProgram.id+","+H+","+W,Mt=yt.programVariants.get(Dt);return Mt===void 0?(Mt=Vs(b,U,Y),yt.programVariants.set(Dt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=H,yt.toneMapping=W),Mt}function e0(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Fs.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function n0(b,U){let Y=vt.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Lu(b,U,Y,H,W){U.isScene!==!0&&(U=Zt),Rt.resetTextureUnits();let yt=U.fog,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Mt=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ce.workingColorSpace,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Vt=E.get(H.envMap||Dt,Ct),Jt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,le=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Bt=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,be=!!Y.morphAttributes.color,xe=Bn;H.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(xe=R.toneMapping);let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ke=ge!==void 0?ge.length:0,Ut=vt.get(H),qe=v.state.lights;if(dt===!0&&(nt===!0||b!==$)){let ve=b===$&&H.id===k;J.setState(H,b,ve)}let fe=!1,Ri=!1;H.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==qe.state.version||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==Vt||H.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==J.numPlanes||Ut.numIntersection!==J.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==le||Ut.morphTargets!==Bt||Ut.morphNormals!==oe||Ut.morphColors!==be||Ut.morphTargetsCount!==ke||Ut.numLightProbeGrids!==t0(v.state.lightProbeGridArray)?fe=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==xe)&&(Ri=!0):(fe=!0,Ut.__version=H.version);let Ve=Ut.currentProgram;(fe===!0||Ri===!0)&&(Ve=Ri===!0?Iu(H,U,W,Mt,xe):Vs(H,U,W),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Ve,Ut));let Zr=!1,ri=!1,Ci=!1,ue=Ve.getUniforms(),Fe=Ut.uniforms;if(et.useProgram(Ve.program)&&(Zr=!0,ri=!0,Ci=!0),H.id!==k&&(k=H.id,ri=!0),Zr||$!==b){et.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ue.setValue(C,"projectionMatrix",b.projectionMatrix),ue.setValue(C,"viewMatrix",b.matrixWorldInverse);let Pe=ue.map.cameraPosition;Pe!==void 0&&Pe.setValue(C,Ot.setFromMatrixPosition(b.matrixWorld)),Pt.logarithmicDepthBuffer&&ue.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,ri=!0,Ci=!0)}if(Ut.needsLights&&(qe.state.sunShadowMap.length>0&&ue.setValue(C,"sunShadowMap",qe.state.sunShadowMap,Rt),qe.state.directionalShadowMap.length>0&&ue.setValue(C,"directionalShadowMap",qe.state.directionalShadowMap,Rt),qe.state.spotShadowMap.length>0&&ue.setValue(C,"spotShadowMap",qe.state.spotShadowMap,Rt),qe.state.pointShadowMap.length>0&&ue.setValue(C,"pointShadowMap",qe.state.pointShadowMap,Rt)),W.isSkinnedMesh){ue.setOptional(C,W,"bindMatrix"),ue.setOptional(C,W,"bindMatrixInverse");let ve=W.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ue.setValue(C,"boneTexture",ve.boneTexture,Rt))}W.isBatchedMesh&&(ue.setOptional(C,W,"batchingTexture"),ue.setValue(C,"batchingTexture",W._matricesTexture,Rt),ue.setOptional(C,W,"batchingIdTexture"),ue.setValue(C,"batchingIdTexture",W._indirectTexture,Rt),ue.setOptional(C,W,"batchingColorTexture"),W._colorsTexture!==null&&ue.setValue(C,"batchingColorTexture",W._colorsTexture,Rt));let _n=Y.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&L.update(W,Y,Ve),(ri||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,ue.setValue(C,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Fe.envMapIntensity.value=U.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=B1()),ri){if(ue.setValue(C,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&Nu(Fe,Ci),yt&&H.fog===!0&&ft.refreshFogUniforms(Fe,yt),ft.refreshMaterialUniforms(Fe,H,ot,ht,v.state.transmissionRenderTarget[b.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ve=w,Pe=0;for(let En of v.state.lightProbeGridArray)En.texture!==null&&(ve.textures[Pe]=En.texture,ve.min[Pe]=En.boundingBox.min,ve.max[Pe]=En.boundingBox.max,ve.resolution[Pe]=En.resolution,ve.intensity[Pe]=En.intensity,Pe++);for(let En in ve)ve[En].length=Pe;Fe.probesSH.value=ve.textures,Fe.probesMin.value=ve.min,Fe.probesMax.value=ve.max,Fe.probesResolution.value=ve.resolution,Fe.probesIntensity.value=ve.intensity}Fs.upload(C,e0(Ut),Fe,Rt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fs.upload(C,e0(Ut),Fe,Rt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(C,"center",W.center),ue.setValue(C,"modelViewMatrix",W.modelViewMatrix),ue.setValue(C,"normalMatrix",W.normalMatrix),ue.setValue(C,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let ve=H.uniformsGroups;for(let Pe=0,En=ve.length;Pe<En;Pe++){let s0=ve[Pe];Tt.update(s0,Ve),Tt.bind(s0,Ve)}}return Ve}function Nu(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Du(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,U,Y){let H=vt.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),vt.get(b.texture).__webglTexture=U,vt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=vt.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){X=b,V=U,B=Y;let H=null,W=!1,yt=!1;if(b){let Mt=vt.get(b);if(Mt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(C.FRAMEBUFFER,Mt.__webglFramebuffer),at.copy(b.viewport),_t.copy(b.scissor),Gt=b.scissorTest,et.viewport(at),et.scissor(_t),et.setScissorTest(Gt),k=-1;return}else if(Mt.__webglFramebuffer===void 0)Rt.setupRenderTarget(b);else if(Mt.__hasExternalTextures)Rt.rebindTextures(b,vt.get(b.texture).__webglTexture,vt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(Mt.__boundDepthTexture!==Jt){if(Jt!==null&&vt.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);let Vt=vt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?H=Vt[U][Y]:H=Vt[U],W=!0):b.samples>0&&Rt.useMultisampledRTT(b)===!1?H=vt.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[Y]:H=Vt,at.copy(b.viewport),_t.copy(b.scissor),Gt=b.scissorTest}else at.copy(kt).multiplyScalar(ot).round(),_t.copy(Kt).multiplyScalar(ot).round(),Gt=ee;if(Y!==0&&(H=N),et.bindFramebuffer(C.FRAMEBUFFER,H)&&et.drawBuffers(b,H),et.viewport(at),et.scissor(_t),et.setScissorTest(Gt),W){let Mt=vt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,Y)}else if(yt){let Mt=U;for(let Ct=0;Ct<b.textures.length;Ct++){let Vt=vt.get(b.textures[Ct]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,Y,Mt)}}else if(b!==null&&Y!==0){let Mt=vt.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mt.__webglTexture,Y)}k=-1};function i0(b){let U=vt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Pt.textureFormatReadable(b.format),U.__typeReadable=Pt.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Y,H,W,yt,Dt,Mt=0){if(!(b&&b.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=et.getBoundFramebuffer(C.READ_FRAMEBUFFER);et.bindFramebuffer(C.READ_FRAMEBUFFER,Ct);try{let Jt=b.textures[Mt],le=Jt.format,Bt=Jt.type;b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Mt);let oe=i0(Jt);if(oe.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&Y>=0&&Y<=b.height-W&&C.readPixels(U,Y,H,W,gt.convert(le),gt.convert(Bt),yt)}finally{et.bindFramebuffer(C.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,H,W,yt,Dt,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(U>=0&&U<=b.width-H&&Y>=0&&Y<=b.height-W){let Vt=et.getBoundFramebuffer(C.READ_FRAMEBUFFER);et.bindFramebuffer(C.READ_FRAMEBUFFER,Ct);let Jt=b.textures[Mt],le=Jt.format,Bt=Jt.type;b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Mt);let oe=i0(Jt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,be),C.bufferData(C.PIXEL_PACK_BUFFER,yt.byteLength,C.STREAM_READ),C.readPixels(U,Y,H,W,gt.convert(le),gt.convert(Bt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),et.bindFramebuffer(C.READ_FRAMEBUFFER,Vt);let xe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await wh(C,xe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,be),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,yt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(be),C.deleteSync(xe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),yt=Math.floor(b.image.height*H),Dt=U!==null?U.x:0,Mt=U!==null?U.y:0;Rt.setTexture2D(b,0),et.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,Dt,Mt,W,yt),et.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,H=null,W=0,yt=0){let Dt,Mt,Ct,Vt,Jt,le,Bt,oe,be,xe=b.isCompressedTexture?b.mipmaps[yt]:b.image;if(Y!==null)Dt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Ct=Y.isBox3?Y.max.z-Y.min.z:1,Vt=Y.min.x,Jt=Y.min.y,le=Y.isBox3?Y.min.z:0;else{let ue=Math.pow(2,-W);Dt=Math.floor(b.width*ue),Mt=Math.floor(b.height*ue),b.isDataArrayTexture?Ct=xe.depth:b.isData3DTexture?Ct=Math.floor(xe.depth*ue):Ct=1,Vt=0,Jt=0,le=0}H!==null?(Bt=H.x,oe=H.y,be=H.z):(Bt=0,oe=0,be=0);let ge=gt.convert(U.format),ke=gt.convert(U.type),Ut;U.isData3DTexture?(Rt.setTexture3D(U,0),Ut=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Rt.setTexture2DArray(U,0),Ut=C.TEXTURE_2D_ARRAY):(Rt.setTexture2D(U,0),Ut=C.TEXTURE_2D),et.activeTexture(C.TEXTURE0),et.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),et.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),et.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let qe=et.getParameter(C.UNPACK_ROW_LENGTH),fe=et.getParameter(C.UNPACK_IMAGE_HEIGHT),Ri=et.getParameter(C.UNPACK_SKIP_PIXELS),Ve=et.getParameter(C.UNPACK_SKIP_ROWS),Zr=et.getParameter(C.UNPACK_SKIP_IMAGES);et.pixelStorei(C.UNPACK_ROW_LENGTH,xe.width),et.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xe.height),et.pixelStorei(C.UNPACK_SKIP_PIXELS,Vt),et.pixelStorei(C.UNPACK_SKIP_ROWS,Jt),et.pixelStorei(C.UNPACK_SKIP_IMAGES,le);let ri=b.isDataArrayTexture||b.isData3DTexture,Ci=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let ue=vt.get(b),Fe=vt.get(U),_n=vt.get(ue.__renderTarget),ve=vt.get(Fe.__renderTarget);et.bindFramebuffer(C.READ_FRAMEBUFFER,_n.__webglFramebuffer),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<Ct;Pe++)ri&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(b).__webglTexture,W,le+Pe),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.get(U).__webglTexture,yt,be+Pe)),C.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+Mt,Bt,oe,Bt+Dt,oe+Mt,C.DEPTH_BUFFER_BIT,C.NEAREST);et.bindFramebuffer(C.READ_FRAMEBUFFER,null),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||vt.has(b)){let ue=vt.get(b),Fe=vt.get(U);et.bindFramebuffer(C.READ_FRAMEBUFFER,O),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let _n=0;_n<Ct;_n++)ri?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ue.__webglTexture,W,le+_n):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ue.__webglTexture,W),Ci?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Fe.__webglTexture,yt,be+_n):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Fe.__webglTexture,yt),W!==0?C.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+Mt,Bt,oe,Bt+Dt,oe+Mt,C.COLOR_BUFFER_BIT,C.NEAREST):Ci?C.copyTexSubImage3D(Ut,yt,Bt,oe,be+_n,Vt,Jt,Dt,Mt):C.copyTexSubImage2D(Ut,yt,Bt,oe,Vt,Jt,Dt,Mt);et.bindFramebuffer(C.READ_FRAMEBUFFER,null),et.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ci?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Ut,yt,Bt,oe,be,Dt,Mt,Ct,ge,ke,xe.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,yt,Bt,oe,be,xe.width,xe.height,Ct,ge,xe.data):C.texSubImage3D(Ut,yt,Bt,oe,be,Dt,Mt,Ct,ge,ke,xe):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,yt,Bt,oe,Dt,Mt,ge,ke,xe.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,yt,Bt,oe,xe.width,xe.height,ge,xe.data):C.texSubImage2D(C.TEXTURE_2D,yt,Bt,oe,Dt,Mt,ge,ke,xe);et.pixelStorei(C.UNPACK_ROW_LENGTH,qe),et.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe),et.pixelStorei(C.UNPACK_SKIP_PIXELS,Ri),et.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),et.pixelStorei(C.UNPACK_SKIP_IMAGES,Zr),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&C.generateMipmap(Ut),et.unbindTexture()},this.initRenderTarget=function(b){vt.get(b).__webglFramebuffer===void 0&&Rt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Rt.setTextureCube(b,0):b.isData3DTexture?Rt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Rt.setTexture2DArray(b,0):Rt.setTexture2D(b,0),et.unbindTexture()},this.resetState=function(){V=0,B=0,X=null,et.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var mu=Uint8Array.fromBase64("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");var gu=Uint8Array.fromBase64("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");async function il(i,t){let e=new Uint8Array(await new Response(new Blob([i==="mundo"?mu:gu]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=e.length/2,s=0,r=0,a=[],o=(d,u)=>new Bi(d,u,u,en,tn);for(let d=128;d>=8;d/=2)a.push([0,1,2,3,4,5].map(()=>{let u=new Uint16Array(d*d*4);for(let f=0;f<u.length;f+=4)r=r+(e[s]|e[n+s]<<8)&65535,s++,u[f]=u[f+1]=u[f+2]=r<<3,u[f+3]=15360;return o(u,d)}));let l=a[0].map(d=>{let u=new Uint32Array(d.image.data.buffer),f=new Uint32Array(256*256*2);for(let _=0;_<256;_++)for(let y=0;y<256;y++){let p=(_*256+y)*2,g=((_>>1)*128+(y>>1))*2;f[p]=u[g],f[p+1]=u[g+1]}return o(new Uint16Array(f.buffer),256)}),c=[0,1,2,3,4,5].map(()=>o(new Uint16Array(64),4)),h=new zi(l,bn,void 0,void 0,Ae,cn,en,tn,1,Fi);return h.mipmaps=[...a,c].map(d=>({image:d})),h.generateMipmaps=!1,h.isPMREMTexture=!0,h.needsUpdate=!0,t.initTexture(h),h.isRenderTargetTexture=!0,h}var sl=(i,t,e)=>i.getContext("webgl2",{alpha:t,depth:!0,stencil:!1,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!e});function Hr(i,t){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(i,t);let e=document.createElement("canvas");return e.width=i,e.height=t,e}var me={topo:[0,0,1280,84],marca:[80,27.69,198.25,28.61],abas:[[805.92,15.41,97.63,53.19],[941.55,15.41,74.41,53.19],[1053.95,15.41,146.05,53.19]],txt:[0,84,588.8,716],foto:[588.8,84,691.2,716],p:[80,596.41,457.61,57.59],botao:[80,684,211.75,52],letra:85.76,letras:[["U",80,465.59],["m",139.58,465.59],["a",214.08,465.59],["h",281.56,465.59],["o",328.97,465.59],["r",379.22,465.59],["a",409.84,465.59],["s",80,556.5],["\xF3",109.06,556.5],["s",183.73,556.5],["u",212.81,556.5],["a",260.22,556.5],[".",303.27,556.5]],msg:{x:0,y:36.59375,width:430,height:112},end:{x:0,y:0,width:334.5,height:36.59375},cel:[0,90,259.8,464.1],atlas:{p:[0,0,.447265625,.166189111747851],msg:[0,.17765042979942694,.6298828125,.48567335243553006],end:[0,.6747851002865329,.49072265625,.15902578796561603],botao:[.49462890625,.6747851002865329,.20703125,.1489971346704871],marca:[.70556640625,.6747851002865329,.1943359375,.08595988538681948],aba3:[0,.8452722063037249,.1435546875,.15472779369627507],aba2:[.1474609375,.8452722063037249,.0732421875,.15472779369627507],aba1:[.224609375,.8452722063037249,.0966796875,.15472779369627507]}};var _u={U:{av:.7099609375,fora:[[[.5708,.5088],[.5708,.519],[.5707,.5289],[.5707,.5384],[.5706,.5477],[.5704,.5566],[.5703,.5651],[.5701,.5734],[.5698,.5813],[.5696,.5889],[.5693,.5963],[.569,.6034],[.5686,.6102],[.5682,.6168],[.5678,.6231],[.5674,.6292],[.5669,.635],[.5664,.6406],[.5659,.6459],[.5654,.651],[.5648,.6558],[.5643,.6604],[.5637,.6648],[.5631,.6689],[.5625,.6729],[.5619,.6766],[.5612,.6801],[.5606,.6835],[.5599,.6868],[.5593,.6899],[.5586,.6928],[.5579,.6956],[.5571,.6982],[.5571,.7002],[.644,.7002],[.644,.6982],[.6433,.6956],[.6426,.6928],[.6419,.6899],[.6412,.6868],[.6405,.6835],[.6398,.6801],[.6391,.6766],[.6384,.6729],[.6378,.6689],[.6371,.6648],[.6366,.6604],[.636,.6558],[.6355,.651],[.6349,.6459],[.6345,.6406],[.634,.635],[.6336,.6292],[.6332,.6231],[.6328,.6168],[.6324,.6102],[.6321,.6034],[.6317,.5963],[.6314,.5889],[.6311,.5813],[.6308,.5734],[.6306,.5651],[.6304,.5566],[.6302,.5477],[.6301,.5384],[.63,.5289],[.6299,.519],[.6299,.5088],[.6299,.2451],[.6296,.228],[.6286,.2115],[.6271,.1956],[.6249,.1804],[.6221,.1658],[.6186,.1519],[.6146,.1386],[.6099,.126],[.6046,.1139],[.5989,.1024],[.5927,.0915],[.5859,.0811],[.5787,.0713],[.571,.062],[.5629,.0533],[.5542,.0452],[.5451,.0376],[.5355,.0305],[.5255,.0239],[.515,.0179],[.5041,.0125],[.4928,.0075],[.481,.0031],[.4688,-7e-4],[.4562,-.0041],[.4433,-.007],[.4301,-.0095],[.4166,-.0115],[.4029,-.0131],[.3888,-.0142],[.3745,-.0149],[.3599,-.0151],[.3452,-.0149],[.3308,-.0143],[.3167,-.0132],[.3028,-.0117],[.2892,-.0098],[.2758,-.0074],[.2626,-.0047],[.2498,-.0015],[.2372,.0022],[.2251,.0064],[.2133,.0112],[.202,.0164],[.1911,.0222],[.1806,.0285],[.1706,.0354],[.1609,.0427],[.1517,.0506],[.143,.0591],[.1348,.0682],[.1271,.0778],[.12,.0879],[.1133,.0987],[.1072,.11],[.1016,.1218],[.0965,.1343],[.0922,.1474],[.0885,.1613],[.0854,.1757],[.0831,.1909],[.0814,.2066],[.0804,.2231],[.0801,.2402],[.0801,.5088],[.0801,.519],[.08,.5289],[.0799,.5384],[.0798,.5477],[.0797,.5566],[.0795,.5651],[.0793,.5734],[.0791,.5813],[.0788,.5889],[.0786,.5963],[.0782,.6034],[.0779,.6102],[.0775,.6168],[.0771,.6231],[.0766,.6292],[.0762,.635],[.0757,.6406],[.0751,.6459],[.0746,.651],[.074,.6558],[.0734,.6604],[.0728,.6648],[.0722,.6689],[.0715,.6729],[.0709,.6766],[.0702,.6801],[.0695,.6835],[.0688,.6868],[.0681,.6899],[.0674,.6928],[.0666,.6956],[.0659,.6982],[.0659,.7002],[.1831,.7002],[.1831,.6982],[.1824,.6956],[.1817,.6928],[.1809,.6899],[.1802,.6868],[.1795,.6835],[.1788,.6801],[.1782,.6766],[.1775,.6729],[.1768,.6689],[.1762,.6648],[.1756,.6604],[.175,.6558],[.1744,.651],[.1739,.6459],[.1734,.6406],[.1729,.635],[.1724,.6292],[.1719,.6231],[.1715,.6168],[.1711,.6102],[.1708,.6034],[.1705,.5963],[.1702,.5889],[.1699,.5813],[.1697,.5734],[.1695,.5651],[.1693,.5566],[.1692,.5477],[.1691,.5384],[.169,.5289],[.169,.519],[.1689,.5088],[.1689,.2349],[.1692,.2207],[.17,.2071],[.1714,.1941],[.1733,.1818],[.1757,.1701],[.1787,.1591],[.1822,.1487],[.1863,.1389],[.1908,.1297],[.1956,.121],[.2008,.1127],[.2064,.105],[.2122,.0977],[.2185,.0909],[.225,.0847],[.2319,.0789],[.2391,.0735],[.2466,.0686],[.2543,.0641],[.2622,.06],[.2704,.0563],[.2788,.0531],[.2875,.0503],[.2964,.0479],[.3054,.0458],[.3145,.044],[.3237,.0425],[.3329,.0413],[.3421,.0403],[.3514,.0396],[.3607,.0392],[.3701,.0391],[.3795,.0392],[.3888,.0396],[.3981,.0403],[.4073,.0413],[.4165,.0425],[.4257,.044],[.4348,.0458],[.4438,.0479],[.4528,.0503],[.4614,.0531],[.4698,.0563],[.478,.06],[.4859,.0641],[.4935,.0686],[.5009,.0735],[.5081,.0789],[.5149,.0847],[.5214,.0909],[.5276,.0977],[.5334,.105],[.539,.1127],[.5441,.121],[.549,.1297],[.5535,.1389],[.5575,.1487],[.5611,.1591],[.564,.1701],[.5665,.1818],[.5684,.1941],[.5697,.2071],[.5705,.2207],[.5708,.2349]]],furo:[]},m:{av:.8837890625,fora:[[[.4009,.3291],[.4008,.337],[.4005,.3447],[.4,.352],[.3992,.3591],[.3983,.366],[.3972,.3725],[.3958,.3788],[.3943,.3848],[.3925,.3905],[.3906,.396],[.3885,.4012],[.3862,.4062],[.3838,.4109],[.3811,.4154],[.3783,.4196],[.3752,.4236],[.3721,.4273],[.3687,.4308],[.3652,.434],[.3615,.437],[.3577,.4398],[.3537,.4423],[.3495,.4445],[.3452,.4465],[.3408,.4483],[.3362,.4498],[.3315,.4511],[.3267,.4522],[.3217,.453],[.3167,.4536],[.3115,.454],[.3062,.4541],[.3024,.454],[.2986,.4537],[.2947,.4533],[.2906,.4526],[.2865,.4518],[.2823,.4508],[.2779,.4496],[.2734,.4482],[.2689,.4467],[.2643,.4451],[.2597,.4433],[.2551,.4413],[.2504,.4393],[.2457,.4371],[.2409,.4348],[.2361,.4324],[.2313,.4298],[.2264,.4272],[.2216,.4244],[.2168,.4216],[.212,.4186],[.2072,.4156],[.2023,.4124],[.1975,.4092],[.1927,.4059],[.188,.4025],[.1834,.399],[.1788,.3955],[.1743,.3919],[.1698,.3883],[.1654,.3846],[.1611,.3809],[.1609,.3769],[.1607,.3729],[.1605,.3688],[.1604,.3647],[.1603,.3605],[.1602,.3562],[.1602,.3518],[.1602,.3474],[.1602,.3429],[.1602,.3383],[.1602,.3337],[.1602,.3289],[.1602,.3241],[.1602,.3192],[.1602,.3142],[.1602,.3091],[.1602,.1909],[.1602,.1807],[.1602,.1708],[.1603,.1613],[.1604,.152],[.1605,.1431],[.1607,.1346],[.1609,.1263],[.1611,.1184],[.1614,.1108],[.1617,.1034],[.162,.0964],[.1624,.0895],[.1627,.083],[.1631,.0767],[.1636,.0707],[.1641,.0649],[.1646,.0594],[.1651,.0542],[.1656,.0491],[.1661,.0443],[.1667,.0397],[.1673,.0354],[.1679,.0312],[.1685,.0273],[.1691,.0236],[.1697,.0201],[.1704,.0167],[.171,.0134],[.1717,.0103],[.1724,.0074],[.1731,.0046],[.1738,.002],[.1738,0],[.061,0],[.061,.002],[.0618,.0046],[.0625,.0074],[.0632,.0103],[.0639,.0134],[.0646,.0167],[.0653,.0201],[.066,.0236],[.0667,.0273],[.0673,.0312],[.0679,.0354],[.0685,.0397],[.0691,.0443],[.0696,.0491],[.0701,.0542],[.0706,.0594],[.071,.0649],[.0715,.0707],[.0719,.0767],[.0723,.083],[.0726,.0895],[.073,.0964],[.0733,.1034],[.0737,.1108],[.074,.1184],[.0743,.1263],[.0745,.1346],[.0747,.1431],[.0749,.152],[.075,.1613],[.0751,.1708],[.0752,.1807],[.0752,.1909],[.0752,.3091],[.0752,.3193],[.0751,.3292],[.075,.3387],[.0749,.348],[.0747,.3569],[.0745,.3654],[.0743,.3737],[.074,.3816],[.0737,.3892],[.0733,.3966],[.073,.4036],[.0726,.4105],[.0723,.417],[.0719,.4233],[.0715,.4293],[.071,.4351],[.0706,.4406],[.0701,.4458],[.0696,.4509],[.0691,.4557],[.0685,.4603],[.0679,.4646],[.0673,.4688],[.0667,.4727],[.066,.4764],[.0653,.4799],[.0646,.4833],[.0639,.4866],[.0632,.4897],[.0625,.4926],[.0618,.4954],[.061,.498],[.061,.5],[.1738,.5],[.1738,.498],[.1729,.4951],[.172,.4921],[.1711,.4888],[.1703,.4853],[.1696,.4816],[.1689,.4778],[.1683,.4737],[.1677,.4695],[.1672,.465],[.1666,.4603],[.166,.4552],[.1655,.4499],[.1649,.4443],[.1643,.4384],[.1637,.4322],[.1631,.4258],[.168,.4297],[.173,.4336],[.1781,.4374],[.1833,.4413],[.1886,.4451],[.194,.4489],[.1995,.4528],[.2051,.4565],[.2107,.4603],[.2164,.4639],[.2221,.4674],[.2278,.4708],[.2336,.4741],[.2395,.4773],[.2453,.4804],[.2512,.4834],[.2571,.4863],[.2631,.489],[.269,.4916],[.275,.494],[.2809,.4963],[.2869,.4985],[.2929,.5005],[.2988,.5024],[.3048,.5042],[.3108,.5056],[.3167,.5069],[.3226,.5079],[.3285,.5087],[.3344,.5093],[.3403,.5097],[.3462,.5098],[.3531,.5097],[.3597,.5093],[.3662,.5087],[.3724,.5079],[.3785,.5069],[.3844,.5056],[.39,.5042],[.3955,.5024],[.4008,.5005],[.4059,.4984],[.4109,.4962],[.4156,.4938],[.4203,.4912],[.4247,.4884],[.429,.4855],[.4331,.4824],[.4371,.4792],[.4408,.4758],[.4445,.4723],[.4479,.4686],[.4512,.4648],[.4544,.4609],[.4574,.4568],[.4602,.4526],[.4629,.4483],[.4654,.4439],[.4677,.4395],[.4699,.4349],[.4719,.4303],[.4738,.4256],[.4755,.4209],[.4771,.416],[.4821,.4203],[.4873,.4245],[.4926,.4288],[.498,.433],[.5035,.4373],[.5091,.4415],[.5149,.4457],[.5208,.45],[.5267,.4541],[.5327,.4581],[.5387,.4621],[.5448,.4659],[.5509,.4696],[.5571,.4732],[.5633,.4766],[.5696,.48],[.5759,.4832],[.5822,.4863],[.5886,.4892],[.595,.4919],[.6014,.4946],[.6078,.497],[.6143,.4993],[.6208,.5015],[.6274,.5034],[.6338,.5051],[.6403,.5065],[.6467,.5077],[.653,.5086],[.6593,.5092],[.6656,.5096],[.6719,.5098],[.6812,.5096],[.6902,.5089],[.6988,.5079],[.7071,.5065],[.715,.5046],[.7225,.5023],[.7297,.4997],[.7366,.4966],[.7431,.4932],[.7493,.4895],[.7552,.4855],[.7607,.4813],[.766,.4769],[.771,.4721],[.7757,.4672],[.78,.4619],[.7841,.4564],[.7879,.4508],[.7914,.4449],[.7946,.4389],[.7975,.4327],[.8001,.4263],[.8024,.4196],[.8044,.4128],[.8062,.4059],[.8078,.399],[.8091,.392],[.8101,.3851],[.8109,.3781],[.8115,.371],[.8119,.364],[.812,.3569],[.812,.1909],[.812,.1807],[.8121,.1708],[.8121,.1613],[.8123,.152],[.8124,.1431],[.8126,.1346],[.8128,.1263],[.813,.1184],[.8132,.1108],[.8135,.1034],[.8139,.0964],[.8142,.0895],[.8146,.083],[.815,.0767],[.8154,.0707],[.8159,.0649],[.8164,.0594],[.8169,.0542],[.8175,.0491],[.8181,.0443],[.8186,.0397],[.8193,.0354],[.8199,.0312],[.8206,.0273],[.8212,.0236],[.8219,.0201],[.8226,.0167],[.8233,.0134],[.824,.0103],[.8247,.0074],[.8254,.0046],[.8262,.002],[.8262,0],[.7129,0],[.7129,.002],[.7136,.0046],[.7143,.0074],[.7151,.0103],[.7158,.0134],[.7165,.0167],[.7171,.0201],[.7178,.0236],[.7185,.0273],[.7192,.0312],[.7198,.0354],[.7204,.0397],[.721,.0443],[.7216,.0491],[.7221,.0542],[.7226,.0594],[.7231,.0649],[.7236,.0707],[.7241,.0767],[.7245,.083],[.7249,.0895],[.7252,.0964],[.7255,.1034],[.7258,.1108],[.7261,.1184],[.7263,.1263],[.7265,.1346],[.7267,.1431],[.7268,.152],[.7269,.1613],[.727,.1708],[.727,.1807],[.7271,.1909],[.7271,.3291],[.7266,.3447],[.7254,.3592],[.7234,.3726],[.7206,.385],[.7169,.3963],[.7125,.4066],[.7072,.4157],[.7012,.4238],[.6944,.4309],[.6871,.4371],[.6793,.4423],[.6709,.4465],[.662,.4498],[.6525,.4522],[.6424,.4536],[.6318,.4541],[.628,.454],[.6241,.4537],[.62,.4533],[.6159,.4526],[.6117,.4518],[.6073,.4508],[.6029,.4496],[.5984,.4482],[.5938,.4467],[.5892,.445],[.5845,.4432],[.5798,.4413],[.575,.4392],[.5702,.437],[.5654,.4346],[.5605,.4321],[.5557,.4295],[.5508,.4268],[.5459,.424],[.541,.4211],[.5361,.4181],[.5312,.415],[.5264,.4118],[.5215,.4084],[.5166,.4051],[.5119,.4016],[.5072,.3981],[.5026,.3946],[.498,.391],[.4936,.3873],[.4892,.3836],[.4849,.3799],[.4851,.3784],[.4853,.377],[.4855,.3755],[.4856,.374],[.4857,.3726],[.4858,.3711],[.4858,.3696],[.4858,.3682],[.4858,.3667],[.4858,.3653],[.4858,.3638],[.4858,.3624],[.4858,.361],[.4858,.3596],[.4858,.3583],[.4858,.3569],[.4858,.1909],[.4859,.1807],[.4859,.1708],[.486,.1613],[.4861,.152],[.4863,.1431],[.4865,.1346],[.4868,.1263],[.4871,.1184],[.4874,.1108],[.4877,.1034],[.488,.0964],[.4884,.0895],[.4888,.083],[.4892,.0767],[.4896,.0707],[.49,.0649],[.4904,.0594],[.4909,.0542],[.4914,.0491],[.4919,.0443],[.4925,.0397],[.4931,.0354],[.4937,.0312],[.4944,.0273],[.4951,.0236],[.4957,.0201],[.4964,.0167],[.4971,.0134],[.4978,.0103],[.4986,.0074],[.4993,.0046],[.5,.002],[.5,0],[.3872,0],[.3872,.002],[.3879,.0046],[.3886,.0074],[.3893,.0103],[.39,.0134],[.3907,.0167],[.3913,.0201],[.392,.0236],[.3926,.0273],[.3932,.0312],[.3938,.0354],[.3943,.0397],[.3949,.0443],[.3954,.0491],[.396,.0542],[.3965,.0594],[.397,.0649],[.3974,.0707],[.3979,.0767],[.3983,.083],[.3987,.0895],[.399,.0964],[.3994,.1034],[.3996,.1108],[.3999,.1184],[.4001,.1263],[.4003,.1346],[.4005,.1431],[.4006,.152],[.4007,.1613],[.4008,.1708],[.4009,.1807],[.4009,.1909]]],furo:[]},a:{av:.51708984375,fora:[[[.0361,.144],[.0364,.1535],[.0371,.1627],[.0384,.1715],[.0401,.1801],[.0423,.1883],[.0451,.1961],[.0483,.2037],[.052,.2109],[.0561,.2179],[.0606,.2246],[.0654,.231],[.0705,.2372],[.0759,.2431],[.0817,.2487],[.0878,.2541],[.0942,.2593],[.1009,.2642],[.1079,.2688],[.115,.2732],[.1224,.2774],[.1301,.2813],[.1379,.285],[.146,.2885],[.1543,.2917],[.1628,.2948],[.1713,.2976],[.1799,.3003],[.1886,.3029],[.1974,.3052],[.2062,.3074],[.2151,.3094],[.2241,.3113],[.2331,.313],[.2421,.3145],[.2511,.316],[.26,.3173],[.2689,.3184],[.2778,.3194],[.2866,.3203],[.2954,.321],[.3041,.3217],[.3126,.3223],[.321,.3228],[.3291,.3232],[.3371,.3235],[.3448,.3238],[.3524,.3241],[.3599,.3242],[.3599,.3491],[.3597,.357],[.3593,.3647],[.3587,.3721],[.3578,.3792],[.3566,.386],[.3552,.3925],[.3535,.3988],[.3516,.4048],[.3494,.4105],[.347,.416],[.3444,.4212],[.3416,.4262],[.3385,.4309],[.3353,.4354],[.3318,.4396],[.3281,.4436],[.3242,.4473],[.3202,.4508],[.3159,.454],[.3115,.457],[.3068,.4598],[.302,.4623],[.297,.4645],[.2917,.4666],[.2864,.4683],[.2809,.4699],[.2752,.4712],[.2695,.4722],[.2636,.4731],[.2576,.4736],[.2514,.474],[.2451,.4741],[.2407,.4741],[.2364,.4739],[.232,.4737],[.2277,.4734],[.2233,.473],[.219,.4725],[.2147,.4719],[.2104,.4712],[.2062,.4704],[.2018,.4695],[.1975,.4684],[.1931,.4673],[.1886,.466],[.1841,.4646],[.1796,.4631],[.175,.4614],[.1704,.4596],[.1658,.4577],[.161,.4556],[.1562,.4534],[.1514,.451],[.1465,.4484],[.1415,.4457],[.1365,.4429],[.1314,.4398],[.1261,.4366],[.1208,.4332],[.1154,.4296],[.1099,.4257],[.1043,.4217],[.0986,.4175],[.0928,.4131],[.0879,.416],[.1211,.4849],[.1251,.4867],[.1291,.4884],[.1331,.49],[.1371,.4915],[.141,.493],[.145,.4943],[.1489,.4956],[.1528,.4968],[.1567,.498],[.1607,.499],[.1646,.5001],[.1686,.501],[.1726,.502],[.1765,.5028],[.1805,.5036],[.1846,.5044],[.1886,.5051],[.1927,.5058],[.1968,.5064],[.2009,.5069],[.205,.5074],[.2092,.5078],[.2133,.5082],[.2175,.5085],[.2218,.5088],[.2261,.5091],[.2304,.5093],[.2348,.5095],[.2393,.5096],[.2438,.5097],[.2483,.5097],[.2529,.5098],[.2655,.5096],[.2776,.509],[.2893,.508],[.3005,.5067],[.3112,.5049],[.3215,.5028],[.3312,.5002],[.3406,.4973],[.3495,.4941],[.3579,.4905],[.366,.4867],[.3737,.4825],[.3809,.4781],[.3877,.4734],[.3941,.4684],[.4001,.4631],[.4058,.4576],[.411,.4518],[.4158,.4458],[.4202,.4396],[.4243,.4331],[.4279,.4264],[.4312,.4195],[.4341,.4124],[.4366,.405],[.4388,.3976],[.4406,.39],[.4421,.3823],[.4433,.3744],[.4442,.3664],[.4447,.3583],[.4448,.3501],[.4448,.1909],[.4448,.1807],[.4449,.1708],[.445,.1613],[.4451,.152],[.4453,.1431],[.4455,.1346],[.4458,.1263],[.446,.1184],[.4464,.1108],[.4467,.1034],[.447,.0964],[.4474,.0895],[.4478,.083],[.4482,.0767],[.4486,.0707],[.449,.0649],[.4494,.0594],[.4499,.0542],[.4504,.0491],[.4509,.0443],[.4515,.0397],[.4521,.0354],[.4527,.0312],[.4534,.0273],[.454,.0236],[.4547,.0201],[.4554,.0167],[.4561,.0134],[.4568,.0103],[.4575,.0074],[.4583,.0046],[.459,.002],[.459,0],[.3511,0],[.3511,.002],[.3517,.0039],[.3522,.006],[.3527,.0081],[.3532,.0103],[.3536,.0125],[.354,.0148],[.3544,.0171],[.3547,.0195],[.355,.022],[.3553,.0247],[.3556,.0274],[.3559,.0303],[.3562,.0333],[.3564,.0364],[.3567,.0396],[.3569,.043],[.3543,.0408],[.3516,.0385],[.3487,.0363],[.3458,.0341],[.3427,.0318],[.3395,.0295],[.3362,.0272],[.3328,.0249],[.3292,.0226],[.3256,.0204],[.3218,.0182],[.3179,.0161],[.3138,.014],[.3097,.0119],[.3054,.01],[.301,.0081],[.2965,.0062],[.2919,.0045],[.2871,.0028],[.2822,.0012],[.2772,-3e-4],[.2721,-.0016],[.2668,-.0029],[.2615,-.0042],[.256,-.0052],[.2504,-.0062],[.2446,-.007],[.2387,-.0076],[.2327,-.0081],[.2265,-.0085],[.2203,-.0087],[.2139,-.0088],[.1932,-.0082],[.1738,-.0063],[.1556,-.0032],[.1385,.0012],[.1227,.0068],[.1081,.0136],[.0947,.0217],[.0825,.031],[.0716,.0415],[.0622,.053],[.0543,.0656],[.0477,.0792],[.0427,.0938],[.039,.1095],[.0369,.1263]]],furo:[[[.3599,.2861],[.3488,.2859],[.3379,.2856],[.327,.2852],[.3163,.2846],[.3057,.2839],[.2951,.2831],[.2847,.2821],[.2744,.281],[.2643,.2797],[.2545,.2781],[.245,.2761],[.2358,.2739],[.2269,.2713],[.2182,.2684],[.2099,.2652],[.2019,.2617],[.1942,.2579],[.187,.2536],[.1801,.249],[.1736,.244],[.1675,.2385],[.1618,.2327],[.1565,.2266],[.1516,.22],[.1472,.2129],[.1434,.2053],[.1402,.1971],[.1375,.1884],[.1355,.1791],[.134,.1693],[.1331,.1589],[.1328,.1479],[.1333,.134],[.1346,.1208],[.1369,.1086],[.14,.0972],[.1441,.0866],[.149,.0769],[.1549,.0681],[.1616,.0601],[.1692,.053],[.1774,.0468],[.1863,.0416],[.1959,.0374],[.2062,.034],[.2172,.0317],[.2289,.0303],[.2412,.0298],[.247,.0299],[.2527,.0302],[.2582,.0307],[.2636,.0314],[.2689,.0324],[.274,.0335],[.279,.0348],[.2839,.0364],[.2887,.0381],[.2933,.0399],[.2978,.0418],[.3021,.0438],[.3063,.046],[.3104,.0482],[.3143,.0505],[.3181,.053],[.3218,.0555],[.3253,.0581],[.3286,.0608],[.3318,.0635],[.3349,.0663],[.3378,.0691],[.3406,.072],[.3433,.075],[.3457,.0779],[.3481,.0809],[.3503,.0838],[.3523,.0867],[.3542,.0896],[.3559,.0925],[.3575,.0953],[.3589,.0981],[.3591,.1028],[.3593,.1077],[.3595,.1126],[.3596,.1177],[.3597,.123],[.3598,.1283],[.3598,.1338],[.3599,.1394],[.3599,.1452],[.3599,.1511],[.3599,.1573],[.3599,.1636],[.3599,.1702],[.3599,.1769],[.3599,.1838],[.3599,.1909]]]},h:{av:.56787109375,fora:[[[.4111,.3291],[.4107,.3447],[.4095,.3592],[.4075,.3726],[.4047,.385],[.401,.3963],[.3966,.4066],[.3913,.4157],[.3853,.4238],[.3785,.4309],[.3712,.4371],[.3634,.4423],[.355,.4465],[.346,.4498],[.3365,.4522],[.3265,.4536],[.3159,.4541],[.3118,.454],[.3076,.4537],[.3033,.4532],[.2989,.4525],[.2943,.4515],[.2897,.4504],[.2849,.4491],[.28,.4475],[.2751,.4458],[.2701,.4439],[.2651,.4419],[.26,.4398],[.2549,.4375],[.2498,.435],[.2447,.4324],[.2395,.4297],[.2343,.4268],[.2291,.4238],[.224,.4207],[.2188,.4175],[.2137,.4142],[.2085,.4108],[.2034,.4072],[.1982,.4036],[.1932,.3998],[.1882,.396],[.1833,.3922],[.1785,.3882],[.1738,.3843],[.1691,.3803],[.1646,.3762],[.1602,.3721],[.1602,.1909],[.1602,.1807],[.1602,.1708],[.1603,.1613],[.1604,.152],[.1605,.1431],[.1607,.1346],[.1609,.1263],[.1611,.1184],[.1614,.1108],[.1617,.1034],[.162,.0964],[.1624,.0895],[.1627,.083],[.1631,.0767],[.1636,.0707],[.1641,.0649],[.1646,.0594],[.1651,.0542],[.1656,.0491],[.1661,.0443],[.1667,.0397],[.1673,.0354],[.1679,.0312],[.1685,.0273],[.1691,.0236],[.1697,.0201],[.1704,.0167],[.171,.0134],[.1717,.0103],[.1724,.0074],[.1731,.0046],[.1738,.002],[.1738,0],[.061,0],[.061,.002],[.0618,.0046],[.0625,.0074],[.0632,.0103],[.0639,.0134],[.0646,.0167],[.0653,.0201],[.066,.0236],[.0667,.0273],[.0673,.0312],[.0679,.0354],[.0685,.0397],[.0691,.0443],[.0696,.0491],[.0701,.0542],[.0706,.0594],[.071,.0649],[.0715,.0707],[.0719,.0767],[.0723,.083],[.0726,.0895],[.073,.0964],[.0733,.1034],[.0737,.1108],[.074,.1184],[.0743,.1263],[.0745,.1346],[.0747,.1431],[.0749,.152],[.075,.1613],[.0751,.1708],[.0752,.1807],[.0752,.1909],[.0752,.5391],[.0752,.5493],[.0751,.5592],[.075,.5687],[.0749,.5779],[.0747,.5868],[.0745,.5954],[.0743,.6037],[.074,.6116],[.0737,.6192],[.0733,.6265],[.073,.6336],[.0726,.6404],[.0723,.647],[.0719,.6533],[.0715,.6593],[.071,.665],[.0706,.6705],[.0701,.6758],[.0696,.6809],[.0691,.6857],[.0685,.6903],[.0679,.6946],[.0673,.6987],[.0667,.7026],[.066,.7063],[.0653,.7099],[.0646,.7133],[.0639,.7166],[.0632,.7197],[.0625,.7226],[.0618,.7254],[.061,.728],[.061,.73],[.1738,.73],[.1738,.728],[.1731,.7254],[.1724,.7226],[.1717,.7197],[.171,.7166],[.1704,.7133],[.1697,.7099],[.1691,.7063],[.1685,.7026],[.1679,.6987],[.1673,.6946],[.1667,.6903],[.1661,.6857],[.1656,.6809],[.1651,.6758],[.1646,.6705],[.1641,.665],[.1636,.6593],[.1631,.6533],[.1627,.647],[.1624,.6404],[.162,.6336],[.1617,.6265],[.1614,.6192],[.1611,.6116],[.1609,.6037],[.1607,.5954],[.1605,.5868],[.1604,.5779],[.1603,.5687],[.1602,.5592],[.1602,.5493],[.1602,.5391],[.1602,.4141],[.1651,.4184],[.1702,.4228],[.1754,.4272],[.1807,.4315],[.1862,.4358],[.1918,.4402],[.1975,.4445],[.2034,.4487],[.2093,.4529],[.2153,.4571],[.2214,.4611],[.2275,.465],[.2336,.4688],[.2399,.4724],[.2461,.476],[.2524,.4795],[.2588,.4828],[.2652,.486],[.2716,.489],[.2781,.4918],[.2846,.4945],[.2911,.497],[.2976,.4993],[.3042,.5015],[.3108,.5034],[.3173,.5051],[.3238,.5065],[.3303,.5077],[.3368,.5086],[.3432,.5092],[.3496,.5096],[.356,.5098],[.3653,.5096],[.3743,.5089],[.3829,.5079],[.3912,.5065],[.3991,.5046],[.4066,.5023],[.4138,.4997],[.4207,.4966],[.4272,.4932],[.4333,.4895],[.4392,.4855],[.4448,.4813],[.4501,.4769],[.4551,.4721],[.4597,.4672],[.4641,.4619],[.4682,.4564],[.472,.4508],[.4754,.4449],[.4786,.4389],[.4815,.4327],[.4842,.4263],[.4865,.4196],[.4885,.4128],[.4903,.4059],[.4918,.399],[.4931,.392],[.4942,.3851],[.495,.3781],[.4956,.371],[.496,.364],[.4961,.3569],[.4961,.1909],[.4961,.1807],[.4962,.1708],[.4962,.1613],[.4963,.152],[.4965,.1431],[.4966,.1346],[.4968,.1263],[.4971,.1184],[.4973,.1108],[.4976,.1034],[.4979,.0964],[.4983,.0895],[.4987,.083],[.4991,.0767],[.4995,.0707],[.5,.0649],[.5005,.0594],[.501,.0542],[.5015,.0491],[.5021,.0443],[.5026,.0397],[.5032,.0354],[.5038,.0312],[.5044,.0273],[.505,.0236],[.5056,.0201],[.5063,.0167],[.507,.0134],[.5076,.0103],[.5083,.0074],[.509,.0046],[.5098,.002],[.5098,0],[.397,0],[.397,.002],[.3977,.0046],[.3984,.0074],[.3991,.0103],[.3998,.0134],[.4005,.0167],[.4012,.0201],[.4019,.0236],[.4026,.0273],[.4032,.0312],[.4039,.0354],[.4045,.0397],[.405,.0443],[.4056,.0491],[.4061,.0542],[.4065,.0594],[.407,.0649],[.4074,.0707],[.4078,.0767],[.4082,.083],[.4086,.0895],[.4089,.0964],[.4093,.1034],[.4096,.1108],[.4099,.1184],[.4102,.1263],[.4104,.1346],[.4107,.1431],[.4108,.152],[.411,.1613],[.4111,.1708],[.4111,.1807],[.4111,.1909]]],furo:[]},o:{av:.60107421875,fora:[[[.0342,.251],[.0345,.2646],[.0355,.2781],[.0371,.2912],[.0393,.3041],[.0422,.3168],[.0457,.3292],[.0499,.3414],[.0547,.3533],[.0601,.3649],[.0659,.3761],[.0722,.3869],[.079,.3973],[.0863,.4073],[.0941,.4169],[.1024,.4262],[.1111,.4351],[.1203,.4435],[.1298,.4514],[.1398,.4589],[.1502,.4659],[.161,.4725],[.1722,.4785],[.1838,.4841],[.1958,.4893],[.2081,.4938],[.2207,.4978],[.2335,.5012],[.2465,.5039],[.2597,.506],[.2732,.5076],[.2869,.5085],[.3008,.5088],[.3145,.5085],[.328,.5076],[.3412,.5062],[.3543,.5042],[.3672,.5016],[.3798,.4985],[.3923,.4948],[.4045,.4905],[.4165,.4857],[.4281,.4804],[.4392,.4746],[.45,.4683],[.4604,.4616],[.4704,.4544],[.48,.4467],[.4893,.4385],[.4981,.4298],[.5064,.4207],[.5142,.4111],[.5215,.4011],[.5284,.3906],[.5348,.3797],[.5407,.3683],[.5461,.3564],[.551,.3442],[.5552,.3315],[.5588,.3185],[.5617,.3052],[.564,.2914],[.5656,.2773],[.5666,.2629],[.5669,.248],[.5666,.2355],[.5658,.2231],[.5644,.2109],[.5625,.1987],[.56,.1867],[.557,.1748],[.5534,.163],[.5493,.1514],[.5447,.1399],[.5395,.1288],[.5338,.1181],[.5276,.1077],[.5209,.0976],[.5136,.0878],[.5058,.0784],[.4976,.0693],[.4888,.0606],[.4795,.0524],[.4698,.0446],[.4595,.0373],[.4488,.0304],[.4376,.024],[.426,.018],[.4138,.0125],[.4012,.0075],[.3881,.0032],[.3746,-5e-4],[.3605,-.0035],[.3461,-.0058],[.3311,-.0075],[.3157,-.0085],[.2998,-.0088],[.2862,-.0085],[.2729,-.0077],[.2597,-.0062],[.2467,-.0043],[.2339,-.0017],[.2213,.0014],[.209,.005],[.1968,.0093],[.1849,.014],[.1734,.0193],[.1622,.025],[.1515,.0312],[.1411,.038],[.1311,.0452],[.1215,.0529],[.1123,.061],[.1035,.0697],[.0952,.0788],[.0873,.0883],[.08,.0983],[.0731,.1088],[.0666,.1197],[.0607,.131],[.0552,.1428],[.0503,.155],[.046,.1676],[.0424,.1806],[.0394,.1939],[.0371,.2076],[.0355,.2217],[.0345,.2361]]],furo:[[[.311,.0269],[.3196,.0271],[.328,.0277],[.3362,.0288],[.3443,.0303],[.3522,.0322],[.3599,.0345],[.3674,.0373],[.3748,.0405],[.3819,.0441],[.3888,.0481],[.3954,.0525],[.4018,.0573],[.4079,.0624],[.4138,.0679],[.4194,.0738],[.4248,.0801],[.4299,.0867],[.4347,.0937],[.4392,.1011],[.4435,.1088],[.4474,.1168],[.4511,.1252],[.4544,.134],[.4575,.1431],[.4603,.1525],[.4626,.1622],[.4647,.1723],[.4663,.1826],[.4676,.1933],[.4685,.2042],[.4691,.2155],[.4692,.2271],[.4691,.2401],[.4685,.2529],[.4677,.2655],[.4664,.2779],[.4649,.29],[.4629,.3019],[.4606,.3135],[.458,.325],[.455,.3361],[.4517,.3468],[.448,.3571],[.444,.3671],[.4397,.3766],[.435,.3858],[.4299,.3946],[.4246,.4031],[.4188,.4111],[.4127,.4187],[.4063,.4258],[.3995,.4324],[.3923,.4386],[.3848,.4444],[.3769,.4497],[.3687,.4546],[.3601,.4589],[.3511,.4627],[.3418,.4659],[.3322,.4685],[.3222,.4705],[.3118,.472],[.3011,.4729],[.29,.4731],[.2815,.4729],[.2731,.4723],[.2649,.4713],[.2568,.4698],[.249,.4679],[.2413,.4656],[.2339,.4629],[.2266,.4597],[.2195,.4562],[.2126,.4523],[.206,.448],[.1996,.4433],[.1935,.4383],[.1876,.4328],[.1819,.4271],[.1765,.4209],[.1714,.4144],[.1665,.4075],[.1619,.4002],[.1577,.3926],[.1537,.3847],[.15,.3764],[.1466,.3677],[.1436,.3586],[.1408,.3493],[.1384,.3396],[.1364,.3296],[.1348,.3193],[.1335,.3087],[.1326,.2977],[.132,.2865],[.1318,.2749],[.132,.2618],[.1326,.249],[.1334,.2364],[.1347,.224],[.1363,.2118],[.1383,.1999],[.1406,.1882],[.1433,.1768],[.1464,.1656],[.1497,.1548],[.1535,.1444],[.1575,.1343],[.1619,.1247],[.1667,.1154],[.1718,.1064],[.1772,.0979],[.183,.0898],[.1892,.0821],[.1956,.0749],[.2025,.0681],[.2096,.0618],[.2171,.056],[.225,.0506],[.2332,.0457],[.2417,.0412],[.2506,.0374],[.2598,.0342],[.2693,.0316],[.2793,.0295],[.2895,.028],[.3001,.0271]]]},r:{av:.39208984375,fora:[[[.0752,.3091],[.0752,.3193],[.0751,.3292],[.075,.3387],[.0749,.348],[.0747,.3569],[.0745,.3654],[.0743,.3737],[.074,.3816],[.0737,.3892],[.0733,.3966],[.073,.4036],[.0726,.4105],[.0723,.417],[.0719,.4233],[.0715,.4293],[.071,.4351],[.0706,.4406],[.0701,.4458],[.0696,.4509],[.0691,.4557],[.0685,.4603],[.0679,.4646],[.0673,.4688],[.0667,.4727],[.066,.4764],[.0653,.4799],[.0646,.4833],[.0639,.4866],[.0632,.4897],[.0625,.4926],[.0618,.4954],[.061,.498],[.061,.5],[.1738,.5],[.1738,.498],[.1729,.4952],[.172,.4921],[.1711,.4889],[.1702,.4856],[.1694,.4821],[.1687,.4785],[.1679,.4747],[.1672,.4707],[.1666,.4665],[.166,.4621],[.1654,.4573],[.1649,.4523],[.1644,.4469],[.1639,.4413],[.1635,.4354],[.1631,.4292],[.1676,.433],[.1722,.4367],[.1768,.4405],[.1815,.4442],[.1862,.4479],[.191,.4516],[.1958,.4553],[.2007,.459],[.2056,.4626],[.2105,.4661],[.2155,.4695],[.2205,.4728],[.2255,.476],[.2305,.479],[.2356,.482],[.2407,.4849],[.2459,.4876],[.251,.4902],[.2562,.4927],[.2614,.495],[.2666,.4972],[.2719,.4992],[.2772,.5012],[.2825,.5029],[.2878,.5045],[.2931,.5059],[.2984,.5071],[.3038,.5081],[.3091,.5088],[.3145,.5093],[.3198,.5097],[.3252,.5098],[.3284,.5097],[.3316,.5097],[.3346,.5096],[.3375,.5095],[.3403,.5093],[.343,.5091],[.3456,.5088],[.3481,.5085],[.3506,.5082],[.3529,.5079],[.3552,.5075],[.3574,.5071],[.3596,.5066],[.3617,.5062],[.3637,.5057],[.3657,.5051],[.3677,.5046],[.3695,.504],[.3714,.5034],[.3732,.5028],[.3749,.5022],[.3766,.5016],[.3783,.5009],[.3799,.5002],[.3815,.4996],[.383,.4989],[.3846,.4983],[.3861,.4976],[.3876,.497],[.3891,.4964],[.3906,.4957],[.3921,.4951],[.3682,.4019],[.3599,.4038],[.3582,.409],[.3563,.414],[.354,.4187],[.3514,.4232],[.3485,.4273],[.3453,.4312],[.3418,.4349],[.3379,.4382],[.3337,.4413],[.3291,.4439],[.3242,.4461],[.3188,.4479],[.3132,.4494],[.3071,.4504],[.3007,.451],[.2939,.4512],[.2901,.4511],[.2863,.4508],[.2824,.4504],[.2784,.4498],[.2745,.4491],[.2704,.4482],[.2663,.4471],[.2622,.4458],[.258,.4444],[.2539,.4429],[.2497,.4412],[.2455,.4394],[.2413,.4375],[.237,.4354],[.2328,.4332],[.2285,.4309],[.2242,.4285],[.22,.426],[.2157,.4234],[.2114,.4207],[.2072,.4179],[.2029,.415],[.1986,.412],[.1943,.4089],[.1901,.4058],[.1859,.4026],[.1817,.3994],[.1775,.3962],[.1734,.3929],[.1693,.3896],[.1652,.3862],[.1611,.3828],[.1609,.3792],[.1607,.3756],[.1605,.3718],[.1604,.368],[.1603,.3642],[.1602,.3602],[.1602,.3562],[.1602,.3521],[.1602,.3479],[.1602,.3436],[.1602,.3393],[.1602,.335],[.1602,.3305],[.1602,.326],[.1602,.3215],[.1602,.3169],[.1602,.1909],[.1602,.1807],[.1602,.1708],[.1603,.1613],[.1604,.152],[.1605,.1431],[.1607,.1346],[.1609,.1263],[.1611,.1184],[.1614,.1108],[.1617,.1034],[.162,.0964],[.1624,.0895],[.1627,.083],[.1631,.0767],[.1636,.0707],[.1641,.0649],[.1646,.0594],[.1651,.0542],[.1656,.0491],[.1661,.0443],[.1667,.0397],[.1673,.0354],[.1679,.0312],[.1685,.0273],[.1691,.0236],[.1697,.0201],[.1704,.0167],[.171,.0134],[.1717,.0103],[.1724,.0074],[.1731,.0046],[.1738,.002],[.1738,0],[.061,0],[.061,.002],[.0618,.0046],[.0625,.0074],[.0632,.0103],[.0639,.0134],[.0646,.0167],[.0653,.0201],[.066,.0236],[.0667,.0273],[.0673,.0312],[.0679,.0354],[.0685,.0397],[.0691,.0443],[.0696,.0491],[.0701,.0542],[.0706,.0594],[.071,.0649],[.0715,.0707],[.0719,.0767],[.0723,.083],[.0726,.0895],[.073,.0964],[.0733,.1034],[.0737,.1108],[.074,.1184],[.0743,.1263],[.0745,.1346],[.0747,.1431],[.0749,.152],[.075,.1613],[.0751,.1708],[.0752,.1807],[.0752,.1909]]],furo:[]},s:{av:.35400390625,fora:[[[.2959,.4019],[.2891,.4009],[.2881,.4037],[.2871,.4066],[.2859,.4095],[.2846,.4125],[.2832,.4155],[.2816,.4185],[.2799,.4217],[.2781,.4248],[.2761,.4279],[.274,.431],[.2718,.4341],[.2694,.437],[.2669,.4399],[.2643,.4427],[.2615,.4455],[.2585,.4482],[.2555,.4509],[.2523,.4534],[.2489,.4558],[.2454,.4581],[.2417,.4602],[.2379,.4623],[.2339,.4642],[.2297,.4661],[.2254,.4677],[.221,.4692],[.2164,.4704],[.2116,.4714],[.2067,.4721],[.2016,.4727],[.1963,.473],[.1909,.4731],[.1872,.4731],[.1835,.4729],[.1798,.4725],[.1762,.472],[.1727,.4714],[.1692,.4707],[.1657,.4698],[.1624,.4688],[.159,.4676],[.1559,.4663],[.1528,.4649],[.1498,.4633],[.1469,.4616],[.1441,.4598],[.1415,.4579],[.1389,.4558],[.1365,.4536],[.1342,.4513],[.132,.4488],[.1299,.4462],[.128,.4435],[.1262,.4407],[.1246,.4377],[.123,.4346],[.1217,.4313],[.1205,.4279],[.1195,.4244],[.1187,.4208],[.118,.417],[.1176,.4131],[.1173,.409],[.1172,.4048],[.1174,.3988],[.1181,.393],[.1193,.3871],[.1209,.3814],[.123,.3757],[.1256,.3701],[.1286,.3646],[.1321,.3591],[.1359,.3537],[.14,.3483],[.1443,.3429],[.1489,.3375],[.1537,.3322],[.1587,.3268],[.1639,.3215],[.1694,.3162],[.1751,.3108],[.1809,.3055],[.1868,.3002],[.1928,.2949],[.1989,.2895],[.2052,.2842],[.2115,.2788],[.218,.2734],[.2245,.268],[.2309,.2626],[.2371,.257],[.2432,.2515],[.2492,.2458],[.2551,.2401],[.2609,.2343],[.2666,.2285],[.2721,.2226],[.2774,.2166],[.2824,.2105],[.2872,.2043],[.2917,.198],[.296,.1916],[.3001,.1851],[.304,.1785],[.3074,.1717],[.3105,.1649],[.313,.1579],[.3151,.1508],[.3168,.1436],[.3179,.1362],[.3186,.1287],[.3188,.1211],[.3187,.1149],[.3183,.1087],[.3176,.1026],[.3167,.0965],[.3154,.0904],[.3139,.0844],[.3121,.0784],[.3101,.0725],[.3077,.0667],[.3051,.061],[.3021,.0555],[.2989,.0501],[.2954,.0449],[.2915,.0399],[.2874,.035],[.283,.0303],[.2782,.0257],[.2732,.0214],[.2678,.0174],[.2621,.0135],[.2561,.0098],[.2497,.0064],[.2431,.0032],[.2361,2e-4],[.2288,-.0024],[.2211,-.0048],[.2131,-.0067],[.2048,-.0084],[.1961,-.0096],[.1871,-.0105],[.1777,-.0111],[.168,-.0112],[.1622,-.0112],[.1564,-.011],[.1508,-.0106],[.1453,-.0101],[.1399,-.0095],[.1346,-.0088],[.1294,-.0079],[.1243,-.0068],[.1193,-.0057],[.1143,-.0045],[.1096,-.0032],[.1049,-.0019],[.1003,-5e-4],[.0958,.001],[.0914,.0025],[.0872,.0042],[.083,.0058],[.0789,.0075],[.075,.0093],[.0712,.0111],[.0674,.013],[.0638,.0149],[.0603,.0168],[.0569,.0188],[.0536,.0208],[.0504,.0228],[.0473,.0247],[.0443,.0267],[.0413,.0286],[.0385,.0305],[.0358,.0323],[.0332,.0342],[.0381,.127],[.0459,.127],[.0472,.1213],[.0486,.1157],[.0502,.1103],[.052,.105],[.0539,.0998],[.056,.0947],[.0582,.0898],[.0605,.085],[.0631,.0803],[.0657,.0758],[.0685,.0715],[.0715,.0673],[.0746,.0634],[.0778,.0596],[.0812,.0559],[.0847,.0525],[.0884,.0492],[.0922,.0461],[.0961,.0432],[.1002,.0405],[.1043,.038],[.1087,.0356],[.1131,.0335],[.1177,.0315],[.1224,.0297],[.1272,.0282],[.1321,.0269],[.1371,.0258],[.1422,.025],[.1474,.0244],[.1528,.024],[.1582,.0239],[.167,.0242],[.1753,.0252],[.1832,.0267],[.1906,.0289],[.1976,.0317],[.204,.0352],[.21,.0393],[.2156,.0439],[.2206,.0491],[.2249,.0547],[.2285,.0607],[.2315,.067],[.2338,.0737],[.2355,.0808],[.2365,.0883],[.2368,.0962],[.2366,.1026],[.2359,.1089],[.2348,.115],[.2332,.121],[.2312,.1269],[.2287,.1327],[.2258,.1383],[.2224,.1438],[.2187,.1492],[.2147,.1546],[.2105,.1599],[.2061,.1651],[.2015,.1703],[.1965,.1754],[.1914,.1805],[.186,.1855],[.1805,.1906],[.1749,.1956],[.1691,.2006],[.1633,.2056],[.1573,.2106],[.1513,.2156],[.1452,.2206],[.1389,.2256],[.1327,.2306],[.1265,.2358],[.1205,.241],[.1146,.2463],[.1087,.2517],[.103,.2571],[.0973,.2627],[.0918,.2683],[.0864,.2741],[.0813,.2799],[.0764,.286],[.0717,.2921],[.0673,.2984],[.0631,.3048],[.0591,.3114],[.0554,.3181],[.052,.325],[.0491,.3321],[.0466,.3395],[.0446,.3471],[.043,.3549],[.0419,.363],[.0412,.3713],[.041,.3799],[.0412,.3869],[.0417,.3938],[.0425,.4005],[.0436,.407],[.0451,.4135],[.0469,.4198],[.0491,.4259],[.0515,.4319],[.0543,.4377],[.0573,.4433],[.0606,.4487],[.0641,.4539],[.0679,.4588],[.0719,.4636],[.0762,.4681],[.0808,.4724],[.0856,.4765],[.0907,.4804],[.0959,.484],[.1014,.4874],[.1071,.4905],[.113,.4934],[.1191,.4961],[.1255,.4985],[.132,.5007],[.1387,.5026],[.1456,.5042],[.1526,.5055],[.1597,.5065],[.1671,.5072],[.1745,.5077],[.1821,.5078],[.1921,.5077],[.2016,.5073],[.2106,.5066],[.2193,.5057],[.2275,.5045],[.2354,.503],[.2428,.5013],[.2498,.4993],[.2563,.4971],[.2625,.495],[.2683,.493],[.2736,.4909],[.2786,.4889],[.2831,.4869],[.2873,.4849],[.291,.4829]]],furo:[]},\u00F3:{av:.60107421875,fora:[[[.0342,.251],[.0345,.2646],[.0355,.2781],[.0371,.2912],[.0393,.3041],[.0422,.3168],[.0457,.3292],[.0499,.3414],[.0547,.3533],[.0601,.3649],[.0659,.3761],[.0722,.3869],[.079,.3973],[.0863,.4073],[.0941,.4169],[.1024,.4262],[.1111,.4351],[.1203,.4435],[.1298,.4514],[.1398,.4589],[.1502,.4659],[.161,.4725],[.1722,.4785],[.1838,.4841],[.1958,.4893],[.2081,.4938],[.2207,.4978],[.2335,.5012],[.2465,.5039],[.2597,.506],[.2732,.5076],[.2869,.5085],[.3008,.5088],[.3145,.5085],[.328,.5076],[.3412,.5062],[.3543,.5042],[.3672,.5016],[.3798,.4985],[.3923,.4948],[.4045,.4905],[.4165,.4857],[.4281,.4804],[.4392,.4746],[.45,.4683],[.4604,.4616],[.4704,.4544],[.48,.4467],[.4893,.4385],[.4981,.4298],[.5064,.4207],[.5142,.4111],[.5215,.4011],[.5284,.3906],[.5348,.3797],[.5407,.3683],[.5461,.3564],[.551,.3442],[.5552,.3315],[.5588,.3185],[.5617,.3052],[.564,.2914],[.5656,.2773],[.5666,.2629],[.5669,.248],[.5666,.2355],[.5658,.2231],[.5644,.2109],[.5625,.1987],[.56,.1867],[.557,.1748],[.5534,.163],[.5493,.1514],[.5447,.1399],[.5395,.1288],[.5338,.1181],[.5276,.1077],[.5209,.0976],[.5136,.0878],[.5058,.0784],[.4976,.0693],[.4888,.0606],[.4795,.0524],[.4698,.0446],[.4595,.0373],[.4488,.0304],[.4376,.024],[.426,.018],[.4138,.0125],[.4012,.0075],[.3881,.0032],[.3746,-5e-4],[.3605,-.0035],[.3461,-.0058],[.3311,-.0075],[.3157,-.0085],[.2998,-.0088],[.2862,-.0085],[.2729,-.0077],[.2597,-.0062],[.2467,-.0043],[.2339,-.0017],[.2213,.0014],[.209,.005],[.1968,.0093],[.1849,.014],[.1734,.0193],[.1622,.025],[.1515,.0312],[.1411,.038],[.1311,.0452],[.1215,.0529],[.1123,.061],[.1035,.0697],[.0952,.0788],[.0873,.0883],[.08,.0983],[.0731,.1088],[.0666,.1197],[.0607,.131],[.0552,.1428],[.0503,.155],[.046,.1676],[.0424,.1806],[.0394,.1939],[.0371,.2076],[.0355,.2217],[.0345,.2361]],[[.4126,.645],[.4035,.6419],[.3945,.6388],[.3854,.6357],[.3762,.6324],[.3671,.6292],[.3578,.6259],[.3486,.6225],[.3394,.6191],[.3353,.6177],[.3312,.6161],[.3271,.6146],[.3229,.613],[.3186,.6114],[.3144,.6098],[.31,.6081],[.3057,.6064],[.3013,.6047],[.2968,.603],[.2924,.6012],[.288,.5994],[.2835,.5975],[.279,.5956],[.2745,.5937],[.27,.5918],[.2655,.5898],[.261,.5879],[.2564,.5859],[.2519,.5839],[.2473,.5819],[.2428,.5799],[.2382,.5779],[.2336,.5759],[.2291,.5739],[.2246,.5719],[.2201,.5698],[.2158,.5677],[.2114,.5656],[.2071,.5634],[.2029,.5613],[.1987,.5591],[.188,.5771],[.1959,.5825],[.2038,.5879],[.2118,.5934],[.2197,.5991],[.2276,.6049],[.2355,.6108],[.2433,.6169],[.2512,.623],[.259,.6292],[.2666,.6353],[.2741,.6413],[.2814,.6472],[.2886,.653],[.2956,.6588],[.3024,.6644],[.3091,.6699],[.3166,.6763],[.3241,.6826],[.3315,.689],[.3389,.6954],[.3462,.7019],[.3534,.7083],[.3606,.7147],[.3677,.7212]]],furo:[[[.311,.0269],[.3196,.0271],[.328,.0277],[.3362,.0288],[.3443,.0303],[.3522,.0322],[.3599,.0345],[.3674,.0373],[.3748,.0405],[.3819,.0441],[.3888,.0481],[.3954,.0525],[.4018,.0573],[.4079,.0624],[.4138,.0679],[.4194,.0738],[.4248,.0801],[.4299,.0867],[.4347,.0937],[.4392,.1011],[.4435,.1088],[.4474,.1168],[.4511,.1252],[.4544,.134],[.4575,.1431],[.4603,.1525],[.4626,.1622],[.4647,.1723],[.4663,.1826],[.4676,.1933],[.4685,.2042],[.4691,.2155],[.4692,.2271],[.4691,.2401],[.4685,.2529],[.4677,.2655],[.4664,.2779],[.4649,.29],[.4629,.3019],[.4606,.3135],[.458,.325],[.455,.3361],[.4517,.3468],[.448,.3571],[.444,.3671],[.4397,.3766],[.435,.3858],[.4299,.3946],[.4246,.4031],[.4188,.4111],[.4127,.4187],[.4063,.4258],[.3995,.4324],[.3923,.4386],[.3848,.4444],[.3769,.4497],[.3687,.4546],[.3601,.4589],[.3511,.4627],[.3418,.4659],[.3322,.4685],[.3222,.4705],[.3118,.472],[.3011,.4729],[.29,.4731],[.2815,.4729],[.2731,.4723],[.2649,.4713],[.2568,.4698],[.249,.4679],[.2413,.4656],[.2339,.4629],[.2266,.4597],[.2195,.4562],[.2126,.4523],[.206,.448],[.1996,.4433],[.1935,.4383],[.1876,.4328],[.1819,.4271],[.1765,.4209],[.1714,.4144],[.1665,.4075],[.1619,.4002],[.1577,.3926],[.1537,.3847],[.15,.3764],[.1466,.3677],[.1436,.3586],[.1408,.3493],[.1384,.3396],[.1364,.3296],[.1348,.3193],[.1335,.3087],[.1326,.2977],[.132,.2865],[.1318,.2749],[.132,.2618],[.1326,.249],[.1334,.2364],[.1347,.224],[.1363,.2118],[.1383,.1999],[.1406,.1882],[.1433,.1768],[.1464,.1656],[.1497,.1548],[.1535,.1444],[.1575,.1343],[.1619,.1247],[.1667,.1154],[.1718,.1064],[.1772,.0979],[.183,.0898],[.1892,.0821],[.1956,.0749],[.2025,.0681],[.2096,.0618],[.2171,.056],[.225,.0506],[.2332,.0457],[.2417,.0412],[.2506,.0374],[.2598,.0342],[.2693,.0316],[.2793,.0295],[.2895,.028],[.3001,.0271]]]},u:{av:.56787109375,fora:[[[.1572,.1709],[.1576,.1553],[.1588,.1408],[.1608,.1274],[.1636,.115],[.1672,.1037],[.1716,.0934],[.1769,.0843],[.1829,.0762],[.1895,.0691],[.1968,.0629],[.2046,.0577],[.213,.0535],[.2219,.0502],[.2313,.0478],[.2414,.0464],[.252,.0459],[.2559,.046],[.26,.0463],[.2642,.0468],[.2686,.0475],[.273,.0485],[.2776,.0496],[.2823,.0509],[.2871,.0525],[.292,.0542],[.297,.0561],[.3019,.0581],[.3069,.0602],[.312,.0624],[.3171,.0648],[.3222,.0674],[.3274,.0701],[.3326,.0729],[.3378,.0758],[.343,.0788],[.3481,.082],[.3533,.0852],[.3585,.0886],[.3637,.0921],[.3689,.0957],[.374,.0994],[.3791,.1031],[.384,.107],[.3889,.1108],[.3936,.1148],[.3982,.1188],[.4028,.1228],[.4072,.127],[.4075,.1305],[.4077,.1341],[.4078,.1378],[.408,.1415],[.4081,.1453],[.4081,.1492],[.4082,.153],[.4082,.157],[.4082,.161],[.4082,.1651],[.4082,.1692],[.4082,.1734],[.4082,.1777],[.4082,.182],[.4082,.1864],[.4082,.1909],[.4082,.3091],[.4082,.3193],[.4081,.3292],[.408,.3387],[.4079,.348],[.4077,.3569],[.4075,.3654],[.4073,.3737],[.407,.3816],[.4067,.3892],[.4063,.3966],[.406,.4036],[.4056,.4105],[.4053,.417],[.4049,.4233],[.4045,.4293],[.4041,.4351],[.4036,.4406],[.4031,.4458],[.4026,.4509],[.4021,.4557],[.4015,.4603],[.4009,.4646],[.4003,.4688],[.3997,.4727],[.399,.4764],[.3983,.4799],[.3976,.4833],[.3969,.4866],[.3962,.4897],[.3955,.4926],[.3948,.4954],[.394,.498],[.394,.5],[.5068,.5],[.5068,.498],[.5061,.4954],[.5054,.4926],[.5047,.4897],[.504,.4866],[.5034,.4833],[.5027,.4799],[.5021,.4764],[.5015,.4727],[.5009,.4688],[.5003,.4646],[.4997,.4603],[.4991,.4557],[.4986,.4509],[.4981,.4458],[.4976,.4406],[.4971,.4351],[.4966,.4293],[.4962,.4233],[.4957,.417],[.4954,.4105],[.495,.4036],[.4947,.3966],[.4944,.3892],[.4941,.3816],[.4939,.3737],[.4937,.3654],[.4935,.3569],[.4934,.348],[.4933,.3387],[.4932,.3292],[.4932,.3193],[.4932,.3091],[.4932,.1909],[.4932,.1807],[.4932,.1708],[.4933,.1613],[.4934,.152],[.4935,.1431],[.4937,.1346],[.4939,.1263],[.4941,.1184],[.4944,.1108],[.4947,.1034],[.495,.0964],[.4954,.0895],[.4957,.083],[.4962,.0767],[.4966,.0707],[.4971,.0649],[.4976,.0594],[.4981,.0542],[.4986,.0491],[.4991,.0443],[.4997,.0397],[.5003,.0354],[.5009,.0312],[.5015,.0273],[.5021,.0236],[.5027,.0201],[.5034,.0167],[.504,.0134],[.5047,.0103],[.5054,.0074],[.5061,.0046],[.5068,.002],[.5068,0],[.394,0],[.394,.002],[.3948,.0051],[.3955,.0085],[.3963,.0121],[.397,.0159],[.3978,.0199],[.3986,.0241],[.3994,.0285],[.4001,.0332],[.4009,.0381],[.4016,.0435],[.4023,.0491],[.4029,.0552],[.4034,.0616],[.4039,.0684],[.4044,.0755],[.4048,.083],[.3997,.0787],[.3946,.0745],[.3893,.0703],[.384,.066],[.3785,.0618],[.373,.0576],[.3673,.0535],[.3616,.0493],[.3557,.0452],[.3499,.0412],[.3439,.0373],[.3379,.0336],[.3318,.0299],[.3257,.0263],[.3195,.0229],[.3132,.0195],[.3069,.0163],[.3006,.0133],[.2943,.0104],[.288,.0076],[.2816,.0051],[.2752,.0026],[.2689,4e-4],[.2625,-.0017],[.2561,-.0036],[.2497,-.0052],[.2433,-.0066],[.237,-.0078],[.2307,-.0086],[.2244,-.0093],[.2182,-.0096],[.2119,-.0098],[.2026,-.0096],[.1936,-.0089],[.185,-.0079],[.1767,-.0065],[.1688,-.0046],[.1612,-.0023],[.154,3e-4],[.1472,.0034],[.1407,.0068],[.1345,.0105],[.1286,.0145],[.123,.0187],[.1178,.0231],[.1128,.0279],[.1081,.0328],[.1038,.0381],[.0997,.0435],[.0959,.0492],[.0924,.055],[.0892,.061],[.0863,.0672],[.0837,.0736],[.0814,.0802],[.0793,.0869],[.0776,.0938],[.076,.1007],[.0747,.1076],[.0737,.1146],[.0728,.1217],[.0723,.1288],[.0719,.1359],[.0718,.1431],[.0718,.3091],[.0718,.3193],[.0717,.3292],[.0716,.3387],[.0715,.348],[.0714,.3569],[.0712,.3654],[.071,.3737],[.0708,.3816],[.0705,.3892],[.0703,.3966],[.0699,.4036],[.0696,.4105],[.0692,.417],[.0688,.4233],[.0683,.4293],[.0679,.4351],[.0674,.4406],[.0669,.4458],[.0663,.4509],[.0658,.4557],[.0652,.4603],[.0647,.4646],[.0641,.4688],[.0635,.4727],[.0629,.4764],[.0622,.4799],[.0616,.4833],[.0609,.4866],[.0602,.4897],[.0595,.4926],[.0588,.4954],[.0581,.498],[.0581,.5],[.1709,.5],[.1709,.498],[.1702,.4954],[.1695,.4926],[.1688,.4897],[.1681,.4866],[.1674,.4833],[.1668,.4799],[.1661,.4764],[.1655,.4727],[.1649,.4688],[.1643,.4646],[.1638,.4603],[.1632,.4557],[.1627,.4509],[.1621,.4458],[.1616,.4406],[.1611,.4351],[.1607,.4293],[.1602,.4233],[.1598,.417],[.1594,.4105],[.1591,.4036],[.1588,.3966],[.1585,.3892],[.1582,.3816],[.158,.3737],[.1578,.3654],[.1576,.3569],[.1575,.348],[.1574,.3387],[.1573,.3292],[.1572,.3193],[.1572,.3091]]],furo:[]},".":{av:.205078125,fora:[[[.0498,.043],[.0499,.0456],[.0501,.0483],[.0504,.0509],[.0508,.0534],[.0514,.0559],[.0521,.0584],[.053,.0608],[.054,.0632],[.055,.0656],[.0562,.0678],[.0575,.07],[.0588,.0721],[.0603,.0742],[.0618,.0761],[.0635,.078],[.0652,.0798],[.067,.0816],[.0689,.0832],[.0708,.0847],[.0729,.0862],[.075,.0875],[.0772,.0888],[.0794,.09],[.0818,.0911],[.0842,.092],[.0866,.0929],[.0891,.0936],[.0916,.0942],[.0942,.0946],[.0968,.095],[.0994,.0951],[.1021,.0952],[.1048,.0951],[.1076,.095],[.1102,.0946],[.1129,.0942],[.1154,.0936],[.1179,.0929],[.1204,.092],[.1228,.0911],[.1251,.09],[.1274,.0888],[.1296,.0875],[.1317,.0862],[.1338,.0847],[.1357,.0832],[.1376,.0816],[.1394,.0798],[.1411,.078],[.1428,.0761],[.1443,.0742],[.1458,.0721],[.1471,.07],[.1484,.0678],[.1496,.0656],[.1506,.0632],[.1516,.0608],[.1525,.0584],[.1532,.0559],[.1537,.0534],[.1542,.0509],[.1545,.0483],[.1547,.0456],[.1548,.043],[.1545,.0375],[.1538,.0322],[.1527,.0272],[.151,.0223],[.1489,.0178],[.1463,.0134],[.1432,.0093],[.1396,.0054],[.1357,.0018],[.1316,-.0013],[.1273,-.0039],[.1227,-.006],[.1179,-.0076],[.1128,-.0088],[.1076,-.0095],[.1021,-.0098],[.0994,-.0097],[.0968,-.0095],[.0942,-.0092],[.0916,-.0087],[.0891,-.0081],[.0866,-.0074],[.0842,-.0066],[.0818,-.0056],[.0794,-.0045],[.0772,-.0034],[.075,-.0021],[.0729,-7e-4],[.0708,7e-4],[.0689,.0023],[.067,.0039],[.0652,.0056],[.0635,.0074],[.0618,.0093],[.0603,.0113],[.0588,.0133],[.0575,.0154],[.0562,.0176],[.055,.0199],[.054,.0222],[.053,.0246],[.0521,.0271],[.0514,.0296],[.0508,.0322],[.0504,.0348],[.0501,.0375],[.0499,.0402]]],furo:[]}};var yu=8,Ce=.005,hn=i=>(i-640)*Ce,Tn=i=>(400-i)*Ce,wi=(i,t,e)=>i+(t-i)*e,Zi=i=>Math.min(1,Math.max(0,i)),Vn=i=>(i=Zi(i),i*i*(3-2*i)),rl=i=>{i=Zi(i);let t=1.25;return 1+(t+1)*(i-1)**3+t*(i-1)**2},zc=i=>1-(1-Zi(i))**3,xu=["barbearia","academia","advocacia","construcao","conveniencia"];function un(i,t,e){let n=new Ne,s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n}var al=(i,t=1)=>new te(i).multiplyScalar(t),Gc=(i,t=.28)=>[new ze({color:al(i,.4),emissive:al(i),emissiveIntensity:.82,roughness:.66,envMapIntensity:t,toneMapped:!1,fog:!1}),new ze({color:al(i,.8),emissive:al(i),emissiveIntensity:.3,roughness:.4,envMapIntensity:1.2,toneMapped:!1,fog:!1})],Je=(i,t,e,n=.012)=>{let s=new mi(i,{depth:t-n*2,bevelEnabled:!0,bevelSize:n,bevelOffset:-n,bevelThickness:n,bevelSegments:3,curveSegments:14});return s.translate(0,0,n),new we(s,e)};function Yi(i,t,e,[n,s,r,a]=[0,0,1,1],o){let l=new Sn(i,t),c=l.attributes.uv;for(let h=0;h<4;h++)c.setXY(h,n+c.getX(h)*r,s+(1-c.getY(h))*a);return new we(l,new Ze({map:e,transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1,...o}))}function vu(i,t,e=.3){let n=e,s=64/Math.max(i+n*2,t+n*2),r=Hr(Math.ceil((i+n*2)*s),Math.ceil((t+n*2)*s)),a=r.getContext("2d");return a.shadowColor="#000",a.shadowBlur=n*s*1.1,a.shadowOffsetX=500,a.fillStyle="#000",a.fillRect(n*s-500,n*s,i*s,t*s),new we(new Sn(i+n*2,t+n*2),new Ze({map:new di(r),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}))}function H1(i,t,e,n){let s=_u[i],r=new Yt,a=o=>new st(o[0]*t,o[1]*t);return s.fora.forEach((o,l)=>{let c=new Ne(o.map(a));l||s.furo.forEach(h=>c.holes.push(new ti(h.map(a)))),r.add(new we(new mi(c,{depth:e,bevelEnabled:!1}),n))}),r}function W1(i){let t=new Ne([[0,0],[0,-1.02],[.25,-.8],[.41,-1.17],[.6,-1.09],[.44,-.73],[.76,-.71]].map(s=>new st(s[0]*i,s[1]*i))),e=new Yt,n=Je(t,.09,[new Ze({color:16777215,toneMapped:!1,fog:!1}),new ze({color:3355443,roughness:.4,fog:!1})],.012);return e.add(n),e}var X1=[0,0,0],q1=(i,t)=>i.set(t[0],t[1],t[2]),Y1=(i,t,e)=>i.map((n,s)=>wi(n,t[s],e));function Mu(i){let t=new Yt,e=new Yt,n=[];t.add(e),t.visible=!1;let s=new On({color:2894895,emissive:1447448,roughness:.32,metalness:.2,clearcoat:1,clearcoatRoughness:.14,envMap:i,fog:!1}),r=new On({color:2894895,emissive:1447448,roughness:.62,metalness:.1,specularIntensity:.45,envMap:i,fog:!1}),a=new ze({color:13948118,emissive:7829370,emissiveIntensity:.8,metalness:1,roughness:.3,envMapIntensity:1.6,fog:!1});function o(C,{casa:Nt,longe:xt,giro:Pt=X1,a:et,b:Ht,sombraDe:vt,pai:Rt=e}){Rt.add(C);let E={o:C,casa:Nt,longe:xt,giro:Pt,a:et,b:Ht};return n.push(E),vt&&(E.s=vu(...vt),Rt.add(E.s)),E}let l=(...C)=>{let Nt=new Yt;return C.forEach(xt=>Nt.add(xt)),Nt},c=l(Je(un(6.72,4.62,.16),.14,r,.03));c.children[0].position.z=-.15;let h=Je(un(6.77,4.67,.185),.09,a,.02);h.position.z=-.17,c.add(h);let d=.13,u=2.09;[0,1,2].forEach(C=>{let Nt=Je(un(.09,.09,.045),.03,new ze({color:9276816,roughness:.35,fog:!1}),.008);Nt.position.set(-3.13+C*.16,u,-.005),c.add(Nt)}),e.add(c);let f={},_=C=>f[C]||(f[C]=Object.assign(new Be,{colorSpace:Ie,flipY:!1,minFilter:cn,magFilter:Ae,anisotropy:12})),y=(C,Nt,xt,Pt)=>Yi(Nt*Ce,xt*Ce,_("pecas"),me.atlas[C],Pt),p=l(Je(un(2.5,.21,.1),.035,new ze({color:3750204,emissive:2763308,roughness:.35,fog:!1}),.008)),g=Yi(1.62,1.62*me.end.height/me.end.width,_("pecas"),me.atlas.end);g.position.z=.045,p.add(g);let S=new Yt;S.position.y=-d,e.add(S),o(p,{casa:[-.9,u,0],longe:[-.9,3.6,1.6],giro:[-.9,0,0],a:.72,b:1.02});let A=new Ze({color:16777215,transparent:!0,opacity:.75,toneMapped:!1,fog:!1}),w=[],T=(C,Nt,xt,Pt)=>{let et=new we(new Sn(1,1),A);S.add(et),w.push({o:et,x:hn(C),y:Tn(Nt),w:xt*Ce,h:Pt*Ce})};[0,me.foto[0],1280].forEach(C=>T(C,400,0,800)),[0,84,800].forEach(C=>T(640,C,1280,0)),[262,442,621].forEach(C=>T(me.foto[0]+me.foto[2]/2,C,me.foto[2],0)),[761.6,934.4,1107.2].forEach(C=>T(C,442,0,716)),[380,470,570].forEach(C=>T(294,C,428,0));let v=(C,Nt,xt)=>{let[Pt,et,Ht,vt]=C,Rt=l(Je(un(Ht*Ce,vt*Ce,.012),.05,Gc(Nt),.008));return o(Rt,{casa:[hn(Pt+Ht/2),Tn(et+vt/2),0],pai:S,...xt})};v(me.txt,"#4B1426",{longe:[hn(294),-4.6,1.2],giro:[-1.1,0,.16],a:1.4,b:1.86,sombraDe:[2.9,3.5]}),v(me.foto,"#F4DDE0",{longe:[hn(934),-5.2,1.8],giro:[-1.1,0,-.16],a:1.52,b:1.98,sombraDe:[3.4,3.5]}),v(me.topo,"#641D35",{longe:[0,4.2,1.5],giro:[1.2,0,0],a:2.42,b:2.78,sombraDe:[6.3,.4]});let m=(C,Nt,xt)=>{let[Pt,et,Ht,vt]=Nt,Rt=y(C,Ht,vt),E=[hn(Pt+Ht/2),Tn(et+vt/2)];return o(Rt,{casa:[...E,xt.z||.065],pai:S,...xt,longe:[E[0]+(xt.lx||0),E[1]+(xt.ly||0),xt.lz||2.4]})};m("marca",me.marca,{lx:-2,ly:1,a:2.58,b:2.88}),me.abas.forEach((C,Nt)=>m("aba"+(Nt+1),C,{ly:1.9,lx:.5,giro:[-1,0,.2],a:2.6+Nt*.06,b:2.82+Nt*.06}));let M=4,P=3,[R,I,F,N]=me.foto,O=5,z=()=>(O=O*16807%2147483647)/2147483647-.5;for(let C=0;C<P;C++)for(let Nt=0;Nt<M;Nt++){let xt=F/M,Pt=N/P,et=hn(R+(Nt+.5)*xt),Ht=Tn(I+(C+.5)*Pt),vt=l(Je(un(xt*Ce,Pt*Ce,.006),.06,Gc("#d9d6d4",.3),.005)),Rt=Yi(xt*Ce-.004,Pt*Ce-.004,_("foto"),[Nt/M,C/P,1/M,1/P],{transparent:!1,depthWrite:!0});Rt.position.z=.0615,vt.add(Rt);let E=(Nt+C*1.7)%5/5;o(vt,{pai:S,casa:[et,Ht,.052],longe:[et+2.4+z()*3,Ht+z()*3.4,3.4+z()*2],giro:[z()*4,z()*4,z()*2.4],a:3.38+E*.28,b:3.7+E*.28})}let V=Yi(F*Ce,N*Ce,_("foto"));V.position.set(hn(R+F/2),Tn(I+N/2),.117),S.add(V);let B=[new Ze({color:16777215,toneMapped:!1,fog:!1}),new ze({color:12032674,emissive:9071220,emissiveIntensity:.55,roughness:.4,fog:!1})];me.letras.forEach(([C,Nt,xt],Pt)=>{let et=me.letras.length,Ht=H1(C,me.letra*Ce,.075,B),vt=hn(Nt),Rt=Tn(xt);o(Ht,{pai:S,casa:[vt,Rt,.055],longe:[vt+z()*1.4-.4,Rt+2.6+z(),3.2+z()*1.4],giro:[z()*5,z()*5,z()*3],a:4.38+Pt/et*.34,b:4.66+Pt/et*.34})}),m("p",me.p,{lx:-3.4,lz:.8,a:4.76,b:5.04});let[X,k,$,at]=me.botao,_t=l(Je(un($*Ce,at*Ce,.02),.1,Gc("#F4DDE0"),.012)),Gt=y("botao",$,at);Gt.position.z=.103,_t.add(Gt);let Z=o(_t,{pai:S,casa:[hn(X+$/2),Tn(k+at/2),.055],longe:[hn(X+$/2)-.6,Tn(k)-1.2,5],giro:[.6,-1.6,0],a:5.36,b:5.72,sombraDe:[$*Ce,at*Ce,.16]}),ut=W1(.44);S.add(ut);let St=l();{let xt=un(2.75,.98,.2),Pt=Je(xt,.1,[new Ze({color:16777215,toneMapped:!1,fog:!1}),new ze({color:13158600,emissive:7829367,emissiveIntensity:.5,roughness:.4,fog:!1})],.02),et=Je(new Ne([new st(-1.18,-.4),new st(-1.52,-.72),new st(-.86,-.46)]),.09,Pt.material,.012),Ht=Yi(2.36,2.36*me.msg.height/me.msg.width,_("pecas"),me.atlas.msg);Ht.position.set(.02,.01,.104),St.add(Pt,et,Ht),S.add(St)}let ht=vu(2.75,.98,.5);S.add(ht);let ot=3.75/844,bt=390*ot,$t=new Yt,kt=Je(un(bt+.16,3.91,.3),.2,s,.045),Kt=Je(un(bt+.2,3.95,.32),.12,a,.03);kt.position.z=-.2,Kt.position.z=-.17,$t.add(Kt,kt),e.add($t);let ee=[...me.cel,844],tt=[],pt=[me.topo,[me.txt[0],330,me.txt[2],260],[me.txt[0],590,me.txt[2],200],me.foto];for(let C=0;C<4;C++){let Nt=ee[C],xt=ee[C+1],Pt=Yi(bt,(xt-Nt)*ot,_("cel"),[0,Nt/844,1,(xt-Nt)/844]);e.add(Pt);let et=pt[C];Pt.material.transparent=!0,tt.push({o:Pt,y:3.75/2-(Nt+xt)/2*ot,k:C,de:new D(hn(et[0]+et[2]/2),Tn(et[1]+et[3]/2)-d,.3),e:Math.min(1.35,et[2]*Ce/bt)})}let dt=xu.map((C,Nt)=>{let xt=new Yt,Pt=3.7,et=Pt*.625,Ht=Je(un(Pt+.12,et+.32,.09),.1,s,.02),vt=Je(un(Pt+.15,et+.35,.1),.05,a,.015),Rt=Yi(Pt,et,_(C),void 0,{transparent:!1,depthWrite:!0});return Ht.position.set(0,.1,-.1),vt.position.set(0,.1,-.115),Rt.position.z=.006,xt.add(vt,Ht,Rt),[0,1,2].forEach(E=>{let x=Je(un(.055,.055,.027),.01,new Ze({color:7171440,fog:!1}),.003);x.position.set(-Pt/2+.1+E*.1,et/2+.13,0),xt.add(x)}),t.add(xt),xt}),nt=new D,rt={pos:new D,rot:0};function Ot(C,Nt,xt){let Pt=Vn((C-.1)/.5),et=Vn((C-.24)/.5),Ht=e.rotation.x,vt=(1-Pt)*4.3-Math.sin(Zi((C-.1)/.64)*Math.PI)*.25;r.envMapIntensity=wi(.04,1,Vn((C-.5)/.3)),c.visible=C>.1,c.rotation.x=(-Math.PI/2-Ht)*(1-et),c.position.set(0,-vt*Math.cos(Ht),vt*Math.sin(Ht)),n.forEach(j=>{let q=(C-j.a)/(j.b-j.a),J=rl(q),mt=zc(q),Lt=Zi(q*3);q1(j.o.position,Y1(j.longe,j.casa,J)),j.o.rotation.set(...j.giro.map(L=>L*(1-mt))),j.o.visible=Lt>.01,j.o.scale.setScalar(wi(.6,1,Lt)),j.s&&(j.s.position.set(j.casa[0]+.03,j.casa[1]-.06,.004),j.s.material.opacity=.6*Zi(mt*1.5-.5),j.s.visible=mt>.3)}),V.material.opacity=Vn((C-3.98)/.1),V.visible=V.material.opacity>.01,w.forEach((j,q)=>{let J=zc((C-.74-q*.014)/.26)*(1-Vn((C-1.86)/.12));j.o.visible=J>.01,j.o.position.set(j.x,j.y,.012),j.o.scale.set(j.w?j.w*J:.011,j.h?j.h*J:.011,1)});let Rt=zc((C-5.62)/.3),E=Vn((C-6.34)/.25),x=Vn((C-5.92)/.05)*(1-Vn((C-6)/.06));ut.visible=Rt>0&&E<1,ut.position.set(hn(X+$*.72)+(1-Rt)*3.2+E*2,Tn(k+at*.55)-(1-Rt)*2.4-E*2,.26-x*.07+(1-Rt)*1.6),ut.rotation.set(-.12,.25,0),Z.o.position.z-=x*.055;let G=rl((C-5.98)/.2)*(1-Vn((C-6.4)/.2));St.visible=ht.visible=G>.01,St.scale.setScalar(Math.max(.001,G)),St.position.set(hn(X+$)+1.62*G,Tn(k)+.72*G+Math.sin(Nt*1.3)*.03,.2+.75*G),St.rotation.set(-.04,-.16*G,0),ht.position.set(St.position.x+.05,St.position.y-.12,.14),ht.scale.setScalar(Math.max(.001,G)),ht.material.opacity=.42*G;let it=rl((C-6.44)/.42),Q=xt?[3.15,-.42,1.55]:[2.35,-.55,1.7];$t.visible=C>6.44,$t.position.set(Q[0]+(1-it)*.8,Q[1]-(1-it)*5.4,Q[2]),$t.rotation.set(0,-.2+(1-it)*-1.3,(1-it)*.2),$t.updateMatrix(),tt.forEach(j=>{let q=Vn((C-6.62-j.k*.06)/.24);j.o.visible=C>6.6,nt.set(0,j.y,.006+j.k*4e-4).applyMatrix4($t.matrix);let J=Math.sin(q*Math.PI)*.9;j.o.position.set(wi(j.de.x,nt.x,q),wi(j.de.y,nt.y,q),wi(j.de.z,nt.z,q)+J),j.o.rotation.set(0,$t.rotation.y*q,0),j.o.scale.setScalar(wi(j.e,1,q)),j.o.material.opacity=Zi(q*4)});let ft=xt?[[-5.35,.55,-1.3,.34],[-8.5,-.2,.3,.55],[5.95,1.15,-1.5,-.34],[8.7,-.3,.3,-.55]]:[[-2.3,3.75,-2,.22],[2.3,3.75,-2.2,-.22],[0,6.1,-3.4,0]];dt.forEach((j,q)=>{if(!ft[q]||!jt[xu[q]])return void(j.visible=!1);let J=rl((C-7.36-q*.07)/.4),[mt,Lt,L,K]=ft[q];j.visible=C>7.36+q*.07,j.position.set(mt*wi(.55,1,J),Lt-(1-J)*6+Math.sin(Nt*.8+q*1.7)*.05,L-(1-J)*2),j.rotation.set((1-J)*-1,K,0)})}let It=C=>C?[[-.62,-1.15,0,.1,8.6,5.4],[-.38,-.98,0,.1,7.6,4.4],[.34,-.72,0,0,7.4,4.9],[-.3,-.36,0,.15,7.2,5],[.36,-.16,.3,0,7.4,5.2],[.26,-.1,-.5,-.1,6.6,4.8],[-.2,-.05,.05,-.1,7,4.9],[-.16,-.04,.55,-.1,8.3,5.2],[0,0,.1,.05,20.6,5.7]]:[[-.5,-1.1,0,.1,7.6,5.2],[-.3,-.95,0,.1,7,4.4],[.28,-.7,0,0,7,4.9],[-.24,-.34,0,.1,6.9,5],[.28,-.16,.1,0,7,5],[.2,-.08,-.9,-.3,5.3,4.4],[-.16,-.04,-.45,-.5,5.4,4.2],[-.1,-.02,.3,-.2,7.4,5.4],[0,0,0,1.2,8,12.4]],Zt=[[.12,1.3],[.74,.8],[1.9,.9],[2.8,.7],[3.92,1],[4.96,.6],[5.96,1.5],[6.86,1],[7.7,1]],jt={};async function ie(C){let Nt=await Promise.all(Object.entries(C).map(async([xt,Pt])=>(_(xt).image=await createImageBitmap(Pt,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),_(xt).needsUpdate=!0,xt)));return Nt.forEach(xt=>jt[xt]=1),Nt.map(_)}return{raiz:t,palco:e,anda:Ot,VISTA:It,TOQUES:Zt,carrega:ie}}var Ji=12,ks=Math.PI*2,Hn=(i,t,e)=>i+(t-i)*e,$i=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),ni=46,ol=40,kc=-ni/2+.5,Vc=-31.5,ll=["M20 4H4a1.6 1.6 0 0 0-1.6 1.6v9.8A1.6 1.6 0 0 0 4 17h3v4l5-4h8a1.6 1.6 0 0 0 1.6-1.6V5.600A1.6 1.6 0 0 0 20 4Z M7.500 9h9 M7.500 12.500h5.500","M4.500 5h15A1.500 1.500 0 0 1 21 6.500v13a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 19.500v-13A1.500 1.500 0 0 1 4.500 5Z M3 10h18 M8 2.500v4 M16 2.500v4 M9 15.500l2.200 2.200 4-4.200","M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15Z M10 21.200a2.200 2.200 0 0 0 4 0","M12 20.500S3 15.300 3 9.200A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 2.200c0 6.100-9 11.300-9 11.300Z","M4 20.500V12 M9.300 20.500V7 M14.600 20.500v-6 M20 20.500V3.500","M12 2.500v19 M16.800 6.500c-1-1.500-2.700-2.200-4.800-2.200-2.700 0-4.700 1.400-4.700 3.700 0 5.200 9.800 2.600 9.800 7.900 0 2.500-2.200 3.900-5.100 3.900-2.400 0-4.300-.9-5.300-2.600","M12 3l2.800 5.900 6.400.8-4.700 4.400 1.200 6.400L12 17.400l-5.700 3.100 1.200-6.400L2.800 9.700l6.400-.8Z","M6 2.800h8.500L19 7.300v13.900H6Z M14 3v5h5 M9 12.500h7 M9 16.500h5"];function Z1(){let i=ll.length,t=256,e=Hr(t*i,t),n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e.width,t),n.strokeStyle="#fff",n.lineCap=n.lineJoin="round",n.lineWidth=1.7,ll.forEach((r,a)=>{n.save(),n.translate(a*t+t*.5,t*.5),n.scale(t*.56/24,t*.56/24),n.translate(-12,-12),n.stroke(new Path2D(r)),n.restore()});let s=new di(e);return s.anisotropy=8,s.minFilter=cn,s.magFilter=Ae,s}function Su(){let i=Hr(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,.4)"),e.addColorStop(.25,"rgba(255,255,255,.2)"),e.addColorStop(.6,"rgba(255,255,255,.045)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new di(i)}var Hc=[[[14,37],[14,31],[21,31],[21,27],[30,27],[30,34],[25,34],[25,37]],[[27,30],[38,30],[38,22],[33,22],[33,18],[27,18]],[[3,32],[11,32],[11,24],[17,24],[17,19],[6,19],[6,26],[3,26]],[[18,22],[24,22],[24,12],[15,12],[15,16],[18,16]],[[29,15],[41,15],[41,8],[35,8],[35,11],[29,11]],[[32,38],[43,38],[43,33],[36,33],[36,36],[32,36]]].map(i=>{let t=[];return i.forEach((e,n)=>{let s=i[(n+1)%i.length],r=[Math.sign(s[0]-e[0]),Math.sign(s[1]-e[1])],a=Math.abs(s[0]-e[0])+Math.abs(s[1]-e[1]);for(let o=0;o<a;o++)t.push([e[0]+r[0]*o,e[1]+r[1]*o])}),t});function J1(i,t,e,n){let s=[],r=[],a=[],o=[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]],l=[];o.forEach(([f,_,y])=>{for(let p=0;p<3;p++){let g=(y+p/2)*Math.PI/2;l.push([f,_,Math.cos(g),Math.sin(g)])}});let c=l.length;[[0,-t/2,0],[0,t/2-n,0],[1,0,.5],[1,0,1]].forEach(([f,_,y],p)=>l.forEach(([g,S,A,w])=>{let T=y*Math.PI/2,v=e-(p>1?n*(1-Math.cos(T)):0),m=p>1?t/2-n+n*Math.sin(T):_,M=i/2-e;s.push(g*M+A*v,m,S*M+w*v),r.push(A*Math.cos(T),Math.sin(T),w*Math.cos(T))}));for(let f=0;f<3;f++)for(let _=0;_<c;_++){let y=f*c+_,p=f*c+(_+1)%c;a.push(y,y+c,p,p,y+c,p+c)}let d=s.length/3;s.push(0,t/2,0),r.push(0,1,0);for(let f=0;f<c;f++)a.push(3*c+f,d,3*c+(f+1)%c);let u=new Le;return u.setAttribute("position",new he(s,3)),u.setAttribute("normal",new he(r,3)),u.setIndex(a),u}function $1(i){let t=new Oi;t.environment=i,t.fog=new ar(723724,.043);let e=new Oe(38,1.6,.1,90),n=ni*ol,s=J1(.93,2.4,.12,.09),r=new de,a=new Un(new Float32Array(n),1),o=new Un(new Float32Array(n).fill(-1),1),l=new Un(new Float32Array(n),1);a.setUsage(35048),s.setAttribute("aAceso",a),s.setAttribute("aIcone",o),s.setAttribute("aSorte",l);let c={uT:{value:0},uAtlas:{value:Z1()},uMouse:{value:new st(99,99)},uToque:{value:0},uN:{value:ll.length},uForca:{value:1}},h=new ze({color:855310,roughness:.27,metalness:.35,envMapIntensity:1.25});h.onBeforeCompile=v=>{Object.assign(v.uniforms,c),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
      attribute float aAceso, aIcone, aSorte; uniform float uT, uToque; uniform vec2 uMouse; varying float vAceso, vIcone, vCima, vSorte, vFundo; varying vec2 vTopo;
      float onda(vec2 c) { float w = uT * ${(ks/Ji).toFixed(6)};
        float h = sin(c.x * .34 + c.y * .22 - w * 2.) * .36 + sin(c.x * -.19 + c.y * .41 - w * 3.) * .27 + sin(c.x * .62 - c.y * .13 + w * 4.) * .1;
        float d = distance(c, uMouse); return h + uToque * (exp(-d * d * .11) * .75 + sin(d * 1.7 - uT * 6.) * .16 * exp(-d * .28)); }`).replace("#include <beginnormal_vertex>",`vec2 cel = instanceMatrix[3].xz; float h0 = onda(cel); vec2 gr = vec2(onda(cel + vec2(.5, 0.)) - onda(cel - vec2(.5, 0.)), onda(cel + vec2(0., .5)) - onda(cel - vec2(0., .5))) * .8 + (aSorte - .5) * vec2(.05, .04);
      vec3 objectNormal = normalize(normal + vec3(-gr.x, 0., -gr.y) * normal.y + vec3(0., dot(gr, normal.xz), 0.));`).replace("#include <begin_vertex>",`vec3 transformed = position; transformed.y += h0 + dot(gr, position.xz) + aAceso * .3 + step(0., aIcone) * .16 + (aSorte - .5) * .1;
      vAceso = aAceso; vIcone = aIcone; vSorte = aSorte; vCima = smoothstep(.6, .95, normal.y); vFundo = smoothstep(.1, 1.2, position.y); vTopo = position.xz / .93 + .5;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
      varying float vAceso, vIcone, vCima, vSorte, vFundo; varying vec2 vTopo; uniform sampler2D uAtlas; uniform float uN, uForca;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor += (vSorte - .5) * .16;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float traco = vIcone >= 0. ? texture2D(uAtlas, vec2((vIcone + clamp(vTopo.x, .01, .99)) / uN, 1. - vTopo.y)).r * vCima : 0.;
      float ac = vAceso * vAceso; vec3 luzTecla = vec3(ac * uForca * (.3 * vFundo * vFundo + 2.1 * vCima));
      float ligada = smoothstep(.02, .22, ac); totalEmissiveRadiance += mix(luzTecla, vec3(0.), traco * ligada) + vec3(traco * .2 * uForca * (1. - ligada));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.), traco * ligada);`)};let d=new hr(s,h,n);d.frustumCulled=!1;let u=7,f=()=>(u=u*16807%2147483647)/2147483647;for(let v=0;v<ol;v++)for(let m=0;m<ni;m++)r.makeTranslation(kc+m,-1.2,Vc+v),d.setMatrixAt(v*ni+m,r),l.array[v*ni+m]=f();let _=0;Hc.forEach(v=>{for(let m=3;m<v.length-2;m+=7)o.array[v[m][1]*ni+v[m][0]]=_++*3%ll.length}),t.add(d);let y=new vi(16777215,.5);y.position.set(-6,5,4),t.add(y);let p=Su(),g=Hc.map(()=>{let v=new lr(new As({map:p,blending:Ir,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.8}));return v.scale.setScalar(6),t.add(v),v}),S=new we(new Sn(150,30),new Ze({map:Su(),transparent:!0,opacity:.5,depthWrite:!1,fog:!1,toneMapped:!1}));S.position.set(8,-1,-46),S.renderOrder=-1,t.add(S);let A=(v,m,M)=>{if(v<0||m<0||v>=ni||m>=ol)return;let P=m*ni+v;a.array[P]=Math.min(1,Math.max(a.array[P],M))},w=[];function T(v){c.uT.value=v,a.array.fill(0);for(let m=w.length-1;m>=0;m--){let M=w[m],P=v-M.t;if(P>1.9||P<0){w.splice(m,1);continue}let R=P*9,I=M.f*(1-P/1.9)**1.5;for(let F=0;F<ol;F++)for(let N=0;N<ni;N++){let O=Math.hypot(kc+N-M.x,Vc+F-M.z)-R;O>-2.6&&O<.9&&A(N,F,I*(O>0?1-O/.9:Math.exp(O*1.1)))}}Hc.forEach((m,M)=>{let P=m.length,R=(v/Ji+M*.37)%1*P,I=Math.floor(R),F=R-I;for(let z=0;z<15;z++){let V=z+F,B=z===0?$i(F*1.6):Math.exp(-V*.2)*$i((15-V)/4),[X,k]=m[(I-z+P)%P];A(X,k,B),B>.5&&(A(X+1,k,B*.22),A(X-1,k,B*.22),A(X,k+1,B*.22),A(X,k-1,B*.22))}let N=m[I%P],O=m[(I+1)%P];g[M].position.set(kc+Hn(N[0],O[0],F),.9,Vc+Hn(N[1],O[1],F))}),a.needsUpdate=!0}return{cena:t,cam:e,anda:T,u:c,halo:g,ondas:w}}var bu={inicio:[[-1.5,4.4,11.5],[2.5,.6,-5]],projetos:[[5,5.4,10.5],[-1.5,.2,-5]],automacoes:[[0,3.4,11.5],[3,1.6,-6]],sites:[[-6,4.8,9.5],[2,.5,-6]],como:[[2,7.6,9.5],[1.5,0,-2.5]],sobre:[[0,3,12],[2.5,1.7,-6]],geral:[[-3,4,11],[3,1,-6]]},wu=[[1,13,5],[1,0,-1.5]];async function K1(i){let t=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),e=performance.now()+3e3;for(i.flush();t&&performance.now()<e&&i.clientWaitSync(t,0,0)===i.TIMEOUT_EXPIRED;)await new Promise(s=>setTimeout(s,8));i.deleteSync(t)}var j1=21e5,Q1=34e5;async function Tu(i,t,e){let n=new Bs({canvas:i,context:sl(i,!1,t.forca),antialias:!0});n.outputColorSpace=Ie,n.toneMapping=Wi,n.setClearColor(723724);let s=await il("mundo",n),r=$1(s),a=r.cam,o=new Pr,l=new rn(new D(0,1,0),0),c=new st,h=new D,d=Math.min(t.dpr,1.5),u=2,f=0,_=!1,y=0,p=!1,g=-9,S=t.w,A=t.h,w=t.y||0,T=t.alt||0,v=t.tomada,m=t.ver!==!1,M=!0,P=!1,R=t.monta?Mu(s):null,I={p:t.monta?t.monta[0]:0,s:t.monta?t.monta[1]:0,ap:t.monta?t.monta[0]:0,as:t.monta?t.monta[1]:0},F=new D,N=new D,O=new D,z=new D;R&&r.cena.add(R.raiz);let V={x:0,y:0,ax:0,ay:0},B={p:null,a:new D},X=new D,k=new D,$=new st(99,99);function at(){!S||!A||(n.setPixelRatio(Math.min(d,Math.sqrt((t.monta?Q1:j1)/(S*A)))),n.setSize(S,A,!1),a.aspect=S/A,a.fov=a.aspect<.8?50:38,a.updateProjectionMatrix())}let _t=()=>1-$i((I.p-.04)/.66);function Gt(nt){let rt=Math.min(1,nt*7),Ot=I.p;I.p+=(I.ap-I.p)*rt,I.s+=(I.as-I.s)*Math.min(1,nt*16),Math.abs(I.ap-I.p)<4e-4&&(I.p=I.ap),nt>0&&nt<.2&&R.TOQUES.forEach(([ft,j])=>{Ot<ft&&I.p>=ft&&r.ondas.push({t:u,x:R.raiz.position.x,z:R.raiz.position.z+1,f:j})});let It=I.p,Zt=a.aspect>=.95,jt=R.VISTA(Zt),ie=Math.min(yu-1,Math.floor(It)),C=$i((It-ie-.08)/.84),Nt=jt[ie],xt=jt[ie+1],Pt=Nt.map((ft,j)=>Hn(ft,xt[j],C)),et=$i(It-7),Ht=I.s;if(R.raiz.visible=Ht<1.25,!R.raiz.visible)return a.clearViewOffset(),1;let vt=Zt?[Hn(.41,.03,et),.975,Hn(.12,.1,et),Hn(.93,.7,et)]:[.04,.96,.1,Hn(.6,.66,et)],Rt=Math.tan(a.fov*Math.PI/360),E=Math.max(Pt[4]/(2*Rt*a.aspect*(vt[1]-vt[0])),Pt[5]/(2*Rt*(vt[3]-vt[2]))),x=.13+Math.sin(It*.8)*.03,G=Math.sin(It*.75)*.1;R.raiz.position.set(1.5,2.9,Math.min(-.5,8.6-E)),R.palco.rotation.set(Pt[1]-V.y*.05,Pt[0]+V.x*.1+Math.sin(u*ks/Ji)*.015,0,"YXZ"),R.anda(It,u,Zt),F.set(Pt[2],Pt[3],0).add(R.raiz.position),N.set(Math.sin(G)*Math.cos(x),Math.sin(x),Math.cos(G)*Math.cos(x)),X.copy(F).addScaledVector(N,E),k.copy(F);let it=$i(Ht/1.1),Q=(1-it)*(1-_t());return a.setViewOffset(S,A,(.5-(vt[0]+vt[1])/2)*S*Q,(.5-(vt[2]+vt[3])/2)*A*Q,S,A),R.raiz.position.y+=Ht*E*Rt*2.1,it}let Z=new D,ut=new D;function St(nt){let rt=1;R&&(V.x+=(V.ax-V.x)*Math.min(1,nt*3),V.y+=(V.ay-V.y)*Math.min(1,nt*3),rt=Gt(nt),Z.copy(X),ut.copy(k));let Ot=R?1:$i(w/(A*1.25)),It=T>A?Math.min(1,w/(T-A)):0,[Zt,jt]=bu[v]||bu.geral,ie=a.aspect<.8;V.x+=(V.ax-V.x)*Math.min(1,nt*3),V.y+=(V.ay-V.y)*Math.min(1,nt*3);let C=(Ht,vt,Rt,E)=>Ht.set(...[0,1,2].map(x=>Hn(ie&&x===0?vt[0]*.35:vt[x],Rt[x],E)));C(X,Zt,wu[0],Ot),C(k,jt,wu[1],Ot),X.z-=It*Ot*17,k.z-=It*Ot*17,X.x+=V.x*1.5+Math.sin(u*ks/Ji)*.35,X.y+=-V.y*.6+Math.sin(u*ks/Ji+1)*.18,k.x+=V.x*.4;let Nt=R?_t():0;Nt&&(C(O,Zt,Zt,0),C(z,jt,jt,0),O.x+=V.x*1.5+Math.sin(u*ks/Ji)*.35,O.y+=-V.y*.6+Math.sin(u*ks/Ji+1)*.18,z.x+=V.x*.4,Z.lerp(O,Nt),ut.lerp(z,Nt)),R&&rt<1&&(X.lerpVectors(Z,X,rt),k.lerpVectors(ut,k,rt),rt===0&&(B.p?B.p.copy(X):B.p=X.clone(),B.a.copy(k))),B.p||(B.p=X.clone(),B.a.copy(k));let xt=Math.min(1,nt*5);B.p.lerp(X,xt),B.a.lerp(k,xt),a.position.copy(B.p),a.lookAt(B.a);let Pt=R?rt:Ot;r.u.uForca.value=Hn(1,.3,Pt),r.halo.forEach(Ht=>Ht.material.opacity=R?Math.max(.16*Pt,.8*Nt):Hn(.8,.16,Pt));let et=p&&u-g<2.2?1:0;r.u.uToque.value+=(et-r.u.uToque.value)*Math.min(1,nt*2.6),p&&(o.setFromCamera(c,a),o.ray.intersectPlane(l,h)&&($.x>90&&$.set(h.x,h.z),$.x+=(h.x-$.x)*Math.min(1,nt*7),$.y+=(h.z-$.y)*Math.min(1,nt*7),r.u.uMouse.value.copy($)))}let ht=nt=>{St(nt),r.anda(u),n.render(r.cena,a)},ot=0,bt=0,$t=0;function kt(nt){if(!_||(y=requestAnimationFrame(kt),nt-f<10))return;let rt=Math.min(.1,(nt-f)/1e3);if(f=nt,u+=rt,ht(rt),t.forca!==!0&&$t<3&&rt>0&&++bt>6){ot+=rt;let Ot=bt-6;if(Ot===10&&ot/Ot>.07)return tt();if(Ot===30){let It=ot/Ot;if(ot=bt=0,It>.034){if(++$t===3)return tt();d=$t===1?Math.min(d,1):.7,at()}else $t=Math.max(0,$t-1)}}}let Kt=()=>{_||!m||!M||!P||(_=!0,f=performance.now(),bt=ot=0,y=requestAnimationFrame(kt))},ee=()=>{_=!1,cancelAnimationFrame(y)};function tt(){M&&(M=!1,ee(),n.dispose(),e({parou:1}))}i.addEventListener("webglcontextlost",nt=>{nt.preventDefault(),tt()});let pt={mede([nt,rt]){S=nt,A=rt,at(),P&&ht(0)},rola([nt,rt]){w=nt,T=rt},ver(nt){m=nt,nt?Kt():ee()},andamento([nt,rt]){I.ap=nt,I.as=rt},async outros(nt){R&&(await R.carrega(nt)).forEach(rt=>M&&n.initTexture(rt))},ponto([nt,rt,Ot]){c.set(nt,rt),p=!0,g=u,Ot||(V.ax=nt,V.ay=-rt)},tomada(nt){v=nt},quadro(nt){ee(),u=nt,B.p=null,I.p=I.ap,I.s=I.as,ht(1)},para:ee,liga:Kt,solta:tt,estado:()=>({t:u,rodando:_,toque:r.u.uToque.value,cam:a.position.toArray(),pontos:n.getPixelRatio(),tomada:v})},dt=[];return R&&(dt=await R.carrega(t.pecas),R.raiz.visible=!0,R.raiz.traverse(nt=>nt.visible=!0)),!M||(at(),await n.compileAsync(r.cena,a),!M)||(dt.forEach(nt=>n.initTexture(nt)),P=!0,ht(1),await K1(n.getContext()),!M)||(e({pronto:1}),Kt()),pt}var t_=new Float64Array(1),R2=new Int32Array(t_.buffer);function Au(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let T=0;T<r;T++)a[3*T+0]=s.getX(T),a[3*T+1]=s.getY(T),a[3*T+2]=s.getZ(T)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){let v=9*T,m=a[v+0],M=a[v+1],P=a[v+2],R=a[v+3],I=a[v+4],F=a[v+5],N=a[v+6],O=a[v+7],z=a[v+8],V=N-R,B=O-I,X=z-F,k=m-R,$=M-I,at=P-F,_t=B*at-X*$,Gt=X*k-V*at,Z=V*$-B*k,ut=1/(Math.sqrt(_t*_t+Gt*Gt+Z*Z)||1);h[3*T+0]=_t*ut,h[3*T+1]=Gt*ut,h[3*T+2]=Z*ut}let d=new Int32Array(r),u=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let _=f-1,y=new Int32Array(f),p=0;for(let T=0;T<r;T++){let v=3*T,m=Math.trunc(a[v+0]*l),M=Math.trunc(a[v+1]*l),P=Math.trunc(a[v+2]*l),R=(Math.imul(m,73856093)^Math.imul(M,19349663)^Math.imul(P,83492791))&_;for(;;){let I=y[R];if(I===0){let N=3*p;u[N+0]=m,u[N+1]=M,u[N+2]=P,y[R]=p+1,d[T]=p++;break}let F=3*(I-1);if(u[F+0]===m&&u[F+1]===M&&u[F+2]===P){d[T]=I-1;break}R=R+1&_}}let g=new Int32Array(p+1);for(let T=0;T<r;T++)g[d[T]+1]++;for(let T=0;T<p;T++)g[T+1]+=g[T];let S=new Int32Array(r),A=g.slice(0,p);for(let T=0;T<c;T++){let v=3*T;S[A[d[v+0]]++]=T,S[A[d[v+1]]++]=T,S[A[d[v+2]]++]=T}let w=new Float32Array(r*3);for(let T=0;T<c;T++){let v=3*T,m=h[v+0],M=h[v+1],P=h[v+2];for(let R=0;R<3;R++){let I=v+R,F=d[I],N=0,O=0,z=0;for(let B=g[F],X=g[F+1];B<X;B++){let k=3*S[B],$=h[k+0],at=h[k+1],_t=h[k+2];m*$+M*at+P*_t>o&&(N+=$,O+=at,z+=_t)}let V=1/(Math.sqrt(N*N+O*O+z*z)||1);w[3*I+0]=N*V,w[3*I+1]=O*V,w[3*I+2]=z*V}}return n.setAttribute("normal",new $e(w,3,!1)),n}var Eu={G:{av:.762,fora:[[[.528,.48],[.523,.4885],[.5175,.4965],[.5114,.5039],[.5049,.5109],[.4978,.5173],[.4902,.5232],[.4821,.5286],[.4735,.5335],[.4644,.5378],[.455,.5416],[.4451,.5448],[.4349,.5474],[.4242,.5494],[.4132,.5508],[.4018,.5517],[.39,.552],[.3698,.5511],[.3506,.5486],[.3324,.5443],[.3152,.5384],[.2991,.5307],[.2841,.5213],[.27,.5103],[.257,.4975],[.2453,.4833],[.2351,.468],[.2265,.4515],[.2195,.4339],[.214,.4151],[.2101,.3952],[.2078,.3742],[.207,.352],[.2078,.3284],[.2103,.3062],[.2144,.2852],[.2201,.2656],[.2275,.2474],[.2365,.2304],[.2472,.2148],[.2595,.2005],[.2732,.1877],[.2882,.1767],[.3044,.1673],[.3219,.1596],[.3406,.1537],[.3605,.1494],[.3816,.1469],[.404,.146],[.4194,.1465],[.4343,.148],[.4485,.1505],[.4621,.154],[.4751,.1585],[.4875,.164],[.4993,.1705],[.5105,.178],[.521,.1864],[.5308,.1958],[.5398,.2059],[.5481,.217],[.5557,.2289],[.5625,.2417],[.5686,.2554],[.574,.27],[.357,.27],[.357,.396],[.729,.396],[.729,.237],[.7238,.2211],[.7178,.2056],[.711,.1903],[.7034,.1752],[.6949,.1605],[.6856,.1461],[.6755,.1319],[.6645,.118],[.6527,.1046],[.6402,.0918],[.6269,.0797],[.6129,.0683],[.5981,.0575],[.5825,.0473],[.5661,.0378],[.549,.029],[.5312,.021],[.5129,.0141],[.494,.0083],[.4745,.0035],[.4545,-2e-4],[.4339,-.0029],[.4127,-.0045],[.391,-.005],[.3654,-.0043],[.3404,-.0022],[.3162,.0014],[.2926,.0064],[.2698,.0128],[.2477,.0206],[.2262,.0298],[.2055,.0405],[.1857,.0524],[.167,.0655],[.1494,.0796],[.133,.0949],[.1177,.1112],[.1035,.1287],[.0904,.1473],[.0785,.167],[.0678,.1876],[.0586,.2089],[.0508,.231],[.0444,.2537],[.0394,.2772],[.0358,.3014],[.0337,.3264],[.033,.352],[.0337,.3776],[.0358,.4026],[.0394,.4268],[.0444,.4504],[.0508,.4732],[.0586,.4953],[.0678,.5168],[.0785,.5375],[.0904,.5573],[.1035,.576],[.1176,.5936],[.1329,.61],[.1492,.6253],[.1667,.6395],[.1853,.6526],[.205,.6645],[.2256,.6752],[.2469,.6844],[.269,.6922],[.2918,.6986],[.3152,.7036],[.3394,.7072],[.3644,.7093],[.39,.71],[.4209,.709],[.4505,.7062],[.4789,.7014],[.5061,.6947],[.5321,.6862],[.5568,.6757],[.5803,.6633],[.6025,.649],[.6232,.633],[.6421,.6156],[.6591,.5966],[.6744,.5763],[.6878,.5544],[.6993,.5311],[.7091,.5063],[.717,.48]]],furo:[]},B:{av:.659,fora:[[[.622,.191],[.621,.1696],[.6182,.1493],[.6134,.1301],[.6066,.1121],[.598,.0953],[.5874,.0795],[.5749,.0649],[.5605,.0515],[.5444,.0394],[.5267,.029],[.5076,.0201],[.4869,.0129],[.4647,.0072],[.441,.0032],[.4157,8e-4],[.389,0],[.062,0],[.062,.702],[.378,.702],[.404,.7012],[.4286,.6989],[.4517,.6951],[.4734,.6897],[.4936,.6829],[.5123,.6744],[.5296,.6645],[.5455,.653],[.5597,.6402],[.572,.6263],[.5824,.6113],[.5909,.5952],[.5975,.5781],[.6022,.5598],[.6051,.5405],[.606,.52],[.6055,.5048],[.604,.4903],[.6014,.4765],[.5979,.4632],[.5933,.4507],[.5877,.4388],[.5811,.4276],[.5735,.417],[.565,.4071],[.5559,.3981],[.5461,.3898],[.5356,.3822],[.5245,.3755],[.5127,.3696],[.5002,.3644],[.487,.36],[.5019,.3562],[.516,.3513],[.5294,.3454],[.542,.3384],[.5539,.3303],[.565,.3211],[.5754,.3108],[.585,.2995],[.5937,.2874],[.6012,.2749],[.6075,.262],[.6128,.2486],[.6168,.2349],[.6197,.2207],[.6214,.206]]],furo:[[[.449,.214],[.4486,.223],[.4475,.2315],[.4456,.2395],[.4429,.247],[.4394,.254],[.4352,.2605],[.4302,.2665],[.4245,.272],[.4181,.2769],[.4111,.2812],[.4035,.2848],[.3954,.2878],[.3866,.29],[.3773,.2917],[.3675,.2927],[.357,.293],[.233,.293],[.233,.138],[.359,.138],[.3694,.1383],[.3793,.1392],[.3885,.1407],[.3971,.1429],[.4051,.1456],[.4125,.149],[.4193,.1529],[.4255,.1575],[.431,.1626],[.4358,.1683],[.4398,.1746],[.4431,.1814],[.4457,.1887],[.4475,.1966],[.4486,.205]],[[.233,.418],[.345,.418],[.3552,.4183],[.3648,.4192],[.3738,.4206],[.3821,.4226],[.3899,.4252],[.397,.4284],[.4036,.4322],[.4095,.4365],[.4148,.4414],[.4193,.4468],[.4232,.4528],[.4264,.4594],[.4288,.4665],[.4306,.4741],[.4316,.4823],[.432,.491],[.4316,.4997],[.4306,.5079],[.4288,.5156],[.4264,.5228],[.4232,.5294],[.4193,.5354],[.4148,.541],[.4095,.546],[.4036,.5505],[.397,.5543],[.3899,.5576],[.3821,.5603],[.3738,.5623],[.3648,.5638],[.3552,.5647],[.345,.565],[.233,.565]]]},R:{av:.652,fora:[[[.42,0],[.274,.265],[.233,.265],[.233,0],[.062,0],[.062,.702],[.349,.702],[.3694,.7015],[.389,.7002],[.4078,.6979],[.4259,.6947],[.4432,.6907],[.4597,.6857],[.4755,.6798],[.4905,.673],[.5047,.6654],[.5179,.6572],[.5302,.6482],[.5416,.6386],[.5521,.6284],[.5617,.6174],[.5703,.6058],[.578,.5935],[.5848,.5807],[.5907,.5675],[.5957,.554],[.5998,.5401],[.6029,.5259],[.6052,.5113],[.6065,.4963],[.607,.481],[.6064,.4637],[.6045,.4469],[.6014,.4306],[.5971,.4148],[.5916,.3994],[.5848,.3844],[.5768,.37],[.5675,.356],[.557,.3427],[.5454,.3305],[.5326,.3192],[.5186,.309],[.5035,.2998],[.4872,.2915],[.4697,.2843],[.451,.278],[.613,0]]],furo:[[[.233,.386],[.339,.386],[.3504,.3864],[.361,.3874],[.3709,.3892],[.3801,.3917],[.3886,.395],[.3963,.3989],[.4033,.4036],[.4095,.409],[.415,.415],[.4198,.4217],[.4238,.4289],[.4271,.4368],[.4297,.4452],[.4315,.4542],[.4326,.4638],[.433,.474],[.4326,.4837],[.4315,.4929],[.4297,.5016],[.4271,.5098],[.4238,.5174],[.4198,.5244],[.415,.531],[.4095,.537],[.4033,.5424],[.3963,.5471],[.3886,.551],[.3801,.5543],[.3709,.5568],[.361,.5586],[.3504,.5596],[.339,.56],[.233,.56]]]},$:{av:.658,fora:[[[.349,-.006],[.349,-.087],[.285,-.087],[.285,-.005],[.2591,-.002],[.2346,.0023],[.2113,.0081],[.1893,.0154],[.1685,.024],[.1491,.0341],[.1309,.0456],[.114,.0585],[.0987,.0727],[.0853,.0882],[.0738,.1049],[.0643,.1229],[.0566,.1421],[.0508,.1625],[.047,.1841],[.045,.207],[.227,.207],[.2292,.1927],[.2329,.1797],[.238,.168],[.2445,.1578],[.2525,.1488],[.2619,.1412],[.2727,.1349],[.285,.13],[.285,.288],[.266,.293],[.248,.2979],[.2309,.3029],[.2149,.3078],[.1998,.3126],[.1857,.3174],[.1726,.3222],[.1605,.327],[.1491,.3321],[.138,.3379],[.1272,.3445],[.1169,.3518],[.1069,.3597],[.0972,.3684],[.0879,.3779],[.079,.388],[.0708,.399],[.0637,.4109],[.0577,.4239],[.0527,.4377],[.0489,.4526],[.0462,.4684],[.0445,.4852],[.044,.503],[.0451,.5252],[.0482,.5463],[.0535,.5662],[.0609,.585],[.0704,.6027],[.082,.6192],[.0957,.6347],[.1115,.649],[.129,.662],[.1477,.6735],[.1675,.6835],[.1886,.692],[.2109,.699],[.2344,.7045],[.2591,.7085],[.285,.711],[.285,.792],[.349,.792],[.349,.711],[.3746,.7083],[.3987,.7042],[.4216,.6987],[.443,.6917],[.4631,.6834],[.4818,.6737],[.4991,.6625],[.515,.65],[.5294,.6361],[.5421,.6209],[.5532,.6045],[.5625,.5867],[.5702,.5677],[.5761,.5474],[.5804,.5259],[.583,.503],[.4,.503],[.3979,.5159],[.3946,.5276],[.39,.5382],[.3842,.5475],[.3773,.5557],[.3691,.5626],[.3596,.5684],[.349,.573],[.349,.418],[.3692,.4123],[.3881,.4068],[.4059,.4015],[.4225,.3962],[.4379,.3912],[.4521,.3863],[.4652,.3816],[.477,.377],[.4881,.3721],[.4989,.3665],[.5094,.3602],[.5196,.3531],[.5295,.3453],[.5392,.3368],[.5485,.3275],[.5575,.3175],[.5658,.3066],[.573,.2948],[.5791,.2821],[.5841,.2684],[.588,.2537],[.5908,.2381],[.5924,.2215],[.593,.204],[.5926,.1904],[.5912,.177],[.589,.1639],[.5859,.1511],[.5819,.1386],[.577,.1263],[.5712,.1143],[.5645,.1025],[.557,.0911],[.5486,.0803],[.5393,.07],[.5292,.0602],[.5183,.051],[.5066,.0423],[.494,.0341],[.4805,.0265],[.4663,.0195],[.4515,.0134],[.436,.0081],[.4199,.0036],[.4031,-0],[.3857,-.0028],[.3677,-.0048]]],furo:[[[.414,.198],[.4137,.2044],[.413,.2104],[.4117,.2162],[.4099,.2216],[.4076,.2268],[.4047,.2317],[.4014,.2362],[.3975,.2405],[.3931,.2446],[.3883,.2485],[.3829,.2522],[.3771,.2559],[.3708,.2594],[.364,.2627],[.3568,.2659],[.349,.269],[.349,.127],[.3563,.1285],[.3632,.1304],[.3697,.1327],[.3759,.1355],[.3816,.1387],[.387,.1424],[.3919,.1465],[.3965,.151],[.4006,.1559],[.4042,.1611],[.4072,.1665],[.4096,.1722],[.4115,.1783],[.4129,.1846],[.4137,.1911]],[[.285,.439],[.285,.578],[.2782,.5766],[.2717,.5748],[.2657,.5726],[.26,.5701],[.2547,.5673],[.2497,.564],[.2452,.5604],[.241,.5565],[.2372,.5522],[.234,.5475],[.2313,.5424],[.229,.5369],[.2273,.531],[.226,.5247],[.2253,.5181],[.225,.511],[.2252,.5049],[.226,.499],[.2272,.4934],[.2289,.488],[.2311,.4829],[.2337,.478],[.2369,.4734],[.2405,.469],[.2446,.4648],[.2491,.4607],[.254,.4568],[.2594,.453],[.2651,.4493],[.2713,.4457],[.278,.4423]]]},"?":{av:.538,fora:[[[.503,.527],[.502,.5041],[.4992,.4826],[.4944,.4623],[.4876,.4434],[.479,.4257],[.4684,.4093],[.4559,.3943],[.4415,.3805],[.4255,.3682],[.4083,.3575],[.3898,.3484],[.3701,.3409],[.3492,.335],[.327,.3307],[.3036,.3281],[.279,.327],[.274,.252],[.124,.252],[.119,.438],[.179,.438],[.1977,.4383],[.2152,.4392],[.2316,.4407],[.2469,.4427],[.261,.4454],[.274,.4487],[.2858,.4525],[.2965,.457],[.306,.4622],[.3142,.4684],[.3212,.4756],[.3269,.4838],[.3313,.4929],[.3345,.5029],[.3364,.514],[.337,.526],[.3367,.5345],[.3358,.5426],[.3343,.5501],[.3322,.5573],[.3296,.5639],[.3263,.5701],[.3225,.5758],[.318,.581],[.313,.5857],[.3076,.5897],[.3016,.5932],[.2953,.596],[.2884,.5982],[.2811,.5998],[.2733,.6007],[.265,.601],[.2562,.6007],[.248,.5997],[.2402,.5981],[.233,.5959],[.2263,.593],[.22,.5895],[.2142,.5853],[.209,.5805],[.2043,.5751],[.2003,.5693],[.1968,.5631],[.194,.5564],[.1918,.5492],[.1903,.5416],[.1893,.5335],[.189,.525],[.028,.525],[.028,.5401],[.0288,.5547],[.0306,.5691],[.0334,.583],[.037,.5966],[.0416,.6098],[.0471,.6226],[.0535,.635],[.0608,.6469],[.0689,.6582],[.0779,.6689],[.0877,.6789],[.0984,.6882],[.1099,.697],[.1223,.7051],[.1355,.7125],[.1495,.7192],[.1642,.725],[.1795,.7299],[.1956,.7339],[.2124,.737],[.2299,.7392],[.2481,.7406],[.267,.741],[.2931,.7401],[.3178,.7375],[.3413,.7331],[.3634,.727],[.3841,.7191],[.4036,.7095],[.4217,.6981],[.4385,.685],[.4536,.6703],[.4667,.6541],[.4778,.6365],[.4869,.6175],[.4939,.597],[.499,.5751],[.502,.5518]],[[.099,.084],[.0994,.0938],[.1008,.1032],[.103,.1122],[.1061,.1207],[.1101,.1289],[.115,.1367],[.1208,.144],[.1275,.151],[.1349,.1573],[.1428,.1628],[.1512,.1675],[.1601,.1713],[.1696,.1742],[.1795,.1763],[.19,.1776],[.201,.178],[.2118,.1776],[.222,.1763],[.2318,.1742],[.2411,.1713],[.2499,.1675],[.2583,.1628],[.2661,.1573],[.2735,.151],[.2802,.144],[.286,.1367],[.2909,.1289],[.2949,.1207],[.298,.1122],[.3002,.1032],[.3016,.0938],[.302,.084],[.3016,.0744],[.3002,.0653],[.298,.0565],[.2949,.0481],[.2909,.0401],[.286,.0325],[.2802,.0253],[.2735,.0185],[.2661,.0123],[.2583,.0069],[.2499,.0024],[.2411,-.0014],[.2318,-.0043],[.222,-.0063],[.2118,-.0076],[.201,-.008],[.19,-.0076],[.1795,-.0063],[.1696,-.0043],[.1601,-.0014],[.1512,.0024],[.1428,.0069],[.1349,.0123],[.1275,.0185],[.1208,.0253],[.115,.0325],[.1101,.0401],[.1061,.0481],[.103,.0565],[.1008,.0653],[.0994,.0744]]],furo:[]}};var ii=(i,t,e)=>new D(i,t,e),si=(i,t,e)=>i+(t-i)*e,Ai=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),qr=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);var Ft={};function n_(){Ft.branco=new On({color:15329767,roughness:.36,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.42}),Ft.preto=new On({color:1250067,roughness:.42,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.35}),Ft.cinza=new On({color:3750202,roughness:.38,clearcoat:.7,clearcoatRoughness:.2,envMapIntensity:.9}),Ft.cromo=new ze({color:14540253,metalness:1,roughness:.14,envMapIntensity:1.1})}var Te=(i,t,e=0,n=0,s=0)=>{let r=new we(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r};function i_(i,t,e,n=Ne){let s=new n,r=-i/2,a=-t/2;return s.moveTo(r+e,a),s.lineTo(r+i-e,a),s.absarc(r+i-e,a+e,e,-Math.PI/2,0),s.lineTo(r+i,a+t-e),s.absarc(r+i-e,a+t-e,e,0,Math.PI/2),s.lineTo(r+e,a+t),s.absarc(r+e,a+t-e,e,Math.PI/2,Math.PI),s.lineTo(r,a+e),s.absarc(r+e,a+e,e,Math.PI,Math.PI*1.5),s}function An(i,t,e=.06,n=5,s=!1){let r=new mi(i,{depth:Math.max(.001,t-e*2),bevelEnabled:!0,bevelSize:e,bevelOffset:s?0:-e,bevelThickness:e,bevelSegments:n,curveSegments:20});return r.translate(0,0,-(t-e*2)/2),Au(r,.62)}var Wn=(i,t,e,n,s,r,a,o,l)=>Te(An(i_(i,t,n),e,l??Math.min(.06,e*.4)),s,r,a,o),Ti=(i,t,e,n,s)=>Te(new Sr(i,36,24),t,e,n,s),Wr=(i,t,e,n,s,r)=>{let a=Te(new pi(t,Math.max(.001,i-2*t),6,14),e,n,s,r);return a.rotation.z=Math.PI/2,a},Wc=(i,t,e,n=80)=>Te(new br(new Rs(i),n,t,14),e);function Xr(i,t,e,n,s,r,a=-1){let o=s,l=new Ne,c=i/2-o,h=t/2-o,d=e-o,u=-(c-d-.2),f=[],_=[u-.2,-h-.27],y=.07,p=-.9,g=-3.5,S=(w,T,v)=>{for(let m=1;m<=8;m++){let M=m/8;f.push([w[0]*(1-M)**2+2*M*(1-M)*T[0]+M*M*v[0],w[1]*(1-M)**2+2*M*(1-M)*T[1]+M*M*v[1]])}};f.push([u+.36,-h]),S([u+.36,-h],[u+.16,-h-.22],[_[0]+y*Math.cos(p),_[1]+y*Math.sin(p)]);for(let w=1;w<=12;w++){let T=p+(g-p)*w/12;f.push([_[0]+y*Math.cos(T),_[1]+y*Math.sin(T)])}S(f[f.length-1],[u-.16,-h-.14],[u-.14,-h]),l.moveTo(-c+d,h),l.lineTo(c-d,h),l.absarc(c-d,h-d,d,Math.PI/2,0,!0),l.lineTo(c,-h+d),l.absarc(c-d,-h+d,d,0,-Math.PI/2,!0),f.forEach(w=>l.lineTo(w[0],w[1])),l.lineTo(-c+d,-h),l.absarc(-c+d,-h+d,d,-Math.PI/2,-Math.PI,!0),l.lineTo(-c,h-d),l.absarc(-c+d,h-d,d,Math.PI,Math.PI/2,!0);let A=Te(An(l,n,o,8,!0),r);return a>0&&(A.rotation.y=Math.PI),A}function cl(i,t,e,n,s=.035){let r=new Yt,a=0,o=t/.7;for(let l of i){let c=Eu[l];for(let h of c.fora){let d=new Ne(h.map(u=>new st(u[0]*o,u[1]*o)));c.furo.forEach(u=>d.holes.push(new ti(u.map(f=>new st(f[0]*o,f[1]*o))))),r.add(Te(An(d,e,s,4),n,a,0,0))}a+=c.av*o}return r.children.forEach(l=>{l.position.x-=a/2,l.position.y-=t/2}),r}function s_(i,t,e){let n=new Yt,s=ii(-.4*i,.02*i,0),r=ii(-.12*i,-.26*i,0),a=ii(.42*i,.3*i,0);return[[s,r],[r,a]].forEach(([o,l])=>{let c=l.clone().sub(o),h=Te(new pi(t,c.length(),6,12),e);h.position.copy(o).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(ii(0,1,0),c.normalize()),n.add(h)}),n}function Xc(i){let t=new Ne,e=72;for(let n=1;n<e;n++){let s=n/e*Math.PI*2,r=16*Math.sin(s)**3,a=13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s);n>1?t.lineTo(r*i/16,a*i/16):t.moveTo(r*i/16,a*i/16)}return t}function r_(i,t=i*.47){let e=[];for(let r=0;r<10;r++){let a=Math.PI/2+r*Math.PI/5,o=r%2?t:i;e.push(new st(Math.cos(a)*o,Math.sin(a)*o))}let n=new Ne,s=.2;return e.forEach((r,a)=>{let o=e[(a+9)%10],l=e[(a+1)%10],c=r.clone().lerp(o,s),h=r.clone().lerp(l,s);a?n.lineTo(c.x,c.y):n.moveTo(c.x,c.y),n.quadraticCurveTo(r.x,r.y,h.x,h.y)}),n}var qc={"atendente-whatsapp"(){let i=new Yt,t=new Yt,e=new Yt;e.add(Xr(2.15,1.45,.46,.42,.11,Ft.preto,1)),e.add(Wr(1.2,.062,Ft.cromo,0,.2,.24),Wr(.78,.062,Ft.cromo,-.21,-.14,.24)),t.add(Xr(2.5,1.6,.5,.5,.13,Ft.branco));let n=[-.52,0,.52].map(s=>{let r=Ti(.17,Ft.preto,s,0,.3);return t.add(r),r});return t.position.set(-.32,-.42,.45),e.position.set(.62,.88,-.4),e.rotation.set(0,-.18,.05),i.add(t,e),{g:i,anda:s=>{n.forEach((r,a)=>{r.position.y=Math.max(0,Math.sin(s*3.4-a*.75))*.2}),e.position.y=.88+Math.sin(s*.9)*.05}}},agendamento(){let i=new Yt;i.add(Wn(2.55,2.4,.42,.36,Ft.branco,0,-.1,0,.1));let t=new Ne;t.moveTo(-1.275,-.33),t.lineTo(1.275,-.33),t.lineTo(1.275,.33-.36),t.absarc(1.275-.36,.33-.36,.36,0,Math.PI/2),t.lineTo(-1.275+.36,.33),t.absarc(-1.275+.36,.33-.36,.36,Math.PI/2,Math.PI),t.lineTo(-1.275,-.33),i.add(Te(An(t,.5,.06),Ft.preto,0,.79,.02)),[-.62,.62].forEach(a=>{let o=Te(new pi(.085,.42,8,16),Ft.cromo,a,1.16,.06);i.add(o)});let e=[];for(let a=0;a<3;a++)for(let o=0;o<4;o++){let l=Wn(.36,.32,.12,.09,Ft.cinza,-.81+o*.54,.12-a*.47,.24,.035);i.add(l),e.push(l)}let n=e[6];n.visible=!1;let s=new Yt;s.add(Wn(.62,.58,.3,.15,Ft.preto,0,0,0,.07));let r=s_(.5,.045,Ft.branco);return r.position.z=.17,s.add(r),s.position.copy(n.position),s.position.z=.42,i.add(s),i.rotation.x=.08,{g:i,anda:a=>{let o=a%5/5;s.position.z=.4+(o<.12?.55*(1-qr(o/.12)):0)+Math.sin(a*1.6)*.015,e.forEach((l,c)=>{l.position.z=.24+Math.max(0,Math.sin(a*1.1-c%4*.5-(c>>2)*.6))*.035})}}},leads(){let i=new Yt,t=new Yt,e=1.32,n=.62,s=Math.PI*2-1,r=[];for(let h=0;h<=60;h++){let d=Math.PI/2+n+s*h/60;r.push(ii(Math.cos(d)*e,Math.sin(d)*e,0))}t.add(Wc(r,.17,Ft.branco,160),Ti(.17,Ft.branco,r[0].x,r[0].y,0));let a=r[60],o=Math.PI/2+n+s,l=Te(new fr(.4,.62,48),Ft.branco,a.x,a.y,0);l.rotation.z=o,t.add(l);let c=new Ne;return c.moveTo(-.5,-.66),c.lineTo(.5,-.66),c.quadraticCurveTo(.62,-.66,.62,-.52),c.absellipse(0,-.52,.62,.5,0,Math.PI,!1),c.quadraticCurveTo(-.62,-.66,-.5,-.66),i.add(t,Ti(.33,Ft.preto,0,.36,.08),Te(An(c,.5,.1,8),Ft.preto,0,.02,.02)),{g:i,anda:h=>{let d=Math.floor(h/3.2),u=h%3.2/3.2;t.rotation.z=-(d+Ai(u*1.7))*Math.PI*2}}},instagram(){let i=new Yt,t=new Yt;t.add(Xr(2.6,2,.58,.5,.13,Ft.preto)),t.position.set(-.1,.05,0);let e=Te(An(Xc(.56),.42,.17,9,!0),Ft.branco,-.1,.08,.42);i.add(t,e);let n=[0,1,2,3].map(s=>{let r=Te(An(Xc(.15),.16,.055,5,!0),Ft.branco);return i.add(r),r});return{g:i,anda:s=>{let r=s%1.7/1.7,a=1+.13*Math.exp(-r*9)*Math.sin(r*26)+.06*Math.exp(-((r-.1)**2)*160);e.scale.setScalar(a),n.forEach((o,l)=>{let c=(s*.28+l/4)%1;o.position.set(1.18+Math.sin(c*5+l*2)*.17,-.55+c*2.3,.45+l%2*.2),o.scale.setScalar(Math.max(.001,Math.sin(c*Math.PI)**.6)),o.rotation.z=Math.sin(c*6+l)*.35})}}},relatorios(){let i=new Yt,t=[.75,1.25,.98,1.75,2.3],e=[];i.add(Wn(3.25,.24,1.2,.12,Ft.preto,0,-1.32,0,.06)),t.forEach((a,o)=>{let l=Wn(.44,1,.44,.1,o===4?Ft.branco:o%2?Ft.cinza:Ft.preto,-1.2+o*.6,0,0,.06);l.scale.y=a,l.position.y=-1.2+a/2,i.add(l),e.push(l)});let n=t.map((a,o)=>ii(-1.2+o*.6,-1.2+a+.34,.18));i.add(Wc(n,.045,Ft.cromo,100));let s=n.map(a=>{let o=Ti(.1,Ft.cromo,a.x,a.y,a.z);return i.add(o),o});i.position.y=.12;let r=new Yt;return r.add(i),{g:r,anda:a=>{t.forEach((l,c)=>{let h=l*(1+Math.sin(a*1.5-c*.7)*.035);e[c].scale.y=h,e[c].position.y=-1.2+h/2});let o=a*.9%6;s.forEach((l,c)=>l.scale.setScalar(1+Math.max(0,1-Math.abs(o-c)*1.6)*.7))}}},orcamentos(){let i=new Yt,t=1.95,e=2.6,n=.2,s=.55,r=t/2,a=e/2,o=new Ne;o.moveTo(-r+n,-a),o.lineTo(r-n,-a),o.absarc(r-n,-a+n,n,-Math.PI/2,0),o.lineTo(r,a-s),o.lineTo(r-s,a),o.lineTo(-r+n,a),o.absarc(-r+n,a-n,n,Math.PI/2,Math.PI),o.lineTo(-r,-a+n),o.absarc(-r+n,-a+n,n,Math.PI,Math.PI*1.5);let l=Wn(t,e,.16,n,Ft.cinza,.34,.1,-.42,.05);l.rotation.z=-.13,i.add(l);let c=new Yt;c.add(Te(An(o,.2,.06),Ft.branco));let h=new Ne;h.moveTo(0,0),h.lineTo(s-.06,0),h.lineTo(0,s-.06),h.lineTo(0,0),c.add(Te(An(h,.12,.04),Ft.cinza,r-s+.02,a-s+.02,.09));let d=[[1,.72],[1.3,.36],[1.3,.04],[.86,-.28]].map(([_,y])=>{let p=new Yt,g=Wr(_,.062,Ft.preto,_/2,0,0);return p.add(g),p.position.set(-.68,y,.13),c.add(p),p}),u=new Yt;u.add(Wn(1.12,.62,.34,.2,Ft.preto,0,0,0,.09));let f=cl("R$",.3,.12,Ft.branco,.02);return f.position.z=.2,u.add(f),u.position.set(.52,-.84,.3),c.add(u),c.position.set(-.18,-.05,.1),i.add(c),{g:i,anda:_=>{let y=_%6;d.forEach((g,S)=>g.scale.x=Math.max(.02,y>5.6?1-Ai((y-5.6)/.4):qr((y-.2-S*.3)/.5)));let p=y<5.6?qr((y-1.5)/.45):1-Ai((y-5.6)/.4);u.scale.setScalar(si(.82,1,p)),u.position.z=.3+(1-p)*.15},fixo:3}},cobranca(){let i=new Yt,t=(s,r,a)=>{let o=new Yt,l=[[0,.1],[s*.76,.1],[s*.8,.14],[s*.86,.19],[s*.95,.19],[s,.13],[s,-.13],[s*.95,-.19],[s*.86,-.19],[s*.8,-.14],[s*.76,-.1],[0,-.1]].map(h=>new st(h[0],h[1])).reverse(),c=Te(new Ps(l,96),r);return c.rotation.x=Math.PI/2,o.add(c),a&&[0,Math.PI].forEach(h=>{let d=cl("R$",s*.62,.2,a,.035),u=new Yt;d.position.z=.13,u.add(d),u.rotation.y=h,o.add(u)}),o},e=t(1.28,Ft.branco,Ft.preto);e.position.set(-.18,.22,0),i.add(e);let n=[0,1,2].map(s=>{let r=t(.62,s%2?Ft.cromo:Ft.preto);return r.rotation.x=Math.PI/2,r.position.set(1.02+s%2*.05,-1.32+s*.3,.5),i.add(r),r});return{g:i,anda:s=>{let r=s%7;e.rotation.y=(r<1.6?Ai(r/1.6)*Math.PI*2:0)+Math.sin(s*.8)*.16,n[2].position.y=-.72+Math.max(0,Math.sin(s*1.3))*.1}}},pesquisa(){let i=new Yt,t=[.4,.5,.78,.5,.4],e=[-1.86,-1.14,0,1.14,1.86],n=[-.42,.1,.42,.1,-.42],s=[-.3,-.1,.2,-.1,-.3],r=t.map((l,c)=>{let h=Te(An(r_(l*.94),.2+l*.3,.04+l*.09,8,!0),c===4?Ft.cinza:Ft.branco,e[c],n[c],s[c]);return h.rotation.z=(2-c)*.16,i.add(h),h}),a=[];for(let l=0;l<=30;l++){let c=Math.PI*(1.12+.76*l/30);a.push(ii(Math.cos(c)*1.3,Math.sin(c)*.7-.5,.1))}i.add(Wc(a,.085,Ft.cromo,80),Ti(.085,Ft.cromo,a[0].x,a[0].y,.1),Ti(.085,Ft.cromo,a[30].x,a[30].y,.1)),i.scale.setScalar(.86);let o=new Yt;return o.add(i),{g:o,anda:l=>{let c=l%4.5*1.6;r.forEach((h,d)=>{let u=Math.max(0,1-Math.abs(c-d*.8-.4));h.scale.setScalar(1+u*.16),h.rotation.y=Ai((c-d*.8)/1.8)*Math.PI*2*(c<6,1)})}}},triagem(){let i=new Yt,t=[[1.42,.92],[1.5,1],[1.42,1.06],[1.3,1],[.3,-.32],[.27,-.42],[.27,-1.02],[.33,-1.08],[.4,-1.02],[.4,-.4],[.46,-.28],[1.42,.92]].map(o=>new st(o[0],o[1])),e=Te(new Ps(t,96),Ft.branco);e.material=Ft.branco.clone(),e.material.side=mn,i.add(e);let n=Te(new Is(1.46,.075,16,96),Ft.cromo,0,1,0);n.rotation.x=Math.PI/2,i.add(n);let s=[0,1,2,3,4,5].map(o=>{let l=Ti(.2,o%3===0?Ft.branco:o%3===1?Ft.preto:Ft.cinza);return i.add(l),l});i.rotation.x=.34;let r=new Yt;r.add(i),r.position.y=0;let a=new Yt;return a.add(r),{g:a,anda:o=>{s.forEach((l,c)=>{let h=(o*.16+c/6)%1,d=c%3===0,u,f,_,y=1;if(h<.28){let p=h/.28;f=si(2.25,.95,p*p),u=Math.cos(c*2.1)*.72,_=Math.sin(c*2.1)*.72,y=qr(p*3)}else if(h<.7){let p=(h-.28)/.42,g=c*2.1+p*7,S=si(.72,.06,p);f=si(.95,-.2,p),u=Math.cos(g)*S,_=Math.sin(g)*S,d||(y=1-Ai((p-.55)/.35))}else{let p=(h-.7)/.3;u=_=0,f=si(-.2,-2,p*p),y=d?1-Ai((p-.8)/.2):0}l.position.set(u,f,_),l.scale.setScalar(Math.max(.001,y))})},fixo:1.2}},clinica(){let i=new Yt,t=new Yt;i.add(Wn(2.2,2.75,.28,.3,Ft.preto,0,-.08,-.14,.09),Wn(1.82,2.28,.14,.16,Ft.branco,0,-.2,.08,.045)),i.add(Wn(.98,.34,.34,.15,Ft.cromo,0,1.2,.12,.07));let e=Te(new Is(.17,.055,14,48),Ft.cromo,0,1.44,.08);i.add(e),i.add(Wr(1.16,.055,Ft.preto,-.1,-.78,.17),Wr(.78,.055,Ft.preto,-.29,-1.04,.17)),t.add(Te(An(Xc(.62),.4,.16,9,!0),Ft.preto));let n=[[-.5,.06],[-.22,.06],[-.09,.32],[.08,-.24],[.2,.06],[.5,.06]].map(s=>ii(s[0],s[1],.3));for(let s=1;s<n.length;s++){let r=n[s].clone().sub(n[s-1]),a=Te(new pi(.042,r.length(),6,12),Ft.branco);a.position.copy(n[s]).add(n[s-1]).multiplyScalar(.5),a.quaternion.setFromUnitVectors(ii(0,1,0),r.normalize()),t.add(a)}return t.position.set(0,.22,.42),i.add(t),{g:i,anda:s=>{let r=s%1.7/1.7;t.scale.setScalar(1+.1*Math.exp(-r*9)*Math.sin(r*26)+.06*Math.exp(-((r-.1)**2)*160))}}},duvida(){let i=new Yt,t=new Yt,e=new Yt;t.add(Xr(2.35,2.1,.62,.52,.14,Ft.branco));let n=cl("?",1.15,.3,Ft.preto,.045);n.position.set(0,0,.3),t.add(n),t.position.set(-.3,.1,.3),e.add(Xr(1.5,1.05,.36,.4,.1,Ft.preto,1));let s=[-.32,0,.32].map(r=>{let a=Ti(.1,Ft.branco,r,0,.24);return e.add(a),a});return e.position.set(1.05,-.78,.75),i.add(t,e),{g:i,anda:r=>{n.rotation.z=Math.sin(r*1.2)*.07,s.forEach((a,o)=>{a.position.y=Math.max(0,Math.sin(r*3.4-o*.75))*.12})}}},marca(){return{g:cl("GB",2.3,.8,Ft.preto,.07),anda(){}}}},a_=i=>new Promise(t=>setTimeout(t,i));async function Ru(i,t,e){let n=new Bs({canvas:i,context:sl(i,!0,t.forca),alpha:!0,antialias:!0});n.outputColorSpace=Ie,n.toneMapping=Wi,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=ki,n_();let s=new Oi;s.environment=await il("objetos",n);let r=new Oe(27,1,.1,60);r.position.set(0,0,9.4);let a=new vi(16777215,1.15);a.position.set(-3.2,5.5,6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=5,a.shadow.bias=-6e-4,a.shadow.normalBias=.02,Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:16}),s.add(a);let o=new vi(16777215,1.1);o.position.set(5,2,-4),s.add(o);let l=new Rr(16777215,26,0,2);l.position.set(-2.6,2.9,3.1),s.add(l);let c=new Yt;s.add(c);let h={},d=null,u=null,f=-9,_=1,y=null,p=!0,g=!1,S=ht=>h[ht]||(h[ht]=(qc[ht]||qc["atendente-whatsapp"])()),A=t.tipo==="marca",w={x:A?0:.1,y:A?0:-.42},T=0,v=0,m=!1,M=t.ver!==!1,P=0,R={x:0,y:0},I={x:0,y:0},F=t.w,N=t.h,O=Math.min(t.dpr,2),z=1;function V(ht,ot){if(ht===y)return;_=ot||1,y=ht,u&&c.remove(u.g),u=d,d=S(ht);let bt=d.p||(d.p=new Yt);bt.children.length||bt.add(d.g),c.add(bt),u&&(u={g:u.p},u.g===bt&&(u=null)),f=u?T:T-9,g&&X()}function B(){!F||!N||(n.setPixelRatio(O),n.setSize(F,N,!1),r.aspect=F/N,z=F/N,r.zoom=(t.zoom||1)*Math.min(1,z),r.updateProjectionMatrix())}function X(){if(!d)return;d.anda(d.fixo&&!m&&T===0?d.fixo:T),I.x=si(I.x,R.x,.06),I.y=si(I.y,R.y,.06);let ht=(T-f)/.85,ot=qr(ht),bt=d.p;if(bt.position.x=(1-ot)*4.6*_,bt.rotation.y=(1-ot)*1.7*_,bt.scale.setScalar(si(.72,1,ot)),u){let $t=Ai(ht*1.25);u.g.position.x=-$t*4.6*_,u.g.rotation.y=-$t*1.5*_,u.g.scale.setScalar(si(1,.6,$t)),ht>=1&&(c.remove(u.g),u.g.position.x=0,u.g.rotation.y=0,u.g.scale.setScalar(1),u=null)}c.rotation.set(w.x+I.y*.22+Math.sin(T*.7)*.03,w.y+I.x*.5+Math.sin(T*.5)*.13,0),c.position.y=Math.sin(T*.9)*.05,n.render(s,r)}let k=0,$=0,at=0;function _t(ht){if(!m||(P=requestAnimationFrame(_t),ht-v<10))return;let ot=Math.min(.1,(ht-v)/1e3);if(v=ht,T+=ot,X(),t.forca!==!0&&at<3&&ot>0&&++$>6){k+=ot;let bt=$-6;if(bt===10&&k/bt>.07)return ut();if(bt===30){let $t=k/bt;if(k=$=0,$t>.034){if(++at===3)return ut();O=at===1?Math.min(O,1):.75,B()}else at=Math.max(0,at-1)}}}function Gt(){m||!M||!p||!g||(m=!0,v=performance.now(),P=requestAnimationFrame(_t))}function Z(){m=!1,cancelAnimationFrame(P)}function ut(){p&&(p=!1,Z(),n.dispose(),e({parou:1}))}i.addEventListener("webglcontextlost",ht=>{ht.preventDefault(),ut()});let St={mede([ht,ot]){F=ht,N=ot,B(),g&&X()},ver(ht){M=ht,ht?Gt():Z()},ponto([ht,ot,bt]){bt||(R.x=ht,R.y=-ot)},troca([ht,ot]){V(ht,ot)},quadro(ht){Z(),T=ht,f=-99,u=null,X()},para:Z,liga:Gt,solta:ut,estado:()=>({t:T,nome:y,rodando:m,dpr:O})};if(B(),V(t.objeto||(A?"marca":"atendente-whatsapp"),1),t.todos){for(let ht of Object.keys(qc))if(!(ht==="duvida"||ht==="clinica"||ht==="marca")&&(c.add(S(ht).g),await a_(0),!p))return St}return await n.compileAsync(s,r),p&&(t.todos&&(n.render(s,r),Object.values(h).forEach(ht=>{ht!==d&&c.remove(ht.g)}),d.p.add(d.g)),g=!0,X(),e({pronto:1}),Gt()),St}var Yc={},Cu=Promise.resolve();self.cenaFala=({id:i,faz:t,v:e,tela:n,o:s})=>{if(t==="monta"){let a=Yc[i]={fila:[],fala:null};Cu=Cu.then(async()=>{if(!a.fim){try{a.fala=await(s.tipo==="mundo"?Tu:Ru)(n,s,o=>postMessage({id:i,...o}))}catch{postMessage({id:i,parou:1});return}a.fila.forEach(([o,l])=>a.fala[o](l)),a.fila=[]}});return}let r=Yc[i];if(r){if(t==="solta"){r.fim=!0,delete Yc[i],r.fala&&r.fala.solta();return}if(t==="estado")return postMessage({id:i,estado:r.fala?r.fala.estado():null,n:e});if(t==="quadro"&&r.fala){r.fala.quadro(e[0]),requestAnimationFrame(()=>requestAnimationFrame(()=>postMessage({id:i,feito:1,n:e[1]})));return}r.fala?r.fala[t](e):r.fila.push([t,e])}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
