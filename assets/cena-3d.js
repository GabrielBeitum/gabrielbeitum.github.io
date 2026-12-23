(()=>{var Eh=0,Ul=1,Rh=2;var Ri=1,Ch=2,xs=3,ni=0,De=1,on=2,Ci=0,vs=1,_r=2,Fl=3,Ol=4,Ph=5;var Pi=100,Ih=101,Lh=102,Nh=103,Dh=104,Uh=200,Fh=201,Oh=202,Bh=203,Bl=204,zl=205,zh=206,Gh=207,kh=208,Vh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,fa=0,pa=1,ma=2,es=3,ga=4,_a=5,xa=6,va=7,Gl=0,Zh=1,Jh=2,En=0,kl=1,Vl=2,Hl=3,Ii=4,Wl=5,Xl=6,ql=7;var Yl=300,pn=301,ii=302,xr=303,vr=304,ya=1e3,yn=1001,Ma=1002,ve=1003,Za=1004;var Zl=1005;var Ae=1006,$h=1007;var mn=1008;var Ye=1009,Jl=1010,$l=1011,ys=1012,Ja=1013,gn=1014,Ze=1015,Je=1016,$a=1017,Ka=1018,Li=1020,Kl=35902,jl=35899,Ql=1021,tc=1022,$e=1023,Mn=1026,Rn=1027,ja=1028,Qa=1029,si=1030,to=1031;var eo=1033,yr=33776,Mr=33777,Sr=33778,br=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,wr=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,_o=37812,xo=37813,vo=37814,yo=37815,Mo=37816,So=37817,bo=37818,wo=37819,To=37820,Ao=37821,Eo=36492,Ro=36494,Co=36495,Po=36283,Io=36284,Tr=36285,Lo=36286;var zs=2300,Sa=2301,ua=2302,bl=2303,wl=2400,Tl=2401,Al=2402;var Kh=3200;var No=0,jh=1,kn="",Ne="srgb",xi="srgb-linear",Gs="linear",ue="srgb";var da=7680;var Qh=519,tu=512,eu=513,nu=514,ec=515,iu=516,su=517,nc=518,ic=519,sc=35044;var rc="300 es",rn=2e3,ns=2001;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_d.Float16Array=Float16Array);function xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=ks("canvas");return i.style.display="block",i}var Vc={},is=null;function Vs(...i){let t="THREE."+i.shift();is?is("log",t,...i):console.log(t,...i)}function au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=au(i);let t="THREE."+i.shift();if(is)is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=au(i);let t="THREE."+i.shift();if(is)is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function an(...i){let t=i.join(" ");t in Vc||(Vc[t]=!0,Gt(...i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lu={[fa]:fa,[ma]:xa,[ga]:ga,[es]:_a,[pa]:pa,[xa]:ma,[va]:va,[_a]:es},Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,ba=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function $o(i,t,e){return(1-e)*i+e*t}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==_){let p=l*u+c*f+h*_+d*x;p<0&&(u=-u,f=-f,_=-_,x=-x,p=-p);let m=1-o;if(p<.9995){let w=Math.acos(p),A=Math.sin(w);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A,l=l*m+u*o,c=c*m+f*o,h=h*m+_*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+_*o,d=d*m+x*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ko=new N,Hc=new bn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],x=s[0],p=s[3],m=s[6],w=s[1],A=s[4],T=s[7],b=s[2],v=s[5],g=s[8];return r[0]=a*x+o*w+l*b,r[3]=a*p+o*A+l*v,r[6]=a*m+o*T+l*g,r[1]=c*x+h*w+d*b,r[4]=c*p+h*A+d*v,r[7]=c*m+h*T+d*g,r[2]=u*x+f*w+_*b,r[5]=u*p+f*A+_*v,r[8]=u*m+f*T+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return an("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return an("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return an("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Ht,Wc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var se=yd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=ks("canvas")),Fi.width=t.width,Fi.height=t.height;let s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Sd=0,tl=new N,He=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yn,s=yn,r=Ae,a=mn,o=$e,l=Ye,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ri(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Yl;He.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(f+1)/2,b=(m+1)/2,v=(h+u)/4,g=(d+x)/4,S=(_+p)/4;return A>T&&A>b?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=v/n,r=g/n):T>b?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=v/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=S/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-_)*(p-_)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-_)/w,this.y=(d-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Sn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new He({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,x,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,x=c*d;e[0]=u+x*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bd,t,wd)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Wn.crossVectors(n,Ke),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Wn.crossVectors(n,Ke)),Wn.normalize(),Dr.crossVectors(Ke,Wn),s[0]=Wn.x,s[4]=Dr.x,s[8]=Ke.x,s[1]=Wn.y,s[5]=Dr.y,s[9]=Ke.y,s[2]=Wn.z,s[6]=Dr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],x=n[6],p=n[10],m=n[14],w=n[3],A=n[7],T=n[11],b=n[15],v=s[0],g=s[4],S=s[8],C=s[12],R=s[1],L=s[5],F=s[9],I=s[13],O=s[2],z=s[6],W=s[10],B=s[14],Y=s[3],H=s[7],K=s[11],at=s[15];return r[0]=a*v+o*R+l*O+c*Y,r[4]=a*g+o*L+l*z+c*H,r[8]=a*S+o*F+l*W+c*K,r[12]=a*C+o*I+l*B+c*at,r[1]=h*v+d*R+u*O+f*Y,r[5]=h*g+d*L+u*z+f*H,r[9]=h*S+d*F+u*W+f*K,r[13]=h*C+d*I+u*B+f*at,r[2]=_*v+x*R+p*O+m*Y,r[6]=_*g+x*L+p*z+m*H,r[10]=_*S+x*F+p*W+m*K,r[14]=_*C+x*I+p*B+m*at,r[3]=w*v+A*R+T*O+b*Y,r[7]=w*g+A*L+T*z+b*H,r[11]=w*S+A*F+T*W+b*K,r[15]=w*C+A*I+T*B+b*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],x=t[7],p=t[11],m=t[15],w=l*f-c*u,A=o*f-c*d,T=o*u-l*d,b=a*f-c*h,v=a*u-l*h,g=a*d-o*h;return e*(x*w-p*A+m*T)-n*(_*w-p*b+m*v)+s*(_*A-x*b+m*g)-r*(_*T-x*v+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],x=t[13],p=t[14],m=t[15],w=e*o-n*a,A=e*l-s*a,T=e*c-r*a,b=n*l-s*o,v=n*c-r*o,g=s*c-r*l,S=h*x-d*_,C=h*p-u*_,R=h*m-f*_,L=d*p-u*x,F=d*m-f*x,I=u*m-f*p,O=w*I-A*F+T*L+b*R-v*C+g*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*I-l*F+c*L)*z,t[1]=(s*F-n*I-r*L)*z,t[2]=(x*g-p*v+m*b)*z,t[3]=(u*v-d*g-f*b)*z,t[4]=(l*R-a*I-c*C)*z,t[5]=(e*I-s*R+r*C)*z,t[6]=(p*T-_*g-m*A)*z,t[7]=(h*g-u*T+f*A)*z,t[8]=(a*F-o*R+c*S)*z,t[9]=(n*R-e*F-r*S)*z,t[10]=(_*v-x*T+m*w)*z,t[11]=(d*T-h*v-f*w)*z,t[12]=(o*C-a*L-l*S)*z,t[13]=(e*L-n*C+s*S)*z,t[14]=(x*A-_*b-p*w)*z,t[15]=(h*b-d*A+u*w)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,x=a*h,p=a*d,m=o*d,w=l*c,A=l*h,T=l*d,b=n.x,v=n.y,g=n.z;return s[0]=(1-(x+m))*b,s[1]=(f+T)*b,s[2]=(_-A)*b,s[3]=0,s[4]=(f-T)*v,s[5]=(1-(u+m))*v,s[6]=(p+w)*v,s[7]=0,s[8]=(_+A)*g,s[9]=(p-w)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),l=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);let c=1/a,h=1/o,d=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===rn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ns)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===rn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===ns)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new N,hn=new ce,bd=new N(0,0,0),wd=new N(1,1,1),Wn=new N,Dr=new N,Ke=new N,qc=new ce,Yc=new bn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,Zc=new N,Bi=new bn,Ln=new ce,Ur=new N,Es=new N,Ad=new N,Ed=new bn,Jc=new N(1,0,0),$c=new N(0,1,0),Kc=new N(0,0,1),jc={type:"added"},Rd={type:"removed"},zi={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,Xe=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Bn,n=new bn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Ht}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Es,Ur,this.up):Ln.lookAt(Ur,Es,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),zi.child=t,this.dispatchEvent(zi),zi.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};Xe.DEFAULT_UP=new N(0,1,0);var te=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},di={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=vd(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return se.workingToColorSpace(Be.copy(this),t),Math.round(Jt(Be.r*255,0,255))*65536+Math.round(Jt(Be.g*255,0,255))*256+Math.round(Jt(Be.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ne){se.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(di),un.s===0&&(un.h=di.h),di.s===0&&(di.h=un.h);let n=$o(un.h,di.h,e),s=$o(un.s,di.s,e),r=$o(un.l,di.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Xt;Xt.NAMES=uu;var Ws=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vi=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},dn=new N,Nn=new N,rl=new N,Dn=new N,Gi=new N,ki=new N,Qc=new N,al=new N,ol=new N,ll=new N,cl=new pe,hl=new pe,ul=new pe,os=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Nn.subVectors(n,e),rl.subVectors(t,e);let a=dn.dot(dn),o=dn.dot(Nn),l=dn.dot(rl),c=Nn.dot(Nn),h=Nn.dot(rl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Nn.subVectors(t,e),dn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),ki.subVectors(r,n),al.subVectors(t,n);let l=Gi.dot(al),c=ki.dot(al);if(l<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let h=Gi.dot(ol),d=ki.dot(ol);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gi,a);ll.subVectors(t,r);let f=Gi.dot(ll),_=ki.dot(ll);if(_>=0&&f<=_)return e.copy(r);let x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(ki,o);let p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return Qc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Qc,o);let m=1/(p+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(Gi,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rs),Or.subVectors(this.max,Rs),Vi.subVectors(t.a,Rs),Hi.subVectors(t.b,Rs),Wi.subVectors(t.c,Rs),!dl(Pd,Vi,Hi,Wi,Or)))return!1;Xn.subVectors(Hi,Vi),qn.subVectors(Wi,Hi),fi.subVectors(Vi,Wi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-fi.y,fi.x,0];return dl(e,Vi,Hi,Wi,Or)?(Br.crossVectors(Xn,qn),e=[Br.x,Br.y,Br.z],dl(e,Vi,Hi,Wi,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,Fr=new wn,Vi=new N,Hi=new N,Wi=new N,Xn=new N,qn=new N,fi=new N,Rs=new N,Or=new N,Br=new N,pi=new N,Pd=[1,0,0,0,1,0,0,0,1];function dl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new N,zr=new et,Id=0,We=class extends Sn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?Uo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hu(t,this.array)}};var ls=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cs=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ld=new wn,Cs=new N,fl=new N,Zn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(fl)),this.expandByPoint(Cs.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nd=0,sn=new ce,pl=new Xe,Xi=new N,je=new wn,Ps=new wn,xn=new N,Gr=new N,kr=new N,Ee=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?cs:ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,je.min),kr.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Gr.addVectors(je.min,Ps.min),kr.addVectors(je.max,Ps.max),je.expandByPoint(Gr),je.expandByPoint(kr)):(je.expandByPoint(Ps.min),je.expandByPoint(Ps.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xn.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),xn.add(Xi)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let h=new N,d=new N,u=new N,f=new et,_=new et,x=new et,p=new N,m=new N;function w(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),_.sub(f),x.sub(f);let F=1/(_.x*x.y-x.x*_.y);isFinite(F)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(F),m.copy(u).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(F),o[C].add(p),o[R].add(p),o[L].add(p),l[C].add(m),l[R].add(m),l[L].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,R=A.length;C<R;++C){let L=A[C],F=L.start,I=L.count;for(let O=F,z=Math.min(t.count,F+I);O<z;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new N,b=new N,v=new N,g=new N;function S(C){v.fromBufferAttribute(s,C),g.copy(v);let R=o[C];T.copy(R),T.sub(v.multiplyScalar(v.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),b.crossVectors(g,R);let F=b.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[_++]=c[f++]}return new We(u,h,d)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=th(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=th(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function th(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ve=new N,hs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Uo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hu(t,this.data.array)}},ml=new N,Dd=new N,Ud=new Ht,Qe=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fd=0,zn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=vs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qi,Is=new N,Yi=new N,Zi=new N,Ji=new et,Ls=new et,du=new ce,Vr=new N,Ns=new N,Hr=new N,eh=new et,gl=new et,nh=new et,qs=class extends Xe{constructor(t=new us){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(e,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new hs(n,3,0,!1)),qi.setAttribute("uv",new hs(n,2,3,!1))}this.geometry=qi,this.material=t,this.center=new et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-Zi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wr(Vr.set(-.5,-.5,0),Zi,a,Yi,s,r),Wr(Ns.set(.5,-.5,0),Zi,a,Yi,s,r),Wr(Hr.set(.5,.5,0),Zi,a,Yi,s,r),eh.set(0,0),gl.set(1,0),nh.set(1,1);let o=t.ray.intersectTriangle(Vr,Ns,Hr,!1,Is);if(o===null&&(Wr(Ns.set(-.5,.5,0),Zi,a,Yi,s,r),gl.set(0,1),o=t.ray.intersectTriangle(Vr,Hr,Ns,!1,Is),o===null))return;let l=t.ray.origin.distanceTo(Is);l<t.near||l>t.far||e.push({distance:l,point:Is.clone(),uv:os.getInterpolation(Is,Vr,Ns,Hr,eh,gl,nh,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Wr(i,t,e,n,s,r){Ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ls.x=r*Ji.x-s*Ji.y,Ls.y=s*Ji.x+r*Ji.y):Ls.copy(Ji),i.copy(t),i.x+=Ls.x,i.y+=Ls.y,i.applyMatrix4(du)}var Fn=new N,_l=new N,Xr=new N,qr=new N,Ys=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_l.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=qr.dot(this.direction),l=-qr.dot(Xr),c=qr.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_l).addScaledVector(Xr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,w=n.y-a.y,A=n.z-a.z,T=Math.abs(l),b=Math.abs(c),v=Math.abs(h),g,S,C,R,L,F,I,O,z,W,B,Y;if(T>=b&&T>=v?(C=l,F=d,z=_,Y=m,l>=0?(g=c,S=h,R=u,L=f,I=x,O=p,W=w,B=A):(g=h,S=c,R=f,L=u,I=p,O=x,W=A,B=w)):b>=v?(C=c,F=u,z=x,Y=w,c>=0?(g=h,S=l,R=f,L=d,I=p,O=_,W=A,B=m):(g=l,S=h,R=d,L=f,I=_,O=p,W=m,B=A)):(C=h,F=f,z=p,Y=A,h>=0?(g=l,S=c,R=d,L=u,I=_,O=x,W=m,B=w):(g=c,S=l,R=u,L=d,I=x,O=_,W=w,B=m)),C===0)return null;let H=g/C,K=S/C,at=1/C,dt=R-H*F,Lt=L-K*F,q=I-H*z,tt=O-K*z,ht=W-H*Y,rt=B-K*Y,ot=ht*tt-rt*q,Tt=dt*rt-Lt*ht,ae=q*Lt-tt*dt;if(s){if(ot<0||Tt<0||ae<0)return null}else if((ot<0||Tt<0||ae<0)&&(ot>0||Tt>0||ae>0))return null;let Ut=ot+Tt+ae;if(Ut===0)return null;let qt=at*(ot*F+Tt*z+ae*Y);return(Ut>0?qt<0:qt>0)?null:this.at(qt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ih=new ce,mi=new Ys,Yr=new Zn,sh=new N,Zr=new N,Jr=new N,$r=new N,rh=new N,ah=new N,oh=new N,Kr=new et,jr=new et,Qr=new et,xl=new pe,ta=new pe,lh=new N,ea=new N,ze=class extends Xe{constructor(t=new Ee,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(xl.fromBufferAttribute(a[c],e),o?ta.addScaledVector(xl,d):ta.addScaledVector(xl.sub(n),d))}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(Yr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Yr,sh)===null||mi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),mi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let p=u[_],m=a[p.materialIndex],w=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let T=w,b=A;T<b;T+=3){let v=o.getX(T),g=o.getX(T+1),S=o.getX(T+2);s=na(this,m,t,n,c,h,d,v,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=_,m=x;p<m;p+=3){let w=o.getX(p),A=o.getX(p+1),T=o.getX(p+2);s=na(this,a,t,n,c,h,d,w,A,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let p=u[_],m=a[p.materialIndex],w=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let T=w,b=A;T<b;T+=3){let v=T,g=T+1,S=T+2;s=na(this,m,t,n,c,h,d,v,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=_,m=x;p<m;p+=3){let w=p,A=p+1,T=p+2;s=na(this,a,t,n,c,h,d,w,A,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Od(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",l,Jr),i.getVertexAttribute("position",c,$r);let h=Od(i,t,e,n,Zr,Jr,$r,lh);if(h){let d=new N;os.getBarycoord(lh,Zr,Jr,$r,d),s&&(i.getVertexAttribute("uv",o,Kr),i.getVertexAttribute("uv",l,jr),i.getVertexAttribute("uv",c,Qr),h.uv=new et().addScaledVector(Kr,d.x).addScaledVector(jr,d.y).addScaledVector(Qr,d.z)),r&&(i.getVertexAttribute("uv1",o,Kr),i.getVertexAttribute("uv1",l,jr),i.getVertexAttribute("uv1",c,Qr),h.uv1=new et().addScaledVector(Kr,d.x).addScaledVector(jr,d.y).addScaledVector(Qr,d.z)),a&&(i.getVertexAttribute("normal",o,rh),i.getVertexAttribute("normal",l,ah),i.getVertexAttribute("normal",c,oh),h.normal=new N().addScaledVector(rh,d.x).addScaledVector(ah,d.y).addScaledVector(oh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};os.getNormal(Zr,Jr,$r,u.normal),h.face=u,h.barycoord=d}return h}var Mi=class extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$i=new ce,ch=new ce,ia=[],hh=new wn,Bd=new ce,Ds=new ze,Us=new Zn,Zs=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),hh.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Us.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$i),ch.multiplyMatrices(n,$i),Ds.matrixWorld=ch,Ds.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,ja,Ze));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gi=new Zn,zd=new et(.5,.5),sa=new N,Jn=class{constructor(t=new Qe,e=new Qe,n=new Qe,s=new Qe,r=new Qe,a=new Qe){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],x=r[9],p=r[10],m=r[11],w=r[12],A=r[13],T=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-_,b-w).normalize(),s[1].setComponents(c+a,f+h,m+_,b+w).normalize(),s[2].setComponents(c+o,f+d,m+x,b+A).normalize(),s[3].setComponents(c-o,f-d,m-x,b-A).normalize(),n)s[4].setComponents(l,u,p,T).normalize(),s[5].setComponents(c-l,f-u,m-p,b-T).normalize();else if(s[4].setComponents(c-l,f-u,m-p,b-T).normalize(),e===rn)s[5].setComponents(c+l,f+u,m+p,b+T).normalize();else if(e===ns)s[5].setComponents(l,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=zd.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uh=new ce,Ea=class i{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jn),n[s].setFromProjectionMatrix(uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Si=class extends He{constructor(t=[],e=pn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends He{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gn=class extends He{constructor(t,e,n=gn,s,r,a,o=ve,l=ve,c,h=Mn,d=1){if(h!==Mn&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Js=class extends Gn{constructor(t,e=gn,n=pn,s,r,a=ve,o=ve,l,c=Mn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$s=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function _(x,p,m,w,A,T,b,v,g,S,C){let R=T/g,L=b/S,F=T/2,I=b/2,O=v/2,z=g+1,W=S+1,B=0,Y=0,H=new N;for(let K=0;K<W;K++){let at=K*L-I;for(let dt=0;dt<z;dt++){let Lt=dt*R-F;H[x]=Lt*w,H[p]=at*A,H[m]=O,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=v>0?1:-1,h.push(H.x,H.y,H.z),d.push(dt/g),d.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let at=0;at<g;at++){let dt=u+at+z*K,Lt=u+at+z*(K+1),q=u+(at+1)+z*(K+1),tt=u+(at+1)+z*K;l.push(dt,Lt,tt),l.push(Lt,q,tt),Y+=6}o.addGroup(f,Y,C),f+=Y,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bi=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=n*2+r,x=s+1,p=new N,m=new N;for(let w=0;w<=_;w++){let A=0,T=0,b=0,v=0;if(w<=n){let C=w/n,R=C*Math.PI/2;T=-h-t*Math.cos(R),b=t*Math.sin(R),v=-t*Math.cos(R),A=C*d}else if(w<=n+r){let C=(w-n)/r;T=-h+C*e,b=t,v=0,A=d+C*u}else{let C=(w-n-r)/n,R=C*Math.PI/2;T=h+t*Math.sin(R),b=t*Math.cos(R),v=t*Math.sin(R),A=d+u+C*d}let g=Math.max(0,Math.min(1,A/f)),S=0;w===0?S=-.5/s:w===_&&(S=.5/s);for(let C=0;C<=s;C++){let R=C/s,L=R*Math.PI*2,F=Math.sin(L),I=Math.cos(L);m.x=-b*I,m.y=T,m.z=b*F,o.push(m.x,m.y,m.z),p.set(-b*I,v,b*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+S,g)}if(w>0){let C=(w-1)*x;for(let R=0;R<s;R++){let L=C+R,F=C+R+1,I=w*x+R,O=w*x+R+1;a.push(L,F,I),a.push(F,O,I)}}}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ra=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,x=[],p=n/2,m=0;w(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function w(){let T=new N,b=new N,v=0,g=(e-t)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,L=R*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,O=I*l+o,z=Math.sin(O),W=Math.cos(O);b.x=L*z,b.y=-R*n+p,b.z=L*W,d.push(b.x,b.y,b.z),T.set(z,g,W).normalize(),u.push(T.x,T.y,T.z),f.push(I,1-R),C.push(_++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=x[C][S],L=x[C+1][S],F=x[C+1][S+1],I=x[C][S+1];(t>0||C!==0)&&(h.push(R,L,I),v+=3),(e>0||C!==r-1)&&(h.push(L,F,I),v+=3)}c.addGroup(m,v,0),m+=v}function A(T){let b=_,v=new et,g=new N,S=0,C=T===!0?t:e,R=T===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),_++;let L=_;for(let F=0;F<=s;F++){let O=F/s*l+o,z=Math.cos(O),W=Math.sin(O);g.x=C*W,g.y=p*R,g.z=C*z,d.push(g.x,g.y,g.z),u.push(0,R,0),v.x=z*.5+.5,v.y=W*.5*R+.5,f.push(v.x,v.y),_++}for(let F=0;F<s;F++){let I=b+F,O=L+F;T===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(m,S,T===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class i extends Ra{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ce;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fs=class extends en{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ac(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var dh=new N,fh=new N,vl=new ac,yl=new ac,Ml=new ac,ps=class extends en{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fh.subVectors(s[0],s[1]).add(s[0]),c=fh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),_<1e-4&&(_=x),p<1e-4&&(p=x),vl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,x,p),yl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,x,p),Ml.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,x,p)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ml.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(vl.calc(l),yl.calc(l),Ml.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ph(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Gd(i,t){let e=1-i;return e*e*t}function kd(i,t){return 2*(1-i)*i*t}function Vd(i,t){return i*i*t}function Os(i,t,e,n){return Gd(i,t)+kd(i,e)+Vd(i,n)}function Hd(i,t){let e=1-i;return e*e*e*t}function Wd(i,t){let e=1-i;return 3*e*e*i*t}function Xd(i,t){return 3*(1-i)*i*i*t}function qd(i,t){return i*i*i*t}function Bs(i,t,e,n,s){return Hd(i,t)+Wd(i,e)+Xd(i,n)+qd(i,s)}var js=class extends en{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(t,s.x,r.x,a.x,o.x),Bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends en{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(t,s.x,r.x,a.x,o.x),Bs(t,s.y,r.y,a.y,o.y),Bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qs=class extends en{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends en{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tr=class extends en{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,s.x,r.x,a.x),Os(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends en{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,s.x,r.x,a.x),Os(t,s.y,r.y,a.y),Os(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,l.x,c.x,h.x,d.x),ph(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:ps,CubicBezierCurve:js,CubicBezierCurve3:Pa,EllipseCurve:fs,LineCurve:Qs,LineCurve3:Ia,QuadraticBezierCurve:tr,QuadraticBezierCurve3:er,SplineCurve:nr}),Na=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new La[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wi=class extends Na{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qs(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new tr(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new js(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new fs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qe=class extends wi{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wi().fromJSON(s))}return this}};function Yd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ir(r,a,e,o,l,c,0),a}function fu(i,t,e,n,s){let r;if(s===hf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mh(a/n|0,i[a],i[a+1],r);return r&&ms(r,r.next)&&(rr(r),r=r.next),r}function Ti(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ms(e,e.next)||xe(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&sf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jd(i,n,s,r):Zd(i)){t.push(l.i,i.i,c.i),rr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$d(Ti(i),t),ir(i,t,e,n,s,r,2)):a===2&&Kd(i,t,e,n,s,r):ir(Ti(i),t,e,n,s,r,1);break}}}function Zd(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&Fs(s,o,r,l,a,c,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Jd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),m=El(f,_,t,e,n),w=El(x,p,t,e,n),A=i.prevZ,T=i.nextZ;for(;A&&A.z>=m&&T&&T.z<=w;){if(A.x>=f&&A.x<=x&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&Fs(o,h,l,d,c,u,A.x,A.y)&&xe(A.prev,A,A.next)>=0||(A=A.prevZ,T.x>=f&&T.x<=x&&T.y>=_&&T.y<=p&&T!==s&&T!==a&&Fs(o,h,l,d,c,u,T.x,T.y)&&xe(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=x&&A.y>=_&&A.y<=p&&A!==s&&A!==a&&Fs(o,h,l,d,c,u,A.x,A.y)&&xe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;T&&T.z<=w;){if(T.x>=f&&T.x<=x&&T.y>=_&&T.y<=p&&T!==s&&T!==a&&Fs(o,h,l,d,c,u,T.x,T.y)&&xe(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function $d(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ms(n,s)&&mu(n,e,e.next,s)&&sr(n,s)&&sr(s,n)&&(t.push(n.i,e.i,s.i),rr(e),rr(e.next),e=i=s),e=e.next}while(e!==i);return Ti(e)}function Kd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&of(a,o)){let l=gu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),ir(a,t,e,n,s,r,0),ir(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=fu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(af(c))}s.sort(Qd);for(let r=0;r<s.length;r++)e=tf(s[r],e);return e}function Qd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tf(i,t){let e=ef(i,t);if(!e)return t;let n=gu(e,i);return Ti(n,n.next),Ti(e,e.next)}function ef(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ms(i,e))return e;do{if(ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);sr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&nf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function nf(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function sf(i,t,e,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rf(s)}function rf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function El(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function af(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pu(i,t,e,n,s,r,a,o)}function of(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lf(i,t)&&(sr(i,t)&&sr(t,i)&&cf(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||ms(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ms(i,t){return i.x===t.x&&i.y===t.y}function mu(i,t,e,n){let s=aa(xe(i,t,e)),r=aa(xe(i,t,n)),a=aa(xe(e,n,i)),o=aa(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function lf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sr(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function cf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gu(i,t){let e=Rl(i.i,i.x,i.y),n=Rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mh(i,t,e,n){let s=Rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cl=class{static triangulate(t,e,n=2){return Yd(t,e,n)}},_i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gh(t),_h(n,t);let a=t.length;e.forEach(gh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_h(n,e[l]);let o=Cl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ar=class i extends Ee{constructor(t=new qe([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:uf,A,T=!1,b,v,g,S;if(m){A=m.getSpacedPoints(h),T=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,Q),v=new N,g=new N,S=new N}u||(p=0,f=0,_=0,x=0);let C=o.extractPoints(c),R=C.shape,L=C.holes;!_i.isClockWise(R)&&(R=R.reverse());for(let Q=0,ut=L.length;Q<ut;Q++){let lt=L[Q];_i.isClockWise(lt)&&(L[Q]=lt.reverse())}function I(Q){let lt=10000000000000001e-36,At=Q[0];for(let vt=1;vt<=Q.length;vt++){let Wt=vt%Q.length,Nt=Q[Wt],Kt=Nt.x-At.x,ne=Nt.y-At.y,le=Kt*Kt+ne*ne,U=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(At.x),Math.abs(At.y)),Se=lt*U*U;if(le<=Se){Q.splice(Wt,1),vt--;continue}At=Nt}}I(R),L.forEach(I);let O=L.length,z=R;for(let Q=0;Q<O;Q++){let ut=L[Q];R=R.concat(ut)}function W(Q,ut,lt){return ut||Ot("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,lt)}let B=R.length;function Y(Q,ut,lt){let At,vt,Wt,Nt=Q.x-ut.x,Kt=Q.y-ut.y,ne=lt.x-Q.x,le=lt.y-Q.y,U=Nt*Nt+Kt*Kt,Se=Nt*le-Kt*ne;if(Math.abs(Se)>Number.EPSILON){let jt=Math.sqrt(U),de=Math.sqrt(ne*ne+le*le),ft=ut.x-Kt/jt,ye=ut.y+Nt/jt,Bt=lt.x-le/de,Vt=lt.y+ne/de,E=((Bt-ft)*le-(Vt-ye)*ne)/(Nt*le-Kt*ne);At=ft+Nt*E-Q.x,vt=ye+Kt*E-Q.y;let y=At*At+vt*vt;if(y<=2)return new et(At,vt);Wt=Math.sqrt(y/2)}else{let jt=!1;Nt>Number.EPSILON?ne>Number.EPSILON&&(jt=!0):Nt<-Number.EPSILON?ne<-Number.EPSILON&&(jt=!0):Math.sign(Kt)===Math.sign(le)&&(jt=!0),jt?(At=-Kt,vt=Nt,Wt=Math.sqrt(U)):(At=Nt,vt=Kt,Wt=Math.sqrt(U/2))}return new et(At/Wt,vt/Wt)}let H=[];for(let Q=0,ut=z.length,lt=ut-1,At=Q+1;Q<ut;Q++,lt++,At++)lt===ut&&(lt=0),At===ut&&(At=0),H[Q]=Y(z[Q],z[lt],z[At]);let K=[],at,dt=H.concat();for(let Q=0,ut=O;Q<ut;Q++){let lt=L[Q];at=[];for(let At=0,vt=lt.length,Wt=vt-1,Nt=At+1;At<vt;At++,Wt++,Nt++)Wt===vt&&(Wt=0),Nt===vt&&(Nt=0),at[At]=Y(lt[At],lt[Wt],lt[Nt]);K.push(at),dt=dt.concat(at)}let Lt;if(p===0)Lt=_i.triangulateShape(z,L);else{let Q=[],ut=[];for(let lt=0;lt<p;lt++){let At=lt/p,vt=f*Math.cos(At*Math.PI/2),Wt=_*Math.sin(At*Math.PI/2)+x;for(let Nt=0,Kt=z.length;Nt<Kt;Nt++){let ne=W(z[Nt],H[Nt],Wt);Tt(ne.x,ne.y,-vt),At===0&&Q.push(ne)}for(let Nt=0,Kt=O;Nt<Kt;Nt++){let ne=L[Nt];at=K[Nt];let le=[];for(let U=0,Se=ne.length;U<Se;U++){let jt=W(ne[U],at[U],Wt);Tt(jt.x,jt.y,-vt),At===0&&le.push(jt)}At===0&&ut.push(le)}}Lt=_i.triangulateShape(Q,ut)}let q=Lt.length,tt=_+x;for(let Q=0;Q<B;Q++){let ut=u?W(R[Q],dt[Q],tt):R[Q];T?(g.copy(b.normals[0]).multiplyScalar(ut.x),v.copy(b.binormals[0]).multiplyScalar(ut.y),S.copy(A[0]).add(g).add(v),Tt(S.x,S.y,S.z)):Tt(ut.x,ut.y,0)}for(let Q=1;Q<=h;Q++)for(let ut=0;ut<B;ut++){let lt=u?W(R[ut],dt[ut],tt):R[ut];T?(g.copy(b.normals[Q]).multiplyScalar(lt.x),v.copy(b.binormals[Q]).multiplyScalar(lt.y),S.copy(A[Q]).add(g).add(v),Tt(S.x,S.y,S.z)):Tt(lt.x,lt.y,d/h*Q)}for(let Q=p-1;Q>=0;Q--){let ut=Q/p,lt=f*Math.cos(ut*Math.PI/2),At=_*Math.sin(ut*Math.PI/2)+x;for(let vt=0,Wt=z.length;vt<Wt;vt++){let Nt=W(z[vt],H[vt],At);Tt(Nt.x,Nt.y,d+lt)}for(let vt=0,Wt=L.length;vt<Wt;vt++){let Nt=L[vt];at=K[vt];for(let Kt=0,ne=Nt.length;Kt<ne;Kt++){let le=W(Nt[Kt],at[Kt],At);T?Tt(le.x,le.y+A[h-1].y,A[h-1].x+lt):Tt(le.x,le.y,d+lt)}}}ht(),rt();function ht(){let Q=s.length/3;if(u){let ut=0,lt=B*ut;for(let At=0;At<q;At++){let vt=Lt[At];ae(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ut=h+p*2,lt=B*ut;for(let At=0;At<q;At++){let vt=Lt[At];ae(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ut=0;ut<q;ut++){let lt=Lt[ut];ae(lt[2],lt[1],lt[0])}for(let ut=0;ut<q;ut++){let lt=Lt[ut];ae(lt[0]+B*h,lt[1]+B*h,lt[2]+B*h)}}n.addGroup(Q,s.length/3-Q,0)}function rt(){let Q=s.length/3,ut=0;ot(z,ut),ut+=z.length;for(let lt=0,At=L.length;lt<At;lt++){let vt=L[lt];ot(vt,ut),ut+=vt.length}n.addGroup(Q,s.length/3-Q,1)}function ot(Q,ut){let lt=Q.length;for(;--lt>=0;){let At=lt,vt=lt-1;vt<0&&(vt=Q.length-1);for(let Wt=0,Nt=h+p*2;Wt<Nt;Wt++){let Kt=B*Wt,ne=B*(Wt+1),le=ut+At+Kt,U=ut+vt+Kt,Se=ut+vt+ne,jt=ut+At+ne;Ut(le,U,Se,jt)}}}function Tt(Q,ut,lt){l.push(Q),l.push(ut),l.push(lt)}function ae(Q,ut,lt){qt(Q),qt(ut),qt(lt);let At=s.length/3,vt=w.generateTopUV(n,s,At-3,At-2,At-1);ee(vt[0]),ee(vt[1]),ee(vt[2])}function Ut(Q,ut,lt,At){qt(Q),qt(ut),qt(At),qt(ut),qt(lt),qt(At);let vt=s.length/3,Wt=w.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ee(Wt[0]),ee(Wt[1]),ee(Wt[3]),ee(Wt[1]),ee(Wt[2]),ee(Wt[3])}function qt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ee(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return df(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new La[s.type]().fromJSON(s)),new i(n,t.options)}},uf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-d),new et(u,1-_),new et(x,1-m)]:[new et(o,1-l),new et(h,1-d),new et(f,1-_),new et(p,1-m)]}};function df(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gs=class i extends Ee{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new N,u=new et,f=new N,_=new N,x=new N,p=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(_)}for(let w=0;w<=e;w++){let A=n+w*h*s,T=Math.sin(A),b=Math.cos(A);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*T,d.y=t[v].y,d.z=t[v].x*b,a.push(d.x,d.y,d.z),u.x=w/e,u.y=v/(t.length-1),o.push(u.x,u.y);let g=l[3*v+0]*T,S=l[3*v+1],C=l[3*v+0]*b;c.push(g,S,C)}}for(let w=0;w<e;w++)for(let A=0;A<t.length-1;A++){let T=A+w*t.length,b=T,v=T+t.length,g=T+t.length+1,S=T+1;r.push(b,v,S),r.push(g,S,v)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ai=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],x=[],p=[];for(let m=0;m<h;m++){let w=m*u-a;for(let A=0;A<c;A++){let T=A*d-r;_.push(T,-w,0),x.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let A=w+c*m,T=w+c*(m+1),b=w+1+c*(m+1),v=w+1+c*m;f.push(A,T,v),f.push(T,b,v)}this.setIndex(f),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],_=[],x=[],p=[];for(let m=0;m<=n;m++){let w=[],A=m/n,T=a+A*o,b=t*Math.cos(T),v=Math.sqrt(t*t-b*b),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let C=S/e,R=s+C*r;d.x=-v*Math.cos(R),d.y=b,d.z=v*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(C+g,1-A),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let A=h[m][w+1],T=h[m][w],b=h[m+1][w],v=h[m+1][w+1];(m!==0||a>0)&&f.push(A,T,v),(m!==n-1||l<Math.PI)&&f.push(T,b,v)}this.setIndex(f),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var lr=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,_=new N;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=s;m++){let w=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(w),f.y=(t+e*Math.cos(p))*Math.sin(w),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(m/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,w=(s+1)*(x-1)+p-1,A=(s+1)*(x-1)+p,T=(s+1)*x+p;l.push(m,w,T),l.push(w,A,T)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var cr=class i extends Ee{constructor(t=new er(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new et,h=new N,d=[],u=[],f=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function x(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),w(),m()}function p(A){h=t.getPointAt(A/e,h);let T=a.normals[A],b=a.binormals[A];for(let v=0;v<=s;v++){let g=v/s*Math.PI*2,S=Math.sin(g),C=-Math.cos(g);l.x=C*T.x+S*b.x,l.y=C*T.y+S*b.y,l.z=C*T.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let T=1;T<=s;T++){let b=(s+1)*(A-1)+(T-1),v=(s+1)*A+(T-1),g=(s+1)*A+T,S=(s+1)*(A-1)+T;_.push(b,v,S),_.push(v,g,S)}}function w(){for(let A=0;A<=e;A++)for(let T=0;T<=s;T++)c.x=A/e,c.y=T/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new La[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ni(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xh(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Ni(i[e]);for(let s in n)t[s]=n[s]}return t}function xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ff(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function oc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var _u={clone:Ni,merge:Ge},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ei=class extends Kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return an('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){an('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ua=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-n;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,l=2*n-e;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),x=_*_,p=x*_,m=-u*p+2*u*x-u*_,w=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*_+1,A=(-1-f)*p+(1.5+f)*x+.5*_,T=f*p-f*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+w*a[c+b]+A*a[l+b]+T*a[d+b];return r}},Ba=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},za=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ga=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),x=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let x=a[c+_],p=a[l+_],m=f*u+_*2,w=d[m],A=d[m+1],T=t*u+_*2,b=h[T],v=h[T+1],g=_f(n,e,w,b,s);r[_]=xu(g,x,A,v,p)}return r}};function xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _f(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=gf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(vh(this.settings.inTangents,t),vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let x=e[d+_];if(x!==e[u+_]||x!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Sa;var Qn=class extends nn{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=zs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="color";var Va=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="number";var Ha=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends nn{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=zs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new Xa,qa=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Sl=new ce,Mh=new N,Sh=new N,dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new N,ca=new bn,vn=new N,fr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(la,ca,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yn=new N,bh=new et,wh=new et,Le=class extends fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,bh,wh),e.subVectors(wh,bh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pl=class extends dr{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0}},pr=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mr=class extends fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends dr{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ei=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ji=-90,Qi=1,_s=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(ji,Qi,t,e);s.layers=this.layers,this.add(s);let r=new Le(ji,Qi,t,e);r.layers=this.layers,this.add(r);let a=new Le(ji,Qi,t,e);a.layers=this.layers,this.add(a);let o=new Le(ji,Qi,t,e);o.layers=this.layers,this.add(o);let l=new Le(ji,Qi,t,e);l.layers=this.layers,this.add(l);let c=new Le(ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ya=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lc="\\[\\]\\.:\\/",xf=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",vf="[^"+lc.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",cc),Mf=/(WCOD+)?/.source.replace("WCOD",vf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),wf=new RegExp("^"+yf+Mf+Sf+bf+"$"),Tf=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],Ll=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(t){let e=wf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Ll;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var Th=new ce,gr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(Ah),n}};function Ah(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Dl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function hc(i,t,e,n){let s=Af(n);switch(e){case Ql:return i*t;case ja:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case to:return i*t*2/s.components*s.byteLength;case tc:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case eo:return i*t*4/s.components*s.byteLength;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(t,8)/4;case no:case so:return Math.max(i,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case wr:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Po:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tr:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Af(i){switch(i){case Ye:case Jl:return{byteLength:1,components:1};case ys:case $l:case Je:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case gn:case Ja:case Ze:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let x=u[f],p=u[_];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,x=u.length;_<x;_++){let p=u[_];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ANISOTROPY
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform float backgroundBlurriness;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Nf,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:Gf,batching_pars_vertex:kf,batching_vertex:Vf,begin_vertex:Hf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Kf,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:tp,color_vertex:ep,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:_p,fog_pars_fragment:xp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ap,lights_phong_fragment:Ep,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Lp,lights_fragment_end:Np,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:zp,map_pars_fragment:Gp,map_particle_fragment:kp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:$p,normal_fragment_maps:Kp,normal_pars_fragment:jp,normal_pars_vertex:Qp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:_m,skinbase_vertex:xm,skinning_pars_vertex:vm,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:bm,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:Em,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Pm,worldpos_vertex:Im,background_vert:Lm,background_frag:Nm,backgroundCube_vert:Dm,backgroundCube_frag:Um,cube_vert:Fm,cube_frag:Om,depth_vert:Bm,depth_frag:zm,distance_vert:Gm,distance_frag:km,equirect_vert:Vm,equirect_frag:Hm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:$m,meshmatcap_frag:Km,meshnormal_vert:jm,meshnormal_frag:Qm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},Rr=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Si(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Ci});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===mn&&(e.minFilter=Ae),new _s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _s(1,10,null),this._boxMesh=new ze(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===pn||t.mapping===ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zo(i,t,e){return new Rr(i,{minFilter:mn,generateMipmaps:t,type:Je,colorSpace:xi,depthBuffer:e})}function ws(i,t,e){return new An({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:De,blending:Ci,depthTest:!1,depthWrite:!1})}function yu(i){return ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(i){return ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,Su=256,f0=512,fc=class{constructor(t){this._cubeMapGenerator=new Bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),d0),o=Math.min(2*a,Su),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zo(a,!1,!1),n.texture.minFilter=Ae);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===pn||t.mapping===ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Do(s),Su),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p0(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Pn={basic:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([bt.points,bt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([bt.common,bt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([bt.sprite,bt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Ge([bt.common,bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Ge([bt.lights,bt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Pn.physical={uniforms:Ge([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Fo={r:0,b:0,g:0},m0=new ce,Vu=new Ht;Vu.set(-1,0,0,0,1,0,0,0,1);function g0(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function x(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let g=v.mapping;(g===pn||g===ii||g===xr||g===vr)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(b):v=t.get(v)}return v}function p(b){let v=b.background,g=f.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(b,g));let S=b.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==S){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new fc(i)),g.renderTarget=_.fromTexture(v,S,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(b){let v=!1,g=x(b);g===null?A(a,o):g&&g.isColor&&(A(g,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(b,v){let g=x(v);g&&g.isCubeTexture?(c===void 0&&(c=new ze(new $n(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ni(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=se.getTransfer(g.colorSpace)!==ue,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ze(new Ai(2,2),new An({name:"BackgroundMaterial",uniforms:Ni(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=se.getTransfer(g.colorSpace)!==ue,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,v){b.getRGB(Fo,oc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,v,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),o=v,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:m,addToRenderList:w,dispose:T}}function _0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,I,O,z){let W=!1,B=d(L,O,I,F);r!==B&&(r=B,c(r.object)),W=f(L,O,I,z),W&&_(L,O,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(L,F,I,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,F,I,O){let z=O.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let B=L.isInstancedMesh===!0?L.id:0,Y=W[B];Y===void 0&&(Y={},W[B]=Y);let H=Y[I.id];H===void 0&&(H={},Y[I.id]=H);let K=H[z];return K===void 0&&(K=u(l()),H[z]=K),K}function u(L){let F=[],I=[],O=[];for(let z=0;z<e;z++)F[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:O,object:L,attributes:{},index:null}}function f(L,F,I,O){let z=r.attributes,W=F.attributes,B=0,Y=I.getAttributes();for(let H in Y)if(Y[H].location>=0){let at=z[H],dt=W[H];if(dt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function _(L,F,I,O){let z={},W=F.attributes,B=0,Y=I.getAttributes();for(let H in Y)if(Y[H].location>=0){let at=W[H];at===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),z[H]=dt,B++}r.attributes=z,r.attributesNum=B,r.index=O}function x(){let L=r.newAttributes;for(let F=0,I=L.length;F<I;F++)L[F]=0}function p(L){m(L,0)}function m(L,F){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),z[L]!==F&&(i.vertexAttribDivisor(L,F),z[L]=F)}function w(){let L=r.newAttributes,F=r.enabledAttributes;for(let I=0,O=F.length;I<O;I++)F[I]!==L[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function A(L,F,I,O,z,W,B){B===!0?i.vertexAttribIPointer(L,F,I,z,W):i.vertexAttribPointer(L,F,I,O,z,W)}function T(L,F,I,O){x();let z=O.attributes,W=I.getAttributes(),B=F.defaultAttributeValues;for(let Y in W){let H=W[Y];if(H.location>=0){let K=z[Y];if(K===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let at=K.normalized,dt=K.itemSize,Lt=t.get(K);if(Lt===void 0)continue;let q=Lt.buffer,tt=Lt.type,ht=Lt.bytesPerElement,rt=tt===i.INT||tt===i.UNSIGNED_INT||K.gpuType===Ja;if(K.isInterleavedBufferAttribute){let ot=K.data,Tt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ae=K.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ut=0;Ut<H.locationSize;Ut++)m(H.location+Ut,ot.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ut=0;Ut<H.locationSize;Ut++)p(H.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ut=0;Ut<H.locationSize;Ut++)A(H.location+Ut,dt/H.locationSize,tt,at,Tt*ht,(ae+dt/H.locationSize*Ut)*ht,rt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot,K.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<H.locationSize;ot++)p(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ot=0;ot<H.locationSize;ot++)A(H.location+ot,dt/H.locationSize,tt,at,dt*ht,dt/H.locationSize*ot*ht,rt)}}else if(B!==void 0){let at=B[Y];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(H.location,at);break;case 3:i.vertexAttrib3fv(H.location,at);break;case 4:i.vertexAttrib4fv(H.location,at);break;default:i.vertexAttrib1fv(H.location,at)}}}}w()}function b(){C();for(let L in n){let F=n[L];for(let I in F){let O=F[I];for(let z in O){let W=O[z];for(let B in W)h(W[B].object),delete W[B];delete O[z]}}delete n[L]}}function v(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let I in F){let O=F[I];for(let z in O){let W=O[z];for(let B in W)h(W[B].object),delete W[B];delete O[z]}}delete n[L.id]}function g(L){for(let F in n){let I=n[F];for(let O in I){let z=I[O];if(z[L.id]===void 0)continue;let W=z[L.id];for(let B in W)h(W[B].object),delete W[B];delete z[L.id]}}}function S(L){for(let F in n){let I=n[F],O=L.isInstancedMesh===!0?L.id:0,z=I[O];if(z!==void 0){for(let W in z){let B=z[W];for(let Y in B)h(B[Y].object),delete B[Y];delete z[W]}delete I[O],Object.keys(I).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function x0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==$e&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ye&&g!==Ze&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:T,maxSamples:b,samples:v}}function y0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qe,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,A=w*4,T=m.clippingState||null;l.value=T,T=h(_,u,A,f);for(let b=0;b!==A;++b)T[b]=e[b];m.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,_!==!0||p===null){let m=f+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,T=f;A!==x;++A,T+=4)a.copy(d[A]).applyMatrix4(w,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var bu=256,M0=3,S0=20,Hu=256,Wu=16,b0=3,w0=new N,T0=new Xt,Ss=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=w0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(T0));let p=new _s(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bu,Do(t))}_fromTexture(t,e){t.mapping===pn||t.mapping===ii?this._setSize(t.image.length===0?bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zo(t,!1,!1),n=Math.log2(t)-M0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A0(),this._integrationMaterial=E0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function A0(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function E0(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function R0(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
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
	`)}function C0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===xr||f===vr)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let x=new Rr(_.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===xr||f===vr,x=f===pn||f===ii;if(_||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ss(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return _&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new Ss(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===xr?u.mapping=pn:f===vr&&(u.mapping=ii),u}function l(u){let f=0,_=6;for(let x=0;x<_;x++)u[x]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function P0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&an("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){let x=_.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function d(_){let x=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let w=x!==null?x.count:p.count-1,A=p.count>=65535?cs:ls,T=new A(Math.ceil(w/3)*6,1),b=T.array;if(x!==null){let g=x.array;m=x.version;for(let S=0,C=0;S<w;S+=3){let R=g[S+0],L=g[S+1],F=g[S+2];b[C++]=R,b[C++]=L,b[C++]=L,b[C++]=F,b[C++]=F,b[C++]=R}}else{m=p.version;for(let g=0,S=0;g<w;g+=3){let C=g+0,R=g+1,L=g+2;b[S++]=C,b[S++]=R,b[S++]=R,b[S++]=L,b[S++]=L,b[S++]=C}}T.version=m;let v=r.get(_);v&&t.remove(v),r.set(_,T)}function u(_){let x=r.get(_);if(x){let p=_.index;p!==null&&x.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function L0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),x===!0&&(A=3);let T=o.attributes.position.count*A,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let v=new Float32Array(T*b*4*d),g=new Hs(v,T,b,d);g.type=Ze,g.needsUpdate=!0;let S=A*4;for(let R=0;R<d;R++){let L=p[R],F=m[R],I=w[R],O=T*b*4*R;for(let z=0;z<L.count;z++){let W=z*S;f===!0&&(s.fromBufferAttribute(L,z),v[O+W+0]=s.x,v[O+W+1]=s.y,v[O+W+2]=s.z,v[O+W+3]=0),_===!0&&(s.fromBufferAttribute(F,z),v[O+W+4]=s.x,v[O+W+5]=s.y,v[O+W+6]=s.z,v[O+W+7]=0),x===!0&&(s.fromBufferAttribute(I,z),v[O+W+8]=s.x,v[O+W+9]=s.y,v[O+W+10]=s.z,v[O+W+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new et(T,b)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function U0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var F0={[kl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Ii]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function O0(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(h,d),f=new mr(-1,1,1,-1,0,1),_=null,x=null,p=!1,m,w=null,A=[],T=!1,b=performance.now();this.setSize=function(v,g){a.setSize(v,g),o!==null&&o.setSize(v,g),l!==null&&l.setSize(v,g);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(v,g)}},this.setEffects=function(v){A=v,T=A.length>0&&A[0].isRenderPass===!0;let g=a.width,S=a.height;A.length>0&&o===null&&(o=new tn(g,S,{type:Je,depthBuffer:!1,stencilBuffer:!1}),l=new tn(g,S,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Gn(g,S),r===!0&&(c.format=Rn,c.type=Li)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<A.length;R++){let L=A[R];L.setSize&&L.setSize(g,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(v,g){if(p||v.toneMapping===En&&A.length===0)return!1;if(w=g,g!==null){let S=g.width,C=g.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return T===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=En,!0},this.hasRenderPass=function(){return T},this.end=function(v){v.toneMapping=m,p=!0;let g=performance.now(),S=(g-b)/1e3;b=g;let C=a,R=o;for(let L=0;L<A.length;L++){let F=A[L];F.enabled!==!1&&(F.render(v,R,C,S),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(_!==v.outputColorSpace||x!==v.toneMapping){_=v.outputColorSpace,x=v.toneMapping,d.defines={},se.getTransfer(_)===ue&&(d.defines.SRGB_TRANSFER="");let L=F0[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(w),v.render(u,f),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Xu=new He,qu=new Gn(1,1),Yu=new Js(1),Zu=new Hs,Ju=new Aa,$u=new Si,wu=[],Tu=[],Au=new Float32Array(16),Eu=new Float32Array(9),Ru=new Float32Array(4);function Ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),Ce(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Ce(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),Ce(e,n)}}function X0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(qu):r=Xu,e.setTexture2D(t||r,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ju,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(Yu):r=$u,e.setTextureCube(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function ig(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return G0;case 35666:return k0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return J0;case 36294:return $0;case 36295:return K0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,t){i.uniform1fv(this.addr,t)}function rg(i,t){let e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function ag(i,t){let e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function og(i,t){let e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function lg(i,t){let e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cg(i,t){let e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hg(i,t){let e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ug(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function fg(i,t){i.uniform3iv(this.addr,t)}function pg(i,t){i.uniform4iv(this.addr,t)}function mg(i,t){i.uniform1uiv(this.addr,t)}function gg(i,t){i.uniform2uiv(this.addr,t)}function _g(i,t){i.uniform3uiv(this.addr,t)}function xg(i,t){i.uniform4uiv(this.addr,t)}function vg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(qu):a=Xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ju,r[a])}function Mg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(Yu):a=$u;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zu,r[a])}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}var pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}},mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(e,c===void 0?new pc(o,i,t):new mc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new gc(o),Cu(e,d)),e=d}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tg=37297,Ag=0;function Eg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Iu=new Ht;function Rg(i){se._getMatrix(Iu,se.workingColorSpace,i);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Eg(i.getShaderSource(t),o)}else return r}function Cg(i,t){let e=Rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pg={[kl]:"Linear",[Vl]:"Reinhard",[Hl]:"Cineon",[Ii]:"ACESFilmic",[Xl]:"AgX",[ql]:"Neutral",[Wl]:"Custom"};function Ig(i,t){let e=Pg[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new N;function Lg(){se.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Er(i){return i!==""}function Nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(Fg,Og)}function Og(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _c(e)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(Bg,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Gg={[Ri]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function kg(i){return Gg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vg={[ii]:"ENVMAP_MODE_REFRACTION"};function Hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wg={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Jh]:"ENVMAP_BLENDING_ADD"};function Xg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wg[i.combine]||"ENVMAP_BLENDING_NONE"}function qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hg(e),d=Xg(e),u=Ng(e),f=Dg(r),_=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(x=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?$t.tonemapping_pars_fragment:"",e.toneMapping!==En?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=_c(a),a=Nu(a,e),a=Du(a,e),o=_c(o),o=Nu(o,e),o=Du(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=m+x+a,A=m+p+o,T=Pu(s,s.VERTEX_SHADER,w),b=Pu(s,s.FRAGMENT_SHADER,A);s.attachShader(_,T),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(b)||"",O=L.trim(),z=F.trim(),W=I.trim(),B=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,b);else{let H=Lu(s,T,"vertex"),K=Lu(s,b,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+H+`
`+K)}else O!==""?Gt("WebGLProgram: Program Info Log:",O):(z===""||W==="")&&(Y=!1);Y&&(R.diagnostics={runnable:B,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:W,prefix:p}})}s.deleteShader(T),s.deleteShader(b),g=new Ms(s,_),S=Ug(s,_)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,Tg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}var Yg=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vc(t),e.set(t,n)),n}},vc=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Zg(i){return i===si||i===wr||i===Tr}function Jg(i,t,e,n,s,r){let a=new rs,o=new xc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,C,R,L,F){let I=R.fog,O=L.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||z,W),Y=u[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Gt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=K!==void 0?K.length:0,dt=0;O.morphAttributes.position!==void 0&&(dt=1),O.morphAttributes.normal!==void 0&&(dt=2),O.morphAttributes.color!==void 0&&(dt=3);let Lt,q,tt,ht;if(Y){let St=Pn[Y];Lt=St.vertexShader,q=St.fragmentShader}else{Lt=g.vertexShader,q=g.fragmentShader;let St=o.getVertexShaderStage(g),Zt=o.getFragmentShaderStage(g);o.update(g,St,Zt),tt=St.id,ht=Zt.id}let rt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Tt=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,Ut=!!g.map,qt=!!g.matcap,ee=!!B,Q=ee&&B.isPMREMTexture===!0,ut=!!g.aoMap,lt=!!g.lightMap,At=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Wt=!!g.displacementMap,Nt=!!g.emissiveMap,Kt=!!g.metalnessMap,ne=!!g.roughnessMap,le=g.anisotropy>0,U=g.clearcoat>0,Se=g.diffuseRoughness>0,jt=g.dispersion>0,de=g.retroreflectivity>0,ft=g.iridescence>0,ye=g.sheen>0,Bt=g.transmission>0,Vt=le&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,y=U&&!!g.clearcoatNormalMap,G=U&&!!g.clearcoatRoughnessMap,nt=Se&&!!g.diffuseRoughnessMap,j=ft&&!!g.iridescenceMap,pt=ft&&!!g.iridescenceThicknessMap,gt=ye&&!!g.sheenColorMap,J=ye&&!!g.sheenRoughnessMap,$=!!g.specularMap,mt=!!g.specularColorMap,Et=!!g.specularIntensityMap,P=Bt&&!!g.transmissionMap,Z=Bt&&!!g.thicknessMap,it=!!g.gradientMap,ct=!!g.alphaMap,yt=g.alphaTest>0,Mt=!!g.alphaHash,zt=!!g.extensions,st=En;g.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Yt=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,It={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:q,defines:g.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&L.instanceColor!==null,instancingMorph:Tt&&L.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ut,matcap:qt,envMap:ee,envMapMode:ee&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?Yt.length-1:null,envMapSize:Q?Yt[0].width:null,aoMap:ut,lightMap:lt,bumpMap:At,normalMap:vt,displacementMap:Wt,emissiveMap:Nt,normalMapObjectSpace:vt&&g.normalMapType===jh,normalMapTangentSpace:vt&&g.normalMapType===No,packedNormalMap:vt&&g.normalMapType===No&&Zg(g.normalMap.format),metalnessMap:Kt,roughnessMap:ne,anisotropy:le,anisotropyMap:Vt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Se,diffuseRoughnessMap:nt,dispersion:jt,retroreflection:de,iridescence:ft,iridescenceMap:j,iridescenceThicknessMap:pt,sheen:ye,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:$,specularColorMap:mt,specularIntensityMap:Et,transmission:Bt,transmissionMap:P,thicknessMap:Z,gradientMap:it,opaque:g.transparent===!1&&g.blending===vs&&g.alphaToCoverage===!1,alphaMap:ct,alphaTest:yt,alphaHash:Mt,combine:g.combine,mapUv:Ut&&f(g.map.channel),aoMapUv:ut&&f(g.aoMap.channel),lightMapUv:lt&&f(g.lightMap.channel),bumpMapUv:At&&f(g.bumpMap.channel),normalMapUv:vt&&f(g.normalMap.channel),displacementMapUv:Wt&&f(g.displacementMap.channel),emissiveMapUv:Nt&&f(g.emissiveMap.channel),metalnessMapUv:Kt&&f(g.metalnessMap.channel),roughnessMapUv:ne&&f(g.roughnessMap.channel),anisotropyMapUv:Vt&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:mt&&f(g.specularColorMap.channel),specularIntensityMapUv:Et&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:ct&&f(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(vt||le),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ut||ct),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ut&&g.map.isVideoTexture===!0&&se.getTransfer(g.map.colorSpace)===ue,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&se.getTransfer(g.emissiveMap.colorSpace)===ue,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===De,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function x(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let S=u[g.type],C;if(S){let R=Pn[S];C=_u.clone(R.uniforms)}else C=g.uniforms;return C}function A(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new qg(i,S,g,s),c.push(C),h.set(S,C)),C}function T(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function v(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:w,acquireProgram:A,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:v}}function $g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,x,p,m){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},i[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=_,w.materialVariant=a(u),w.groupOrder=x,w.renderOrder=u.renderOrder,w.z=p,w.group=m),t++,w}function l(u,f,_,x,p,m,w){w.reversedDepth===!0&&(p=-p);let A=o(u,f,_,x,p,m);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(u,f,_,x,p,m){let w=o(u,f,_,x,p,m);_.transmission>0?n.unshift(w):_.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||Kg),n.length>1&&n.sort(f||Ou),s.length>1&&s.sort(f||Ou)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function jg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Xt};break;case"SpotLight":e={position:new N,direction:new N,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e_=0;function n_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i_(i){let t=new Qg,e=t_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ce,a=new ce;function o(c){let h=0,d=0,u=0,f=0,_=0,x=0,p=0,m=0,w=0,A=0,T=0,b=0,v=0,g=0,S=0,C=0;c.sort(n_);for(let L=0,F=c.length;L<F;L++){let I=c[L],O=I.color,z=I.intensity,W=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===si?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,d+=O.g*z,u+=O.b*z;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,K=e.get(I);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=B;let at=H.getViewportCount();for(let dt=0;dt<at;dt++)n.sunShadowMatrix[x+dt]=H.getMatrix(dt),n.sunShadowCascade[x+dt]=H._cascadeData[dt];x+=at,_++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,K=e.get(I);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(O).multiplyScalar(z),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[w]=Y;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[w]=H.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[w]=K,n.spotShadowMap[w]=B,g++}w++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(O).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=Y,A++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let H=I.shadow,K=e.get(I);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(z),Y.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[T]=Y,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==w||R.rectAreaLength!==A||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=A,n.point.length=m,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=w,R.rectAreaLength=A,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=g,R.numSpotMaps=S,n.version=e_++)}function l(c,h){let d=0,u=0,f=0,_=0,x=0,p=0,m=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let T=c[w];if(T.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(T.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),_++}else if(T.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function zu(i){let t=new i_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zu(i),t.set(s,[o])):r>=a.length?(o=new zu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,o_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],l_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Gu=new ce,Ar=new N,dc=new N;function c_(i,t,e){let n=new Jn,s=new et,r=new et,a=new pe,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,d={[ni]:De,[De]:ni,[on]:on},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ee;_.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let m=this.type;this.render=function(v,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Ch&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=m!==this.type;I&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=v.length;O<z;O++){let W=v[O],B=W.shadow;if(B===void 0){Gt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xs){if(W.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new tn(s.x,s.y,{format:si,type:Je,minFilter:Ae,magFilter:Ae,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Gn(s.x,s.y,Ze),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Mn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ve,B.map.depthTexture.magFilter=ve}else W.isPointLight?(B.map=new Rr(s.x),B.map.depthTexture=new Js(s.x,gn)):(B.map=new tn(s.x,s.y),B.map.depthTexture=new Gn(s.x,s.y,gn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Mn,this.type===Ri?(B.map.depthTexture.compareFunction=H?nc:ec,B.map.depthTexture.minFilter=Ae,B.map.depthTexture.magFilter=Ae):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ve,B.map.depthTexture.magFilter=ve);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,S);let at=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let dt=0;dt<K;dt++){let Lt=B.getCamera(dt);if(W.isPointLight){let q=B.camera,tt=B.matrix,ht=W.distance||q.far;ht!==q.far&&(q.far=ht,q.updateProjectionMatrix()),Ar.setFromMatrixPosition(W.matrixWorld),q.position.copy(Ar),dc.copy(q.position),dc.add(o_[dt]),q.up.copy(l_[dt]),q.lookAt(dc),q.updateMatrixWorld(),tt.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Gu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Gu,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(dt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(a)}n=B.getFrustum(dt),T(g,S,Lt,W,at,this.type)}B.isPointLightShadow!==!0&&this.type===xs&&w(B,S),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,L)};function w(v,g){let S=t.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new tn(s.x,s.y,{format:si,type:Je}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,S,f,x,null)}function A(v,g,S,C){let R=null,L=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=R.uuid,I=g.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let z=O[I];z===void 0&&(z=R.clone(),O[I]=z,g.addEventListener("dispose",b)),R=z}if(R.visible=g.visible,R.wireframe=g.wireframe,C===xs?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function T(v,g,S,C,R,L){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===xs)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let O=t.update(v),z=v.material;if(Array.isArray(z)){let W=O.groups;for(let B=0,Y=W.length;B<Y;B++){let H=W[B],K=z[H.materialIndex];if(K&&K.visible){let at=A(v,K,C,L);v.onBeforeShadow(i,v,g,S,O,at,H),i.renderBufferDirect(S,null,O,at,v,H),v.onAfterShadow(i,v,g,S,O,at,H)}}}else if(z.visible){let W=A(v,z,C,L);v.onBeforeShadow(i,v,g,S,O,W,null),i.renderBufferDirect(S,null,O,W,v,null),v.onAfterShadow(i,v,g,S,O,W,null)}}let I=v.children;for(let O=0,z=I.length;O<z;O++)T(I[O],g,S,C,R,L)}function b(v){v.target.removeEventListener("dispose",b);for(let S in c){let C=c[S],R=v.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function h_(i,t){function e(){let P=!1,Z=new pe,it=null,ct=new pe(0,0,0,0);return{setMask:function(yt){it!==yt&&!P&&(i.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){P=yt},setClear:function(yt,Mt,zt,st,Yt){Yt===!0&&(yt*=st,Mt*=st,zt*=st),Z.set(yt,Mt,zt,st),ct.equals(Z)===!1&&(i.clearColor(yt,Mt,zt,st),ct.copy(Z))},reset:function(){P=!1,it=null,ct.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,it=null,ct=null,yt=null;return{setReversed:function(Mt){if(Z!==Mt){let zt=t.get("EXT_clip_control");Mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let st=yt;yt=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(Mt){Mt?ot(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Mt){it!==Mt&&!P&&(i.depthMask(Mt),it=Mt)},setFunc:function(Mt){if(Z&&(Mt=lu[Mt]),ct!==Mt){switch(Mt){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,Z&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){P=!1,it=null,ct=null,yt=null,Z=!1}}}function s(){let P=!1,Z=null,it=null,ct=null,yt=null,Mt=null,zt=null,st=null,Yt=null;return{setTest:function(It){P||(It?ot(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(It){Z!==It&&!P&&(i.stencilMask(It),Z=It)},setFunc:function(It,St,Zt){(it!==It||ct!==St||yt!==Zt)&&(i.stencilFunc(It,St,Zt),it=It,ct=St,yt=Zt)},setOp:function(It,St,Zt){(Mt!==It||zt!==St||st!==Zt)&&(i.stencilOp(It,St,Zt),Mt=It,zt=St,st=Zt)},setLocked:function(It){P=It},setClear:function(It){Yt!==It&&(i.clearStencil(It),Yt=It)},reset:function(){P=!1,Z=null,it=null,ct=null,yt=null,Mt=null,zt=null,st=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],x=null,p=!1,m=null,w=null,A=null,T=null,b=null,v=null,g=null,S=new Xt(0,0,0),C=0,R=!1,L=null,F=null,I=null,O=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Y>=2);let K=null,at={},dt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),q=new pe().fromArray(dt),tt=new pe().fromArray(Lt);function ht(P,Z,it,ct){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<it;zt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let rt={};rt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(es),vt(!1),Wt(Ul),ot(i.CULL_FACE),lt(Ci);function ot(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Tt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ae(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function Ut(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function qt(P,Z){let it=_,ct=!1;if(P){it=f.get(Z),it===void 0&&(it=[],f.set(Z,it));let yt=P.textures;if(it.length!==yt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,zt=yt.length;Mt<zt;Mt++)it[Mt]=i.COLOR_ATTACHMENT0+Mt;it.length=yt.length,ct=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ct=!0);ct&&i.drawBuffers(it)}function ee(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let Q={[Pi]:i.FUNC_ADD,[Ih]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};Q[Nh]=i.MIN,Q[Dh]=i.MAX;let ut={[Uh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(P,Z,it,ct,yt,Mt,zt,st,Yt,It){if(P===Ci){p===!0&&(Tt(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),P!==Ph){if(P!==m||It!==R){if((w!==Pi||b!==Pi)&&(i.blendEquation(i.FUNC_ADD),w=Pi,b=Pi),It)switch(P){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",P);break}else switch(P){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",P);break}A=null,T=null,v=null,g=null,S.set(0,0,0),C=0,m=P,R=It}return}yt=yt||Z,Mt=Mt||it,zt=zt||ct,(Z!==w||yt!==b)&&(i.blendEquationSeparate(Q[Z],Q[yt]),w=Z,b=yt),(it!==A||ct!==T||Mt!==v||zt!==g)&&(i.blendFuncSeparate(ut[it],ut[ct],ut[Mt],ut[zt]),A=it,T=ct,v=Mt,g=zt),(st.equals(S)===!1||Yt!==C)&&(i.blendColor(st.r,st.g,st.b,Yt),S.copy(st),C=Yt),m=P,R=!1}function At(P,Z){P.side===on?Tt(i.CULL_FACE):ot(i.CULL_FACE);let it=P.side===De;Z&&(it=!it),vt(it),P.blending===vs&&P.transparent===!1?lt(Ci):lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Kt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Wt(P){P!==Eh?(ot(i.CULL_FACE),P!==F&&(P===Ul?i.cullFace(i.BACK):P===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),F=P}function Nt(P){P!==I&&(B&&i.lineWidth(P),I=P)}function Kt(P,Z,it){P?(ot(i.POLYGON_OFFSET_FILL),(O!==Z||z!==it)&&(O=Z,z=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):Tt(i.POLYGON_OFFSET_FILL)}function ne(P){P?ot(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function le(P){P===void 0&&(P=i.TEXTURE0+W-1),K!==P&&(i.activeTexture(P),K=P)}function U(P,Z,it){it===void 0&&(K===null?it=i.TEXTURE0+W-1:it=K);let ct=at[it];ct===void 0&&(ct={type:void 0,texture:void 0},at[it]=ct),(ct.type!==P||ct.texture!==Z)&&(K!==it&&(i.activeTexture(it),K=it),i.bindTexture(P,Z||rt[P]),ct.type=P,ct.texture=Z)}function Se(){let P=at[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function ft(){try{i.texSubImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function ye(){try{i.texSubImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){Ot("WebGLState:",P)}}function nt(){try{i.texImage3D(...arguments)}catch(P){Ot("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function pt(P,Z){d[P]!==Z&&(i.pixelStorei(P,Z),d[P]=Z)}function gt(P){q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function J(P){tt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),tt.copy(P))}function $(P,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let ct=it.get(P);ct===void 0&&(ct=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ct,ct),it.set(P,ct))}function mt(P,Z,it){let yt=c.get(Z).get(P);l[yt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,it),l[yt]=it)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,at={},u={},l={},f=new WeakMap,_=[],x=null,p=!1,m=null,w=null,A=null,T=null,b=null,v=null,g=null,S=new Xt(0,0,0),C=0,R=!1,L=null,F=null,I=null,O=null,z=null,q.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Tt,bindFramebuffer:ae,getBoundFramebuffer:Ut,drawBuffers:qt,useProgram:ee,setBlending:lt,setMaterial:At,setFlipSided:vt,setCullFace:Wt,setLineWidth:Nt,setPolygonOffset:Kt,setScissorTest:ne,activeTexture:le,bindTexture:U,unbindTexture:Se,compressedTexImage2D:jt,compressedTexImage3D:de,texImage2D:G,texImage3D:nt,pixelStorei:pt,getParameter:j,updateUBOMapping:$,uniformBlockBinding:mt,texStorage2D:E,texStorage3D:y,texSubImage2D:ft,texSubImage3D:ye,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Vt,scissor:gt,viewport:J,reset:Et}}function u_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return p?new OffscreenCanvas(E,y):ks("canvas")}function w(E,y,G){let nt=1,j=Vt(E);if((j.width>G||j.height>G)&&(nt=G/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let pt=Math.floor(nt*j.width),gt=Math.floor(nt*j.height);u===void 0&&(u=m(pt,gt));let J=y?m(pt,gt):u;return J.width=pt,J.height=gt,J.getContext("2d").drawImage(E,0,0,pt,gt),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+pt+"x"+gt+")."),J}else return"data"in E&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function A(E){return E.type===Ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,y,G,nt,j,pt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt;nt&&(gt=t.get("EXT_texture_norm16"),gt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),G===i.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),y===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),G===i.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),G===i.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let $=pt?Gs:se.getTransfer(j);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=$===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),G===i.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(E,y){let G;return E?y===null||y===gn||y===Li?G=i.DEPTH24_STENCIL8:y===Ze?G=i.DEPTH32F_STENCIL8:y===ys&&(G=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gn||y===Li?G=i.DEPTH_COMPONENT24:y===Ze?G=i.DEPTH_COMPONENT32F:y===ys&&(G=i.DEPTH_COMPONENT16),G}function S(E,y){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==ve&&E.minFilter!==Ae?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function C(E){let y=new WeakRef(E);n.get(E).__ref=y,_.add(y),x.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(_.delete(y),x.unregister(y))}function L(E){I(E.target)}function F(E){O(E.target)}function I(E){E.removeEventListener("dispose",L),R(E),W(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function O(E){E.removeEventListener("dispose",F),R(E),Y(E)}function z(){for(let E of _){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):I(y))}_.clear(),d.clear()}function W(E){let y=n.get(E);if(y.__webglInit===void 0)return;let G=E.source,nt=f.get(G);if(nt){let j=nt[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(E),Object.keys(nt).length===0&&f.delete(G)}n.remove(E)}function B(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let G=E.source,nt=f.get(G);delete nt[y.__cacheKey],a.memory.textures--}function Y(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&I(G),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let pt=0;pt<y.__webglFramebuffer[j].length;pt++)i.deleteFramebuffer(y.__webglFramebuffer[j][pt]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=E.textures;for(let j=0,pt=nt.length;j<pt;j++){let gt=n.get(nt[j]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(E)}let H=0;function K(){H=0}function at(){return H}function dt(E){H=E}function Lt(){let E=H;return E>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,E}function q(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function tt(E,y){let G=n.get(E);if(E.isVideoTexture&&ye(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let nt=E.image;if(nt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,E,y);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function ht(E,y){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){lt(G,E,y);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function rt(E,y){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){lt(G,E,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function ot(E,y){let G=n.get(E);if(E.version>0&&G.__version!==E.version){At(G,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let Tt={[ya]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},ae={[ve]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[Zl]:i.NEAREST_MIPMAP_LINEAR,[Ae]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},Ut={[tu]:i.NEVER,[ic]:i.ALWAYS,[eu]:i.LESS,[ec]:i.LEQUAL,[nu]:i.EQUAL,[nc]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function qt(E,y){let G=y.magFilter,nt=y.minFilter;if(y.type===Ze&&y.format!==Mn&&y.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((G!==ve||nt!==ve&&nt!==Za)&&an("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ve,nt=nt!==ve&&nt!==Ae&&y.mipmaps.length>0?Za:ve),i.texParameteri(E,i.TEXTURE_WRAP_S,Tt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Tt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Tt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ae[G]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ae[nt]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ve||y.minFilter!==Zl&&y.minFilter!==mn||y.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ee(E,y){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",L),C(y));let nt=y.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let pt=q(y);if(pt!==E.__cacheKey){j[pt]===void 0&&(j[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[pt].usedTimes++;let gt=j[E.__cacheKey];gt!==void 0&&(j[E.__cacheKey].usedTimes--,gt.usedTimes===0&&B(y)),E.__cacheKey=pt,E.__webglTexture=j[pt].texture}return G}function Q(E,y,G){return Math.floor(Math.floor(E/G)/y)}function ut(E,y,G,nt){let pt=E.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,nt,y.data);else{pt.sort((Et,P)=>Et.start-P.start);let gt=0;for(let Et=1;Et<pt.length;Et++){let P=pt[gt],Z=pt[Et],it=P.start+P.count,ct=Q(Z.start,y.width,4),yt=Q(P.start,y.width,4);Z.start<=it+1&&ct===yt&&Q(Z.start+Z.count-1,y.width,4)===ct?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++gt,pt[gt]=Z)}pt.length=gt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Et=0,P=pt.length;Et<P;Et++){let Z=pt[Et],it=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),yt=it%y.width,Mt=Math.floor(it/y.width),zt=ct,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Mt,zt,st,G,nt,y.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function lt(E,y,G){let nt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=i.TEXTURE_3D);let j=ee(E,y),pt=y.source;e.bindTexture(nt,E.__webglTexture,i.TEXTURE0+G);let gt=n.get(pt);if(pt.version!==gt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),Yt=y.colorSpace===kn?null:se.getPrimaries(y.colorSpace),It=y.colorSpace===kn||st===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=w(y.image,!1,s.maxTextureSize);$=Bt(y,$);let mt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),P=v(y.internalFormat,mt,Et,y.normalized,y.colorSpace,y.isVideoTexture);qt(nt,y);let Z,it=y.mipmaps,ct=y.isVideoTexture!==!0,yt=gt.__version===void 0||j===!0,Mt=pt.dataReady,zt=S(y,$);if(y.isDepthTexture)P=g(y.format===Rn,y.type),yt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,mt,Et,null));else if(y.isDataTexture)if(it.length>0){ct&&yt&&e.texStorage2D(i.TEXTURE_2D,zt,P,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)Z=it[st],ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,mt,Et,Z.data):e.texImage2D(i.TEXTURE_2D,st,P,Z.width,Z.height,0,mt,Et,Z.data);y.generateMipmaps=!1}else ct?(yt&&e.texStorage2D(i.TEXTURE_2D,zt,P,$.width,$.height),Mt&&ut(y,$,mt,Et)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,mt,Et,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ct&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,P,it[0].width,it[0].height,$.depth);for(let st=0,Yt=it.length;st<Yt;st++)if(Z=it[st],y.format!==$e)if(mt!==null)if(ct){if(Mt)if(y.layerUpdates.size>0){let It=hc(Z.width,Z.height,y.format,y.type);for(let St of y.layerUpdates){let Zt=Z.data.subarray(St*It/Z.data.BYTES_PER_ELEMENT,(St+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,St,Z.width,Z.height,1,mt,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,$.depth,mt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,P,Z.width,Z.height,$.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,$.depth,mt,Et,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,P,Z.width,Z.height,$.depth,0,mt,Et,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ct&&yt&&e.texStorage2D(i.TEXTURE_2D,zt,P,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)Z=it[st],y.format!==$e?mt!==null?ct?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,mt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,P,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,mt,Et,Z.data):e.texImage2D(i.TEXTURE_2D,st,P,Z.width,Z.height,0,mt,Et,Z.data)}else if(y.isDataArrayTexture)if(ct){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,P,$.width,$.height,$.depth),Mt)if(y.layerUpdates.size>0){let st=hc($.width,$.height,y.format,y.type);for(let Yt of y.layerUpdates){let It=$.data.subarray(Yt*st/$.data.BYTES_PER_ELEMENT,(Yt+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,$.width,$.height,1,mt,Et,It)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,Et,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,mt,Et,$.data);else if(y.isData3DTexture)ct?(yt&&e.texStorage3D(i.TEXTURE_3D,zt,P,$.width,$.height,$.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,Et,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,mt,Et,$.data);else if(y.isFramebufferTexture){if(yt)if(ct)e.texStorage2D(i.TEXTURE_2D,zt,P,$.width,$.height);else{let st=$.width,Yt=$.height;for(let It=0;It<zt;It++)e.texImage2D(i.TEXTURE_2D,It,P,st,Yt,0,mt,Et,null),st>>=1,Yt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==st){st.appendChild($),d.add(y),st.onpaint=Zt=>{let be=Zt.changedElements;for(let ln of d)be.includes(ln.image)&&(ln.needsUpdate=!0)},st.requestPaint();return}let Yt;try{Yt=st.getElementImageDefaultSize($)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;st.requestPaint();return}let It=Math.ceil(Yt.width),St=Math.ceil(Yt.height);if(It===0||St===0)return;(yt||E.__width!==It||E.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,St,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=It,E.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:It,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ct&&yt){let st=Vt(it[0]);e.texStorage2D(i.TEXTURE_2D,zt,P,st.width,st.height)}for(let st=0,Yt=it.length;st<Yt;st++)Z=it[st],ct?Mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,mt,Et,Z):e.texImage2D(i.TEXTURE_2D,st,P,mt,Et,Z);y.generateMipmaps=!1}else if(ct){if(yt){let st=Vt($);e.texStorage2D(i.TEXTURE_2D,zt,P,st.width,st.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Et,$)}else e.texImage2D(i.TEXTURE_2D,0,P,mt,Et,$);A(y)&&y.mipmapsAutoUpdate===!0&&T(nt),gt.__version=pt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function At(E,y,G){if(y.image.length!==6)return;let nt=ee(E,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let pt=n.get(j);if(j.version!==pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let gt=se.getPrimaries(se.workingColorSpace),J=y.colorSpace===kn?null:se.getPrimaries(y.colorSpace),$=y.colorSpace===kn||gt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let mt=y.isCompressedTexture||y.image[0].isCompressedTexture,Et=y.image[0]&&y.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!mt&&!Et?P[St]=w(y.image[St],!0,s.maxCubemapSize):P[St]=Et?y.image[St].image:y.image[St],P[St]=Bt(y,P[St]);let Z=P[0],it=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),yt=v(y.internalFormat,it,ct,y.normalized,y.colorSpace),Mt=y.isVideoTexture!==!0,zt=pt.__version===void 0||nt===!0,st=j.dataReady,Yt=S(y,Z);qt(i.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(yt=g(y.format===Rn,y.type),zt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,Z.width,Z.height,0,it,ct,null)}else if(mt){Mt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,yt,Z.width,Z.height);for(let St=0;St<6;St++){It=P[St].mipmaps;for(let Zt=0;Zt<It.length;Zt++){let be=It[Zt];y.format!==$e?it!==null?Mt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,be.width,be.height,it,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,yt,be.width,be.height,0,be.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,be.width,be.height,it,ct,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,yt,be.width,be.height,0,it,ct,be.data)}}}else{if(It=y.mipmaps,Mt&&zt){It.length>0&&Yt++;let St=Vt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Et){Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,it,ct,P[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,P[St].width,P[St].height,0,it,ct,P[St].data);for(let Zt=0;Zt<It.length;Zt++){let ln=It[Zt].image[St].image;Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,ln.width,ln.height,it,ct,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,yt,ln.width,ln.height,0,it,ct,ln.data)}}else{Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it,ct,P[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,it,ct,P[St]);for(let Zt=0;Zt<It.length;Zt++){let be=It[Zt];Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,it,ct,be.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,yt,it,ct,be.image[St])}}}A(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),pt.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function vt(E,y,G,nt,j,pt){let gt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),$=v(G.internalFormat,gt,J,G.normalized,G.colorSpace),mt=n.get(y),Et=n.get(G);if(Et.__renderTarget=y,!mt.__hasExternalTextures){let P=Math.max(1,y.width>>pt),Z=Math.max(1,y.height>>pt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,pt,$,P,Z,y.depth,0,gt,J,null):e.texImage2D(j,pt,$,P,Z,0,gt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,Et.__webglTexture,0,de(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,Et.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(E,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let nt=y.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,pt=g(y.stencilBuffer,j),gt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(y),pt,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(y),pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,E)}else{let nt=y.textures;for(let j=0;j<nt.length;j++){let pt=nt[j],gt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),$=v(pt.internalFormat,gt,J,pt.normalized,pt.colorSpace);ft(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(y),$,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(E,y,G){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let pt=nt?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||pt.width!==y.width||pt.height!==y.height)&&(pt.width=y.width,pt.height=y.height,y.depthTexture.needsUpdate=!0),nt?ot(y.depthTexture,0):tt(y.depthTexture,0);let gt=j.__webglTexture,J=de(y),$=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,mt=y.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Mn)ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,$,gt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,$,gt,0);else if(y.depthTexture.format===Rn)ft(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,$,gt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(E){let y=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=nt}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Nt(y.__webglFramebuffer[nt],E,nt);else E.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],E,0):Nt(y.__webglFramebuffer,E,0);else if(G){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=i.createRenderbuffer(),Wt(y.__webglDepthbuffer[nt],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Wt(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(E,y,G){let nt=n.get(E);y!==void 0&&vt(nt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Kt(E)}function le(E){let y=E.texture,G=n.get(E),nt=n.get(y);E.addEventListener("dispose",F),C(E);let j=E.textures,pt=E.isWebGLCubeRenderTarget===!0,gt=j.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=y.version,a.memory.textures++),pt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let $=0;$<y.mipmaps.length;$++)G.__webglFramebuffer[J][$]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let J=0,$=j.length;J<$;J++){let mt=n.get(j[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ft(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let mt=r.convert($.format,$.colorSpace),Et=r.convert($.type),P=v($.internalFormat,mt,Et,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Z=de(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),qt(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)vt(G.__webglFramebuffer[J][$],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else vt(G.__webglFramebuffer[J],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,$=j.length;J<$;J++){let mt=j[J],Et=n.get(mt),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Et.__webglTexture),qt(P,mt),vt(G.__webglFramebuffer,E,mt,i.COLOR_ATTACHMENT0+J,P,0),A(mt)&&T(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),qt(J,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)vt(G.__webglFramebuffer[$],E,y,i.COLOR_ATTACHMENT0,J,$);else vt(G.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,J,0);A(y)?T(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Kt(E)}function U(E){let y=E.textures;for(let G=0,nt=y.length;G<nt;G++){let j=y[G];if(A(j)&&j.mipmapsAutoUpdate===!0){let pt=b(E),gt=n.get(j).__webglTexture;e.bindTexture(pt,gt),T(pt),e.unbindTexture()}}}let Se=[];function jt(E){if(E.samples>0){if(ft(E)===!1){let y=E.textures,G=E.width,nt=E.height,j=i.COLOR_BUFFER_BIT,pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(E),J=y.length>1;if(J)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Et=n.get(y[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,j,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+mt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Se.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Et=n.get(y[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function de(E){return Math.min(s.maxSamples,E.samples)}function ft(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ye(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Bt(E,y){let G=E.colorSpace,nt=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==xi&&G!==kn&&(se.getTransfer(G)===ue?(nt!==$e||j!==Ye)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",G)),y}function Vt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=K,this.getTextureUnits=at,this.setTextureUnits=dt,this.setTexture2D=tt,this.setTexture2DArray=ht,this.setTexture3D=rt,this.setTextureCube=ot,this.rebindTextures=ne,this.setupRenderTarget=le,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ft,this.dispose=z}function d_(i,t){function e(n,s=kn){let r,a=se.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===Ze)return i.FLOAT;if(n===Je)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===tc)return i.RGB;if(n===$e)return i.RGBA;if(n===Mn)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===si)return i.RG;if(n===to)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===wr||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===co)return r.COMPRESSED_R11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Io||n===Tr||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Sn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,x=typeof XRWebGLBinding<"u",p=new yc,m={},w=e.getContextAttributes(),A=null,T=null,b=[],v=[],g=new et,S=null,C=null,R=new Le;R.viewport=new pe;let L=new Le;L.viewport=new pe;let F=[R,L],I=new Ya,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=b[q];return tt===void 0&&(tt=new as,b[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=b[q];return tt===void 0&&(tt=new as,b[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=b[q];return tt===void 0&&(tt=new as,b[q]=tt),tt.getHandSpace()};function W(q){let tt=v.indexOf(q.inputSource);if(tt===-1)return;let ht=b[tt];ht!==void 0&&(ht.update(q.inputSource,q.frame,c||a),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<b.length;q++){let tt=v[q];tt!==null&&(v[q]=null,b[q].disconnect(tt))}O=null,z=null,p.reset();for(let q in m)delete m[q];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,T=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,rt=null,ot=null;w.depth&&(ot=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=w.stencil?Rn:Mn,rt=w.stencil?Li:gn);let Tt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new tn(u.textureWidth,u.textureHeight,{format:$e,type:Ye,depthTexture:new Gn(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new tn(f.framebufferWidth,f.framebufferHeight,{format:$e,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(q){for(let tt=0;tt<q.removed.length;tt++){let ht=q.removed[tt],rt=v.indexOf(ht);rt>=0&&(v[rt]=null,b[rt].disconnect(ht))}for(let tt=0;tt<q.added.length;tt++){let ht=q.added[tt],rt=v.indexOf(ht);if(rt===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=v.length){v.push(ht),rt=Tt;break}else if(v[Tt]===null){v[Tt]=ht,rt=Tt;break}if(rt===-1)break}let ot=b[rt];ot&&ot.connect(ht)}}function H(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,ht=q.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),I.near=L.near=R.near=tt,I.far=L.far=R.far=ht,(O!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=q.layers.mask|6,R.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let rt=q.parent,ot=I.cameras;H(I,rt);for(let Tt=0;Tt<ot.length;Tt++)H(ot[Tt],rt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),K(q,I,rt)};function K(q,tt,ht){ht===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ba*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(q){return m[q]};let at=null;function dt(q,tt){if(h=tt.getViewerPose(c||a),_=tt,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let rt=!1;ht.length!==I.cameras.length&&(I.cameras.length=0,rt=!0);for(let Ut=0;Ut<ht.length;Ut++){let qt=ht[Ut],ee=null;if(f!==null)ee=f.getViewport(qt);else{let ut=d.getViewSubImage(u,qt);ee=ut.viewport,Ut===0&&(t.setRenderTargetTextures(T,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(T))}let Q=F[Ut];Q===void 0&&(Q=new Le,Q.layers.enable(Ut),Q.viewport=new pe,F[Ut]=Q),Q.matrix.fromArray(qt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(qt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ee.x,ee.y,ee.width,ee.height),Ut===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),rt===!0&&I.cameras.push(Q)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ut=d.getDepthInformation(ht[0]);Ut&&Ut.isValid&&Ut.texture&&p.init(Ut,s.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<ht.length;Ut++){let qt=ht[Ut].camera;if(qt){let ee=m[qt];ee||(ee=new $s,m[qt]=ee);let Q=d.getCameraImage(qt);ee.sourceTexture=Q}}}}for(let ht=0;ht<b.length;ht++){let rt=v[ht],ot=b[ht];rt!==null&&ot!==void 0&&ot.update(rt,tt,c||a)}at&&at(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}let Lt=new ku;Lt.setAnimationLoop(dt),this.setAnimationLoop=function(q){at=q},this.dispose=function(){}}},m_=new ce,Ku=new Ht;Ku.set(-1,0,0,0,1,0,0,0,1);function g_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,oc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,A,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,w,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===De&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===De&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=t.get(m),A=w.envMap,T=w.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ku),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===De&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,t,e,n){let s={},r={};function a(w,A){let T=A.program;n.uniformBlockBinding(w,T,s[w.id])}function o(w,A){let T=s[w.id];T===void 0&&(_(w),T=l(w),s[w.id]=T,w.addEventListener("dispose",p));let b=A.program;n.updateUBOMapping(w,b);let v=t.render.frame;r[w.id]!==v&&(c(w),r[w.id]=v)}function l(w){let A=i.createBuffer(),T=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],T=w.uniforms,b=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,g=T.length;v<g;v++){let S=T[v];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],v,C,b);else h(S,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,A,T,b){if(u(w,A,T,b)===!0){let v=w.__offset,g=w.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let R=g[C],L=x(R,!0);d(R,w.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,w.__data)}}function d(w,A,T){typeof w=="number"||typeof w=="boolean"?A[T]=w:w.isMatrix3?(A[T]=w.elements[0],A[T+1]=w.elements[1],A[T+2]=w.elements[2],A[T+3]=0,A[T+4]=w.elements[3],A[T+5]=w.elements[4],A[T+6]=w.elements[5],A[T+7]=0,A[T+8]=w.elements[6],A[T+9]=w.elements[7],A[T+10]=w.elements[8],A[T+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-T),T):w.toArray(A,T)}function u(w,A,T,b){let v=w.value,g=A+"_"+T;if(Array.isArray(v)){b[g]===void 0&&(b[g]=[]);let S=b[g],C=!1;for(let R=0;R<v.length;R++)f(v[R],S,R)===!0&&(C=!0);return C}return f(v,b,g)}function f(w,A,T){if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:ArrayBuffer.isView(w)?A[T]=w.slice():A[T]=w.clone(),!0;{let b=A[T];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return A[T]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function _(w){let A=w.uniforms,T=0,b=16;for(let g=0,S=A.length;g<S;g++){let C=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,L=C.length;R<L;R++){let F=C[R],I=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[g])||Array.isArray(F.value),z=T;for(let B=0,Y=I.length;B<Y;B++){let H=I[B],K=x(H,O),at=T%b,dt=at%K.boundary,Lt=at+dt;T+=dt,Lt!==0&&b-Lt<K.storage&&(T+=b-Lt),B===0&&(z=T),T+=K.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((T-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let v=T%b;return v>0&&(T+=b-v),w.__size=T,w.__cache={},this}function x(w,A){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=16,T.storage=48):w.isMatrix4?(T.boundary=16,T.storage=64):w.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(w){let A=w.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:m}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function v_(){return Cn===null&&(Cn=new Mi(x_,16,16,si,Je),Cn.name="DFG_LUT",Cn.minFilter=Ae,Cn.magFilter=Ae,Cn.wrapS=yn,Cn.wrapT=yn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var bs=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ye}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=f,p=new Set([eo,to,Qa]),m=new Set([Ye,gn,ys,Li,$a,Ka]),w=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,g=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,I=null,O=null,z=null;this._outputColorSpace=Ne;let W=0,B=0,Y=null,H=-1,K=null,at=new pe,dt=new pe,Lt=null,q=new Xt(0),tt=0,ht=e.width,rt=e.height,ot=1,Tt=null,ae=null,Ut=new pe(0,0,ht,rt),qt=new pe(0,0,ht,rt),ee=!1,Q=new Jn,ut=new Ea,lt=!1,At=!1,vt=new ce,Wt=new N,Nt=new pe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function le(){return Y===null?ot:1}let U=n;function Se(M,D){return e.getContext(M,D)}let jt,de,ft,ye,Bt,Vt,E,y,G,nt,j,pt,gt,J,$,mt,Et,P,Z,it,ct,yt,Mt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let D="webgl2";if(U=Se(D,M),U===null)throw Se(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(M){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ot("WebGLRenderer: "+M.message),M}function zt(){jt=new P0(U),jt.init(),ct=new d_(U,jt),de=new v0(U,jt,t,ct),ft=new h_(U,jt),de.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),I=U.createFramebuffer(),O=U.createFramebuffer(),z=U.createFramebuffer(),ye=new N0(U),Bt=new $g,Vt=new u_(U,jt,ft,Bt,de,ct,ye),E=new C0(R),y=new Lf(U),yt=new _0(U,y),G=new I0(U,y,ye,yt),nt=new U0(U,G,y,yt,ye),P=new D0(U,de,Vt),$=new y0(Bt),j=new Jg(R,E,jt,de,yt,$),pt=new g_(R,Bt),gt=new jg,J=new s_(jt),Et=new g0(R,E,ft,nt,_,l),mt=new c_(R,nt,de),Mt=new __(U,ye,de,ft),Z=new x0(U,jt,ye),it=new L0(U,jt,ye),ye.programs=j.programs,R.capabilities=de,R.extensions=jt,R.properties=Bt,R.renderLists=gt,R.shadowMap=mt,R.state=ft,R.info=ye}x!==Ye&&(C=new O0(x,e.width,e.height,o,s,r));let st=new Mc(R,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(M){M===void 0||M===ot||(ot=M,this.setSize(ht,rt,!1))},this.getSize=function(M){return M.set(ht,rt)},this.setSize=function(M,D,X=!0){if(st.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=M,rt=D,e.width=Math.floor(M*ot),e.height=Math.floor(D*ot),X===!0&&(e.style.width=M+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(ht*ot,rt*ot).floor()},this.setDrawingBufferSize=function(M,D,X){ht=M,rt=D,ot=X,e.width=Math.floor(M*X),e.height=Math.floor(D*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===Ye){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(at)},this.getViewport=function(M){return M.copy(Ut)},this.setViewport=function(M,D,X,k){M.isVector4?Ut.set(M.x,M.y,M.z,M.w):Ut.set(M,D,X,k),ft.viewport(at.copy(Ut).multiplyScalar(le()).round())},this.getScissor=function(M){return M.copy(qt)},this.setScissor=function(M,D,X,k){M.isVector4?qt.set(M.x,M.y,M.z,M.w):qt.set(M,D,X,k),ft.scissor(dt.copy(qt).multiplyScalar(le()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(M){ft.setScissorTest(ee=M)},this.setOpaqueSort=function(M){Tt=M},this.setTransparentSort=function(M){ae=M},this.getClearColor=function(M){return M.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,X=!0){let k=0;if(M){let V=!1;if(Y!==null){let _t=Y.texture.format;V=p.has(_t)}if(V){let _t=Y.texture.type,Rt=m.has(_t),xt=Et.getClearColor(),wt=Et.getClearAlpha(),Ft=xt.r,kt=xt.g,ie=xt.b;Rt?(w[0]=Ft,w[1]=kt,w[2]=ie,w[3]=wt,U.clearBufferuiv(U.COLOR,0,w)):(A[0]=Ft,A[1]=kt,A[2]=ie,A[3]=wt,U.clearBufferiv(U.COLOR,0,A))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),Et.dispose(),gt.dispose(),J.dispose(),Vt.dispose(),Bt.dispose(),E.dispose(),nt.dispose(),G.dispose(),yt.dispose(),Mt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Lc),st.removeEventListener("sessionend",Nc),ci.stop()};function Yt(M){M.preventDefault(),Vs("WebGLRenderer: Context Lost."),L=!0}function It(){Vs("WebGLRenderer: Context Restored."),L=!1;let M=ye.autoReset,D=mt.enabled,X=mt.autoUpdate,k=mt.needsUpdate,V=mt.type;zt(),ye.autoReset=M,mt.enabled=D,mt.autoUpdate=X,mt.needsUpdate=k,mt.type=V}function St(M){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Zt(M){let D=M.target;D.removeEventListener("dispose",Zt),be(D)}function be(M){ln(M),Bt.remove(M)}function ln(M){let D=Bt.get(M).programs;D!==void 0&&(D.forEach(function(X){j.releaseProgram(X)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,X,k,V,_t){D===null&&(D=Kt);let Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,xt=fd(M,D,X,k,V);ft.setMaterial(k,Rt);let wt=X.index,Ft=1;if(k.wireframe===!0){if(wt=G.getWireframeAttribute(X),wt===void 0)return;Ft=2}let kt=X.drawRange,ie=X.attributes.position,Pt=kt.start*Ft,Qt=(kt.start+kt.count)*Ft;_t!==null&&(Pt=Math.max(Pt,_t.start*Ft),Qt=Math.min(Qt,(_t.start+_t.count)*Ft)),wt!==null?(Pt=Math.max(Pt,0),Qt=Math.min(Qt,wt.count)):ie!=null&&(Pt=Math.max(Pt,0),Qt=Math.min(Qt,ie.count));let Me=Qt-Pt;if(Me<0||Me===1/0)return;yt.setup(V,k,xt,X,wt);let me,fe=Z;if(wt!==null&&(me=y.get(wt),fe=it,fe.setIndex(me)),V.isMesh)k.wireframe===!0?(ft.setLineWidth(k.wireframeLinewidth*le()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(V.isLine){let Ue=k.linewidth;Ue===void 0&&(Ue=1),ft.setLineWidth(Ue*le()),V.isLineSegments?fe.setMode(U.LINES):V.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else V.isPoints?fe.setMode(U.POINTS):V.isSprite&&fe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ue=V._multiDrawStarts,Ct=V._multiDrawCounts,ke=V._multiDrawCount,he=wt?y.get(wt).bytesPerElement:1,hi=Bt.get(k).currentProgram.getUniforms();for(let Fe=0;Fe<ke;Fe++)hi.setValue(U,"_gl_DrawID",Fe),fe.render(Ue[Fe]/he,Ct[Fe])}else if(V.isInstancedMesh)fe.renderInstances(Pt,Me,V.count);else if(X.isInstancedBufferGeometry){let Ue=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,Ue);fe.renderInstances(Pt,Me,Ct)}else fe.render(Pt,Me)};function Ic(M,D,X,k){F!==null&&M.isNodeMaterial&&F.setObject(k,M),lt===!0&&$.setState(M,X,!1),M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=De,M.needsUpdate=!0,As(M,D,k),M.side=ni,M.needsUpdate=!0,As(M,D,k),M.side=on):As(M,D,k)}this.compile=function(M,D,X=null){X===null&&(X=M),F!==null&&F.renderStart(M,D,X),v=J.get(X),v.init(D),S.push(v),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),M!==X&&M.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),At=this.localClippingEnabled,lt=$.init(this.clippingPlanes,At),lt===!0&&$.setGlobalState(this.clippingPlanes,D),F!==null&&mt.render(v.state.shadowsArray,X,D);let k=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let xt=_t[Rt];Ic(xt,X,D,V),k.add(xt)}else Ic(_t,X,D,V),k.add(_t)}),v=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(M,D,X=null){let k=this.compile(M,D,X);return new Promise(V=>{function _t(){if(k.forEach(function(Rt){let wt=Bt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&k.delete(Rt)}),k.size===0){V(M);return}setTimeout(_t,10)}jt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Yo=null;function ud(M){Yo&&Yo(M)}function Lc(){ci.stop()}function Nc(){ci.start()}let ci=new ku;ci.setAnimationLoop(ud),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(M){Yo=M,st.setAnimationLoop(M),M===null?ci.stop():ci.start()},st.addEventListener("sessionstart",Lc),st.addEventListener("sessionend",Nc),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(M,D);let X=st.enabled===!0&&st.isPresenting===!0,k=C!==null&&(Y===null||X)&&C.begin(R,Y);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,D,Y),v=J.get(M,S.length),v.init(D),v.state.textureUnits=Vt.getTextureUnits(),S.push(v),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ut.setFromArrayCamera(D):Q.setFromProjectionMatrix(vt,rn,D.reversedDepth),At=this.localClippingEnabled,lt=$.init(this.clippingPlanes,At),b=gt.get(M,g.length),b.init(),g.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&Zo(Rt,D,-1/0,R.sortObjects)}Zo(M,D,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(v.state.lightsArray),R.sortObjects===!0&&b.sort(Tt,ae),ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ne&&Et.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),lt===!0&&$.beginShadows();let V=v.state.shadowsArray;if(mt.render(V,M,D),lt===!0&&$.endShadows(),(k&&C.hasRenderPass())===!1){let Rt=b.opaque,xt=b.transmissive;if(v.setupLights(),D.isArrayCamera){let wt=D.cameras;if(xt.length>0)for(let Ft=0,kt=wt.length;Ft<kt;Ft++){let ie=wt[Ft];Uc(Rt,xt,M,ie)}ne&&Et.render(M);for(let Ft=0,kt=wt.length;Ft<kt;Ft++){let ie=wt[Ft];Dc(b,M,ie,ie.viewport)}}else xt.length>0&&Uc(Rt,xt,M,D),ne&&Et.render(M),Dc(b,M,D)}Y!==null&&B===0&&(Vt.updateMultisampleRenderTarget(Y),Vt.updateRenderTargetMipmap(Y)),k&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,D),yt.resetDefaultState(),H=-1,K=null,S.pop(),S.length>0?(v=S[S.length-1],Vt.setTextureUnits(v.state.textureUnits),lt===!0&&$.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,F!==null&&F.renderEnd()};function Zo(M,D,X,k){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)v.pushLight(M),M.castShadow&&v.pushShadow(M);else if(M.isSprite){let Rt=D.isArrayCamera?ut:Q;if(!M.frustumCulled||M.intersectsFrustum(Rt)){k&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(vt);let xt=nt.update(M),wt=M.material;wt.visible&&b.push(M,xt,wt,X,Nt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Rt=D.isArrayCamera?ut:Q;if(!M.frustumCulled||M.intersectsFrustum(Rt)){let xt=nt.update(M),wt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Nt.copy(xt.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let Ft=xt.groups;for(let kt=0,ie=Ft.length;kt<ie;kt++){let Pt=Ft[kt],Qt=wt[Pt.materialIndex];Qt&&Qt.visible&&b.push(M,xt,Qt,X,Nt.z,Pt,D)}}else wt.visible&&b.push(M,xt,wt,X,Nt.z,null,D)}}}let _t=M.children;for(let Rt=0,xt=_t.length;Rt<xt;Rt++)Zo(_t[Rt],D,X,k)}function Dc(M,D,X,k){let{opaque:V,transmissive:_t,transparent:Rt}=M;v.setupLightsView(X),lt===!0&&$.setGlobalState(R.clippingPlanes,X),k&&ft.viewport(at.copy(k)),V.length>0&&Lr(V,D,X),_t.length>0&&Lr(_t,D,X),Rt.length>0&&Lr(Rt,D,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Uc(M,D,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[k.id]===void 0){let Pt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[k.id]=new tn(1,1,{generateMipmaps:!0,type:Pt?Je:Ye,minFilter:mn,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let _t=v.state.transmissionRenderTarget[k.id],Rt=k.viewport||at;_t.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(q),tt=R.getClearAlpha(),tt<1&&R.setClearColor(16777215,.5),R.clear(),ne&&Et.render(X);let kt=R.toneMapping;R.toneMapping=En;let ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),v.setupLightsView(k),lt===!0&&$.setGlobalState(R.clippingPlanes,k),Lr(M,X,k),Vt.updateMultisampleRenderTarget(_t),Vt.updateRenderTargetMipmap(_t),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Qt=0,Me=D.length;Qt<Me;Qt++){let me=D[Qt],{object:fe,geometry:Ue,material:Ct,group:ke}=me;if(Ct.side===on&&fe.layers.test(k.layers)){let he=Ct.side;Ct.side=De,Ct.needsUpdate=!0,Fc(fe,X,k,Ue,Ct,ke),Ct.side=he,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(_t),Vt.updateRenderTargetMipmap(_t))}R.setRenderTarget(xt,wt,Ft),R.setClearColor(q,tt),ie!==void 0&&(k.viewport=ie),R.toneMapping=kt}function Lr(M,D,X){let k=D.isScene===!0?D.overrideMaterial:null;for(let V=0,_t=M.length;V<_t;V++){let Rt=M[V],{object:xt,geometry:wt,group:Ft}=Rt,kt=Rt.material;kt.allowOverride===!0&&k!==null&&(kt=k),xt.layers.test(X.layers)&&Fc(xt,D,X,wt,kt,Ft)}}function Fc(M,D,X,k,V,_t){F!==null&&V.isNodeMaterial&&F.setObject(M,V),M.onBeforeRender(R,D,X,k,V,_t),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,D,X,k,M,_t),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=De,V.needsUpdate=!0,R.renderBufferDirect(X,D,k,V,M,_t),V.side=ni,V.needsUpdate=!0,R.renderBufferDirect(X,D,k,V,M,_t),V.side=on):R.renderBufferDirect(X,D,k,V,M,_t),M.onAfterRender(R,D,X,k,V,_t)}function Oc(M){let D=0;for(let X of M)X.texture!==null&&D++;return D}function As(M,D,X){D.isScene!==!0&&(D=Kt);let k=Bt.get(M),V=v.state.lights,_t=v.state.shadowsArray,Rt=V.state.version,xt=j.getParameters(M,V.state,_t,D,X,v.state.lightProbeGridArray),wt=j.getProgramCacheKey(xt),Ft=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let kt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=E.get(M.envMap||k.environment,kt),k.envMapRotation=k.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ft===void 0&&(M.addEventListener("dispose",Zt),Ft=new Map,k.programs=Ft,k.programVariants=new Map);let ie=Ft.get(wt);if(ie!==void 0){if(k.currentProgram===ie&&k.lightsStateVersion===Rt)return zc(M,xt),ie}else xt.uniforms=j.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,X,xt),M.onBeforeCompile(xt,R),ie=j.acquireProgram(xt,wt),Ft.set(wt,ie),k.uniforms=xt.uniforms;let Pt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pt.clippingPlanes=$.uniform),zc(M,xt),k.needsLights=md(M),k.lightsStateVersion=Rt,k.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Oc(v.state.lightProbeGridArray),k.currentProgram=ie,k.uniformsList=null,ie}function dd(M,D,X,k,V){let _t=Bt.get(M),Rt=_t.currentProgram.id+","+k+","+V,xt=_t.programVariants.get(Rt);return xt===void 0?(xt=As(M,D,X),_t.programVariants.set(Rt,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=k,_t.toneMapping=V),xt}function Bc(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ms.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function zc(M,D){let X=Bt.get(M);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function fd(M,D,X,k,V){D.isScene!==!0&&(D=Kt),Vt.resetTextureUnits();let _t=D.fog,Rt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,xt=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ft=E.get(k.envMap||Rt,wt),kt=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pt=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,Me=!!X.morphAttributes.color,me=En;k.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(me=R.toneMapping);let fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ue=fe!==void 0?fe.length:0,Ct=Bt.get(k),ke=v.state.lights;if(lt===!0&&(At===!0||M!==K)){let ge=M===K&&k.id===H;$.setState(k,M,ge)}let he=!1,hi=!1;k.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ke.state.version||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==Ft||k.fog===!0&&Ct.fog!==_t||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==$.numPlanes||Ct.numIntersection!==$.numIntersection)||Ct.vertexAlphas!==kt||Ct.vertexTangents!==ie||Ct.morphTargets!==Pt||Ct.morphNormals!==Qt||Ct.morphColors!==Me||Ct.morphTargetsCount!==Ue||Ct.numLightProbeGrids!==Oc(v.state.lightProbeGridArray)?he=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==me)&&(hi=!0):(he=!0,Ct.__version=k.version);let Fe=Ct.currentProgram;(he===!0||hi===!0)&&(Fe=hi===!0?dd(k,D,V,xt,me):As(k,D,V),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Fe,Ct));let Nr=!1,Hn=!1,ui=!1,oe=Fe.getUniforms(),Ie=Ct.uniforms;if(ft.useProgram(Fe.program)&&(Nr=!0,Hn=!0,ui=!0),k.id!==H&&(H=k.id,Hn=!0),Nr||K!==M){ft.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),oe.setValue(U,"projectionMatrix",M.projectionMatrix),oe.setValue(U,"viewMatrix",M.matrixWorldInverse);let Te=oe.map.cameraPosition;Te!==void 0&&Te.setValue(U,Wt.setFromMatrixPosition(M.matrixWorld)),de.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&oe.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,Hn=!0,ui=!0)}if(Ct.needsLights&&(ke.state.sunShadowMap.length>0&&oe.setValue(U,"sunShadowMap",ke.state.sunShadowMap,Vt),ke.state.directionalShadowMap.length>0&&oe.setValue(U,"directionalShadowMap",ke.state.directionalShadowMap,Vt),ke.state.spotShadowMap.length>0&&oe.setValue(U,"spotShadowMap",ke.state.spotShadowMap,Vt),ke.state.pointShadowMap.length>0&&oe.setValue(U,"pointShadowMap",ke.state.pointShadowMap,Vt)),V.isSkinnedMesh){oe.setOptional(U,V,"bindMatrix"),oe.setOptional(U,V,"bindMatrixInverse");let ge=V.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),oe.setValue(U,"boneTexture",ge.boneTexture,Vt))}V.isBatchedMesh&&(oe.setOptional(U,V,"batchingTexture"),oe.setValue(U,"batchingTexture",V._matricesTexture,Vt),oe.setOptional(U,V,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",V._indirectTexture,Vt),oe.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",V._colorsTexture,Vt));let cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&P.update(V,X,Fe),(Hn||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,oe.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Ie.envMapIntensity.value=D.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=v_()),Hn){if(oe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&pd(Ie,ui),_t&&k.fog===!0&&pt.refreshFogUniforms(Ie,_t),pt.refreshMaterialUniforms(Ie,k,ot,rt,v.state.transmissionRenderTarget[M.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ge=T,Te=0;for(let _n of v.state.lightProbeGridArray)_n.texture!==null&&(ge.textures[Te]=_n.texture,ge.min[Te]=_n.boundingBox.min,ge.max[Te]=_n.boundingBox.max,ge.resolution[Te]=_n.resolution,ge.intensity[Te]=_n.intensity,Te++);for(let _n in ge)ge[_n].length=Te;Ie.probesSH.value=ge.textures,Ie.probesMin.value=ge.min,Ie.probesMax.value=ge.max,Ie.probesResolution.value=ge.resolution,Ie.probesIntensity.value=ge.intensity}Ms.upload(U,Bc(Ct),Ie,Vt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ms.upload(U,Bc(Ct),Ie,Vt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&oe.setValue(U,"center",V.center),oe.setValue(U,"modelViewMatrix",V.modelViewMatrix),oe.setValue(U,"normalMatrix",V.normalMatrix),oe.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let ge=k.uniformsGroups;for(let Te=0,_n=ge.length;Te<_n;Te++){let kc=ge[Te];Mt.update(kc,Fe),Mt.bind(kc,Fe)}}return Fe}function pd(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function md(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(M,D,X){let k=Bt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Bt.get(M.texture).__webglTexture=D,Bt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let X=Bt.get(M);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,X=0){Y=M,W=D,B=X;let k=null,V=!1,_t=!1;if(M){let xt=Bt.get(M);if(xt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,xt.__webglFramebuffer),at.copy(M.viewport),dt.copy(M.scissor),Lt=M.scissorTest,ft.viewport(at),ft.scissor(dt),ft.setScissorTest(Lt),H=-1;return}else if(xt.__webglFramebuffer===void 0)Vt.setupRenderTarget(M);else if(xt.__hasExternalTextures)Vt.rebindTextures(M,Bt.get(M.texture).__webglTexture,Bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let kt=M.depthTexture;if(xt.__boundDepthTexture!==kt){if(kt!==null&&Bt.has(kt)&&(M.width!==kt.image.width||M.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(M)}}let wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(_t=!0);let Ft=Bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?k=Ft[D][X]:k=Ft[D],V=!0):M.samples>0&&Vt.useMultisampledRTT(M)===!1?k=Bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[X]:k=Ft,at.copy(M.viewport),dt.copy(M.scissor),Lt=M.scissorTest}else at.copy(Ut).multiplyScalar(ot).round(),dt.copy(qt).multiplyScalar(ot).round(),Lt=ee;if(X!==0&&(k=I),ft.bindFramebuffer(U.FRAMEBUFFER,k)&&ft.drawBuffers(M,k),ft.viewport(at),ft.scissor(dt),ft.setScissorTest(Lt),V){let xt=Bt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,xt.__webglTexture,X)}else if(_t){let xt=D;for(let wt=0;wt<M.textures.length;wt++){let Ft=Bt.get(M.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,X,xt)}}else if(M!==null&&X!==0){let xt=Bt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,X)}H=-1};function Gc(M){let D=Bt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=de.textureFormatReadable(M.format),D.__typeReadable=de.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,X,k,V,_t,Rt,xt=0){if(!(M&&M.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let kt=M.textures[xt],ie=kt.format,Pt=kt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let Qt=Gc(kt);if(Qt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-k&&X>=0&&X<=M.height-V&&U.readPixels(D,X,k,V,ct.convert(ie),ct.convert(Pt),_t)}finally{ft.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(M,D,X,k,V,_t,Rt,xt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(D>=0&&D<=M.width-k&&X>=0&&X<=M.height-V){let Ft=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let kt=M.textures[xt],ie=kt.format,Pt=kt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt);let Qt=Gc(kt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.bufferData(U.PIXEL_PACK_BUFFER,_t.byteLength,U.STREAM_READ),U.readPixels(D,X,k,V,ct.convert(ie),ct.convert(Pt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ou(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_t),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Me),U.deleteSync(me),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,X=0){let k=Math.pow(2,-X),V=Math.floor(M.image.width*k),_t=Math.floor(M.image.height*k),Rt=D!==null?D.x:0,xt=D!==null?D.y:0;Vt.setTexture2D(M,0),ft.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Rt,xt,V,_t),ft.unbindTexture()},this.copyTextureToTexture=function(M,D,X=null,k=null,V=0,_t=0){let Rt,xt,wt,Ft,kt,ie,Pt,Qt,Me,me=M.isCompressedTexture?M.mipmaps[_t]:M.image;if(X!==null)Rt=X.max.x-X.min.x,xt=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,kt=X.min.y,ie=X.isBox3?X.min.z:0;else{let oe=Math.pow(2,-V);Rt=Math.floor(M.width*oe),xt=Math.floor(M.height*oe),M.isDataArrayTexture?wt=me.depth:M.isData3DTexture?wt=Math.floor(me.depth*oe):wt=1,Ft=0,kt=0,ie=0}k!==null?(Pt=k.x,Qt=k.y,Me=k.z):(Pt=0,Qt=0,Me=0);let fe=ct.convert(D.format),Ue=ct.convert(D.type),Ct;D.isData3DTexture?(Vt.setTexture3D(D,0),Ct=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Vt.setTexture2DArray(D,0),Ct=U.TEXTURE_2D_ARRAY):(Vt.setTexture2D(D,0),Ct=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ke=ft.getParameter(U.UNPACK_ROW_LENGTH),he=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),hi=ft.getParameter(U.UNPACK_SKIP_PIXELS),Fe=ft.getParameter(U.UNPACK_SKIP_ROWS),Nr=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),ft.pixelStorei(U.UNPACK_SKIP_ROWS,kt),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let Hn=M.isDataArrayTexture||M.isData3DTexture,ui=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let oe=Bt.get(M),Ie=Bt.get(D),cn=Bt.get(oe.__renderTarget),ge=Bt.get(Ie.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Te=0;Te<wt;Te++)Hn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(M).__webglTexture,V,ie+Te),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(D).__webglTexture,_t,Me+Te)),U.blitFramebuffer(Ft,kt,Ft+Rt,kt+xt,Pt,Qt,Pt+Rt,Qt+xt,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Bt.has(M)){let oe=Bt.get(M),Ie=Bt.get(D);ft.bindFramebuffer(U.READ_FRAMEBUFFER,O),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let cn=0;cn<wt;cn++)Hn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.__webglTexture,V,ie+cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oe.__webglTexture,V),ui?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,_t,Me+cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,_t),V!==0?U.blitFramebuffer(Ft,kt,Ft+Rt,kt+xt,Pt,Qt,Pt+Rt,Qt+xt,U.COLOR_BUFFER_BIT,U.NEAREST):ui?U.copyTexSubImage3D(Ct,_t,Pt,Qt,Me+cn,Ft,kt,Rt,xt):U.copyTexSubImage2D(Ct,_t,Pt,Qt,Ft,kt,Rt,xt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ui?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ct,_t,Pt,Qt,Me,Rt,xt,wt,fe,Ue,me.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,_t,Pt,Qt,Me,me.width,me.height,wt,fe,me.data):U.texSubImage3D(Ct,_t,Pt,Qt,Me,Rt,xt,wt,fe,Ue,me):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_t,Pt,Qt,Rt,xt,fe,Ue,me.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_t,Pt,Qt,me.width,me.height,fe,me.data):U.texSubImage2D(U.TEXTURE_2D,_t,Pt,Qt,Rt,xt,fe,Ue,me);ft.pixelStorei(U.UNPACK_ROW_LENGTH,ke),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,hi),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,Nr),_t===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ct),ft.unbindTexture()},this.initRenderTarget=function(M){Bt.get(M).__webglFramebuffer===void 0&&Vt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Vt.setTextureCube(M,0):M.isData3DTexture?Vt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Vt.setTexture2DArray(M,0):Vt.setTexture2D(M,0),ft.unbindTexture()},this.resetState=function(){W=0,B=0,Y=null,ft.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ju=Uint8Array.fromBase64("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");var Qu=Uint8Array.fromBase64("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");async function Vo(i,t){let e=new Uint8Array(await new Response(new Blob([i==="mundo"?ju:Qu]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=e.length/2,s=0,r=0,a=[],o=(d,u)=>new Mi(d,u,u,$e,Je);for(let d=128;d>=8;d/=2)a.push([0,1,2,3,4,5].map(()=>{let u=new Uint16Array(d*d*4);for(let f=0;f<u.length;f+=4)r=r+(e[s]|e[n+s]<<8)&65535,s++,u[f]=u[f+1]=u[f+2]=r<<3,u[f+3]=15360;return o(u,d)}));let l=a[0].map(d=>{let u=new Uint32Array(d.image.data.buffer),f=new Uint32Array(256*256*2);for(let _=0;_<256;_++)for(let x=0;x<256;x++){let p=(_*256+x)*2,m=((_>>1)*128+(x>>1))*2;f[p]=u[m],f[p+1]=u[m+1]}return o(new Uint16Array(f.buffer),256)}),c=[0,1,2,3,4,5].map(()=>o(new Uint16Array(64),4)),h=new Si(l,pn,void 0,void 0,Ae,mn,$e,Je,1,xi);return h.mipmaps=[...a,c].map(d=>({image:d})),h.generateMipmaps=!1,h.isPMREMTexture=!0,h.needsUpdate=!0,t.initTexture(h),h.isRenderTargetTexture=!0,h}var Ho=(i,t,e)=>i.getContext("webgl2",{alpha:t,depth:!0,stencil:!1,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!e});function Sc(i,t){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(i,t);let e=document.createElement("canvas");return e.width=i,e.height=t,e}var Wo=12,Tc=Math.PI*2,Cr=(i,t,e)=>i+(t-i)*e,Ac=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),ai=46,bc=40,td=-ai/2+.5,ed=-31.5,Xo=["M20 4H4a1.6 1.6 0 0 0-1.6 1.6v9.8A1.6 1.6 0 0 0 4 17h3v4l5-4h8a1.6 1.6 0 0 0 1.6-1.6V5.600A1.6 1.6 0 0 0 20 4Z M7.500 9h9 M7.500 12.500h5.500","M4.500 5h15A1.500 1.500 0 0 1 21 6.500v13a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 19.500v-13A1.500 1.500 0 0 1 4.500 5Z M3 10h18 M8 2.500v4 M16 2.500v4 M9 15.500l2.200 2.200 4-4.200","M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15Z M10 21.200a2.200 2.200 0 0 0 4 0","M12 20.500S3 15.300 3 9.200A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 2.200c0 6.100-9 11.300-9 11.300Z","M4 20.500V12 M9.300 20.500V7 M14.600 20.500v-6 M20 20.500V3.500","M12 2.500v19 M16.800 6.500c-1-1.500-2.700-2.200-4.800-2.200-2.700 0-4.700 1.400-4.700 3.700 0 5.200 9.800 2.600 9.800 7.900 0 2.500-2.200 3.900-5.100 3.900-2.400 0-4.300-.9-5.300-2.600","M12 3l2.800 5.900 6.400.8-4.700 4.400 1.200 6.400L12 17.400l-5.700 3.100 1.200-6.400L2.800 9.700l6.400-.8Z","M6 2.800h8.500L19 7.300v13.900H6Z M14 3v5h5 M9 12.500h7 M9 16.500h5"];function S_(){let i=Xo.length,t=256,e=Sc(t*i,t),n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e.width,t),n.strokeStyle="#fff",n.lineCap=n.lineJoin="round",n.lineWidth=1.7,Xo.forEach((r,a)=>{n.save(),n.translate(a*t+t*.5,t*.5),n.scale(t*.56/24,t*.56/24),n.translate(-12,-12),n.stroke(new Path2D(r)),n.restore()});let s=new ds(e);return s.anisotropy=8,s.minFilter=mn,s.magFilter=Ae,s}function nd(){let i=Sc(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,.4)"),e.addColorStop(.25,"rgba(255,255,255,.2)"),e.addColorStop(.6,"rgba(255,255,255,.045)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new ds(i)}var wc=[[[14,37],[14,31],[21,31],[21,27],[30,27],[30,34],[25,34],[25,37]],[[27,30],[38,30],[38,22],[33,22],[33,18],[27,18]],[[3,32],[11,32],[11,24],[17,24],[17,19],[6,19],[6,26],[3,26]],[[18,22],[24,22],[24,12],[15,12],[15,16],[18,16]],[[29,15],[41,15],[41,8],[35,8],[35,11],[29,11]],[[32,38],[43,38],[43,33],[36,33],[36,36],[32,36]]].map(i=>{let t=[];return i.forEach((e,n)=>{let s=i[(n+1)%i.length],r=[Math.sign(s[0]-e[0]),Math.sign(s[1]-e[1])],a=Math.abs(s[0]-e[0])+Math.abs(s[1]-e[1]);for(let o=0;o<a;o++)t.push([e[0]+r[0]*o,e[1]+r[1]*o])}),t});function b_(i,t,e,n){let s=[],r=[],a=[],o=[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]],l=[];o.forEach(([f,_,x])=>{for(let p=0;p<3;p++){let m=(x+p/2)*Math.PI/2;l.push([f,_,Math.cos(m),Math.sin(m)])}});let c=l.length;[[0,-t/2,0],[0,t/2-n,0],[1,0,.5],[1,0,1]].forEach(([f,_,x],p)=>l.forEach(([m,w,A,T])=>{let b=x*Math.PI/2,v=e-(p>1?n*(1-Math.cos(b)):0),g=p>1?t/2-n+n*Math.sin(b):_,S=i/2-e;s.push(m*S+A*v,g,w*S+T*v),r.push(A*Math.cos(b),Math.sin(b),T*Math.cos(b))}));for(let f=0;f<3;f++)for(let _=0;_<c;_++){let x=f*c+_,p=f*c+(_+1)%c;a.push(x,x+c,p,p,x+c,p+c)}let d=s.length/3;s.push(0,t/2,0),r.push(0,1,0);for(let f=0;f<c;f++)a.push(3*c+f,d,3*c+(f+1)%c);let u=new Ee;return u.setAttribute("position",new re(s,3)),u.setAttribute("normal",new re(r,3)),u.setIndex(a),u}function w_(i){let t=new vi;t.environment=i,t.fog=new Ws(723724,.043);let e=new Le(38,1.6,.1,90),n=ai*bc,s=b_(.93,2.4,.12,.09),r=new ce,a=new Tn(new Float32Array(n),1),o=new Tn(new Float32Array(n).fill(-1),1),l=new Tn(new Float32Array(n),1);a.setUsage(35048),s.setAttribute("aAceso",a),s.setAttribute("aIcone",o),s.setAttribute("aSorte",l);let c={uT:{value:0},uAtlas:{value:S_()},uMouse:{value:new et(99,99)},uToque:{value:0},uN:{value:Xo.length},uForca:{value:1}},h=new Kn({color:855310,roughness:.27,metalness:.35,envMapIntensity:1.25});h.onBeforeCompile=b=>{Object.assign(b.uniforms,c),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
      attribute float aAceso, aIcone, aSorte; uniform float uT, uToque; uniform vec2 uMouse; varying float vAceso, vIcone, vCima, vSorte, vFundo; varying vec2 vTopo;
      float onda(vec2 c) { float w = uT * ${(Tc/Wo).toFixed(6)};
        float h = sin(c.x * .34 + c.y * .22 - w * 2.) * .36 + sin(c.x * -.19 + c.y * .41 - w * 3.) * .27 + sin(c.x * .62 - c.y * .13 + w * 4.) * .1;
        float d = distance(c, uMouse); return h + uToque * (exp(-d * d * .11) * .75 + sin(d * 1.7 - uT * 6.) * .16 * exp(-d * .28)); }`).replace("#include <beginnormal_vertex>",`vec2 cel = instanceMatrix[3].xz; float h0 = onda(cel); vec2 gr = vec2(onda(cel + vec2(.5, 0.)) - onda(cel - vec2(.5, 0.)), onda(cel + vec2(0., .5)) - onda(cel - vec2(0., .5))) * .8 + (aSorte - .5) * vec2(.05, .04);
      vec3 objectNormal = normalize(normal + vec3(-gr.x, 0., -gr.y) * normal.y + vec3(0., dot(gr, normal.xz), 0.));`).replace("#include <begin_vertex>",`vec3 transformed = position; transformed.y += h0 + dot(gr, position.xz) + aAceso * .3 + step(0., aIcone) * .16 + (aSorte - .5) * .1;
      vAceso = aAceso; vIcone = aIcone; vSorte = aSorte; vCima = smoothstep(.6, .95, normal.y); vFundo = smoothstep(.1, 1.2, position.y); vTopo = position.xz / .93 + .5;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
      varying float vAceso, vIcone, vCima, vSorte, vFundo; varying vec2 vTopo; uniform sampler2D uAtlas; uniform float uN, uForca;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor += (vSorte - .5) * .16;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float traco = vIcone >= 0. ? texture2D(uAtlas, vec2((vIcone + clamp(vTopo.x, .01, .99)) / uN, 1. - vTopo.y)).r * vCima : 0.;
      float ac = vAceso * vAceso; vec3 luzTecla = vec3(ac * uForca * (.3 * vFundo * vFundo + 2.1 * vCima));
      float ligada = smoothstep(.02, .22, ac); totalEmissiveRadiance += mix(luzTecla, vec3(0.), traco * ligada) + vec3(traco * .2 * uForca * (1. - ligada));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.), traco * ligada);`)};let d=new Zs(s,h,n);d.frustumCulled=!1;let u=7,f=()=>(u=u*16807%2147483647)/2147483647;for(let b=0;b<bc;b++)for(let v=0;v<ai;v++)r.makeTranslation(td+v,-1.2,ed+b),d.setMatrixAt(b*ai+v,r),l.array[b*ai+v]=f();let _=0;wc.forEach(b=>{for(let v=3;v<b.length-2;v+=7)o.array[b[v][1]*ai+b[v][0]]=_++*3%Xo.length}),t.add(d);let x=new ei(16777215,.5);x.position.set(-6,5,4),t.add(x);let p=nd(),m=wc.map(()=>{let b=new qs(new us({map:p,blending:_r,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.8}));return b.scale.setScalar(6),t.add(b),b}),w=new ze(new Ai(150,30),new yi({map:nd(),transparent:!0,opacity:.5,depthWrite:!1,fog:!1,toneMapped:!1}));w.position.set(8,-1,-46),w.renderOrder=-1,t.add(w);let A=(b,v,g)=>{if(b<0||v<0||b>=ai||v>=bc)return;let S=v*ai+b;a.array[S]=Math.min(1,Math.max(a.array[S],g))};function T(b){c.uT.value=b,a.array.fill(0),wc.forEach((v,g)=>{let S=v.length,C=(b/Wo+g*.37)%1*S,R=Math.floor(C),L=C-R;for(let O=0;O<15;O++){let z=O+L,W=O===0?Ac(L*1.6):Math.exp(-z*.2)*Ac((15-z)/4),[B,Y]=v[(R-O+S)%S];A(B,Y,W),W>.5&&(A(B+1,Y,W*.22),A(B-1,Y,W*.22),A(B,Y+1,W*.22),A(B,Y-1,W*.22))}let F=v[R%S],I=v[(R+1)%S];m[g].position.set(td+Cr(F[0],I[0],L),.9,ed+Cr(F[1],I[1],L))}),a.needsUpdate=!0}return{cena:t,cam:e,anda:T,u:c,halo:m}}var id={inicio:[[-1.5,4.4,11.5],[2.5,.6,-5]],projetos:[[5,5.4,10.5],[-1.5,.2,-5]],automacoes:[[0,3.4,11.5],[3,1.6,-6]],sites:[[-6,4.8,9.5],[2,.5,-6]],como:[[2,7.6,9.5],[1.5,0,-2.5]],sobre:[[0,3,12],[2.5,1.7,-6]],geral:[[-3,4,11],[3,1,-6]]},sd=[[1,13,5],[1,0,-1.5]],T_=21e5;async function rd(i,t,e){let n=new bs({canvas:i,context:Ho(i,!1,t.forca),antialias:!0});n.outputColorSpace=Ne,n.toneMapping=Ii,n.setClearColor(723724);let s=w_(await Vo("mundo",n)),r=s.cam,a=new gr,o=new Qe(new N(0,1,0),0),l=new et,c=new N,h=Math.min(t.dpr,1.5),d=2,u=0,f=!1,_=0,x=!1,p=-9,m=t.w,w=t.h,A=t.y||0,T=t.alt||0,b=t.tomada,v=t.ver!==!1,g=!0,S=!1,C={x:0,y:0,ax:0,ay:0},R={p:null,a:new N},L=new N,F=new N,I=new et(99,99);function O(){!m||!w||(n.setPixelRatio(Math.min(h,Math.sqrt(T_/(m*w)))),n.setSize(m,w,!1),r.aspect=m/w,r.fov=r.aspect<.8?50:38,r.updateProjectionMatrix())}function z(tt){let ht=Ac(A/(w*1.25)),rt=T>w?Math.min(1,A/(T-w)):0,[ot,Tt]=id[b]||id.geral,ae=r.aspect<.8;C.x+=(C.ax-C.x)*Math.min(1,tt*3),C.y+=(C.ay-C.y)*Math.min(1,tt*3);let Ut=(Q,ut,lt)=>Q.set(...[0,1,2].map(At=>Cr(ae&&At===0?ut[0]*.35:ut[At],lt[At],ht)));Ut(L,ot,sd[0]),Ut(F,Tt,sd[1]),L.z-=rt*ht*17,F.z-=rt*ht*17,L.x+=C.x*1.5+Math.sin(d*Tc/Wo)*.35,L.y+=-C.y*.6+Math.sin(d*Tc/Wo+1)*.18,F.x+=C.x*.4,R.p||(R.p=L.clone(),R.a.copy(F));let qt=Math.min(1,tt*5);R.p.lerp(L,qt),R.a.lerp(F,qt),r.position.copy(R.p),r.lookAt(R.a),s.u.uForca.value=Cr(1,.3,ht),s.halo.forEach(Q=>Q.material.opacity=Cr(.8,.16,ht));let ee=x&&d-p<2.2?1:0;s.u.uToque.value+=(ee-s.u.uToque.value)*Math.min(1,tt*2.6),x&&(a.setFromCamera(l,r),a.ray.intersectPlane(o,c)&&(I.x>90&&I.set(c.x,c.z),I.x+=(c.x-I.x)*Math.min(1,tt*7),I.y+=(c.z-I.y)*Math.min(1,tt*7),s.u.uMouse.value.copy(I)))}let W=tt=>{z(tt),s.anda(d),n.render(s.cena,r)},B=0,Y=0,H=0;function K(tt){if(!f||(_=requestAnimationFrame(K),tt-u<10))return;let ht=Math.min(.1,(tt-u)/1e3);if(u=tt,d+=ht,W(ht),t.forca!==!0&&H<3&&ht>0&&++Y>6){B+=ht;let rt=Y-6;if(rt===10&&B/rt>.07)return Lt();if(rt===30){let ot=B/rt;if(B=Y=0,ot>.034){if(++H===3)return Lt();h=H===1?Math.min(h,1):.7,O()}else H=Math.max(0,H-1)}}}let at=()=>{f||!v||!g||!S||(f=!0,u=performance.now(),Y=B=0,_=requestAnimationFrame(K))},dt=()=>{f=!1,cancelAnimationFrame(_)};function Lt(){g&&(g=!1,dt(),n.dispose(),e({parou:1}))}i.addEventListener("webglcontextlost",tt=>{tt.preventDefault(),Lt()});let q={mede([tt,ht]){m=tt,w=ht,O(),S&&W(0)},rola([tt,ht]){A=tt,T=ht},ver(tt){v=tt,tt?at():dt()},ponto([tt,ht,rt]){l.set(tt,ht),x=!0,p=d,rt||(C.ax=tt,C.ay=-ht)},tomada(tt){b=tt},quadro(tt){dt(),d=tt,R.p=null,W(1)},para:dt,liga:at,solta:Lt,estado:()=>({t:d,rodando:f,toque:s.u.uToque.value,cam:r.position.toArray(),pontos:n.getPixelRatio(),tomada:b})};return O(),await n.compileAsync(s.cena,r),g&&(S=!0,W(1),e({pronto:1}),at()),q}var A_=new Float64Array(1),qy=new Int32Array(A_.buffer);function ad(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let b=0;b<r;b++)a[3*b+0]=s.getX(b),a[3*b+1]=s.getY(b),a[3*b+2]=s.getZ(b)}let o=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let b=0;b<c;b++){let v=9*b,g=a[v+0],S=a[v+1],C=a[v+2],R=a[v+3],L=a[v+4],F=a[v+5],I=a[v+6],O=a[v+7],z=a[v+8],W=I-R,B=O-L,Y=z-F,H=g-R,K=S-L,at=C-F,dt=B*at-Y*K,Lt=Y*H-W*at,q=W*K-B*H,tt=1/(Math.sqrt(dt*dt+Lt*Lt+q*q)||1);h[3*b+0]=dt*tt,h[3*b+1]=Lt*tt,h[3*b+2]=q*tt}let d=new Int32Array(r),u=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let _=f-1,x=new Int32Array(f),p=0;for(let b=0;b<r;b++){let v=3*b,g=Math.trunc(a[v+0]*l),S=Math.trunc(a[v+1]*l),C=Math.trunc(a[v+2]*l),R=(Math.imul(g,73856093)^Math.imul(S,19349663)^Math.imul(C,83492791))&_;for(;;){let L=x[R];if(L===0){let I=3*p;u[I+0]=g,u[I+1]=S,u[I+2]=C,x[R]=p+1,d[b]=p++;break}let F=3*(L-1);if(u[F+0]===g&&u[F+1]===S&&u[F+2]===C){d[b]=L-1;break}R=R+1&_}}let m=new Int32Array(p+1);for(let b=0;b<r;b++)m[d[b]+1]++;for(let b=0;b<p;b++)m[b+1]+=m[b];let w=new Int32Array(r),A=m.slice(0,p);for(let b=0;b<c;b++){let v=3*b;w[A[d[v+0]]++]=b,w[A[d[v+1]]++]=b,w[A[d[v+2]]++]=b}let T=new Float32Array(r*3);for(let b=0;b<c;b++){let v=3*b,g=h[v+0],S=h[v+1],C=h[v+2];for(let R=0;R<3;R++){let L=v+R,F=d[L],I=0,O=0,z=0;for(let B=m[F],Y=m[F+1];B<Y;B++){let H=3*w[B],K=h[H+0],at=h[H+1],dt=h[H+2];g*K+S*at+C*dt>o&&(I+=K,O+=at,z+=dt)}let W=1/(Math.sqrt(I*I+O*O+z*z)||1);T[3*L+0]=I*W,T[3*L+1]=O*W,T[3*L+2]=z*W}}return n.setAttribute("normal",new We(T,3,!1)),n}var od={G:{av:.762,fora:[[[.528,.48],[.523,.4885],[.5175,.4965],[.5114,.5039],[.5049,.5109],[.4978,.5173],[.4902,.5232],[.4821,.5286],[.4735,.5335],[.4644,.5378],[.455,.5416],[.4451,.5448],[.4349,.5474],[.4242,.5494],[.4132,.5508],[.4018,.5517],[.39,.552],[.3698,.5511],[.3506,.5486],[.3324,.5443],[.3152,.5384],[.2991,.5307],[.2841,.5213],[.27,.5103],[.257,.4975],[.2453,.4833],[.2351,.468],[.2265,.4515],[.2195,.4339],[.214,.4151],[.2101,.3952],[.2078,.3742],[.207,.352],[.2078,.3284],[.2103,.3062],[.2144,.2852],[.2201,.2656],[.2275,.2474],[.2365,.2304],[.2472,.2148],[.2595,.2005],[.2732,.1877],[.2882,.1767],[.3044,.1673],[.3219,.1596],[.3406,.1537],[.3605,.1494],[.3816,.1469],[.404,.146],[.4194,.1465],[.4343,.148],[.4485,.1505],[.4621,.154],[.4751,.1585],[.4875,.164],[.4993,.1705],[.5105,.178],[.521,.1864],[.5308,.1958],[.5398,.2059],[.5481,.217],[.5557,.2289],[.5625,.2417],[.5686,.2554],[.574,.27],[.357,.27],[.357,.396],[.729,.396],[.729,.237],[.7238,.2211],[.7178,.2056],[.711,.1903],[.7034,.1752],[.6949,.1605],[.6856,.1461],[.6755,.1319],[.6645,.118],[.6527,.1046],[.6402,.0918],[.6269,.0797],[.6129,.0683],[.5981,.0575],[.5825,.0473],[.5661,.0378],[.549,.029],[.5312,.021],[.5129,.0141],[.494,.0083],[.4745,.0035],[.4545,-2e-4],[.4339,-.0029],[.4127,-.0045],[.391,-.005],[.3654,-.0043],[.3404,-.0022],[.3162,.0014],[.2926,.0064],[.2698,.0128],[.2477,.0206],[.2262,.0298],[.2055,.0405],[.1857,.0524],[.167,.0655],[.1494,.0796],[.133,.0949],[.1177,.1112],[.1035,.1287],[.0904,.1473],[.0785,.167],[.0678,.1876],[.0586,.2089],[.0508,.231],[.0444,.2537],[.0394,.2772],[.0358,.3014],[.0337,.3264],[.033,.352],[.0337,.3776],[.0358,.4026],[.0394,.4268],[.0444,.4504],[.0508,.4732],[.0586,.4953],[.0678,.5168],[.0785,.5375],[.0904,.5573],[.1035,.576],[.1176,.5936],[.1329,.61],[.1492,.6253],[.1667,.6395],[.1853,.6526],[.205,.6645],[.2256,.6752],[.2469,.6844],[.269,.6922],[.2918,.6986],[.3152,.7036],[.3394,.7072],[.3644,.7093],[.39,.71],[.4209,.709],[.4505,.7062],[.4789,.7014],[.5061,.6947],[.5321,.6862],[.5568,.6757],[.5803,.6633],[.6025,.649],[.6232,.633],[.6421,.6156],[.6591,.5966],[.6744,.5763],[.6878,.5544],[.6993,.5311],[.7091,.5063],[.717,.48]]],furo:[]},B:{av:.659,fora:[[[.622,.191],[.621,.1696],[.6182,.1493],[.6134,.1301],[.6066,.1121],[.598,.0953],[.5874,.0795],[.5749,.0649],[.5605,.0515],[.5444,.0394],[.5267,.029],[.5076,.0201],[.4869,.0129],[.4647,.0072],[.441,.0032],[.4157,8e-4],[.389,0],[.062,0],[.062,.702],[.378,.702],[.404,.7012],[.4286,.6989],[.4517,.6951],[.4734,.6897],[.4936,.6829],[.5123,.6744],[.5296,.6645],[.5455,.653],[.5597,.6402],[.572,.6263],[.5824,.6113],[.5909,.5952],[.5975,.5781],[.6022,.5598],[.6051,.5405],[.606,.52],[.6055,.5048],[.604,.4903],[.6014,.4765],[.5979,.4632],[.5933,.4507],[.5877,.4388],[.5811,.4276],[.5735,.417],[.565,.4071],[.5559,.3981],[.5461,.3898],[.5356,.3822],[.5245,.3755],[.5127,.3696],[.5002,.3644],[.487,.36],[.5019,.3562],[.516,.3513],[.5294,.3454],[.542,.3384],[.5539,.3303],[.565,.3211],[.5754,.3108],[.585,.2995],[.5937,.2874],[.6012,.2749],[.6075,.262],[.6128,.2486],[.6168,.2349],[.6197,.2207],[.6214,.206]]],furo:[[[.449,.214],[.4486,.223],[.4475,.2315],[.4456,.2395],[.4429,.247],[.4394,.254],[.4352,.2605],[.4302,.2665],[.4245,.272],[.4181,.2769],[.4111,.2812],[.4035,.2848],[.3954,.2878],[.3866,.29],[.3773,.2917],[.3675,.2927],[.357,.293],[.233,.293],[.233,.138],[.359,.138],[.3694,.1383],[.3793,.1392],[.3885,.1407],[.3971,.1429],[.4051,.1456],[.4125,.149],[.4193,.1529],[.4255,.1575],[.431,.1626],[.4358,.1683],[.4398,.1746],[.4431,.1814],[.4457,.1887],[.4475,.1966],[.4486,.205]],[[.233,.418],[.345,.418],[.3552,.4183],[.3648,.4192],[.3738,.4206],[.3821,.4226],[.3899,.4252],[.397,.4284],[.4036,.4322],[.4095,.4365],[.4148,.4414],[.4193,.4468],[.4232,.4528],[.4264,.4594],[.4288,.4665],[.4306,.4741],[.4316,.4823],[.432,.491],[.4316,.4997],[.4306,.5079],[.4288,.5156],[.4264,.5228],[.4232,.5294],[.4193,.5354],[.4148,.541],[.4095,.546],[.4036,.5505],[.397,.5543],[.3899,.5576],[.3821,.5603],[.3738,.5623],[.3648,.5638],[.3552,.5647],[.345,.565],[.233,.565]]]},R:{av:.652,fora:[[[.42,0],[.274,.265],[.233,.265],[.233,0],[.062,0],[.062,.702],[.349,.702],[.3694,.7015],[.389,.7002],[.4078,.6979],[.4259,.6947],[.4432,.6907],[.4597,.6857],[.4755,.6798],[.4905,.673],[.5047,.6654],[.5179,.6572],[.5302,.6482],[.5416,.6386],[.5521,.6284],[.5617,.6174],[.5703,.6058],[.578,.5935],[.5848,.5807],[.5907,.5675],[.5957,.554],[.5998,.5401],[.6029,.5259],[.6052,.5113],[.6065,.4963],[.607,.481],[.6064,.4637],[.6045,.4469],[.6014,.4306],[.5971,.4148],[.5916,.3994],[.5848,.3844],[.5768,.37],[.5675,.356],[.557,.3427],[.5454,.3305],[.5326,.3192],[.5186,.309],[.5035,.2998],[.4872,.2915],[.4697,.2843],[.451,.278],[.613,0]]],furo:[[[.233,.386],[.339,.386],[.3504,.3864],[.361,.3874],[.3709,.3892],[.3801,.3917],[.3886,.395],[.3963,.3989],[.4033,.4036],[.4095,.409],[.415,.415],[.4198,.4217],[.4238,.4289],[.4271,.4368],[.4297,.4452],[.4315,.4542],[.4326,.4638],[.433,.474],[.4326,.4837],[.4315,.4929],[.4297,.5016],[.4271,.5098],[.4238,.5174],[.4198,.5244],[.415,.531],[.4095,.537],[.4033,.5424],[.3963,.5471],[.3886,.551],[.3801,.5543],[.3709,.5568],[.361,.5586],[.3504,.5596],[.339,.56],[.233,.56]]]},$:{av:.658,fora:[[[.349,-.006],[.349,-.087],[.285,-.087],[.285,-.005],[.2591,-.002],[.2346,.0023],[.2113,.0081],[.1893,.0154],[.1685,.024],[.1491,.0341],[.1309,.0456],[.114,.0585],[.0987,.0727],[.0853,.0882],[.0738,.1049],[.0643,.1229],[.0566,.1421],[.0508,.1625],[.047,.1841],[.045,.207],[.227,.207],[.2292,.1927],[.2329,.1797],[.238,.168],[.2445,.1578],[.2525,.1488],[.2619,.1412],[.2727,.1349],[.285,.13],[.285,.288],[.266,.293],[.248,.2979],[.2309,.3029],[.2149,.3078],[.1998,.3126],[.1857,.3174],[.1726,.3222],[.1605,.327],[.1491,.3321],[.138,.3379],[.1272,.3445],[.1169,.3518],[.1069,.3597],[.0972,.3684],[.0879,.3779],[.079,.388],[.0708,.399],[.0637,.4109],[.0577,.4239],[.0527,.4377],[.0489,.4526],[.0462,.4684],[.0445,.4852],[.044,.503],[.0451,.5252],[.0482,.5463],[.0535,.5662],[.0609,.585],[.0704,.6027],[.082,.6192],[.0957,.6347],[.1115,.649],[.129,.662],[.1477,.6735],[.1675,.6835],[.1886,.692],[.2109,.699],[.2344,.7045],[.2591,.7085],[.285,.711],[.285,.792],[.349,.792],[.349,.711],[.3746,.7083],[.3987,.7042],[.4216,.6987],[.443,.6917],[.4631,.6834],[.4818,.6737],[.4991,.6625],[.515,.65],[.5294,.6361],[.5421,.6209],[.5532,.6045],[.5625,.5867],[.5702,.5677],[.5761,.5474],[.5804,.5259],[.583,.503],[.4,.503],[.3979,.5159],[.3946,.5276],[.39,.5382],[.3842,.5475],[.3773,.5557],[.3691,.5626],[.3596,.5684],[.349,.573],[.349,.418],[.3692,.4123],[.3881,.4068],[.4059,.4015],[.4225,.3962],[.4379,.3912],[.4521,.3863],[.4652,.3816],[.477,.377],[.4881,.3721],[.4989,.3665],[.5094,.3602],[.5196,.3531],[.5295,.3453],[.5392,.3368],[.5485,.3275],[.5575,.3175],[.5658,.3066],[.573,.2948],[.5791,.2821],[.5841,.2684],[.588,.2537],[.5908,.2381],[.5924,.2215],[.593,.204],[.5926,.1904],[.5912,.177],[.589,.1639],[.5859,.1511],[.5819,.1386],[.577,.1263],[.5712,.1143],[.5645,.1025],[.557,.0911],[.5486,.0803],[.5393,.07],[.5292,.0602],[.5183,.051],[.5066,.0423],[.494,.0341],[.4805,.0265],[.4663,.0195],[.4515,.0134],[.436,.0081],[.4199,.0036],[.4031,-0],[.3857,-.0028],[.3677,-.0048]]],furo:[[[.414,.198],[.4137,.2044],[.413,.2104],[.4117,.2162],[.4099,.2216],[.4076,.2268],[.4047,.2317],[.4014,.2362],[.3975,.2405],[.3931,.2446],[.3883,.2485],[.3829,.2522],[.3771,.2559],[.3708,.2594],[.364,.2627],[.3568,.2659],[.349,.269],[.349,.127],[.3563,.1285],[.3632,.1304],[.3697,.1327],[.3759,.1355],[.3816,.1387],[.387,.1424],[.3919,.1465],[.3965,.151],[.4006,.1559],[.4042,.1611],[.4072,.1665],[.4096,.1722],[.4115,.1783],[.4129,.1846],[.4137,.1911]],[[.285,.439],[.285,.578],[.2782,.5766],[.2717,.5748],[.2657,.5726],[.26,.5701],[.2547,.5673],[.2497,.564],[.2452,.5604],[.241,.5565],[.2372,.5522],[.234,.5475],[.2313,.5424],[.229,.5369],[.2273,.531],[.226,.5247],[.2253,.5181],[.225,.511],[.2252,.5049],[.226,.499],[.2272,.4934],[.2289,.488],[.2311,.4829],[.2337,.478],[.2369,.4734],[.2405,.469],[.2446,.4648],[.2491,.4607],[.254,.4568],[.2594,.453],[.2651,.4493],[.2713,.4457],[.278,.4423]]]},"?":{av:.538,fora:[[[.503,.527],[.502,.5041],[.4992,.4826],[.4944,.4623],[.4876,.4434],[.479,.4257],[.4684,.4093],[.4559,.3943],[.4415,.3805],[.4255,.3682],[.4083,.3575],[.3898,.3484],[.3701,.3409],[.3492,.335],[.327,.3307],[.3036,.3281],[.279,.327],[.274,.252],[.124,.252],[.119,.438],[.179,.438],[.1977,.4383],[.2152,.4392],[.2316,.4407],[.2469,.4427],[.261,.4454],[.274,.4487],[.2858,.4525],[.2965,.457],[.306,.4622],[.3142,.4684],[.3212,.4756],[.3269,.4838],[.3313,.4929],[.3345,.5029],[.3364,.514],[.337,.526],[.3367,.5345],[.3358,.5426],[.3343,.5501],[.3322,.5573],[.3296,.5639],[.3263,.5701],[.3225,.5758],[.318,.581],[.313,.5857],[.3076,.5897],[.3016,.5932],[.2953,.596],[.2884,.5982],[.2811,.5998],[.2733,.6007],[.265,.601],[.2562,.6007],[.248,.5997],[.2402,.5981],[.233,.5959],[.2263,.593],[.22,.5895],[.2142,.5853],[.209,.5805],[.2043,.5751],[.2003,.5693],[.1968,.5631],[.194,.5564],[.1918,.5492],[.1903,.5416],[.1893,.5335],[.189,.525],[.028,.525],[.028,.5401],[.0288,.5547],[.0306,.5691],[.0334,.583],[.037,.5966],[.0416,.6098],[.0471,.6226],[.0535,.635],[.0608,.6469],[.0689,.6582],[.0779,.6689],[.0877,.6789],[.0984,.6882],[.1099,.697],[.1223,.7051],[.1355,.7125],[.1495,.7192],[.1642,.725],[.1795,.7299],[.1956,.7339],[.2124,.737],[.2299,.7392],[.2481,.7406],[.267,.741],[.2931,.7401],[.3178,.7375],[.3413,.7331],[.3634,.727],[.3841,.7191],[.4036,.7095],[.4217,.6981],[.4385,.685],[.4536,.6703],[.4667,.6541],[.4778,.6365],[.4869,.6175],[.4939,.597],[.499,.5751],[.502,.5518]],[[.099,.084],[.0994,.0938],[.1008,.1032],[.103,.1122],[.1061,.1207],[.1101,.1289],[.115,.1367],[.1208,.144],[.1275,.151],[.1349,.1573],[.1428,.1628],[.1512,.1675],[.1601,.1713],[.1696,.1742],[.1795,.1763],[.19,.1776],[.201,.178],[.2118,.1776],[.222,.1763],[.2318,.1742],[.2411,.1713],[.2499,.1675],[.2583,.1628],[.2661,.1573],[.2735,.151],[.2802,.144],[.286,.1367],[.2909,.1289],[.2949,.1207],[.298,.1122],[.3002,.1032],[.3016,.0938],[.302,.084],[.3016,.0744],[.3002,.0653],[.298,.0565],[.2949,.0481],[.2909,.0401],[.286,.0325],[.2802,.0253],[.2735,.0185],[.2661,.0123],[.2583,.0069],[.2499,.0024],[.2411,-.0014],[.2318,-.0043],[.222,-.0063],[.2118,-.0076],[.201,-.008],[.19,-.0076],[.1795,-.0063],[.1696,-.0043],[.1601,-.0014],[.1512,.0024],[.1428,.0069],[.1349,.0123],[.1275,.0185],[.1208,.0253],[.115,.0325],[.1101,.0401],[.1061,.0481],[.103,.0565],[.1008,.0653],[.0994,.0744]]],furo:[]}};var Ui=(i,t,e)=>new N(i,t,e),Vn=(i,t,e)=>i+(t-i)*e,li=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Ir=i=>1-Math.pow(1-Math.min(1,Math.max(0,i)),3);var Dt={};function R_(){Dt.branco=new Ei({color:15329767,roughness:.36,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.42}),Dt.preto=new Ei({color:1250067,roughness:.42,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.35}),Dt.cinza=new Ei({color:3750202,roughness:.38,clearcoat:.7,clearcoatRoughness:.2,envMapIntensity:.9}),Dt.cromo=new Kn({color:14540253,metalness:1,roughness:.14,envMapIntensity:1.1})}var Pe=(i,t,e=0,n=0,s=0)=>{let r=new ze(i,t);return r.position.set(e,n,s),r.castShadow=r.receiveShadow=!0,r};function C_(i,t,e,n=qe){let s=new n,r=-i/2,a=-t/2;return s.moveTo(r+e,a),s.lineTo(r+i-e,a),s.absarc(r+i-e,a+e,e,-Math.PI/2,0),s.lineTo(r+i,a+t-e),s.absarc(r+i-e,a+t-e,e,0,Math.PI/2),s.lineTo(r+e,a+t),s.absarc(r+e,a+t-e,e,Math.PI/2,Math.PI),s.lineTo(r,a+e),s.absarc(r+e,a+e,e,Math.PI,Math.PI*1.5),s}function In(i,t,e=.06,n=5,s=!1){let r=new ar(i,{depth:Math.max(.001,t-e*2),bevelEnabled:!0,bevelSize:e,bevelOffset:s?0:-e,bevelThickness:e,bevelSegments:n,curveSegments:20});return r.translate(0,0,-(t-e*2)/2),ad(r,.62)}var Di=(i,t,e,n,s,r,a,o,l)=>Pe(In(C_(i,t,n),e,l??Math.min(.06,e*.4)),s,r,a,o),oi=(i,t,e,n,s)=>Pe(new or(i,36,24),t,e,n,s),Ec=(i,t,e,n,s,r)=>{let a=Pe(new bi(t,Math.max(.001,i-2*t),6,14),e,n,s,r);return a.rotation.z=Math.PI/2,a},Rc=(i,t,e,n=80)=>Pe(new cr(new ps(i),n,t,14),e);function Pr(i,t,e,n,s,r,a=-1){let o=s,l=new qe,c=i/2-o,h=t/2-o,d=e-o,u=-(c-d-.2),f=[],_=[u-.2,-h-.27],x=.07,p=-.9,m=-3.5,w=(T,b,v)=>{for(let g=1;g<=8;g++){let S=g/8;f.push([T[0]*(1-S)**2+2*S*(1-S)*b[0]+S*S*v[0],T[1]*(1-S)**2+2*S*(1-S)*b[1]+S*S*v[1]])}};f.push([u+.36,-h]),w([u+.36,-h],[u+.16,-h-.22],[_[0]+x*Math.cos(p),_[1]+x*Math.sin(p)]);for(let T=1;T<=12;T++){let b=p+(m-p)*T/12;f.push([_[0]+x*Math.cos(b),_[1]+x*Math.sin(b)])}w(f[f.length-1],[u-.16,-h-.14],[u-.14,-h]),l.moveTo(-c+d,h),l.lineTo(c-d,h),l.absarc(c-d,h-d,d,Math.PI/2,0,!0),l.lineTo(c,-h+d),l.absarc(c-d,-h+d,d,0,-Math.PI/2,!0),f.forEach(T=>l.lineTo(T[0],T[1])),l.lineTo(-c+d,-h),l.absarc(-c+d,-h+d,d,-Math.PI/2,-Math.PI,!0),l.lineTo(-c,h-d),l.absarc(-c+d,h-d,d,Math.PI,Math.PI/2,!0);let A=Pe(In(l,n,o,8,!0),r);return a>0&&(A.rotation.y=Math.PI),A}function qo(i,t,e,n,s=.035){let r=new te,a=0,o=t/.7;for(let l of i){let c=od[l];for(let h of c.fora){let d=new qe(h.map(u=>new et(u[0]*o,u[1]*o)));c.furo.forEach(u=>d.holes.push(new wi(u.map(f=>new et(f[0]*o,f[1]*o))))),r.add(Pe(In(d,e,s,4),n,a,0,0))}a+=c.av*o}return r.children.forEach(l=>{l.position.x-=a/2,l.position.y-=t/2}),r}function P_(i,t,e){let n=new te,s=Ui(-.4*i,.02*i,0),r=Ui(-.12*i,-.26*i,0),a=Ui(.42*i,.3*i,0);return[[s,r],[r,a]].forEach(([o,l])=>{let c=l.clone().sub(o),h=Pe(new bi(t,c.length(),6,12),e);h.position.copy(o).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(Ui(0,1,0),c.normalize()),n.add(h)}),n}function ld(i){let t=new qe,e=72;for(let n=1;n<e;n++){let s=n/e*Math.PI*2,r=16*Math.sin(s)**3,a=13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s);n>1?t.lineTo(r*i/16,a*i/16):t.moveTo(r*i/16,a*i/16)}return t}function I_(i,t=i*.47){let e=[];for(let r=0;r<10;r++){let a=Math.PI/2+r*Math.PI/5,o=r%2?t:i;e.push(new et(Math.cos(a)*o,Math.sin(a)*o))}let n=new qe,s=.2;return e.forEach((r,a)=>{let o=e[(a+9)%10],l=e[(a+1)%10],c=r.clone().lerp(o,s),h=r.clone().lerp(l,s);a?n.lineTo(c.x,c.y):n.moveTo(c.x,c.y),n.quadraticCurveTo(r.x,r.y,h.x,h.y)}),n}var Cc={"atendente-whatsapp"(){let i=new te,t=new te,e=new te;e.add(Pr(2.15,1.45,.46,.42,.11,Dt.preto,1)),e.add(Ec(1.2,.062,Dt.cromo,0,.2,.24),Ec(.78,.062,Dt.cromo,-.21,-.14,.24)),t.add(Pr(2.5,1.6,.5,.5,.13,Dt.branco));let n=[-.52,0,.52].map(s=>{let r=oi(.17,Dt.preto,s,0,.3);return t.add(r),r});return t.position.set(-.32,-.42,.45),e.position.set(.62,.88,-.4),e.rotation.set(0,-.18,.05),i.add(t,e),{g:i,anda:s=>{n.forEach((r,a)=>{r.position.y=Math.max(0,Math.sin(s*3.4-a*.75))*.2}),e.position.y=.88+Math.sin(s*.9)*.05}}},agendamento(){let i=new te;i.add(Di(2.55,2.4,.42,.36,Dt.branco,0,-.1,0,.1));let t=new qe;t.moveTo(-1.275,-.33),t.lineTo(1.275,-.33),t.lineTo(1.275,.33-.36),t.absarc(1.275-.36,.33-.36,.36,0,Math.PI/2),t.lineTo(-1.275+.36,.33),t.absarc(-1.275+.36,.33-.36,.36,Math.PI/2,Math.PI),t.lineTo(-1.275,-.33),i.add(Pe(In(t,.5,.06),Dt.preto,0,.79,.02)),[-.62,.62].forEach(a=>{let o=Pe(new bi(.085,.42,8,16),Dt.cromo,a,1.16,.06);i.add(o)});let e=[];for(let a=0;a<3;a++)for(let o=0;o<4;o++){let l=Di(.36,.32,.12,.09,Dt.cinza,-.81+o*.54,.12-a*.47,.24,.035);i.add(l),e.push(l)}let n=e[6];n.visible=!1;let s=new te;s.add(Di(.62,.58,.3,.15,Dt.preto,0,0,0,.07));let r=P_(.5,.045,Dt.branco);return r.position.z=.17,s.add(r),s.position.copy(n.position),s.position.z=.42,i.add(s),i.rotation.x=.08,{g:i,anda:a=>{let o=a%5/5;s.position.z=.4+(o<.12?.55*(1-Ir(o/.12)):0)+Math.sin(a*1.6)*.015,e.forEach((l,c)=>{l.position.z=.24+Math.max(0,Math.sin(a*1.1-c%4*.5-(c>>2)*.6))*.035})}}},leads(){let i=new te,t=new te,e=1.32,n=.62,s=Math.PI*2-1,r=[];for(let h=0;h<=60;h++){let d=Math.PI/2+n+s*h/60;r.push(Ui(Math.cos(d)*e,Math.sin(d)*e,0))}t.add(Rc(r,.17,Dt.branco,160),oi(.17,Dt.branco,r[0].x,r[0].y,0));let a=r[60],o=Math.PI/2+n+s,l=Pe(new Ks(.4,.62,48),Dt.branco,a.x,a.y,0);l.rotation.z=o,t.add(l);let c=new qe;return c.moveTo(-.5,-.66),c.lineTo(.5,-.66),c.quadraticCurveTo(.62,-.66,.62,-.52),c.absellipse(0,-.52,.62,.5,0,Math.PI,!1),c.quadraticCurveTo(-.62,-.66,-.5,-.66),i.add(t,oi(.33,Dt.preto,0,.36,.08),Pe(In(c,.5,.1,8),Dt.preto,0,.02,.02)),{g:i,anda:h=>{let d=Math.floor(h/3.2),u=h%3.2/3.2;t.rotation.z=-(d+li(u*1.7))*Math.PI*2}}},instagram(){let i=new te,t=new te;t.add(Pr(2.6,2,.58,.5,.13,Dt.preto)),t.position.set(-.1,.05,0);let e=Pe(In(ld(.56),.42,.17,9,!0),Dt.branco,-.1,.08,.42);i.add(t,e);let n=[0,1,2,3].map(s=>{let r=Pe(In(ld(.15),.16,.055,5,!0),Dt.branco);return i.add(r),r});return{g:i,anda:s=>{let r=s%1.7/1.7,a=1+.13*Math.exp(-r*9)*Math.sin(r*26)+.06*Math.exp(-((r-.1)**2)*160);e.scale.setScalar(a),n.forEach((o,l)=>{let c=(s*.28+l/4)%1;o.position.set(1.18+Math.sin(c*5+l*2)*.17,-.55+c*2.3,.45+l%2*.2),o.scale.setScalar(Math.max(.001,Math.sin(c*Math.PI)**.6)),o.rotation.z=Math.sin(c*6+l)*.35})}}},relatorios(){let i=new te,t=[.75,1.25,.98,1.75,2.3],e=[];i.add(Di(3.25,.24,1.2,.12,Dt.preto,0,-1.32,0,.06)),t.forEach((a,o)=>{let l=Di(.44,1,.44,.1,o===4?Dt.branco:o%2?Dt.cinza:Dt.preto,-1.2+o*.6,0,0,.06);l.scale.y=a,l.position.y=-1.2+a/2,i.add(l),e.push(l)});let n=t.map((a,o)=>Ui(-1.2+o*.6,-1.2+a+.34,.18));i.add(Rc(n,.045,Dt.cromo,100));let s=n.map(a=>{let o=oi(.1,Dt.cromo,a.x,a.y,a.z);return i.add(o),o});i.position.y=.12;let r=new te;return r.add(i),{g:r,anda:a=>{t.forEach((l,c)=>{let h=l*(1+Math.sin(a*1.5-c*.7)*.035);e[c].scale.y=h,e[c].position.y=-1.2+h/2});let o=a*.9%6;s.forEach((l,c)=>l.scale.setScalar(1+Math.max(0,1-Math.abs(o-c)*1.6)*.7))}}},orcamentos(){let i=new te,t=1.95,e=2.6,n=.2,s=.55,r=t/2,a=e/2,o=new qe;o.moveTo(-r+n,-a),o.lineTo(r-n,-a),o.absarc(r-n,-a+n,n,-Math.PI/2,0),o.lineTo(r,a-s),o.lineTo(r-s,a),o.lineTo(-r+n,a),o.absarc(-r+n,a-n,n,Math.PI/2,Math.PI),o.lineTo(-r,-a+n),o.absarc(-r+n,-a+n,n,Math.PI,Math.PI*1.5);let l=Di(t,e,.16,n,Dt.cinza,.34,.1,-.42,.05);l.rotation.z=-.13,i.add(l);let c=new te;c.add(Pe(In(o,.2,.06),Dt.branco));let h=new qe;h.moveTo(0,0),h.lineTo(s-.06,0),h.lineTo(0,s-.06),h.lineTo(0,0),c.add(Pe(In(h,.12,.04),Dt.cinza,r-s+.02,a-s+.02,.09));let d=[[1,.72],[1.3,.36],[1.3,.04],[.86,-.28]].map(([_,x])=>{let p=new te,m=Ec(_,.062,Dt.preto,_/2,0,0);return p.add(m),p.position.set(-.68,x,.13),c.add(p),p}),u=new te;u.add(Di(1.12,.62,.34,.2,Dt.preto,0,0,0,.09));let f=qo("R$",.3,.12,Dt.branco,.02);return f.position.z=.2,u.add(f),u.position.set(.52,-.84,.3),c.add(u),c.position.set(-.18,-.05,.1),i.add(c),{g:i,anda:_=>{let x=_%6;d.forEach((m,w)=>m.scale.x=Math.max(.02,x>5.6?1-li((x-5.6)/.4):Ir((x-.2-w*.3)/.5)));let p=x<5.6?Ir((x-1.5)/.45):1-li((x-5.6)/.4);u.scale.setScalar(Vn(.82,1,p)),u.position.z=.3+(1-p)*.15},fixo:3}},cobranca(){let i=new te,t=(s,r,a)=>{let o=new te,l=[[0,.1],[s*.76,.1],[s*.8,.14],[s*.86,.19],[s*.95,.19],[s,.13],[s,-.13],[s*.95,-.19],[s*.86,-.19],[s*.8,-.14],[s*.76,-.1],[0,-.1]].map(h=>new et(h[0],h[1])).reverse(),c=Pe(new gs(l,96),r);return c.rotation.x=Math.PI/2,o.add(c),a&&[0,Math.PI].forEach(h=>{let d=qo("R$",s*.62,.2,a,.035),u=new te;d.position.z=.13,u.add(d),u.rotation.y=h,o.add(u)}),o},e=t(1.28,Dt.branco,Dt.preto);e.position.set(-.18,.22,0),i.add(e);let n=[0,1,2].map(s=>{let r=t(.62,s%2?Dt.cromo:Dt.preto);return r.rotation.x=Math.PI/2,r.position.set(1.02+s%2*.05,-1.32+s*.3,.5),i.add(r),r});return{g:i,anda:s=>{let r=s%7;e.rotation.y=(r<1.6?li(r/1.6)*Math.PI*2:0)+Math.sin(s*.8)*.16,n[2].position.y=-.72+Math.max(0,Math.sin(s*1.3))*.1}}},pesquisa(){let i=new te,t=[.4,.5,.78,.5,.4],e=[-1.86,-1.14,0,1.14,1.86],n=[-.42,.1,.42,.1,-.42],s=[-.3,-.1,.2,-.1,-.3],r=t.map((l,c)=>{let h=Pe(In(I_(l*.94),.2+l*.3,.04+l*.09,8,!0),c===4?Dt.cinza:Dt.branco,e[c],n[c],s[c]);return h.rotation.z=(2-c)*.16,i.add(h),h}),a=[];for(let l=0;l<=30;l++){let c=Math.PI*(1.12+.76*l/30);a.push(Ui(Math.cos(c)*1.3,Math.sin(c)*.7-.5,.1))}i.add(Rc(a,.085,Dt.cromo,80),oi(.085,Dt.cromo,a[0].x,a[0].y,.1),oi(.085,Dt.cromo,a[30].x,a[30].y,.1)),i.scale.setScalar(.86);let o=new te;return o.add(i),{g:o,anda:l=>{let c=l%4.5*1.6;r.forEach((h,d)=>{let u=Math.max(0,1-Math.abs(c-d*.8-.4));h.scale.setScalar(1+u*.16),h.rotation.y=li((c-d*.8)/1.8)*Math.PI*2*(c<6,1)})}}},triagem(){let i=new te,t=[[1.42,.92],[1.5,1],[1.42,1.06],[1.3,1],[.3,-.32],[.27,-.42],[.27,-1.02],[.33,-1.08],[.4,-1.02],[.4,-.4],[.46,-.28],[1.42,.92]].map(o=>new et(o[0],o[1])),e=Pe(new gs(t,96),Dt.branco);e.material=Dt.branco.clone(),e.material.side=on,i.add(e);let n=Pe(new lr(1.46,.075,16,96),Dt.cromo,0,1,0);n.rotation.x=Math.PI/2,i.add(n);let s=[0,1,2,3,4,5].map(o=>{let l=oi(.2,o%3===0?Dt.branco:o%3===1?Dt.preto:Dt.cinza);return i.add(l),l});i.rotation.x=.34;let r=new te;r.add(i),r.position.y=0;let a=new te;return a.add(r),{g:a,anda:o=>{s.forEach((l,c)=>{let h=(o*.16+c/6)%1,d=c%3===0,u,f,_,x=1;if(h<.28){let p=h/.28;f=Vn(2.25,.95,p*p),u=Math.cos(c*2.1)*.72,_=Math.sin(c*2.1)*.72,x=Ir(p*3)}else if(h<.7){let p=(h-.28)/.42,m=c*2.1+p*7,w=Vn(.72,.06,p);f=Vn(.95,-.2,p),u=Math.cos(m)*w,_=Math.sin(m)*w,d||(x=1-li((p-.55)/.35))}else{let p=(h-.7)/.3;u=_=0,f=Vn(-.2,-2,p*p),x=d?1-li((p-.8)/.2):0}l.position.set(u,f,_),l.scale.setScalar(Math.max(.001,x))})},fixo:1.2}},duvida(){let i=new te,t=new te,e=new te;t.add(Pr(2.35,2.1,.62,.52,.14,Dt.branco));let n=qo("?",1.15,.3,Dt.preto,.045);n.position.set(0,0,.3),t.add(n),t.position.set(-.3,.1,.3),e.add(Pr(1.5,1.05,.36,.4,.1,Dt.preto,1));let s=[-.32,0,.32].map(r=>{let a=oi(.1,Dt.branco,r,0,.24);return e.add(a),a});return e.position.set(1.05,-.78,.75),i.add(t,e),{g:i,anda:r=>{n.rotation.z=Math.sin(r*1.2)*.07,s.forEach((a,o)=>{a.position.y=Math.max(0,Math.sin(r*3.4-o*.75))*.12})}}},marca(){return{g:qo("GB",2.3,.8,Dt.preto,.07),anda(){}}}},L_=i=>new Promise(t=>setTimeout(t,i));async function cd(i,t,e){let n=new bs({canvas:i,context:Ho(i,!0,t.forca),alpha:!0,antialias:!0});n.outputColorSpace=Ne,n.toneMapping=Ii,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Ri,R_();let s=new vi;s.environment=await Vo("objetos",n);let r=new Le(27,1,.1,60);r.position.set(0,0,9.4);let a=new ei(16777215,1.15);a.position.set(-3.2,5.5,6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=5,a.shadow.bias=-6e-4,a.shadow.normalBias=.02,Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:16}),s.add(a);let o=new ei(16777215,1.1);o.position.set(5,2,-4),s.add(o);let l=new pr(16777215,26,0,2);l.position.set(-2.6,2.9,3.1),s.add(l);let c=new te;s.add(c);let h={},d=null,u=null,f=-9,_=1,x=null,p=!0,m=!1,w=rt=>h[rt]||(h[rt]=(Cc[rt]||Cc["atendente-whatsapp"])()),A=t.tipo==="marca",T={x:A?0:.1,y:A?0:-.42},b=0,v=0,g=!1,S=t.ver!==!1,C=0,R={x:0,y:0},L={x:0,y:0},F=t.w,I=t.h,O=Math.min(t.dpr,2),z=1;function W(rt,ot){if(rt===x)return;_=ot||1,x=rt,u&&c.remove(u.g),u=d,d=w(rt);let Tt=d.p||(d.p=new te);Tt.children.length||Tt.add(d.g),c.add(Tt),u&&(u={g:u.p},u.g===Tt&&(u=null)),f=u?b:b-9,m&&Y()}function B(){!F||!I||(n.setPixelRatio(O),n.setSize(F,I,!1),r.aspect=F/I,z=F/I,r.zoom=(t.zoom||1)*Math.min(1,z),r.updateProjectionMatrix())}function Y(){if(!d)return;d.anda(d.fixo&&!g&&b===0?d.fixo:b),L.x=Vn(L.x,R.x,.06),L.y=Vn(L.y,R.y,.06);let rt=(b-f)/.85,ot=Ir(rt),Tt=d.p;if(Tt.position.x=(1-ot)*4.6*_,Tt.rotation.y=(1-ot)*1.7*_,Tt.scale.setScalar(Vn(.72,1,ot)),u){let ae=li(rt*1.25);u.g.position.x=-ae*4.6*_,u.g.rotation.y=-ae*1.5*_,u.g.scale.setScalar(Vn(1,.6,ae)),rt>=1&&(c.remove(u.g),u.g.position.x=0,u.g.rotation.y=0,u.g.scale.setScalar(1),u=null)}c.rotation.set(T.x+L.y*.22+Math.sin(b*.7)*.03,T.y+L.x*.5+Math.sin(b*.5)*.13,0),c.position.y=Math.sin(b*.9)*.05,n.render(s,r)}let H=0,K=0,at=0;function dt(rt){if(!g||(C=requestAnimationFrame(dt),rt-v<10))return;let ot=Math.min(.1,(rt-v)/1e3);if(v=rt,b+=ot,Y(),t.forca!==!0&&at<3&&ot>0&&++K>6){H+=ot;let Tt=K-6;if(Tt===10&&H/Tt>.07)return tt();if(Tt===30){let ae=H/Tt;if(H=K=0,ae>.034){if(++at===3)return tt();O=at===1?Math.min(O,1):.75,B()}else at=Math.max(0,at-1)}}}function Lt(){g||!S||!p||!m||(g=!0,v=performance.now(),C=requestAnimationFrame(dt))}function q(){g=!1,cancelAnimationFrame(C)}function tt(){p&&(p=!1,q(),n.dispose(),e({parou:1}))}i.addEventListener("webglcontextlost",rt=>{rt.preventDefault(),tt()});let ht={mede([rt,ot]){F=rt,I=ot,B(),m&&Y()},ver(rt){S=rt,rt?Lt():q()},ponto([rt,ot,Tt]){Tt||(R.x=rt,R.y=-ot)},troca([rt,ot]){W(rt,ot)},quadro(rt){q(),b=rt,f=-99,u=null,Y()},para:q,liga:Lt,solta:tt,estado:()=>({t:b,nome:x,rodando:g,dpr:O})};if(B(),W(t.objeto||(A?"marca":"atendente-whatsapp"),1),t.todos){for(let rt of Object.keys(Cc))if(!(rt==="duvida"||rt==="marca")&&(c.add(w(rt).g),await L_(0),!p))return ht}return await n.compileAsync(s,r),p&&(t.todos&&(n.render(s,r),Object.values(h).forEach(rt=>{rt!==d&&c.remove(rt.g)}),d.p.add(d.g)),m=!0,Y(),e({pronto:1}),Lt()),ht}var Pc={},hd=Promise.resolve();self.cenaFala=({id:i,faz:t,v:e,tela:n,o:s})=>{if(t==="monta"){let a=Pc[i]={fila:[],fala:null};hd=hd.then(async()=>{if(!a.fim){try{a.fala=await(s.tipo==="mundo"?rd:cd)(n,s,o=>postMessage({id:i,...o}))}catch{postMessage({id:i,parou:1});return}a.fila.forEach(([o,l])=>a.fala[o](l)),a.fila=[]}});return}let r=Pc[i];if(r){if(t==="solta"){r.fim=!0,delete Pc[i],r.fala&&r.fala.solta();return}if(t==="estado")return postMessage({id:i,estado:r.fala?r.fala.estado():null,n:e});if(t==="quadro"&&r.fala){r.fala.quadro(e[0]),requestAnimationFrame(()=>requestAnimationFrame(()=>postMessage({id:i,feito:1,n:e[1]})));return}r.fala?r.fala[t](e):r.fila.push([t,e])}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
