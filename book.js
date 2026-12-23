var I0=Object.defineProperty;var P0=(i,t)=>{for(var e in t)I0(i,e,{get:t[e],enumerable:!0})};var Gh=0,jl=1,Vh=2;var Xi=1,Hh=2,Ps=3,Ai=0,ln=1,Ln=2,ci=0,Ds=1,tc=2,ec=3,nc=4,Qh=5;var qi=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,ic=204,sc=205,jh=206,tu=207,eu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,Sa=0,ba=1,Ea=2,gs=3,Ta=4,wa=5,Aa=6,La=7,so=0,lu=1,cu=2,Rn=0,rc=1,ac=2,oc=3,lc=4,cc=5,hc=6,uc=7;var dc=300,hi=301,Li=302,Cr=303,Ir=304,_s=1e3,Qn=1001,Ra=1002,Pe=1003,ro=1004;var fc=1005;var Qe=1006,hu=1007;var Yi=1008;var dn=1009,pc=1010,mc=1011,Ns=1012,ao=1013,On=1014,fn=1015,bn=1016,oo=1017,lo=1018,Zi=1020,gc=35902,_c=35899,xc=1021,vc=1022,Bn=1023,Xn=1026,Yn=1027,yc=1028,co=1029,Ri=1030,ho=1031;var uo=1033,Pr=33776,Dr=33777,Nr=33778,Ur=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,xo=37492,vo=37496,yo=37488,Mo=37489,Fr=37490,So=37491,bo=37808,Eo=37809,To=37810,wo=37811,Ao=37812,Lo=37813,Ro=37814,Co=37815,Io=37816,Po=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Go=36284,Or=36285,Vo=36286;var Ks=2300,Ca=2301,ya=2302,kl=2303,Gl=2400,Vl=2401,Hl=2402;var uu=3200;var Ho=0,du=1,ui="",yn="srgb",js="srgb-linear",tr="linear",xe="srgb";var Ma=7680;var fu=519,pu=512,mu=513,gu=514,Mc=515,_u=516,xu=517,Sc=518,bc=519,vu=35044;var Ec="300 es",wn=2e3,xs=2001;function D0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var N0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N0.Float16Array=Float16Array);function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yu(){let i=er("canvas");return i.style.display="block",i}var ah={},vs=null;function Tc(...i){let t="THREE."+i.shift();vs?vs("log",t,...i):console.log(t,...i)}function Mu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Mu(i);let t="THREE."+i.shift();if(vs)vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=Mu(i);let t="THREE."+i.shift();if(vs)vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in ah||(ah[t]=!0,qt(...i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bu={[Sa]:Sa,[Ea]:Aa,[Ta]:Ta,[gs]:wa,[ba]:ba,[Aa]:Ea,[La]:La,[wa]:gs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,nr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function F0(i,t){return(i%t+t)%t}function pl(i,t,e){return(1-e)*i+e*t}function Qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function B0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||o!==u||c!==f||h!==m){let g=o*u+c*f+h*m+d*M;g<0&&(u=-u,f=-f,m=-m,M=-M,g=-g);let _=1-l;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);_=Math.sin(_*S)/T,l=Math.sin(l*S)/T,o=o*_+u*l,c=c*_+f*l,h=h*_+m*l,d=d*_+M*l}else{o=o*_+u*l,c=c*_+f*l,h=h*_+m*l,d=d*_+M*l;let S=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=S,c*=S,h*=S,d*=S}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=l*m+h*d+o*f-c*u,t[e+1]=o*m+h*u+c*d-l*f,t[e+2]=c*m+h*f+l*u-o*d,t[e+3]=h*m-l*d-o*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),u=o(n/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=n+l+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+o*c+a*d-l*h,this.y=n+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new N,oh=new un,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],M=s[0],g=s[3],_=s[6],S=s[1],T=s[4],b=s[7],A=s[2],E=s[5],p=s[8];return r[0]=a*M+l*S+o*A,r[3]=a*g+l*T+o*E,r[6]=a*_+l*b+o*p,r[1]=c*M+h*S+d*A,r[4]=c*g+h*T+d*E,r[7]=c*_+h*b+d*p,r[2]=u*M+f*S+m*A,r[5]=u*g+f*T+m*E,r[8]=u*_+f*b+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,f=c*r-a*o,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(l*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*o)*M,t[5]=(s*r-l*e)*M,t[6]=f*M,t[7]=(n*o-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new ee,lh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var de=z0();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=er("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k0=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var G0=0,xl=new N,on=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=Qe,a=Yi,l=Bn,o=dn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Us(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=dc;on.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],f=o[5],m=o[9],M=o[2],g=o[6],_=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(f+1)/2,A=(_+1)/2,E=(h+u)/4,p=(d+M)/4,v=(m+g)/4;return T>b&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=p/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=v/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ir=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,d,u,f,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,d,u,f,m,M,g)}set(t,e,n,s,r,a,l,o,c,h,d,u,f,m,M,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=o,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=M,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=l*h,M=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=f+m*c,e[5]=u-M*c,e[9]=-l*o,e[2]=M-u*c,e[6]=m+f*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,f=o*d,m=c*h,M=c*d;e[0]=u+M*l,e[4]=m*l-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=f*l-m,e[6]=M+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,f=o*d,m=c*h,M=c*d;e[0]=u-M*l,e[4]=-a*d,e[8]=m+f*l,e[1]=f+m*l,e[5]=a*h,e[9]=M-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=l*h,M=l*d;e[0]=o*h,e[4]=m*c-f,e[8]=u*c+M,e[1]=o*d,e[5]=M*c+u,e[9]=f*c-m,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,f=a*c,m=l*o,M=l*c;e[0]=o*h,e[4]=M-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*o,f=a*c,m=l*o,M=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=l*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V0,t,H0)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),gi.crossVectors(n,xn),gi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),gi.crossVectors(n,xn)),gi.normalize(),qr.crossVectors(xn,gi),s[0]=gi.x,s[4]=qr.x,s[8]=xn.x,s[1]=gi.y,s[5]=qr.y,s[9]=xn.y,s[2]=gi.z,s[6]=qr.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],M=n[6],g=n[10],_=n[14],S=n[3],T=n[7],b=n[11],A=n[15],E=s[0],p=s[4],v=s[8],C=s[12],L=s[1],F=s[5],k=s[9],U=s[13],G=s[2],Q=s[6],$=s[10],O=s[14],K=s[3],z=s[7],j=s[11],gt=s[15];return r[0]=a*E+l*L+o*G+c*K,r[4]=a*p+l*F+o*Q+c*z,r[8]=a*v+l*k+o*$+c*j,r[12]=a*C+l*U+o*O+c*gt,r[1]=h*E+d*L+u*G+f*K,r[5]=h*p+d*F+u*Q+f*z,r[9]=h*v+d*k+u*$+f*j,r[13]=h*C+d*U+u*O+f*gt,r[2]=m*E+M*L+g*G+_*K,r[6]=m*p+M*F+g*Q+_*z,r[10]=m*v+M*k+g*$+_*j,r[14]=m*C+M*U+g*O+_*gt,r[3]=S*E+T*L+b*G+A*K,r[7]=S*p+T*F+b*Q+A*z,r[11]=S*v+T*k+b*$+A*j,r[15]=S*C+T*U+b*O+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],M=t[7],g=t[11],_=t[15],S=o*f-c*u,T=l*f-c*d,b=l*u-o*d,A=a*f-c*h,E=a*u-o*h,p=a*d-l*h;return e*(M*S-g*T+_*b)-n*(m*S-g*A+_*E)+s*(m*T-M*A+_*p)-r*(m*b-M*E+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],M=t[13],g=t[14],_=t[15],S=e*l-n*a,T=e*o-s*a,b=e*c-r*a,A=n*o-s*l,E=n*c-r*l,p=s*c-r*o,v=h*M-d*m,C=h*g-u*m,L=h*_-f*m,F=d*g-u*M,k=d*_-f*M,U=u*_-f*g,G=S*U-T*k+b*F+A*L-E*C+p*v;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/G;return t[0]=(l*U-o*k+c*F)*Q,t[1]=(s*k-n*U-r*F)*Q,t[2]=(M*p-g*E+_*A)*Q,t[3]=(u*E-d*p-f*A)*Q,t[4]=(o*L-a*U-c*C)*Q,t[5]=(e*U-s*L+r*C)*Q,t[6]=(g*b-m*p-_*T)*Q,t[7]=(h*p-u*b+f*T)*Q,t[8]=(a*k-l*L+c*v)*Q,t[9]=(n*L-e*k-r*v)*Q,t[10]=(m*E-M*b+_*S)*Q,t[11]=(d*b-h*E-f*S)*Q,t[12]=(l*C-a*F-o*v)*Q,t[13]=(e*F-n*C+s*v)*Q,t[14]=(M*T-m*A-g*S)*Q,t[15]=(h*A-d*T+u*S)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,f=r*h,m=r*d,M=a*h,g=a*d,_=l*d,S=o*c,T=o*h,b=o*d,A=n.x,E=n.y,p=n.z;return s[0]=(1-(M+_))*A,s[1]=(f+b)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(u+_))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(m+T)*p,s[9]=(g-S)*p,s[10]=(1-(u+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),l=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/l,d=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=wn,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,M;if(o)m=r/(a-r),M=a*r/(a-r);else if(l===wn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===xs)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=wn,o=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,M;if(o)m=1/(a-r),M=a/(a-r);else if(l===wn)m=-2/(a-r),M=-(a+r)/(a-r);else if(l===xs)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},is=new N,Pn=new be,V0=new N(0,0,0),H0=new N(1,1,1),gi=new N,qr=new N,xn=new N,hh=new be,uh=new un,ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q0=0,dh=new N,ss=new un,jn=new be,Yr=new N,Ws=new N,W0=new N,X0=new un,fh=new N(1,0,0),ph=new N(0,1,0),mh=new N(0,0,1),gh={type:"added"},q0={type:"removed"},rs={type:"childadded",child:null},vl={type:"childremoved",child:null},yl=!0,Ml=!0,en=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new ai,n=new un,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ee}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ws,Yr,this.up):jn.lookAt(Yr,Ws,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(jn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),rs.child=t,this.dispatchEvent(rs),rs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,X0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=t}};en.DEFAULT_UP=new N(0,1,0);var Oe=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),_=this._getHandJoint(c,M);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=F0(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sl(a,r,t+1/3),this.g=Sl(a,r,t),this.b=Sl(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return de.workingToColorSpace(je.copy(this),t),Math.round(le(je.r*255,0,255))*65536+Math.round(le(je.g*255,0,255))*256+Math.round(le(je.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=yn){de.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Ui),Dn.s===0&&(Dn.h=Ui.h),Ui.s===0&&(Ui.h=Dn.h);let n=pl(Dn.h,Ui.h,e),s=pl(Dn.s,Ui.s,e),r=pl(Dn.l,Ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Yt;Yt.NAMES=Eu;var bs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new N,ti=new N,bl=new N,ei=new N,as=new N,os=new N,_h=new N,El=new N,Tl=new N,wl=new N,Al=new ye,Ll=new ye,Rl=new ye,sr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ti.subVectors(n,e),bl.subVectors(t,e);let a=Nn.dot(Nn),l=Nn.dot(ti),o=Nn.dot(bl),c=ti.dot(ti),h=ti.dot(bl),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*o-l*h)*u,m=(a*h-l*o)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,ei)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ei.x),o.addScaledVector(a,ei.y),o.addScaledVector(l,ei.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Al.setScalar(0),Ll.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ti.subVectors(t,e),Nn.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Nn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;as.subVectors(s,n),os.subVectors(r,n),El.subVectors(t,n);let o=as.dot(El),c=os.dot(El);if(o<=0&&c<=0)return e.copy(n);Tl.subVectors(t,s);let h=as.dot(Tl),d=os.dot(Tl);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(as,a);wl.subVectors(t,r);let f=as.dot(wl),m=os.dot(wl);if(m>=0&&f<=m)return e.copy(r);let M=f*c-o*m;if(M<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(n).addScaledVector(os,l);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return _h.subVectors(r,s),l=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(_h,l);let _=1/(g+M+u);return a=M*_,l=u*_,e.copy(n).addScaledVector(as,a).addScaledVector(os,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xs),Jr.subVectors(this.max,Xs),ls.subVectors(t.a,Xs),cs.subVectors(t.b,Xs),hs.subVectors(t.c,Xs),!Cl(Z0,ls,cs,hs,Jr)))return!1;_i.subVectors(cs,ls),xi.subVectors(hs,cs),Fi.subVectors(ls,hs);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return Cl(e,ls,cs,hs,Jr)?($r.crossVectors(_i,xi),e=[$r.x,$r.y,$r.z],Cl(e,ls,cs,hs,Jr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new N,new N,new N,new N,new N,new N,new N,new N],Un=new N,Zr=new Mi,ls=new N,cs=new N,hs=new N,_i=new N,xi=new N,Fi=new N,Xs=new N,Jr=new N,$r=new N,Oi=new N,Z0=[1,0,0,0,1,0,0,0,1];function Cl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let l=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),o=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Fe=new N,Kr=new ht,J0=0,He=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):O0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):B0(t,this.array)}};var Es=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},$0=new Mi,qs=new N,Il=new N,ws=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Il)),this.expandByPoint(qs.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K0=0,Tn=new be,Pl=new en,us=new N,vn=new Mi,Ys=new Mi,Vn=new N,jr=new N,ta=new N,qe=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(D0(t)?Ts:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,vn.min),ta.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ys.setFromBufferAttribute(l),this.morphTargetsRelative?(jr.addVectors(vn.min,Ys.min),ta.addVectors(vn.max,Ys.max),vn.expandByPoint(jr),vn.expandByPoint(ta)):(vn.expandByPoint(Ys.min),vn.expandByPoint(Ys.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Vn.fromBufferAttribute(l,c),o&&(us.fromBufferAttribute(t,c),Vn.add(us)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new N,o[C]=new N;let h=new N,d=new N,u=new N,f=new ht,m=new ht,M=new ht,g=new N,_=new N;function S(C,L,F){c[C]=c[L]=c[F]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,L),M.fromBufferAttribute(r,F),d.sub(h),u.sub(h),m.sub(f),M.sub(f);let k=1/(m.x*M.y-M.x*m.y);isFinite(k)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(k),_.copy(u).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(k),l[C].add(g),l[L].add(g),l[F].add(g),o[C].add(_),o[L].add(_),o[F].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,L=T.length;C<L;++C){let F=T[C],k=F.start,U=F.count;for(let G=k,Q=Math.min(t.count,k+U);G<Q;G+=3)S(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new N,A=new N,E=new N,p=new N;function v(C){E.fromBufferAttribute(s,C),p.copy(E);let L=l[C];b.copy(L),b.sub(E.multiplyScalar(E.dot(L))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),A.crossVectors(p,L);let k=A.dot(o[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,k)}for(let C=0,L=n.count;C<L;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,l=new N,o=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,m),o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),f=0,m=0;for(let M=0,g=o.length;M<g;M++){l.isInterleavedBufferAttribute?f=o[M]*l.data.stride+l.offset:f=o[M]*h;for(let _=0;_<h;_++)u[m++]=c[f++]}return new He(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new N,j0=new N,td=new ee,Fn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dl.subVectors(n,e).cross(j0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||td.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ed=0,Si=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ds,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ii=new N,Nl=new N,ea=new N,na=new N,rr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),na.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),l=na.dot(this.direction),o=-na.dot(ea),c=na.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*o-l,u=a*l-o,m=r*h,d>=0)if(u>=-m)if(u<=m){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u<=-m?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-o),r),f=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nl).addScaledVector(ea,u),f}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,_=n.x-a.x,S=n.y-a.y,T=n.z-a.z,b=Math.abs(o),A=Math.abs(c),E=Math.abs(h),p,v,C,L,F,k,U,G,Q,$,O,K;if(b>=A&&b>=E?(C=o,k=d,Q=m,K=_,o>=0?(p=c,v=h,L=u,F=f,U=M,G=g,$=S,O=T):(p=h,v=c,L=f,F=u,U=g,G=M,$=T,O=S)):A>=E?(C=c,k=u,Q=M,K=S,c>=0?(p=h,v=o,L=f,F=d,U=g,G=m,$=T,O=_):(p=o,v=h,L=d,F=f,U=m,G=g,$=_,O=T)):(C=h,k=f,Q=g,K=T,h>=0?(p=o,v=c,L=d,F=u,U=m,G=M,$=_,O=S):(p=c,v=o,L=u,F=d,U=M,G=m,$=S,O=_)),C===0)return null;let z=p/C,j=v/C,gt=1/C,wt=L-z*k,Zt=F-j*k,q=U-z*Q,vt=G-j*Q,Tt=$-z*K,Gt=O-j*K,lt=Tt*vt-Gt*q,pt=wt*Gt-Zt*Tt,kt=q*Zt-vt*wt;if(s){if(lt<0||pt<0||kt<0)return null}else if((lt<0||pt<0||kt<0)&&(lt>0||pt>0||kt>0))return null;let It=lt+pt+kt;if(It===0)return null;let ne=gt*(lt*k+pt*Q+kt*K);return(It>0?ne<0:ne>0)?null:this.at(ne/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Na=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=so,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xh=new be,Bi=new rr,ia=new ws,vh=new N,sa=new N,ra=new N,aa=new N,yh=new N,Mh=new N,Sh=new N,oa=new ht,la=new ht,ca=new ht,Ul=new ye,ha=new ye,bh=new N,ua=new N,Ye=class extends en{constructor(t=new qe,e=new Na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ha.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(Ul.fromBufferAttribute(a[c],e),l?ha.addScaledVector(Ul,d):ha.addScaledVector(Ul.sub(n),d))}n.add(ha)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(ia.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ia,vh)===null||Bi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(xh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],_=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,A=T;b<A;b+=3){let E=l.getX(b),p=l.getX(b+1),v=l.getX(b+2);s=da(this,_,t,n,c,h,d,E,p,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=m,_=M;g<_;g+=3){let S=l.getX(g),T=l.getX(g+1),b=l.getX(g+2);s=da(this,a,t,n,c,h,d,S,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],_=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,A=T;b<A;b+=3){let E=b,p=b+1,v=b+2;s=da(this,_,t,n,c,h,d,E,p,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=m,_=M;g<_;g+=3){let S=g,T=g+1,b=g+2;s=da(this,a,t,n,c,h,d,S,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function nd(i,t,e,n,s,r,a,l){let o;if(t.side===ln?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Ai,l),o===null)return null;ua.copy(l),ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,sa),i.getVertexAttribute("position",o,ra),i.getVertexAttribute("position",c,aa);let h=nd(i,t,e,n,sa,ra,aa,bh);if(h){let d=new N;sr.getBarycoord(bh,sa,ra,aa,d),s&&(i.getVertexAttribute("uv",l,oa),i.getVertexAttribute("uv",o,la),i.getVertexAttribute("uv",c,ca),h.uv=new ht().addScaledVector(oa,d.x).addScaledVector(la,d.y).addScaledVector(ca,d.z)),r&&(i.getVertexAttribute("uv1",l,oa),i.getVertexAttribute("uv1",o,la),i.getVertexAttribute("uv1",c,ca),h.uv1=new ht().addScaledVector(oa,d.x).addScaledVector(la,d.y).addScaledVector(ca,d.z)),a&&(i.getVertexAttribute("normal",l,yh),i.getVertexAttribute("normal",o,Mh),i.getVertexAttribute("normal",c,Sh),h.normal=new N().addScaledVector(yh,d.x).addScaledVector(Mh,d.y).addScaledVector(Sh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new N,materialIndex:0};sr.getNormal(sa,ra,aa,u.normal),h.face=u,h.barycoord=d}return h}var Ua=class extends on{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Pe,h=Pe,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=new ws,id=new ht(.5,.5),fa=new N,bi=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],M=r[9],g=r[10],_=r[11],S=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,_-m,A-S).normalize(),s[1].setComponents(c+a,f+h,_+m,A+S).normalize(),s[2].setComponents(c+l,f+d,_+M,A+T).normalize(),s[3].setComponents(c-l,f-d,_-M,A-T).normalize(),n)s[4].setComponents(o,u,g,b).normalize(),s[5].setComponents(c-o,f-u,_-g,A-b).normalize();else if(s[4].setComponents(c-o,f-u,_-g,A-b).normalize(),e===wn)s[5].setComponents(c+o,f+u,_+g,A+b).normalize();else if(e===xs)s[5].setComponents(o,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=id.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eh=new be,Fa=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Eh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ar=class extends on{constructor(t=[],e=hi,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},or=class extends on{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends on{constructor(t,e,n=On,s,r,a,l=Pe,o=Pe,c,h=Xn,d=1){if(h!==Xn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends oi{constructor(t,e=On,n=hi,s,r,a=Pe,l=Pe,o,c=Xn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},As=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function m(M,g,_,S,T,b,A,E,p,v,C){let L=b/p,F=A/v,k=b/2,U=A/2,G=E/2,Q=p+1,$=v+1,O=0,K=0,z=new N;for(let j=0;j<$;j++){let gt=j*F-U;for(let wt=0;wt<Q;wt++){let Zt=wt*L-k;z[M]=Zt*S,z[g]=gt*T,z[_]=G,c.push(z.x,z.y,z.z),z[M]=0,z[g]=0,z[_]=E>0?1:-1,h.push(z.x,z.y,z.z),d.push(wt/p),d.push(1-j/v),O+=1}}for(let j=0;j<v;j++)for(let gt=0;gt<p;gt++){let wt=u+gt+Q*j,Zt=u+gt+Q*(j+1),q=u+(gt+1)+Q*(j+1),vt=u+(gt+1)+Q*j;o.push(wt,Zt,vt),o.push(Zt,q,vt),K+=6}l.addGroup(f,K,C),f+=K,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Oa=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(S){let T=new N,b=new N,A=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],T),f(e[E+1],b),f(e[E+2],A),o(T,b,A,S)}function o(S,T,b,A){let E=A+1,p=[];for(let v=0;v<=E;v++){p[v]=[];let C=S.clone().lerp(b,v/E),L=T.clone().lerp(b,v/E),F=E-v;for(let k=0;k<=F;k++)k===0&&v===E?p[v][k]=C:p[v][k]=C.clone().lerp(L,k/F)}for(let v=0;v<E;v++)for(let C=0;C<2*(E-v)-1;C++){let L=Math.floor(C/2);C%2===0?(u(p[v][L+1]),u(p[v+1][L]),u(p[v][L])):(u(p[v][L+1]),u(p[v+1][L+1]),u(p[v+1][L]))}}function c(S){let T=new N;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(S),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let S=new N;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let b=g(S)/2/Math.PI+.5,A=_(S)/Math.PI+.5;a.push(b,1-A)}m(),d()}function d(){for(let S=0;S<a.length;S+=6){let T=a[S+0],b=a[S+2],A=a[S+4],E=Math.max(T,b,A),p=Math.min(T,b,A);E>.9&&p<.1&&(T<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,T){let b=S*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function m(){let S=new N,T=new N,b=new N,A=new N,E=new ht,p=new ht,v=new ht;for(let C=0,L=0;C<r.length;C+=9,L+=6){S.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),E.set(a[L+0],a[L+1]),p.set(a[L+2],a[L+3]),v.set(a[L+4],a[L+5]),A.copy(S).add(T).add(b).divideScalar(3);let F=g(A);M(E,L+0,S,F),M(p,L+2,T,F),M(v,L+4,b,F)}}function M(S,T,b,A){A<0&&S.x===1&&(a[T]=S.x-1),b.x===0&&b.z===0&&(a[T]=A/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new ht:new N);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],l=new N,o=new be;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=o-this.aX,f=c-this.aY;o=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends Ls{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ac(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,d){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+d)+(o-l)/d;u*=h,f*=h,s(a,l,u,f)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Th=new N,wh=new N,Fl=new Ac,Ol=new Ac,Bl=new Ac,Rs=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(wh.subVectors(s[0],s[1]).add(s[0]),c=wh);let d=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Th.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Th),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),Fl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,M,g),Ol.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,M,g),Bl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,M,g)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ol.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Bl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Fl.calc(o),Ol.calc(o),Bl.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function sd(i,t){let e=1-i;return e*e*t}function rd(i,t){return 2*(1-i)*i*t}function ad(i,t){return i*i*t}function Js(i,t,e,n){return sd(i,t)+rd(i,e)+ad(i,n)}function od(i,t){let e=1-i;return e*e*e*t}function ld(i,t){let e=1-i;return 3*e*e*i*t}function cd(i,t){return 3*(1-i)*i*i*t}function hd(i,t){return i*i*i*t}function $s(i,t,e,n,s){return od(i,t)+ld(i,e)+cd(i,n)+hd(i,s)}var hr=class extends Mn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set($s(t,s.x,r.x,a.x,l.x),$s(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Mn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set($s(t,s.x,r.x,a.x,l.x),$s(t,s.y,r.y,a.y,l.y),$s(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ur=class extends Mn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Mn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Mn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Mn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y),Js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ah(l,o.x,c.x,h.x,d.x),Ah(l,o.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:Rs,CubicBezierCurve:hr,CubicBezierCurve3:za,EllipseCurve:Ls,LineCurve:ur,LineCurve3:ka,QuadraticBezierCurve:dr,QuadraticBezierCurve3:Ga,SplineCurve:fr}),Va=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},li=class extends Va{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ur(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new dr(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new hr(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new Ls(t,e,n,s,r,a,l,o);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ki=class extends li{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new li().fromJSON(s))}return this}};function ud(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=gd(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,d=o;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<l&&(l=f),m<o&&(o=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-l,d-o),c=c!==0?32767/c:0}return pr(r,a,e,l,o,c,0),a}function Tu(i,t,e,n,s){let r;if(s===Ad(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Lh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Lh(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(gr(r),r=r.next),r}function Gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Md(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?fd(i,n,s,r):dd(i)){t.push(o.i,i.i,c.i),gr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=pd(Gi(i),t),pr(i,t,e,n,s,r,2)):a===2&&md(i,t,e,n,s,r):pr(Gi(i),t,e,n,s,r,1);break}}}function dd(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(l,o,c),u=Math.max(s,r,a),f=Math.max(l,o,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Zs(s,l,r,o,a,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(l,o,c),m=Math.min(h,d,u),M=Math.max(l,o,c),g=Math.max(h,d,u),_=Wl(f,m,t,e,n),S=Wl(M,g,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=_&&b&&b.z<=S;){if(T.x>=f&&T.x<=M&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&Zs(l,h,o,d,c,u,T.x,T.y)&&Ie(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Zs(l,h,o,d,c,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=_;){if(T.x>=f&&T.x<=M&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&Zs(l,h,o,d,c,u,T.x,T.y)&&Ie(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Zs(l,h,o,d,c,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cs(n,s)&&Au(n,e,e.next,s)&&mr(n,s)&&mr(s,n)&&(t.push(n.i,e.i,s.i),gr(e),gr(e.next),e=i=s),e=e.next}while(e!==i);return Gi(e)}function md(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Ed(a,l)){let o=Lu(a,l);a=Gi(a,a.next),o=Gi(o,o.next),pr(a,t,e,n,s,r,0),pr(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function gd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=Tu(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(bd(c))}s.sort(_d);for(let r=0;r<s.length;r++)e=xd(s[r],e);return e}function _d(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function xd(i,t){let e=vd(i,t);if(!e)return t;let n=Lu(e,i);return Gi(n,n.next),Gi(e,e.next)}function vd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&wu(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);mr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&yd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==l);return a}function yd(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function Md(i,t,e,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sd(s)}function Sd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function bd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wu(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Zs(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&wu(i,t,e,n,s,r,a,l)}function Ed(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Td(i,t)&&(mr(i,t)&&mr(t,i)&&wd(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Cs(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function Au(i,t,e,n){let s=ma(Ie(i,t,e)),r=ma(Ie(i,t,n)),a=ma(Ie(e,n,i)),l=ma(Ie(e,n,t));return!!(s!==r&&a!==l||s===0&&pa(i,e,t)||r===0&&pa(i,n,t)||a===0&&pa(e,i,n)||l===0&&pa(e,t,n))}function pa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ma(i){return i>0?1:i<0?-1:0}function Td(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function wd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lu(i,t){let e=Xl(i.i,i.x,i.y),n=Xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lh(i,t,e,n){let s=Xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ad(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ql=class{static triangulate(t,e,n=2){return ud(t,e,n)}},yi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Rh(t),Ch(n,t);let a=t.length;e.forEach(Rh);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Ch(n,e[o]);let l=ql.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Rh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _r=class i extends qe{constructor(t=new ki([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Ld,T,b=!1,A,E,p,v;if(_){T=_.getSpacedPoints(h),b=!0,u=!1;let tt=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,tt),E=new N,p=new N,v=new N}u||(g=0,f=0,m=0,M=0);let C=l.extractPoints(c),L=C.shape,F=C.holes;!yi.isClockWise(L)&&(L=L.reverse());for(let tt=0,_t=F.length;tt<_t;tt++){let ot=F[tt];yi.isClockWise(ot)&&(F[tt]=ot.reverse())}function U(tt){let ot=10000000000000001e-36,Lt=tt[0];for(let xt=1;xt<=tt.length;xt++){let Ht=xt%tt.length,Nt=tt[Ht],ie=Nt.x-Lt.x,re=Nt.y-Lt.y,he=ie*ie+re*re,I=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Lt.x),Math.abs(Lt.y)),ge=ot*I*I;if(he<=ge){tt.splice(Ht,1),xt--;continue}Lt=Nt}}U(L),F.forEach(U);let G=F.length,Q=L;for(let tt=0;tt<G;tt++){let _t=F[tt];L=L.concat(_t)}function $(tt,_t,ot){return _t||Xt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(_t,ot)}let O=L.length;function K(tt,_t,ot){let Lt,xt,Ht,Nt=tt.x-_t.x,ie=tt.y-_t.y,re=ot.x-tt.x,he=ot.y-tt.y,I=Nt*Nt+ie*ie,ge=Nt*he-ie*re;if(Math.abs(ge)>Number.EPSILON){let te=Math.sqrt(I),_e=Math.sqrt(re*re+he*he),mt=_t.x-ie/te,Te=_t.y+Nt/te,Ut=ot.x-he/_e,Qt=ot.y+re/_e,w=((Ut-mt)*he-(Qt-Te)*re)/(Nt*he-ie*re);Lt=mt+Nt*w-tt.x,xt=Te+ie*w-tt.y;let x=Lt*Lt+xt*xt;if(x<=2)return new ht(Lt,xt);Ht=Math.sqrt(x/2)}else{let te=!1;Nt>Number.EPSILON?re>Number.EPSILON&&(te=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&(te=!0):Math.sign(ie)===Math.sign(he)&&(te=!0),te?(Lt=-ie,xt=Nt,Ht=Math.sqrt(I)):(Lt=Nt,xt=ie,Ht=Math.sqrt(I/2))}return new ht(Lt/Ht,xt/Ht)}let z=[];for(let tt=0,_t=Q.length,ot=_t-1,Lt=tt+1;tt<_t;tt++,ot++,Lt++)ot===_t&&(ot=0),Lt===_t&&(Lt=0),z[tt]=K(Q[tt],Q[ot],Q[Lt]);let j=[],gt,wt=z.concat();for(let tt=0,_t=G;tt<_t;tt++){let ot=F[tt];gt=[];for(let Lt=0,xt=ot.length,Ht=xt-1,Nt=Lt+1;Lt<xt;Lt++,Ht++,Nt++)Ht===xt&&(Ht=0),Nt===xt&&(Nt=0),gt[Lt]=K(ot[Lt],ot[Ht],ot[Nt]);j.push(gt),wt=wt.concat(gt)}let Zt;if(g===0)Zt=yi.triangulateShape(Q,F);else{let tt=[],_t=[];for(let ot=0;ot<g;ot++){let Lt=ot/g,xt=f*Math.cos(Lt*Math.PI/2),Ht=m*Math.sin(Lt*Math.PI/2)+M;for(let Nt=0,ie=Q.length;Nt<ie;Nt++){let re=$(Q[Nt],z[Nt],Ht);pt(re.x,re.y,-xt),Lt===0&&tt.push(re)}for(let Nt=0,ie=G;Nt<ie;Nt++){let re=F[Nt];gt=j[Nt];let he=[];for(let I=0,ge=re.length;I<ge;I++){let te=$(re[I],gt[I],Ht);pt(te.x,te.y,-xt),Lt===0&&he.push(te)}Lt===0&&_t.push(he)}}Zt=yi.triangulateShape(tt,_t)}let q=Zt.length,vt=m+M;for(let tt=0;tt<O;tt++){let _t=u?$(L[tt],wt[tt],vt):L[tt];b?(p.copy(A.normals[0]).multiplyScalar(_t.x),E.copy(A.binormals[0]).multiplyScalar(_t.y),v.copy(T[0]).add(p).add(E),pt(v.x,v.y,v.z)):pt(_t.x,_t.y,0)}for(let tt=1;tt<=h;tt++)for(let _t=0;_t<O;_t++){let ot=u?$(L[_t],wt[_t],vt):L[_t];b?(p.copy(A.normals[tt]).multiplyScalar(ot.x),E.copy(A.binormals[tt]).multiplyScalar(ot.y),v.copy(T[tt]).add(p).add(E),pt(v.x,v.y,v.z)):pt(ot.x,ot.y,d/h*tt)}for(let tt=g-1;tt>=0;tt--){let _t=tt/g,ot=f*Math.cos(_t*Math.PI/2),Lt=m*Math.sin(_t*Math.PI/2)+M;for(let xt=0,Ht=Q.length;xt<Ht;xt++){let Nt=$(Q[xt],z[xt],Lt);pt(Nt.x,Nt.y,d+ot)}for(let xt=0,Ht=F.length;xt<Ht;xt++){let Nt=F[xt];gt=j[xt];for(let ie=0,re=Nt.length;ie<re;ie++){let he=$(Nt[ie],gt[ie],Lt);b?pt(he.x,he.y+T[h-1].y,T[h-1].x+ot):pt(he.x,he.y,d+ot)}}}Tt(),Gt();function Tt(){let tt=s.length/3;if(u){let _t=0,ot=O*_t;for(let Lt=0;Lt<q;Lt++){let xt=Zt[Lt];kt(xt[2]+ot,xt[1]+ot,xt[0]+ot)}_t=h+g*2,ot=O*_t;for(let Lt=0;Lt<q;Lt++){let xt=Zt[Lt];kt(xt[0]+ot,xt[1]+ot,xt[2]+ot)}}else{for(let _t=0;_t<q;_t++){let ot=Zt[_t];kt(ot[2],ot[1],ot[0])}for(let _t=0;_t<q;_t++){let ot=Zt[_t];kt(ot[0]+O*h,ot[1]+O*h,ot[2]+O*h)}}n.addGroup(tt,s.length/3-tt,0)}function Gt(){let tt=s.length/3,_t=0;lt(Q,_t),_t+=Q.length;for(let ot=0,Lt=F.length;ot<Lt;ot++){let xt=F[ot];lt(xt,_t),_t+=xt.length}n.addGroup(tt,s.length/3-tt,1)}function lt(tt,_t){let ot=tt.length;for(;--ot>=0;){let Lt=ot,xt=ot-1;xt<0&&(xt=tt.length-1);for(let Ht=0,Nt=h+g*2;Ht<Nt;Ht++){let ie=O*Ht,re=O*(Ht+1),he=_t+Lt+ie,I=_t+xt+ie,ge=_t+xt+re,te=_t+Lt+re;It(he,I,ge,te)}}}function pt(tt,_t,ot){o.push(tt),o.push(_t),o.push(ot)}function kt(tt,_t,ot){ne(tt),ne(_t),ne(ot);let Lt=s.length/3,xt=S.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);oe(xt[0]),oe(xt[1]),oe(xt[2])}function It(tt,_t,ot,Lt){ne(tt),ne(_t),ne(Lt),ne(_t),ne(ot),ne(Lt);let xt=s.length/3,Ht=S.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);oe(Ht[0]),oe(Ht[1]),oe(Ht[3]),oe(Ht[1]),oe(Ht[2]),oe(Ht[3])}function ne(tt){s.push(o[tt*3+0]),s.push(o[tt*3+1]),s.push(o[tt*3+2])}function oe(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ql[s.type]().fromJSON(s)),new i(n,t.options)}},Ld={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(l,o),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ht(a,1-o),new ht(c,1-d),new ht(u,1-m),new ht(M,1-_)]:[new ht(l,1-o),new ht(h,1-d),new ht(f,1-m),new ht(g,1-_)]}};function Rd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xr=class i extends Oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vi=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,f=[],m=[],M=[],g=[];for(let _=0;_<h;_++){let S=_*u-a;for(let T=0;T<c;T++){let b=T*d-r;m.push(b,-S,0),M.push(0,0,1),g.push(T/l),g.push(1-_/o)}}for(let _=0;_<o;_++)for(let S=0;S<l;S++){let T=S+c*_,b=S+c*(_+1),A=S+1+c*(_+1),E=S+1+c*_;f.push(T,b,E),f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(M,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],d=[],u=new N,f=new N,m=new N;for(let M=0;M<=n;M++){let g=a+M/n*l;for(let _=0;_<=s;_++){let S=_/s*r;f.x=(t+e*Math.cos(g))*Math.cos(S),f.y=(t+e*Math.cos(g))*Math.sin(S),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(_/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let _=(s+1)*M+g-1,S=(s+1)*(M-1)+g-1,T=(s+1)*(M-1)+g,b=(s+1)*M+g;o.push(_,S,b),o.push(S,T,b)}this.setIndex(o),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ih(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Ru={clone:Ji,merge:nn},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hi=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=so,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qa=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,l=2*e-n;break;case Hl:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,o=2*n-e;break;case Hl:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),M=m*m,g=M*m,_=-u*g+2*u*M-u*m,S=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*m+1,T=(-1-f)*g+(1.5+f)*M+.5*m,b=f*g-f*M;for(let A=0;A!==l;++A)r[A]=_*a[h+A]+S*a[c+A]+T*a[o+A]+b*a[d+A];return r}},qa=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},Ya=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends Ei{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),M=1-m;for(let g=0;g!==l;++g)r[g]=a[c+g]*M+a[o+g]*m;return r}let u=l*2,f=t-1;for(let m=0;m!==l;++m){let M=a[c+m],g=a[o+m],_=f*u+m*2,S=d[_],T=d[_+1],b=t*u+m*2,A=h[b],E=h[b+1],p=Nd(n,e,S,A,s);r[m]=Cu(p,M,T,E,g)}return r}};function Cu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Cu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Dd(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ga(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break;case kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ga(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ga(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Xt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Xt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&U0(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ya,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let M=e[d+m];if(M!==e[u+m]||M!==e[f+m]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ca;var Ti=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ks;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var $a=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="number";var Ka=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)un.slerpFlat(r,0,a,c-l,a,c,o);return r}},yr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ks;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var to=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Iu=new to,eo=class{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Mr=class extends Qi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zl=new be,Nh=new N,Uh=new N,Sr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_a=new N,xa=new un,Hn=new N,Wi=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,xa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_a,xa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vi=new N,Fh=new ht,Oh=new ht,tn=class extends Wi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yl=class extends Sr{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=nr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},br=class extends Qi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Er=class extends Wi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends Sr{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Qi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},wr=class extends Qi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var fs=-90,ps=1,Is=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new tn(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new tn(fs,ps,t,e);a.layers=this.layers,this.add(a);let l=new tn(fs,ps,t,e);l.layers=this.layers,this.add(l);let o=new tn(fs,ps,t,e);o.layers=this.layers,this.add(o);let c=new tn(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},no=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rc="\\[\\]\\.:\\/",Ud=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",Fd="[^"+Rc.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Bd=/(WCOD+)?/.source.replace("WCOD",Fd),zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Gd=new RegExp("^"+Od+Bd+zd+kd+"$"),Vd=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Jl=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(t){let e=Gd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(e.objectIndex)||va.includes(s)||va.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Jl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var Bh=new be,Ar=class{constructor(t,e,n=0,s=1/0){this.ray=new rr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(t,e=!0,n=[]){return $l(t,this,n,e),n.sort(zh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$l(t[s],this,n,e);return n.sort(zh),n}};function zh(i,t){return i.distance-t.distance}function $l(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)$l(r[a],t,e,!0)}}var Kl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},kh=new ht,io=class{constructor(t=new ht(1/0,1/0),e=new ht(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Lr=class{constructor(){this.type="ShapePath",this.color=new Yt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new li,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(o,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let m=c[u],M=c[f];m.y>o.y!=M.y>o.y&&o.x<(M.x-m.x)*(o.y-m.y)/(M.y-m.y)+m.x&&(h=!h)}return h}function e(o,c){let h=c.getCenter(new ht);if(t(h,o))return h;let d=h.y,u=[],f=o.length;for(let m=0;m<f;m++){let M=o[m],g=o[(m+1)%f];if(M.y>d!=g.y>d){let _=M.x+(d-M.y)*(g.x-M.x)/(g.y-M.y);u.push(_)}}return u.length>1&&(u.sort((m,M)=>m-M),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(qt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(o=>o!==0):(o=>(o&1)!==0),r=[];for(let o of this.subPaths){let c=o.getPoints();if(c.length<3)continue;let h=yi.area(c);if(h===0)continue;let d=new io;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:o,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((o,c)=>c.absArea-o.absArea);for(let o=0;o<r.length;o++){let c=r[o],h=0;for(let d=o-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let o of r)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let a=[],l=new Map;for(let o of r){if(o.exclude||o.role!=="outer")continue;let c=new ki;c.curves=o.subPath.curves,a.push(c),l.set(o,c)}for(let o of r){if(o.exclude||o.role!=="hole")continue;let c=l.get(o.container);if(!c)continue;let h=new li;h.curves=o.subPath.curves,c.holes.push(h)}return a}};var si=Hd();function Hd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Qd(i){Math.abs(i)>65504&&qt("DataUtils.toHalfFloat(): Value out of range."),i=le(i,-65504,65504),si.floatView[0]=i;let t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function Wd(i){let t=i>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(i&1023)]+si.exponentTable[t],si.floatView[0]}var Rr=class{static toHalfFloat(t){return Qd(t)}static fromHalfFloat(t){return Wd(t)}};function Ic(i,t,e,n){let s=Xd(n);switch(e){case xc:return i*t;case yc:return i*t/s.components*s.byteLength;case co:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case ho:return i*t*2/s.components*s.byteLength;case vc:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case uo:return i*t*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(t,8)/2;case _o:case xo:case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case Fr:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Bo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ko:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xd(i){switch(i){case dn:case pc:return{byteLength:1,components:1};case Ns:case mc:case bn:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case On:case ao:case fn:return{byteLength:4,components:1};case gc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ju(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ef(i){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let M=u[f],g=u[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,M=u.length;m<M;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Af=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yf=`#ifdef USE_ANISOTROPY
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
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,tp=`uniform sampler2D dfgLUT;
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform float backgroundBlurriness;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:of,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:bf,color_pars_vertex:Ef,color_vertex:Tf,common:wf,defaultnormal_vertex:Af,displacementmap_pars_vertex:Lf,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:If,colorspace_fragment:Pf,colorspace_pars_fragment:Df,envmap_fragment:Nf,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Ff,envmap_pars_vertex:Of,envmap_physical_pars_fragment:Yf,envmap_vertex:Bf,fog_vertex:zf,fog_pars_vertex:kf,fog_fragment:Gf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Qf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:Zf,lights_toon_pars_fragment:Jf,lights_phong_fragment:$f,lights_phong_pars_fragment:Kf,lights_physical_fragment:jf,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,lightprobes_pars_fragment:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:vp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:bp,normal_vertex:Ep,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Ip,premultiplied_alpha_fragment:Pp,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:kp,shadowmask_pars_fragment:Gp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Qp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:qp,tonemapping_fragment:Yp,tonemapping_pars_fragment:Zp,transmission_fragment:Jp,transmission_pars_fragment:$p,uv_pars_fragment:Kp,uv_pars_vertex:jp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:cm,distance_vert:hm,distance_frag:um,equirect_vert:dm,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:_m,meshlambert_vert:xm,meshlambert_frag:vm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:bm,meshphong_vert:Em,meshphong_frag:Tm,meshphysical_vert:wm,meshphysical_frag:Am,meshtoon_vert:Lm,meshtoon_frag:Rm,points_vert:Cm,points_frag:Im,shadow_vert:Pm,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},kr=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ci});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),l=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Qe),new Is(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Is(1,10,null),this._boxMesh=new Ye(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hi||t.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yo(i,t,e){return new kr(i,{minFilter:Yi,generateMipmaps:t,type:bn,colorSpace:js,depthBuffer:e})}function Os(i,t,e){return new An({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:ln,blending:ci,depthTest:!1,depthWrite:!1})}function Pu(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Du(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fm=256,Nu=256,Om=512,Nc=class{constructor(t){this._cubeMapGenerator=new qo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qo(6/r),16),Fm),l=Math.min(2*a,Nu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yo(a,!1,!1),n.texture.minFilter=Qe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hi||t.mapping===Li?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qo(s),Nu),Om);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bm(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Jn={basic:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:nn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:nn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:nn([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:nn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:nn([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:nn([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:nn([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:nn([At.lights,At.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Jn.physical={uniforms:nn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Wo={r:0,b:0,g:0},zm=new be,t0=new ee;t0.set(-1,0,0,0,1,0,0,0,1);function km(i,t,e,n,s,r){let a=new Yt(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,f=new WeakMap,m=null;function M(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let p=E.mapping;(p===hi||p===Li||p===Cr||p===Ir)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(A):E=t.get(E)}return E}function g(A){let E=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let v=A.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==v){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Nc(i)),p.renderTarget=m.fromTexture(E,v,p.renderTarget),p.texture!==E&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),E.addEventListener("dispose",p.onTextureDispose),p.texture=E),p.version=E.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function _(A){let E=!1,p=M(A);p===null?T(a,l):p&&p.isColor&&(T(p,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,E){let p=M(E);p&&p.isCubeTexture?(c===void 0&&(c=new Ye(new As(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ji(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=de.getTransfer(p.colorSpace)!==xe,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new Ye(new Vi(2,2),new An({name:"BackgroundMaterial",uniforms:Ji(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=de.getTransfer(p.colorSpace)!==xe,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function T(A,E){A.getRGB(Wo,Lc(i)),e.buffers.color.setClear(Wo.r,Wo.g,Wo.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),l=E,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,T(a,l)},render:_,addToRenderList:S,dispose:b}}function Gm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(F,k,U,G,Q){let $=!1,O=d(F,G,U,k);r!==O&&(r=O,c(r.object)),$=f(F,G,U,Q),$&&m(F,G,U,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(F,k,U,G),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function o(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,k,U,G){let Q=G.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let O=F.isInstancedMesh===!0?F.id:0,K=$[O];K===void 0&&(K={},$[O]=K);let z=K[U.id];z===void 0&&(z={},K[U.id]=z);let j=z[Q];return j===void 0&&(j=u(o()),z[Q]=j),j}function u(F){let k=[],U=[],G=[];for(let Q=0;Q<e;Q++)k[Q]=0,U[Q]=0,G[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:G,object:F,attributes:{},index:null}}function f(F,k,U,G){let Q=r.attributes,$=k.attributes,O=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let gt=Q[z],wt=$[z];if(wt===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(wt=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(wt=F.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;O++}return r.attributesNum!==O||r.index!==G}function m(F,k,U,G){let Q={},$=k.attributes,O=0,K=U.getAttributes();for(let z in K)if(K[z].location>=0){let gt=$[z];gt===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(gt=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(gt=F.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),Q[z]=wt,O++}r.attributes=Q,r.attributesNum=O,r.index=G}function M(){let F=r.newAttributes;for(let k=0,U=F.length;k<U;k++)F[k]=0}function g(F){_(F,0)}function _(F,k){let U=r.newAttributes,G=r.enabledAttributes,Q=r.attributeDivisors;U[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),Q[F]!==k&&(i.vertexAttribDivisor(F,k),Q[F]=k)}function S(){let F=r.newAttributes,k=r.enabledAttributes;for(let U=0,G=k.length;U<G;U++)k[U]!==F[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function T(F,k,U,G,Q,$,O){O===!0?i.vertexAttribIPointer(F,k,U,Q,$):i.vertexAttribPointer(F,k,U,G,Q,$)}function b(F,k,U,G){M();let Q=G.attributes,$=U.getAttributes(),O=k.defaultAttributeValues;for(let K in $){let z=$[K];if(z.location>=0){let j=Q[K];if(j===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let gt=j.normalized,wt=j.itemSize,Zt=t.get(j);if(Zt===void 0)continue;let q=Zt.buffer,vt=Zt.type,Tt=Zt.bytesPerElement,Gt=vt===i.INT||vt===i.UNSIGNED_INT||j.gpuType===ao;if(j.isInterleavedBufferAttribute){let lt=j.data,pt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,kt=j.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let It=0;It<z.locationSize;It++)_(z.location+It,lt.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<z.locationSize;It++)g(z.location+It);i.bindBuffer(i.ARRAY_BUFFER,q);for(let It=0;It<z.locationSize;It++)T(z.location+It,wt/z.locationSize,vt,gt,pt*Tt,(kt+wt/z.locationSize*It)*Tt,Gt)}else{if(j.isInstancedBufferAttribute){for(let lt=0;lt<z.locationSize;lt++)_(z.location+lt,j.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<z.locationSize;lt++)g(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let lt=0;lt<z.locationSize;lt++)T(z.location+lt,wt/z.locationSize,vt,gt,wt*Tt,wt/z.locationSize*lt*Tt,Gt)}}else if(O!==void 0){let gt=O[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(z.location,gt);break;case 3:i.vertexAttrib3fv(z.location,gt);break;case 4:i.vertexAttrib4fv(z.location,gt);break;default:i.vertexAttrib1fv(z.location,gt)}}}}S()}function A(){C();for(let F in n){let k=n[F];for(let U in k){let G=k[U];for(let Q in G){let $=G[Q];for(let O in $)h($[O].object),delete $[O];delete G[Q]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let U in k){let G=k[U];for(let Q in G){let $=G[Q];for(let O in $)h($[O].object),delete $[O];delete G[Q]}}delete n[F.id]}function p(F){for(let k in n){let U=n[k];for(let G in U){let Q=U[G];if(Q[F.id]===void 0)continue;let $=Q[F.id];for(let O in $)h($[O].object),delete $[O];delete Q[F.id]}}}function v(F){for(let k in n){let U=n[k],G=F.isInstancedMesh===!0?F.id:0,Q=U[G];if(Q!==void 0){for(let $ in Q){let O=Q[$];for(let K in O)h(O[K].object),delete O[K];delete Q[$]}delete U[G],Object.keys(U).length===0&&delete n[k]}}}function C(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function Vm(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Hm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Bn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let v=p===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==dn&&p!==fn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:E}}function Qm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,l=new ee,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,T=S*4,b=_.clippingState||null;o.value=b,b=h(m,u,T,f);for(let A=0;A!==T;++A)b[A]=e[A];_.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=o.value,m!==!0||g===null){let _=f+M*4,S=u.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<_)&&(g=new Float32Array(_));for(let T=0,b=f;T!==M;++T,b+=4)a.copy(d[T]).applyMatrix4(S,l),a.normal.toArray(g,b),g[b+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Uu=256,Wm=3,Xm=20,e0=256,n0=16,qm=3,Ym=new N,Zm=new Yt,Zo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Ym}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,M=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(t.background=o.getClearColor(Zm));let g=new Is(n,s,h);return g.position.copy(l),g.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=f,o.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uu,Qo(t))}_fromTexture(t,e){t.mapping===hi||t.mapping===Li?this._setSize(t.image.length===0?Uu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yo(t,!1,!1),n=Math.log2(t)-Wm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jm(),this._integrationMaterial=$m());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/n0);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-qm)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(e0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Km());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Jm(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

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
	`)}function $m(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n0}},`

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
	`)}function Km(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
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
	`)}function jm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Cr||f===Ir)if(t.has(u)){let m=t.get(u).texture;return l(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new kr(m.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),l(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Cr||f===Ir,M=f===hi||f===Li;if(m||M){let g=e.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Zo(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return m&&S&&S.height>0||M&&S&&o(S)?(n===null&&(n=new Zo(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,f){return f===Cr?u.mapping=hi:f===Ir&&(u.mapping=Li),u}function o(u){let f=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function tg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function d(m){let M=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let S=M!==null?M.count:g.count-1,T=g.count>=65535?Ts:Es,b=new T(Math.ceil(S/3)*6,1),A=b.array;if(M!==null){let p=M.array;_=M.version;for(let v=0,C=0;v<S;v+=3){let L=p[v+0],F=p[v+1],k=p[v+2];A[C++]=L,A[C++]=F,A[C++]=F,A[C++]=k,A[C++]=k,A[C++]=L}}else{_=g.version;for(let p=0,v=0;p<S;p+=3){let C=p+0,L=p+1,F=p+2;A[v++]=C,A[v++]=L,A[v++]=L,A[v++]=F,A[v++]=F,A[v++]=C}}b.version=_;let E=r.get(m);E&&t.remove(E),r.set(m,b)}function u(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&o(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ng(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,t,e){let n=new WeakMap,s=new ye;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==d){let C=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),M===!0&&(T=3);let b=l.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*A*4*d),p=new ir(E,b,A,d);p.type=fn,p.needsUpdate=!0;let v=T*4;for(let L=0;L<d;L++){let F=g[L],k=_[L],U=S[L],G=b*A*4*L;for(let Q=0;Q<F.count;Q++){let $=Q*v;f===!0&&(s.fromBufferAttribute(F,Q),E[G+$+0]=s.x,E[G+$+1]=s.y,E[G+$+2]=s.z,E[G+$+3]=0),m===!0&&(s.fromBufferAttribute(k,Q),E[G+$+4]=s.x,E[G+$+5]=s.y,E[G+$+6]=s.z,E[G+$+7]=0),M===!0&&(s.fromBufferAttribute(U,Q),E[G+$+8]=s.x,E[G+$+9]=s.y,E[G+$+10]=s.z,E[G+$+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new ht(b,A)},n.set(l,u),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var ag={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function og(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new qe;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,d),f=new Er(-1,1,1,-1,0,1),m=null,M=null,g=!1,_,S=null,T=[],b=!1,A=performance.now();this.setSize=function(E,p){a.setSize(E,p),l!==null&&l.setSize(E,p),o!==null&&o.setSize(E,p);for(let v=0;v<T.length;v++){let C=T[v];C.setSize&&C.setSize(E,p)}},this.setEffects=function(E){T=E,b=T.length>0&&T[0].isRenderPass===!0;let p=a.width,v=a.height;T.length>0&&l===null&&(l=new Xe(p,v,{type:bn,depthBuffer:!1,stencilBuffer:!1}),o=new Xe(p,v,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(L=>L.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new oi(p,v),r===!0&&(c.format=Yn,c.type=Zi)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let L=0;L<T.length;L++){let F=T[L];F.setSize&&F.setSize(p,v),C&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,p){if(g||E.toneMapping===Rn&&T.length===0)return!1;if(S=p,p!==null){let v=p.width,C=p.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return b===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=Rn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=_,g=!0;let p=performance.now(),v=(p-A)/1e3;A=p;let C=a,L=l;for(let F=0;F<T.length;F++){let k=T[F];k.enabled!==!1&&(k.render(E,L,C,v),k.needsSwap!==!1&&(C=L,L=L===l?o:l))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,d.defines={},de.getTransfer(m)===xe&&(d.defines.SRGB_TRANSFER="");let F=ag[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(S),E.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var i0=new on,s0=new oi(1,1),r0=new lr(1),a0=new ir,o0=new Da,l0=new ar,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Ge(e,n)}}function fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Ge(e,n)}}function pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Ge(e,n)}}function mg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Ko(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(s0):r=i0,e.setTexture2D(t||r,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||o0,s)}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(r0):r=l0,e.setTextureCube(t||r,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||a0,s)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Pg(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dg(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ng(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ug(i,t){i.uniform1iv(this.addr,t)}function Fg(i,t){i.uniform2iv(this.addr,t)}function Og(i,t){i.uniform3iv(this.addr,t)}function Bg(i,t){i.uniform4iv(this.addr,t)}function zg(i,t){i.uniform1uiv(this.addr,t)}function kg(i,t){i.uniform2uiv(this.addr,t)}function Gg(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function Hg(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(s0):a=i0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Qg(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||o0,r[a])}function Wg(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(r0):a=l0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Xg(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||a0,r[a])}function qg(i){switch(i){case 5126:return Lg;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qg(e.type)}},Oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function Yg(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),a=Pc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Gu(e,c===void 0?new Uc(l,i,t):new Fc(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new Oc(l),Gu(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Yg(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zg=37297,Jg=0;function $g(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Hu=new ee;function Kg(i){de._getMatrix(Hu,de.workingColorSpace,i);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(t),l)}else return r}function jg(i,t){let e=Kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t_={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[lc]:"ACESFilmic",[hc]:"AgX",[uc]:"Neutral",[cc]:"Custom"};function e_(i,t){let e=t_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new N;function n_(){de.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function s_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function zr(i){return i!==""}function Wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace(a_,o_)}function o_(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bc(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(l_,c_)}function c_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var h_={[Xi]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function u_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[Li]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[so]:"ENVMAP_BLENDING_MULTIPLY",[lu]:"ENVMAP_BLENDING_MIX",[cu]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=u_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(e),d=m_(e),u=i_(e),f=s_(r),m=s.createProgram(),M,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zr).join(`
`),g.length>0&&(g+=`
`)):(M=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),g=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Rn?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=Bc(a),a=Wu(a,e),a=Xu(a,e),l=Bc(l),l=Wu(l,e),l=Xu(l,e),a=qu(a),l=qu(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=_+M+a,T=_+g+l,b=Vu(s,s.VERTEX_SHADER,S),A=Vu(s,s.FRAGMENT_SHADER,T);s.attachShader(m,b),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(A)||"",G=F.trim(),Q=k.trim(),$=U.trim(),O=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,A);else{let z=Qu(s,b,"vertex"),j=Qu(s,A,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+z+`
`+j)}else G!==""?qt("WebGLProgram: Program Info Log:",G):(Q===""||$==="")&&(K=!1);K&&(L.diagnostics={runnable:O,programLog:G,vertexShader:{log:Q,prefix:M},fragmentShader:{log:$,prefix:g}})}s.deleteShader(b),s.deleteShader(A),p=new Fs(s,m),v=r_(s,m)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Zg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var __=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kc(t),e.set(t,n)),n}},kc=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function x_(i){return i===Ri||i===Fr||i===Or}function v_(i,t,e,n,s,r){let a=new Ms,l=new zc,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return o.add(p),p===0?"uv":`uv${p}`}function m(p,v,C,L,F,k){let U=L.fog,G=F.geometry,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?L.environment:null,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||Q,$),K=u[p.type],z=n.precision;p.precision!==null&&(z=n.getMaxPrecision(p.precision),z!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=j!==void 0?j.length:0,wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let Zt,q,vt,Tt;if(K){let Et=Jn[K];Zt=Et.vertexShader,q=Et.fragmentShader}else{Zt=p.vertexShader,q=p.fragmentShader;let Et=l.getVertexShaderStage(p),se=l.getFragmentShaderStage(p);l.update(p,Et,se),vt=Et.id,Tt=se.id}let Gt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),pt=F.isInstancedMesh===!0,kt=F.isBatchedMesh===!0,It=!!p.map,ne=!!p.matcap,oe=!!O,tt=oe&&O.isPMREMTexture===!0,_t=!!p.aoMap,ot=!!p.lightMap,Lt=!!p.bumpMap&&p.wireframe===!1,xt=!!p.normalMap,Ht=!!p.displacementMap,Nt=!!p.emissiveMap,ie=!!p.metalnessMap,re=!!p.roughnessMap,he=p.anisotropy>0,I=p.clearcoat>0,ge=p.diffuseRoughness>0,te=p.dispersion>0,_e=p.retroreflectivity>0,mt=p.iridescence>0,Te=p.sheen>0,Ut=p.transmission>0,Qt=he&&!!p.anisotropyMap,w=I&&!!p.clearcoatMap,x=I&&!!p.clearcoatNormalMap,B=I&&!!p.clearcoatRoughnessMap,nt=ge&&!!p.diffuseRoughnessMap,Y=mt&&!!p.iridescenceMap,ct=mt&&!!p.iridescenceThicknessMap,ut=Te&&!!p.sheenColorMap,X=Te&&!!p.sheenRoughnessMap,J=!!p.specularMap,ft=!!p.specularColorMap,Pt=!!p.specularIntensityMap,R=Ut&&!!p.transmissionMap,Z=Ut&&!!p.thicknessMap,st=!!p.gradientMap,dt=!!p.alphaMap,yt=p.alphaTest>0,bt=!!p.alphaHash,Wt=!!p.extensions,it=Rn;p.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(it=i.toneMapping);let $t=tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Bt={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:Zt,fragmentShader:q,defines:p.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:kt,batchingColor:kt&&F._colorsTexture!==null,instancing:pt,instancingColor:pt&&F.instanceColor!==null,instancingMorph:pt&&F.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:It,matcap:ne,envMap:oe,envMapMode:oe&&O.mapping,envMapPMREM:tt,envMapMaxLod:tt?$t.length-1:null,envMapSize:tt?$t[0].width:null,aoMap:_t,lightMap:ot,bumpMap:Lt,normalMap:xt,displacementMap:Ht,emissiveMap:Nt,normalMapObjectSpace:xt&&p.normalMapType===du,normalMapTangentSpace:xt&&p.normalMapType===Ho,packedNormalMap:xt&&p.normalMapType===Ho&&x_(p.normalMap.format),metalnessMap:ie,roughnessMap:re,anisotropy:he,anisotropyMap:Qt,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:ge,diffuseRoughnessMap:nt,dispersion:te,retroreflection:_e,iridescence:mt,iridescenceMap:Y,iridescenceThicknessMap:ct,sheen:Te,sheenColorMap:ut,sheenRoughnessMap:X,specularMap:J,specularColorMap:ft,specularIntensityMap:Pt,transmission:Ut,transmissionMap:R,thicknessMap:Z,gradientMap:st,opaque:p.transparent===!1&&p.blending===Ds&&p.alphaToCoverage===!1,alphaMap:dt,alphaTest:yt,alphaHash:bt,combine:p.combine,mapUv:It&&f(p.map.channel),aoMapUv:_t&&f(p.aoMap.channel),lightMapUv:ot&&f(p.lightMap.channel),bumpMapUv:Lt&&f(p.bumpMap.channel),normalMapUv:xt&&f(p.normalMap.channel),displacementMapUv:Ht&&f(p.displacementMap.channel),emissiveMapUv:Nt&&f(p.emissiveMap.channel),metalnessMapUv:ie&&f(p.metalnessMap.channel),roughnessMapUv:re&&f(p.roughnessMap.channel),anisotropyMapUv:Qt&&f(p.anisotropyMap.channel),clearcoatMapUv:w&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:ft&&f(p.specularColorMap.channel),specularIntensityMapUv:Pt&&f(p.specularIntensityMap.channel),transmissionMapUv:R&&f(p.transmissionMap.channel),thicknessMapUv:Z&&f(p.thicknessMap.channel),alphaMapUv:dt&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(xt||he),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(It||dt),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&xt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:wt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:It&&p.map.isVideoTexture===!0&&de.getTransfer(p.map.colorSpace)===xe,decodeVideoTextureEmissive:Nt&&p.emissiveMap.isVideoTexture===!0&&de.getTransfer(p.emissiveMap.colorSpace)===xe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ln,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Wt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&p.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Bt.vertexUv1s=o.has(1),Bt.vertexUv2s=o.has(2),Bt.vertexUv3s=o.has(3),o.clear(),Bt}function M(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)v.push(C),v.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(v,p),_(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function _(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let v=u[p.type],C;if(v){let L=Jn[v];C=Ru.clone(L.uniforms)}else C=p.uniforms;return C}function T(p,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new g_(i,v,p,s),c.push(C),h.set(v,C)),C}function b(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){l.remove(p)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:E}}function y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,m,M,g,_){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:_},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=m,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=g,S.group=_),t++,S}function o(u,f,m,M,g,_,S){S.reversedDepth===!0&&(g=-g);let T=l(u,f,m,M,g,_);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(u,f,m,M,g,_){let S=l(u,f,m,M,g,_);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||M_),n.length>1&&n.sort(f||Zu),s.length>1&&s.sort(f||Zu)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function S_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ju,i.set(n,[a])):s>=r.length?(a=new Ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Yt};break;case"SpotLight":e={position:new N,direction:new N,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function E_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T_=0;function w_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A_(i){let t=new b_,e=E_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new be,a=new be;function l(c){let h=0,d=0,u=0,f=0,m=0,M=0,g=0,_=0,S=0,T=0,b=0,A=0,E=0,p=0,v=0,C=0;c.sort(w_);for(let F=0,k=c.length;F<k;F++){let U=c[F],G=U.color,Q=U.intensity,$=U.distance,O=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ri?O=U.shadow.map.texture:O=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*Q,d+=G.g*Q,u+=G.b*Q;else if(U.isSunLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=O;let gt=z.getViewportCount();for(let wt=0;wt<gt;wt++)n.sunShadowMatrix[M+wt]=z.getMatrix(wt),n.sunShadowCascade[M+wt]=z._cascadeData[wt];M+=gt,m++}n.sun[f]=K,f++}else if(U.isDirectionalLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=U.shadow.matrix,A++}n.directional[g]=K,g++}else if(U.isSpotLight){let K=t.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(G).multiplyScalar(Q),K.distance=$,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,n.spot[S]=K;let z=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,z.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[S]=z.matrix,U.castShadow){let j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=O,p++}S++}else if(U.isRectAreaLight){let K=t.get(U);K.color.copy(G).multiplyScalar(Q),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=K,T++}else if(U.isPointLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let z=U.shadow,j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=U.shadow.matrix,E++}n.point[_]=K,_++}else if(U.isHemisphereLight){let K=t.get(U);K.skyColor.copy(U.color).multiplyScalar(Q),K.groundColor.copy(U.groundColor).multiplyScalar(Q),n.hemi[b]=K,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==_||L.spotLength!==S||L.rectAreaLength!==T||L.hemiLength!==b||L.numSunShadows!==m||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==p||L.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=T,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,L.sunLength=f,L.directionalLength=g,L.pointLength=_,L.spotLength=S,L.rectAreaLength=T,L.hemiLength=b,L.numSunShadows=m,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=p,L.numSpotMaps=v,n.version=T_++)}function o(c,h){let d=0,u=0,f=0,m=0,M=0,g=0,_=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(_),d++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),u++}else if(b.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(_),g++}}}return{setup:l,setupView:o,state:n}}function $u(i){let t=new A_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function L_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new $u(i),t.set(s,[l])):r>=a.length?(l=new $u(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,I_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],P_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ku=new be,Br=new N,Dc=new N;function D_(i,t,e){let n=new bi,s=new ht,r=new ht,a=new ye,l=new Qa,o=new Wa,c={},h=e.maxTextureSize,d={[Ai]:ln,[ln]:Ai,[Ln]:Ln},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ye(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let _=this.type;this.render=function(E,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Hh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi);let C=i.getRenderTarget(),L=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ci),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=_!==this.type;U&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Q=>Q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Q=E.length;G<Q;G++){let $=E[G],O=$.shadow;if(O===void 0){qt("WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();s.multiply(K),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ps){if($.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Xe(s.x,s.y,{format:Ri,type:bn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),O.map.texture.name=$.name+".shadowMap",O.map.depthTexture=new oi(s.x,s.y,fn),O.map.depthTexture.name=$.name+".shadowMapDepth",O.map.depthTexture.format=Xn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pe,O.map.depthTexture.magFilter=Pe}else $.isPointLight?(O.map=new kr(s.x),O.map.depthTexture=new lr(s.x,On)):(O.map=new Xe(s.x,s.y),O.map.depthTexture=new oi(s.x,s.y,On)),O.map.depthTexture.name=$.name+".shadowMap",O.map.depthTexture.format=Xn,this.type===Xi?(O.map.depthTexture.compareFunction=z?Sc:Mc,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pe,O.map.depthTexture.magFilter=Pe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();$.isPointLight!==!0&&O.updateMatrices($,v);let gt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let wt=0;wt<j;wt++){let Zt=O.getCamera(wt);if($.isPointLight){let q=O.camera,vt=O.matrix,Tt=$.distance||q.far;Tt!==q.far&&(q.far=Tt,q.updateProjectionMatrix()),Br.setFromMatrixPosition($.matrixWorld),q.position.copy(Br),Dc.copy(q.position),Dc.add(I_[wt]),q.up.copy(P_[wt]),q.lookAt(Dc),q.updateMatrixWorld(),vt.makeTranslation(-Br.x,-Br.y,-Br.z),Ku.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ku,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(wt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(a)}n=O.getFrustum(wt),b(p,v,Zt,$,gt,this.type)}O.isPointLightShadow!==!0&&this.type===Ps&&S(O,v),O.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(C,L,F)};function S(E,p){let v=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xe(s.x,s.y,{format:Ri,type:bn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(p,null,v,u,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(p,null,v,f,M,null)}function T(E,p,v,C){let L=null,F=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)L=F;else if(L=v.isPointLight===!0?o:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=L.uuid,U=p.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let Q=G[U];Q===void 0&&(Q=L.clone(),G[U]=Q,p.addEventListener("dispose",A)),L=Q}if(L.visible=p.visible,L.wireframe=p.wireframe,C===Ps?L.side=p.shadowSide!==null?p.shadowSide:p.side:L.side=p.shadowSide!==null?p.shadowSide:d[p.side],L.alphaMap=p.alphaMap,L.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,L.map=p.map,L.clipShadows=p.clipShadows,L.clippingPlanes=p.clippingPlanes,L.clipIntersection=p.clipIntersection,L.displacementMap=p.displacementMap,L.displacementScale=p.displacementScale,L.displacementBias=p.displacementBias,L.wireframeLinewidth=p.wireframeLinewidth,L.linewidth=p.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=i.properties.get(L);k.light=v}return L}function b(E,p,v,C,L,F){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Ps)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let G=t.update(E),Q=E.material;if(Array.isArray(Q)){let $=G.groups;for(let O=0,K=$.length;O<K;O++){let z=$[O],j=Q[z.materialIndex];if(j&&j.visible){let gt=T(E,j,C,F);E.onBeforeShadow(i,E,p,v,G,gt,z),i.renderBufferDirect(v,null,G,gt,E,z),E.onAfterShadow(i,E,p,v,G,gt,z)}}}else if(Q.visible){let $=T(E,Q,C,F);E.onBeforeShadow(i,E,p,v,G,$,null),i.renderBufferDirect(v,null,G,$,E,null),E.onAfterShadow(i,E,p,v,G,$,null)}}let U=E.children;for(let G=0,Q=U.length;G<Q;G++)b(U[G],p,v,C,L,F)}function A(E){E.target.removeEventListener("dispose",A);for(let v in c){let C=c[v],L=E.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}}function N_(i,t){function e(){let R=!1,Z=new ye,st=null,dt=new ye(0,0,0,0);return{setMask:function(yt){st!==yt&&!R&&(i.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){R=yt},setClear:function(yt,bt,Wt,it,$t){$t===!0&&(yt*=it,bt*=it,Wt*=it),Z.set(yt,bt,Wt,it),dt.equals(Z)===!1&&(i.clearColor(yt,bt,Wt,it),dt.copy(Z))},reset:function(){R=!1,st=null,dt.set(-1,0,0,0)}}}function n(){let R=!1,Z=!1,st=null,dt=null,yt=null;return{setReversed:function(bt){if(Z!==bt){let Wt=t.get("EXT_clip_control");bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=bt;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(bt){bt?lt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(bt){st!==bt&&!R&&(i.depthMask(bt),st=bt)},setFunc:function(bt){if(Z&&(bt=bu[bt]),dt!==bt){switch(bt){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=bt}},setLocked:function(bt){R=bt},setClear:function(bt){yt!==bt&&(yt=bt,Z&&(bt=1-bt),i.clearDepth(bt))},reset:function(){R=!1,st=null,dt=null,yt=null,Z=!1}}}function s(){let R=!1,Z=null,st=null,dt=null,yt=null,bt=null,Wt=null,it=null,$t=null;return{setTest:function(Bt){R||(Bt?lt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Bt){Z!==Bt&&!R&&(i.stencilMask(Bt),Z=Bt)},setFunc:function(Bt,Et,se){(st!==Bt||dt!==Et||yt!==se)&&(i.stencilFunc(Bt,Et,se),st=Bt,dt=Et,yt=se)},setOp:function(Bt,Et,se){(bt!==Bt||Wt!==Et||it!==se)&&(i.stencilOp(Bt,Et,se),bt=Bt,Wt=Et,it=se)},setLocked:function(Bt){R=Bt},setClear:function(Bt){$t!==Bt&&(i.clearStencil(Bt),$t=Bt)},reset:function(){R=!1,Z=null,st=null,dt=null,yt=null,bt=null,Wt=null,it=null,$t=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],M=null,g=!1,_=null,S=null,T=null,b=null,A=null,E=null,p=null,v=new Yt(0,0,0),C=0,L=!1,F=null,k=null,U=null,G=null,Q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=K>=2);let j=null,gt={},wt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),q=new ye().fromArray(wt),vt=new ye().fromArray(Zt);function Tt(R,Z,st,dt){let yt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(R,bt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<st;Wt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return bt}let Gt={};Gt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),lt(i.DEPTH_TEST),a.setFunc(gs),xt(!1),Ht(jl),lt(i.CULL_FACE),ot(ci);function lt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function pt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function kt(R,Z){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[R]===Z?!1:(i.bindFramebuffer(R,Z),u[R]=Z,!0)}function It(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function ne(R,Z){let st=m,dt=!1;if(R){st=f.get(Z),st===void 0&&(st=[],f.set(Z,st));let yt=R.textures;if(st.length!==yt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Wt=yt.length;bt<Wt;bt++)st[bt]=i.COLOR_ATTACHMENT0+bt;st.length=yt.length,dt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,dt=!0);dt&&i.drawBuffers(st)}function oe(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let tt={[qi]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};tt[qh]=i.MIN,tt[Yh]=i.MAX;let _t={[Zh]:i.ZERO,[Jh]:i.ONE,[$h]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[iu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[nu]:i.ONE_MINUS_DST_COLOR,[tu]:i.ONE_MINUS_DST_ALPHA,[su]:i.CONSTANT_COLOR,[ru]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(R,Z,st,dt,yt,bt,Wt,it,$t,Bt){if(R===ci){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),R!==Qh){if(R!==_||Bt!==L){if((S!==qi||A!==qi)&&(i.blendEquation(i.FUNC_ADD),S=qi,A=qi),Bt)switch(R){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",R);break}else switch(R){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",R);break}T=null,b=null,E=null,p=null,v.set(0,0,0),C=0,_=R,L=Bt}return}yt=yt||Z,bt=bt||st,Wt=Wt||dt,(Z!==S||yt!==A)&&(i.blendEquationSeparate(tt[Z],tt[yt]),S=Z,A=yt),(st!==T||dt!==b||bt!==E||Wt!==p)&&(i.blendFuncSeparate(_t[st],_t[dt],_t[bt],_t[Wt]),T=st,b=dt,E=bt,p=Wt),(it.equals(v)===!1||$t!==C)&&(i.blendColor(it.r,it.g,it.b,$t),v.copy(it),C=$t),_=R,L=!1}function Lt(R,Z){R.side===Ln?pt(i.CULL_FACE):lt(i.CULL_FACE);let st=R.side===ln;Z&&(st=!st),xt(st),R.blending===Ds&&R.transparent===!1?ot(ci):ot(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let dt=R.stencilWrite;l.setTest(dt),dt&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ie(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function Ht(R){R!==Gh?(lt(i.CULL_FACE),R!==k&&(R===jl?i.cullFace(i.BACK):R===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),k=R}function Nt(R){R!==U&&(O&&i.lineWidth(R),U=R)}function ie(R,Z,st){R?(lt(i.POLYGON_OFFSET_FILL),(G!==Z||Q!==st)&&(G=Z,Q=st,a.getReversed()&&(Z=-Z,st=-st),i.polygonOffset(Z,st))):pt(i.POLYGON_OFFSET_FILL)}function re(R){R?lt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function he(R){R===void 0&&(R=i.TEXTURE0+$-1),j!==R&&(i.activeTexture(R),j=R)}function I(R,Z,st){st===void 0&&(j===null?st=i.TEXTURE0+$-1:st=j);let dt=gt[st];dt===void 0&&(dt={type:void 0,texture:void 0},gt[st]=dt),(dt.type!==R||dt.texture!==Z)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(R,Z||Gt[R]),dt.type=R,dt.texture=Z)}function ge(){let R=gt[j];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function mt(){try{i.texSubImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function Te(){try{i.texSubImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function w(){try{i.texStorage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function B(){try{i.texImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function nt(){try{i.texImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function Y(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function ct(R,Z){d[R]!==Z&&(i.pixelStorei(R,Z),d[R]=Z)}function ut(R){q.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),q.copy(R))}function X(R){vt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),vt.copy(R))}function J(R,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let dt=st.get(R);dt===void 0&&(dt=i.getUniformBlockIndex(Z,R.name),i.uniformBlockBinding(Z,dt,dt),st.set(R,dt))}function ft(R,Z,st){let yt=c.get(Z).get(R);o[yt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,st),o[yt]=st)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,gt={},u={},o={},f=new WeakMap,m=[],M=null,g=!1,_=null,S=null,T=null,b=null,A=null,E=null,p=null,v=new Yt(0,0,0),C=0,L=!1,F=null,k=null,U=null,G=null,Q=null,q.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:lt,disable:pt,bindFramebuffer:kt,getBoundFramebuffer:It,drawBuffers:ne,useProgram:oe,setBlending:ot,setMaterial:Lt,setFlipSided:xt,setCullFace:Ht,setLineWidth:Nt,setPolygonOffset:ie,setScissorTest:re,activeTexture:he,bindTexture:I,unbindTexture:ge,compressedTexImage2D:te,compressedTexImage3D:_e,texImage2D:B,texImage3D:nt,pixelStorei:ct,getParameter:Y,updateUBOMapping:J,uniformBlockBinding:ft,texStorage2D:w,texStorage3D:x,texSubImage2D:mt,texSubImage3D:Te,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Qt,scissor:ut,viewport:X,reset:Pt}}function U_(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,M=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,x){return g?new OffscreenCanvas(w,x):er("canvas")}function S(w,x,B){let nt=1,Y=Qt(w);if((Y.width>B||Y.height>B)&&(nt=B/Math.max(Y.width,Y.height)),nt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ct=Math.floor(nt*Y.width),ut=Math.floor(nt*Y.height);u===void 0&&(u=_(ct,ut));let X=x?_(ct,ut):u;return X.width=ct,X.height=ut,X.getContext("2d").drawImage(w,0,0,ct,ut),qt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ct+"x"+ut+")."),X}else return"data"in w&&qt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function T(w){return w.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,B,nt,Y,ct=!1){if(w!==null){if(i[w]!==void 0)return i[w];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8),B===i.UNSIGNED_SHORT&&ut&&(X=ut.R16_EXT),B===i.SHORT&&ut&&(X=ut.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),x===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8),B===i.UNSIGNED_SHORT&&ut&&(X=ut.RG16_EXT),B===i.SHORT&&ut&&(X=ut.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&ut&&(X=ut.RGB16_EXT),B===i.SHORT&&ut&&(X=ut.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let J=ct?tr:de.getTransfer(Y);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=J===xe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ut&&(X=ut.RGBA16_EXT),B===i.SHORT&&ut&&(X=ut.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function p(w,x){let B;return w?x===null||x===On||x===Zi?B=i.DEPTH24_STENCIL8:x===fn?B=i.DEPTH32F_STENCIL8:x===Ns&&(B=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===On||x===Zi?B=i.DEPTH_COMPONENT24:x===fn?B=i.DEPTH_COMPONENT32F:x===Ns&&(B=i.DEPTH_COMPONENT16),B}function v(w,x){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pe&&w.minFilter!==Qe?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function C(w){let x=new WeakRef(w);n.get(w).__ref=x,m.add(x),M.register(w,x,x)}function L(w){let x=n.get(w).__ref;x!==void 0&&(m.delete(x),M.unregister(x))}function F(w){U(w.target)}function k(w){G(w.target)}function U(w){w.removeEventListener("dispose",F),L(w),$(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function G(w){w.removeEventListener("dispose",k),L(w),K(w)}function Q(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?G(x):U(x))}m.clear(),d.clear()}function $(w){let x=n.get(w);if(x.__webglInit===void 0)return;let B=w.source,nt=f.get(B);if(nt){let Y=nt[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&O(w),Object.keys(nt).length===0&&f.delete(B)}n.remove(w)}function O(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let B=w.source,nt=f.get(B);delete nt[x.__cacheKey],a.memory.textures--}function K(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&U(B),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let ct=0;ct<x.__webglFramebuffer[Y].length;ct++)i.deleteFramebuffer(x.__webglFramebuffer[Y][ct]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=w.textures;for(let Y=0,ct=nt.length;Y<ct;Y++){let ut=n.get(nt[Y]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(nt[Y])}n.remove(w)}let z=0;function j(){z=0}function gt(){return z}function wt(w){z=w}function Zt(){let w=z;return w>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function q(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function vt(w,x){let B=n.get(w);if(w.isVideoTexture&&Te(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let nt=w.image;if(nt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(B,w,x);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function Tt(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){ot(B,w,x);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Gt(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){ot(B,w,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function lt(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){Lt(B,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let pt={[_s]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},kt={[Pe]:i.NEAREST,[ro]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[hu]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},It={[pu]:i.NEVER,[bc]:i.ALWAYS,[mu]:i.LESS,[Mc]:i.LEQUAL,[gu]:i.EQUAL,[Sc]:i.GEQUAL,[_u]:i.GREATER,[xu]:i.NOTEQUAL};function ne(w,x){let B=x.magFilter,nt=x.minFilter;if(x.type===fn&&x.format!==Xn&&x.format!==Yn&&t.has("OES_texture_float_linear")===!1&&((B!==Pe||nt!==Pe&&nt!==ro)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Pe,nt=nt!==Pe&&nt!==Qe&&x.mipmaps.length>0?ro:Pe),i.texParameteri(w,i.TEXTURE_WRAP_S,pt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,pt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,pt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,kt[B]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,kt[nt]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,It[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pe||x.minFilter!==fc&&x.minFilter!==Yi||x.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",F),C(x));let nt=x.source,Y=f.get(nt);Y===void 0&&(Y={},f.set(nt,Y));let ct=q(x);if(ct!==w.__cacheKey){Y[ct]===void 0&&(Y[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Y[ct].usedTimes++;let ut=Y[w.__cacheKey];ut!==void 0&&(Y[w.__cacheKey].usedTimes--,ut.usedTimes===0&&O(x)),w.__cacheKey=ct,w.__webglTexture=Y[ct].texture}return B}function tt(w,x,B){return Math.floor(Math.floor(w/B)/x)}function _t(w,x,B,nt){let ct=w.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,nt,x.data);else{ct.sort((Pt,R)=>Pt.start-R.start);let ut=0;for(let Pt=1;Pt<ct.length;Pt++){let R=ct[ut],Z=ct[Pt],st=R.start+R.count,dt=tt(Z.start,x.width,4),yt=tt(R.start,x.width,4);Z.start<=st+1&&dt===yt&&tt(Z.start+Z.count-1,x.width,4)===dt?R.count=Math.max(R.count,Z.start+Z.count-R.start):(++ut,ct[ut]=Z)}ct.length=ut+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Pt=0,R=ct.length;Pt<R;Pt++){let Z=ct[Pt],st=Math.floor(Z.start/4),dt=Math.ceil(Z.count/4),yt=st%x.width,bt=Math.floor(st/x.width),Wt=dt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,yt,bt,Wt,it,B,nt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ot(w,x,B){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let Y=oe(w,x),ct=x.source;e.bindTexture(nt,w.__webglTexture,i.TEXTURE0+B);let ut=n.get(ct);if(ct.version!==ut.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=de.getPrimaries(de.workingColorSpace),$t=x.colorSpace===ui?null:de.getPrimaries(x.colorSpace),Bt=x.colorSpace===ui||it===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=Ut(x,J);let ft=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),R=E(x.internalFormat,ft,Pt,x.normalized,x.colorSpace,x.isVideoTexture);ne(nt,x);let Z,st=x.mipmaps,dt=x.isVideoTexture!==!0,yt=ut.__version===void 0||Y===!0,bt=ct.dataReady,Wt=v(x,J);if(x.isDepthTexture)R=p(x.format===Yn,x.type),yt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,R,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ft,Pt,null));else if(x.isDataTexture)if(st.length>0){dt&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,R,st[0].width,st[0].height);for(let it=0,$t=st.length;it<$t;it++)Z=st[it],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,it,R,Z.width,Z.height,0,ft,Pt,Z.data);x.generateMipmaps=!1}else dt?(yt&&e.texStorage2D(i.TEXTURE_2D,Wt,R,J.width,J.height),bt&&_t(x,J,ft,Pt)):e.texImage2D(i.TEXTURE_2D,0,R,J.width,J.height,0,ft,Pt,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){dt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,R,st[0].width,st[0].height,J.depth);for(let it=0,$t=st.length;it<$t;it++)if(Z=st[it],x.format!==Bn)if(ft!==null)if(dt){if(bt)if(x.layerUpdates.size>0){let Bt=Ic(Z.width,Z.height,x.format,x.type);for(let Et of x.layerUpdates){let se=Z.data.subarray(Et*Bt/Z.data.BYTES_PER_ELEMENT,(Et+1)*Bt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Et,Z.width,Z.height,1,ft,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,R,Z.width,Z.height,J.depth,0,Z.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ft,Pt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,R,Z.width,Z.height,J.depth,0,ft,Pt,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{dt&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,R,st[0].width,st[0].height);for(let it=0,$t=st.length;it<$t;it++)Z=st[it],x.format!==Bn?ft!==null?dt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,R,Z.width,Z.height,0,Z.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?bt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Pt,Z.data):e.texImage2D(i.TEXTURE_2D,it,R,Z.width,Z.height,0,ft,Pt,Z.data)}else if(x.isDataArrayTexture)if(dt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,R,J.width,J.height,J.depth),bt)if(x.layerUpdates.size>0){let it=Ic(J.width,J.height,x.format,x.type);for(let $t of x.layerUpdates){let Bt=J.data.subarray($t*it/J.data.BYTES_PER_ELEMENT,($t+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,J.width,J.height,1,ft,Pt,Bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ft,Pt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,ft,Pt,J.data);else if(x.isData3DTexture)dt?(yt&&e.texStorage3D(i.TEXTURE_3D,Wt,R,J.width,J.height,J.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ft,Pt,J.data)):e.texImage3D(i.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,ft,Pt,J.data);else if(x.isFramebufferTexture){if(yt)if(dt)e.texStorage2D(i.TEXTURE_2D,Wt,R,J.width,J.height);else{let it=J.width,$t=J.height;for(let Bt=0;Bt<Wt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,R,it,$t,0,ft,Pt,null),it>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(x),it.onpaint=se=>{let Re=se.changedElements;for(let _n of d)Re.includes(_n.image)&&(_n.needsUpdate=!0)},it.requestPaint();return}let $t;try{$t=it.getElementImageDefaultSize(J)}catch(se){if(se.name!=="InvalidStateError")throw se;it.requestPaint();return}let Bt=Math.ceil($t.width),Et=Math.ceil($t.height);if(Bt===0||Et===0)return;(yt||w.__width!==Bt||w.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Bt,w.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Bt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(dt&&yt){let it=Qt(st[0]);e.texStorage2D(i.TEXTURE_2D,Wt,R,it.width,it.height)}for(let it=0,$t=st.length;it<$t;it++)Z=st[it],dt?bt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft,Pt,Z):e.texImage2D(i.TEXTURE_2D,it,R,ft,Pt,Z);x.generateMipmaps=!1}else if(dt){if(yt){let it=Qt(J);e.texStorage2D(i.TEXTURE_2D,Wt,R,it.width,it.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Pt,J)}else e.texImage2D(i.TEXTURE_2D,0,R,ft,Pt,J);T(x)&&x.mipmapsAutoUpdate===!0&&b(nt),ut.__version=ct.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Lt(w,x,B){if(x.image.length!==6)return;let nt=oe(w,x),Y=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let ct=n.get(Y);if(Y.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let ut=de.getPrimaries(de.workingColorSpace),X=x.colorSpace===ui?null:de.getPrimaries(x.colorSpace),J=x.colorSpace===ui||ut===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,Pt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Et=0;Et<6;Et++)!ft&&!Pt?R[Et]=S(x.image[Et],!0,s.maxCubemapSize):R[Et]=Pt?x.image[Et].image:x.image[Et],R[Et]=Ut(x,R[Et]);let Z=R[0],st=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),yt=E(x.internalFormat,st,dt,x.normalized,x.colorSpace),bt=x.isVideoTexture!==!0,Wt=ct.__version===void 0||nt===!0,it=Y.dataReady,$t=v(x,Z);ne(i.TEXTURE_CUBE_MAP,x);let Bt;if(x.isDepthTexture){if(yt=p(x.format===Yn,x.type),Wt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,Z.width,Z.height,0,st,dt,null)}else if(ft){bt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,Z.width,Z.height);for(let Et=0;Et<6;Et++){Bt=R[Et].mipmaps;for(let se=0;se<Bt.length;se++){let Re=Bt[se];x.format!==Bn?st!==null?bt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,0,0,Re.width,Re.height,st,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,yt,Re.width,Re.height,0,Re.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,0,0,Re.width,Re.height,st,dt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,yt,Re.width,Re.height,0,st,dt,Re.data)}}}else{if(Bt=x.mipmaps,bt&&Wt){Bt.length>0&&$t++;let Et=Qt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Pt){bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,R[Et].width,R[Et].height,st,dt,R[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,R[Et].width,R[Et].height,0,st,dt,R[Et].data);for(let se=0;se<Bt.length;se++){let _n=Bt[se].image[Et].image;bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,0,0,_n.width,_n.height,st,dt,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,yt,_n.width,_n.height,0,st,dt,_n.data)}}else{bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,st,dt,R[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,st,dt,R[Et]);for(let se=0;se<Bt.length;se++){let Re=Bt[se];bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,0,0,st,dt,Re.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,yt,st,dt,Re.image[Et])}}}T(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ct.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function xt(w,x,B,nt,Y,ct){let ut=r.convert(B.format,B.colorSpace),X=r.convert(B.type),J=E(B.internalFormat,ut,X,B.normalized,B.colorSpace),ft=n.get(x),Pt=n.get(B);if(Pt.__renderTarget=x,!ft.__hasExternalTextures){let R=Math.max(1,x.width>>ct),Z=Math.max(1,x.height>>ct);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,ct,J,R,Z,x.depth,0,ut,X,null):e.texImage2D(Y,ct,J,R,Z,0,ut,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),mt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Y,Pt.__webglTexture,0,_e(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Y,Pt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(w,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let nt=x.depthTexture,Y=nt&&nt.isDepthTexture?nt.type:null,ct=p(x.stencilBuffer,Y),ut=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(x),ct,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(x),ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ct,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,w)}else{let nt=x.textures;for(let Y=0;Y<nt.length;Y++){let ct=nt[Y],ut=r.convert(ct.format,ct.colorSpace),X=r.convert(ct.type),J=E(ct.internalFormat,ut,X,ct.normalized,ct.colorSpace);mt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(x),J,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(w,x,B){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(x.depthTexture);Y.__renderTarget=x;let ct=nt?x.depthTexture.image[0]:x.depthTexture.image;(!Y.__webglTexture||ct.width!==x.width||ct.height!==x.height)&&(ct.width=x.width,ct.height=x.height,x.depthTexture.needsUpdate=!0),nt?lt(x.depthTexture,0):vt(x.depthTexture,0);let ut=Y.__webglTexture,X=_e(x),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ft=x.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Xn)mt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,J,ut,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ft,J,ut,0);else if(x.depthTexture.format===Yn)mt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,J,ut,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ft,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(w){let x=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let nt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",Y)};nt.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=nt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)Nt(x.__webglFramebuffer[nt],w,nt);else w.texture.mipmaps.length>0?Nt(x.__webglFramebuffer[0],w,0):Nt(x.__webglFramebuffer,w,0);else if(B){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ht(x.__webglDepthbuffer[nt],w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ct)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ht(x.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(w,x,B){let nt=n.get(w);x!==void 0&&xt(nt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ie(w)}function he(w){let x=w.texture,B=n.get(w),nt=n.get(x);w.addEventListener("dispose",k),C(w);let Y=w.textures,ct=w.isWebGLCubeRenderTarget===!0,ut=Y.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),ct){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let J=0;J<x.mipmaps.length;J++)B.__webglFramebuffer[X][J]=i.createFramebuffer()}else B.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)B.__webglFramebuffer[X]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ut)for(let X=0,J=Y.length;X<J;X++){let ft=n.get(Y[X]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&mt(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<Y.length;X++){let J=Y[X];B.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let ft=r.convert(J.format,J.colorSpace),Pt=r.convert(J.type),R=E(J.internalFormat,ft,Pt,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),Z=_e(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,B.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)xt(B.__webglFramebuffer[X][J],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else xt(B.__webglFramebuffer[X],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);T(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let X=0,J=Y.length;X<J;X++){let ft=Y[X],Pt=n.get(ft),R=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Pt.__webglTexture),ne(R,ft),xt(B.__webglFramebuffer,w,ft,i.COLOR_ATTACHMENT0+X,R,0),T(ft)&&b(R)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(X=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,nt.__webglTexture),ne(X,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)xt(B.__webglFramebuffer[J],w,x,i.COLOR_ATTACHMENT0,X,J);else xt(B.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,X,0);T(x)?b(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&ie(w)}function I(w){let x=w.textures;for(let B=0,nt=x.length;B<nt;B++){let Y=x[B];if(T(Y)&&Y.mipmapsAutoUpdate===!0){let ct=A(w),ut=n.get(Y).__webglTexture;e.bindTexture(ct,ut),b(ct),e.unbindTexture()}}}let ge=[];function te(w){if(w.samples>0){if(mt(w)===!1){let x=w.textures,B=w.width,nt=w.height,Y=i.COLOR_BUFFER_BIT,ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(w),X=x.length>1;if(X)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Pt=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,Y,i.NEAREST),o===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ge.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Pt=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&o){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function _e(w){return Math.min(s.maxSamples,w.samples)}function mt(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Ut(w,x){let B=w.colorSpace,nt=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==js&&B!==ui&&(de.getTransfer(B)===xe?(nt!==Bn||Y!==dn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",B)),x}function Qt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=j,this.getTextureUnits=gt,this.setTextureUnits=wt,this.setTexture2D=vt,this.setTexture2DArray=Tt,this.setTexture3D=Gt,this.setTextureCube=lt,this.rebindTextures=re,this.setupRenderTarget=he,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt,this.dispose=Q}function F_(i,t){function e(n,s=ui){let r,a=de.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===vc)return i.RGB;if(n===Bn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===co)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===Pr||n===Dr||n===Nr||n===Ur)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===xo||n===vo||n===yo||n===Mo||n===Fr||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===xo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===Eo||n===To||n===wo||n===Ao||n===Lo||n===Ro||n===Co||n===Io||n===Po||n===Do||n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Go||n===Or||n===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,f=null,m=null,M=typeof XRWebGLBinding<"u",g=new Gc,_={},S=e.getContextAttributes(),T=null,b=null,A=[],E=[],p=new ht,v=null,C=null,L=new tn;L.viewport=new ye;let F=new tn;F.viewport=new ye;let k=[L,F],U=new no,G=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let vt=A[q];return vt===void 0&&(vt=new Ss,A[q]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(q){let vt=A[q];return vt===void 0&&(vt=new Ss,A[q]=vt),vt.getGripSpace()},this.getHand=function(q){let vt=A[q];return vt===void 0&&(vt=new Ss,A[q]=vt),vt.getHandSpace()};function $(q){let vt=E.indexOf(q.inputSource);if(vt===-1)return;let Tt=A[vt];Tt!==void 0&&(Tt.update(q.inputSource,q.frame,c||a),Tt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",K);for(let q=0;q<A.length;q++){let vt=E[q];vt!==null&&(E[q]=null,A[q].disconnect(vt))}G=null,Q=null,g.reset();for(let q in _)delete _[q];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,b=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",O),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Gt=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=S.stencil?Yn:Xn,Gt=S.stencil?Zi:On);let pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Xe(u.textureWidth,u.textureHeight,{format:Bn,type:dn,depthTexture:new oi(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Xe(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(q){for(let vt=0;vt<q.removed.length;vt++){let Tt=q.removed[vt],Gt=E.indexOf(Tt);Gt>=0&&(E[Gt]=null,A[Gt].disconnect(Tt))}for(let vt=0;vt<q.added.length;vt++){let Tt=q.added[vt],Gt=E.indexOf(Tt);if(Gt===-1){for(let pt=0;pt<A.length;pt++)if(pt>=E.length){E.push(Tt),Gt=pt;break}else if(E[pt]===null){E[pt]=Tt,Gt=pt;break}if(Gt===-1)break}let lt=A[Gt];lt&&lt.connect(Tt)}}function z(q,vt){vt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(vt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let vt=q.near,Tt=q.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),U.near=F.near=L.near=vt,U.far=F.far=L.far=Tt,(G!==U.near||Q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,Q=U.far),U.layers.mask=q.layers.mask|6,L.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Gt=q.parent,lt=U.cameras;z(U,Gt);for(let pt=0;pt<lt.length;pt++)z(lt[pt],Gt);U.projectionMatrix.copy(L.projectionMatrix),U.projectionMatrixInverse.copy(L.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),j(q,U,Gt)};function j(q,vt,Tt){Tt===null?q.matrix.copy(vt.matrixWorld):(q.matrix.copy(Tt.matrixWorld),q.matrix.invert(),q.matrix.multiply(vt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(vt.projectionMatrix),q.projectionMatrixInverse.copy(vt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=nr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return o},this.setFoveation=function(q){o=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(q){return _[q]};let gt=null;function wt(q,vt){if(h=vt.getViewerPose(c||a),m=vt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Gt=!1;Tt.length!==U.cameras.length&&(U.cameras.length=0,Gt=!0);for(let It=0;It<Tt.length;It++){let ne=Tt[It],oe=null;if(f!==null)oe=f.getViewport(ne);else{let _t=d.getViewSubImage(u,ne);oe=_t.viewport,It===0&&(t.setRenderTargetTextures(b,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(b))}let tt=k[It];tt===void 0&&(tt=new tn,tt.layers.enable(It),tt.viewport=new ye,k[It]=tt),tt.matrix.fromArray(ne.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ne.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(oe.x,oe.y,oe.width,oe.height),It===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Gt===!0&&U.cameras.push(tt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let It=d.getDepthInformation(Tt[0]);It&&It.isValid&&It.texture&&g.init(It,s.renderState)}if(lt&&lt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<Tt.length;It++){let ne=Tt[It].camera;if(ne){let oe=_[ne];oe||(oe=new cr,_[ne]=oe);let tt=d.getCameraImage(ne);oe.sourceTexture=tt}}}}for(let Tt=0;Tt<A.length;Tt++){let Gt=E[Tt],lt=A[Tt];Gt!==null&&lt!==void 0&&lt.update(Gt,vt,c||a)}gt&&gt(q,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let Zt=new ju;Zt.setAnimationLoop(wt),this.setAnimationLoop=function(q){gt=q},this.dispose=function(){}}},z_=new be,c0=new ee;c0.set(-1,0,0,0,1,0,0,0,1);function k_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Lc(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,S,T,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),M(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?o(g,_,S,T):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===ln&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===ln&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let S=t.get(_),T=S.envMap,b=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(c0),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function o(g,_,S,T){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*S,g.scale.value=T*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,S){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ln&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function M(g,_){let S=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,t,e,n){let s={},r={};function a(S,T){let b=T.program;n.uniformBlockBinding(S,b,s[S.id])}function l(S,T){let b=s[S.id];b===void 0&&(m(S),b=o(S),s[S.id]=b,S.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(S,A);let E=t.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function o(S){let T=i.createBuffer(),b=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,p=b.length;E<p;E++){let v=b[E];if(Array.isArray(v))for(let C=0,L=v.length;C<L;C++)h(v[C],E,C,A);else h(v,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,b,A){if(u(S,T,b,A)===!0){let E=S.__offset,p=S.value;if(Array.isArray(p)){let v=0;for(let C=0;C<p.length;C++){let L=p[C],F=M(L,!0);d(L,S.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function d(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function u(S,T,b,A){let E=S.value,p=T+"_"+b;if(Array.isArray(E)){A[p]===void 0&&(A[p]=[]);let v=A[p],C=!1;for(let L=0;L<E.length;L++)f(E[L],v,L)===!0&&(C=!0);return C}return f(E,A,p)}function f(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let A=T[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function m(S){let T=S.uniforms,b=0,A=16;for(let p=0,v=T.length;p<v;p++){let C=Array.isArray(T[p])?T[p]:[T[p]];for(let L=0,F=C.length;L<F;L++){let k=C[L],U=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(T[p])||Array.isArray(k.value),Q=b;for(let O=0,K=U.length;O<K;O++){let z=U[O],j=M(z,G),gt=b%A,wt=gt%j.boundary,Zt=gt+wt;b+=wt,Zt!==0&&A-Zt<j.storage&&(b+=A-Zt),O===0&&(Q=b),b+=j.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((b-Q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Q}}let E=b%A;return E>0&&(b+=A-E),S.__size=b,S.__cache={},this}function M(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let T=S.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:_}}var V_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function H_(){return Zn===null&&(Zn=new Ua(V_,16,16,Ri,bn),Zn.name="DFG_LUT",Zn.minFilter=Qe,Zn.magFilter=Qe,Zn.wrapS=Qn,Zn.wrapT=Qn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Jo=class{constructor(t={}){let{canvas:e=yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=f,g=new Set([uo,ho,co]),_=new Set([dn,On,Ns,Zi,oo,lo]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,p=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,k=null,U=null,G=null,Q=null;this._outputColorSpace=yn;let $=0,O=0,K=null,z=-1,j=null,gt=new ye,wt=new ye,Zt=null,q=new Yt(0),vt=0,Tt=e.width,Gt=e.height,lt=1,pt=null,kt=null,It=new ye(0,0,Tt,Gt),ne=new ye(0,0,Tt,Gt),oe=!1,tt=new bi,_t=new Fa,ot=!1,Lt=!1,xt=new be,Ht=new N,Nt=new ye,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function he(){return K===null?lt:1}let I=n;function ge(y,D){return e.getContext(y,D)}let te,_e,mt,Te,Ut,Qt,w,x,B,nt,Y,ct,ut,X,J,ft,Pt,R,Z,st,dt,yt,bt;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),I===null){let D="webgl2";if(I=ge(D,y),I===null)throw ge(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(y){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Xt("WebGLRenderer: "+y.message),y}function Wt(){te=new tg(I),te.init(),dt=new F_(I,te),_e=new Hm(I,te,t,dt),mt=new N_(I,te),_e.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),U=I.createFramebuffer(),G=I.createFramebuffer(),Q=I.createFramebuffer(),Te=new ig(I),Ut=new y_,Qt=new U_(I,te,mt,Ut,_e,dt,Te),w=new jm(L),x=new ef(I),yt=new Gm(I,x),B=new eg(I,x,Te,yt),nt=new rg(I,B,x,yt,Te),R=new sg(I,_e,Qt),J=new Qm(Ut),Y=new v_(L,w,te,_e,yt,J),ct=new k_(L,Ut),ut=new S_,X=new L_(te),Pt=new km(L,w,mt,nt,m,o),ft=new D_(L,nt,_e),bt=new G_(I,Te,_e,mt),Z=new Vm(I,te,Te),st=new ng(I,te,Te),Te.programs=Y.programs,L.capabilities=_e,L.extensions=te,L.properties=Ut,L.renderLists=ut,L.shadowMap=ft,L.state=mt,L.info=Te}M!==dn&&(C=new og(M,e.width,e.height,l,s,r));let it=new Vc(L,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=te.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=te.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(y){y===void 0||y===lt||(lt=y,this.setSize(Tt,Gt,!1))},this.getSize=function(y){return y.set(Tt,Gt)},this.setSize=function(y,D,W=!0){if(it.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=y,Gt=D,e.width=Math.floor(y*lt),e.height=Math.floor(D*lt),W===!0&&(e.style.width=y+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Tt*lt,Gt*lt).floor()},this.setDrawingBufferSize=function(y,D,W){Tt=y,Gt=D,lt=W,e.width=Math.floor(y*W),e.height=Math.floor(D*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(M===dn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(gt)},this.getViewport=function(y){return y.copy(It)},this.setViewport=function(y,D,W,V){y.isVector4?It.set(y.x,y.y,y.z,y.w):It.set(y,D,W,V),mt.viewport(gt.copy(It).multiplyScalar(he()).round())},this.getScissor=function(y){return y.copy(ne)},this.setScissor=function(y,D,W,V){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,D,W,V),mt.scissor(wt.copy(ne).multiplyScalar(he()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(y){mt.setScissorTest(oe=y)},this.setOpaqueSort=function(y){pt=y},this.setTransparentSort=function(y){kt=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,W=!0){let V=0;if(y){let H=!1;if(K!==null){let Mt=K.texture.format;H=g.has(Mt)}if(H){let Mt=K.texture.type,Ft=_.has(Mt),St=Pt.getClearColor(),Rt=Pt.getClearAlpha(),Vt=St.r,jt=St.g,ue=St.b;Ft?(S[0]=Vt,S[1]=jt,S[2]=ue,S[3]=Rt,I.clearBufferuiv(I.COLOR,0,S)):(T[0]=Vt,T[1]=jt,T[2]=ue,T[3]=Rt,I.clearBufferiv(I.COLOR,0,T))}else V|=I.COLOR_BUFFER_BIT}D&&(V|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),C!==null&&C.dispose(),Pt.dispose(),ut.dispose(),X.dispose(),Qt.dispose(),Ut.dispose(),w.dispose(),nt.dispose(),B.dispose(),yt.dispose(),bt.dispose(),Y.dispose(),it.dispose(),it.removeEventListener("sessionstart",Qs),it.removeEventListener("sessionend",P),et.stop()};function $t(y){y.preventDefault(),Tc("WebGLRenderer: Context Lost."),F=!0}function Bt(){Tc("WebGLRenderer: Context Restored."),F=!1;let y=Te.autoReset,D=ft.enabled,W=ft.autoUpdate,V=ft.needsUpdate,H=ft.type;Wt(),Te.autoReset=y,ft.enabled=D,ft.autoUpdate=W,ft.needsUpdate=V,ft.type=H}function Et(y){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function se(y){let D=y.target;D.removeEventListener("dispose",se),Re(D)}function Re(y){_n(y),Ut.remove(y)}function _n(y){let D=Ut.get(y).programs;D!==void 0&&(D.forEach(function(W){Y.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&Y.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,W,V,H,Mt){D===null&&(D=ie);let Ft=H.isMesh&&H.matrixWorld.determinantAffine()<0,St=hl(y,D,W,V,H);mt.setMaterial(V,Ft);let Rt=W.index,Vt=1;if(V.wireframe===!0){if(Rt=B.getWireframeAttribute(W),Rt===void 0)return;Vt=2}let jt=W.drawRange,ue=W.attributes.position,zt=jt.start*Vt,ce=(jt.start+jt.count)*Vt;Mt!==null&&(zt=Math.max(zt,Mt.start*Vt),ce=Math.min(ce,(Mt.start+Mt.count)*Vt)),Rt!==null?(zt=Math.max(zt,0),ce=Math.min(ce,Rt.count)):ue!=null&&(zt=Math.max(zt,0),ce=Math.min(ce,ue.count));let Ne=ce-zt;if(Ne<0||Ne===1/0)return;yt.setup(H,V,St,W,Rt);let Se,ve=Z;if(Rt!==null&&(Se=x.get(Rt),ve=st,ve.setIndex(Se)),H.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*he()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(H.isLine){let Je=V.linewidth;Je===void 0&&(Je=1),mt.setLineWidth(Je*he()),H.isLineSegments?ve.setMode(I.LINES):H.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else H.isPoints?ve.setMode(I.POINTS):H.isSprite&&ve.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Je=H._multiDrawStarts,Ot=H._multiDrawCounts,an=H._multiDrawCount,me=Rt?x.get(Rt).bytesPerElement:1,Di=Ut.get(V).currentProgram.getUniforms();for(let $e=0;$e<an;$e++)Di.setValue(I,"_gl_DrawID",$e),ve.render(Je[$e]/me,Ot[$e])}else if(H.isInstancedMesh)ve.renderInstances(zt,Ne,H.count);else if(W.isInstancedBufferGeometry){let Je=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ot=Math.min(W.instanceCount,Je);ve.renderInstances(zt,Ne,Ot)}else ve.render(zt,Ne)};function Hs(y,D,W,V){k!==null&&y.isNodeMaterial&&k.setObject(V,y),ot===!0&&J.setState(y,W,!1),y.transparent===!0&&y.side===Ln&&y.forceSinglePass===!1?(y.side=ln,y.needsUpdate=!0,Ce(y,D,V),y.side=Ai,y.needsUpdate=!0,Ce(y,D,V),y.side=Ln):Ce(y,D,V)}this.compile=function(y,D,W=null){W===null&&(W=y),k!==null&&k.renderStart(y,D,W),E=X.get(W),E.init(D),v.push(E),W.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),y!==W&&y.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Lt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Lt),ot===!0&&J.setGlobalState(this.clippingPlanes,D),k!==null&&ft.render(E.state.shadowsArray,W,D);let V=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Mt=H.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){let St=Mt[Ft];Hs(St,W,D,H),V.add(St)}else Hs(Mt,W,D,H),V.add(Mt)}),E=v.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(y,D,W=null){let V=this.compile(y,D,W);return new Promise(H=>{function Mt(){if(V.forEach(function(Ft){let Rt=Ut.get(Ft).currentProgram;(Rt===void 0||Rt.isReady())&&V.delete(Ft)}),V.size===0){H(y);return}setTimeout(Mt,10)}te.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let pi=null;function ts(y){pi&&pi(y)}function Qs(){et.stop()}function P(){et.start()}let et=new ju;et.setAnimationLoop(ts),typeof self<"u"&&et.setContext(self),this.setAnimationLoop=function(y){pi=y,it.setAnimationLoop(y),y===null?et.stop():et.start()},it.addEventListener("sessionstart",Qs),it.addEventListener("sessionend",P),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(y,D);let W=it.enabled===!0&&it.isPresenting===!0,V=C!==null&&(K===null||W)&&C.begin(L,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,D,K),E=X.get(y,v.length),E.init(D),E.state.textureUnits=Qt.getTextureUnits(),v.push(E),xt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?_t.setFromArrayCamera(D):tt.setFromProjectionMatrix(xt,wn,D.reversedDepth),Lt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Lt),A=ut.get(y,p.length),A.init(),p.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Ft=L.xr.getDepthSensingMesh();Ft!==null&&at(Ft,D,-1/0,L.sortObjects)}at(y,D,0,L.sortObjects),A.finish(),k!==null&&k.updateLights(E.state.lightsArray),L.sortObjects===!0&&A.sort(pt,kt),re=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,re&&Pt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ot===!0&&J.beginShadows();let H=E.state.shadowsArray;if(ft.render(H,y,D),ot===!0&&J.endShadows(),(V&&C.hasRenderPass())===!1){let Ft=A.opaque,St=A.transmissive;if(E.setupLights(),D.isArrayCamera){let Rt=D.cameras;if(St.length>0)for(let Vt=0,jt=Rt.length;Vt<jt;Vt++){let ue=Rt[Vt];Ct(Ft,St,y,ue)}re&&Pt.render(y);for(let Vt=0,jt=Rt.length;Vt<jt;Vt++){let ue=Rt[Vt];Dt(A,y,ue,ue.viewport)}}else St.length>0&&Ct(Ft,St,y,D),re&&Pt.render(y),Dt(A,y,D)}K!==null&&O===0&&(Qt.updateMultisampleRenderTarget(K),Qt.updateRenderTargetMipmap(K)),V&&C.end(L),y.isScene===!0&&y.onAfterRender(L,y,D),yt.resetDefaultState(),z=-1,j=null,v.pop(),v.length>0?(E=v[v.length-1],Qt.setTextureUnits(E.state.textureUnits),ot===!0&&J.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,k!==null&&k.renderEnd()};function at(y,D,W,V){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Ft=D.isArrayCamera?_t:tt;if(!y.frustumCulled||y.intersectsFrustum(Ft)){V&&Nt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xt);let St=nt.update(y),Rt=y.material;Rt.visible&&A.push(y,St,Rt,W,Nt.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Ft=D.isArrayCamera?_t:tt;if(!y.frustumCulled||y.intersectsFrustum(Ft)){let St=nt.update(y),Rt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Nt.copy(y.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Nt.copy(St.boundingSphere.center)),Nt.applyMatrix4(y.matrixWorld).applyMatrix4(xt)),Array.isArray(Rt)){let Vt=St.groups;for(let jt=0,ue=Vt.length;jt<ue;jt++){let zt=Vt[jt],ce=Rt[zt.materialIndex];ce&&ce.visible&&A.push(y,St,ce,W,Nt.z,zt,D)}}else Rt.visible&&A.push(y,St,Rt,W,Nt.z,null,D)}}}let Mt=y.children;for(let Ft=0,St=Mt.length;Ft<St;Ft++)at(Mt[Ft],D,W,V)}function Dt(y,D,W,V){let{opaque:H,transmissive:Mt,transparent:Ft}=y;E.setupLightsView(W),ot===!0&&J.setGlobalState(L.clippingPlanes,W),V&&mt.viewport(gt.copy(V)),H.length>0&&Kt(H,D,W),Mt.length>0&&Kt(Mt,D,W),Ft.length>0&&Kt(Ft,D,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ct(y,D,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let zt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Xe(1,1,{generateMipmaps:!0,type:zt?bn:dn,minFilter:Yi,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[V.id],Ft=V.viewport||gt;Mt.setSize(Ft.z*L.transmissionResolutionScale,Ft.w*L.transmissionResolutionScale);let St=L.getRenderTarget(),Rt=L.getActiveCubeFace(),Vt=L.getActiveMipmapLevel();L.setRenderTarget(Mt),L.getClearColor(q),vt=L.getClearAlpha(),vt<1&&L.setClearColor(16777215,.5),L.clear(),re&&Pt.render(W);let jt=L.toneMapping;L.toneMapping=Rn;let ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),ot===!0&&J.setGlobalState(L.clippingPlanes,V),Kt(y,W,V),Qt.updateMultisampleRenderTarget(Mt),Qt.updateRenderTargetMipmap(Mt),te.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ce=0,Ne=D.length;ce<Ne;ce++){let Se=D[ce],{object:ve,geometry:Je,material:Ot,group:an}=Se;if(Ot.side===Ln&&ve.layers.test(V.layers)){let me=Ot.side;Ot.side=ln,Ot.needsUpdate=!0,Me(ve,W,V,Je,Ot,an),Ot.side=me,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(Qt.updateMultisampleRenderTarget(Mt),Qt.updateRenderTargetMipmap(Mt))}L.setRenderTarget(St,Rt,Vt),L.setClearColor(q,vt),ue!==void 0&&(V.viewport=ue),L.toneMapping=jt}function Kt(y,D,W){let V=D.isScene===!0?D.overrideMaterial:null;for(let H=0,Mt=y.length;H<Mt;H++){let Ft=y[H],{object:St,geometry:Rt,group:Vt}=Ft,jt=Ft.material;jt.allowOverride===!0&&V!==null&&(jt=V),St.layers.test(W.layers)&&Me(St,D,W,Rt,jt,Vt)}}function Me(y,D,W,V,H,Mt){k!==null&&H.isNodeMaterial&&k.setObject(y,H),y.onBeforeRender(L,D,W,V,H,Mt),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(L,D,W,V,y,Mt),H.transparent===!0&&H.side===Ln&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,L.renderBufferDirect(W,D,V,H,y,Mt),H.side=Ai,H.needsUpdate=!0,L.renderBufferDirect(W,D,V,H,y,Mt),H.side=Ln):L.renderBufferDirect(W,D,V,H,y,Mt),y.onAfterRender(L,D,W,V,H,Mt)}function fe(y){let D=0;for(let W of y)W.texture!==null&&D++;return D}function Ce(y,D,W){D.isScene!==!0&&(D=ie);let V=Ut.get(y),H=E.state.lights,Mt=E.state.shadowsArray,Ft=H.state.version,St=Y.getParameters(y,H.state,Mt,D,W,E.state.lightProbeGridArray),Rt=Y.getProgramCacheKey(St),Vt=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let jt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=w.get(y.envMap||V.environment,jt),V.envMapRotation=V.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Vt===void 0&&(y.addEventListener("dispose",se),Vt=new Map,V.programs=Vt,V.programVariants=new Map);let ue=Vt.get(Rt);if(ue!==void 0){if(V.currentProgram===ue&&V.lightsStateVersion===Ft)return es(y,St),ue}else St.uniforms=Y.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,W,St),y.onBeforeCompile(St,L),ue=Y.acquireProgram(St,Rt),Vt.set(Rt,ue),V.uniforms=St.uniforms;let zt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(zt.clippingPlanes=J.uniform),es(y,St),V.needsLights=dl(y),V.lightsStateVersion=Ft,V.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.sunLights.value=H.state.sun,zt.sunLightShadows.value=H.state.sunShadow,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.sunShadowMatrix.value=H.state.sunShadowMatrix,zt.sunShadowCascade.value=H.state.sunShadowCascade,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=fe(E.state.lightProbeGridArray),V.currentProgram=ue,V.uniformsList=null,ue}function Cn(y,D,W,V,H){let Mt=Ut.get(y),Ft=Mt.currentProgram.id+","+V+","+H,St=Mt.programVariants.get(Ft);return St===void 0?(St=Ce(y,D,W),Mt.programVariants.set(Ft,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=V,Mt.toneMapping=H),St}function kn(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Fs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function es(y,D){let W=Ut.get(y);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function hl(y,D,W,V,H){D.isScene!==!0&&(D=ie),Qt.resetTextureUnits();let Mt=D.fog,Ft=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,St=K===null?L.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:de.workingColorSpace,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Vt=w.get(V.envMap||Ft,Rt),jt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ue=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Ne=!!W.morphAttributes.color,Se=Rn;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Se=L.toneMapping);let ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Je=ve!==void 0?ve.length:0,Ot=Ut.get(V),an=E.state.lights;if(ot===!0&&(Lt===!0||y!==j)){let we=y===j&&V.id===z;J.setState(V,y,we)}let me=!1,Di=!1;V.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==an.state.version||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==Vt||V.fog===!0&&Ot.fog!==Mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==J.numPlanes||Ot.numIntersection!==J.numIntersection)||Ot.vertexAlphas!==jt||Ot.vertexTangents!==ue||Ot.morphTargets!==zt||Ot.morphNormals!==ce||Ot.morphColors!==Ne||Ot.morphTargetsCount!==Je||Ot.numLightProbeGrids!==fe(E.state.lightProbeGridArray)?me=!0:(Ot.outputColorSpace!==St||Ot.toneMapping!==Se)&&(Di=!0):(me=!0,Ot.__version=V.version);let $e=Ot.currentProgram;(me===!0||Di===!0)&&($e=Di===!0?Cn(V,D,H,St,Se):Ce(V,D,H),k&&V.isNodeMaterial&&k.onUpdateProgram(V,$e,Ot));let Xr=!1,mi=!1,Ni=!1,pe=$e.getUniforms(),Ve=Ot.uniforms;if(mt.useProgram($e.program)&&(Xr=!0,mi=!0,Ni=!0),V.id!==z&&(z=V.id,mi=!0),Xr||j!==y){mt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),pe.setValue(I,"projectionMatrix",y.projectionMatrix),pe.setValue(I,"viewMatrix",y.matrixWorldInverse);let ze=pe.map.cameraPosition;ze!==void 0&&ze.setValue(I,Ht.setFromMatrixPosition(y.matrixWorld)),_e.logarithmicDepthBuffer&&pe.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,mi=!0,Ni=!0)}if(Ot.needsLights&&(an.state.sunShadowMap.length>0&&pe.setValue(I,"sunShadowMap",an.state.sunShadowMap,Qt),an.state.directionalShadowMap.length>0&&pe.setValue(I,"directionalShadowMap",an.state.directionalShadowMap,Qt),an.state.spotShadowMap.length>0&&pe.setValue(I,"spotShadowMap",an.state.spotShadowMap,Qt),an.state.pointShadowMap.length>0&&pe.setValue(I,"pointShadowMap",an.state.pointShadowMap,Qt)),H.isSkinnedMesh){pe.setOptional(I,H,"bindMatrix"),pe.setOptional(I,H,"bindMatrixInverse");let we=H.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),pe.setValue(I,"boneTexture",we.boneTexture,Qt))}H.isBatchedMesh&&(pe.setOptional(I,H,"batchingTexture"),pe.setValue(I,"batchingTexture",H._matricesTexture,Qt),pe.setOptional(I,H,"batchingIdTexture"),pe.setValue(I,"batchingIdTexture",H._indirectTexture,Qt),pe.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&pe.setValue(I,"batchingColorTexture",H._colorsTexture,Qt));let In=W.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&R.update(H,W,$e),(mi||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,pe.setValue(I,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Ve.envMapIntensity.value=D.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=H_()),mi){if(pe.setValue(I,"toneMappingExposure",L.toneMappingExposure),Ot.needsLights&&ul(Ve,Ni),Mt&&V.fog===!0&&ct.refreshFogUniforms(Ve,Mt),ct.refreshMaterialUniforms(Ve,V,lt,Gt,E.state.transmissionRenderTarget[y.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let we=b,ze=0;for(let Gn of E.state.lightProbeGridArray)Gn.texture!==null&&(we.textures[ze]=Gn.texture,we.min[ze]=Gn.boundingBox.min,we.max[ze]=Gn.boundingBox.max,we.resolution[ze]=Gn.resolution,we.intensity[ze]=Gn.intensity,ze++);for(let Gn in we)we[Gn].length=ze;Ve.probesSH.value=we.textures,Ve.probesMin.value=we.min,Ve.probesMax.value=we.max,Ve.probesResolution.value=we.resolution,Ve.probesIntensity.value=we.intensity}Fs.upload(I,kn(Ot),Ve,Qt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fs.upload(I,kn(Ot),Ve,Qt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(I,"center",H.center),pe.setValue(I,"modelViewMatrix",H.modelViewMatrix),pe.setValue(I,"normalMatrix",H.normalMatrix),pe.setValue(I,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let we=V.uniformsGroups;for(let ze=0,Gn=we.length;ze<Gn;ze++){let rh=we[ze];bt.update(rh,$e),bt.bind(rh,$e)}}return $e}function ul(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function dl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,D,W){let V=Ut.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=D,Ut.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let W=Ut.get(y);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,W=0){K=y,$=D,O=W;let V=null,H=!1,Mt=!1;if(y){let St=Ut.get(y);if(St.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(I.FRAMEBUFFER,St.__webglFramebuffer),gt.copy(y.viewport),wt.copy(y.scissor),Zt=y.scissorTest,mt.viewport(gt),mt.scissor(wt),mt.setScissorTest(Zt),z=-1;return}else if(St.__webglFramebuffer===void 0)Qt.setupRenderTarget(y);else if(St.__hasExternalTextures)Qt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let jt=y.depthTexture;if(St.__boundDepthTexture!==jt){if(jt!==null&&Ut.has(jt)&&(y.width!==jt.image.width||y.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(y)}}let Rt=y.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);let Vt=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Vt[D])?V=Vt[D][W]:V=Vt[D],H=!0):y.samples>0&&Qt.useMultisampledRTT(y)===!1?V=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[W]:V=Vt,gt.copy(y.viewport),wt.copy(y.scissor),Zt=y.scissorTest}else gt.copy(It).multiplyScalar(lt).round(),wt.copy(ne).multiplyScalar(lt).round(),Zt=oe;if(W!==0&&(V=U),mt.bindFramebuffer(I.FRAMEBUFFER,V)&&mt.drawBuffers(y,V),mt.viewport(gt),mt.scissor(wt),mt.setScissorTest(Zt),H){let St=Ut.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,W)}else if(Mt){let St=D;for(let Rt=0;Rt<y.textures.length;Rt++){let Vt=Ut.get(y.textures[Rt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,W,St)}}else if(y!==null&&W!==0){let St=Ut.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,St.__webglTexture,W)}z=-1};function Wr(y){let D=Ut.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=_e.textureFormatReadable(y.format),D.__typeReadable=_e.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,W,V,H,Mt,Ft,St=0){if(!(y&&y.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Vt=mt.getBoundFramebuffer(I.READ_FRAMEBUFFER);mt.bindFramebuffer(I.READ_FRAMEBUFFER,Rt);try{let jt=y.textures[St],ue=jt.format,zt=jt.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St);let ce=Wr(jt);if(ce.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-V&&W>=0&&W<=y.height-H&&I.readPixels(D,W,V,H,dt.convert(ue),dt.convert(zt),Mt)}finally{mt.bindFramebuffer(I.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(y,D,W,V,H,Mt,Ft,St=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(D>=0&&D<=y.width-V&&W>=0&&W<=y.height-H){let Vt=mt.getBoundFramebuffer(I.READ_FRAMEBUFFER);mt.bindFramebuffer(I.READ_FRAMEBUFFER,Rt);let jt=y.textures[St],ue=jt.format,zt=jt.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St);let ce=Wr(jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ne),I.bufferData(I.PIXEL_PACK_BUFFER,Mt.byteLength,I.STREAM_READ),I.readPixels(D,W,V,H,dt.convert(ue),dt.convert(zt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(I.READ_FRAMEBUFFER,Vt);let Se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Su(I,Se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ne),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Mt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ne),I.deleteSync(Se),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,W=0){let V=Math.pow(2,-W),H=Math.floor(y.image.width*V),Mt=Math.floor(y.image.height*V),Ft=D!==null?D.x:0,St=D!==null?D.y:0;Qt.setTexture2D(y,0),mt.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Ft,St,H,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(y,D,W=null,V=null,H=0,Mt=0){let Ft,St,Rt,Vt,jt,ue,zt,ce,Ne,Se=y.isCompressedTexture?y.mipmaps[Mt]:y.image;if(W!==null)Ft=W.max.x-W.min.x,St=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Vt=W.min.x,jt=W.min.y,ue=W.isBox3?W.min.z:0;else{let pe=Math.pow(2,-H);Ft=Math.floor(y.width*pe),St=Math.floor(y.height*pe),y.isDataArrayTexture?Rt=Se.depth:y.isData3DTexture?Rt=Math.floor(Se.depth*pe):Rt=1,Vt=0,jt=0,ue=0}V!==null?(zt=V.x,ce=V.y,Ne=V.z):(zt=0,ce=0,Ne=0);let ve=dt.convert(D.format),Je=dt.convert(D.type),Ot;D.isData3DTexture?(Qt.setTexture3D(D,0),Ot=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qt.setTexture2DArray(D,0),Ot=I.TEXTURE_2D_ARRAY):(Qt.setTexture2D(D,0),Ot=I.TEXTURE_2D),mt.activeTexture(I.TEXTURE0),mt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let an=mt.getParameter(I.UNPACK_ROW_LENGTH),me=mt.getParameter(I.UNPACK_IMAGE_HEIGHT),Di=mt.getParameter(I.UNPACK_SKIP_PIXELS),$e=mt.getParameter(I.UNPACK_SKIP_ROWS),Xr=mt.getParameter(I.UNPACK_SKIP_IMAGES);mt.pixelStorei(I.UNPACK_ROW_LENGTH,Se.width),mt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se.height),mt.pixelStorei(I.UNPACK_SKIP_PIXELS,Vt),mt.pixelStorei(I.UNPACK_SKIP_ROWS,jt),mt.pixelStorei(I.UNPACK_SKIP_IMAGES,ue);let mi=y.isDataArrayTexture||y.isData3DTexture,Ni=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let pe=Ut.get(y),Ve=Ut.get(D),In=Ut.get(pe.__renderTarget),we=Ut.get(Ve.__renderTarget);mt.bindFramebuffer(I.READ_FRAMEBUFFER,In.__webglFramebuffer),mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ze=0;ze<Rt;ze++)mi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,H,ue+ze),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,Mt,Ne+ze)),I.blitFramebuffer(Vt,jt,Vt+Ft,jt+St,zt,ce,zt+Ft,ce+St,I.DEPTH_BUFFER_BIT,I.NEAREST);mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ut.has(y)){let pe=Ut.get(y),Ve=Ut.get(D);mt.bindFramebuffer(I.READ_FRAMEBUFFER,G),mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Q);for(let In=0;In<Rt;In++)mi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.__webglTexture,H,ue+In):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pe.__webglTexture,H),Ni?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,Mt,Ne+In):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,Mt),H!==0?I.blitFramebuffer(Vt,jt,Vt+Ft,jt+St,zt,ce,zt+Ft,ce+St,I.COLOR_BUFFER_BIT,I.NEAREST):Ni?I.copyTexSubImage3D(Ot,Mt,zt,ce,Ne+In,Vt,jt,Ft,St):I.copyTexSubImage2D(Ot,Mt,zt,ce,Vt,jt,Ft,St);mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ni?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(Ot,Mt,zt,ce,Ne,Ft,St,Rt,ve,Je,Se.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Ot,Mt,zt,ce,Ne,Se.width,Se.height,Rt,ve,Se.data):I.texSubImage3D(Ot,Mt,zt,ce,Ne,Ft,St,Rt,ve,Je,Se):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Mt,zt,ce,Ft,St,ve,Je,Se.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Mt,zt,ce,Se.width,Se.height,ve,Se.data):I.texSubImage2D(I.TEXTURE_2D,Mt,zt,ce,Ft,St,ve,Je,Se);mt.pixelStorei(I.UNPACK_ROW_LENGTH,an),mt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me),mt.pixelStorei(I.UNPACK_SKIP_PIXELS,Di),mt.pixelStorei(I.UNPACK_SKIP_ROWS,$e),mt.pixelStorei(I.UNPACK_SKIP_IMAGES,Xr),Mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(Ot),mt.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&Qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Qt.setTextureCube(y,0):y.isData3DTexture?Qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Qt.setTexture2DArray(y,0):Qt.setTexture2D(y,0),mt.unbindTexture()},this.resetState=function(){$=0,O=0,K=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function u0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new qe;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}o.setIndex(d)}for(let h in r){let d=h0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][u]);let m=h0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(m)}}}return o}function h0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?fn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new He(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=o/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let M=h.getComponent(u,m);l.setComponent(u+d,m,M)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Q_=new Float64Array(1),Ey=new Int32Array(Q_.buffer);var jo={"0":{w:.917,d:[["M",.459,-.01],["Q",.244,-.01,.142,.089],["Q",.04,.188,.04,.364],["L",.04,.364],["Q",.04,.539,.143,.638],["Q",.245,.736,.459,.736],["L",.459,.736],["Q",.673,.736,.775,.638],["Q",.877,.539,.877,.364],["L",.877,.364],["Q",.877,.188,.775,.089],["Q",.673,-.01,.459,-.01],["L",.459,-.01],["Z"],["M",.46,.165],["Q",.552,.165,.594,.222],["Q",.636,.278,.636,.364],["L",.636,.364],["Q",.636,.449,.594,.505],["Q",.552,.562,.46,.562],["L",.46,.562],["Q",.365,.562,.323,.505],["Q",.28,.449,.28,.364],["L",.28,.364],["Q",.28,.279,.323,.222],["Q",.365,.165,.46,.165],["L",.46,.165],["Z"]]},"1":{w:.588,d:[["M",.442,.736],["L",.442,.185],["Q",.532,.187,.575,.189],["L",.575,.189],["L",.575,0],["L",.046,0],["L",.046,.189],["Q",.154,.185,.209,.185],["L",.209,.185],["L",.209,.53],["Q",.173,.451,.062,.428],["L",.062,.428],["Q",.059,.546,.04,.643],["L",.04,.643],["Q",.12,.654,.152,.671],["Q",.183,.687,.201,.707],["Q",.218,.727,.224,.734],["L",.224,.734],["L",.224,.736],["L",.442,.736],["Z"]]},"2":{w:.835,d:[["M",.291,.175],["Q",.616,.193,.795,.215],["L",.795,.215],["Q",.778,.163,.769,.105],["Q",.76,.047,.76,0],["L",.76,0],["L",.045,0],["L",.044,.021],["Q",.044,.119,.102,.191],["Q",.159,.263,.262,.324],["L",.262,.324],["Q",.292,.342,.356,.37],["L",.356,.37],["Q",.439,.406,.484,.434],["Q",.529,.461,.529,.488],["L",.529,.488],["Q",.529,.522,.501,.542],["Q",.473,.562,.414,.562],["L",.414,.562],["Q",.349,.562,.316,.529],["Q",.282,.496,.282,.445],["L",.282,.445],["Q",.282,.429,.285,.412],["L",.285,.412],["Q",.159,.428,.04,.434],["L",.04,.434],["Q",.04,.519,.085,.588],["Q",.129,.656,.219,.696],["Q",.308,.736,.438,.736],["L",.438,.736],["Q",.557,.736,.637,.704],["Q",.716,.671,.754,.622],["Q",.791,.572,.791,.52],["L",.791,.52],["Q",.791,.46,.765,.417],["Q",.738,.374,.689,.341],["Q",.639,.307,.556,.268],["L",.556,.268],["Q",.544,.262,.517,.255],["Q",.49,.247,.483,.245],["L",.483,.245],["Q",.412,.224,.37,.21],["Q",.328,.196,.291,.175],["L",.291,.175],["Z"]]},"3":{w:.881,d:[["M",.598,.368],["Q",.634,.375,.669,.375],["L",.669,.375],["Q",.73,.375,.769,.355],["Q",.807,.334,.824,.303],["Q",.841,.271,.841,.237],["L",.841,.237],["Q",.841,.158,.789,.103],["Q",.737,.047,.648,.019],["Q",.559,-.01,.45,-.01],["L",.45,-.01],["Q",.134,-.01,.041,.21],["L",.041,.21],["L",.097,.224],["Q",.159,.239,.203,.253],["Q",.246,.266,.279,.283],["L",.279,.283],["Q",.299,.233,.337,.212],["Q",.374,.19,.44,.19],["L",.44,.19],["Q",.51,.19,.554,.206],["Q",.598,.222,.598,.254],["L",.598,.254],["Q",.598,.271,.581,.28],["Q",.564,.289,.527,.293],["Q",.49,.296,.423,.296],["L",.423,.296],["L",.347,.296],["L",.347,.471],["L",.393,.471],["Q",.469,.471,.517,.478],["Q",.565,.484,.565,.506],["L",.565,.506],["Q",.565,.531,.54,.547],["Q",.514,.562,.46,.562],["L",.46,.562],["Q",.39,.562,.347,.533],["Q",.303,.504,.279,.449],["L",.279,.449],["Q",.172,.492,.051,.51],["L",.051,.51],["Q",.099,.618,.199,.677],["Q",.298,.736,.455,.736],["L",.455,.736],["Q",.557,.736,.639,.71],["Q",.72,.683,.767,.636],["Q",.813,.589,.813,.531],["L",.813,.531],["Q",.813,.497,.797,.471],["Q",.781,.444,.734,.419],["Q",.687,.393,.598,.368],["L",.598,.368],["Z"]]},"4":{w:.924,d:[["M",.748,.315],["L",.884,.315],["L",.884,.127],["L",.748,.127],["L",.748,0],["L",.509,0],["Q",.513,.042,.515,.127],["L",.515,.127],["L",.04,.127],["L",.04,.329],["Q",.273,.508,.456,.726],["L",.456,.726],["L",.748,.726],["L",.748,.315],["Z"],["M",.517,.315],["L",.52,.528],["Q",.451,.457,.401,.41],["Q",.351,.362,.288,.315],["L",.288,.315],["L",.517,.315],["Z"]]},"5":{w:.884,d:[["M",.498,.511],["Q",.612,.511,.69,.48],["Q",.767,.448,.806,.395],["Q",.844,.341,.844,.275],["L",.844,.275],["Q",.844,.125,.74,.058],["Q",.635,-.01,.46,-.01],["L",.46,-.01],["Q",.313,-.01,.202,.04],["Q",.09,.089,.04,.206],["L",.04,.206],["Q",.095,.214,.161,.232],["Q",.226,.25,.279,.269],["L",.279,.269],["Q",.3,.226,.338,.207],["Q",.376,.187,.44,.187],["L",.44,.187],["Q",.508,.187,.553,.209],["Q",.597,.231,.597,.27],["L",.597,.27],["Q",.597,.31,.558,.337],["Q",.519,.364,.439,.364],["L",.439,.364],["Q",.387,.364,.344,.346],["Q",.301,.327,.282,.293],["L",.282,.293],["L",.051,.293],["Q",.075,.396,.094,.515],["Q",.112,.634,.116,.726],["L",.116,.726],["L",.818,.726],["L",.818,.532],["Q",.707,.539,.609,.541],["Q",.51,.542,.333,.542],["L",.333,.542],["L",.323,.486],["Q",.399,.511,.498,.511],["L",.498,.511],["Z"]]},"6":{w:.856,d:[["M",.532,.496],["Q",.611,.496,.676,.464],["Q",.741,.431,.779,.376],["Q",.816,.321,.816,.258],["L",.816,.258],["Q",.816,.176,.764,.115],["Q",.712,.054,.623,.022],["Q",.534,-.01,.424,-.01],["L",.424,-.01],["Q",.312,-.01,.225,.035],["Q",.137,.079,.089,.158],["Q",.04,.237,.04,.338],["L",.04,.338],["Q",.04,.539,.152,.638],["Q",.263,.736,.452,.736],["L",.452,.736],["Q",.682,.736,.815,.62],["L",.815,.62],["Q",.755,.556,.705,.479],["L",.705,.479],["Q",.665,.509,.593,.528],["Q",.52,.546,.463,.546],["L",.463,.546],["Q",.376,.546,.317,.502],["Q",.258,.459,.245,.378],["L",.245,.378],["Q",.244,.373,.244,.364],["L",.244,.364],["Q",.292,.434,.371,.465],["Q",.449,.496,.532,.496],["L",.532,.496],["Z"],["M",.434,.18],["Q",.472,.18,.505,.191],["Q",.538,.201,.557,.22],["Q",.576,.238,.576,.259],["L",.576,.259],["Q",.576,.292,.535,.316],["Q",.493,.339,.434,.339],["L",.434,.339],["Q",.375,.339,.334,.316],["Q",.292,.292,.292,.259],["L",.292,.259],["Q",.292,.238,.311,.22],["Q",.33,.201,.363,.191],["Q",.396,.18,.434,.18],["L",.434,.18],["Z"]]},"7":{w:.777,d:[["M",.04,.529],["L",.04,.727],["L",.764,.727],["L",.764,.598],["Q",.568,.301,.461,0],["L",.461,0],["L",.191,0],["Q",.3,.271,.478,.539],["L",.478,.539],["Q",.201,.539,.04,.529],["L",.04,.529],["Z"]]},"8":{w:.876,d:[["M",.7,.392],["Q",.744,.376,.775,.347],["Q",.806,.318,.821,.284],["Q",.836,.249,.836,.219],["L",.836,.219],["Q",.836,.101,.732,.046],["Q",.627,-.01,.439,-.01],["L",.439,-.01],["Q",.25,-.01,.145,.046],["Q",.04,.101,.04,.219],["L",.04,.219],["Q",.04,.267,.075,.318],["Q",.109,.368,.171,.392],["L",.171,.392],["Q",.116,.418,.089,.45],["Q",.061,.481,.061,.534],["L",.061,.534],["Q",.061,.596,.104,.645],["Q",.147,.693,.233,.72],["Q",.318,.747,.439,.747],["L",.439,.747],["Q",.559,.747,.644,.72],["Q",.729,.693,.772,.645],["Q",.815,.596,.815,.534],["L",.815,.534],["Q",.815,.48,.787,.449],["Q",.758,.418,.7,.392],["L",.7,.392],["Z"],["M",.441,.451],["Q",.499,.451,.538,.471],["Q",.576,.491,.576,.524],["L",.576,.524],["Q",.576,.557,.537,.577],["Q",.498,.596,.441,.596],["L",.441,.596],["Q",.383,.596,.344,.577],["Q",.305,.557,.305,.524],["L",.305,.524],["Q",.305,.49,.344,.471],["Q",.383,.451,.441,.451],["L",.441,.451],["Z"],["M",.441,.171],["Q",.499,.171,.538,.191],["Q",.576,.211,.576,.244],["L",.576,.244],["Q",.576,.277,.537,.297],["Q",.498,.316,.441,.316],["L",.441,.316],["Q",.383,.316,.344,.297],["Q",.305,.277,.305,.244],["L",.305,.244],["Q",.305,.21,.344,.191],["Q",.383,.171,.441,.171],["L",.441,.171],["Z"]]},"9":{w:.856,d:[["M",.432,.736],["Q",.544,.736,.632,.692],["Q",.719,.647,.768,.568],["Q",.816,.489,.816,.388],["L",.816,.388],["Q",.816,.187,.705,.089],["Q",.593,-.01,.404,-.01],["L",.404,-.01],["Q",.174,-.01,.041,.106],["L",.041,.106],["Q",.101,.17,.151,.247],["L",.151,.247],["Q",.19,.215,.262,.198],["Q",.334,.18,.393,.18],["L",.393,.18],["Q",.48,.18,.539,.224],["Q",.598,.267,.611,.348],["L",.611,.348],["Q",.612,.353,.612,.362],["L",.612,.362],["Q",.564,.292,.485,.26],["Q",.406,.227,.324,.227],["L",.324,.227],["Q",.244,.227,.179,.256],["Q",.114,.285,.077,.336],["Q",.04,.386,.04,.449],["L",.04,.449],["Q",.04,.54,.092,.605],["Q",.143,.67,.232,.703],["Q",.321,.736,.432,.736],["L",.432,.736],["Z"],["M",.422,.384],["Q",.46,.384,.493,.396],["Q",.525,.407,.545,.426],["Q",.564,.445,.564,.467],["L",.564,.467],["Q",.564,.501,.523,.525],["Q",.481,.549,.422,.549],["L",.422,.549],["Q",.363,.549,.322,.525],["Q",.28,.501,.28,.467],["L",.28,.467],["Q",.28,.432,.322,.408],["Q",.363,.384,.422,.384],["L",.422,.384],["Z"]]},A:{w:.943,d:[["M",.93,0],["L",.671,0],["Q",.652,.057,.62,.143],["L",.62,.143],["L",.301,.143],["L",.251,0],["L",0,0],["L",.28,.726],["L",.648,.726],["L",.93,0],["Z"],["M",.358,.299],["L",.563,.299],["Q",.525,.404,.485,.509],["L",.485,.509],["L",.461,.574],["Q",.426,.483,.358,.299],["L",.358,.299],["Z"]]},B:{w:.894,d:[["M",.626,.361],["Q",.854,.361,.854,.216],["L",.854,.216],["Q",.854,.148,.823,.101],["Q",.792,.053,.712,.027],["Q",.632,0,.49,0],["L",.49,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.275,.726],["L",.275,.725],["L",.488,.725],["Q",.612,.725,.684,.705],["Q",.755,.684,.785,.645],["Q",.814,.606,.814,.546],["L",.814,.546],["Q",.814,.485,.772,.438],["Q",.729,.39,.626,.361],["L",.626,.361],["Z"],["M",.467,.543],["L",.275,.543],["L",.275,.45],["L",.467,.45],["Q",.529,.45,.554,.461],["Q",.578,.472,.578,.501],["L",.578,.501],["Q",.578,.524,.553,.534],["Q",.527,.543,.467,.543],["L",.467,.543],["Z"],["M",.275,.183],["L",.467,.183],["Q",.519,.183,.547,.188],["Q",.574,.192,.586,.204],["Q",.598,.215,.598,.235],["L",.598,.235],["Q",.598,.261,.57,.273],["Q",.541,.284,.467,.284],["L",.467,.284],["L",.275,.284],["L",.275,.183],["Z"]]},C:{w:.943,d:[["M",.48,-.01],["Q",.254,-.01,.147,.086],["Q",.04,.182,.04,.36],["L",.04,.36],["Q",.04,.539,.147,.643],["Q",.254,.747,.48,.747],["L",.48,.747],["Q",.796,.747,.903,.53],["L",.903,.53],["Q",.813,.499,.692,.437],["L",.692,.437],["Q",.663,.493,.601,.52],["Q",.538,.547,.473,.547],["L",.473,.547],["Q",.377,.547,.33,.497],["Q",.283,.446,.283,.372],["L",.283,.372],["Q",.283,.292,.334,.242],["Q",.384,.191,.488,.191],["L",.488,.191],["Q",.571,.191,.62,.219],["Q",.669,.246,.692,.306],["L",.692,.306],["Q",.774,.262,.902,.207],["L",.902,.207],["Q",.852,.086,.735,.038],["Q",.618,-.01,.48,-.01],["L",.48,-.01],["Z"]]},D:{w:.893,d:[["M",.36,.737],["Q",.548,.737,.657,.692],["Q",.766,.646,.81,.566],["Q",.853,.485,.853,.368],["L",.853,.368],["Q",.853,.257,.803,.174],["Q",.753,.091,.653,.046],["Q",.553,0,.407,0],["L",.407,0],["Q",.318,0,.226,0],["Q",.134,0,.04,.001],["L",.04,.001],["Q",.048,.198,.048,.368],["L",.048,.368],["Q",.048,.54,.04,.727],["L",.04,.727],["Q",.159,.737,.36,.737],["L",.36,.737],["Z"],["M",.29,.199],["L",.435,.199],["Q",.528,.199,.559,.244],["Q",.59,.289,.59,.368],["L",.59,.368],["Q",.59,.444,.558,.491],["Q",.525,.538,.435,.538],["L",.435,.538],["Q",.338,.538,.29,.532],["L",.29,.532],["L",.29,.199],["Z"]]},E:{w:.867,d:[["M",.276,.287],["L",.276,.183],["Q",.656,.185,.827,.194],["L",.827,.194],["Q",.82,.153,.819,.11],["Q",.817,.066,.817,0],["L",.817,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.817,.726],["L",.817,.545],["L",.276,.545],["L",.276,.449],["Q",.324,.448,.418,.448],["L",.418,.448],["Q",.577,.448,.747,.454],["L",.747,.454],["L",.747,.282],["Q",.577,.288,.418,.288],["L",.418,.288],["Q",.324,.288,.276,.287],["L",.276,.287],["Z"]]},F:{w:.86,d:[["M",.82,.726],["L",.82,.539],["L",.276,.539],["L",.276,.434],["Q",.327,.433,.429,.433],["L",.429,.433],["Q",.605,.433,.787,.439],["L",.787,.439],["L",.787,.243],["Q",.605,.25,.403,.25],["L",.403,.25],["Q",.319,.25,.276,.249],["L",.276,.249],["L",.276,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.82,.726],["Z"]]},G:{w:.919,d:[["M",.452,.252],["L",.452,.414],["L",.879,.414],["L",.879,0],["L",.703,0],["L",.682,.177],["Q",.652,.082,.575,.036],["Q",.498,-.01,.387,-.01],["L",.387,-.01],["Q",.286,-.01,.208,.035],["Q",.129,.08,.085,.164],["Q",.04,.248,.04,.36],["L",.04,.36],["Q",.04,.539,.147,.643],["Q",.254,.747,.48,.747],["L",.48,.747],["Q",.609,.747,.708,.705],["Q",.806,.663,.875,.575],["L",.875,.575],["Q",.83,.552,.699,.483],["L",.699,.483],["L",.674,.469],["Q",.635,.508,.583,.528],["Q",.531,.547,.473,.547],["L",.473,.547],["Q",.377,.547,.33,.497],["Q",.283,.446,.283,.372],["L",.283,.372],["Q",.283,.292,.334,.243],["Q",.384,.194,.488,.194],["L",.488,.194],["Q",.533,.194,.576,.207],["Q",.618,.22,.647,.252],["L",.647,.252],["L",.452,.252],["Z"]]},H:{w:.918,d:[["M",.643,.726],["L",.878,.726],["Q",.871,.557,.871,.363],["L",.871,.363],["Q",.871,.169,.878,0],["L",.878,0],["L",.643,0],["L",.643,.272],["L",.275,.272],["L",.275,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.275,.726],["L",.275,.454],["L",.643,.454],["L",.643,.726],["Z"]]},I:{w:.661,d:[["M",.621,.726],["L",.621,.527],["Q",.502,.533,.445,.534],["L",.445,.534],["L",.445,.192],["Q",.503,.193,.621,.199],["L",.621,.199],["L",.621,0],["L",.04,0],["L",.04,.199],["Q",.155,.193,.215,.192],["L",.215,.192],["L",.215,.534],["Q",.155,.533,.04,.527],["L",.04,.527],["L",.04,.726],["L",.621,.726],["Z"]]},J:{w:.884,d:[["M",.589,.727],["L",.844,.727],["L",.844,.374],["Q",.844,.187,.748,.089],["Q",.651,-.01,.442,-.01],["L",.442,-.01],["Q",.322,-.01,.221,.025],["Q",.119,.06,.04,.116],["L",.04,.116],["Q",.059,.178,.071,.235],["Q",.083,.292,.089,.36],["L",.089,.36],["Q",.192,.277,.279,.245],["Q",.366,.213,.445,.213],["L",.445,.213],["Q",.527,.213,.562,.25],["Q",.597,.287,.598,.377],["L",.598,.377],["L",.598,.453],["Q",.598,.615,.589,.727],["L",.589,.727],["Z"]]},K:{w:.916,d:[["M",.876,0],["L",.562,0],["Q",.515,.085,.406,.26],["L",.406,.26],["L",.289,.144],["L",.289,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.289,.726],["L",.289,.433],["Q",.473,.615,.551,.726],["L",.551,.726],["L",.875,.726],["L",.56,.414],["Q",.63,.316,.718,.201],["Q",.805,.086,.876,0],["L",.876,0],["Z"]]},L:{w:.804,d:[["M",.284,.726],["L",.284,.202],["Q",.574,.204,.764,.212],["L",.764,.212],["Q",.751,.161,.748,.114],["Q",.745,.067,.745,0],["L",.745,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.284,.726],["Z"]]},M:{w:1.093,d:[["M",.621,.726],["L",.975,.726],["L",1.053,0],["L",.794,0],["L",.778,.518],["L",.678,0],["L",.416,0],["L",.314,.514],["L",.299,0],["L",.04,0],["L",.118,.726],["L",.458,.726],["L",.545,.253],["L",.621,.726],["Z"]]},N:{w:.919,d:[["M",.634,.725],["L",.879,.725],["Q",.872,.556,.872,.363],["L",.872,.363],["Q",.872,.169,.879,0],["L",.879,0],["L",.521,0],["L",.279,.546],["L",.297,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.531,.04,.725],["L",.04,.725],["L",.408,.725],["L",.651,.164],["L",.634,.725],["Z"]]},O:{w:.971,d:[["M",.485,-.01],["Q",.256,-.01,.148,.09],["Q",.04,.189,.04,.369],["L",.04,.369],["Q",.04,.547,.148,.647],["Q",.255,.747,.485,.747],["L",.485,.747],["Q",.716,.747,.824,.647],["Q",.931,.547,.931,.369],["L",.931,.369],["Q",.931,.188,.824,.089],["Q",.717,-.01,.485,-.01],["L",.485,-.01],["Z"],["M",.485,.194],["Q",.596,.194,.645,.237],["Q",.694,.279,.694,.369],["L",.694,.369],["Q",.694,.457,.645,.5],["Q",.596,.543,.485,.543],["L",.485,.543],["Q",.375,.543,.326,.5],["Q",.277,.457,.277,.369],["L",.277,.369],["Q",.277,.28,.326,.237],["Q",.375,.194,.485,.194],["L",.485,.194],["Z"]]},P:{w:.889,d:[["M",.286,.725],["L",.494,.725],["Q",.693,.725,.771,.655],["Q",.849,.584,.849,.456],["L",.849,.456],["Q",.849,.368,.818,.307],["Q",.787,.245,.709,.211],["Q",.631,.176,.494,.176],["L",.494,.176],["L",.286,.176],["L",.286,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.286,.726],["L",.286,.725],["Z"],["M",.286,.369],["L",.424,.369],["Q",.507,.369,.549,.376],["Q",.59,.382,.607,.399],["Q",.623,.416,.623,.449],["L",.623,.449],["Q",.623,.482,.608,.499],["Q",.592,.515,.551,.521],["Q",.509,.527,.424,.527],["L",.424,.527],["L",.286,.527],["L",.286,.369],["Z"]]},Q:{w:.971,d:[["M",.931,.369],["Q",.931,.057,.628,.002],["L",.628,.002],["Q",.683,-.024,.755,-.048],["L",.755,-.048],["Q",.688,-.105,.579,-.2],["L",.579,-.2],["Q",.467,-.114,.388,-.005],["L",.388,-.005],["Q",.209,.016,.125,.113],["Q",.04,.21,.04,.369],["L",.04,.369],["Q",.04,.547,.148,.647],["Q",.255,.747,.485,.747],["L",.485,.747],["Q",.716,.747,.824,.647],["Q",.931,.547,.931,.369],["L",.931,.369],["Z"],["M",.485,.194],["Q",.596,.194,.645,.237],["Q",.694,.279,.694,.369],["L",.694,.369],["Q",.694,.457,.645,.5],["Q",.596,.543,.485,.543],["L",.485,.543],["Q",.375,.543,.326,.5],["Q",.277,.457,.277,.369],["L",.277,.369],["Q",.277,.28,.326,.237],["Q",.375,.194,.485,.194],["L",.485,.194],["Z"]]},R:{w:.883,d:[["M",.843,.484],["Q",.843,.397,.801,.337],["Q",.758,.277,.655,.25],["L",.655,.25],["Q",.667,.234,.672,.225],["L",.672,.225],["L",.834,0],["L",.562,0],["Q",.518,.082,.423,.232],["L",.423,.232],["L",.276,.232],["L",.276,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.276,.726],["L",.276,.725],["L",.481,.725],["Q",.683,.725,.763,.66],["Q",.843,.595,.843,.484],["L",.843,.484],["Z"],["M",.411,.533],["L",.276,.533],["L",.276,.419],["L",.411,.419],["Q",.496,.419,.54,.425],["Q",.583,.43,.6,.442],["Q",.617,.454,.617,.477],["L",.617,.477],["Q",.617,.499,.601,.511],["Q",.585,.523,.541,.528],["Q",.497,.533,.411,.533],["L",.411,.533],["Z"]]},S:{w:.924,d:[["M",.04,.086],["Q",.074,.137,.097,.181],["Q",.119,.225,.14,.283],["L",.14,.283],["Q",.211,.242,.305,.219],["Q",.399,.196,.48,.196],["L",.48,.196],["Q",.563,.196,.597,.211],["Q",.631,.225,.631,.242],["L",.631,.242],["Q",.631,.303,.445,.303],["L",.445,.303],["Q",.241,.303,.149,.346],["Q",.057,.388,.057,.483],["L",.057,.483],["Q",.057,.618,.169,.682],["Q",.281,.746,.46,.746],["L",.46,.746],["Q",.564,.746,.674,.72],["Q",.783,.693,.871,.647],["L",.871,.647],["Q",.842,.581,.81,.486],["L",.81,.486],["Q",.804,.466,.8,.456],["L",.8,.456],["Q",.749,.497,.646,.525],["Q",.543,.552,.464,.552],["L",.464,.552],["Q",.369,.552,.336,.54],["Q",.303,.527,.303,.503],["L",.303,.503],["Q",.303,.479,.349,.465],["Q",.394,.45,.48,.45],["L",.48,.45],["Q",.692,.45,.788,.402],["Q",.884,.353,.884,.253],["L",.884,.253],["Q",.884,.113,.782,.052],["Q",.68,-.01,.473,-.01],["L",.473,-.01],["Q",.362,-.01,.247,.015],["Q",.132,.039,.04,.086],["L",.04,.086],["Z"]]},T:{w:.939,d:[["M",.899,.726],["L",.899,.516],["Q",.742,.521,.594,.522],["L",.594,.522],["L",.594,0],["L",.344,0],["L",.344,.522],["Q",.195,.521,.04,.516],["L",.04,.516],["L",.04,.726],["L",.899,.726],["Z"]]},U:{w:.92,d:[["M",.632,.347],["L",.632,.727],["L",.88,.727],["L",.88,.329],["Q",.878,.182,.78,.086],["Q",.681,-.01,.448,-.01],["L",.448,-.01],["Q",.212,-.01,.125,.082],["Q",.038,.173,.04,.322],["L",.04,.322],["L",.04,.727],["L",.288,.727],["L",.288,.338],["Q",.288,.294,.295,.267],["Q",.301,.239,.337,.215],["Q",.372,.191,.451,.191],["L",.451,.191],["Q",.537,.191,.577,.216],["Q",.617,.24,.625,.27],["Q",.632,.3,.632,.347],["L",.632,.347],["Z"]]},V:{w:.903,d:[["M",.622,.726],["L",.89,.726],["L",.824,.573],["Q",.737,.37,.687,.248],["Q",.637,.126,.595,0],["L",.595,0],["L",.296,0],["Q",.255,.124,.206,.246],["Q",.156,.367,.073,.557],["L",.073,.557],["Q",.059,.589,0,.726],["L",0,.726],["L",.278,.726],["Q",.308,.629,.367,.477],["L",.367,.477],["Q",.419,.343,.451,.245],["L",.451,.245],["Q",.472,.314,.501,.393],["Q",.531,.471,.537,.488],["L",.537,.488],["Q",.595,.641,.622,.726],["L",.622,.726],["Z"]]},W:{w:1.096,d:[["M",.682,.726],["L",.76,.273],["L",.812,.726],["L",1.056,.726],["L",.922,0],["L",.615,0],["L",.547,.405],["L",.468,0],["L",.174,0],["L",.04,.726],["L",.284,.726],["L",.335,.279],["L",.415,.726],["L",.682,.726],["Z"]]},X:{w:.88,d:[["M",.857,.726],["L",.575,.372],["L",.867,0],["L",.578,0],["L",.434,.196],["L",.289,0],["L",0,0],["L",.292,.372],["L",.01,.726],["L",.299,.726],["L",.434,.546],["L",.568,.726],["L",.857,.726],["Z"]]},Y:{w:.943,d:[["M",.658,.726],["L",.93,.726],["L",.911,.697],["Q",.804,.531,.728,.404],["Q",.651,.276,.6,.169],["L",.6,.169],["L",.6,0],["L",.339,0],["L",.339,.186],["Q",.302,.261,.252,.341],["Q",.202,.42,.11,.559],["L",.11,.559],["Q",.038,.665,0,.726],["L",0,.726],["L",.28,.726],["Q",.31,.665,.378,.545],["L",.378,.545],["Q",.446,.423,.471,.373],["L",.471,.373],["Q",.506,.446,.565,.552],["L",.565,.552],["Q",.634,.676,.658,.726],["L",.658,.726],["Z"]]},Z:{w:.865,d:[["M",.372,.197],["Q",.429,.198,.666,.205],["L",.666,.205],["Q",.696,.206,.736,.208],["Q",.776,.21,.825,.211],["L",.825,.211],["Q",.818,.164,.817,.117],["Q",.815,.07,.815,0],["L",.815,0],["L",.048,0],["L",.048,.223],["Q",.103,.254,.168,.3],["Q",.233,.345,.336,.419],["L",.336,.419],["Q",.432,.489,.475,.519],["L",.475,.519],["Q",.396,.518,.158,.508],["L",.158,.508],["Q",.076,.504,.048,.503],["L",.048,.503],["Q",.048,.577,.047,.627],["Q",.045,.677,.04,.726],["L",.04,.726],["L",.815,.726],["L",.815,.502],["Q",.762,.467,.619,.366],["L",.619,.366],["Q",.459,.252,.372,.197],["L",.372,.197],["Z"]]},a:{w:.741,d:[["M",.681,.285],["L",.681,.166],["Q",.681,.132,.689,.118],["Q",.697,.104,.721,.098],["L",.721,.098],["L",.717,.004],["Q",.685,-.001,.662,-.003],["Q",.638,-.005,.599,-.005],["L",.599,-.005],["Q",.513,-.005,.485,.034],["Q",.457,.072,.457,.132],["L",.457,.132],["L",.457,.157],["Q",.428,.075,.373,.035],["Q",.317,-.005,.231,-.005],["L",.231,-.005],["Q",.131,-.005,.081,.035],["Q",.03,.075,.03,.154],["L",.03,.154],["Q",.03,.219,.073,.256],["Q",.116,.293,.206,.307],["L",.206,.307],["Q",.13,.361,.054,.401],["L",.054,.401],["Q",.114,.477,.191,.517],["Q",.268,.556,.378,.556],["L",.378,.556],["Q",.532,.556,.607,.49],["Q",.681,.423,.681,.285],["L",.681,.285],["Z"],["M",.399,.38],["Q",.348,.38,.309,.363],["Q",.27,.346,.239,.312],["L",.239,.312],["Q",.299,.319,.389,.319],["L",.389,.319],["Q",.426,.319,.441,.328],["Q",.456,.337,.456,.351],["L",.456,.351],["Q",.456,.363,.441,.372],["Q",.426,.38,.399,.38],["L",.399,.38],["Z"],["M",.294,.158],["Q",.35,.158,.395,.18],["Q",.44,.201,.457,.236],["L",.457,.236],["L",.457,.262],["Q",.433,.25,.404,.244],["Q",.375,.237,.334,.231],["L",.334,.231],["L",.298,.225],["Q",.242,.214,.242,.187],["L",.242,.187],["Q",.242,.158,.294,.158],["L",.294,.158],["Z"]]},b:{w:.744,d:[["M",.474,.556],["Q",.541,.556,.594,.516],["Q",.646,.475,.675,.409],["Q",.704,.342,.704,.267],["L",.704,.267],["Q",.704,.191,.675,.128],["Q",.646,.064,.594,.027],["Q",.542,-.01,.477,-.01],["L",.477,-.01],["Q",.401,-.01,.345,.023],["Q",.289,.055,.261,.125],["L",.261,.125],["L",.232,0],["L",.04,0],["Q",.046,.188,.046,.389],["L",.046,.389],["Q",.046,.592,.04,.778],["L",.04,.778],["L",.266,.778],["L",.263,.655],["Q",.258,.525,.258,.423],["L",.258,.423],["Q",.285,.491,.341,.524],["Q",.396,.556,.474,.556],["L",.474,.556],["Z"],["M",.372,.158],["Q",.42,.158,.448,.19],["Q",.476,.222,.476,.273],["L",.476,.273],["Q",.476,.319,.446,.348],["Q",.415,.376,.37,.376],["L",.37,.376],["Q",.347,.376,.322,.366],["Q",.297,.355,.279,.332],["Q",.261,.308,.261,.273],["L",.261,.273],["Q",.261,.211,.289,.185],["Q",.317,.158,.372,.158],["L",.372,.158],["Z"]]},c:{w:.707,d:[["M",.243,.273],["Q",.245,.222,.276,.191],["Q",.306,.16,.366,.16],["L",.366,.16],["Q",.399,.16,.425,.173],["Q",.451,.185,.473,.21],["L",.473,.21],["Q",.558,.177,.672,.153],["L",.672,.153],["Q",.639,.076,.561,.033],["Q",.482,-.01,.357,-.01],["L",.357,-.01],["Q",.19,-.01,.11,.068],["Q",.03,.146,.03,.273],["L",.03,.273],["Q",.03,.4,.11,.478],["Q",.19,.556,.357,.556],["L",.357,.556],["Q",.482,.556,.561,.513],["Q",.639,.47,.672,.393],["L",.672,.393],["Q",.583,.374,.473,.336],["L",.473,.336],["Q",.451,.361,.425,.374],["Q",.399,.386,.366,.386],["L",.366,.386],["Q",.306,.386,.276,.355],["Q",.245,.324,.243,.273],["L",.243,.273],["Z"]]},d:{w:.734,d:[["M",.694,.778],["Q",.688,.592,.688,.389],["L",.688,.389],["Q",.688,.188,.694,0],["L",.694,0],["L",.468,0],["L",.471,.12],["Q",.442,.053,.387,.022],["Q",.332,-.01,.257,-.01],["L",.257,-.01],["Q",.192,-.01,.14,.027],["Q",.088,.064,.059,.128],["Q",.03,.191,.03,.267],["L",.03,.267],["Q",.03,.342,.059,.409],["Q",.088,.475,.141,.516],["Q",.193,.556,.26,.556],["L",.26,.556],["Q",.338,.556,.394,.524],["Q",.449,.491,.476,.423],["L",.476,.423],["Q",.476,.48,.472,.606],["L",.472,.606],["Q",.468,.728,.468,.778],["L",.468,.778],["L",.694,.778],["Z"],["M",.362,.158],["Q",.411,.158,.442,.186],["Q",.473,.213,.473,.273],["L",.473,.273],["Q",.473,.326,.442,.351],["Q",.411,.376,.364,.376],["L",.364,.376],["Q",.319,.376,.289,.348],["Q",.258,.319,.258,.273],["L",.258,.273],["Q",.258,.222,.286,.19],["Q",.314,.158,.362,.158],["L",.362,.158],["Z"]]},e:{w:.725,d:[["M",.693,.25],["L",.569,.25],["L",.243,.25],["Q",.251,.206,.283,.179],["Q",.314,.151,.372,.151],["L",.372,.151],["Q",.414,.151,.451,.168],["Q",.488,.184,.51,.214],["L",.51,.214],["Q",.577,.181,.688,.143],["L",.688,.143],["Q",.657,.073,.576,.032],["Q",.494,-.01,.363,-.01],["L",.363,-.01],["Q",.193,-.01,.112,.069],["Q",.03,.147,.03,.275],["L",.03,.275],["Q",.03,.4,.111,.478],["Q",.192,.556,.363,.556],["L",.363,.556],["Q",.465,.556,.54,.522],["Q",.615,.488,.655,.428],["Q",.695,.367,.695,.289],["L",.695,.289],["Q",.695,.263,.693,.25],["L",.693,.25],["Z"],["M",.377,.405],["Q",.327,.405,.295,.386],["Q",.263,.367,.25,.334],["L",.25,.334],["L",.486,.334],["Q",.474,.366,.447,.386],["Q",.42,.405,.377,.405],["L",.377,.405],["Z"]]},f:{w:.47,d:[["M",.261,.592],["Q",.259,.587,.259,.579],["L",.259,.579],["Q",.259,.563,.273,.554],["Q",.286,.544,.31,.544],["L",.31,.544],["L",.442,.544],["L",.442,.367],["Q",.359,.374,.31,.375],["L",.31,.375],["Q",.311,.189,.318,0],["L",.318,0],["L",.081,0],["Q",.082,.118,.082,.372],["L",.082,.372],["Q",.061,.371,.01,.367],["L",.01,.367],["L",.01,.544],["L",.081,.544],["L",.081,.563],["Q",.081,.641,.113,.696],["Q",.145,.751,.202,.779],["Q",.258,.807,.331,.807],["L",.331,.807],["Q",.39,.807,.45,.79],["L",.45,.79],["Q",.43,.717,.41,.607],["L",.41,.607],["L",.404,.577],["Q",.382,.596,.356,.606],["Q",.329,.615,.307,.615],["L",.307,.615],["Q",.289,.615,.277,.609],["Q",.265,.603,.261,.592],["L",.261,.592],["Z"]]},g:{w:.744,d:[["M",.487,.437],["L",.512,.546],["L",.704,.546],["Q",.699,.382,.699,.08],["L",.699,.08],["Q",.699,-.039,.652,-.115],["Q",.604,-.191,.526,-.225],["Q",.448,-.26,.352,-.26],["L",.352,-.26],["Q",.257,-.26,.182,-.232],["Q",.107,-.205,.068,-.159],["L",.068,-.159],["L",.113,-.006],["Q",.167,-.037,.215,-.05],["Q",.263,-.064,.315,-.064],["L",.315,-.064],["Q",.485,-.064,.485,.08],["L",.485,.08],["Q",.485,.101,.486,.11],["L",.486,.11],["Q",.486,.116,.487,.126],["Q",.487,.136,.486,.152],["L",.486,.152],["Q",.435,.01,.27,.01],["L",.27,.01],["Q",.203,.01,.151,.046],["Q",.098,.082,.069,.144],["Q",.04,.205,.04,.279],["L",.04,.279],["Q",.04,.355,.069,.419],["Q",.098,.482,.15,.519],["Q",.202,.556,.267,.556],["L",.267,.556],["Q",.436,.556,.487,.437],["L",.487,.437],["Z"],["M",.374,.17],["Q",.397,.17,.422,.181],["Q",.447,.191,.465,.215],["Q",.483,.238,.483,.273],["L",.483,.273],["Q",.483,.335,.455,.362],["Q",.427,.388,.372,.388],["L",.372,.388],["Q",.324,.388,.296,.356],["Q",.268,.324,.268,.273],["L",.268,.273],["Q",.268,.227,.299,.199],["Q",.329,.17,.374,.17],["L",.374,.17],["Z"]]},h:{w:.695,d:[["M",.655,0],["L",.43,0],["Q",.436,.147,.436,.271],["L",.436,.271],["Q",.436,.315,.415,.341],["Q",.393,.367,.36,.367],["L",.36,.367],["Q",.325,.367,.301,.333],["Q",.276,.299,.276,.24],["L",.276,.24],["L",.275,.242],["Q",.275,.079,.279,0],["L",.279,0],["L",.04,0],["Q",.048,.144,.048,.39],["L",.048,.39],["Q",.048,.636,.04,.78],["L",.04,.78],["L",.278,.78],["L",.279,.472],["L",.278,.419],["Q",.302,.489,.35,.523],["Q",.397,.556,.457,.556],["L",.457,.556],["Q",.517,.556,.561,.53],["Q",.605,.503,.628,.458],["Q",.65,.413,.65,.357],["L",.65,.357],["L",.65,.213],["Q",.65,.08,.655,0],["L",.655,0],["Z"]]},i:{w:.348,d:[["M",.174,.605],["Q",.111,.605,.081,.636],["Q",.05,.667,.05,.717],["L",.05,.717],["Q",.05,.766,.081,.798],["Q",.111,.83,.174,.83],["L",.174,.83],["Q",.234,.83,.266,.798],["Q",.298,.765,.298,.717],["L",.298,.717],["Q",.298,.667,.267,.636],["Q",.236,.605,.174,.605],["L",.174,.605],["Z"],["M",.296,0],["L",.058,0],["Q",.065,.161,.065,.266],["L",.065,.266],["Q",.065,.391,.057,.546],["L",.057,.546],["L",.297,.546],["Q",.289,.397,.289,.266],["L",.289,.266],["Q",.289,.156,.296,0],["L",.296,0],["Z"]]},j:{w:.323,d:[["M",.159,.605],["Q",.096,.605,.066,.636],["Q",.035,.667,.035,.717],["L",.035,.717],["Q",.035,.766,.066,.798],["Q",.096,.83,.159,.83],["L",.159,.83],["Q",.219,.83,.251,.798],["Q",.283,.765,.283,.717],["L",.283,.717],["Q",.283,.667,.252,.636],["Q",.221,.605,.159,.605],["L",.159,.605],["Z"],["M",.042,.546],["L",.282,.546],["Q",.276,.446,.276,.314],["L",.276,.314],["L",.277,.184],["Q",.278,.144,.278,.065],["L",.278,.065],["Q",.278,-.09,.209,-.156],["Q",.14,-.222,.007,-.222],["L",.007,-.222],["Q",-.024,-.222,-.057,-.219],["L",-.057,-.219],["L",-.057,-.188],["Q",-.057,-.128,-.07,-.071],["L",-.07,-.071],["L",-.051,-.072],["Q",-.001,-.072,.024,-.048],["Q",.048,-.025,.049,.03],["L",.049,.03],["Q",.051,.12,.051,.173],["L",.051,.173],["Q",.051,.366,.042,.546],["L",.042,.546],["Z"]]},k:{w:.746,d:[["M",.453,.547],["L",.746,.547],["L",.498,.321],["Q",.625,.141,.735,0],["L",.735,0],["L",.47,0],["L",.419,.082],["Q",.369,.165,.353,.19],["L",.353,.19],["L",.27,.114],["L",.27,0],["L",.04,0],["Q",.048,.19,.048,.385],["L",.048,.385],["Q",.048,.581,.04,.778],["L",.04,.778],["L",.27,.778],["L",.27,.354],["Q",.367,.453,.453,.547],["L",.453,.547],["Z"]]},l:{w:.316,d:[["M",.275,.4],["Q",.274,.34,.274,.216],["L",.274,.216],["Q",.274,.067,.276,0],["L",.276,0],["L",.04,0],["L",.041,.113],["Q",.043,.299,.043,.4],["L",.043,.4],["Q",.043,.496,.041,.672],["L",.041,.672],["L",.04,.78],["L",.276,.78],["Q",.274,.638,.274,.548],["L",.274,.548],["Q",.274,.448,.275,.4],["L",.275,.4],["Z"]]},m:{w:1.098,d:[["M",1.048,0],["L",.815,0],["Q",.823,.131,.823,.271],["L",.823,.271],["Q",.823,.316,.801,.342],["Q",.778,.367,.741,.367],["L",.741,.367],["Q",.707,.367,.683,.337],["Q",.658,.307,.658,.25],["L",.658,.25],["L",.658,.251],["Q",.658,.074,.663,0],["L",.663,0],["L",.438,0],["Q",.444,.147,.444,.271],["L",.444,.271],["Q",.444,.315,.423,.341],["Q",.401,.367,.368,.367],["L",.368,.367],["Q",.333,.367,.31,.338],["Q",.286,.308,.282,.257],["L",.282,.257],["Q",.28,.181,.28,.149],["L",.28,.149],["Q",.28,.081,.284,0],["L",.284,0],["L",.045,0],["Q",.053,.144,.053,.272],["L",.053,.272],["Q",.053,.4,.045,.546],["L",.045,.546],["Q",.111,.543,.146,.543],["L",.146,.543],["Q",.183,.543,.247,.546],["L",.247,.546],["L",.277,.398],["Q",.3,.479,.35,.518],["Q",.4,.556,.465,.556],["L",.465,.556],["Q",.543,.556,.593,.513],["Q",.642,.47,.654,.401],["L",.654,.401],["Q",.677,.472,.731,.514],["Q",.785,.556,.854,.556],["L",.854,.556],["Q",.944,.556,.995,.496],["Q",1.046,.435,1.046,.33],["L",1.046,.33],["L",1.046,.164],["Q",1.046,.051,1.048,0],["L",1.048,0],["Z"]]},n:{w:.695,d:[["M",.655,0],["L",.43,0],["Q",.436,.147,.436,.271],["L",.436,.271],["Q",.436,.315,.415,.341],["Q",.393,.367,.36,.367],["L",.36,.367],["Q",.327,.367,.304,.338],["Q",.281,.308,.277,.257],["L",.277,.257],["Q",.275,.181,.275,.149],["L",.275,.149],["Q",.275,.081,.279,0],["L",.279,0],["L",.04,0],["Q",.048,.144,.048,.272],["L",.048,.272],["Q",.048,.4,.04,.546],["L",.04,.546],["Q",.106,.543,.141,.543],["L",.141,.543],["Q",.178,.543,.242,.546],["L",.242,.546],["L",.271,.399],["Q",.294,.479,.343,.518],["Q",.392,.556,.457,.556],["L",.457,.556],["Q",.517,.556,.561,.53],["Q",.605,.503,.628,.458],["Q",.65,.413,.65,.357],["L",.65,.357],["L",.65,.213],["Q",.65,.08,.655,0],["L",.655,0],["Z"]]},o:{w:.736,d:[["M",.362,-.01],["Q",.191,-.01,.111,.069],["Q",.03,.147,.03,.275],["L",.03,.275],["Q",.03,.4,.111,.478],["Q",.191,.556,.362,.556],["L",.362,.556],["Q",.477,.556,.555,.519],["Q",.632,.481,.669,.418],["Q",.706,.354,.706,.275],["L",.706,.275],["Q",.706,.146,.621,.068],["Q",.535,-.01,.362,-.01],["L",.362,-.01],["Z"],["M",.366,.16],["Q",.431,.16,.463,.191],["Q",.495,.222,.495,.274],["L",.495,.274],["Q",.495,.323,.463,.355],["Q",.431,.386,.366,.386],["L",.366,.386],["Q",.301,.386,.271,.355],["Q",.241,.324,.241,.274],["L",.241,.274],["Q",.241,.222,.271,.191],["Q",.301,.16,.366,.16],["L",.366,.16],["Z"]]},p:{w:.734,d:[["M",.477,.556],["Q",.542,.556,.594,.519],["Q",.646,.482,.675,.419],["Q",.704,.355,.704,.279],["L",.704,.279],["Q",.704,.204,.675,.138],["Q",.646,.071,.594,.031],["Q",.541,-.01,.474,-.01],["L",.474,-.01],["Q",.396,-.01,.341,.023],["Q",.285,.055,.258,.123],["L",.258,.123],["Q",.258,.066,.262,-.06],["L",.262,-.06],["Q",.266,-.182,.266,-.232],["L",.266,-.232],["L",.04,-.232],["Q",.046,-.046,.046,.157],["L",.046,.157],["Q",.046,.36,.04,.546],["L",.04,.546],["L",.232,.546],["L",.261,.421],["Q",.289,.491,.345,.524],["Q",.401,.556,.477,.556],["L",.477,.556],["Z"],["M",.37,.17],["Q",.415,.17,.446,.199],["Q",.476,.227,.476,.273],["L",.476,.273],["Q",.476,.324,.448,.356],["Q",.42,.388,.372,.388],["L",.372,.388],["Q",.317,.388,.289,.362],["Q",.261,.335,.261,.273],["L",.261,.273],["Q",.261,.238,.279,.215],["Q",.297,.191,.322,.181],["Q",.347,.17,.37,.17],["L",.37,.17],["Z"]]},q:{w:.734,d:[["M",.694,.546],["Q",.688,.36,.688,.157],["L",.688,.157],["Q",.688,-.046,.694,-.232],["L",.694,-.232],["L",.468,-.232],["Q",.468,-.182,.472,-.06],["L",.472,-.06],["Q",.476,.066,.476,.123],["L",.476,.123],["Q",.449,.055,.394,.023],["Q",.338,-.01,.26,-.01],["L",.26,-.01],["Q",.193,-.01,.141,.031],["Q",.088,.071,.059,.138],["Q",.03,.204,.03,.279],["L",.03,.279],["Q",.03,.355,.059,.419],["Q",.088,.482,.14,.519],["Q",.192,.556,.257,.556],["L",.257,.556],["Q",.333,.556,.389,.524],["Q",.445,.491,.473,.421],["L",.473,.421],["L",.502,.546],["L",.694,.546],["Z"],["M",.364,.17],["Q",.387,.17,.412,.181],["Q",.437,.191,.455,.215],["Q",.473,.238,.473,.273],["L",.473,.273],["Q",.473,.335,.445,.362],["Q",.417,.388,.362,.388],["L",.362,.388],["Q",.314,.388,.286,.356],["Q",.258,.324,.258,.273],["L",.258,.273],["Q",.258,.227,.289,.199],["Q",.319,.17,.364,.17],["L",.364,.17],["Z"]]},r:{w:.577,d:[["M",.242,.546],["L",.272,.398],["Q",.314,.549,.481,.549],["L",.481,.549],["Q",.51,.549,.537,.545],["L",.537,.545],["L",.505,.321],["Q",.433,.348,.387,.348],["L",.387,.348],["Q",.33,.348,.303,.314],["Q",.276,.28,.276,.223],["L",.276,.223],["L",.276,.224],["L",.275,.158],["Q",.275,.087,.279,0],["L",.279,0],["L",.04,0],["Q",.048,.144,.048,.272],["L",.048,.272],["Q",.048,.4,.04,.546],["L",.04,.546],["Q",.106,.543,.141,.543],["L",.141,.543],["Q",.178,.543,.242,.546],["L",.242,.546],["Z"]]},s:{w:.709,d:[["M",.363,-.01],["Q",.279,-.01,.193,.014],["Q",.106,.037,.03,.085],["L",.03,.085],["L",.135,.228],["Q",.181,.195,.246,.177],["Q",.311,.158,.358,.158],["L",.358,.158],["Q",.403,.158,.428,.171],["Q",.452,.183,.452,.203],["L",.452,.203],["Q",.452,.219,.44,.228],["Q",.428,.237,.407,.237],["L",.407,.237],["Q",.394,.237,.378,.236],["Q",.361,.235,.351,.234],["L",.351,.234],["Q",.299,.228,.244,.228],["L",.244,.228],["Q",.155,.228,.1,.262],["Q",.044,.295,.044,.371],["L",.044,.371],["Q",.044,.459,.127,.507],["Q",.21,.556,.371,.556],["L",.371,.556],["Q",.45,.556,.531,.534],["Q",.611,.511,.673,.466],["L",.673,.466],["L",.558,.35],["Q",.501,.38,.452,.393],["Q",.402,.405,.352,.405],["L",.352,.405],["Q",.317,.405,.292,.391],["Q",.267,.377,.267,.359],["L",.267,.359],["Q",.267,.345,.278,.337],["Q",.288,.329,.305,.329],["L",.305,.329],["Q",.322,.329,.352,.332],["L",.352,.332],["Q",.425,.337,.461,.337],["L",.461,.337],["Q",.565,.337,.622,.302],["Q",.679,.267,.679,.195],["L",.679,.195],["Q",.679,.087,.595,.039],["Q",.511,-.01,.363,-.01],["L",.363,-.01],["Z"]]},t:{w:.513,d:[["M",.493,.544],["L",.493,.367],["Q",.401,.373,.325,.376],["L",.325,.376],["L",.324,.27],["Q",.324,.216,.348,.186],["Q",.371,.155,.431,.155],["L",.431,.155],["Q",.454,.155,.475,.159],["L",.475,.159],["Q",.471,.122,.471,.084],["L",.471,.084],["Q",.471,.066,.473,.002],["L",.473,.002],["Q",.429,-.006,.399,-.008],["Q",.369,-.01,.321,-.01],["L",.321,-.01],["Q",.204,-.01,.156,.047],["Q",.107,.103,.107,.204],["L",.107,.204],["L",.108,.373],["Q",.061,.371,.01,.367],["L",.01,.367],["L",.01,.544],["Q",.062,.544,.098,.577],["Q",.134,.61,.141,.656],["L",.141,.656],["L",.413,.656],["Q",.362,.586,.3,.544],["L",.3,.544],["L",.493,.544],["Z"]]},u:{w:.695,d:[["M",.655,.546],["Q",.648,.42,.648,.274],["L",.648,.274],["Q",.648,.127,.655,0],["L",.655,0],["Q",.591,.003,.554,.003],["L",.554,.003],["Q",.519,.003,.453,0],["L",.453,0],["L",.424,.147],["Q",.401,.067,.352,.029],["Q",.303,-.01,.238,-.01],["L",.238,-.01],["Q",.178,-.01,.134,.017],["Q",.09,.043,.068,.088],["Q",.045,.133,.045,.189],["L",.045,.189],["L",.045,.333],["Q",.045,.466,.04,.546],["L",.04,.546],["L",.265,.546],["Q",.259,.399,.259,.255],["L",.259,.255],["Q",.259,.211,.281,.185],["Q",.302,.159,.335,.159],["L",.335,.159],["Q",.366,.159,.39,.187],["Q",.413,.214,.418,.262],["L",.418,.262],["L",.418,.285],["Q",.42,.363,.42,.393],["L",.42,.393],["Q",.42,.462,.416,.546],["L",.416,.546],["L",.655,.546],["Z"]]},v:{w:.698,d:[["M",.466,.546],["L",.698,.546],["Q",.59,.255,.506,0],["L",.506,0],["L",.193,0],["Q",.103,.273,0,.546],["L",0,.546],["L",.235,.546],["L",.351,.134],["L",.466,.546],["Z"]]},w:{w:.88,d:[["M",.539,.546],["L",.595,.154],["L",.681,.546],["L",.88,.546],["L",.769,0],["L",.502,0],["L",.439,.255],["L",.368,0],["L",.111,0],["L",0,.546],["L",.199,.546],["L",.284,.155],["L",.342,.546],["L",.539,.546],["Z"]]},x:{w:.683,d:[["M",.675,.546],["L",.473,.28],["L",.683,0],["L",.435,0],["Q",.416,.038,.365,.111],["L",.365,.111],["L",.342,.144],["Q",.336,.135,.329,.125],["Q",.321,.115,.314,.103],["L",.314,.103],["Q",.294,.075,.277,.048],["Q",.259,.021,.248,0],["L",.248,0],["L",0,0],["L",.21,.28],["L",.008,.546],["L",.255,.546],["Q",.269,.518,.309,.459],["L",.309,.459],["L",.342,.409],["L",.37,.452],["Q",.412,.515,.428,.546],["L",.428,.546],["L",.675,.546],["Z"]]},y:{w:.698,d:[["M",.468,.546],["L",.698,.546],["L",.675,.488],["Q",.58,.235,.476,0],["L",.476,0],["Q",.422,-.12,.32,-.192],["Q",.218,-.265,.064,-.262],["L",.064,-.262],["Q",.045,-.179,.033,-.132],["Q",.02,-.086,0,-.039],["L",0,-.039],["Q",.055,-.052,.103,-.052],["L",.103,-.052],["Q",.181,-.052,.227,-.019],["L",.227,-.019],["Q",.191,.088,.142,.211],["Q",.093,.334,0,.546],["L",0,.546],["L",.237,.546],["Q",.249,.496,.27,.43],["Q",.291,.364,.312,.303],["L",.312,.303],["Q",.318,.284,.332,.246],["Q",.345,.207,.353,.181],["L",.353,.181],["L",.379,.26],["Q",.454,.477,.468,.546],["L",.468,.546],["Z"]]},z:{w:.671,d:[["M",.321,.168],["Q",.403,.17,.484,.174],["L",.484,.174],["Q",.584,.178,.631,.179],["L",.631,.179],["Q",.623,.126,.623,0],["L",.623,0],["L",.046,0],["L",.046,.168],["Q",.089,.192,.139,.227],["Q",.189,.262,.268,.319],["L",.268,.319],["Q",.31,.351,.338,.37],["L",.338,.37],["Q",.27,.369,.154,.363],["L",.154,.363],["Q",.075,.359,.046,.358],["L",.046,.358],["Q",.046,.49,.04,.546],["L",.04,.546],["L",.623,.546],["L",.623,.378],["Q",.561,.337,.478,.277],["L",.478,.277],["Q",.357,.191,.321,.168],["L",.321,.168],["Z"]]},".":{w:.272,d:[["M",.136,-.01],["Q",.092,-.01,.061,.022],["Q",.03,.053,.03,.097],["L",.03,.097],["Q",.03,.141,.061,.172],["Q",.092,.203,.136,.203],["L",.136,.203],["Q",.179,.203,.211,.172],["Q",.242,.14,.242,.097],["L",.242,.097],["Q",.242,.053,.211,.022],["Q",.179,-.01,.136,-.01],["L",.136,-.01],["Z"]]},",":{w:.272,d:[["M",.136,.203],["Q",.181,.203,.212,.169],["Q",.242,.134,.242,.073],["L",.242,.073],["Q",.242,.023,.225,-.032],["Q",.207,-.087,.176,-.121],["L",.176,-.121],["L",.091,-.121],["Q",.133,-.064,.144,-.009],["L",.144,-.009],["Q",.092,-.009,.061,.022],["Q",.03,.053,.03,.097],["L",.03,.097],["Q",.03,.141,.061,.172],["Q",.092,.203,.136,.203],["L",.136,.203],["Z"]]},"!":{w:.309,d:[["M",.03,.78],["L",.279,.78],["Q",.279,.713,.274,.523],["L",.274,.523],["Q",.272,.493,.272,.479],["L",.272,.479],["Q",.252,.338,.247,.233],["L",.247,.233],["L",.062,.233],["Q",.057,.338,.037,.479],["L",.037,.479],["L",.036,.523],["Q",.03,.677,.03,.78],["L",.03,.78],["Z"],["M",.27,.158],["L",.27,-.02],["L",.038,-.02],["L",.038,.158],["L",.27,.158],["Z"]]},"?":{w:.764,d:[["M",.384,.792],["Q",.479,.792,.56,.76],["Q",.64,.728,.687,.671],["Q",.734,.614,.734,.54],["L",.734,.54],["Q",.734,.48,.705,.437],["Q",.676,.394,.631,.367],["L",.631,.367],["L",.578,.337],["Q",.535,.313,.521,.304],["L",.521,.304],["Q",.498,.29,.489,.273],["Q",.48,.256,.48,.233],["L",.48,.233],["L",.251,.233],["Q",.251,.309,.287,.361],["Q",.323,.412,.408,.45],["L",.408,.45],["Q",.446,.467,.464,.488],["Q",.481,.508,.481,.534],["L",.481,.534],["Q",.481,.563,.454,.584],["Q",.426,.605,.384,.605],["L",.384,.605],["Q",.327,.605,.296,.577],["Q",.264,.549,.264,.498],["L",.264,.498],["Q",.264,.478,.27,.452],["L",.27,.452],["Q",.19,.475,.031,.475],["L",.031,.475],["Q",.03,.484,.03,.5],["L",.03,.5],["Q",.03,.584,.075,.651],["Q",.119,.717,.2,.755],["Q",.28,.792,.384,.792],["L",.384,.792],["Z"],["M",.481,.158],["L",.481,-.02],["L",.249,-.02],["L",.249,.158],["L",.481,.158],["Z"]]},"-":{w:.49,d:[["M",.46,.438],["L",.46,.243],["L",.03,.243],["L",.03,.438],["L",.46,.438],["Z"]]},":":{w:.272,d:[["M",.136,.388],["Q",.092,.388,.061,.42],["Q",.03,.451,.03,.495],["L",.03,.495],["Q",.03,.539,.061,.57],["Q",.092,.601,.136,.601],["L",.136,.601],["Q",.179,.601,.211,.57],["Q",.242,.538,.242,.495],["L",.242,.495],["Q",.242,.451,.211,.42],["Q",.179,.388,.136,.388],["L",.136,.388],["Z"],["M",.136,.088],["Q",.092,.088,.061,.12],["Q",.03,.151,.03,.195],["L",.03,.195],["Q",.03,.239,.061,.27],["Q",.092,.301,.136,.301],["L",.136,.301],["Q",.179,.301,.211,.27],["Q",.242,.238,.242,.195],["L",.242,.195],["Q",.242,.151,.211,.12],["Q",.179,.088,.136,.088],["L",.136,.088],["Z"]]},"\u2019":{w:.294,d:[["M",.264,.78],["L",.264,.656],["Q",.264,.566,.226,.503],["Q",.187,.441,.125,.411],["L",.125,.411],["Q",.078,.458,.045,.481],["L",.045,.481],["Q",.144,.508,.168,.58],["L",.168,.58],["L",.03,.58],["L",.03,.78],["L",.264,.78],["Z"]]},"&":{w:.771,d:[["M",.665,.189],["Q",.697,.169,.761,.145],["L",.761,.145],["Q",.717,.113,.683,.078],["Q",.648,.043,.606,-.005],["L",.606,-.005],["Q",.569,.024,.542,.048],["L",.542,.048],["Q",.451,-.003,.32,-.003],["L",.32,-.003],["Q",.228,-.003,.158,.022],["Q",.087,.047,.049,.093],["Q",.01,.138,.01,.198],["L",.01,.198],["Q",.01,.251,.038,.295],["Q",.066,.339,.125,.376],["L",.125,.376],["Q",.088,.415,.071,.45],["Q",.053,.485,.053,.526],["L",.053,.526],["Q",.053,.579,.09,.625],["Q",.127,.671,.189,.699],["Q",.251,.726,.321,.726],["L",.321,.726],["Q",.391,.726,.452,.698],["Q",.513,.669,.55,.621],["Q",.586,.572,.586,.516],["L",.586,.516],["Q",.586,.45,.537,.402],["L",.537,.402],["Q",.574,.399,.645,.399],["L",.645,.399],["Q",.677,.332,.677,.265],["L",.677,.265],["Q",.677,.225,.665,.189],["L",.665,.189],["Z"],["M",.326,.561],["Q",.304,.561,.289,.55],["Q",.274,.539,.274,.521],["L",.274,.521],["Q",.274,.508,.282,.498],["Q",.29,.487,.316,.464],["L",.316,.464],["Q",.351,.481,.363,.495],["Q",.375,.509,.375,.523],["L",.375,.523],["Q",.375,.537,.362,.549],["Q",.349,.561,.326,.561],["L",.326,.561],["Z"],["M",.498,.279],["Q",.5,.315,.476,.357],["L",.476,.357],["Q",.455,.345,.427,.332],["L",.427,.332],["Q",.446,.317,.498,.279],["L",.498,.279],["Z"],["M",.312,.171],["Q",.343,.171,.367,.175],["L",.367,.175],["Q",.317,.212,.258,.26],["L",.258,.26],["Q",.238,.249,.23,.239],["Q",.222,.229,.222,.218],["L",.222,.218],["Q",.222,.195,.241,.183],["Q",.26,.171,.312,.171],["L",.312,.171],["Z"]]},"/":{w:.499,d:[["M",.469,.717],["L",.278,-.02],["L",.03,-.02],["L",.221,.717],["L",.469,.717],["Z"]]}," ":{w:.3,d:[]}};var X_=.018,q_=.021,d0=7,Ze=()=>(d0=d0*16807%2147483647)/2147483647,f0=()=>(Ze()-.5)*.011,cn=(...i)=>[{pts:i.map(([t,e])=>[t+f0(),e+f0()]),holes:[]}],rt=(i,t,e,n,s=0)=>s?Y_(i,t,e,n,s):cn([i,t],[i+e,t],[i+e,t+n],[i,t+n]);function Y_(i,t,e,n,s){let r=[];for(let[a,l,o]of[[i+e-s,t+s,-90],[i+e-s,t+n-s,0],[i+s,t+n-s,90],[i+s,t+s,180]])for(let c=0;c<=6;c++){let h=(o+c*15)*Math.PI/180;r.push([a+s*Math.cos(h),l+s*Math.sin(h)])}return[{pts:r,holes:[]}]}var Jt=(i,t,e,n=e,s=0,r=360,a=40)=>{let l=[];for(let o=0;o<=a;o++){let c=(s+(r-s)*o/a)*Math.PI/180;l.push([i+e*Math.cos(c),t+n*Math.sin(c)])}return r-s===360&&l.pop(),[{pts:l,holes:[]}]},Ci=(i,t,e,n,s=e)=>[{pts:Jt(i,t,e,s)[0].pts,holes:[Jt(i,t,e-n,s-n)[0].pts]}];function pn(i,t,e=!0){let n=[],s=[];i.forEach(([a,l],o)=>{let c=i[Math.max(0,o-1)],h=i[Math.min(i.length-1,o+1)],d=Math.hypot(h[0]-c[0],h[1]-c[1])||1,u=-(h[1]-c[1])/d*t/2,f=(h[0]-c[0])/d*t/2;n.push([a+u,l+f]),s.unshift([a-u,l-f])});let r=[{pts:[...s,...n].reverse(),holes:[]}];if(e)for(let a of[i[0],i[i.length-1]])r.push(...Jt(a[0],a[1],t/2,t/2,0,360,16));return r}var Vr=(i,t,e,n,s,r,a=e)=>{let l=[];for(let o=0;o<=28;o++){let c=(s+(r-s)*o/28)*Math.PI/180;l.push([i+e*Math.cos(c),t+a*Math.sin(c)])}return pn(l,n,!1)},$n=(i,t,e,n=1,s=0)=>{let r=Math.cos(s),a=Math.sin(s),l=([o,c])=>[t+n*(o*r-c*a),e+n*(o*a+c*r)];return i.map(o=>({pts:o.pts.map(l),holes:o.holes.map(c=>c.map(l))}))},Hc=(i,t=1,e=0)=>[...i].reduce((n,s)=>n+jo[s].w*t+e,-e);function We(i,t,e,n,s=.5,r=0){let a=t-Hc(i,n,r)*s,l=[];for(let o of i){let c=new Lr,h=u=>a+u*n,d=u=>e+u*n;for(let[u,...f]of jo[o].d)u==="M"?c.moveTo(h(f[0]),d(f[1])):u==="L"?c.lineTo(h(f[0]),d(f[1])):u==="Q"?c.quadraticCurveTo(h(f[0]),d(f[1]),h(f[2]),d(f[3])):u==="C"&&c.bezierCurveTo(h(f[0]),d(f[1]),h(f[2]),d(f[3]),h(f[4]),d(f[5]));for(let u of c.toShapes()){let f=u.extractPoints(n>.4?8:4),m=M=>M.map(g=>[g.x,g.y]);l.push({pts:m(f.shape),holes:f.holes.map(m)})}a+=jo[o].w*n+r}return l}function Z_(i,t){let e=s=>{let r=[];return s.forEach((a,l)=>{let o=s[(l+1)%s.length],c=a[0]*t>=0,h=o[0]*t>=0;if(c&&r.push(a),c!==h){let d=a[0]/(a[0]-o[0]);r.push([0,a[1]+d*(o[1]-a[1])])}}),r},n=e(i.pts);return n.length<3?null:{pts:n,holes:i.holes.map(e).filter(s=>s.length>2)}}var J_=new Yt,zn=class{constructor(){this.parts=[]}add(t,e,n=0,{thick:s=X_,edge:r=.5,glow:a=0}={}){for(let l of t)this.parts.push({o:l,color:e,z:n*q_,thick:s,edge:r,glow:a});return this}mesh(t=0){let e=[];for(let{o:s,color:r,z:a,thick:l,edge:o,glow:c}of this.parts){let h=t?Z_(s,t):s;if(!h)continue;let d=new ki(h.pts.map(S=>new ht(...S)));d.holes=h.holes.map(S=>new li(S.map(T=>new ht(...T))));let u=new _r(d,{depth:l,bevelEnabled:!1});u.translate(0,0,a);let f=u.attributes.position.count,m=new Float32Array(f*3),M=new Float32Array(f).fill(c),g=new Yt(r),_=g.clone().lerp(J_.set("#ffffff"),o);for(let{start:S,count:T,materialIndex:b}of u.groups)for(let A=S;A<S+T;A++)(b?_:g).toArray(m,A*3);u.setAttribute("color",new He(m,3)),u.setAttribute("glow",new He(M,1)),u.deleteAttribute("uv"),u.clearGroups(),e.push(u)}if(!e.length)return null;let n=new Ye(u0(e),Wc());return n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,e.forEach(s=>s.dispose()),n}};function $_(){let t=Object.assign(document.createElement("canvas"),{width:256,height:256}),e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let s=0;s<5200;s++){let r=Ze()>.5?255:0,a=Ze()*256,l=Ze()*256,o=Ze()*6.3,c=2+Ze()*9;e.strokeStyle=`rgba(${r},${r},${r},${.05+Ze()*.1})`,e.lineWidth=.6+Ze()*.9;for(let[h,d]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]])e.beginPath(),e.moveTo(a+h,l+d),e.quadraticCurveTo(a+h+c*Math.cos(o)/2+Ze()*2,l+d+c*Math.sin(o)/2,a+h+c*Math.cos(o),l+d+c*Math.sin(o)),e.stroke()}let n=new or(t);return n.wrapS=n.wrapT=_s,n.anisotropy=4,n}var p0={grain:{value:null}};function Qc(i,t=null){return p0.grain.value||=$_(),i.onBeforeCompile=e=>{e.uniforms.uGrain=p0.grain,t&&(e.uniforms.uRef=t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;${t?"":" attribute float glow; varying float vGlow;"}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = position;${t?"":" vGlow = glow;"}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform sampler2D uGrain;${t?" uniform float uRef;":" varying float vGlow;"}`).replace("#include <opaque_fragment>",t?"gl_FragColor = vec4(0., 0., 0., outgoingLight.g / uRef);":`float fleck = texture2D(uGrain, vAt.xy * .8 + vAt.z).g - .5;
           outgoingLight *= 1. + fleck * .2;
           outgoingLight = mix(outgoingLight, diffuseColor.rgb, vGlow);
           gl_FragColor = vec4(outgoingLight, 0.);`)},i}var K_,Wc=()=>K_||=Qc(new Hi({vertexColors:!0,side:Ln}));var j_="varying vec2 uvv; void main() { uvv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",m0=(i,t)=>{let e=new qe;e.setAttribute("position",new Le([-1,-1,0,3,-1,0,-1,3,0],3));let n=new Ye(e,new An({vertexShader:j_,fragmentShader:"varying vec2 uvv;"+i,uniforms:t,depthTest:!1,depthWrite:!1,blending:ci}));n.frustumCulled=!1;let s=new bs;return s.add(n),s.u=t,s};function g0(i,{small:t}){let e=new Jo({canvas:i,antialias:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Xi,e.toneMapping=Rn,e.setClearColor(0,1);let n=new bs,s=new tn(26,1,1,60),r=pt=>{let kt=new Tr(16777215,1),It=kt.shadow.camera;return kt.castShadow=!0,kt.shadow.mapSize.set(pt,pt),It.left=It.bottom=-4.9,It.right=It.top=4.9,It.near=1,It.far=24,kt.shadow.normalBias=.012,kt.shadow.bias=-6e-4,kt.target.position.set(0,.6,0),n.add(kt,kt.target),kt},a=r(t?1536:2048),l=r(1024),o=new br("#ffdca6",1,0,.4,.9,0),c=new N;o.castShadow=!0,o.visible=!1,o.shadow.mapSize.set(t?1024:2048,t?1024:2048),o.shadow.camera.near=.1,o.shadow.camera.far=14,o.shadow.normalBias=.012,o.shadow.bias=-6e-4,n.add(o,o.target);let h=new Mr(16777215,16777215,1),d=new wr(16777215,1);n.add(h,d);let u=new N(-3.4,5.6,4.6).normalize(),f=Math.PI,m={key:.98,sky:.56,fill:.14,torch:0,tint:new Yt("#ffffff")},M={value:1},g={r:0,focus:new N},_=new N,S=new un,T=new N,b=new Ye(new Vi(80,80).rotateX(-f/2),Qc(new Hi({color:16777215}),M));b.receiveShadow=!0,n.add(b);let A={type:bn,minFilter:Qe,magFilter:Qe},E=new Xe(4,4,{...A,samples:4}),p=new Xe(4,4,A),v=new Xe(4,4,{...A,depthBuffer:!1}),C=v.clone(),L=m0("uniform sampler2D a, b; uniform float k; void main() { gl_FragColor = mix(texture2D(a, uvv), texture2D(b, uvv), k); }",{a:{value:null},b:{value:null},k:{value:1}}),F=m0(`uniform sampler2D a, b; uniform float k, most; uniform vec3 bg;
    void main() {
      vec4 c = mix(texture2D(a, uvv), texture2D(b, uvv), k);
      vec3 l = c.rgb + bg * pow(vec3(min(c.a, most)), vec3(1.) + (1. - bg) * .25);
      vec3 s = mix(l * 12.92, 1.055 * pow(max(l, 0.), vec3(1. / 2.4)) - .055, step(.0031308, l));
      gl_FragColor = vec4(s + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.);
    }`,{a:{value:E.texture},b:{value:null},k:{value:0},bg:{value:new Yt},most:{value:1.02}}),k=new Wi,U=t?72:110,G=20,Q=()=>g.r?U*1.6:U,$=()=>g.r?44:G,O=0,K=1,z=1,j=1,gt=[0,0],wt=(pt,kt)=>{pt.position.copy(kt).multiplyScalar(11).add(pt.target.position)},Zt=(pt,kt)=>s.setViewOffset(K,z,gt[0]+pt,gt[1]+kt,K,z),q=new N,vt=new N,Tt=pt=>[(.5+pt*.7548776662)%1,(.5+pt*.569840291)%1];function Gt(){let pt=m;a.color.copy(pt.tint),l.color.copy(pt.tint),h.color.copy(pt.tint),h.groundColor.copy(pt.tint).multiplyScalar(.05),d.color.copy(pt.tint),a.intensity=pt.key*f,d.intensity=pt.fill*f,o.intensity=pt.torch*f,o.visible=pt.torch>0,a.visible=pt.key>0,c.copy(o.position),F.u.most.value=1.02+pt.torch*6}let lt=(pt,kt)=>{M.value=(m.key*pt+m.sky*kt+m.fill)*m.tint.g};return{gl:e,scene:n,camera:s,mood:m,table:b,lens:g,torch:o,bg:F.u.bg.value,shift(pt,kt){gt=[-pt*j,-kt*j]},size(pt,kt,It){j=It,K=Math.round(pt*It),z=Math.round(kt*It),e.setSize(K,z,!1);for(let ne of[E,p,v,C])ne.setSize(K,z);s.aspect=K/z,O=0},frame(pt){if(pt&&(O=0),O>=Q())return!1;if(Gt(),O===0)wt(a,u),l.visible=!1,h.intensity=m.sky*2/3*f,Zt(0,0),lt(u.y,2/3),e.setRenderTarget(E),e.render(n,s),F.u.k.value=0,O=1;else for(let It=t?1:2;It--;){let[ne,oe]=Tt(O),[tt,_t]=Tt(O+311),ot=ne*2*f,Lt=Math.sqrt(oe)*.085;wt(a,vt.set(u.x+Math.cos(ot)*Lt,u.y,u.z+Math.sin(ot)*Lt).normalize()),o.visible&&o.position.set(c.x+Math.cos(ot)*Lt*.8,c.y+Math.sin(ot)*Lt*.8,c.z);let xt=tt*2*f,Ht=Math.sqrt(_t*.985);if(l.visible=!0,l.intensity=m.sky*f,h.intensity=0,wt(l,q.set(Math.cos(xt)*Ht,Math.sqrt(1-Ht*Ht),Math.sin(xt)*Ht)),lt(vt.y,q.y),Zt(Tt(O+77)[0]-.5,Tt(O+77)[1]-.5),g.r){let Nt=Tt(O+153),ie=Nt[0]*2*f,re=Math.sqrt(Nt[1])*g.r;_.copy(s.position),S.copy(s.quaternion),s.position.add(T.set(Math.cos(ie)*re,Math.sin(ie)*re,0).applyQuaternion(S)),s.lookAt(g.focus),s.updateMatrixWorld()}e.setRenderTarget(p),e.render(n,s),o.visible&&o.position.copy(c),g.r&&(s.position.copy(_),s.quaternion.copy(S),s.updateMatrixWorld()),L.u.a.value=v.texture,L.u.b.value=p.texture,L.u.k.value=1/O,e.setRenderTarget(C),e.render(L,k),[v,C]=[C,v],O++}F.u.b.value=v.texture;let kt=Math.min(1,Math.max(0,(O-$())/40));return F.u.k.value=kt*kt*(3-2*kt),e.setRenderTarget(null),e.render(F,k),!0},wake(){O=0},read(pt){let kt=new Uint16Array(4),It=pt?v:E;return e.readRenderTargetPixels(It,60,z-60,1,1,kt),[...kt].map(Rr.fromHalfFloat)},get settled(){return O>=Q()}}}var Jc={};P0(Jc,{D:()=>ex,LEAF:()=>nx,W:()=>tx,at:()=>nl,cross:()=>tl,dot:()=>ix,flap:()=>Zc,float:()=>il,page:()=>$i,post:()=>Yc,vfold:()=>qc});var tx=3.1,ex=4.2,nx=.034,zs=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],mn=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],tl=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ix=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Hr=[0,0,-1],el=(i,t,e)=>({o:i,x:t,y:e,z:tl(t,e)}),nl=(i,[t,e,n=0])=>zs(i.o,zs(mn(i.x,t),zs(mn(i.y,e),mn(i.z,n))));function $i(i,t,e){let n=i>0?t:e;return el([0,0,0],[i*Math.cos(n),i*Math.sin(n),0],Hr)}var Xc=(i,t)=>{let e=(i+t)/2;return[Math.cos(e),Math.sin(e),0]};function qc(i,t,e,n,s,r){let a=i>0?t:e,l=(e-t)/2,o=Math.sin(s)*Math.cos(l),c=Math.cos(s),h=Math.hypot(o,c),d=zs(mn([Math.cos(a),Math.sin(a),0],Math.sin(s)),mn(Hr,r*c)),u=zs(mn(Xc(t,e),c/h),mn(Hr,-r*o/h));return el(mn(Hr,n),mn(d,i),u)}function il(i,t,e,n){return{...$i(i,t,e),o:mn(Xc(t,e),n)}}function Yc(i,t,e,n){let s=$i(i,t,e);return el(mn(s.x,n),mn(Hr,-1),Xc(t,e))}function Zc(i,t,e,n,s,r=.35,a=null){let l=a||$i(i,t,e),o=Math.min(1,Math.max(0,((e-t)/Math.PI-r)/(1-r))),c=o*o*(3-2*o)*Math.PI/2;return el(nl(l,[n,s]),l.x,zs(mn(l.y,Math.cos(c)),mn(l.z,Math.sin(c))))}var{W:Qr,D:ks,LEAF:sx}=Jc,rl=(i,t)=>{i.matrix.fromArray([...t.x,0,...t.y,0,...t.z,0,...t.o,1]),i.matrixWorldNeedsUpdate=!0},di=class{constructor(t){this.paper=t,this.group=new Oe,this.pieces=[],this.art={"-1":new zn,1:new zn}}#e(t,e){if(!t)return null;this.group.add(t);let n={mesh:t,place:e};return this.pieces.push(n),n}#t(t){let e=new zn;return t(e),e}print(t){return this.flat=this.#t(t),this}vfold(t,e,n,s){let r=this.#t(s),a=e*Math.PI/180;return[-1,1].map(l=>this.#e(r.mesh(l),(o,c)=>qc(l,o,c,t,a,n)))}float(t,e,n=[]){let s=this.#t(e);for(let[r,a,l,o]of n)this.#e(this.#t(c=>c.add(rt(-a,0,l,t),o)).mesh(),(c,h)=>Yc(Math.sign(r)||1,c,h,r));return[-1,1].map(r=>this.#e(s.mesh(r),(a,l)=>il(r,a,l,t)))}flap(t,e,n,{from:s=.35,lift:r=0}={}){let a=n.isObject3D?n:this.#t(n).mesh();return a.isMesh&&(a.matrixAutoUpdate=!1),this.#e(a,(l,o)=>Zc(Math.sign(t)||1,l,o,t,e,s,r?il(Math.sign(t)||1,l,o,r):null))}on(t,e,n=1){let s=new Oe,r=e.isObject3D?e:this.#t(e).mesh();s.add(r),s.matrixAutoUpdate=!1,r.matrixAutoUpdate=!0,this.group.add(s);let a={mesh:s,inner:r,get lift(){return t.lift},place:(l,o)=>{let c=t.place(l,o);return{...c,o:nl(c,[0,0,n*.021])}}};return this.pieces.push(a),a}pose(t,e){let n=e-t;if(this.group.visible=n>.03,this.group.visible)for(let s of this.pieces)rl(s.mesh,s.place(t,e))}},sl=(i,t,e,n,s)=>new zn().add(rt(s>0?0:-t,-e/2,t,e,.05),i,0,{thick:n,edge:.25}).mesh();function _0(i,t){let e=new Oe,n=i.length,s=.05,r=sx;i.forEach(g=>e.add(g.group));let a=[];for(let g=0;g<n;g++){let _=new Oe,S=g===0,T=sl(S?t.color:i[g-1].paper,Qr+(S?.08:0),ks+(S?.16:0),r/2,1),b=sl(i[g].paper,Qr,ks,r/2,-1),A=new Oe,E=new Oe;A.add(T),E.add(b);let p=S?t.art.mesh():i[g-1].flat?.mesh(1),v=i[g].flat?.mesh(-1);p&&(p.matrixAutoUpdate=!0,p.position.z=r/2,A.add(p)),v&&(v.matrixAutoUpdate=!0,v.position.z=r/2,E.add(v));for(let C of[T,b,p,v])C&&(C.matrixAutoUpdate=!0);A.matrixAutoUpdate=E.matrixAutoUpdate=!1,_.add(A,E),_.matrixAutoUpdate=!0,e.add(_),a.push({g:_,f:A,b:E,fa:p,ba:v})}let l=new Oe,o=sl(i[n-1].paper,Qr,ks,r,1),c=i[n-1].flat?.mesh(1),h=sl(t.color,Qr+.08,ks+.16,s,1);for(let g of[o,c,h])g&&(g.matrixAutoUpdate=!0,l.add(g));o.position.z=s,c&&(c.position.z=s+r),l.rotation.x=-Math.PI/2,e.add(l);let d=s+r*(n+1.5),u=new zn().add(rt(-ks/2-.08,0,ks+.16,d,.02),t.color,0,{thick:.03,edge:.25}).mesh();e.add(u);let f=g=>g*g*(3-2*g),m=g=>s+r*(n-g+1),M=g=>r*(g+1)+.004;return{root:e,leaves:a,count:n,turn(g,_=0){let S=b=>f(Math.min(1,Math.max(0,g-b)))*Math.PI;a.forEach(({g:b,f:A,b:E},p)=>{let v=S(p),C=v/Math.PI;b.position.y=m(p)*(1-C)+M(p)*C,rl(A,$i(1,v,Math.PI)),rl(E,$i(-1,0,v))}),a.forEach(({fa:b,ba:A},E)=>{b&&(b.visible=S(E)<Math.PI-.02&&(E===0||S(E-1)>.02)),A&&(A.visible=S(E)>.02&&(E===n-1||S(E+1)<Math.PI-.02))}),c&&(c.visible=S(n-1)>.02),i.forEach((b,A)=>{let E=S(A),p=A+1<n?S(A+1):0;b.pose(p,E);let v=a[A].g.position,C=A+1<n?a[A+1].g.position:l.position,L=A+1<n?0:s+r/2;if(A+1===n&&(C.y=0),_&&A===Math.round(g)-1){let U=(v.y-C.y-L)*_;U<0?v.y-=U:C.y+=U}let F=v.y,k=C.y+L;b.group.position.y=(F+k+r)/2});let T=Math.PI/2*f(Math.min(1,g));rl(u,{o:[0,.002,0],x:[0,0,1],y:[-Math.sin(T),Math.cos(T),0],z:tl([0,0,1],[-Math.sin(T),Math.cos(T),0])}),e.position.x=-Qr/2*(1-f(Math.min(1,g)))}}}var hn="#1d2440",De="#fffdf8",x0=(i,t,e=1)=>[...Jt(i-.22*e,t,.16*e),...Jt(i,t+.08*e,.22*e),...Jt(i+.24*e,t,.17*e),...rt(i-.24*e,t-.16*e,.5*e,.16*e)],fi=(i,t,e,n,s=!1)=>{let r=[[0,n*.7],[0,-n*.7],[e,n*.7],[e,-n*.7]].map(([a,l])=>Jt(a,l,n,n,0,360,20)).flat();return $n([...r,...rt(0,-n*.62,e,n*1.24)],i,t,1,s?Math.PI/2:0)},Gs=(i,t,e,n,s)=>$n([{pts:[...Array(13)].map((r,a)=>[a/12*e,Math.sin(a/12*Math.PI)*n]).concat([...Array(11)].map((r,a)=>[(11-a)/12*e,-Math.sin((11-a)/12*Math.PI)*n])),holes:[]}],i,t,1,s),v0=(i,t,e,n,s="#ee7b30")=>{i.add(Jt(t,e,n),s,0).add([...pn([[t-n*.97,e],[t+n*.97,e]],n*.09,!1),...pn([[t,e-n*.97],[t,e+n*.97]],n*.09,!1),...Vr(t-n*1.18,e,n*.83,n*.09,-56,56),...Vr(t+n*1.18,e,n*.83,n*.09,124,236)],hn,1,{edge:.1})},rx=(i,t,e)=>[{pts:[...Array(10)].map((n,s)=>{let r=Math.PI/2+s*Math.PI/5,a=s%2?e*.45:e;return[i+Math.cos(r)*a,t+Math.sin(r)*a]}),holes:[]}];function y0(){let i=new zn,t=1.6;i.add(rt(.2,-2.06,.05,4.12),"#16305e",0);let e=1.13,n=.35,s=(r,a,l,o,c,h)=>{let d=[];for(let b=0;b<=40;b++){let A=-e+b/40*2*e;d.push([A,Math.min(r+Math.sin(A*l+o)*a,Math.sqrt(Math.max(0,e*e-A*A)))])}let u=d.filter(([b,A])=>A>-Math.sqrt(Math.max(0,e*e-b*b))),[f,m]=u[0],[M,g]=u[u.length-1],_=Math.atan2(g,M),S=Math.atan2(m,f),T=[...Array(41)].map((b,A)=>{let E=_-A/40*(_-S+(_>S,0)+(S>_?2*Math.PI:0));return[e*Math.cos(E),e*Math.sin(E)]});i.add([{pts:[...u,...T].map(([b,A])=>[t+b,n+A]),holes:[]}],c,h)};i.add(Jt(t,n,e+.09),De,0).add(Jt(t,n,e),"#ffd36e",1).add(Jt(t+.42,n+.48,.29),"#ff6f4e",2),s(.12,.13,3.1,.6,"#f58ca8",2),s(-.2,.12,3.6,2.4,"#2f9e83",3),s(-.62,.09,3.2,4.6,"#1d6f6a",7);for(let[r,a,l]of[[-.62,.26,.5],[-.3,.22,.78],[.02,.3,.6],[.4,.24,.4]]){i.add(rt(t+r,-.42,a,l+.1),De,5);for(let o=0;o<Math.floor(l/.19);o++)for(let c of[.22,.6])i.add(rt(t+r+a*c,-.16+o*.18,a*.18,.08),"#2b57a5",6,{edge:0})}return i.add(We("AHMAD",t,-1.38,.52),De,1).add(We("HOESIN",t,-1.86,.44),"#f6b93b",1),{color:"#2b57a5",art:i}}function M0(){let i=(t,e,n,s)=>{let r=new zn;s(r);let a=r.mesh(),l=new Oe;return a.matrixAutoUpdate=!0,a.rotation.x=-Math.PI/2,l.add(a),l.position.set(t,.004,e),l.rotation.y=n,l.userData={x:t,y:e,turn:n},l};return[i(2.42,-1.28,-.5,t=>[-1,1].forEach((e,n)=>{t.add($n(cn([-.075,-.12],[.075,-.12],[.06,.5],[0,1.02],[-.03,1]),0,0,1,e*.2),n?"#eef2fa":"#cdd6e6",n*2,{edge:.1}),t.add([...$n(Ci(0,-.55,.22,.075,.29),0,0,1,e*.36),...$n(rt(-.05,-.31,.1,.26),0,0,1,e*.28)],"#1d6f6a",n*2,{thick:.03}),n&&t.add(Jt(0,0,.05),hn,3)})),i(-2.35,.55,-.42,t=>{t.add(rt(-.1,-.72,.2,1.3),"#f6b93b",0,{thick:.09,edge:.15}).add(rt(-.035,-.72,.07,1.3),"#ffd36e",4,{edge:.1}),t.add(cn([-.1,.58],[.1,.58],[0,.92]),"#ffe3c2",0,{thick:.07}).add(cn([-.032,.812],[.032,.812],[0,.92]),hn,3.4),t.add(rt(-.105,-.83,.21,.12),"#cdd6e6",0,{thick:.1}).add(rt(-.1,-1,.2,.18,.05),"#f58ca8",0,{thick:.09})}),i(-1.72,-1.98,.5,t=>t.add(rx(0,0,.24),"#ffd36e")),i(-2.35,-1.2,1.1,t=>t.add(cn([-.24,-.16],[.26,-.1],[-.05,.24]),"#2f9e83")),i(2.3,.35,.7,t=>v0(t,0,0,.27)),i(2.45,1.35,2.2,t=>t.add(fi(-.24,0,.5,.075),De)),i(-2.05,1.95,.9,t=>t.add(Gs(-.25,0,.55,.11,0),"#1d6f6a").add(Gs(-.2,0,.45,.02,0),"#8ad6bb",1)),i(1.15,-2.42,.2,t=>t.add(cn([-.3,-.06],[.28,-.1],[.33,.02],[-.26,.1]),"#5f3f9c")),i(1.75,2.35,-.4,t=>t.add(Jt(0,0,.2,.2,10,190),"#f58ca8")),i(-.5,2.5,.3,t=>t.add(cn([-.2,-.05],[.24,-.09],[.2,.06]),"#8cc8ec"))]}function ax(){let i=new di("#2f9e83");return i.print(t=>{t.add(Jt(0,-.3,2.75,1.45),"#3db195",0);for(let e=0;e<46;e++){let n=Ze()*6.3,s=.5+Ze()*.5;t.add(Gs(Math.cos(n)*2.75*s,-.3+Math.sin(n)*1.4*s,.12+Ze()*.1,.02,1.2+Ze()*.7),Ze()>.5?"#1f7f6c":"#8ad6bb",1,{edge:.1})}}),i.vfold(1.45,76,1,t=>{t.add([{pts:[[-2.5,-.12],[2.5,-.12],[2.5,.35],...Jt(1.55,.35,.95,.75,0,150,18)[0].pts,...Jt(-.2,.55,1.15,.98,25,165,18)[0].pts,...Jt(-1.7,.35,.8,.6,40,180,18)[0].pts],holes:[]}],"#1d6f6a",0),t.add(x0(-1.65,1.32,1.25),De,1).add(x0(1.75,1.42,.95),De,1),t.add(rt(-1.67,.7,.03,.5),"#cfe9df",0).add(rt(1.72,.8,.03,.5),"#cfe9df",0),t.add([...Jt(.75,1.72,.36),...rt(.73,.9,.04,.6)],"#ff6f4e",-1)}),i.vfold(.5,80,1,t=>{t.add(rt(-2.12,-.12,4.24,.24),"#f6b93b",0).add(We("AHMAD",0,.06,1.18,.5,.015),"#f6b93b",0,{thick:.05}).add(We("AHMAD",0,.1,1.18,.5,.015),De,2.4,{thick:.03})}),i.vfold(-.75,80,1,t=>{t.add(rt(-1.9,-.12,3.8,.22),"#c93f35",0).add(We("HOESIN",0,.05,.82,.5,.012),"#c93f35",0,{thick:.05}).add(We("HOESIN",0,.085,.82,.5,.012),"#ffd9c9",2.4,{thick:.03})}),i.flap(-2.42,-1.15,t=>{t.add(rt(-.42,0,.84,.58,.05),"#dfe6f3",0).add(rt(-.36,.07,.72,.45),hn,1),t.add(fi(-.24,.38,.2,.035),"#ff6f4e",2).add(fi(-.24,.26,.34,.035),"#f6b93b",2).add(fi(-.24,.14,.12,.035),"#7ec4e8",2)}),i.flat.add(rt(-2.87,-1.61,.9,.44,.04),"#c4cee2",2).add(rt(-2.79,-1.41,.74,.18),"#98a6c4",3),i.flap(2.45,-.95,t=>v0(t,0,.3,.3)),i.flap(2.62,1.3,t=>{t.add(rt(-.3,0,.6,.62),"#f58ca8",0).add(cn([-.38,.6],[.38,.6],[0,.98]),"#c93f35",1).add(rt(-.08,0,.17,.3),hn,1).add([...rt(-.21,.36,.12,.14),...rt(.1,.36,.12,.14)],"#ffe08a",1)}),i.flap(-2.68,1.25,t=>{t.add(rt(-.03,0,.06,.5),"#7a4a2b",0);for(let[e,n,s]of[[-.14,.5,.2],[.15,.55,.22],[0,.78,.22]])t.add(Jt(e,n,s),"#8ad6bb",1)}),i.flap(-1.1,-1.55,t=>{for(let[e,n]of[[2.2,"#f6b93b"],[1.57,"#ffd36e"],[.95,"#f6b93b"]])t.add(Gs(0,0,.42,.07,e),n,e===1.57?1:0)}),i.flap(1.35,-1.5,t=>{for(let e of[2.3,1.57,.85])t.add(Gs(0,0,.36,.06,e),"#f58ca8",e===1.57?1:0)}),i}function ox(i){let t=new di("#f3f6fd"),e=["#a83232","#e5563f",null,"#efb03f","#7fa3df",null,null,"#7fa3df",null,"#7fa3df"],n=[.72,.95,0,1.2,.6,0,0,.82,0,.55];t.print(c=>{for(let h=0;h<15;h++)c.add(rt(-3+h*.41,-2,.012,4),"#d9e2f5",0,{edge:0});for(let h=0;h<10;h++)c.add(rt(-3,-1.95+h*.41,6,.012),"#d9e2f5",0,{edge:0})}),t.vfold(1.35,78,1,c=>{c.add(rt(-2.45,-.12,4.9,2,.06),"#233a78",0).add(rt(-2.45,1.5,4.9,.42,.05),"#e5563f",1);for(let h=-5;h<=5;h++)h&&c.add(Ci(h*.44,1.93,.07,.025),"#c9d3ea",2);for(let h=0;h<3;h++)for(let d=0;d<10;d++){let u=-2.3+d*.47,f=h===1&&d===3;c.add(rt(u,.98-h*.46,.38,.38,.03),f?"#efb03f":h===0&&d<4?"#1b2e63":"#4a68b8",1),h===0&&d<4&&c.add([...pn([[u+.1,1.08],[u+.28,1.26]],.035),...pn([[u+.1,1.26],[u+.28,1.08]],.035)],"#e5563f",2,{edge:0})}});let s=t.vfold(.35,84,1,c=>{let h="#fffdf8";c.add(rt(-.05,-.12,.1,1.2),h,0);for(let[d,u]of[[.88,.42],[.7,.46],[.52,.42],[.35,.32]])c.add([...Vr(0,d-.1,u,.075,12,168,.17)],h,1);c.add([...Jt(-.17,.08,.2,.14),...Jt(.17,.08,.2,.14)],h,1).add([...Jt(-.17,.08,.08,.05),...Jt(.17,.08,.08,.05)],"#233a78",2,{edge:0}),c.add(rt(-.5,.98,1,.085,.04),h,2),c.add([...Jt(0,1.56,.42,.38),...rt(-.23,1.12,.46,.25,.07)],h,3),c.add([...Jt(-.16,1.54,.115,.125),...Jt(.16,1.54,.115,.125),...cn([-.045,1.33],[.045,1.33],[0,1.42])],"#233a78",4,{edge:0});for(let d=-2;d<=2;d++)c.add(rt(d*.085-.011,1.13,.022,.13),"#233a78",4,{edge:0});c.add([...Jt(-.13,1.57,.03),...Jt(.19,1.57,.03)],"#ffd36e",5,{edge:0})}),r=(c,h)=>d=>d.add([...fi(0,0,c,.055),...$n(fi(0,0,h,.05),c+.05,0,1,1.25)],"#fffdf8",0).add($n([...Jt(0,0,.1),...[-.5,-.1,.3,.7].flatMap(u=>pn([[0,0],[Math.cos(u)*.22,Math.sin(u)*.22]],.045))],c+.05+Math.cos(1.25)*(h+.1),Math.sin(1.25)*(h+.1),1,1.25),"#fffdf8",1),a=t.on(s[1],r(.4,.45),3);a.inner.position.set(.5,1,0),a.inner.rotation.z=.35;let l=t.on(s[0],c=>{c.add([...fi(0,0,.42,.055),...$n(fi(0,0,.4,.05),.46,0,1,1.35)],"#fffdf8",0),c.add(Ci(.55,.68,.27,.06),"#e5563f",1).add(Jt(.55,.68,.22),De,1).add([...pn([[.55,.68],[.55,.83]],.035),...pn([[.55,.68],[.64,.63]],.035)],hn,2,{edge:0}).add([...Jt(.36,.92,.09),...Jt(.74,.92,.09)],"#e5563f",0)},3);l.inner.position.set(-.5,1,0),l.inner.scale.x=-1,l.inner.rotation.z=-.25;let o=e.map((c,h)=>{let d=-2.6+h*.578;return t.flat.add(rt(d-.2,-.82,.4,.4,.05),h===1?"#e5563f":"#cbd7f0",1).add(We(h?String(26+h>30?h-4:26+h):"!",d,-.7,.18),h===1?De:"#233a78",2,{edge:0,thick:.004}),c&&t.flap(d,-.36,u=>u.add(fi(0,.09,n[h]-.1,.095,!0),c,0),{from:.4+h*.03})}).filter(Boolean);return i.wave=a,i.bones=o,i.skeleton=s,t}function lx(i){let t=new di("#ffb35c");t.print(l=>{l.add(rt(-2.9,-1.9,5.8,3.75,.1),"#ffc67f",0),l.add(rt(-1.45,-1.5,2.55,.92,.09),"#f4eee9",1);for(let o=0;o<4;o++)for(let c=0;c<11-(o===3?6:0);c++){let h=o===3&&c===2;l.add(rt(-1.37+(c+(o===3&&c>2?4:0))*.22,-.8-o*.205,h?1.05:.185,.165,.03),Ze()>.93?"#ff6f4e":De,2)}l.add(Jt(1.62,-1.05,.21,.32),"#f4eee9",1).add(rt(1.6,-.92,.04,.12,.02),"#c9b8ac",2)});let e=t.vfold(.75,86,1,l=>{l.add(rt(-.5,-.12,1,.5),"#e4d8d0",-2).add(rt(-1.9,.26,3.8,2.3,.12),"#f4eee9",0,{thick:.05}).add(rt(-1.8,.42,3.6,2.04,.05),"#5b3f8f",2.4);let o=(h,d,u)=>l.add([{pts:[[-1.8,.42],[1.8,.42],...h],holes:[]}],d,u);l.add(Jt(-.75,1.55,.42),"#ffd36e",3.4);let c=(h,d,u,f)=>[...Array(25)].map((m,M)=>{let g=1.8-M*.15;return[g,h+Math.sin(g*u+f)*d]});o(c(1.42,.16,1.7,.4),"#d9527c",4.4),o(c(1.1,.18,2.1,2.2),"#f07a5a",5.4),o(c(.76,.12,2.6,4),"#7a2f63",6.4),l.add(rt(-1.8,2.27,3.6,.19,.03),"#fdf3ec",7.4),l.add([...Jt(-1.68,2.365,.045),...rt(-1.52,2.34,.26,.05,.02),...rt(-1.18,2.34,.2,.05,.02),...rt(-.9,2.34,.22,.05,.02),...rt(1.42,2.34,.28,.05,.02),...Jt(1.3,2.365,.035)],"#5b3f8f",8.4,{edge:0}),l.add(rt(.42,2.285,.42,.16,.07),"#ff6f4e",8.4)}),n=["Fix the bug","Write the test","Read the diff","Take a break"],s=t.on(e[1],l=>l.add(rt(.1,.72,1.5,1.5,.09),"#fdf3ec",0).add(cn([.55,2.2],[.71,2.2],[.63,2.29]),"#fdf3ec",0),12),r=n.map((l,o)=>{let c=1.87-o*.345,h=t.on(e[1],u=>u.add(rt(-.68,-.13,1.36,.28,.07),["#f07a5a","#d9527c","#8a5bb5","#5b3f8f"][o],0).add(Ci(-.52,.01,.075,.022),De,1,{edge:0}).add(We(l,-.38,-.05,.118,0),De,1,{edge:0,thick:.006}),13.4),d=t.on(e[1],u=>u.add(pn([[-.58,.02],[-.53,-.04],[-.43,.09]],.045),De,0).add(rt(-.4,0,.92,.018),De,0,{edge:0}),15.4);for(let u of[h,d])u.inner.position.set(.85,c,0);return d.inner.visible=!1,{row:h,tick:d}}),a=[0,1,2,3,4].map(l=>{let o=t.on(e[1],c=>c.add(We(String(l),.63,2.318,.125),De,0,{edge:0,thick:.006}),9.6);return o.inner.visible=l===4,o});return t.flap(-2.45,-.15,l=>{l.add(Ci(.27,.27,.17,.06),"#5b3f8f",0).add(rt(-.26,0,.52,.56,.05),"#5b3f8f",1).add(rt(-.26,.3,.52,.1),"#ffd36e",2);for(let[o,c]of[[-.12,.2],[.05,.3]])l.add(pn([...Array(8)].map((h,d)=>[o+Math.sin(d*.9)*.03,.64+d/7*c]),.035),De,0)}),t.flap(2.4,.05,l=>{l.add(cn([-.2,0],[.2,0],[.26,.38],[-.26,.38]),"#d9527c",1);for(let[o,c]of[[.7,.55],[1.1,.75],[1.57,.85],[2.05,.75],[2.5,.52]])l.add(Gs(0,.34,c,.085,o),o===1.57?"#1d6f6a":"#2f9e83",0)}),Object.assign(i,{rows:r,digits:a,panel:s}),t}var $c=[["pipx",3,-2.5,.2,.74,1.3,"#e5563f"],["rust-url",1,-1.72,.55,.6,1.62,"#3a7bd5"],["trybuild",1,-1.05,.05,.62,1.02,"#f0a63a"],["delta",1,-.42,.62,.5,1.45,"#d9527c"],["openchamber",2,.5,.15,.84,1.18,"#2f9e83"],["mermaid",1,1.22,.6,.6,1.7,"#f58ca8"],["zip2",1,1.85,.1,.52,.98,"#7fa3df"],["waveform",3,2.5,.5,.76,1.4,"#ef8a4c"],["dill",1,-1.9,-1,.56,.72,"#7ec9a8"],["skill-scanner",1,1.75,-1.05,.86,.76,"#a77bd0"],["fallow",1,-.95,-1.35,.54,.7,"#e2b04a"]];function cx(i){let t=new di("#2a3a70"),e="#ffd773";t.print(r=>{r.add(rt(-3,-.62,6,.5),"#1b2750",0);for(let a=0;a<12;a++)r.add(rt(-2.9+a*.5,-.39,.26,.035),"#ffd773",1,{edge:0});r.add(rt(-.25,-2.05,.5,1.43),"#1b2750",0);for(let a=0;a<4;a++)r.add(rt(-.09,-1.95+a*.36,.035,.2),"#ffd773",1,{edge:0});for(let a=0;a<5;a++)r.add(rt(.33+a*.1,-.6,.055,.46),"#dfe6f7",1,{edge:0});r.add([...rt(-2.95,-1.95,2.55,1.2,.1),...rt(.4,-1.95,2.55,1.2,.1)],"#2f5a78",0)}),t.vfold(1.5,76,1,r=>{r.add([{pts:[[-2.7,-.12],[2.7,-.12],[2.7,.9],[2.1,1.35],[1.5,1],[.7,1.75],[0,1.25],[-.8,1.7],[-1.5,1.05],[-2.2,1.5],[-2.7,1]],holes:[]}],"#1d2b5c",0),r.add(Jt(-1.15,2.05,.34),"#fff1c4",-1,{glow:.75}).add([...Jt(-1.25,2.12,.07),...Jt(-1.02,1.97,.05),...Jt(-1.08,2.2,.035)],"#ecd9a0",0,{edge:0,glow:.6}).add(rt(-1.165,1.3,.03,.5),"#3a4d8f",-1);for(let[a,l,o]of[[.75,2.2,.09],[1.75,1.95,.065],[-2.25,2.1,.07]])r.add([{pts:[...Array(10)].map((c,h)=>{let d=h*Math.PI/5+Math.PI/2,u=h%2?o*.45:o;return[a+Math.cos(d)*u,l+Math.sin(d)*u]}),holes:[]}],"#fff1c4",0,{glow:.8}).add(rt(a-.008,l-.8,.016,.74),"#3a4d8f",-1)});let n=[],s=$c.map(([r,a,l,o,c,h,d],u)=>{let f,m=t.flap(l,o,M=>{let g=c/2,_=Math.min(.15,(c-.17)/Hc(r)),S=u%4;M.add(rt(-g,0,c,h),d,0),S===0?M.add(cn([-g-.06,h-.02],[g+.06,h-.02],[0,h+.36]),"#f3e4d3",1):S===1?M.add([...rt(-g-.04,h-.04,c+.08,.09),...rt(-.02,h,.035,.34)],"#f3e4d3",1).add(Jt(0,h+.36,.04),"#ff6f4e",2,{glow:.8}):S===2?M.add([...rt(-g-.04,h-.04,c+.08,.1),...[0,1,2,3].flatMap(p=>rt(-g+p*c/3.6,h+.05,c/7,.1))],"#f3e4d3",1):M.add(Jt(0,h-.02,g*.92,g*.75,0,180),"#f3e4d3",1),M.add(rt(-g+.03,h-.34,c-.06,.23,.03),De,1).add(We(r,0,h-.27,_),hn,2,{edge:0,thick:.006});let T=c>.7?3:2,b=Math.max(1,Math.floor((h-.72)/.27)),A=[];for(let p=0;p<b;p++)for(let v=0;v<T;v++)A.push([-g+c*(v+.5)/T-.07+(h<.8?(v?.035:-.035)*(T===2):0),h-(h<.8?.56:.6)-p*.27]);let E=new Set([...Array(a)].map((p,v)=>(v*2+u)%A.length));M.add(A.flatMap(([p,v])=>rt(p,v,.14,.17)),"#1b2750",1,{edge:.2}),f=A.filter((p,v)=>E.has(v)),M.add(rt(-.06,0,.12,h<.8?.2:.25,.02),"#7d4630",2)},{from:.3+u%5*.06});for(let[M,g]of f)n.push(t.on(m,_=>_.add(rt(M,g,.14,.17),e,.5,{glow:1,edge:.2})));return m.name=r,m});for(let[r,a,l]of[[-2.6,-1.35,1],[.95,-1.3,.9],[2.6,-1.4,1.05],[-1.42,-1.05,.6],[2.95,-.05,.8],[-2.98,0,.9]])t.flap(r,a,o=>o.add(rt(-.03,0,.06,.24*l),"#6b4632",0).add(cn([-.24*l,.16*l],[.24*l,.16*l],[0,.6*l]),"#2f8f78",1).add(cn([-.18*l,.38*l],[.18*l,.38*l],[0,.76*l]),"#49ad92",2));return i.houses=s,i.lights=n,t}function hx(i){let t=new di("#e2a35f");t.print(n=>{for(let r=0;r<9;r++)n.add(rt(-3.05,-2.08+r*.465,6.1,.225),r%2?"#dc9a54":"#e8ad6c",0,{edge:0,thick:.004});(r=>n.add(r,De,1,{edge:0,thick:.005}))(Ci(0,.62,2.45,.05,2.2).map(r=>({pts:r.pts.map(([a,l])=>[a,Math.min(1.7,l)]),holes:r.holes.map(a=>a.map(([l,o])=>[l,Math.min(1.65,o)]))}))),n.add(rt(-.72,-.35,1.44,2.05),"#c93f35",1,{edge:0,thick:.005}),n.add([...rt(-.75,-.38,.05,2.1),...rt(.7,-.38,.05,2.1),...rt(-.75,-.38,1.5,.05),...Vr(0,-.36,.7,.05,180,360)],De,2,{edge:0,thick:.005})}),t.vfold(1.5,80,1,n=>n.add(rt(-2.5,-.12,5,.62),"#174f58",2)),i.crowd=t.vfold(1.55,80,1,n=>{let s=["#8d5a3b","#c98d5e","#e8b98f","#5f3b28"],r=["#2b57a5","#f6b93b","#2f9e83","#d9527c",De];for(let a=1;a>=0;a--)for(let l=0;l<11;l++){let o=-2.25+l*.45+(a?.2:0),c=.55+a*.42+Ze()*.09;o>2.35||(n.add(rt(o-.18,c-.5,.36,.42,.12),r[(l*2+a)%5],a?-2:0).add(Jt(o,c+.06,.135),s[(l*3+a)%4],a?-1:1).add(Jt(o,c+.09,.142,.13,0,180),hn,a?0:2,{edge:.1}),(l+a)%3===0&&n.add([...pn([[o-.15,c-.15],[o-.25,c+.25]],.075),...pn([[o+.15,c-.15],[o+.25,c+.25]],.075)],s[(l*3+a)%4],a?-1:1))}}),i.hoop=t.vfold(.95,87,1,n=>{n.add(rt(-.1,-.12,.2,1.5),hn,0).add(rt(-.82,1.18,1.64,1.12,.06),De,1,{thick:.04}),n.add([{pts:rt(-.72,1.28,1.44,.92)[0].pts,holes:[rt(-.67,1.33,1.34,.82)[0].pts]},{pts:rt(-.3,1.42,.6,.46)[0].pts,holes:[rt(-.25,1.47,.5,.36)[0].pts]}],"#c93f35",3,{edge:0})}),t.float(1.36,n=>n.add(Ci(0,.52,.31,.055),"#ee6a2c",0,{thick:.04}).add(rt(-.07,.8,.14,.16),"#ee6a2c",0,{thick:.04})),t.flap(-2.3,.45,n=>{n.add([...rt(-.42,0,.07,.75),...rt(.35,0,.07,.75)],hn,0).add(rt(-.6,.6,1.2,.86,.06),"#174f58",1).add(We("SHOTS",0,1.22,.15),"#ffd36e",2,{edge:0,thick:.006}).add([...rt(-.48,.7,.44,.44,.03),...rt(.04,.7,.44,.44,.03)],hn,2)});let e=n=>[...Array(10)].map((s,r)=>{let a=t.flap(-2.3+n,.45,l=>l.add(We(String(r),0,.8,.32),"#ffb35c",3,{edge:0,glow:.4}));return a.mesh.visible=r===0,a});return i.score=[e(-.26),e(.26)],t.flap(2.35,.3,n=>{n.add(rt(-.03,0,.06,.5),hn,0).add([{pts:[[-.36,.4],[.36,.4],[.33,1],[.4,1.3],[.2,1.38],[.1,1.24],[-.1,1.24],[-.2,1.38],[-.4,1.3],[-.33,1]],holes:[]}],"#2b57a5",1).add(We("C",0,.62,.42),"#ffd36e",2).add([...rt(-.35,.44,.7,.05)],"#ffd36e",2)}),t}function ux(i){let t=new di("#c93f35");return t.print(e=>{for(let n=0;n<34;n++){let s=-2.8+n%9*.7,r=-1.75+Math.floor(n/9)*1.12+n%2*.4;r<1.9&&e.add($n(rt(-.09,-.02,.18,.045,.02),s,r,1,n*1.1),n%3?"#e0594b":"#f6b93b",0,{edge:.1})}}),i.envelope=t.vfold(.75,78,1,e=>{e.add(rt(-1.5,-.1,3,2.55,.03),De,0),e.add([...We("HIRE",-.09,1.96,.34,1),...We("THE",.09,1.96,.34,0)],hn,1,{edge:0,thick:.01}).add(We("INTERN",0,1.42,.56),"#c93f35",1,{edge:0,thick:.016})}),t.vfold(.25,78,1,e=>{e.add([{pts:[[-1.85,-.12],[1.85,-.12],[1.85,1.35],[0,.55],[-1.85,1.35]],holes:[]}],"#f7a1b5",0),e.add([{pts:[[-1.85,-.12],[1.85,-.12],[0,.85]],holes:[]}],"#fbc3cf",1).add([{pts:[[-.27,.46],...Jt(0,.5,.27,.27,0,360,22)[0].pts],holes:[]}],"#f6b93b",3).add(We("A",0,.36,.3),"#a83232",4)}),t.flap(-2.45,-.55,e=>{e.add(rt(-.05,0,.1,.62),hn,0).add([...rt(-.34,.55,.68,.42),...Jt(0,.96,.34,.26,0,180)],"#2b57a5",1).add(rt(-.2,.82,.4,.07,.02),hn,2,{edge:0}).add([...rt(.36,.72,.05,.42),...rt(.36,1,.24,.16)],"#f6b93b",2)}),t.flap(2.4,-.5,e=>{for(let[n,s,r]of[[-.2,.62,"#f6b93b"],[.05,.88,"#fbc3cf"],[.28,.55,"#f6b93b"]]){e.add(pn([[0,0],[n*.5,s*.5],[n,s]],.04),"#1d6f6a",0);for(let a=0;a<6;a++)e.add(Jt(n+Math.cos(a*1.05)*.09,s+Math.sin(a*1.05)*.09,.07),r,1);e.add(Jt(n,s,.06),De,2)}}),t}function S0(){let i={};return{extra:i,spreads:[ax(),ox(i),lx(i),cx(i),hx(i),ux(i)]}}var Ee,ji,Kc,al,Ki=!1;function dx(){Ee=new AudioContext,ji=Ee.createGain(),ji.gain.value=0,ji.connect(Ee.destination),Kc=Ee.createBuffer(1,Ee.sampleRate,Ee.sampleRate);let i=Kc.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;let t=Ee.createBuffer(2,Ee.sampleRate*2,Ee.sampleRate);for(let[n,s,r,a]of[[0,4300,.1,1],[1,3900,.9,.5]]){let l=t.getChannelData(n);for(let o=0;o<5;o++)for(let c=0,h=Ee.sampleRate*.03,d=Math.floor((r+o*.055)*Ee.sampleRate);c<h;c++)l[d+c]=Math.sin(c/Ee.sampleRate*s*6.283)*Math.sin(c/h*Math.PI)*a}let e=Ee.createBufferSource();e.buffer=t,e.loop=!0,al=Ee.createGain(),al.gain.value=0,e.connect(al).connect(ji),e.start()}function Ii(i,t,e,n=e,{q:s=.8,wait:r=0,rough:a=0}={}){if(!Ki)return;let l=Ee.currentTime+r,o=i/1e3,c=Ee.createBufferSource(),h=Ee.createBiquadFilter(),d=Ee.createGain();c.buffer=Kc,c.loop=!0,h.type="bandpass",h.Q.value=s,h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(n,l+o),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(t,l+o*.25);for(let u=0;u<a;u++)d.gain.linearRampToValueAtTime(t*(.25+Math.random()*.75),l+o*(.25+.5*(u+1)/a));d.gain.exponentialRampToValueAtTime(1e-4,l+o),c.connect(h).connect(d).connect(ji),c.start(l,Math.random()),c.stop(l+o+.02)}function jc(i,t,e,n){if(!Ki)return;let s=Ee.currentTime,r=i/1e3,a=Ee.createOscillator(),l=Ee.createGain();a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(n,s+r),l.gain.setValueAtTime(t,s),l.gain.exponentialRampToValueAtTime(1e-4,s+r),a.connect(l).connect(ji),a.start(s),a.stop(s+r+.02)}function E0(){return Ee||dx(),Ki=!Ki,Ee.resume(),ji.gain.setTargetAtTime(Ki?.7:0,Ee.currentTime,.05),Ki&&th(),Ki}function th(){Ii(520,.32,1400,3600,{rough:9}),Ii(160,.2,500,300,{wait:.42})}function ol(){Ii(70,.35,1900,900),jc(90,.18,210,120)}function T0(){Ii(25,.5,3200),jc(40,.2,320,200)}function w0(){Ii(900,.12,300,900,{q:.5})}function eh(){Ii(420,.16,500,1500)}function A0(){Ii(260,.4,5200,2600,{rough:5})}function nh(){jc(150,.7,150,62),Ii(40,.12,900)}var b0=!1;function L0(i){Ee&&i!==b0&&(b0=i,al.gain.setTargetAtTime(i?.05:0,Ee.currentTime,.6))}var gn=i=>document.querySelector(i),Pi=i=>[...document.querySelectorAll(i)],rn=document.documentElement,Ue=gn("canvas"),En=Pi("main > section"),Vs=matchMedia("(prefers-reduced-motion: reduce)").matches,Be=(i,t,e)=>Math.min(e,Math.max(t,i)),sn=(i,t,e)=>i+(t-i)*e,Kn=i=>i*i*(3-2*i),ll=["#ff7f5c","#f6b93b","#8cc8ec","#5f3f9c","#0f1838","#16736a","#f7a1b5"].map(i=>new Yt(i)),px=[0,0,0,1,1,1,0],R0={key:.98,sky:.56,fill:.14,tint:new Yt("#ffffff")},ih={key:0,sky:.13,fill:.045,tint:new Yt("#8fa2ff")},C0={key:.36,sky:.36,fill:.13,tint:new Yt("#b9c8ff")},sh=[{at:[-1.95,.5,2.05],to:[.25,.68,-.3],fov:62},{at:[.45,.34,2.4],to:[0,1,0],fov:62},{at:[-.35,.5,2.6],to:[.05,1.05,0],fov:58},{at:[.1,.3,1.95],to:[0,.95,-.4],fov:62},{at:[.3,.42,2],to:[0,1,-.6],fov:58},{at:[-1.6,.35,1.95],to:[.15,1.05,-.2],fov:60}];function mx(){let i=g0(Ue,{small:innerWidth<760}),{camera:t,mood:e}=i,{spreads:n,extra:s}=S0(),r=_0(n,y0()),a=M0();i.scene.add(r.root,...a);let l=2,o=!0,c={w:1,h:1};function h(){o=!matchMedia("(max-width: 59.99rem)").matches;let P=innerWidth,et=Ue.clientHeight,at=c.w>1&&c.w!==P,Dt=U(),Ct=Math.min(l,devicePixelRatio,Math.sqrt(4e6/(P*et))),Kt=o?En[0].getBoundingClientRect().right+24:0;(c.w!==P||c.h!==et||c.dpr!==Ct)&&i.size(P,et,Ct),c={w:P,h:et,dpr:Ct,left:Kt,free:P-Kt,book:o||!rn.classList.contains("inside")?et:et*.44},T(),k(),at&&!v&&(Q(),scrollTo(0,_[Dt]),p=Dt)}let d=new N,u=new N,f=new N,m={in:0,full:0,x:0,y:0,tx:0,ty:0},M={x:.3,y:.1,tx:.3,ty:.1};function g(P){let et=P-Math.floor(P),at=1-Kn(Be(P,0,1)),Dt=Math.tan(13*Math.PI/180),Ct=2*Dt,Me=Math.max(7.35*c.book/(Ct*c.free),(o?5.7:5.3)/Ct)*sn(1,.92,at),fe=Math.sin(et*Math.PI)*.1-at*.32;d.set(Math.sin(fe)*.8,sn(.6,.8,at),Math.cos(fe)*.8).normalize(),t.position.copy(d).multiplyScalar(Me),t.position.y+=sn(.78,.1,at),u.set(0,sn(.78,.1,at),0);let Ce=m.in,Cn=sh[Be(Math.round(P),1,sh.length)-1],kn=1-m.full,es=Dt*c.h/c.book;if(Ce){let hl=c.h>c.w*1.1,ul=m.x*-.62,dl=m.y*.3;d.set(...Cn.at),d.x+=m.x*.3,d.y+=m.y*.12,f.set(...Cn.to).sub(d);let Wr=Math.hypot(f.x,f.z),y=Math.atan2(f.x,-f.z)-ul,D=Math.atan2(f.y,Wr)+dl;f.set(Math.sin(y)*Math.cos(D),Math.sin(D),-Math.cos(y)*Math.cos(D)).multiplyScalar(3).add(d),t.position.lerp(d,Ce),u.lerp(f,Ce),es=sn(es,Math.tan((hl?Cn.fov+14:Cn.fov)/2*Math.PI/180),Ce)}t.fov=2*Math.atan(es)*180/Math.PI,t.near=.04**Ce,i.lens.r=Ce>.99?.02:0,i.shift(c.left/2*kn,o?0:(c.book*.02-(c.h-c.book)/2)*kn),t.lookAt(u),t.updateMatrixWorld()}let _=[],S=innerHeight,T=()=>{_=En.map(P=>P.offsetTop),S=parseFloat(getComputedStyle(En[0]).minHeight)||innerHeight},b=P=>_[P+1]-S,A=P=>{let et=0;for(let at=0;at<_.length-1&&P>b(at);at++)et=at+Math.min(1,(P-b(at))/S);return et},E=P=>{let et=Math.min(_.length-2,Math.floor(P));return P===et?_[et]:b(et)+(P-et)*S},p=0,v=null,C=null,L=!0,F=0,k=()=>{L=!0},U=()=>C?.i??Math.round(p);function G(P,et=1150,at){P=Be(P,0,En.length-1);let Dt=scrollY,Ct=at??_[P];if(rn.style.scrollSnapType="none",Vs){scrollTo(0,Ct),rn.style.scrollSnapType="";return}C={i:P,a:Dt,b:Ct,t0:performance.now(),ms:et}}let Q=()=>{C&&(C=null,rn.style.scrollSnapType="")};addEventListener("wheel",Q,{passive:!0}),addEventListener("touchstart",Q,{passive:!0}),addEventListener("scroll",k,{passive:!0});let $=new Set,O=(P,et,at)=>{let Dt={t0:performance.now(),ms:Vs?1:P,step:et,done:at};return $.add(Dt),k(),Dt},K=(P,et)=>{let at=P.index?P.toNonIndexed():P,Dt=at.attributes.position.count,Ct=new Yt(et),Kt=new Float32Array(Dt*3);for(let fe=0;fe<Dt;fe++)Ct.toArray(Kt,fe*3);at.setAttribute("color",new He(Kt,3)),at.setAttribute("glow",new He(new Float32Array(Dt),1)),at.deleteAttribute("uv"),at.computeVertexNormals();let Me=new Ye(at,Wc());return Me.castShadow=Me.receiveShadow=!0,Me},z=new Oe,j=.21;z.add(K(new xr(j,7),"#f08a3c"));for(let[P,et,at,Dt]of[[j,0,0,0],[j,0,Math.PI/2,0],[j*.8,j*.6,0,Math.PI/2],[j*.8,-j*.6,0,Math.PI/2]]){let Ct=new vr(P,.0075,6,48).rotateY(at).rotateX(Dt).translate(0,et,0);z.add(K(Ct,"#1d2440"))}z.rotation.set(.5,.4,.3);let gt=z.rotation.x,wt=new N(.75,.2,1.35),Zt=new N(0,1.4,-.52);z.position.copy(wt),n[4].group.add(z);let q=(...P)=>{let et=new qe;return et.setAttribute("position",new Le(P.flat(),3)),et},vt=[.62,0,0],Tt=[-.42,0,0],Gt=[-.42,-.2,0],lt=new Oe;lt.add(K(q(vt,Tt,[-.5,.09,.42],vt,[-.5,.09,-.42],Tt),"#fffdf8"),K(q(vt,Tt,[-.42,.04,.09],vt,Gt,Tt,vt,Tt,Gt),"#d9e4f7"));let pt=new N(.95,.23,1.3);lt.position.copy(pt),lt.rotation.set(0,.5,.12),n[5].group.add(lt);let kt=!1,It=0,ne=0,oe=P=>s.score.forEach((et,at)=>et.forEach((Dt,Ct)=>{Dt.mesh.visible=Ct===Math.floor(P/(at?1:10))%10}));function tt(){if(kt)return;kt=!0,eh();let P=ne++%4!==2,et=z.position.clone(),at=Zt.clone().add(new N(P?0:.3,.12,P?0:.12)),Dt=P?new N(.05,.2,-.35):new N(1.5,.2,.7);O(900,Ct=>{z.position.lerpVectors(et,at,Ct),z.position.y+=Math.sin(Ct*Math.PI)*1.15,z.rotation.x=gt-Ct*7},()=>{P&&(It++,oe(Math.min(99,It)),O(900,Kt=>{for(let Me of s.crowd)Me.lift=Math.abs(Math.sin(Kt*Math.PI*3))*.16*(1-Kt)},()=>{for(let Kt of s.crowd)Kt.lift=0}));let Ct=z.position.clone();P?A0():nh(),O(420,Kt=>{z.position.lerpVectors(Ct,Dt,Kt),z.position.y=sn(Ct.y,Dt.y,Kt*Kt)+(P?0:Math.sin(Kt*Math.PI)*.3)},()=>nh()||O(1100,Kt=>{z.position.lerpVectors(Dt,wt,Kn(Kt)),z.position.y=.2+Math.abs(Math.sin(Kt*Math.PI*3))*.5*(1-Kt)**1.5,z.rotation.x=gt-7+Kt*7},()=>{kt=!1}))})}let _t=new Rs([[.95,.23,1.3],[2.3,.9,.9],[2.7,1.9,-.9],[.4,3,-1.7],[-2.5,2.2,-.6],[-2.2,1.2,1.4],[-.4,.5,1.7]].map(P=>new N(...P)),!0,"centripetal"),ot=new N;function Lt(){if(kt)return;kt=!0,eh();let P=lt.quaternion.clone(),et=new un,at=new N(1,0,0);O(3e3,Dt=>{let Ct=Kn(Dt);_t.getPointAt(Ct%1,lt.position),_t.getTangentAt(Ct%1,ot),et.setFromUnitVectors(at,ot);let Kt=Math.min(1,Dt*8,(1-Dt)*8);lt.quaternion.slerpQuaternions(P,et,Kt)},()=>{lt.position.copy(pt),lt.quaternion.copy(P),kt=!1})}let xt=4;function Ht(P){ol();let et=!P.tick.inner.visible;P.tick.inner.visible=et,xt+=et?-1:1,s.digits.forEach((at,Dt)=>{at.inner.visible=Dt===xt}),O(260,at=>{P.row.inner.position.z=Math.sin(at*Math.PI)*-.05,P.row.inner.scale.setScalar(1-Math.sin(at*Math.PI)*.05)}),xt===0&&O(1500,at=>{s.rows.forEach((Dt,Ct)=>{let Kt=Be(at*2-Ct*.18,0,1);Dt.row.inner.rotation.z=Dt.tick.inner.rotation.z=Math.sin(Kt*Math.PI*3)*.05*(1-Kt)})})}let Nt=()=>ol()||O(1500,P=>{s.wave.inner.rotation.z=.35+Math.sin(P*Math.PI*6)*.28*Math.sin(P*Math.PI)}),ie=(P,et=.16)=>ol()||O(520,at=>{P.lift=Math.sin(at*Math.PI)*et},()=>{P.lift=0});function re(P){ie(P),Pi(".merged .lit").forEach(Ct=>Ct.classList.remove("lit"));let et=gn(`[data-house="${P.name}"]`);if(et.classList.add("lit"),Y)return J(et);let at=scrollY+et.getBoundingClientRect().top-(o?innerHeight*.4:Ue.clientHeight+24),Dt=Be(at,_[4],Math.max(_[4],b(4)));Math.abs(Dt-scrollY)>8&&(rn.style.scrollSnapType="none",C={i:4,a:scrollY,b:Dt,t0:performance.now(),ms:Vs?1:500})}let he=[[],[],[],[],[],[]],I=(P,et,at)=>et&&et.traverse(Dt=>{Dt.isMesh&&(Dt.userData.tap=at,he[P].push(Dt))});n[1].pieces.forEach(P=>{(P.mesh.isGroup||P.skeleton)&&I(1,P.mesh,Nt)}),s.skeleton.forEach(P=>I(1,P.mesh,Nt)),s.bones.forEach(P=>I(1,P.mesh,()=>ie(P,.3))),s.rows.forEach(P=>I(2,P.row.mesh,()=>Ht(P))),s.houses.forEach(P=>I(3,P.mesh,()=>re(P))),I(4,z,tt),I(4,s.hoop[0].mesh,tt),I(4,s.hoop[1].mesh,tt),I(5,lt,Lt),s.envelope.forEach(P=>I(5,P.mesh,Lt));let ge=new Ar,te=new ht,_e=new ht;function mt(P){let et=Ue.getBoundingClientRect();te.set((P.clientX-et.left)/et.width*2-1,1-(P.clientY-et.top)/et.height*2),ge.setFromCamera(te,t);let at=Math.round(p);if(Math.abs(p-at)>.12)return null;if(at===0)return ge.intersectObject(r.leaves[0].f,!0).length?{userData:{tap:()=>G(1)}}:null;let Dt=()=>ge.intersectObjects(he[at-1],!1)[0]?.object,Ct=Dt();if(Ct||P.type!=="pointerup")return Ct;let Kt=te.x,Me=te.y,fe=P.pointerType==="mouse"?8:20;for(let Ce=0;Ce<8;Ce++){let Cn=Ce*Math.PI/4;te.set(Kt+Math.cos(Cn)*fe*2/et.width,Me+Math.sin(Cn)*fe*2/et.height),ge.setFromCamera(te,t);let kn=Dt();if(kn)return kn}}let Te=P=>{let et=Ue.getBoundingClientRect();M.tx=(P.clientX-et.left)/et.width*2-1,M.ty=1-(P.clientY-et.top)/et.height*2,(Y||ct)&&k()},Ut=null;Ue.addEventListener("pointerdown",P=>{Te(P),!(!Y||P.button||!P.isPrimary)&&(P.stopImmediatePropagation(),Ut={x:P.clientX,y:P.clientY,tx:m.tx,ty:m.ty,moved:!1},Ue.setPointerCapture(P.pointerId))}),addEventListener("pointermove",P=>{if(P.isPrimary&&Te(P),!Y)return;if(P.pointerType==="mouse"){m.tx=M.tx,m.ty=M.ty,Ue.style.cursor=mt(P)?"pointer":"default";return}if(!Ut)return;let et=P.clientX-Ut.x,at=P.clientY-Ut.y;Math.hypot(et,at)>8&&(Ut.moved=!0),Ut.moved&&(m.tx=Be(Ut.tx-et/c.w*2.2,-1,1),m.ty=Be(Ut.ty+at/c.h*2.2,-1,1))}),Ue.addEventListener("pointerup",P=>{let et=Ut;Ut=null,Y&&et&&!et.moved&&(J(),mt(P)?.userData.tap?.())}),Ue.addEventListener("pointercancel",()=>{Ut=null}),Ue.addEventListener("pointerdown",P=>{P.button||!P.isPrimary||Y||(Q(),v={y0:scrollY,x:P.clientX,y:P.clientY,p,last:P.clientX,v:0,t:performance.now(),moved:!1,id:P.pointerId})}),Ue.addEventListener("pointermove",P=>{if(Y||v&&P.pointerId!==v.id)return;if(v&&P.pointerType==="mouse"&&!P.buttons)return Qt(P);if(!v){P.pointerType==="mouse"&&(Ue.style.cursor=mt(P)?"pointer":"grab");return}let et=P.clientX-v.x;if(!v.moved&&Math.abs(et)>7&&Math.abs(et)>Math.abs(P.clientY-v.y)&&(v.moved=!0,Ue.setPointerCapture(v.id),Ue.classList.add("held"),Ue.style.cursor="",rn.style.scrollSnapType="none"),!v.moved)return;let at=performance.now();v.v=sn(v.v,(P.clientX-v.last)/Math.max(1,at-v.t),.5),v.last=P.clientX,v.t=at;let Dt=Math.round(v.p),Ct=Be(v.p-et/(Math.min(c.free,1100)*.72),Math.max(0,Dt-1),Math.min(En.length-1,Dt+1));scrollTo(0,E(Ct)),p=Ct,k()});let Qt=P=>{if(!v||P.pointerId!==v.id)return;let et=v;if(v=null,Ue.classList.remove("held"),et.moved){let at=Math.round(et.p),Dt=p-at,Ct=performance.now()-et.t<100&&Math.abs(et.v)>.45&&Math.sign(-et.v)===Math.sign(Dt),Kt=Math.abs(Dt)>.35||Ct?at+Math.sign(Dt):at;G(Kt,650,Kt===at?Be(et.y0,_[at],Math.max(_[at],b(at))):void 0)}else P.type==="pointerup"&&mt(P)?.userData.tap?.()};Ue.addEventListener("pointerup",Qt),Ue.addEventListener("pointercancel",Qt);let w=gn("[data-step]"),x=gn("[data-lamp]"),B=gn("[data-sound]"),nt=gn(".note"),Y=!1,ct=!1,ut=0,X=null,J=P=>{nt.textContent="",nt.hidden=!P,P&&nt.append(...[...P.children].map(et=>et.cloneNode(!0)))};function ft(P){if(P===Y||P&&U()===0)return;Q(),P&&Math.abs(p-U())>.001&&(scrollTo(0,_[U()]),p=U()),Y=P,rn.classList.remove("dipping"),J(),w0(),gn("main").inert=P,Ue.style.cursor="",P&&(rn.classList.add("inside"),h(),m.x=m.tx=m.y=m.ty=0),rn.classList.toggle("leaving",!P),w.lastElementChild.textContent=P?"Step back":"Step inside",w.setAttribute("aria-pressed",P);let et=m.in,at=m.full;X&&$.delete(X),X=O(1500,Dt=>{let Ct=Kn(Kn(Dt));m.in=sn(et,+P,Ct),m.full=sn(at,+P,Ct)},()=>{X=null,P||(rn.classList.remove("inside","leaving"),h())})}w.addEventListener("click",()=>ft(!Y)),x.addEventListener("click",()=>{ct=!ct,x.setAttribute("aria-pressed",ct),rn.classList.toggle("dark",ct),T0();let P=ut;O(500,et=>{ut=sn(P,+ct,et)})}),B.addEventListener("click",()=>{B.setAttribute("aria-pressed",E0())});let Pt=Vs||A(scrollY)>0;function R(){Pt||Y||p<.12||(Pt=!0,!(p>.6)&&(rn.classList.add("dipping"),X=O(3400,P=>{m.in=m.full=Kn(Be(P/.3,0,1))*(1-Kn(Be((P-.55)/.45,0,1)))*Be(1-(p-1)*2,0,1),(P>.8||p>1.05)&&rn.classList.remove("dipping")},()=>{X=null})))}let Z=new N;function st(){_e.set(M.x,M.y),ge.setFromCamera(_e,t);let P=ge.ray,et=sn((-.3-P.origin.z)/Math.min(-.01,P.direction.z),2.6,m.in);i.torch.target.position.copy(P.origin).addScaledVector(P.direction,et),i.torch.target.position.y=Math.max(0,i.torch.target.position.y),i.torch.position.set(1.5-M.x*.9,1.7,5.2).lerp(Z.set(.55,.12,.1).applyQuaternion(t.quaternion).add(t.position),m.in),i.torch.angle=sn(.3,.42,m.in),i.torch.distance=sn(9,7,m.in)}Pi("[data-next]").forEach(P=>P.addEventListener("click",()=>{ft(!1),G(U()+1)})),Pi("[data-prev]").forEach(P=>P.addEventListener("click",()=>{ft(!1),G(U()-1)})),Pi('a[href^="#"]').forEach(P=>P.addEventListener("click",et=>{et.preventDefault();let at=En.findIndex(Dt=>"#"+Dt.id===P.hash);history.replaceState(null,"",P.hash),En[at].tabIndex=-1,En[at].focus({preventScroll:!0}),G(at,900+260*Math.abs(at-U()))})),addEventListener("keydown",P=>{if(!(P.repeat||P.altKey||P.metaKey||P.ctrlKey||gn("dialog").open)){if(P.key==="Escape")return ft(!1);P.key.startsWith("Arrow")&&ft(!1),P.key==="ArrowRight"?G(U()+1):P.key==="ArrowLeft"&&G(U()-1)}}),Pi("[data-house]").forEach(P=>{let et=s.houses.find(at=>at.name===P.dataset.house);P.addEventListener("pointerenter",at=>{at.pointerType==="mouse"&&!et.lift&&ie(et)})});let dt=Pi("nav a"),yt=i.bg,bt=gn("[data-prev]"),Wt=gn("[data-next]"),it=-1,$t=0;function Bt(){Math.abs(p-4)>.9?$t!==0&&($t=0):!$t&&Math.abs(p-4)<.06&&($t=.01,O(1900,P=>{$t=Math.max(.01,P*s.lights.length)})),s.lights.forEach((P,et)=>{P.inner.visible=et<Math.floor($t)})}let Et=new Yt;function se(){let P=Math.min(ll.length-2,Math.floor(p)),et=p-P,at=Kn(Be((et-.2)/.6,0,1)),Dt=P===4?1-at:P===3?at:0;yt.lerpColors(ll[P],ll[P+1],at),ut&&yt.lerp(Et.copy(yt).multiply(ih.tint).multiplyScalar(.2),ut),rn.style.setProperty("--page",`#${yt.getHexString()}`);for(let fe of["key","sky","fill"])e[fe]=sn(sn(R0[fe],C0[fe],Dt),ih[fe],ut);e.tint.lerpColors(R0.tint,C0.tint,Dt).lerp(ih.tint,ut),e.torch=ut*1.25;let Ct=Kn(Be(p/.7,0,1));for(let fe of a){let{x:Ce,y:Cn,turn:kn}=fe.userData;fe.visible=p<.7,fe.position.x=Ce*(1+Ct*1.6),fe.position.z=Cn*(1+Ct*1.6),fe.rotation.y=kn+Ct*Math.sign(Ce)*.9}Bt(),r.turn(p+F,m.in);for(let fe of n)for(let Ce of fe.pieces)Ce.lift&&(Ce.mesh.matrix.elements[13]+=Ce.lift);let Kt=fe=>Kn(Be((1-Math.abs(p-fe)-.72)/.28,0,1));z.scale.setScalar(Math.max(.001,Kt(5))),lt.scale.setScalar(Math.max(.001,Kt(6))),g(p),ut&&st();let Me=Be(Math.round(p),0,En.length-1);Me!==it&&(it=Me,rn.classList.toggle("pale",!!px[Me]),bt.disabled=w.disabled=Me===0,Wt.disabled=Me===En.length-1,dt.forEach(fe=>fe.hash==="#"+En[Me].id?fe.setAttribute("aria-current","true"):fe.removeAttribute("aria-current")),gn("meta[name=theme-color]").content=`#${ll[Me].getHexString()}`)}let Re=!1;function _n(){Re=!0,ge.setFromCamera(te,t),t.getWorldDirection(f);let P=ge.intersectObject(n[Math.round(p)-1].group,!0).find(Ct=>Ct.object.visible),{origin:et,direction:at}=ge.ray,Dt=Math.min(P?.distance??9,at.y<0?et.y/-at.y:9);i.lens.focus.copy(t.position).addScaledVector(f,Be(Dt===9?3:Dt*at.dot(f),.5,5))}let Hs=0,pi=0,ts=-1;function Qs(P){requestAnimationFrame(Qs);let et=Math.min(100,P-Hs);if(Hs=P,C){let Ct=Be((P-C.t0)/C.ms,0,1);scrollTo(0,sn(C.a,C.b,Ct<.5?4*Ct**3:1-(-2*Ct+2)**3/2)),Ct===1&&Q(),L=!0}let at=L;L=!1;for(let[Ct,Kt]of[[m,Y],[M,ct]])for(let Me of["x","y"]){let fe=Ct["t"+Me]-Ct[Me];Kt&&fe&&(Ct[Me]=Math.abs(fe)<.002?Ct["t"+Me]:Ct[Me]+fe*(1-Math.exp(-et/110)),at=!0)}if(!v?.moved){let Ct=A(scrollY),Kt=Ct-p;Math.abs(Kt)>4e-4?(p=Vs||C?Ct:p+Kt*(1-Math.exp(-et/65)),at=!0):Kt&&(p=Ct,at=!0),R()}let Dt=Math.floor(p+.5);Dt!==ts&&(ts>=0&&th(),ts=Dt),L0(ut>.5||Y&&ts===4);for(let Ct of[...$]){let Kt=Be((P-Ct.t0)/Ct.ms,0,1);Ct.step(Kt),at=!0,Kt===1&&($.delete(Ct),Ct.done?.(),L=!0)}at?(se(),Re=!1):m.in&&!Re&&_n(),pi=at&&et>34?pi+et:0,pi>700&&c.dpr>=1&&(l=c.dpr*.75,pi=0,h()),i.frame(at)}oe(0),addEventListener("resize",h),Ue.addEventListener("webglcontextrestored",k),gn("main").addEventListener("focusin",P=>{let et=En.indexOf(P.target.closest("section"));if(P.target===En[et]||!P.target.matches(":focus-visible"))return;let at=scrollY+P.target.getBoundingClientRect().top-(o?innerHeight*.4:Ue.clientHeight+24);G(et,500,Be(at,_[et],Math.max(_[et],b(et))))}),new ResizeObserver(()=>{T(),k()}).observe(gn("main")),h(),p=A(scrollY),se(),document.fonts?.ready.then(h),!Vs&&p===0&&setTimeout(()=>O(1500,P=>{F=p<.01?Math.sin(P*Math.PI)**2*.2:0},()=>{F=0}),700),requestAnimationFrame(Qs),location.search==="?lab"&&(window.lab={VIEWS:sh,eye:m,hand:M,wake:k,step:ft,go:P=>{scrollTo(0,_[P]),p=P,Pt=!0,k()},stage:i,extra:s,ball:z,plane:lt,draw:se,set p(P){p=P},acts:$,get p(){return p},scrollToPage:G,taps:he,camera:t,book:r,HOUSES:$c})}var cl=gn("dialog");Pi(".photo").forEach(i=>i.addEventListener("click",()=>{let t=i.firstElementChild,e=cl.firstElementChild;e.src=t.dataset.full,e.alt=t.alt,cl.showModal()}));cl.addEventListener("click",()=>cl.close());try{mx()}catch(i){rn.classList.add("flat"),console.warn("The book needs WebGL, so this is the plain version.",i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
