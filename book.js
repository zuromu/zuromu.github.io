var N0=Object.defineProperty;var U0=(i,t)=>{for(var e in t)N0(i,e,{get:t[e],enumerable:!0})};var Hh=0,jl=1,Qh=2;var tc=0,Vi=1,Wh=2,As=3,Si=0,en=1,Mn=2,ii=0,Ls=1,ec=2,nc=3,ic=4,Xh=5;var Hi=100,qh=101,Yh=102,Zh=103,Jh=104,$h=200,Kh=201,jh=202,tu=203,sc=204,rc=205,eu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,Ta=0,wa=1,Aa=2,us=3,La=4,Ra=5,Ca=6,Ia=7,oo=0,hu=1,uu=2,Sn=0,ac=1,oc=2,lc=3,cc=4,hc=5,uc=6,dc=7;var fc=300,si=301,bi=302,Ar=303,Lr=304,ds=1e3,On=1001,Pa=1002,we=1003,lo=1004;var pc=1005;var ke=1006,du=1007;var Qi=1008;var an=1009,mc=1010,gc=1011,Rs=1012,co=1013,Cn=1014,on=1015,gn=1016,ho=1017,uo=1018,Wi=1020,_c=35902,xc=35899,vc=1021,yc=1022,In=1023,zn=1026,Gn=1027,Mc=1028,fo=1029,Ei=1030,po=1031;var mo=1033,Rr=33776,Cr=33777,Ir=33778,Pr=33779,go=35840,_o=35841,xo=35842,vo=35843,yo=36196,Mo=37492,So=37496,bo=37488,Eo=37489,Dr=37490,To=37491,wo=37808,Ao=37809,Lo=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Do=37815,No=37816,Uo=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,ko=36492,Go=36494,Vo=36495,Ho=36283,Qo=36284,Nr=36285,Wo=36286;var Zs=2300,Da=2301,ba=2302,kl=2303,Gl=2400,Vl=2401,Hl=2402;var fu=3200;var Xo=0,pu=1,ri="",fn="srgb",Js="srgb-linear",$s="linear",de="srgb";var Ea=7680;var mu=519,gu=512,_u=513,xu=514,Sc=515,vu=516,yu=517,bc=518,Ec=519,Mu=35044;var Tc="300 es",vn=2e3,fs=2001;function F0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var O0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(O0.Float16Array=Float16Array);function B0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=Ks("canvas");return i.style.display="block",i}var lh={},ps=null;function wc(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function bu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=bu(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=bu(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bn(...i){let t=i.join(" ");t in lh||(lh[t]=!0,Wt(...i))}function Eu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tu={[Ta]:Ta,[Aa]:Ca,[La]:La,[us]:Ra,[wa]:wa,[Ca]:Aa,[Ia]:Ia,[Ra]:us},kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,js=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function z0(i,t){return(i%t+t)%t}function pl(i,t,e){return(1-e)*i+e*t}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function G0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],S=r[a+3];if(d!==S||o!==u||c!==f||h!==m){let g=o*u+c*f+h*m+d*S;g<0&&(u=-u,f=-f,m=-m,S=-S,g=-g);let _=1-l;if(g<.9995){let b=Math.acos(g),w=Math.sin(b);_=Math.sin(_*b)/w,l=Math.sin(l*b)/w,o=o*_+u*l,c=c*_+f*l,h=h*_+m*l,d=d*_+S*l}else{o=o*_+u*l,c=c*_+f*l,h=h*_+m*l,d=d*_+S*l;let b=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=b,c*=b,h*=b,d*=b}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=l*m+h*d+o*f-c*u,t[e+1]=o*m+h*u+c*d-l*f,t[e+2]=c*m+h*f+l*u-o*d,t[e+3]=h*m-l*d-o*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),u=o(n/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=n+l+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+o*c+a*d-l*h,this.y=n+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new N,ch=new rn,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],S=s[0],g=s[3],_=s[6],b=s[1],w=s[4],E=s[7],A=s[2],T=s[5],p=s[8];return r[0]=a*S+l*b+o*A,r[3]=a*g+l*w+o*T,r[6]=a*_+l*E+o*p,r[1]=c*S+h*b+d*A,r[4]=c*g+h*w+d*T,r[7]=c*_+h*E+d*p,r[2]=u*S+f*b+m*A,r[5]=u*g+f*w+m*T,r[8]=u*_+f*E+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,f=c*r-a*o,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(l*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*o)*S,t[5]=(s*r-l*e)*S,t[6]=f*S,t[7]=(n*o-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new $t,hh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var ae=V0();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=Ks("canvas")),$i.width=t.width,$i.height=t.height;let s=$i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Q0=0,xl=new N,tn=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=ke,a=Qi,l=In,o=an,c=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Cs(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=fc;tn.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],f=o[5],m=o[9],S=o[2],g=o[6],_=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(f+1)/2,A=(_+1)/2,T=(h+u)/4,p=(d+S)/4,y=(m+g)/4;return w>E&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=p/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=y/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-S)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,d,u,f,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,d,u,f,m,S,g)}set(t,e,n,s,r,a,l,o,c,h,d,u,f,m,S,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=o,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=S,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=l*h,S=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=f+m*c,e[5]=u-S*c,e[9]=-l*o,e[2]=S-u*c,e[6]=m+f*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,f=o*d,m=c*h,S=c*d;e[0]=u+S*l,e[4]=m*l-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=f*l-m,e[6]=S+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,f=o*d,m=c*h,S=c*d;e[0]=u-S*l,e[4]=-a*d,e[8]=m+f*l,e[1]=f+m*l,e[5]=a*h,e[9]=S-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=l*h,S=l*d;e[0]=o*h,e[4]=m*c-f,e[8]=u*c+S,e[1]=o*d,e[5]=S*c+u,e[9]=f*c-m,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,f=a*c,m=l*o,S=l*c;e[0]=o*h,e[4]=S-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*o,f=a*c,m=l*o,S=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=l*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,X0)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ui.crossVectors(n,un),ui.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ui.crossVectors(n,un)),ui.normalize(),Jr.crossVectors(un,ui),s[0]=ui.x,s[4]=Jr.x,s[8]=un.x,s[1]=ui.y,s[5]=Jr.y,s[9]=un.y,s[2]=ui.z,s[6]=Jr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],S=n[6],g=n[10],_=n[14],b=n[3],w=n[7],E=n[11],A=n[15],T=s[0],p=s[4],y=s[8],P=s[12],C=s[1],O=s[5],V=s[9],F=s[13],Q=s[2],W=s[6],J=s[10],B=s[14],tt=s[3],H=s[7],et=s[11],mt=s[15];return r[0]=a*T+l*C+o*Q+c*tt,r[4]=a*p+l*O+o*W+c*H,r[8]=a*y+l*V+o*J+c*et,r[12]=a*P+l*F+o*B+c*mt,r[1]=h*T+d*C+u*Q+f*tt,r[5]=h*p+d*O+u*W+f*H,r[9]=h*y+d*V+u*J+f*et,r[13]=h*P+d*F+u*B+f*mt,r[2]=m*T+S*C+g*Q+_*tt,r[6]=m*p+S*O+g*W+_*H,r[10]=m*y+S*V+g*J+_*et,r[14]=m*P+S*F+g*B+_*mt,r[3]=b*T+w*C+E*Q+A*tt,r[7]=b*p+w*O+E*W+A*H,r[11]=b*y+w*V+E*J+A*et,r[15]=b*P+w*F+E*B+A*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],S=t[7],g=t[11],_=t[15],b=o*f-c*u,w=l*f-c*d,E=l*u-o*d,A=a*f-c*h,T=a*u-o*h,p=a*d-l*h;return e*(S*b-g*w+_*E)-n*(m*b-g*A+_*T)+s*(m*w-S*A+_*p)-r*(m*E-S*T+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],S=t[13],g=t[14],_=t[15],b=e*l-n*a,w=e*o-s*a,E=e*c-r*a,A=n*o-s*l,T=n*c-r*l,p=s*c-r*o,y=h*S-d*m,P=h*g-u*m,C=h*_-f*m,O=d*g-u*S,V=d*_-f*S,F=u*_-f*g,Q=b*F-w*V+E*O+A*C-T*P+p*y;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/Q;return t[0]=(l*F-o*V+c*O)*W,t[1]=(s*V-n*F-r*O)*W,t[2]=(S*p-g*T+_*A)*W,t[3]=(u*T-d*p-f*A)*W,t[4]=(o*C-a*F-c*P)*W,t[5]=(e*F-s*C+r*P)*W,t[6]=(g*E-m*p-_*w)*W,t[7]=(h*p-u*E+f*w)*W,t[8]=(a*V-l*C+c*y)*W,t[9]=(n*C-e*V-r*y)*W,t[10]=(m*T-S*E+_*b)*W,t[11]=(d*E-h*T-f*b)*W,t[12]=(l*P-a*O-o*y)*W,t[13]=(e*O-n*P+s*y)*W,t[14]=(S*w-m*A-g*b)*W,t[15]=(h*A-d*w+u*b)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,f=r*h,m=r*d,S=a*h,g=a*d,_=l*d,b=o*c,w=o*h,E=o*d,A=n.x,T=n.y,p=n.z;return s[0]=(1-(S+_))*A,s[1]=(f+E)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(f-E)*T,s[5]=(1-(u+_))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+w)*p,s[9]=(g-b)*p,s[10]=(1-(u+S))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length(),l=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);let c=1/a,h=1/l,d=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=vn,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,S;if(o)m=r/(a-r),S=a*r/(a-r);else if(l===vn)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===fs)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=vn,o=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,S;if(o)m=1/(a-r),S=a/(a-r);else if(l===vn)m=-2/(a-r),S=-(a+r)/(a-r);else if(l===fs)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ki=new N,Tn=new xe,W0=new N(0,0,0),X0=new N(1,1,1),ui=new N,Jr=new N,un=new N,dh=new xe,fh=new rn,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,ph=new N,ji=new rn,qn=new xe,$r=new N,Vs=new N,Y0=new N,Z0=new rn,mh=new N(1,0,0),gh=new N(0,1,0),_h=new N(0,0,1),xh={type:"added"},J0={type:"removed"},ts={type:"childadded",child:null},vl={type:"childremoved",child:null},yl=!0,Ml=!0,Ze=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new ti,n=new rn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new $t}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Vs,$r,this.up):qn.lookAt($r,Vs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(qn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),ts.child=t,this.dispatchEvent(ts),ts.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=t}};Ze.DEFAULT_UP=new N(0,1,0);var Ce=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),_=this._getHandJoint(c,S);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent($0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function Sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=z0(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sl(a,r,t+1/3),this.g=Sl(a,r,t),this.b=Sl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ae.workingToColorSpace(qe.copy(this),t),Math.round(re(qe.r*255,0,255))*65536+Math.round(re(qe.g*255,0,255))*256+Math.round(re(qe.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=fn){ae.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(Ii),wn.s===0&&(wn.h=Ii.h),Ii.s===0&&(Ii.h=wn.h);let n=pl(wn.h,Ii.h,e),s=pl(wn.s,Ii.s,e),r=pl(wn.l,Ii.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Vt;Vt.NAMES=wu;var xs=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new N,Yn=new N,bl=new N,Zn=new N,es=new N,ns=new N,vh=new N,El=new N,Tl=new N,wl=new N,Al=new ge,Ll=new ge,Rl=new ge,er=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Yn.subVectors(n,e),bl.subVectors(t,e);let a=An.dot(An),l=An.dot(Yn),o=An.dot(bl),c=Yn.dot(Yn),h=Yn.dot(bl),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*o-l*h)*u,m=(a*h-l*o)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Zn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Zn.x),o.addScaledVector(a,Zn.y),o.addScaledVector(l,Zn.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Al.setScalar(0),Ll.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Yn.subVectors(t,e),An.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),An.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;es.subVectors(s,n),ns.subVectors(r,n),El.subVectors(t,n);let o=es.dot(El),c=ns.dot(El);if(o<=0&&c<=0)return e.copy(n);Tl.subVectors(t,s);let h=es.dot(Tl),d=ns.dot(Tl);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(es,a);wl.subVectors(t,r);let f=es.dot(wl),m=ns.dot(wl);if(m>=0&&f<=m)return e.copy(r);let S=f*c-o*m;if(S<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(n).addScaledVector(ns,l);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return vh.subVectors(r,s),l=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(vh,l);let _=1/(g+S+u);return a=S*_,l=u*_,e.copy(n).addScaledVector(es,a).addScaledVector(ns,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hs),jr.subVectors(this.max,Hs),is.subVectors(t.a,Hs),ss.subVectors(t.b,Hs),rs.subVectors(t.c,Hs),!Cl(K0,is,ss,rs,jr)))return!1;di.subVectors(ss,is),fi.subVectors(rs,ss),Pi.subVectors(is,rs);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,di.z,0,-di.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return Cl(e,is,ss,rs,jr)?(ta.crossVectors(di,fi),e=[ta.x,ta.y,ta.z],Cl(e,is,ss,rs,jr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new N,new N,new N,new N,new N,new N,new N,new N],Ln=new N,Kr=new gi,is=new N,ss=new N,rs=new N,di=new N,fi=new N,Pi=new N,Hs=new N,jr=new N,ta=new N,Di=new N,K0=[1,0,0,0,1,0,0,0,1];function Cl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let l=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),o=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Re=new N,ea=new ft,j0=0,ze=class extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=t!==void 0?Ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):k0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):G0(t,this.array)}};var vs=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ys=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},td=new gi,Qs=new N,Il=new N,Ms=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Il)),this.expandByPoint(Qs.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ed=0,xn=new xe,Pl=new Ze,as=new N,dn=new gi,Ws=new gi,Un=new N,na=new N,ia=new N,Ve=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F0(t)?ys:vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(na.addVectors(this.boundingBox.min,dn.min),ia.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(na),this.boundingBox.expandByPoint(ia)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ws.setFromBufferAttribute(l),this.morphTargetsRelative?(na.addVectors(dn.min,Ws.min),ia.addVectors(dn.max,Ws.max),dn.expandByPoint(na),dn.expandByPoint(ia)):(dn.expandByPoint(Ws.min),dn.expandByPoint(Ws.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Un));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Un.fromBufferAttribute(l,c),o&&(as.fromBufferAttribute(t,c),Un.add(as)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new N,o[P]=new N;let h=new N,d=new N,u=new N,f=new ft,m=new ft,S=new ft,g=new N,_=new N;function b(P,C,O){c[P]=c[C]=c[O]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,O),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),S.fromBufferAttribute(r,O),d.sub(h),u.sub(h),m.sub(f),S.sub(f);let V=1/(m.x*S.y-S.x*m.y);isFinite(V)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(V),_.copy(u).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(V),l[P].add(g),l[C].add(g),l[O].add(g),o[P].add(_),o[C].add(_),o[O].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,C=w.length;P<C;++P){let O=w[P],V=O.start,F=O.count;for(let Q=V,W=Math.min(t.count,V+F);Q<W;Q+=3)b(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let E=new N,A=new N,T=new N,p=new N;function y(P){T.fromBufferAttribute(s,P),p.copy(T);let C=l[P];E.copy(C),E.sub(T.multiplyScalar(T.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),A.crossVectors(p,C);let V=A.dot(o[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,V)}for(let P=0,C=n.count;P<C;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,l=new N,o=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),S=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,m),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),f=0,m=0;for(let S=0,g=o.length;S<g;S++){l.isInterleavedBufferAttribute?f=o[S]*l.data.stride+l.offset:f=o[S]*h;for(let _=0;_<h;_++)u[m++]=c[f++]}return new ze(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new N,nd=new N,id=new $t,Rn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dl.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||id.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sd=0,_i=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Ls,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new N,Nl=new N,sa=new N,ra=new N,nr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),ra.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sa),l=ra.dot(this.direction),o=-ra.dot(sa),c=ra.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*o-l,u=a*l-o,m=r*h,d>=0)if(u>=-m)if(u<=m){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;else u<=-m?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-o),r),f=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),f=-d*d+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nl).addScaledVector(sa,u),f}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,S=e.y-a.y,g=e.z-a.z,_=n.x-a.x,b=n.y-a.y,w=n.z-a.z,E=Math.abs(o),A=Math.abs(c),T=Math.abs(h),p,y,P,C,O,V,F,Q,W,J,B,tt;if(E>=A&&E>=T?(P=o,V=d,W=m,tt=_,o>=0?(p=c,y=h,C=u,O=f,F=S,Q=g,J=b,B=w):(p=h,y=c,C=f,O=u,F=g,Q=S,J=w,B=b)):A>=T?(P=c,V=u,W=S,tt=b,c>=0?(p=h,y=o,C=f,O=d,F=g,Q=m,J=w,B=_):(p=o,y=h,C=d,O=f,F=m,Q=g,J=_,B=w)):(P=h,V=f,W=g,tt=w,h>=0?(p=o,y=c,C=d,O=u,F=m,Q=S,J=_,B=b):(p=c,y=o,C=u,O=d,F=S,Q=m,J=b,B=_)),P===0)return null;let H=p/P,et=y/P,mt=1/P,At=C-H*V,Xt=O-et*V,$=F-H*W,Mt=Q-et*W,wt=J-H*tt,Bt=B-et*tt,ut=wt*Mt-Bt*$,pt=At*Bt-Xt*wt,Ot=$*Xt-Mt*At;if(s){if(ut<0||pt<0||Ot<0)return null}else if((ut<0||pt<0||Ot<0)&&(ut>0||pt>0||Ot>0))return null;let Pt=ut+pt+Ot;if(Pt===0)return null;let Kt=mt*(ut*V+pt*W+Ot*tt);return(Pt>0?Kt<0:Kt>0)?null:this.at(Kt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oa=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new xe,Ni=new nr,aa=new Ms,Mh=new N,oa=new N,la=new N,ca=new N,Sh=new N,bh=new N,Eh=new N,ha=new ft,ua=new ft,da=new ft,Ul=new ge,fa=new ge,Th=new N,pa=new N,He=class extends Ze{constructor(t=new Ve,e=new Oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){fa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(Ul.fromBufferAttribute(a[c],e),l?fa.addScaledVector(Ul,d):fa.addScaledVector(Ul.sub(n),d))}n.add(fa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(aa.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(aa,Mh)===null||Ni.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let g=u[m],_=a[g.materialIndex],b=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=b,A=w;E<A;E+=3){let T=l.getX(E),p=l.getX(E+1),y=l.getX(E+2);s=ma(this,_,t,n,c,h,d,T,p,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=m,_=S;g<_;g+=3){let b=l.getX(g),w=l.getX(g+1),E=l.getX(g+2);s=ma(this,a,t,n,c,h,d,b,w,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let g=u[m],_=a[g.materialIndex],b=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=b,A=w;E<A;E+=3){let T=E,p=E+1,y=E+2;s=ma(this,_,t,n,c,h,d,T,p,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let g=m,_=S;g<_;g+=3){let b=g,w=g+1,E=g+2;s=ma(this,a,t,n,c,h,d,b,w,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rd(i,t,e,n,s,r,a,l){let o;if(t.side===en?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Si,l),o===null)return null;pa.copy(l),pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pa);return c<e.near||c>e.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",o,la),i.getVertexAttribute("position",c,ca);let h=rd(i,t,e,n,oa,la,ca,Th);if(h){let d=new N;er.getBarycoord(Th,oa,la,ca,d),s&&(i.getVertexAttribute("uv",l,ha),i.getVertexAttribute("uv",o,ua),i.getVertexAttribute("uv",c,da),h.uv=new ft().addScaledVector(ha,d.x).addScaledVector(ua,d.y).addScaledVector(da,d.z)),r&&(i.getVertexAttribute("uv1",l,ha),i.getVertexAttribute("uv1",o,ua),i.getVertexAttribute("uv1",c,da),h.uv1=new ft().addScaledVector(ha,d.x).addScaledVector(ua,d.y).addScaledVector(da,d.z)),a&&(i.getVertexAttribute("normal",l,Sh),i.getVertexAttribute("normal",o,bh),i.getVertexAttribute("normal",c,Eh),h.normal=new N().addScaledVector(Sh,d.x).addScaledVector(bh,d.y).addScaledVector(Eh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new N,materialIndex:0};er.getNormal(oa,la,ca,u.normal),h.face=u,h.barycoord=d}return h}var Ba=class extends tn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=we,h=we,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=new Ms,ad=new ft(.5,.5),ga=new N,xi=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],S=r[9],g=r[10],_=r[11],b=r[12],w=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,_-m,A-b).normalize(),s[1].setComponents(c+a,f+h,_+m,A+b).normalize(),s[2].setComponents(c+l,f+d,_+S,A+w).normalize(),s[3].setComponents(c-l,f-d,_-S,A-w).normalize(),n)s[4].setComponents(o,u,g,E).normalize(),s[5].setComponents(c-o,f-u,_-g,A-E).normalize();else if(s[4].setComponents(c-o,f-u,_-g,A-E).normalize(),e===vn)s[5].setComponents(c+o,f+u,_+g,A+E).normalize();else if(e===fs)s[5].setComponents(o,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=ad.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new xe,za=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ir=class extends tn{constructor(t=[],e=si,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sr=class extends tn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends tn{constructor(t,e,n=Cn,s,r,a,l=we,o=we,c,h=zn,d=1){if(h!==zn&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rr=class extends ei{constructor(t,e=Cn,n=si,s,r,a=we,l=we,o,c=zn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ss=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2));function m(S,g,_,b,w,E,A,T,p,y,P){let C=E/p,O=A/y,V=E/2,F=A/2,Q=T/2,W=p+1,J=y+1,B=0,tt=0,H=new N;for(let et=0;et<J;et++){let mt=et*O-F;for(let At=0;At<W;At++){let Xt=At*C-V;H[S]=Xt*b,H[g]=mt*w,H[_]=Q,c.push(H.x,H.y,H.z),H[S]=0,H[g]=0,H[_]=T>0?1:-1,h.push(H.x,H.y,H.z),d.push(At/p),d.push(1-et/y),B+=1}}for(let et=0;et<y;et++)for(let mt=0;mt<p;mt++){let At=u+mt+W*et,Xt=u+mt+W*(et+1),$=u+(mt+1)+W*(et+1),Mt=u+(mt+1)+W*et;o.push(At,Xt,Mt),o.push(Xt,$,Mt),tt+=6}l.addGroup(f,tt,P),f+=tt,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ka=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let w=new N,E=new N,A=new N;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],E),f(e[T+2],A),o(w,E,A,b)}function o(b,w,E,A){let T=A+1,p=[];for(let y=0;y<=T;y++){p[y]=[];let P=b.clone().lerp(E,y/T),C=w.clone().lerp(E,y/T),O=T-y;for(let V=0;V<=O;V++)V===0&&y===T?p[y][V]=P:p[y][V]=P.clone().lerp(C,V/O)}for(let y=0;y<T;y++)for(let P=0;P<2*(T-y)-1;P++){let C=Math.floor(P/2);P%2===0?(u(p[y][C+1]),u(p[y+1][C]),u(p[y][C])):(u(p[y][C+1]),u(p[y+1][C+1]),u(p[y+1][C]))}}function c(b){let w=new N;for(let E=0;E<r.length;E+=3)w.x=r[E+0],w.y=r[E+1],w.z=r[E+2],w.normalize().multiplyScalar(b),r[E+0]=w.x,r[E+1]=w.y,r[E+2]=w.z}function h(){let b=new N;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let E=g(b)/2/Math.PI+.5,A=_(b)/Math.PI+.5;a.push(E,1-A)}m(),d()}function d(){for(let b=0;b<a.length;b+=6){let w=a[b+0],E=a[b+2],A=a[b+4],T=Math.max(w,E,A),p=Math.min(w,E,A);T>.9&&p<.1&&(w<.2&&(a[b+0]+=1),E<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,w){let E=b*3;w.x=t[E+0],w.y=t[E+1],w.z=t[E+2]}function m(){let b=new N,w=new N,E=new N,A=new N,T=new ft,p=new ft,y=new ft;for(let P=0,C=0;P<r.length;P+=9,C+=6){b.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),E.set(r[P+6],r[P+7],r[P+8]),T.set(a[C+0],a[C+1]),p.set(a[C+2],a[C+3]),y.set(a[C+4],a[C+5]),A.copy(b).add(w).add(E).divideScalar(3);let O=g(A);S(T,C+0,b,O),S(p,C+2,w,O),S(y,C+4,E,O)}}function S(b,w,E,A){A<0&&b.x===1&&(a[w]=b.x-1),E.x===0&&E.z===0&&(a[w]=A/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function _(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new ft:new N);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],l=new N,o=new xe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=o-this.aX,f=c-this.aY;o=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends bs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,d){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+d)+(o-l)/d;u*=h,f*=h,s(a,l,u,f)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Ah=new N,Lh=new N,Fl=new Lc,Ol=new Lc,Bl=new Lc,Es=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Lh.subVectors(s[0],s[1]).add(s[0]),c=Lh);let d=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Ah.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ah),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),Fl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,S,g),Ol.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,S,g),Bl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,S,g)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ol.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Bl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Fl.calc(o),Ol.calc(o),Bl.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function od(i,t){let e=1-i;return e*e*t}function ld(i,t){return 2*(1-i)*i*t}function cd(i,t){return i*i*t}function qs(i,t,e,n){return od(i,t)+ld(i,e)+cd(i,n)}function hd(i,t){let e=1-i;return e*e*e*t}function ud(i,t){let e=1-i;return 3*e*e*i*t}function dd(i,t){return 3*(1-i)*i*i*t}function fd(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return hd(i,t)+ud(i,e)+dd(i,n)+fd(i,s)}var or=class extends pn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ys(t,s.x,r.x,a.x,l.x),Ys(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends pn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ys(t,s.x,r.x,a.x,l.x),Ys(t,s.y,r.y,a.y,l.y),Ys(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lr=class extends pn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends pn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cr=class extends pn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends pn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y),qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Rh(l,o.x,c.x,h.x,d.x),Rh(l,o.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Es,CubicBezierCurve:or,CubicBezierCurve3:Va,EllipseCurve:bs,LineCurve:lr,LineCurve3:Ha,QuadraticBezierCurve:cr,QuadraticBezierCurve3:Qa,SplineCurve:hr}),Wa=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ni=class extends Wa{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new cr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new or(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new hr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new bs(t,e,n,s,r,a,l,o);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends ni{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ni().fromJSON(s))}return this}};function pd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Au(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=vd(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,d=o;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<l&&(l=f),m<o&&(o=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-l,d-o),c=c!==0?32767/c:0}return ur(r,a,e,l,o,c,0),a}function Au(i,t,e,n,s){let r;if(s===Cd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ch(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ch(a/n|0,i[a],i[a+1],r);return r&&Ts(r,r.next)&&(fr(r),r=r.next),r}function Oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ts(e,e.next)||Te(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ur(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ed(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?gd(i,n,s,r):md(i)){t.push(o.i,i.i,c.i),fr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=_d(Oi(i),t),ur(i,t,e,n,s,r,2)):a===2&&xd(i,t,e,n,s,r):ur(Oi(i),t,e,n,s,r,1);break}}}function md(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(l,o,c),u=Math.max(s,r,a),f=Math.max(l,o,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Xs(s,l,r,o,a,c,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(l,o,c),m=Math.min(h,d,u),S=Math.max(l,o,c),g=Math.max(h,d,u),_=Wl(f,m,t,e,n),b=Wl(S,g,t,e,n),w=i.prevZ,E=i.nextZ;for(;w&&w.z>=_&&E&&E.z<=b;){if(w.x>=f&&w.x<=S&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Xs(l,h,o,d,c,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,E.x>=f&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Xs(l,h,o,d,c,u,E.x,E.y)&&Te(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;w&&w.z>=_;){if(w.x>=f&&w.x<=S&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Xs(l,h,o,d,c,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;E&&E.z<=b;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Xs(l,h,o,d,c,u,E.x,E.y)&&Te(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function _d(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ts(n,s)&&Ru(n,e,e.next,s)&&dr(n,s)&&dr(s,n)&&(t.push(n.i,e.i,s.i),fr(e),fr(e.next),e=i=s),e=e.next}while(e!==i);return Oi(e)}function xd(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Ad(a,l)){let o=Cu(a,l);a=Oi(a,a.next),o=Oi(o,o.next),ur(a,t,e,n,s,r,0),ur(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function vd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=Au(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(wd(c))}s.sort(yd);for(let r=0;r<s.length;r++)e=Md(s[r],e);return e}function yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Md(i,t){let e=Sd(i,t);if(!e)return t;let n=Cu(e,i);return Oi(n,n.next),Oi(e,e.next)}function Sd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ts(i,e))return e;do{if(Ts(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Lu(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);dr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&bd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==l);return a}function bd(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Ed(i,t,e,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Td(s)}function Td(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lu(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Xs(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Lu(i,t,e,n,s,r,a,l)}function Ad(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ld(i,t)&&(dr(i,t)&&dr(t,i)&&Rd(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Ts(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ts(i,t){return i.x===t.x&&i.y===t.y}function Ru(i,t,e,n){let s=xa(Te(i,t,e)),r=xa(Te(i,t,n)),a=xa(Te(e,n,i)),l=xa(Te(e,n,t));return!!(s!==r&&a!==l||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||a===0&&_a(e,i,n)||l===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xa(i){return i>0?1:i<0?-1:0}function Ld(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ru(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function dr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Rd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cu(i,t){let e=Xl(i.i,i.x,i.y),n=Xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ch(i,t,e,n){let s=Xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ql=class{static triangulate(t,e,n=2){return pd(t,e,n)}},mi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ih(t),Ph(n,t);let a=t.length;e.forEach(Ih);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Ph(n,e[o]);let l=ql.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pr=class i extends Ve{constructor(t=new Fi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Id,w,E=!1,A,T,p,y;if(_){w=_.getSpacedPoints(h),E=!0,u=!1;let it=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,it),T=new N,p=new N,y=new N}u||(g=0,f=0,m=0,S=0);let P=l.extractPoints(c),C=P.shape,O=P.holes;!mi.isClockWise(C)&&(C=C.reverse());for(let it=0,gt=O.length;it<gt;it++){let ct=O[it];mi.isClockWise(ct)&&(O[it]=ct.reverse())}function F(it){let ct=10000000000000001e-36,Rt=it[0];for(let yt=1;yt<=it.length;yt++){let Ht=yt%it.length,Nt=it[Ht],jt=Nt.x-Rt.x,qt=Nt.y-Rt.y,ne=jt*jt+qt*qt,U=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Me=ct*U*U;if(ne<=Me){it.splice(Ht,1),yt--;continue}Rt=Nt}}F(C),O.forEach(F);let Q=O.length,W=C;for(let it=0;it<Q;it++){let gt=O[it];C=C.concat(gt)}function J(it,gt,ct){return gt||Qt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,ct)}let B=C.length;function tt(it,gt,ct){let Rt,yt,Ht,Nt=it.x-gt.x,jt=it.y-gt.y,qt=ct.x-it.x,ne=ct.y-it.y,U=Nt*Nt+jt*jt,Me=Nt*ne-jt*qt;if(Math.abs(Me)>Number.EPSILON){let ee=Math.sqrt(U),he=Math.sqrt(qt*qt+ne*ne),_t=gt.x-jt/ee,ue=gt.y+Nt/ee,zt=ct.x-ne/he,kt=ct.y+qt/he,L=((zt-_t)*ne-(kt-ue)*qt)/(Nt*ne-jt*qt);Rt=_t+Nt*L-it.x,yt=ue+jt*L-it.y;let v=Rt*Rt+yt*yt;if(v<=2)return new ft(Rt,yt);Ht=Math.sqrt(v/2)}else{let ee=!1;Nt>Number.EPSILON?qt>Number.EPSILON&&(ee=!0):Nt<-Number.EPSILON?qt<-Number.EPSILON&&(ee=!0):Math.sign(jt)===Math.sign(ne)&&(ee=!0),ee?(Rt=-jt,yt=Nt,Ht=Math.sqrt(U)):(Rt=Nt,yt=jt,Ht=Math.sqrt(U/2))}return new ft(Rt/Ht,yt/Ht)}let H=[];for(let it=0,gt=W.length,ct=gt-1,Rt=it+1;it<gt;it++,ct++,Rt++)ct===gt&&(ct=0),Rt===gt&&(Rt=0),H[it]=tt(W[it],W[ct],W[Rt]);let et=[],mt,At=H.concat();for(let it=0,gt=Q;it<gt;it++){let ct=O[it];mt=[];for(let Rt=0,yt=ct.length,Ht=yt-1,Nt=Rt+1;Rt<yt;Rt++,Ht++,Nt++)Ht===yt&&(Ht=0),Nt===yt&&(Nt=0),mt[Rt]=tt(ct[Rt],ct[Ht],ct[Nt]);et.push(mt),At=At.concat(mt)}let Xt;if(g===0)Xt=mi.triangulateShape(W,O);else{let it=[],gt=[];for(let ct=0;ct<g;ct++){let Rt=ct/g,yt=f*Math.cos(Rt*Math.PI/2),Ht=m*Math.sin(Rt*Math.PI/2)+S;for(let Nt=0,jt=W.length;Nt<jt;Nt++){let qt=J(W[Nt],H[Nt],Ht);pt(qt.x,qt.y,-yt),Rt===0&&it.push(qt)}for(let Nt=0,jt=Q;Nt<jt;Nt++){let qt=O[Nt];mt=et[Nt];let ne=[];for(let U=0,Me=qt.length;U<Me;U++){let ee=J(qt[U],mt[U],Ht);pt(ee.x,ee.y,-yt),Rt===0&&ne.push(ee)}Rt===0&&gt.push(ne)}}Xt=mi.triangulateShape(it,gt)}let $=Xt.length,Mt=m+S;for(let it=0;it<B;it++){let gt=u?J(C[it],At[it],Mt):C[it];E?(p.copy(A.normals[0]).multiplyScalar(gt.x),T.copy(A.binormals[0]).multiplyScalar(gt.y),y.copy(w[0]).add(p).add(T),pt(y.x,y.y,y.z)):pt(gt.x,gt.y,0)}for(let it=1;it<=h;it++)for(let gt=0;gt<B;gt++){let ct=u?J(C[gt],At[gt],Mt):C[gt];E?(p.copy(A.normals[it]).multiplyScalar(ct.x),T.copy(A.binormals[it]).multiplyScalar(ct.y),y.copy(w[it]).add(p).add(T),pt(y.x,y.y,y.z)):pt(ct.x,ct.y,d/h*it)}for(let it=g-1;it>=0;it--){let gt=it/g,ct=f*Math.cos(gt*Math.PI/2),Rt=m*Math.sin(gt*Math.PI/2)+S;for(let yt=0,Ht=W.length;yt<Ht;yt++){let Nt=J(W[yt],H[yt],Rt);pt(Nt.x,Nt.y,d+ct)}for(let yt=0,Ht=O.length;yt<Ht;yt++){let Nt=O[yt];mt=et[yt];for(let jt=0,qt=Nt.length;jt<qt;jt++){let ne=J(Nt[jt],mt[jt],Rt);E?pt(ne.x,ne.y+w[h-1].y,w[h-1].x+ct):pt(ne.x,ne.y,d+ct)}}}wt(),Bt();function wt(){let it=s.length/3;if(u){let gt=0,ct=B*gt;for(let Rt=0;Rt<$;Rt++){let yt=Xt[Rt];Ot(yt[2]+ct,yt[1]+ct,yt[0]+ct)}gt=h+g*2,ct=B*gt;for(let Rt=0;Rt<$;Rt++){let yt=Xt[Rt];Ot(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let gt=0;gt<$;gt++){let ct=Xt[gt];Ot(ct[2],ct[1],ct[0])}for(let gt=0;gt<$;gt++){let ct=Xt[gt];Ot(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}n.addGroup(it,s.length/3-it,0)}function Bt(){let it=s.length/3,gt=0;ut(W,gt),gt+=W.length;for(let ct=0,Rt=O.length;ct<Rt;ct++){let yt=O[ct];ut(yt,gt),gt+=yt.length}n.addGroup(it,s.length/3-it,1)}function ut(it,gt){let ct=it.length;for(;--ct>=0;){let Rt=ct,yt=ct-1;yt<0&&(yt=it.length-1);for(let Ht=0,Nt=h+g*2;Ht<Nt;Ht++){let jt=B*Ht,qt=B*(Ht+1),ne=gt+Rt+jt,U=gt+yt+jt,Me=gt+yt+qt,ee=gt+Rt+qt;Pt(ne,U,Me,ee)}}}function pt(it,gt,ct){o.push(it),o.push(gt),o.push(ct)}function Ot(it,gt,ct){Kt(it),Kt(gt),Kt(ct);let Rt=s.length/3,yt=b.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);se(yt[0]),se(yt[1]),se(yt[2])}function Pt(it,gt,ct,Rt){Kt(it),Kt(gt),Kt(Rt),Kt(gt),Kt(ct),Kt(Rt);let yt=s.length/3,Ht=b.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);se(Ht[0]),se(Ht[1]),se(Ht[3]),se(Ht[1]),se(Ht[2]),se(Ht[3])}function Kt(it){s.push(o[it*3+0]),s.push(o[it*3+1]),s.push(o[it*3+2])}function se(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ql[s.type]().fromJSON(s)),new i(n,t.options)}},Id={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(l,o),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],S=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ft(a,1-o),new ft(c,1-d),new ft(u,1-m),new ft(S,1-_)]:[new ft(l,1-o),new ft(h,1-d),new ft(f,1-m),new ft(g,1-_)]}};function Pd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class i extends ka{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bi=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,f=[],m=[],S=[],g=[];for(let _=0;_<h;_++){let b=_*u-a;for(let w=0;w<c;w++){let E=w*d-r;m.push(E,-b,0),S.push(0,0,1),g.push(w/l),g.push(1-_/o)}}for(let _=0;_<o;_++)for(let b=0;b<l;b++){let w=b+c*_,E=b+c*(_+1),A=b+1+c*(_+1),T=b+1+c*_;f.push(w,E,T),f.push(E,A,T)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(S,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var gr=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],d=[],u=new N,f=new N,m=new N;for(let S=0;S<=n;S++){let g=a+S/n*l;for(let _=0;_<=s;_++){let b=_/s*r;f.x=(t+e*Math.cos(g))*Math.cos(b),f.y=(t+e*Math.cos(g))*Math.sin(b),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(_/s),d.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=s;g++){let _=(s+1)*S+g-1,b=(s+1)*(S-1)+g-1,w=(s+1)*(S-1)+g,E=(s+1)*S+g;o.push(_,b,E),o.push(b,w,E)}this.setIndex(o),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Xi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dh(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=Xi(i[e]);for(let s in n)t[s]=n[s]}return t}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Iu={clone:Xi,merge:Je},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zi=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,l=2*e-n;break;case Hl:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,o=2*n-e;break;case Hl:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),S=m*m,g=S*m,_=-u*g+2*u*S-u*m,b=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*m+1,w=(-1-f)*g+(1.5+f)*S+.5*m,E=f*g-f*S;for(let A=0;A!==l;++A)r[A]=_*a[h+A]+b*a[c+A]+w*a[o+A]+E*a[d+A];return r}},Ja=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},$a=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends vi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),S=1-m;for(let g=0;g!==l;++g)r[g]=a[c+g]*S+a[o+g]*m;return r}let u=l*2,f=t-1;for(let m=0;m!==l;++m){let S=a[c+m],g=a[o+m],_=f*u+m*2,b=d[_],w=d[_+1],E=t*u+m*2,A=h[E],T=h[E+1],p=Od(n,e,b,A,s);r[m]=Pu(p,S,w,T,g)}return r}};function Pu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Od(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Pu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Fd(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),va(t.settings)&&(n.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break;case kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;va(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;va(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Qt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Qt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&B0(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let S=e[d+m];if(S!==e[u+m]||S!==e[f+m]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Da;var yi=class extends mn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Zs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var to=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="number";var eo=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)rn.slerpFlat(r,0,a,c-l,a,c,o);return r}},_r=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends mn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Zs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Du=new io,so=class{constructor(t){this.manager=t!==void 0?t:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xr=class extends ki{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zl=new xe,Fh=new N,Oh=new N,vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ya=new N,Ma=new rn,Fn=new N,Gi=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,Ma,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ya,Ma,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new N,Bh=new ft,zh=new ft,Ye=class extends Gi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yl=class extends vr{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},yr=class extends ki{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Mr=class extends Gi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends vr{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends ki{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},br=class extends ki{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ls=-90,cs=1,ws=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(ls,cs,t,e);a.layers=this.layers,this.add(a);let l=new Ye(ls,cs,t,e);l.layers=this.layers,this.add(l);let o=new Ye(ls,cs,t,e);o.layers=this.layers,this.add(o);let c=new Ye(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ro=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",Bd=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",zd="[^"+Cc.replace("\\.","")+"]",kd=/((?:WC+[\/:])*)/.source.replace("WC",Ic),Gd=/(WCOD+)?/.source.replace("WCOD",zd),Vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),Hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Qd=new RegExp("^"+kd+Gd+Vd+Hd+"$"),Wd=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],Jl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(t){let e=Qd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(e.objectIndex)||Sa.includes(s)||Sa.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Jl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);var kh=new xe,Er=class{constructor(t,e,n=0,s=1/0){this.ray=new nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,n=[]){return $l(t,this,n,e),n.sort(Gh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$l(t[s],this,n,e);return n.sort(Gh),n}};function Gh(i,t){return i.distance-t.distance}function $l(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)$l(r[a],t,e,!0)}}var Kl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Vh=new ft,ao=class{constructor(t=new ft(1/0,1/0),e=new ft(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Tr=class{constructor(){this.type="ShapePath",this.color=new Vt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ni,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(o,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let m=c[u],S=c[f];m.y>o.y!=S.y>o.y&&o.x<(S.x-m.x)*(o.y-m.y)/(S.y-m.y)+m.x&&(h=!h)}return h}function e(o,c){let h=c.getCenter(new ft);if(t(h,o))return h;let d=h.y,u=[],f=o.length;for(let m=0;m<f;m++){let S=o[m],g=o[(m+1)%f];if(S.y>d!=g.y>d){let _=S.x+(d-S.y)*(g.x-S.x)/(g.y-S.y);u.push(_)}}return u.length>1&&(u.sort((m,S)=>m-S),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Wt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(o=>o!==0):(o=>(o&1)!==0),r=[];for(let o of this.subPaths){let c=o.getPoints();if(c.length<3)continue;let h=mi.area(c);if(h===0)continue;let d=new ao;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:o,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((o,c)=>c.absArea-o.absArea);for(let o=0;o<r.length;o++){let c=r[o],h=0;for(let d=o-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let o of r)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let a=[],l=new Map;for(let o of r){if(o.exclude||o.role!=="outer")continue;let c=new Fi;c.curves=o.subPath.curves,a.push(c),l.set(o,c)}for(let o of r){if(o.exclude||o.role!=="hole")continue;let c=l.get(o.container);if(!c)continue;let h=new ni;h.curves=o.subPath.curves,c.holes.push(h)}return a}};var Kn=Xd();function Xd(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function qd(i){Math.abs(i)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),i=re(i,-65504,65504),Kn.floatView[0]=i;let t=Kn.uint32View[0],e=t>>23&511;return Kn.baseTable[e]+((t&8388607)>>Kn.shiftTable[e])}function Yd(i){let t=i>>10;return Kn.uint32View[0]=Kn.mantissaTable[Kn.offsetTable[t]+(i&1023)]+Kn.exponentTable[t],Kn.floatView[0]}var wr=class{static toHalfFloat(t){return qd(t)}static fromHalfFloat(t){return Yd(t)}};function Pc(i,t,e,n){let s=Zd(n);switch(e){case vc:return i*t;case Mc:return i*t/s.components*s.byteLength;case fo:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case po:return i*t*2/s.components*s.byteLength;case yc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case mo:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case vo:return Math.max(i,16)*Math.max(t,8)/4;case go:case xo:return Math.max(i,8)*Math.max(t,8)/2;case yo:case Mo:case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Dr:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ho:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nr:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zd(i){switch(i){case an:case mc:return{byteLength:1,components:1};case Rs:case gc:case gn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Cn:case co:case on:return{byteLength:4,components:1};case _c:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function e0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rf(i){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let S=u[f],g=u[m];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,S=u.length;m<S;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$f=`#ifdef USE_ANISOTROPY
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`uniform sampler2D dfgLUT;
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
}`,sp=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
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
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform float backgroundBlurriness;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:_f,bsdfs:xf,iridescence_fragment:vf,bumpmap_pars_fragment:yf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:wf,color_pars_vertex:Af,color_vertex:Lf,common:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:If,displacementmap_vertex:Pf,emissivemap_fragment:Df,emissivemap_pars_fragment:Nf,colorspace_fragment:Uf,colorspace_pars_fragment:Ff,envmap_fragment:Of,envmap_common_pars_fragment:Bf,envmap_pars_fragment:zf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:$f,envmap_vertex:Gf,fog_vertex:Vf,fog_pars_vertex:Hf,fog_fragment:Qf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:qf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:Zf,lights_pars_begin:Jf,lights_toon_fragment:Kf,lights_toon_pars_fragment:jf,lights_phong_fragment:tp,lights_phong_pars_fragment:ep,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:ap,lightprobes_pars_fragment:op,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:dp,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:_p,morphinstance_vertex:xp,morphcolor_vertex:vp,morphnormal_vertex:yp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:bp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:wp,normal_vertex:Ap,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Pp,opaque_fragment:Dp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:Fp,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Qp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:Kp,transmission_fragment:jp,transmission_pars_fragment:tm,uv_pars_fragment:em,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:cm,cube_frag:hm,depth_vert:um,depth_frag:dm,distance_vert:fm,distance_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:_m,linedashed_frag:xm,meshbasic_vert:vm,meshbasic_frag:ym,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:wm,meshphong_vert:Am,meshphong_frag:Lm,meshphysical_vert:Rm,meshphysical_frag:Cm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Dm,points_frag:Nm,shadow_vert:Um,shadow_frag:Fm,sprite_vert:Om,sprite_frag:Bm},Or=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ii});r.uniforms.tEquirect.value=e;let a=new He(s,r),l=e.minFilter;return e.minFilter===Qi&&(e.minFilter=ke),new ws(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ws(1,10,null),this._boxMesh=new He(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===si||t.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $o(i,t,e){return new Or(i,{minFilter:Qi,generateMipmaps:t,type:gn,colorSpace:Js,depthBuffer:e})}function Ps(i,t,e){return new yn({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:en,blending:ii,depthTest:!1,depthWrite:!1})}function Nu(i){return Ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(i){return Ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zm=256,Fu=256,km=512,Uc=class{constructor(t){this._cubeMapGenerator=new Jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),zm),l=Math.min(2*a,Fu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$o(a,!1,!1),n.texture.minFilter=ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===si||t.mapping===bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qo(s),Fu),km);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$o(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gm(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Hn={basic:{uniforms:Je([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Je([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Je([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Je([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Je([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Je([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Je([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Je([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Je([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Je([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Je([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Je([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Je([Lt.lights,Lt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Hn.physical={uniforms:Je([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Yo={r:0,b:0,g:0},Vm=new xe,n0=new $t;n0.set(-1,0,0,0,1,0,0,0,1);function Hm(i,t,e,n,s,r){let a=new Vt(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,f=new WeakMap,m=null;function S(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let p=T.mapping;(p===si||p===bi||p===Ar||p===Lr)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(A):T=t.get(T)}return T}function g(A){let T=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let y=A.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==y){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Uc(i)),p.renderTarget=m.fromTexture(T,y,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function _(A){let T=!1,p=S(A);p===null?w(a,l):p&&p.isColor&&(w(p,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,T){let p=S(T);p&&p.isCubeTexture?(c===void 0&&(c=new He(new Ss(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Xi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n0),c.material.toneMapped=ae.getTransfer(p.colorSpace)!==de,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new He(new Bi(2,2),new yn({name:"BackgroundMaterial",uniforms:Xi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=ae.getTransfer(p.colorSpace)!==de,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function w(A,T){A.getRGB(Yo,Rc(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),l=T,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,w(a,l)},render:_,addToRenderList:b,dispose:E}}function Qm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(O,V,F,Q,W){let J=!1,B=d(O,Q,F,V);r!==B&&(r=B,c(r.object)),J=f(O,Q,F,W),J&&m(O,Q,F,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,E(O,V,F,Q),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function o(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function d(O,V,F,Q){let W=Q.wireframe===!0,J=n[V.id];J===void 0&&(J={},n[V.id]=J);let B=O.isInstancedMesh===!0?O.id:0,tt=J[B];tt===void 0&&(tt={},J[B]=tt);let H=tt[F.id];H===void 0&&(H={},tt[F.id]=H);let et=H[W];return et===void 0&&(et=u(o()),H[W]=et),et}function u(O){let V=[],F=[],Q=[];for(let W=0;W<e;W++)V[W]=0,F[W]=0,Q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:F,attributeDivisors:Q,object:O,attributes:{},index:null}}function f(O,V,F,Q){let W=r.attributes,J=V.attributes,B=0,tt=F.getAttributes();for(let H in tt)if(tt[H].location>=0){let mt=W[H],At=J[H];if(At===void 0&&(H==="instanceMatrix"&&O.instanceMatrix&&(At=O.instanceMatrix),H==="instanceColor"&&O.instanceColor&&(At=O.instanceColor)),mt===void 0||mt.attribute!==At||At&&mt.data!==At.data)return!0;B++}return r.attributesNum!==B||r.index!==Q}function m(O,V,F,Q){let W={},J=V.attributes,B=0,tt=F.getAttributes();for(let H in tt)if(tt[H].location>=0){let mt=J[H];mt===void 0&&(H==="instanceMatrix"&&O.instanceMatrix&&(mt=O.instanceMatrix),H==="instanceColor"&&O.instanceColor&&(mt=O.instanceColor));let At={};At.attribute=mt,mt&&mt.data&&(At.data=mt.data),W[H]=At,B++}r.attributes=W,r.attributesNum=B,r.index=Q}function S(){let O=r.newAttributes;for(let V=0,F=O.length;V<F;V++)O[V]=0}function g(O){_(O,0)}function _(O,V){let F=r.newAttributes,Q=r.enabledAttributes,W=r.attributeDivisors;F[O]=1,Q[O]===0&&(i.enableVertexAttribArray(O),Q[O]=1),W[O]!==V&&(i.vertexAttribDivisor(O,V),W[O]=V)}function b(){let O=r.newAttributes,V=r.enabledAttributes;for(let F=0,Q=V.length;F<Q;F++)V[F]!==O[F]&&(i.disableVertexAttribArray(F),V[F]=0)}function w(O,V,F,Q,W,J,B){B===!0?i.vertexAttribIPointer(O,V,F,W,J):i.vertexAttribPointer(O,V,F,Q,W,J)}function E(O,V,F,Q){S();let W=Q.attributes,J=F.getAttributes(),B=V.defaultAttributeValues;for(let tt in J){let H=J[tt];if(H.location>=0){let et=W[tt];if(et===void 0&&(tt==="instanceMatrix"&&O.instanceMatrix&&(et=O.instanceMatrix),tt==="instanceColor"&&O.instanceColor&&(et=O.instanceColor)),et!==void 0){let mt=et.normalized,At=et.itemSize,Xt=t.get(et);if(Xt===void 0)continue;let $=Xt.buffer,Mt=Xt.type,wt=Xt.bytesPerElement,Bt=Mt===i.INT||Mt===i.UNSIGNED_INT||et.gpuType===co;if(et.isInterleavedBufferAttribute){let ut=et.data,pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Ot=et.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)_(H.location+Pt,ut.meshPerAttribute);O.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)g(H.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pt=0;Pt<H.locationSize;Pt++)w(H.location+Pt,At/H.locationSize,Mt,mt,pt*wt,(Ot+At/H.locationSize*Pt)*wt,Bt)}else{if(et.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)_(H.location+ut,et.meshPerAttribute);O.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ut=0;ut<H.locationSize;ut++)w(H.location+ut,At/H.locationSize,Mt,mt,At*wt,At/H.locationSize*ut*wt,Bt)}}else if(B!==void 0){let mt=B[tt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(H.location,mt);break;case 3:i.vertexAttrib3fv(H.location,mt);break;case 4:i.vertexAttrib4fv(H.location,mt);break;default:i.vertexAttrib1fv(H.location,mt)}}}}b()}function A(){P();for(let O in n){let V=n[O];for(let F in V){let Q=V[F];for(let W in Q){let J=Q[W];for(let B in J)h(J[B].object),delete J[B];delete Q[W]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let V=n[O.id];for(let F in V){let Q=V[F];for(let W in Q){let J=Q[W];for(let B in J)h(J[B].object),delete J[B];delete Q[W]}}delete n[O.id]}function p(O){for(let V in n){let F=n[V];for(let Q in F){let W=F[Q];if(W[O.id]===void 0)continue;let J=W[O.id];for(let B in J)h(J[B].object),delete J[B];delete W[O.id]}}}function y(O){for(let V in n){let F=n[V],Q=O.isInstancedMesh===!0?O.id:0,W=F[Q];if(W!==void 0){for(let J in W){let B=W[J];for(let tt in B)h(B[tt].object),delete B[tt];delete W[J]}delete F[Q],Object.keys(F).length===0&&delete n[V]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:b}}function Wm(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Xm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==In&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let y=p===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==an&&p!==on&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:E,maxSamples:A,samples:T}}function qm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,l=new $t,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,w=b*4,E=_.clippingState||null;o.value=E,E=h(m,u,w,f);for(let A=0;A!==w;++A)E[A]=e[A];_.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=o.value,m!==!0||g===null){let _=f+S*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(g===null||g.length<_)&&(g=new Float32Array(_));for(let w=0,E=f;w!==S;++w,E+=4)a.copy(d[w]).applyMatrix4(b,l),a.normal.toArray(g,E),g[E+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var Ou=256,Ym=3,Zm=20,i0=256,s0=16,Jm=3,$m=new N,Km=new Vt,Ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=$m}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,S=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(t.background=o.getClearColor(Km));let g=new ws(n,s,h);return g.position.copy(l),g.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=f,o.autoClearStencil=m,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ou,qo(t))}_fromTexture(t,e){t.mapping===si||t.mapping===bi?this._setSize(t.image.length===0?Ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$o(t,!1,!1),n=Math.log2(t)-Ym;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$o(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jm(),this._integrationMaterial=tg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/s0);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Jm)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(i0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jm(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function tg(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s0}},`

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
	`)}function eg(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zm}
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
	`)}function ng(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ar||f===Lr)if(t.has(u)){let m=t.get(u).texture;return l(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new Or(m.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),l(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ar||f===Lr,S=f===si||f===bi;if(m||S){let g=e.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Ko(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return m&&b&&b.height>0||S&&b&&o(b)?(n===null&&(n=new Ko(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,f){return f===Ar?u.mapping=si:f===Lr&&(u.mapping=bi),u}function o(u){let f=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(m){let S=m.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function d(m){let S=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let b=S!==null?S.count:g.count-1,w=g.count>=65535?ys:vs,E=new w(Math.ceil(b/3)*6,1),A=E.array;if(S!==null){let p=S.array;_=S.version;for(let y=0,P=0;y<b;y+=3){let C=p[y+0],O=p[y+1],V=p[y+2];A[P++]=C,A[P++]=O,A[P++]=O,A[P++]=V,A[P++]=V,A[P++]=C}}else{_=g.version;for(let p=0,y=0;p<b;p+=3){let P=p+0,C=p+1,O=p+2;A[y++]=P,A[y++]=C,A[y++]=C,A[y++]=O,A[y++]=O,A[y++]=P}}E.version=_;let T=r.get(m);T&&t.remove(T),r.set(m,E)}function u(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&o(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function rg(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let g=0;g<f;g++)S+=u[g];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function ag(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function og(i,t,e){let n=new WeakMap,s=new ge;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==d){let P=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),S===!0&&(w=3);let E=l.attributes.position.count*w,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*A*4*d),p=new tr(T,E,A,d);p.type=on,p.needsUpdate=!0;let y=w*4;for(let C=0;C<d;C++){let O=g[C],V=_[C],F=b[C],Q=E*A*4*C;for(let W=0;W<O.count;W++){let J=W*y;f===!0&&(s.fromBufferAttribute(O,W),T[Q+J+0]=s.x,T[Q+J+1]=s.y,T[Q+J+2]=s.z,T[Q+J+3]=0),m===!0&&(s.fromBufferAttribute(V,W),T[Q+J+4]=s.x,T[Q+J+5]=s.y,T[Q+J+6]=s.z,T[Q+J+7]=0),S===!0&&(s.fromBufferAttribute(F,W),T[Q+J+8]=s.x,T[Q+J+9]=s.y,T[Q+J+10]=s.z,T[Q+J+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new ft(E,A)},n.set(l,u),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var cg={[ac]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[lc]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function hg(i,t,e,n,s,r){let a=new Ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ve;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new Mr(-1,1,1,-1,0,1),m=null,S=null,g=!1,_,b=null,w=[],E=!1,A=performance.now();this.setSize=function(T,p){a.setSize(T,p),l!==null&&l.setSize(T,p),o!==null&&o.setSize(T,p);for(let y=0;y<w.length;y++){let P=w[y];P.setSize&&P.setSize(T,p)}},this.setEffects=function(T){w=T,E=w.length>0&&w[0].isRenderPass===!0;let p=a.width,y=a.height;w.length>0&&l===null&&(l=new Ge(p,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}),o=new Ge(p,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ei(p,y),r===!0&&(c.format=Gn,c.type=Wi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<w.length;C++){let O=w[C];O.setSize&&O.setSize(p,y),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(T,p){if(g||T.toneMapping===Sn&&w.length===0)return!1;if(b=p,p!==null){let y=p.width,P=p.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return E===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=Sn,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=_,g=!0;let p=performance.now(),y=(p-A)/1e3;A=p;let P=a,C=l;for(let O=0;O<w.length;O++){let V=w[O];V.enabled!==!1&&(V.render(T,C,P,y),V.needsSwap!==!1&&(P=C,C=C===l?o:l))}if(m!==T.outputColorSpace||S!==T.toneMapping){m=T.outputColorSpace,S=T.toneMapping,d.defines={},ae.getTransfer(m)===de&&(d.defines.SRGB_TRANSFER="");let O=cg[S];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(b),T.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var r0=new tn,a0=new ei(1,1),o0=new rr(1),l0=new tr,c0=new Fa,h0=new ir,Bu=[],zu=[],ku=new Float32Array(16),Gu=new Float32Array(9),Vu=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),Ne(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),Ne(e,n)}}function _g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),Ne(e,n)}}function xg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function el(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(a0):r=r0,e.setTexture2D(t||r,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||c0,s)}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(o0):r=h0,e.setTextureCube(t||r,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||l0,s)}function Cg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(i,t){i.uniform1fv(this.addr,t)}function Pg(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Ng(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Ug(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Qg(i,t){i.uniform3uiv(this.addr,t)}function Wg(i,t){i.uniform4uiv(this.addr,t)}function Xg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=el(a0):a=r0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function qg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||c0,r[a])}function Yg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=el(o0):a=h0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Zg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||l0,r[a])}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Pg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Qg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}},Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function $g(i,t,e){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Hu(e,c===void 0?new Fc(l,i,t):new Oc(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new Bc(l),Hu(e,d)),e=d}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);$g(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kg=37297,jg=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Wu=new $t;function e_(i){ae._getMatrix(Wu,ae.workingColorSpace,i);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+t_(i.getShaderSource(t),l)}else return r}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[ac]:"Linear",[oc]:"Reinhard",[lc]:"Cineon",[cc]:"ACESFilmic",[uc]:"AgX",[dc]:"Neutral",[hc]:"Custom"};function s_(i,t){let e=i_[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zo=new N;function r_(){ae.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Fr(i){return i!==""}function qu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(c_,h_)}function h_(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zc(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(u_,d_)}function d_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var f_={[Vi]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function p_(i){return f_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[bi]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[oo]:"ENVMAP_BLENDING_MULTIPLY",[hu]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function v_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=p_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(e),d=x_(e),u=a_(e),f=o_(r),m=s.createProgram(),S,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(S=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),g=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Sn?s_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),a=zc(a),a=qu(a,e),a=Yu(a,e),l=zc(l),l=qu(l,e),l=Yu(l,e),a=Zu(a),l=Zu(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=_+S+a,w=_+g+l,E=Qu(s,s.VERTEX_SHADER,b),A=Qu(s,s.FRAGMENT_SHADER,w);s.attachShader(m,E),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(A)||"",Q=O.trim(),W=V.trim(),J=F.trim(),B=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,A);else{let H=Xu(s,E,"vertex"),et=Xu(s,A,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Q+`
`+H+`
`+et)}else Q!==""?Wt("WebGLProgram: Program Info Log:",Q):(W===""||J==="")&&(tt=!1);tt&&(C.diagnostics={runnable:B,programLog:Q,vertexShader:{log:W,prefix:S},fragmentShader:{log:J,prefix:g}})}s.deleteShader(E),s.deleteShader(A),p=new Is(s,m),y=l_(s,m)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Kg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=A,this}var y_=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gc(t),e.set(t,n)),n}},Gc=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function M_(i){return i===Ei||i===Dr||i===Nr}function S_(i,t,e,n,s,r){let a=new gs,l=new kc,o=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return o.add(p),p===0?"uv":`uv${p}`}function m(p,y,P,C,O,V){let F=C.fog,Q=O.geometry,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||W,J),tt=u[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&Wt("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let et=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mt=et!==void 0?et.length:0,At=0;Q.morphAttributes.position!==void 0&&(At=1),Q.morphAttributes.normal!==void 0&&(At=2),Q.morphAttributes.color!==void 0&&(At=3);let Xt,$,Mt,wt;if(tt){let Tt=Hn[tt];Xt=Tt.vertexShader,$=Tt.fragmentShader}else{Xt=p.vertexShader,$=p.fragmentShader;let Tt=l.getVertexShaderStage(p),te=l.getFragmentShaderStage(p);l.update(p,Tt,te),Mt=Tt.id,wt=te.id}let Bt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),pt=O.isInstancedMesh===!0,Ot=O.isBatchedMesh===!0,Pt=!!p.map,Kt=!!p.matcap,se=!!B,it=se&&B.isPMREMTexture===!0,gt=!!p.aoMap,ct=!!p.lightMap,Rt=!!p.bumpMap&&p.wireframe===!1,yt=!!p.normalMap,Ht=!!p.displacementMap,Nt=!!p.emissiveMap,jt=!!p.metalnessMap,qt=!!p.roughnessMap,ne=p.anisotropy>0,U=p.clearcoat>0,Me=p.diffuseRoughness>0,ee=p.dispersion>0,he=p.retroreflectivity>0,_t=p.iridescence>0,ue=p.sheen>0,zt=p.transmission>0,kt=ne&&!!p.anisotropyMap,L=U&&!!p.clearcoatMap,v=U&&!!p.clearcoatNormalMap,G=U&&!!p.clearcoatRoughnessMap,ot=Me&&!!p.diffuseRoughnessMap,nt=_t&&!!p.iridescenceMap,xt=_t&&!!p.iridescenceThicknessMap,bt=ue&&!!p.sheenColorMap,j=ue&&!!p.sheenRoughnessMap,Y=!!p.specularMap,dt=!!p.specularColorMap,Ct=!!p.specularIntensityMap,I=zt&&!!p.transmissionMap,Z=zt&&!!p.thicknessMap,at=!!p.gradientMap,lt=!!p.alphaMap,ht=p.alphaTest>0,Et=!!p.alphaHash,Gt=!!p.extensions,st=Sn;p.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Zt=it?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ut={shaderID:tt,shaderType:p.type,shaderName:p.name,vertexShader:Xt,fragmentShader:$,defines:p.defines,customVertexShaderID:Mt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:Ot,batchingColor:Ot&&O._colorsTexture!==null,instancing:pt,instancingColor:pt&&O.instanceColor!==null,instancingMorph:pt&&O.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pt,matcap:Kt,envMap:se,envMapMode:se&&B.mapping,envMapPMREM:it,envMapMaxLod:it?Zt.length-1:null,envMapSize:it?Zt[0].width:null,aoMap:gt,lightMap:ct,bumpMap:Rt,normalMap:yt,displacementMap:Ht,emissiveMap:Nt,normalMapObjectSpace:yt&&p.normalMapType===pu,normalMapTangentSpace:yt&&p.normalMapType===Xo,packedNormalMap:yt&&p.normalMapType===Xo&&M_(p.normalMap.format),metalnessMap:jt,roughnessMap:qt,anisotropy:ne,anisotropyMap:kt,clearcoat:U,clearcoatMap:L,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Me,diffuseRoughnessMap:ot,dispersion:ee,retroreflection:he,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:ue,sheenColorMap:bt,sheenRoughnessMap:j,specularMap:Y,specularColorMap:dt,specularIntensityMap:Ct,transmission:zt,transmissionMap:I,thicknessMap:Z,gradientMap:at,opaque:p.transparent===!1&&p.blending===Ls&&p.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:Et,combine:p.combine,mapUv:Pt&&f(p.map.channel),aoMapUv:gt&&f(p.aoMap.channel),lightMapUv:ct&&f(p.lightMap.channel),bumpMapUv:Rt&&f(p.bumpMap.channel),normalMapUv:yt&&f(p.normalMap.channel),displacementMapUv:Ht&&f(p.displacementMap.channel),emissiveMapUv:Nt&&f(p.emissiveMap.channel),metalnessMapUv:jt&&f(p.metalnessMap.channel),roughnessMapUv:qt&&f(p.roughnessMap.channel),anisotropyMapUv:kt&&f(p.anisotropyMap.channel),clearcoatMapUv:L&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(p.sheenRoughnessMap.channel),specularMapUv:Y&&f(p.specularMap.channel),specularColorMapUv:dt&&f(p.specularColorMap.channel),specularIntensityMapUv:Ct&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:Z&&f(p.thicknessMap.channel),alphaMapUv:lt&&f(p.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(yt||ne),vertexNormals:!!Q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Q.attributes.uv&&(Pt||lt),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||Q.attributes.normal===void 0&&yt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:At,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&p.map.isVideoTexture===!0&&ae.getTransfer(p.map.colorSpace)===de,decodeVideoTextureEmissive:Nt&&p.emissiveMap.isVideoTexture===!0&&ae.getTransfer(p.emissiveMap.colorSpace)===de,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Mn,flipSided:p.side===en,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Gt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&p.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ut.vertexUv1s=o.has(1),Ut.vertexUv2s=o.has(2),Ut.vertexUv3s=o.has(3),o.clear(),Ut}function S(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)y.push(P),y.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(g(y,p),_(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function _(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let y=u[p.type],P;if(y){let C=Hn[y];P=Iu.clone(C.uniforms)}else P=p.uniforms;return P}function w(p,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new v_(i,y,p,s),c.push(P),h.set(y,P)),P}function E(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){l.remove(p)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:b,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:T}}function b_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,m,S,g,_){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:_},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=a(u),b.groupOrder=S,b.renderOrder=u.renderOrder,b.z=g,b.group=_),t++,b}function o(u,f,m,S,g,_,b){b.reversedDepth===!0&&(g=-g);let w=l(u,f,m,S,g,_);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(u,f,m,S,g,_){let b=l(u,f,m,S,g,_);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||E_),n.length>1&&n.sort(f||$u),s.length>1&&s.sort(f||$u)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function T_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ku,i.set(n,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C_(i){let t=new w_,e=A_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new xe,a=new xe;function l(c){let h=0,d=0,u=0,f=0,m=0,S=0,g=0,_=0,b=0,w=0,E=0,A=0,T=0,p=0,y=0,P=0;c.sort(R_);for(let O=0,V=c.length;O<V;O++){let F=c[O],Q=F.color,W=F.intensity,J=F.distance,B=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ei?B=F.shadow.map.texture:B=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=Q.r*W,d+=Q.g*W,u+=Q.b*W;else if(F.isSunLight){let tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,et=e.get(F);et.shadowIntensity=H.intensity,et.shadowBias=H.bias,et.shadowNormalBias=H.normalBias,et.shadowRadius=H.radius,et.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=B;let mt=H.getViewportCount();for(let At=0;At<mt;At++)n.sunShadowMatrix[S+At]=H.getMatrix(At),n.sunShadowCascade[S+At]=H._cascadeData[At];S+=mt,m++}n.sun[f]=tt,f++}else if(F.isDirectionalLight){let tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,et=e.get(F);et.shadowIntensity=H.intensity,et.shadowBias=H.bias,et.shadowNormalBias=H.normalBias,et.shadowRadius=H.radius,et.shadowMapSize=H.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=tt,g++}else if(F.isSpotLight){let tt=t.get(F);tt.position.setFromMatrixPosition(F.matrixWorld),tt.color.copy(Q).multiplyScalar(W),tt.distance=J,tt.coneCos=Math.cos(F.angle),tt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),tt.decay=F.decay,n.spot[b]=tt;let H=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,H.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[b]=H.matrix,F.castShadow){let et=e.get(F);et.shadowIntensity=H.intensity,et.shadowBias=H.bias,et.shadowNormalBias=H.normalBias,et.shadowRadius=H.radius,et.shadowMapSize=H.mapSize,n.spotShadow[b]=et,n.spotShadowMap[b]=B,p++}b++}else if(F.isRectAreaLight){let tt=t.get(F);tt.color.copy(Q).multiplyScalar(W),tt.halfWidth.set(F.width*.5,0,0),tt.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=tt,w++}else if(F.isPointLight){let tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),tt.distance=F.distance,tt.decay=F.decay,F.castShadow){let H=F.shadow,et=e.get(F);et.shadowIntensity=H.intensity,et.shadowBias=H.bias,et.shadowNormalBias=H.normalBias,et.shadowRadius=H.radius,et.shadowMapSize=H.mapSize,et.shadowCameraNear=H.camera.near,et.shadowCameraFar=H.camera.far,n.pointShadow[_]=et,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=F.shadow.matrix,T++}n.point[_]=tt,_++}else if(F.isHemisphereLight){let tt=t.get(F);tt.skyColor.copy(F.color).multiplyScalar(W),tt.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[E]=tt,E++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==_||C.spotLength!==b||C.rectAreaLength!==w||C.hemiLength!==E||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==T||C.numSpotShadows!==p||C.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=b,n.rectArea.length=w,n.point.length=_,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=g,C.pointLength=_,C.spotLength=b,C.rectAreaLength=w,C.hemiLength=E,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=T,C.numSpotShadows=p,C.numSpotMaps=y,n.version=L_++)}function o(c,h){let d=0,u=0,f=0,m=0,S=0,g=0,_=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let E=c[b];if(E.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(_),d++}else if(E.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),u++}else if(E.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),m++}else if(E.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(_),a.identity(),r.copy(E.matrixWorld),r.premultiply(_),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(_),f++}else if(E.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(_),g++}}}return{setup:l,setupView:o,state:n}}function ju(i){let t=new C_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function I_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new ju(i),t.set(s,[l])):r>=a.length?(l=new ju(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,N_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],U_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],t0=new xe,Ur=new N,Nc=new N;function F_(i,t,e){let n=new xi,s=new ft,r=new ft,a=new ge,l=new qa,o=new Ya,c={},h=e.maxTextureSize,d={[Si]:en,[en]:Si,[Mn]:Mn},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:P_,fragmentShader:D_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ve;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new He(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vi;let _=this.type;this.render=function(T,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Wh&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vi);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ii),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=_!==this.type;F&&p.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(W=>W.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,W=T.length;Q<W;Q++){let J=T[Q],B=J.shadow;if(B===void 0){Wt("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let tt=B.getFrameExtents();s.multiply(tt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===As){if(J.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ge(s.x,s.y,{format:Ei,type:gn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new ei(s.x,s.y,on),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=zn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we}else J.isPointLight?(B.map=new Or(s.x),B.map.depthTexture=new rr(s.x,Cn)):(B.map=new Ge(s.x,s.y),B.map.depthTexture=new ei(s.x,s.y,Cn)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=zn,this.type===Vi?(B.map.depthTexture.compareFunction=H?bc:Sc,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let et=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,y);let mt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let At=0;At<et;At++){let Xt=B.getCamera(At);if(J.isPointLight){let $=B.camera,Mt=B.matrix,wt=J.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),Ur.setFromMatrixPosition(J.matrixWorld),$.position.copy(Ur),Nc.copy($.position),Nc.add(N_[At]),$.up.copy(U_[At]),$.lookAt(Nc),$.updateMatrixWorld(),Mt.makeTranslation(-Ur.x,-Ur.y,-Ur.z),t0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(t0,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,At),i.clear();else{At===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(At);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),V.viewport(a)}n=B.getFrustum(At),E(p,y,Xt,J,mt,this.type)}B.isPointLightShadow!==!0&&this.type===As&&b(B,y),B.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,O)};function b(T,p){let y=t.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ge(s.x,s.y,{format:Ei,type:gn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,y,u,S,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,y,f,S,null)}function w(T,p,y,P){let C=null,O=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)C=O;else if(C=y.isPointLight===!0?o:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let V=C.uuid,F=p.uuid,Q=c[V];Q===void 0&&(Q={},c[V]=Q);let W=Q[F];W===void 0&&(W=C.clone(),Q[F]=W,p.addEventListener("dispose",A)),C=W}if(C.visible=p.visible,C.wireframe=p.wireframe,P===As?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=y}return C}function E(T,p,y,P,C,O){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===As)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let Q=t.update(T),W=T.material;if(Array.isArray(W)){let J=Q.groups;for(let B=0,tt=J.length;B<tt;B++){let H=J[B],et=W[H.materialIndex];if(et&&et.visible){let mt=w(T,et,P,O);T.onBeforeShadow(i,T,p,y,Q,mt,H),i.renderBufferDirect(y,null,Q,mt,T,H),T.onAfterShadow(i,T,p,y,Q,mt,H)}}}else if(W.visible){let J=w(T,W,P,O);T.onBeforeShadow(i,T,p,y,Q,J,null),i.renderBufferDirect(y,null,Q,J,T,null),T.onAfterShadow(i,T,p,y,Q,J,null)}}let F=T.children;for(let Q=0,W=F.length;Q<W;Q++)E(F[Q],p,y,P,C,O)}function A(T){T.target.removeEventListener("dispose",A);for(let y in c){let P=c[y],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function O_(i,t){function e(){let I=!1,Z=new ge,at=null,lt=new ge(0,0,0,0);return{setMask:function(ht){at!==ht&&!I&&(i.colorMask(ht,ht,ht,ht),at=ht)},setLocked:function(ht){I=ht},setClear:function(ht,Et,Gt,st,Zt){Zt===!0&&(ht*=st,Et*=st,Gt*=st),Z.set(ht,Et,Gt,st),lt.equals(Z)===!1&&(i.clearColor(ht,Et,Gt,st),lt.copy(Z))},reset:function(){I=!1,at=null,lt.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,at=null,lt=null,ht=null;return{setReversed:function(Et){if(Z!==Et){let Gt=t.get("EXT_clip_control");Et?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Z=Et;let st=ht;ht=null,this.setClear(st)}},getReversed:function(){return Z},setTest:function(Et){Et?ut(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Et){at!==Et&&!I&&(i.depthMask(Et),at=Et)},setFunc:function(Et){if(Z&&(Et=Tu[Et]),lt!==Et){switch(Et){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Et}},setLocked:function(Et){I=Et},setClear:function(Et){ht!==Et&&(ht=Et,Z&&(Et=1-Et),i.clearDepth(Et))},reset:function(){I=!1,at=null,lt=null,ht=null,Z=!1}}}function s(){let I=!1,Z=null,at=null,lt=null,ht=null,Et=null,Gt=null,st=null,Zt=null;return{setTest:function(Ut){I||(Ut?ut(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Ut){Z!==Ut&&!I&&(i.stencilMask(Ut),Z=Ut)},setFunc:function(Ut,Tt,te){(at!==Ut||lt!==Tt||ht!==te)&&(i.stencilFunc(Ut,Tt,te),at=Ut,lt=Tt,ht=te)},setOp:function(Ut,Tt,te){(Et!==Ut||Gt!==Tt||st!==te)&&(i.stencilOp(Ut,Tt,te),Et=Ut,Gt=Tt,st=te)},setLocked:function(Ut){I=Ut},setClear:function(Ut){Zt!==Ut&&(i.clearStencil(Ut),Zt=Ut)},reset:function(){I=!1,Z=null,at=null,lt=null,ht=null,Et=null,Gt=null,st=null,Zt=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],S=null,g=!1,_=null,b=null,w=null,E=null,A=null,T=null,p=null,y=new Vt(0,0,0),P=0,C=!1,O=null,V=null,F=null,Q=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,tt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=tt>=2);let et=null,mt={},At=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),$=new ge().fromArray(At),Mt=new ge().fromArray(Xt);function wt(I,Z,at,lt){let ht=new Uint8Array(4),Et=i.createTexture();i.bindTexture(I,Et),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<at;Gt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(Z+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return Et}let Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ut(i.DEPTH_TEST),a.setFunc(us),yt(!1),Ht(jl),ut(i.CULL_FACE),ct(ii);function ut(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function pt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ot(I,Z){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[I]===Z?!1:(i.bindFramebuffer(I,Z),u[I]=Z,!0)}function Pt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function Kt(I,Z){let at=m,lt=!1;if(I){at=f.get(Z),at===void 0&&(at=[],f.set(Z,at));let ht=I.textures;if(at.length!==ht.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Gt=ht.length;Et<Gt;Et++)at[Et]=i.COLOR_ATTACHMENT0+Et;at.length=ht.length,lt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,lt=!0);lt&&i.drawBuffers(at)}function se(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let it={[Hi]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};it[Zh]=i.MIN,it[Jh]=i.MAX;let gt={[$h]:i.ZERO,[Kh]:i.ONE,[jh]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[eu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[nu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(I,Z,at,lt,ht,Et,Gt,st,Zt,Ut){if(I===ii){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),I!==Xh){if(I!==_||Ut!==C){if((b!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),b=Hi,A=Hi),Ut)switch(I){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",I);break}w=null,E=null,T=null,p=null,y.set(0,0,0),P=0,_=I,C=Ut}return}ht=ht||Z,Et=Et||at,Gt=Gt||lt,(Z!==b||ht!==A)&&(i.blendEquationSeparate(it[Z],it[ht]),b=Z,A=ht),(at!==w||lt!==E||Et!==T||Gt!==p)&&(i.blendFuncSeparate(gt[at],gt[lt],gt[Et],gt[Gt]),w=at,E=lt,T=Et,p=Gt),(st.equals(y)===!1||Zt!==P)&&(i.blendColor(st.r,st.g,st.b,Zt),y.copy(st),P=Zt),_=I,C=!1}function Rt(I,Z){I.side===Mn?pt(i.CULL_FACE):ut(i.CULL_FACE);let at=I.side===en;Z&&(at=!at),yt(at),I.blending===Ls&&I.transparent===!1?ct(ii):ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;l.setTest(lt),lt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),jt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(I){O!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),O=I)}function Ht(I){I!==Hh?(ut(i.CULL_FACE),I!==V&&(I===jl?i.cullFace(i.BACK):I===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),V=I}function Nt(I){I!==F&&(B&&i.lineWidth(I),F=I)}function jt(I,Z,at){I?(ut(i.POLYGON_OFFSET_FILL),(Q!==Z||W!==at)&&(Q=Z,W=at,a.getReversed()&&(Z=-Z,at=-at),i.polygonOffset(Z,at))):pt(i.POLYGON_OFFSET_FILL)}function qt(I){I?ut(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ne(I){I===void 0&&(I=i.TEXTURE0+J-1),et!==I&&(i.activeTexture(I),et=I)}function U(I,Z,at){at===void 0&&(et===null?at=i.TEXTURE0+J-1:at=et);let lt=mt[at];lt===void 0&&(lt={type:void 0,texture:void 0},mt[at]=lt),(lt.type!==I||lt.texture!==Z)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(I,Z||Bt[I]),lt.type=I,lt.texture=Z)}function Me(){let I=mt[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function _t(){try{i.texSubImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function ue(){try{i.texSubImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function L(){try{i.texStorage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function ot(){try{i.texImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function nt(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function xt(I,Z){d[I]!==Z&&(i.pixelStorei(I,Z),d[I]=Z)}function bt(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function j(I){Mt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Mt.copy(I))}function Y(I,Z){let at=c.get(Z);at===void 0&&(at=new WeakMap,c.set(Z,at));let lt=at.get(I);lt===void 0&&(lt=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,lt,lt),at.set(I,lt))}function dt(I,Z,at){let ht=c.get(Z).get(I);o[ht]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,at),o[ht]=at)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,mt={},u={},o={},f=new WeakMap,m=[],S=null,g=!1,_=null,b=null,w=null,E=null,A=null,T=null,p=null,y=new Vt(0,0,0),P=0,C=!1,O=null,V=null,F=null,Q=null,W=null,$.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ut,disable:pt,bindFramebuffer:Ot,getBoundFramebuffer:Pt,drawBuffers:Kt,useProgram:se,setBlending:ct,setMaterial:Rt,setFlipSided:yt,setCullFace:Ht,setLineWidth:Nt,setPolygonOffset:jt,setScissorTest:qt,activeTexture:ne,bindTexture:U,unbindTexture:Me,compressedTexImage2D:ee,compressedTexImage3D:he,texImage2D:G,texImage3D:ot,pixelStorei:xt,getParameter:nt,updateUBOMapping:Y,uniformBlockBinding:dt,texStorage2D:L,texStorage3D:v,texSubImage2D:_t,texSubImage3D:ue,compressedTexSubImage2D:zt,compressedTexSubImage3D:kt,scissor:bt,viewport:j,reset:Ct}}function B_(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,S=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,v){return g?new OffscreenCanvas(L,v):Ks("canvas")}function b(L,v,G){let ot=1,nt=kt(L);if((nt.width>G||nt.height>G)&&(ot=G/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xt=Math.floor(ot*nt.width),bt=Math.floor(ot*nt.height);u===void 0&&(u=_(xt,bt));let j=v?_(xt,bt):u;return j.width=xt,j.height=bt,j.getContext("2d").drawImage(L,0,0,xt,bt),Wt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+bt+")."),j}else return"data"in L&&Wt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function w(L){return L.type===on&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function E(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,v,G,ot,nt,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let bt;ot&&(bt=t.get("EXT_texture_norm16"),bt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&bt&&(j=bt.R16_EXT),G===i.SHORT&&bt&&(j=bt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),v===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&bt&&(j=bt.RG16_EXT),G===i.SHORT&&bt&&(j=bt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&bt&&(j=bt.RGB16_EXT),G===i.SHORT&&bt&&(j=bt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let Y=xt?$s:ae.getTransfer(nt);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Y===de?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&bt&&(j=bt.RGBA16_EXT),G===i.SHORT&&bt&&(j=bt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function p(L,v){let G;return L?v===null||v===Cn||v===Wi?G=i.DEPTH24_STENCIL8:v===on?G=i.DEPTH32F_STENCIL8:v===Rs&&(G=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===Wi?G=i.DEPTH_COMPONENT24:v===on?G=i.DEPTH_COMPONENT32F:v===Rs&&(G=i.DEPTH_COMPONENT16),G}function y(L,v){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==we&&L.minFilter!==ke?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function P(L){let v=new WeakRef(L);n.get(L).__ref=v,m.add(v),S.register(L,v,v)}function C(L){let v=n.get(L).__ref;v!==void 0&&(m.delete(v),S.unregister(v))}function O(L){F(L.target)}function V(L){Q(L.target)}function F(L){L.removeEventListener("dispose",O),C(L),J(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function Q(L){L.removeEventListener("dispose",V),C(L),tt(L)}function W(){for(let L of m){let v=L.deref();v!==void 0&&(v.isRenderTarget===!0?Q(v):F(v))}m.clear(),d.clear()}function J(L){let v=n.get(L);if(v.__webglInit===void 0)return;let G=L.source,ot=f.get(G);if(ot){let nt=ot[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(L),Object.keys(ot).length===0&&f.delete(G)}n.remove(L)}function B(L){let v=n.get(L);i.deleteTexture(v.__webglTexture);let G=L.source,ot=f.get(G);delete ot[v.__cacheKey],a.memory.textures--}function tt(L){let v=n.get(L);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=L.depthTexture;if(G&&G.renderTarget===L&&F(G),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let xt=0;xt<v.__webglFramebuffer[nt].length;xt++)i.deleteFramebuffer(v.__webglFramebuffer[nt][xt]);else i.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[nt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=L.textures;for(let nt=0,xt=ot.length;nt<xt;nt++){let bt=n.get(ot[nt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(L)}let H=0;function et(){H=0}function mt(){return H}function At(L){H=L}function Xt(){let L=H;return L>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function $(L){let v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.mipmapsAutoUpdate),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function Mt(L,v){let G=n.get(L);if(L.isVideoTexture&&ue(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let ot=L.image;if(ot===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,L,v);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function wt(L,v){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ct(G,L,v);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Bt(L,v){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ct(G,L,v);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function ut(L,v){let G=n.get(L);if(L.version>0&&G.__version!==L.version){Rt(G,L,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let pt={[ds]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Ot={[we]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[du]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Pt={[gu]:i.NEVER,[Ec]:i.ALWAYS,[_u]:i.LESS,[Sc]:i.LEQUAL,[xu]:i.EQUAL,[bc]:i.GEQUAL,[vu]:i.GREATER,[yu]:i.NOTEQUAL};function Kt(L,v){let G=v.magFilter,ot=v.minFilter;if(v.type===on&&v.format!==zn&&v.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((G!==we||ot!==we&&ot!==lo)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=we,ot=ot!==we&&ot!==ke&&v.mipmaps.length>0?lo:we),i.texParameteri(L,i.TEXTURE_WRAP_S,pt[v.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,pt[v.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,pt[v.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ot[G]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ot[ot]),v.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==pc&&v.minFilter!==Qi||v.type===on&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function se(L,v){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",O),P(v));let ot=v.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let xt=$(v);if(xt!==L.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[xt].usedTimes++;let bt=nt[L.__cacheKey];bt!==void 0&&(nt[L.__cacheKey].usedTimes--,bt.usedTimes===0&&B(v)),L.__cacheKey=xt,L.__webglTexture=nt[xt].texture}return G}function it(L,v,G){return Math.floor(Math.floor(L/G)/v)}function gt(L,v,G,ot){let xt=L.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,ot,v.data);else{xt.sort((Ct,I)=>Ct.start-I.start);let bt=0;for(let Ct=1;Ct<xt.length;Ct++){let I=xt[bt],Z=xt[Ct],at=I.start+I.count,lt=it(Z.start,v.width,4),ht=it(I.start,v.width,4);Z.start<=at+1&&lt===ht&&it(Z.start+Z.count-1,v.width,4)===lt?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++bt,xt[bt]=Z)}xt.length=bt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ct=0,I=xt.length;Ct<I;Ct++){let Z=xt[Ct],at=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),ht=at%v.width,Et=Math.floor(at/v.width),Gt=lt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,ht,Et,Gt,st,G,ot,v.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ct(L,v,G){let ot=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=se(L,v),xt=v.source;e.bindTexture(ot,L.__webglTexture,i.TEXTURE0+G);let bt=n.get(xt);if(xt.version!==bt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let st=ae.getPrimaries(ae.workingColorSpace),Zt=v.colorSpace===ri?null:ae.getPrimaries(v.colorSpace),Ut=v.colorSpace===ri||st===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=b(v.image,!1,s.maxTextureSize);Y=zt(v,Y);let dt=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type),I=T(v.internalFormat,dt,Ct,v.normalized,v.colorSpace,v.isVideoTexture);Kt(ot,v);let Z,at=v.mipmaps,lt=v.isVideoTexture!==!0,ht=bt.__version===void 0||nt===!0,Et=xt.dataReady,Gt=y(v,Y);if(v.isDepthTexture)I=p(v.format===Gn,v.type),ht&&(lt?e.texStorage2D(i.TEXTURE_2D,1,I,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,I,Y.width,Y.height,0,dt,Ct,null));else if(v.isDataTexture)if(at.length>0){lt&&ht&&e.texStorage2D(i.TEXTURE_2D,Gt,I,at[0].width,at[0].height);for(let st=0,Zt=at.length;st<Zt;st++)Z=at[st],lt?Et&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Ct,Z.data):e.texImage2D(i.TEXTURE_2D,st,I,Z.width,Z.height,0,dt,Ct,Z.data);v.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(i.TEXTURE_2D,Gt,I,Y.width,Y.height),Et&&gt(v,Y,dt,Ct)):e.texImage2D(i.TEXTURE_2D,0,I,Y.width,Y.height,0,dt,Ct,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,I,at[0].width,at[0].height,Y.depth);for(let st=0,Zt=at.length;st<Zt;st++)if(Z=at[st],v.format!==In)if(dt!==null)if(lt){if(Et)if(v.layerUpdates.size>0){let Ut=Pc(Z.width,Z.height,v.format,v.type);for(let Tt of v.layerUpdates){let te=Z.data.subarray(Tt*Ut/Z.data.BYTES_PER_ELEMENT,(Tt+1)*Ut/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Tt,Z.width,Z.height,1,dt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Y.depth,dt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,I,Z.width,Z.height,Y.depth,0,Z.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,Y.depth,dt,Ct,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,I,Z.width,Z.height,Y.depth,0,dt,Ct,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(i.TEXTURE_2D,Gt,I,at[0].width,at[0].height);for(let st=0,Zt=at.length;st<Zt;st++)Z=at[st],v.format!==In?dt!==null?lt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,I,Z.width,Z.height,0,Z.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Et&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,dt,Ct,Z.data):e.texImage2D(i.TEXTURE_2D,st,I,Z.width,Z.height,0,dt,Ct,Z.data)}else if(v.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,I,Y.width,Y.height,Y.depth),Et)if(v.layerUpdates.size>0){let st=Pc(Y.width,Y.height,v.format,v.type);for(let Zt of v.layerUpdates){let Ut=Y.data.subarray(Zt*st/Y.data.BYTES_PER_ELEMENT,(Zt+1)*st/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,Y.width,Y.height,1,dt,Ct,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,dt,Ct,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Y.width,Y.height,Y.depth,0,dt,Ct,Y.data);else if(v.isData3DTexture)lt?(ht&&e.texStorage3D(i.TEXTURE_3D,Gt,I,Y.width,Y.height,Y.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,dt,Ct,Y.data)):e.texImage3D(i.TEXTURE_3D,0,I,Y.width,Y.height,Y.depth,0,dt,Ct,Y.data);else if(v.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(i.TEXTURE_2D,Gt,I,Y.width,Y.height);else{let st=Y.width,Zt=Y.height;for(let Ut=0;Ut<Gt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,I,st,Zt,0,dt,Ct,null),st>>=1,Zt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==st){st.appendChild(Y),d.add(v),st.onpaint=te=>{let oe=te.changedElements;for(let Ie of d)oe.includes(Ie.image)&&(Ie.needsUpdate=!0)},st.requestPaint();return}let Zt;try{Zt=st.getElementImageDefaultSize(Y)}catch(te){if(te.name!=="InvalidStateError")throw te;st.requestPaint();return}let Ut=Math.ceil(Zt.width),Tt=Math.ceil(Zt.height);if(Ut===0||Tt===0)return;(ht||L.__width!==Ut||L.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ut,L.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Ut,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(lt&&ht){let st=kt(at[0]);e.texStorage2D(i.TEXTURE_2D,Gt,I,st.width,st.height)}for(let st=0,Zt=at.length;st<Zt;st++)Z=at[st],lt?Et&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,dt,Ct,Z):e.texImage2D(i.TEXTURE_2D,st,I,dt,Ct,Z);v.generateMipmaps=!1}else if(lt){if(ht){let st=kt(Y);e.texStorage2D(i.TEXTURE_2D,Gt,I,st.width,st.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Ct,Y)}else e.texImage2D(i.TEXTURE_2D,0,I,dt,Ct,Y);w(v)&&v.mipmapsAutoUpdate===!0&&E(ot),bt.__version=xt.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function Rt(L,v,G){if(v.image.length!==6)return;let ot=se(L,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+G);let xt=n.get(nt);if(nt.version!==xt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let bt=ae.getPrimaries(ae.workingColorSpace),j=v.colorSpace===ri?null:ae.getPrimaries(v.colorSpace),Y=v.colorSpace===ri||bt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let dt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ct=v.image[0]&&v.image[0].isDataTexture,I=[];for(let Tt=0;Tt<6;Tt++)!dt&&!Ct?I[Tt]=b(v.image[Tt],!0,s.maxCubemapSize):I[Tt]=Ct?v.image[Tt].image:v.image[Tt],I[Tt]=zt(v,I[Tt]);let Z=I[0],at=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),ht=T(v.internalFormat,at,lt,v.normalized,v.colorSpace),Et=v.isVideoTexture!==!0,Gt=xt.__version===void 0||ot===!0,st=nt.dataReady,Zt=y(v,Z);Kt(i.TEXTURE_CUBE_MAP,v);let Ut;if(v.isDepthTexture){if(ht=p(v.format===Gn,v.type),Gt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Z.width,Z.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ht,Z.width,Z.height,0,at,lt,null)}else if(dt){Et&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,ht,Z.width,Z.height);for(let Tt=0;Tt<6;Tt++){Ut=I[Tt].mipmaps;for(let te=0;te<Ut.length;te++){let oe=Ut[te];v.format!==In?at!==null?Et?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,oe.width,oe.height,at,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,ht,oe.width,oe.height,0,oe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,oe.width,oe.height,at,lt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,ht,oe.width,oe.height,0,at,lt,oe.data)}}}else{if(Ut=v.mipmaps,Et&&Gt){Ut.length>0&&Zt++;let Tt=kt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,ht,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Ct){Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,I[Tt].width,I[Tt].height,at,lt,I[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ht,I[Tt].width,I[Tt].height,0,at,lt,I[Tt].data);for(let te=0;te<Ut.length;te++){let Ie=Ut[te].image[Tt].image;Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,Ie.width,Ie.height,at,lt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,ht,Ie.width,Ie.height,0,at,lt,Ie.data)}}else{Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,lt,I[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ht,at,lt,I[Tt]);for(let te=0;te<Ut.length;te++){let oe=Ut[te];Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,at,lt,oe.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,ht,at,lt,oe.image[Tt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),xt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function yt(L,v,G,ot,nt,xt){let bt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),Y=T(G.internalFormat,bt,j,G.normalized,G.colorSpace),dt=n.get(v),Ct=n.get(G);if(Ct.__renderTarget=v,!dt.__hasExternalTextures){let I=Math.max(1,v.width>>xt),Z=Math.max(1,v.height>>xt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,Y,I,Z,v.depth,0,bt,j,null):e.texImage2D(nt,xt,Y,I,Z,0,bt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),_t(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Ct.__webglTexture,0,he(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Ct.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(L,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,L),v.depthBuffer){let ot=v.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,xt=p(v.stencilBuffer,nt),bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),xt,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),xt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,L)}else{let ot=v.textures;for(let nt=0;nt<ot.length;nt++){let xt=ot[nt],bt=r.convert(xt.format,xt.colorSpace),j=r.convert(xt.type),Y=T(xt.internalFormat,bt,j,xt.normalized,xt.colorSpace);_t(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),Y,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(L,v,G){let ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(v.depthTexture);nt.__renderTarget=v;let xt=ot?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||xt.width!==v.width||xt.height!==v.height)&&(xt.width=v.width,xt.height=v.height,v.depthTexture.needsUpdate=!0),ot?ut(v.depthTexture,0):Mt(v.depthTexture,0);let bt=nt.__webglTexture,j=he(v),Y=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,dt=v.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===zn)_t(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Y,bt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Y,bt,0);else if(v.depthTexture.format===Gn)_t(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Y,bt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Y,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(L){let v=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=ot}if(L.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Nt(v.__webglFramebuffer[ot],L,ot);else L.texture.mipmaps.length>0?Nt(v.__webglFramebuffer[0],L,0):Nt(v.__webglFramebuffer,L,0);else if(G){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ht(v.__webglDepthbuffer[ot],L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=v.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ht(v.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,v,G){let ot=n.get(L);v!==void 0&&yt(ot.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&jt(L)}function ne(L){let v=L.texture,G=n.get(L),ot=n.get(v);L.addEventListener("dispose",V),P(L);let nt=L.textures,xt=L.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=v.version,a.memory.textures++),xt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Y=0;Y<v.mipmaps.length;Y++)G.__webglFramebuffer[j][Y]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(bt)for(let j=0,Y=nt.length;j<Y;j++){let dt=n.get(nt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&_t(L)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Y=nt[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let dt=r.convert(Y.format,Y.colorSpace),Ct=r.convert(Y.type),I=T(Y.internalFormat,dt,Ct,Y.normalized,Y.colorSpace,L.isXRRenderTarget===!0),Z=he(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)yt(G.__webglFramebuffer[j][Y],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Y);else yt(G.__webglFramebuffer[j],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let j=0,Y=nt.length;j<Y;j++){let dt=nt[j],Ct=n.get(dt),I=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(I=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Ct.__webglTexture),Kt(I,dt),yt(G.__webglFramebuffer,L,dt,i.COLOR_ATTACHMENT0+j,I,0),w(dt)&&E(I)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),Kt(j,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)yt(G.__webglFramebuffer[Y],L,v,i.COLOR_ATTACHMENT0,j,Y);else yt(G.__webglFramebuffer,L,v,i.COLOR_ATTACHMENT0,j,0);w(v)?E(j):v.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&jt(L)}function U(L){let v=L.textures;for(let G=0,ot=v.length;G<ot;G++){let nt=v[G];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let xt=A(L),bt=n.get(nt).__webglTexture;e.bindTexture(xt,bt),E(xt),e.unbindTexture()}}}let Me=[];function ee(L){if(L.samples>0){if(_t(L)===!1){let v=L.textures,G=L.width,ot=L.height,nt=i.COLOR_BUFFER_BIT,xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(L),j=v.length>1;if(j)for(let dt=0;dt<v.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let dt=0;dt<v.length;dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);let Ct=n.get(v[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,nt,i.NEAREST),o===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+dt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Me.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<v.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);let Ct=n.get(v[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let v=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function he(L){return Math.min(s.maxSamples,L.samples)}function _t(L){let v=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ue(L){let v=a.render.frame;h.get(L)!==v&&(h.set(L,v),L.update())}function zt(L,v){let G=L.colorSpace,ot=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Js&&G!==ri&&(ae.getTransfer(G)===de?(ot!==In||nt!==an)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),v}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=et,this.getTextureUnits=mt,this.setTextureUnits=At,this.setTexture2D=Mt,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=ut,this.rebindTextures=qt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=_t,this.dispose=W}function z_(i,t){function e(n,s=ri){let r,a=ae.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===yc)return i.RGB;if(n===In)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Ir||n===Pr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===_o||n===xo||n===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===Mo||n===So||n===bo||n===Eo||n===Dr||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===Mo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Ao||n===Lo||n===Ro||n===Co||n===Io||n===Po||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Go||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Qo||n===Nr||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,Vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:k_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,f=null,m=null,S=typeof XRWebGLBinding<"u",g=new Vc,_={},b=e.getContextAttributes(),w=null,E=null,A=[],T=[],p=new ft,y=null,P=null,C=new Ye;C.viewport=new ge;let O=new Ye;O.viewport=new ge;let V=[C,O],F=new ro,Q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Mt=A[$];return Mt===void 0&&(Mt=new _s,A[$]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function($){let Mt=A[$];return Mt===void 0&&(Mt=new _s,A[$]=Mt),Mt.getGripSpace()},this.getHand=function($){let Mt=A[$];return Mt===void 0&&(Mt=new _s,A[$]=Mt),Mt.getHandSpace()};function J($){let Mt=T.indexOf($.inputSource);if(Mt===-1)return;let wt=A[Mt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",tt);for(let $=0;$<A.length;$++){let Mt=T[$];Mt!==null&&(T[$]=null,A[$].disconnect(Mt))}Q=null,W=null,g.reset();for(let $ in _)delete _[$];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,E=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,ut=null;b.depth&&(ut=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?Gn:zn,Bt=b.stencil?Wi:Cn);let pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Ge(u.textureWidth,u.textureHeight,{format:In,type:an,depthTexture:new ei(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ge(f.framebufferWidth,f.framebufferHeight,{format:In,type:an,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt($){for(let Mt=0;Mt<$.removed.length;Mt++){let wt=$.removed[Mt],Bt=T.indexOf(wt);Bt>=0&&(T[Bt]=null,A[Bt].disconnect(wt))}for(let Mt=0;Mt<$.added.length;Mt++){let wt=$.added[Mt],Bt=T.indexOf(wt);if(Bt===-1){for(let pt=0;pt<A.length;pt++)if(pt>=T.length){T.push(wt),Bt=pt;break}else if(T[pt]===null){T[pt]=wt,Bt=pt;break}if(Bt===-1)break}let ut=A[Bt];ut&&ut.connect(wt)}}function H($,Mt){Mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Mt=$.near,wt=$.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),F.near=O.near=C.near=Mt,F.far=O.far=C.far=wt,(Q!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Q=F.near,W=F.far),F.layers.mask=$.layers.mask|6,C.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let Bt=$.parent,ut=F.cameras;H(F,Bt);for(let pt=0;pt<ut.length;pt++)H(ut[pt],Bt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),et($,F,Bt)};function et($,Mt,wt){wt===null?$.matrix.copy(Mt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Mt.projectionMatrix),$.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=js*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return o},this.setFoveation=function($){o=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return _[$]};let mt=null;function At($,Mt){if(h=Mt.getViewerPose(c||a),m=Mt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Bt=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Bt=!0);for(let Pt=0;Pt<wt.length;Pt++){let Kt=wt[Pt],se=null;if(f!==null)se=f.getViewport(Kt);else{let gt=d.getViewSubImage(u,Kt);se=gt.viewport,Pt===0&&(t.setRenderTargetTextures(E,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(E))}let it=V[Pt];it===void 0&&(it=new Ye,it.layers.enable(Pt),it.viewport=new ge,V[Pt]=it),it.matrix.fromArray(Kt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Kt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(se.x,se.y,se.width,se.height),Pt===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Bt===!0&&F.cameras.push(it)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Pt=d.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(ut&&ut.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let Kt=wt[Pt].camera;if(Kt){let se=_[Kt];se||(se=new ar,_[Kt]=se);let it=d.getCameraImage(Kt);se.sourceTexture=it}}}}for(let wt=0;wt<A.length;wt++){let Bt=T[wt],ut=A[wt];Bt!==null&&ut!==void 0&&ut.update(Bt,Mt,c||a)}mt&&mt($,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),m=null}let Xt=new e0;Xt.setAnimationLoop(At),this.setAnimationLoop=function($){mt=$},this.dispose=function(){}}},V_=new xe,u0=new $t;u0.set(-1,0,0,0,1,0,0,0,1);function H_(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Rc(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,b,w,E){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,E)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),S(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?o(g,_,b,w):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===en&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===en&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let b=t.get(_),w=b.envMap,E=b.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(u0),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function o(g,_,b,w){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*b,g.scale.value=w*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,b){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===en&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function S(g,_){let b=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,t,e,n){let s={},r={};function a(b,w){let E=w.program;n.uniformBlockBinding(b,E,s[b.id])}function l(b,w){let E=s[b.id];E===void 0&&(m(b),E=o(b),s[b.id]=E,b.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(b,A);let T=t.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function o(b){let w=i.createBuffer(),E=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(b){let w=s[b.id],E=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,p=E.length;T<p;T++){let y=E[T];if(Array.isArray(y))for(let P=0,C=y.length;P<C;P++)h(y[P],T,P,A);else h(y,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,E,A){if(u(b,w,E,A)===!0){let T=b.__offset,p=b.value;if(Array.isArray(p)){let y=0;for(let P=0;P<p.length;P++){let C=p[P],O=S(C,!0);d(C,b.__data,y),y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function d(b,w,E){typeof b=="number"||typeof b=="boolean"?w[E]=b:b.isMatrix3?(w[E]=b.elements[0],w[E+1]=b.elements[1],w[E+2]=b.elements[2],w[E+3]=0,w[E+4]=b.elements[3],w[E+5]=b.elements[4],w[E+6]=b.elements[5],w[E+7]=0,w[E+8]=b.elements[6],w[E+9]=b.elements[7],w[E+10]=b.elements[8],w[E+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-E),E):b.toArray(w,E)}function u(b,w,E,A){let T=b.value,p=w+"_"+E;if(Array.isArray(T)){A[p]===void 0&&(A[p]=[]);let y=A[p],P=!1;for(let C=0;C<T.length;C++)f(T[C],y,C)===!0&&(P=!0);return P}return f(T,A,p)}function f(b,w,E){if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:ArrayBuffer.isView(b)?w[E]=b.slice():w[E]=b.clone(),!0;{let A=w[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return w[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function m(b){let w=b.uniforms,E=0,A=16;for(let p=0,y=w.length;p<y;p++){let P=Array.isArray(w[p])?w[p]:[w[p]];for(let C=0,O=P.length;C<O;C++){let V=P[C],F=Array.isArray(V.value)?V.value:[V.value],Q=Array.isArray(w[p])||Array.isArray(V.value),W=E;for(let B=0,tt=F.length;B<tt;B++){let H=F[B],et=S(H,Q),mt=E%A,At=mt%et.boundary,Xt=mt+At;E+=At,Xt!==0&&A-Xt<et.storage&&(E+=A-Xt),B===0&&(W=E),E+=et.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((E-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let T=E%A;return T>0&&(E+=A-T),b.__size=E,b.__cache={},this}function S(b,w){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(b){let w=b.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:_}}var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function X_(){return Vn===null&&(Vn=new Ba(W_,16,16,Ei,gn),Vn.name="DFG_LUT",Vn.minFilter=ke,Vn.magFilter=ke,Vn.wrapS=On,Vn.wrapT=On,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var jo=class{constructor(t={}){let{canvas:e=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=f,g=new Set([mo,po,fo]),_=new Set([an,Cn,Rs,Wi,ho,uo]),b=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,p=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,V=null,F=null,Q=null,W=null;this._outputColorSpace=fn;let J=0,B=0,tt=null,H=-1,et=null,mt=new ge,At=new ge,Xt=null,$=new Vt(0),Mt=0,wt=e.width,Bt=e.height,ut=1,pt=null,Ot=null,Pt=new ge(0,0,wt,Bt),Kt=new ge(0,0,wt,Bt),se=!1,it=new xi,gt=new za,ct=!1,Rt=!1,yt=new xe,Ht=new N,Nt=new ge,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ne(){return tt===null?ut:1}let U=n;function Me(M,D){return e.getContext(M,D)}let ee,he,_t,ue,zt,kt,L,v,G,ot,nt,xt,bt,j,Y,dt,Ct,I,Z,at,lt,ht,Et;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let D="webgl2";if(U=Me(D,M),U===null)throw Me(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(M){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Qt("WebGLRenderer: "+M.message),M}function Gt(){ee=new ig(U),ee.init(),lt=new z_(U,ee),he=new Xm(U,ee,t,lt),_t=new O_(U,ee),he.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),F=U.createFramebuffer(),Q=U.createFramebuffer(),W=U.createFramebuffer(),ue=new ag(U),zt=new b_,kt=new B_(U,ee,_t,zt,he,lt,ue),L=new ng(C),v=new rf(U),ht=new Qm(U,v),G=new sg(U,v,ue,ht),ot=new lg(U,G,v,ht,ue),I=new og(U,he,kt),Y=new qm(zt),nt=new S_(C,L,ee,he,ht,Y),xt=new H_(C,zt),bt=new T_,j=new I_(ee),Ct=new Hm(C,L,_t,ot,m,o),dt=new F_(C,ot,he),Et=new Q_(U,ue,he,_t),Z=new Wm(U,ee,ue),at=new rg(U,ee,ue),ue.programs=nt.programs,C.capabilities=he,C.extensions=ee,C.properties=zt,C.renderLists=bt,C.shadowMap=dt,C.state=_t,C.info=ue}S!==an&&(P=new hg(S,e.width,e.height,l,s,r));let st=new Hc(C,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(M){M===void 0||M===ut||(ut=M,this.setSize(wt,Bt,!1))},this.getSize=function(M){return M.set(wt,Bt)},this.setSize=function(M,D,q=!0){if(st.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=M,Bt=D,e.width=Math.floor(M*ut),e.height=Math.floor(D*ut),q===!0&&(e.style.width=M+"px",e.style.height=D+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(wt*ut,Bt*ut).floor()},this.setDrawingBufferSize=function(M,D,q){wt=M,Bt=D,ut=q,e.width=Math.floor(M*q),e.height=Math.floor(D*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(S===an){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(mt)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,D,q,x){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,D,q,x),_t.viewport(mt.copy(Pt).multiplyScalar(ne()).round())},this.getScissor=function(M){return M.copy(Kt)},this.setScissor=function(M,D,q,x){M.isVector4?Kt.set(M.x,M.y,M.z,M.w):Kt.set(M,D,q,x),_t.scissor(At.copy(Kt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(M){_t.setScissorTest(se=M)},this.setOpaqueSort=function(M){pt=M},this.setTransparentSort=function(M){Ot=M},this.getClearColor=function(M){return M.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,q=!0){let x=0;if(M){let R=!1;if(tt!==null){let z=tt.texture.format;R=g.has(z)}if(R){let z=tt.texture.type,X=_.has(z),k=Ct.getClearColor(),K=Ct.getClearAlpha(),St=k.r,vt=k.g,Ft=k.b;X?(b[0]=St,b[1]=vt,b[2]=Ft,b[3]=K,U.clearBufferuiv(U.COLOR,0,b)):(w[0]=St,w[1]=vt,w[2]=Ft,w[3]=K,U.clearBufferiv(U.COLOR,0,w))}else x|=U.COLOR_BUFFER_BIT}D&&(x|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(x|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x!==0&&U.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),P!==null&&P.dispose(),Ct.dispose(),bt.dispose(),j.dispose(),kt.dispose(),zt.dispose(),L.dispose(),ot.dispose(),G.dispose(),ht.dispose(),Et.dispose(),nt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Qn),st.removeEventListener("sessionend",Ji),Wn.stop()};function Zt(M){M.preventDefault(),wc("WebGLRenderer: Context Lost."),O=!0}function Ut(){wc("WebGLRenderer: Context Restored."),O=!1;let M=ue.autoReset,D=dt.enabled,q=dt.autoUpdate,x=dt.needsUpdate,R=dt.type;Gt(),ue.autoReset=M,dt.enabled=D,dt.autoUpdate=q,dt.needsUpdate=x,dt.type=R}function Tt(M){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function te(M){let D=M.target;D.removeEventListener("dispose",te),oe(D)}function oe(M){Ie(M),zt.remove(M)}function Ie(M){let D=zt.get(M).programs;D!==void 0&&(D.forEach(function(q){nt.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&nt.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,q,x,R,z){D===null&&(D=jt);let X=R.isMesh&&R.matrixWorld.determinantAffine()<0,k=zs(M,D,q,x,R);_t.setMaterial(x,X);let K=q.index,St=1;if(x.wireframe===!0){if(K=G.getWireframeAttribute(q),K===void 0)return;St=2}let vt=q.drawRange,Ft=q.attributes.position,It=vt.start*St,Jt=(vt.start+vt.count)*St;z!==null&&(It=Math.max(It,z.start*St),Jt=Math.min(Jt,(z.start+z.count)*St)),K!==null?(It=Math.max(It,0),Jt=Math.min(Jt,K.count)):Ft!=null&&(It=Math.max(It,0),Jt=Math.min(Jt,Ft.count));let _e=Jt-It;if(_e<0||_e===1/0)return;ht.setup(R,x,k,q,K);let me,pe=Z;if(K!==null&&(me=v.get(K),pe=at,pe.setIndex(me)),R.isMesh)x.wireframe===!0?(_t.setLineWidth(x.wireframeLinewidth*ne()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(R.isLine){let Fe=x.linewidth;Fe===void 0&&(Fe=1),_t.setLineWidth(Fe*ne()),R.isLineSegments?pe.setMode(U.LINES):R.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else R.isPoints?pe.setMode(U.POINTS):R.isSprite&&pe.setMode(U.TRIANGLES);if(R.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))pe.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Fe=R._multiDrawStarts,Dt=R._multiDrawCounts,Oe=R._multiDrawCount,le=K?v.get(K).bytesPerElement:1,Ri=zt.get(x).currentProgram.getUniforms();for(let We=0;We<Oe;We++)Ri.setValue(U,"_gl_DrawID",We),pe.render(Fe[We]/le,Dt[We])}else if(R.isInstancedMesh)pe.renderInstances(It,_e,R.count);else if(q.isInstancedBufferGeometry){let Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,Fe);pe.renderInstances(It,_e,Dt)}else pe.render(It,_e)};function hn(M,D,q,x){V!==null&&M.isNodeMaterial&&V.setObject(x,M),ct===!0&&Y.setState(M,q,!1),M.transparent===!0&&M.side===Mn&&M.forceSinglePass===!1?(M.side=en,M.needsUpdate=!0,li(M,D,x),M.side=Si,M.needsUpdate=!0,li(M,D,x),M.side=Mn):li(M,D,x)}this.compile=function(M,D,q=null){q===null&&(q=M),V!==null&&V.renderStart(M,D,q),T=j.get(q),T.init(D),y.push(T),q.traverseVisible(function(R){R.isLight&&R.layers.test(D.layers)&&(T.pushLight(R),R.castShadow&&T.pushShadow(R))}),M!==q&&M.traverseVisible(function(R){R.isLight&&R.layers.test(D.layers)&&(T.pushLight(R),R.castShadow&&T.pushShadow(R))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Rt=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,Rt),ct===!0&&Y.setGlobalState(this.clippingPlanes,D),V!==null&&dt.render(T.state.shadowsArray,q,D);let x=new Set;return M.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let z=R.material;if(z)if(Array.isArray(z))for(let X=0;X<z.length;X++){let k=z[X];hn(k,q,D,R),x.add(k)}else hn(z,q,D,R),x.add(z)}),T=y.pop(),V!==null&&V.renderEnd(),x},this.compileAsync=function(M,D,q=null){let x=this.compile(M,D,q);return new Promise(R=>{function z(){if(x.forEach(function(X){let K=zt.get(X).currentProgram;(K===void 0||K.isReady())&&x.delete(X)}),x.size===0){R(M);return}setTimeout(z,10)}ee.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Dn=null;function Os(M){Dn&&Dn(M)}function Qn(){Wn.stop()}function Ji(){Wn.start()}let Wn=new e0;Wn.setAnimationLoop(Os),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(M){Dn=M,st.setAnimationLoop(M),M===null?Wn.stop():Wn.start()},st.addEventListener("sessionstart",Qn),st.addEventListener("sessionend",Ji),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(M,D);let q=st.enabled===!0&&st.isPresenting===!0,x=P!==null&&(tt===null||q)&&P.begin(C,tt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,tt),T=j.get(M,y.length),T.init(D),T.state.textureUnits=kt.getTextureUnits(),y.push(T),yt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?gt.setFromArrayCamera(D):it.setFromProjectionMatrix(yt,vn,D.reversedDepth),Rt=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,Rt),A=bt.get(M,p.length),A.init(),p.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let X=C.xr.getDepthSensingMesh();X!==null&&Bs(X,D,-1/0,C.sortObjects)}Bs(M,D,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(pt,Ot),qt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,qt&&Ct.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Y.beginShadows();let R=T.state.shadowsArray;if(dt.render(R,M,D),ct===!0&&Y.endShadows(),(x&&P.hasRenderPass())===!1){let X=A.opaque,k=A.transmissive;if(T.setupLights(),D.isArrayCamera){let K=D.cameras;if(k.length>0)for(let St=0,vt=K.length;St<vt;St++){let Ft=K[St];Qr(X,k,M,Ft)}qt&&Ct.render(M);for(let St=0,vt=K.length;St<vt;St++){let Ft=K[St];Hr(A,M,Ft,Ft.viewport)}}else k.length>0&&Qr(X,k,M,D),qt&&Ct.render(M),Hr(A,M,D)}tt!==null&&B===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),x&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),ht.resetDefaultState(),H=-1,et=null,y.pop(),y.length>0?(T=y[y.length-1],kt.setTextureUnits(T.state.textureUnits),ct===!0&&Y.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,V!==null&&V.renderEnd()};function Bs(M,D,q,x){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let X=D.isArrayCamera?gt:it;if(!M.frustumCulled||M.intersectsFrustum(X)){x&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);let k=ot.update(M),K=M.material;K.visible&&A.push(M,k,K,q,Nt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let X=D.isArrayCamera?gt:it;if(!M.frustumCulled||M.intersectsFrustum(X)){let k=ot.update(M),K=M.material;if(x&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),Nt.copy(k.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(K)){let St=k.groups;for(let vt=0,Ft=St.length;vt<Ft;vt++){let It=St[vt],Jt=K[It.materialIndex];Jt&&Jt.visible&&A.push(M,k,Jt,q,Nt.z,It,D)}}else K.visible&&A.push(M,k,K,q,Nt.z,null,D)}}}let z=M.children;for(let X=0,k=z.length;X<k;X++)Bs(z[X],D,q,x)}function Hr(M,D,q,x){let{opaque:R,transmissive:z,transparent:X}=M;T.setupLightsView(q),ct===!0&&Y.setGlobalState(C.clippingPlanes,q),x&&_t.viewport(mt.copy(x)),R.length>0&&Xn(R,D,q),z.length>0&&Xn(z,D,q),X.length>0&&Xn(X,D,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Qr(M,D,q,x){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[x.id]===void 0){let It=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[x.id]=new Ge(1,1,{generateMipmaps:!0,type:It?gn:an,minFilter:Qi,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let z=T.state.transmissionRenderTarget[x.id],X=x.viewport||mt;z.setSize(X.z*C.transmissionResolutionScale,X.w*C.transmissionResolutionScale);let k=C.getRenderTarget(),K=C.getActiveCubeFace(),St=C.getActiveMipmapLevel();C.setRenderTarget(z),C.getClearColor($),Mt=C.getClearAlpha(),Mt<1&&C.setClearColor(16777215,.5),C.clear(),qt&&Ct.render(q);let vt=C.toneMapping;C.toneMapping=Sn;let Ft=x.viewport;if(x.viewport!==void 0&&(x.viewport=void 0),T.setupLightsView(x),ct===!0&&Y.setGlobalState(C.clippingPlanes,x),Xn(M,q,x),kt.updateMultisampleRenderTarget(z),kt.updateRenderTargetMipmap(z),ee.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Jt=0,_e=D.length;Jt<_e;Jt++){let me=D[Jt],{object:pe,geometry:Fe,material:Dt,group:Oe}=me;if(Dt.side===Mn&&pe.layers.test(x.layers)){let le=Dt.side;Dt.side=en,Dt.needsUpdate=!0,Wr(pe,q,x,Fe,Dt,Oe),Dt.side=le,Dt.needsUpdate=!0,It=!0}}It===!0&&(kt.updateMultisampleRenderTarget(z),kt.updateRenderTargetMipmap(z))}C.setRenderTarget(k,K,St),C.setClearColor($,Mt),Ft!==void 0&&(x.viewport=Ft),C.toneMapping=vt}function Xn(M,D,q){let x=D.isScene===!0?D.overrideMaterial:null;for(let R=0,z=M.length;R<z;R++){let X=M[R],{object:k,geometry:K,group:St}=X,vt=X.material;vt.allowOverride===!0&&x!==null&&(vt=x),k.layers.test(q.layers)&&Wr(k,D,q,K,vt,St)}}function Wr(M,D,q,x,R,z){V!==null&&R.isNodeMaterial&&V.setObject(M,R),M.onBeforeRender(C,D,q,x,R,z),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),R.onBeforeRender(C,D,q,x,M,z),R.transparent===!0&&R.side===Mn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,C.renderBufferDirect(q,D,x,R,M,z),R.side=Si,R.needsUpdate=!0,C.renderBufferDirect(q,D,x,R,M,z),R.side=Mn):C.renderBufferDirect(q,D,x,R,M,z),M.onAfterRender(C,D,q,x,R,z)}function Xr(M){let D=0;for(let q of M)q.texture!==null&&D++;return D}function li(M,D,q){D.isScene!==!0&&(D=jt);let x=zt.get(M),R=T.state.lights,z=T.state.shadowsArray,X=R.state.version,k=nt.getParameters(M,R.state,z,D,q,T.state.lightProbeGridArray),K=nt.getProgramCacheKey(k),St=x.programs;x.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,x.fog=D.fog;let vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;x.envMap=L.get(M.envMap||x.environment,vt),x.envMapRotation=x.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,St===void 0&&(M.addEventListener("dispose",te),St=new Map,x.programs=St,x.programVariants=new Map);let Ft=St.get(K);if(Ft!==void 0){if(x.currentProgram===Ft&&x.lightsStateVersion===X)return Yr(M,k),Ft}else k.uniforms=nt.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,q,k),M.onBeforeCompile(k,C),Ft=nt.acquireProgram(k,K),St.set(K,Ft),x.uniforms=k.uniforms;let It=x.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(It.clippingPlanes=Y.uniform),Yr(M,k),x.needsLights=dl(M),x.lightsStateVersion=X,x.needsLights&&(It.ambientLightColor.value=R.state.ambient,It.sunLights.value=R.state.sun,It.sunLightShadows.value=R.state.sunShadow,It.directionalLights.value=R.state.directional,It.directionalLightShadows.value=R.state.directionalShadow,It.spotLights.value=R.state.spot,It.spotLightShadows.value=R.state.spotShadow,It.rectAreaLights.value=R.state.rectArea,It.ltc_1.value=R.state.rectAreaLTC1,It.ltc_2.value=R.state.rectAreaLTC2,It.pointLights.value=R.state.point,It.pointLightShadows.value=R.state.pointShadow,It.hemisphereLights.value=R.state.hemi,It.sunShadowMatrix.value=R.state.sunShadowMatrix,It.sunShadowCascade.value=R.state.sunShadowCascade,It.directionalShadowMatrix.value=R.state.directionalShadowMatrix,It.spotLightMatrix.value=R.state.spotLightMatrix,It.spotLightMap.value=R.state.spotLightMap,It.pointShadowMatrix.value=R.state.pointShadowMatrix),x.numLightProbeGrids=Xr(T.state.lightProbeGridArray),x.currentProgram=Ft,x.uniformsList=null,Ft}function ci(M,D,q,x,R){let z=zt.get(M),X=z.currentProgram.id+","+x+","+R,k=z.programVariants.get(X);return k===void 0?(k=li(M,D,q),z.programVariants.set(X,k)):(z.currentProgram=k,z.uniformsList=null,z.outputColorSpace=x,z.toneMapping=R),k}function qr(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Is.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Yr(M,D){let q=zt.get(M);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function zs(M,D,q,x,R){D.isScene!==!0&&(D=jt),kt.resetTextureUnits();let z=D.fog,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,k=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ae.workingColorSpace,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,St=L.get(x.envMap||X,K),vt=x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ft=!!q.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),It=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,_e=!!q.morphAttributes.color,me=Sn;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(me=C.toneMapping);let pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Fe=pe!==void 0?pe.length:0,Dt=zt.get(x),Oe=T.state.lights;if(ct===!0&&(Rt===!0||M!==et)){let Se=M===et&&x.id===H;Y.setState(x,M,Se)}let le=!1,Ri=!1;x.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Oe.state.version||R.isBatchedMesh&&Dt.batching===!1||!R.isBatchedMesh&&Dt.batching===!0||R.isBatchedMesh&&Dt.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&Dt.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&Dt.instancing===!1||!R.isInstancedMesh&&Dt.instancing===!0||R.isSkinnedMesh&&Dt.skinning===!1||!R.isSkinnedMesh&&Dt.skinning===!0||R.isInstancedMesh&&Dt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Dt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Dt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Dt.instancingMorph===!1&&R.morphTexture!==null||Dt.envMap!==St||x.fog===!0&&Dt.fog!==z||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Y.numPlanes||Dt.numIntersection!==Y.numIntersection)||Dt.vertexAlphas!==vt||Dt.vertexTangents!==Ft||Dt.morphTargets!==It||Dt.morphNormals!==Jt||Dt.morphColors!==_e||Dt.morphTargetsCount!==Fe||Dt.numLightProbeGrids!==Xr(T.state.lightProbeGridArray)?le=!0:(Dt.outputColorSpace!==k||Dt.toneMapping!==me)&&(Ri=!0):(le=!0,Dt.__version=x.version);let We=Dt.currentProgram;(le===!0||Ri===!0)&&(We=Ri===!0?ci(x,D,R,k,me):li(x,D,R),V&&x.isNodeMaterial&&V.onUpdateProgram(x,We,Dt));let Zr=!1,hi=!1,Ci=!1,ce=We.getUniforms(),Be=Dt.uniforms;if(_t.useProgram(We.program)&&(Zr=!0,hi=!0,Ci=!0),x.id!==H&&(H=x.id,hi=!0),Zr||et!==M){_t.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ce.setValue(U,"projectionMatrix",M.projectionMatrix),ce.setValue(U,"viewMatrix",M.matrixWorldInverse);let Pe=ce.map.cameraPosition;Pe!==void 0&&Pe.setValue(U,Ht.setFromMatrixPosition(M.matrixWorld)),he.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)&&ce.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),et!==M&&(et=M,hi=!0,Ci=!0)}if(Dt.needsLights&&(Oe.state.sunShadowMap.length>0&&ce.setValue(U,"sunShadowMap",Oe.state.sunShadowMap,kt),Oe.state.directionalShadowMap.length>0&&ce.setValue(U,"directionalShadowMap",Oe.state.directionalShadowMap,kt),Oe.state.spotShadowMap.length>0&&ce.setValue(U,"spotShadowMap",Oe.state.spotShadowMap,kt),Oe.state.pointShadowMap.length>0&&ce.setValue(U,"pointShadowMap",Oe.state.pointShadowMap,kt)),R.isSkinnedMesh){ce.setOptional(U,R,"bindMatrix"),ce.setOptional(U,R,"bindMatrixInverse");let Se=R.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ce.setValue(U,"boneTexture",Se.boneTexture,kt))}R.isBatchedMesh&&(ce.setOptional(U,R,"batchingTexture"),ce.setValue(U,"batchingTexture",R._matricesTexture,kt),ce.setOptional(U,R,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",R._indirectTexture,kt),ce.setOptional(U,R,"batchingColorTexture"),R._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",R._colorsTexture,kt));let En=q.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&I.update(R,q,We),(hi||Dt.receiveShadow!==R.receiveShadow)&&(Dt.receiveShadow=R.receiveShadow,ce.setValue(U,"receiveShadow",R.receiveShadow)),(x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial)&&x.envMap===null&&D.environment!==null&&(Be.envMapIntensity.value=D.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=X_()),hi){if(ce.setValue(U,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&ks(Be,Ci),z&&x.fog===!0&&xt.refreshFogUniforms(Be,z),xt.refreshMaterialUniforms(Be,x,ut,Bt,T.state.transmissionRenderTarget[M.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Se=E,Pe=0;for(let Nn of T.state.lightProbeGridArray)Nn.texture!==null&&(Se.textures[Pe]=Nn.texture,Se.min[Pe]=Nn.boundingBox.min,Se.max[Pe]=Nn.boundingBox.max,Se.resolution[Pe]=Nn.resolution,Se.intensity[Pe]=Nn.intensity,Pe++);for(let Nn in Se)Se[Nn].length=Pe;Be.probesSH.value=Se.textures,Be.probesMin.value=Se.min,Be.probesMax.value=Se.max,Be.probesResolution.value=Se.resolution,Be.probesIntensity.value=Se.intensity}Is.upload(U,qr(Dt),Be,kt)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0&&(Is.upload(U,qr(Dt),Be,kt),x.uniformsNeedUpdate=!1),x.isSpriteMaterial&&ce.setValue(U,"center",R.center),ce.setValue(U,"modelViewMatrix",R.modelViewMatrix),ce.setValue(U,"normalMatrix",R.normalMatrix),ce.setValue(U,"modelMatrix",R.matrixWorld),x.uniformsGroups!==void 0){let Se=x.uniformsGroups;for(let Pe=0,Nn=Se.length;Pe<Nn;Pe++){let oh=Se[Pe];Et.update(oh,We),Et.bind(oh,We)}}return We}function ks(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function dl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(M,D,q){let x=zt.get(M);x.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1&&(x.__useRenderToTexture=!1),zt.get(M.texture).__webglTexture=D,zt.get(M.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:q,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let q=zt.get(M);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,q=0){tt=M,J=D,B=q;let x=null,R=!1,z=!1;if(M){let k=zt.get(M);if(k.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(U.FRAMEBUFFER,k.__webglFramebuffer),mt.copy(M.viewport),At.copy(M.scissor),Xt=M.scissorTest,_t.viewport(mt),_t.scissor(At),_t.setScissorTest(Xt),H=-1;return}else if(k.__webglFramebuffer===void 0)kt.setupRenderTarget(M);else if(k.__hasExternalTextures)kt.rebindTextures(M,zt.get(M.texture).__webglTexture,zt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let vt=M.depthTexture;if(k.__boundDepthTexture!==vt){if(vt!==null&&zt.has(vt)&&(M.width!==vt.image.width||M.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(M)}}let K=M.texture;(K.isData3DTexture||K.isDataArrayTexture||K.isCompressedArrayTexture)&&(z=!0);let St=zt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(St[D])?x=St[D][q]:x=St[D],R=!0):M.samples>0&&kt.useMultisampledRTT(M)===!1?x=zt.get(M).__webglMultisampledFramebuffer:Array.isArray(St)?x=St[q]:x=St,mt.copy(M.viewport),At.copy(M.scissor),Xt=M.scissorTest}else mt.copy(Pt).multiplyScalar(ut).round(),At.copy(Kt).multiplyScalar(ut).round(),Xt=se;if(q!==0&&(x=F),_t.bindFramebuffer(U.FRAMEBUFFER,x)&&_t.drawBuffers(M,x),_t.viewport(mt),_t.scissor(At),_t.setScissorTest(Xt),R){let k=zt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,k.__webglTexture,q)}else if(z){let k=D;for(let K=0;K<M.textures.length;K++){let St=zt.get(M.textures[K]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+K,St.__webglTexture,q,k)}}else if(M!==null&&q!==0){let k=zt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,k.__webglTexture,q)}H=-1};function Gs(M){let D=zt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=he.textureFormatReadable(M.format),D.__typeReadable=he.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,q,x,R,z,X,k=0){if(!(M&&M.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&X!==void 0&&(K=K[X]),Array.isArray(K)&&(K=K[0]),K){let St=_t.getBoundFramebuffer(U.READ_FRAMEBUFFER);_t.bindFramebuffer(U.READ_FRAMEBUFFER,K);try{let vt=M.textures[k],Ft=vt.format,It=vt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+k);let Jt=Gs(vt);if(Jt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-x&&q>=0&&q<=M.height-R&&U.readPixels(D,q,x,R,lt.convert(Ft),lt.convert(It),z)}finally{_t.bindFramebuffer(U.READ_FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(M,D,q,x,R,z,X,k=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let K=zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&X!==void 0&&(K=K[X]),Array.isArray(K)&&(K=K[0]),K)if(D>=0&&D<=M.width-x&&q>=0&&q<=M.height-R){let St=_t.getBoundFramebuffer(U.READ_FRAMEBUFFER);_t.bindFramebuffer(U.READ_FRAMEBUFFER,K);let vt=M.textures[k],Ft=vt.format,It=vt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+k);let Jt=Gs(vt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,z.byteLength,U.STREAM_READ),U.readPixels(D,q,x,R,lt.convert(Ft),lt.convert(It),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(U.READ_FRAMEBUFFER,St);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Eu(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,z),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_e),U.deleteSync(me),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,q=0){let x=Math.pow(2,-q),R=Math.floor(M.image.width*x),z=Math.floor(M.image.height*x),X=D!==null?D.x:0,k=D!==null?D.y:0;kt.setTexture2D(M,0),_t.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,X,k,R,z),_t.unbindTexture()},this.copyTextureToTexture=function(M,D,q=null,x=null,R=0,z=0){let X,k,K,St,vt,Ft,It,Jt,_e,me=M.isCompressedTexture?M.mipmaps[z]:M.image;if(q!==null)X=q.max.x-q.min.x,k=q.max.y-q.min.y,K=q.isBox3?q.max.z-q.min.z:1,St=q.min.x,vt=q.min.y,Ft=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-R);X=Math.floor(M.width*ce),k=Math.floor(M.height*ce),M.isDataArrayTexture?K=me.depth:M.isData3DTexture?K=Math.floor(me.depth*ce):K=1,St=0,vt=0,Ft=0}x!==null?(It=x.x,Jt=x.y,_e=x.z):(It=0,Jt=0,_e=0);let pe=lt.convert(D.format),Fe=lt.convert(D.type),Dt;D.isData3DTexture?(kt.setTexture3D(D,0),Dt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(kt.setTexture2DArray(D,0),Dt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(D,0),Dt=U.TEXTURE_2D),_t.activeTexture(U.TEXTURE0),_t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Oe=_t.getParameter(U.UNPACK_ROW_LENGTH),le=_t.getParameter(U.UNPACK_IMAGE_HEIGHT),Ri=_t.getParameter(U.UNPACK_SKIP_PIXELS),We=_t.getParameter(U.UNPACK_SKIP_ROWS),Zr=_t.getParameter(U.UNPACK_SKIP_IMAGES);_t.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,St),_t.pixelStorei(U.UNPACK_SKIP_ROWS,vt),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,Ft);let hi=M.isDataArrayTexture||M.isData3DTexture,Ci=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let ce=zt.get(M),Be=zt.get(D),En=zt.get(ce.__renderTarget),Se=zt.get(Be.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,En.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<K;Pe++)hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(M).__webglTexture,R,Ft+Pe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,z,_e+Pe)),U.blitFramebuffer(St,vt,St+X,vt+k,It,Jt,It+X,Jt+k,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(R!==0||M.isRenderTargetTexture||zt.has(M)){let ce=zt.get(M),Be=zt.get(D);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Q),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let En=0;En<K;En++)hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ce.__webglTexture,R,Ft+En):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,R),Ci?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,z,_e+En):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,z),R!==0?U.blitFramebuffer(St,vt,St+X,vt+k,It,Jt,It+X,Jt+k,U.COLOR_BUFFER_BIT,U.NEAREST):Ci?U.copyTexSubImage3D(Dt,z,It,Jt,_e+En,St,vt,X,k):U.copyTexSubImage2D(Dt,z,It,Jt,St,vt,X,k);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ci?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Dt,z,It,Jt,_e,X,k,K,pe,Fe,me.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,z,It,Jt,_e,me.width,me.height,K,pe,me.data):U.texSubImage3D(Dt,z,It,Jt,_e,X,k,K,pe,Fe,me):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,z,It,Jt,X,k,pe,Fe,me.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,z,It,Jt,me.width,me.height,pe,me.data):U.texSubImage2D(U.TEXTURE_2D,z,It,Jt,X,k,pe,Fe,me);_t.pixelStorei(U.UNPACK_ROW_LENGTH,Oe),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Ri),_t.pixelStorei(U.UNPACK_SKIP_ROWS,We),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,Zr),z===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Dt),_t.unbindTexture()},this.initRenderTarget=function(M){zt.get(M).__webglFramebuffer===void 0&&kt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?kt.setTextureCube(M,0):M.isData3DTexture?kt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?kt.setTexture2DArray(M,0):kt.setTexture2D(M,0),_t.unbindTexture()},this.resetState=function(){J=0,B=0,tt=null,_t.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function f0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Ve;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}o.setIndex(d)}for(let h in r){let d=d0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let S=0;S<a[h].length;++S)f.push(a[h][S][u]);let m=d0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(m)}}}return o}function d0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?on:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new ze(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=o/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let S=h.getComponent(u,m);l.setComponent(u+d,m,S)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var q_=new Float64Array(1),wy=new Int32Array(q_.buffer);var nl={"0":{w:.917,d:[["M",.459,-.01],["Q",.244,-.01,.142,.089],["Q",.04,.188,.04,.364],["L",.04,.364],["Q",.04,.539,.143,.638],["Q",.245,.736,.459,.736],["L",.459,.736],["Q",.673,.736,.775,.638],["Q",.877,.539,.877,.364],["L",.877,.364],["Q",.877,.188,.775,.089],["Q",.673,-.01,.459,-.01],["L",.459,-.01],["Z"],["M",.46,.165],["Q",.552,.165,.594,.222],["Q",.636,.278,.636,.364],["L",.636,.364],["Q",.636,.449,.594,.505],["Q",.552,.562,.46,.562],["L",.46,.562],["Q",.365,.562,.323,.505],["Q",.28,.449,.28,.364],["L",.28,.364],["Q",.28,.279,.323,.222],["Q",.365,.165,.46,.165],["L",.46,.165],["Z"]]},"1":{w:.588,d:[["M",.442,.736],["L",.442,.185],["Q",.532,.187,.575,.189],["L",.575,.189],["L",.575,0],["L",.046,0],["L",.046,.189],["Q",.154,.185,.209,.185],["L",.209,.185],["L",.209,.53],["Q",.173,.451,.062,.428],["L",.062,.428],["Q",.059,.546,.04,.643],["L",.04,.643],["Q",.12,.654,.152,.671],["Q",.183,.687,.201,.707],["Q",.218,.727,.224,.734],["L",.224,.734],["L",.224,.736],["L",.442,.736],["Z"]]},"2":{w:.835,d:[["M",.291,.175],["Q",.616,.193,.795,.215],["L",.795,.215],["Q",.778,.163,.769,.105],["Q",.76,.047,.76,0],["L",.76,0],["L",.045,0],["L",.044,.021],["Q",.044,.119,.102,.191],["Q",.159,.263,.262,.324],["L",.262,.324],["Q",.292,.342,.356,.37],["L",.356,.37],["Q",.439,.406,.484,.434],["Q",.529,.461,.529,.488],["L",.529,.488],["Q",.529,.522,.501,.542],["Q",.473,.562,.414,.562],["L",.414,.562],["Q",.349,.562,.316,.529],["Q",.282,.496,.282,.445],["L",.282,.445],["Q",.282,.429,.285,.412],["L",.285,.412],["Q",.159,.428,.04,.434],["L",.04,.434],["Q",.04,.519,.085,.588],["Q",.129,.656,.219,.696],["Q",.308,.736,.438,.736],["L",.438,.736],["Q",.557,.736,.637,.704],["Q",.716,.671,.754,.622],["Q",.791,.572,.791,.52],["L",.791,.52],["Q",.791,.46,.765,.417],["Q",.738,.374,.689,.341],["Q",.639,.307,.556,.268],["L",.556,.268],["Q",.544,.262,.517,.255],["Q",.49,.247,.483,.245],["L",.483,.245],["Q",.412,.224,.37,.21],["Q",.328,.196,.291,.175],["L",.291,.175],["Z"]]},"3":{w:.881,d:[["M",.598,.368],["Q",.634,.375,.669,.375],["L",.669,.375],["Q",.73,.375,.769,.355],["Q",.807,.334,.824,.303],["Q",.841,.271,.841,.237],["L",.841,.237],["Q",.841,.158,.789,.103],["Q",.737,.047,.648,.019],["Q",.559,-.01,.45,-.01],["L",.45,-.01],["Q",.134,-.01,.041,.21],["L",.041,.21],["L",.097,.224],["Q",.159,.239,.203,.253],["Q",.246,.266,.279,.283],["L",.279,.283],["Q",.299,.233,.337,.212],["Q",.374,.19,.44,.19],["L",.44,.19],["Q",.51,.19,.554,.206],["Q",.598,.222,.598,.254],["L",.598,.254],["Q",.598,.271,.581,.28],["Q",.564,.289,.527,.293],["Q",.49,.296,.423,.296],["L",.423,.296],["L",.347,.296],["L",.347,.471],["L",.393,.471],["Q",.469,.471,.517,.478],["Q",.565,.484,.565,.506],["L",.565,.506],["Q",.565,.531,.54,.547],["Q",.514,.562,.46,.562],["L",.46,.562],["Q",.39,.562,.347,.533],["Q",.303,.504,.279,.449],["L",.279,.449],["Q",.172,.492,.051,.51],["L",.051,.51],["Q",.099,.618,.199,.677],["Q",.298,.736,.455,.736],["L",.455,.736],["Q",.557,.736,.639,.71],["Q",.72,.683,.767,.636],["Q",.813,.589,.813,.531],["L",.813,.531],["Q",.813,.497,.797,.471],["Q",.781,.444,.734,.419],["Q",.687,.393,.598,.368],["L",.598,.368],["Z"]]},"4":{w:.924,d:[["M",.748,.315],["L",.884,.315],["L",.884,.127],["L",.748,.127],["L",.748,0],["L",.509,0],["Q",.513,.042,.515,.127],["L",.515,.127],["L",.04,.127],["L",.04,.329],["Q",.273,.508,.456,.726],["L",.456,.726],["L",.748,.726],["L",.748,.315],["Z"],["M",.517,.315],["L",.52,.528],["Q",.451,.457,.401,.41],["Q",.351,.362,.288,.315],["L",.288,.315],["L",.517,.315],["Z"]]},"5":{w:.884,d:[["M",.498,.511],["Q",.612,.511,.69,.48],["Q",.767,.448,.806,.395],["Q",.844,.341,.844,.275],["L",.844,.275],["Q",.844,.125,.74,.058],["Q",.635,-.01,.46,-.01],["L",.46,-.01],["Q",.313,-.01,.202,.04],["Q",.09,.089,.04,.206],["L",.04,.206],["Q",.095,.214,.161,.232],["Q",.226,.25,.279,.269],["L",.279,.269],["Q",.3,.226,.338,.207],["Q",.376,.187,.44,.187],["L",.44,.187],["Q",.508,.187,.553,.209],["Q",.597,.231,.597,.27],["L",.597,.27],["Q",.597,.31,.558,.337],["Q",.519,.364,.439,.364],["L",.439,.364],["Q",.387,.364,.344,.346],["Q",.301,.327,.282,.293],["L",.282,.293],["L",.051,.293],["Q",.075,.396,.094,.515],["Q",.112,.634,.116,.726],["L",.116,.726],["L",.818,.726],["L",.818,.532],["Q",.707,.539,.609,.541],["Q",.51,.542,.333,.542],["L",.333,.542],["L",.323,.486],["Q",.399,.511,.498,.511],["L",.498,.511],["Z"]]},"6":{w:.856,d:[["M",.532,.496],["Q",.611,.496,.676,.464],["Q",.741,.431,.779,.376],["Q",.816,.321,.816,.258],["L",.816,.258],["Q",.816,.176,.764,.115],["Q",.712,.054,.623,.022],["Q",.534,-.01,.424,-.01],["L",.424,-.01],["Q",.312,-.01,.225,.035],["Q",.137,.079,.089,.158],["Q",.04,.237,.04,.338],["L",.04,.338],["Q",.04,.539,.152,.638],["Q",.263,.736,.452,.736],["L",.452,.736],["Q",.682,.736,.815,.62],["L",.815,.62],["Q",.755,.556,.705,.479],["L",.705,.479],["Q",.665,.509,.593,.528],["Q",.52,.546,.463,.546],["L",.463,.546],["Q",.376,.546,.317,.502],["Q",.258,.459,.245,.378],["L",.245,.378],["Q",.244,.373,.244,.364],["L",.244,.364],["Q",.292,.434,.371,.465],["Q",.449,.496,.532,.496],["L",.532,.496],["Z"],["M",.434,.18],["Q",.472,.18,.505,.191],["Q",.538,.201,.557,.22],["Q",.576,.238,.576,.259],["L",.576,.259],["Q",.576,.292,.535,.316],["Q",.493,.339,.434,.339],["L",.434,.339],["Q",.375,.339,.334,.316],["Q",.292,.292,.292,.259],["L",.292,.259],["Q",.292,.238,.311,.22],["Q",.33,.201,.363,.191],["Q",.396,.18,.434,.18],["L",.434,.18],["Z"]]},"7":{w:.777,d:[["M",.04,.529],["L",.04,.727],["L",.764,.727],["L",.764,.598],["Q",.568,.301,.461,0],["L",.461,0],["L",.191,0],["Q",.3,.271,.478,.539],["L",.478,.539],["Q",.201,.539,.04,.529],["L",.04,.529],["Z"]]},"8":{w:.876,d:[["M",.7,.392],["Q",.744,.376,.775,.347],["Q",.806,.318,.821,.284],["Q",.836,.249,.836,.219],["L",.836,.219],["Q",.836,.101,.732,.046],["Q",.627,-.01,.439,-.01],["L",.439,-.01],["Q",.25,-.01,.145,.046],["Q",.04,.101,.04,.219],["L",.04,.219],["Q",.04,.267,.075,.318],["Q",.109,.368,.171,.392],["L",.171,.392],["Q",.116,.418,.089,.45],["Q",.061,.481,.061,.534],["L",.061,.534],["Q",.061,.596,.104,.645],["Q",.147,.693,.233,.72],["Q",.318,.747,.439,.747],["L",.439,.747],["Q",.559,.747,.644,.72],["Q",.729,.693,.772,.645],["Q",.815,.596,.815,.534],["L",.815,.534],["Q",.815,.48,.787,.449],["Q",.758,.418,.7,.392],["L",.7,.392],["Z"],["M",.441,.451],["Q",.499,.451,.538,.471],["Q",.576,.491,.576,.524],["L",.576,.524],["Q",.576,.557,.537,.577],["Q",.498,.596,.441,.596],["L",.441,.596],["Q",.383,.596,.344,.577],["Q",.305,.557,.305,.524],["L",.305,.524],["Q",.305,.49,.344,.471],["Q",.383,.451,.441,.451],["L",.441,.451],["Z"],["M",.441,.171],["Q",.499,.171,.538,.191],["Q",.576,.211,.576,.244],["L",.576,.244],["Q",.576,.277,.537,.297],["Q",.498,.316,.441,.316],["L",.441,.316],["Q",.383,.316,.344,.297],["Q",.305,.277,.305,.244],["L",.305,.244],["Q",.305,.21,.344,.191],["Q",.383,.171,.441,.171],["L",.441,.171],["Z"]]},"9":{w:.856,d:[["M",.432,.736],["Q",.544,.736,.632,.692],["Q",.719,.647,.768,.568],["Q",.816,.489,.816,.388],["L",.816,.388],["Q",.816,.187,.705,.089],["Q",.593,-.01,.404,-.01],["L",.404,-.01],["Q",.174,-.01,.041,.106],["L",.041,.106],["Q",.101,.17,.151,.247],["L",.151,.247],["Q",.19,.215,.262,.198],["Q",.334,.18,.393,.18],["L",.393,.18],["Q",.48,.18,.539,.224],["Q",.598,.267,.611,.348],["L",.611,.348],["Q",.612,.353,.612,.362],["L",.612,.362],["Q",.564,.292,.485,.26],["Q",.406,.227,.324,.227],["L",.324,.227],["Q",.244,.227,.179,.256],["Q",.114,.285,.077,.336],["Q",.04,.386,.04,.449],["L",.04,.449],["Q",.04,.54,.092,.605],["Q",.143,.67,.232,.703],["Q",.321,.736,.432,.736],["L",.432,.736],["Z"],["M",.422,.384],["Q",.46,.384,.493,.396],["Q",.525,.407,.545,.426],["Q",.564,.445,.564,.467],["L",.564,.467],["Q",.564,.501,.523,.525],["Q",.481,.549,.422,.549],["L",.422,.549],["Q",.363,.549,.322,.525],["Q",.28,.501,.28,.467],["L",.28,.467],["Q",.28,.432,.322,.408],["Q",.363,.384,.422,.384],["L",.422,.384],["Z"]]},A:{w:.943,d:[["M",.93,0],["L",.671,0],["Q",.652,.057,.62,.143],["L",.62,.143],["L",.301,.143],["L",.251,0],["L",0,0],["L",.28,.726],["L",.648,.726],["L",.93,0],["Z"],["M",.358,.299],["L",.563,.299],["Q",.525,.404,.485,.509],["L",.485,.509],["L",.461,.574],["Q",.426,.483,.358,.299],["L",.358,.299],["Z"]]},B:{w:.894,d:[["M",.626,.361],["Q",.854,.361,.854,.216],["L",.854,.216],["Q",.854,.148,.823,.101],["Q",.792,.053,.712,.027],["Q",.632,0,.49,0],["L",.49,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.275,.726],["L",.275,.725],["L",.488,.725],["Q",.612,.725,.684,.705],["Q",.755,.684,.785,.645],["Q",.814,.606,.814,.546],["L",.814,.546],["Q",.814,.485,.772,.438],["Q",.729,.39,.626,.361],["L",.626,.361],["Z"],["M",.467,.543],["L",.275,.543],["L",.275,.45],["L",.467,.45],["Q",.529,.45,.554,.461],["Q",.578,.472,.578,.501],["L",.578,.501],["Q",.578,.524,.553,.534],["Q",.527,.543,.467,.543],["L",.467,.543],["Z"],["M",.275,.183],["L",.467,.183],["Q",.519,.183,.547,.188],["Q",.574,.192,.586,.204],["Q",.598,.215,.598,.235],["L",.598,.235],["Q",.598,.261,.57,.273],["Q",.541,.284,.467,.284],["L",.467,.284],["L",.275,.284],["L",.275,.183],["Z"]]},C:{w:.943,d:[["M",.48,-.01],["Q",.254,-.01,.147,.086],["Q",.04,.182,.04,.36],["L",.04,.36],["Q",.04,.539,.147,.643],["Q",.254,.747,.48,.747],["L",.48,.747],["Q",.796,.747,.903,.53],["L",.903,.53],["Q",.813,.499,.692,.437],["L",.692,.437],["Q",.663,.493,.601,.52],["Q",.538,.547,.473,.547],["L",.473,.547],["Q",.377,.547,.33,.497],["Q",.283,.446,.283,.372],["L",.283,.372],["Q",.283,.292,.334,.242],["Q",.384,.191,.488,.191],["L",.488,.191],["Q",.571,.191,.62,.219],["Q",.669,.246,.692,.306],["L",.692,.306],["Q",.774,.262,.902,.207],["L",.902,.207],["Q",.852,.086,.735,.038],["Q",.618,-.01,.48,-.01],["L",.48,-.01],["Z"]]},D:{w:.893,d:[["M",.36,.737],["Q",.548,.737,.657,.692],["Q",.766,.646,.81,.566],["Q",.853,.485,.853,.368],["L",.853,.368],["Q",.853,.257,.803,.174],["Q",.753,.091,.653,.046],["Q",.553,0,.407,0],["L",.407,0],["Q",.318,0,.226,0],["Q",.134,0,.04,.001],["L",.04,.001],["Q",.048,.198,.048,.368],["L",.048,.368],["Q",.048,.54,.04,.727],["L",.04,.727],["Q",.159,.737,.36,.737],["L",.36,.737],["Z"],["M",.29,.199],["L",.435,.199],["Q",.528,.199,.559,.244],["Q",.59,.289,.59,.368],["L",.59,.368],["Q",.59,.444,.558,.491],["Q",.525,.538,.435,.538],["L",.435,.538],["Q",.338,.538,.29,.532],["L",.29,.532],["L",.29,.199],["Z"]]},E:{w:.867,d:[["M",.276,.287],["L",.276,.183],["Q",.656,.185,.827,.194],["L",.827,.194],["Q",.82,.153,.819,.11],["Q",.817,.066,.817,0],["L",.817,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.817,.726],["L",.817,.545],["L",.276,.545],["L",.276,.449],["Q",.324,.448,.418,.448],["L",.418,.448],["Q",.577,.448,.747,.454],["L",.747,.454],["L",.747,.282],["Q",.577,.288,.418,.288],["L",.418,.288],["Q",.324,.288,.276,.287],["L",.276,.287],["Z"]]},F:{w:.86,d:[["M",.82,.726],["L",.82,.539],["L",.276,.539],["L",.276,.434],["Q",.327,.433,.429,.433],["L",.429,.433],["Q",.605,.433,.787,.439],["L",.787,.439],["L",.787,.243],["Q",.605,.25,.403,.25],["L",.403,.25],["Q",.319,.25,.276,.249],["L",.276,.249],["L",.276,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.82,.726],["Z"]]},G:{w:.919,d:[["M",.452,.252],["L",.452,.414],["L",.879,.414],["L",.879,0],["L",.703,0],["L",.682,.177],["Q",.652,.082,.575,.036],["Q",.498,-.01,.387,-.01],["L",.387,-.01],["Q",.286,-.01,.208,.035],["Q",.129,.08,.085,.164],["Q",.04,.248,.04,.36],["L",.04,.36],["Q",.04,.539,.147,.643],["Q",.254,.747,.48,.747],["L",.48,.747],["Q",.609,.747,.708,.705],["Q",.806,.663,.875,.575],["L",.875,.575],["Q",.83,.552,.699,.483],["L",.699,.483],["L",.674,.469],["Q",.635,.508,.583,.528],["Q",.531,.547,.473,.547],["L",.473,.547],["Q",.377,.547,.33,.497],["Q",.283,.446,.283,.372],["L",.283,.372],["Q",.283,.292,.334,.243],["Q",.384,.194,.488,.194],["L",.488,.194],["Q",.533,.194,.576,.207],["Q",.618,.22,.647,.252],["L",.647,.252],["L",.452,.252],["Z"]]},H:{w:.918,d:[["M",.643,.726],["L",.878,.726],["Q",.871,.557,.871,.363],["L",.871,.363],["Q",.871,.169,.878,0],["L",.878,0],["L",.643,0],["L",.643,.272],["L",.275,.272],["L",.275,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.275,.726],["L",.275,.454],["L",.643,.454],["L",.643,.726],["Z"]]},I:{w:.661,d:[["M",.621,.726],["L",.621,.527],["Q",.502,.533,.445,.534],["L",.445,.534],["L",.445,.192],["Q",.503,.193,.621,.199],["L",.621,.199],["L",.621,0],["L",.04,0],["L",.04,.199],["Q",.155,.193,.215,.192],["L",.215,.192],["L",.215,.534],["Q",.155,.533,.04,.527],["L",.04,.527],["L",.04,.726],["L",.621,.726],["Z"]]},J:{w:.884,d:[["M",.589,.727],["L",.844,.727],["L",.844,.374],["Q",.844,.187,.748,.089],["Q",.651,-.01,.442,-.01],["L",.442,-.01],["Q",.322,-.01,.221,.025],["Q",.119,.06,.04,.116],["L",.04,.116],["Q",.059,.178,.071,.235],["Q",.083,.292,.089,.36],["L",.089,.36],["Q",.192,.277,.279,.245],["Q",.366,.213,.445,.213],["L",.445,.213],["Q",.527,.213,.562,.25],["Q",.597,.287,.598,.377],["L",.598,.377],["L",.598,.453],["Q",.598,.615,.589,.727],["L",.589,.727],["Z"]]},K:{w:.916,d:[["M",.876,0],["L",.562,0],["Q",.515,.085,.406,.26],["L",.406,.26],["L",.289,.144],["L",.289,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.289,.726],["L",.289,.433],["Q",.473,.615,.551,.726],["L",.551,.726],["L",.875,.726],["L",.56,.414],["Q",.63,.316,.718,.201],["Q",.805,.086,.876,0],["L",.876,0],["Z"]]},L:{w:.804,d:[["M",.284,.726],["L",.284,.202],["Q",.574,.204,.764,.212],["L",.764,.212],["Q",.751,.161,.748,.114],["Q",.745,.067,.745,0],["L",.745,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.284,.726],["Z"]]},M:{w:1.093,d:[["M",.621,.726],["L",.975,.726],["L",1.053,0],["L",.794,0],["L",.778,.518],["L",.678,0],["L",.416,0],["L",.314,.514],["L",.299,0],["L",.04,0],["L",.118,.726],["L",.458,.726],["L",.545,.253],["L",.621,.726],["Z"]]},N:{w:.919,d:[["M",.634,.725],["L",.879,.725],["Q",.872,.556,.872,.363],["L",.872,.363],["Q",.872,.169,.879,0],["L",.879,0],["L",.521,0],["L",.279,.546],["L",.297,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.531,.04,.725],["L",.04,.725],["L",.408,.725],["L",.651,.164],["L",.634,.725],["Z"]]},O:{w:.971,d:[["M",.485,-.01],["Q",.256,-.01,.148,.09],["Q",.04,.189,.04,.369],["L",.04,.369],["Q",.04,.547,.148,.647],["Q",.255,.747,.485,.747],["L",.485,.747],["Q",.716,.747,.824,.647],["Q",.931,.547,.931,.369],["L",.931,.369],["Q",.931,.188,.824,.089],["Q",.717,-.01,.485,-.01],["L",.485,-.01],["Z"],["M",.485,.194],["Q",.596,.194,.645,.237],["Q",.694,.279,.694,.369],["L",.694,.369],["Q",.694,.457,.645,.5],["Q",.596,.543,.485,.543],["L",.485,.543],["Q",.375,.543,.326,.5],["Q",.277,.457,.277,.369],["L",.277,.369],["Q",.277,.28,.326,.237],["Q",.375,.194,.485,.194],["L",.485,.194],["Z"]]},P:{w:.889,d:[["M",.286,.725],["L",.494,.725],["Q",.693,.725,.771,.655],["Q",.849,.584,.849,.456],["L",.849,.456],["Q",.849,.368,.818,.307],["Q",.787,.245,.709,.211],["Q",.631,.176,.494,.176],["L",.494,.176],["L",.286,.176],["L",.286,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.286,.726],["L",.286,.725],["Z"],["M",.286,.369],["L",.424,.369],["Q",.507,.369,.549,.376],["Q",.59,.382,.607,.399],["Q",.623,.416,.623,.449],["L",.623,.449],["Q",.623,.482,.608,.499],["Q",.592,.515,.551,.521],["Q",.509,.527,.424,.527],["L",.424,.527],["L",.286,.527],["L",.286,.369],["Z"]]},Q:{w:.971,d:[["M",.931,.369],["Q",.931,.057,.628,.002],["L",.628,.002],["Q",.683,-.024,.755,-.048],["L",.755,-.048],["Q",.688,-.105,.579,-.2],["L",.579,-.2],["Q",.467,-.114,.388,-.005],["L",.388,-.005],["Q",.209,.016,.125,.113],["Q",.04,.21,.04,.369],["L",.04,.369],["Q",.04,.547,.148,.647],["Q",.255,.747,.485,.747],["L",.485,.747],["Q",.716,.747,.824,.647],["Q",.931,.547,.931,.369],["L",.931,.369],["Z"],["M",.485,.194],["Q",.596,.194,.645,.237],["Q",.694,.279,.694,.369],["L",.694,.369],["Q",.694,.457,.645,.5],["Q",.596,.543,.485,.543],["L",.485,.543],["Q",.375,.543,.326,.5],["Q",.277,.457,.277,.369],["L",.277,.369],["Q",.277,.28,.326,.237],["Q",.375,.194,.485,.194],["L",.485,.194],["Z"]]},R:{w:.883,d:[["M",.843,.484],["Q",.843,.397,.801,.337],["Q",.758,.277,.655,.25],["L",.655,.25],["Q",.667,.234,.672,.225],["L",.672,.225],["L",.834,0],["L",.562,0],["Q",.518,.082,.423,.232],["L",.423,.232],["L",.276,.232],["L",.276,0],["L",.04,0],["Q",.048,.194,.048,.363],["L",.048,.363],["Q",.048,.532,.04,.726],["L",.04,.726],["L",.276,.726],["L",.276,.725],["L",.481,.725],["Q",.683,.725,.763,.66],["Q",.843,.595,.843,.484],["L",.843,.484],["Z"],["M",.411,.533],["L",.276,.533],["L",.276,.419],["L",.411,.419],["Q",.496,.419,.54,.425],["Q",.583,.43,.6,.442],["Q",.617,.454,.617,.477],["L",.617,.477],["Q",.617,.499,.601,.511],["Q",.585,.523,.541,.528],["Q",.497,.533,.411,.533],["L",.411,.533],["Z"]]},S:{w:.924,d:[["M",.04,.086],["Q",.074,.137,.097,.181],["Q",.119,.225,.14,.283],["L",.14,.283],["Q",.211,.242,.305,.219],["Q",.399,.196,.48,.196],["L",.48,.196],["Q",.563,.196,.597,.211],["Q",.631,.225,.631,.242],["L",.631,.242],["Q",.631,.303,.445,.303],["L",.445,.303],["Q",.241,.303,.149,.346],["Q",.057,.388,.057,.483],["L",.057,.483],["Q",.057,.618,.169,.682],["Q",.281,.746,.46,.746],["L",.46,.746],["Q",.564,.746,.674,.72],["Q",.783,.693,.871,.647],["L",.871,.647],["Q",.842,.581,.81,.486],["L",.81,.486],["Q",.804,.466,.8,.456],["L",.8,.456],["Q",.749,.497,.646,.525],["Q",.543,.552,.464,.552],["L",.464,.552],["Q",.369,.552,.336,.54],["Q",.303,.527,.303,.503],["L",.303,.503],["Q",.303,.479,.349,.465],["Q",.394,.45,.48,.45],["L",.48,.45],["Q",.692,.45,.788,.402],["Q",.884,.353,.884,.253],["L",.884,.253],["Q",.884,.113,.782,.052],["Q",.68,-.01,.473,-.01],["L",.473,-.01],["Q",.362,-.01,.247,.015],["Q",.132,.039,.04,.086],["L",.04,.086],["Z"]]},T:{w:.939,d:[["M",.899,.726],["L",.899,.516],["Q",.742,.521,.594,.522],["L",.594,.522],["L",.594,0],["L",.344,0],["L",.344,.522],["Q",.195,.521,.04,.516],["L",.04,.516],["L",.04,.726],["L",.899,.726],["Z"]]},U:{w:.92,d:[["M",.632,.347],["L",.632,.727],["L",.88,.727],["L",.88,.329],["Q",.878,.182,.78,.086],["Q",.681,-.01,.448,-.01],["L",.448,-.01],["Q",.212,-.01,.125,.082],["Q",.038,.173,.04,.322],["L",.04,.322],["L",.04,.727],["L",.288,.727],["L",.288,.338],["Q",.288,.294,.295,.267],["Q",.301,.239,.337,.215],["Q",.372,.191,.451,.191],["L",.451,.191],["Q",.537,.191,.577,.216],["Q",.617,.24,.625,.27],["Q",.632,.3,.632,.347],["L",.632,.347],["Z"]]},V:{w:.903,d:[["M",.622,.726],["L",.89,.726],["L",.824,.573],["Q",.737,.37,.687,.248],["Q",.637,.126,.595,0],["L",.595,0],["L",.296,0],["Q",.255,.124,.206,.246],["Q",.156,.367,.073,.557],["L",.073,.557],["Q",.059,.589,0,.726],["L",0,.726],["L",.278,.726],["Q",.308,.629,.367,.477],["L",.367,.477],["Q",.419,.343,.451,.245],["L",.451,.245],["Q",.472,.314,.501,.393],["Q",.531,.471,.537,.488],["L",.537,.488],["Q",.595,.641,.622,.726],["L",.622,.726],["Z"]]},W:{w:1.096,d:[["M",.682,.726],["L",.76,.273],["L",.812,.726],["L",1.056,.726],["L",.922,0],["L",.615,0],["L",.547,.405],["L",.468,0],["L",.174,0],["L",.04,.726],["L",.284,.726],["L",.335,.279],["L",.415,.726],["L",.682,.726],["Z"]]},X:{w:.88,d:[["M",.857,.726],["L",.575,.372],["L",.867,0],["L",.578,0],["L",.434,.196],["L",.289,0],["L",0,0],["L",.292,.372],["L",.01,.726],["L",.299,.726],["L",.434,.546],["L",.568,.726],["L",.857,.726],["Z"]]},Y:{w:.943,d:[["M",.658,.726],["L",.93,.726],["L",.911,.697],["Q",.804,.531,.728,.404],["Q",.651,.276,.6,.169],["L",.6,.169],["L",.6,0],["L",.339,0],["L",.339,.186],["Q",.302,.261,.252,.341],["Q",.202,.42,.11,.559],["L",.11,.559],["Q",.038,.665,0,.726],["L",0,.726],["L",.28,.726],["Q",.31,.665,.378,.545],["L",.378,.545],["Q",.446,.423,.471,.373],["L",.471,.373],["Q",.506,.446,.565,.552],["L",.565,.552],["Q",.634,.676,.658,.726],["L",.658,.726],["Z"]]},Z:{w:.865,d:[["M",.372,.197],["Q",.429,.198,.666,.205],["L",.666,.205],["Q",.696,.206,.736,.208],["Q",.776,.21,.825,.211],["L",.825,.211],["Q",.818,.164,.817,.117],["Q",.815,.07,.815,0],["L",.815,0],["L",.048,0],["L",.048,.223],["Q",.103,.254,.168,.3],["Q",.233,.345,.336,.419],["L",.336,.419],["Q",.432,.489,.475,.519],["L",.475,.519],["Q",.396,.518,.158,.508],["L",.158,.508],["Q",.076,.504,.048,.503],["L",.048,.503],["Q",.048,.577,.047,.627],["Q",.045,.677,.04,.726],["L",.04,.726],["L",.815,.726],["L",.815,.502],["Q",.762,.467,.619,.366],["L",.619,.366],["Q",.459,.252,.372,.197],["L",.372,.197],["Z"]]},a:{w:.741,d:[["M",.681,.285],["L",.681,.166],["Q",.681,.132,.689,.118],["Q",.697,.104,.721,.098],["L",.721,.098],["L",.717,.004],["Q",.685,-.001,.662,-.003],["Q",.638,-.005,.599,-.005],["L",.599,-.005],["Q",.513,-.005,.485,.034],["Q",.457,.072,.457,.132],["L",.457,.132],["L",.457,.157],["Q",.428,.075,.373,.035],["Q",.317,-.005,.231,-.005],["L",.231,-.005],["Q",.131,-.005,.081,.035],["Q",.03,.075,.03,.154],["L",.03,.154],["Q",.03,.219,.073,.256],["Q",.116,.293,.206,.307],["L",.206,.307],["Q",.13,.361,.054,.401],["L",.054,.401],["Q",.114,.477,.191,.517],["Q",.268,.556,.378,.556],["L",.378,.556],["Q",.532,.556,.607,.49],["Q",.681,.423,.681,.285],["L",.681,.285],["Z"],["M",.399,.38],["Q",.348,.38,.309,.363],["Q",.27,.346,.239,.312],["L",.239,.312],["Q",.299,.319,.389,.319],["L",.389,.319],["Q",.426,.319,.441,.328],["Q",.456,.337,.456,.351],["L",.456,.351],["Q",.456,.363,.441,.372],["Q",.426,.38,.399,.38],["L",.399,.38],["Z"],["M",.294,.158],["Q",.35,.158,.395,.18],["Q",.44,.201,.457,.236],["L",.457,.236],["L",.457,.262],["Q",.433,.25,.404,.244],["Q",.375,.237,.334,.231],["L",.334,.231],["L",.298,.225],["Q",.242,.214,.242,.187],["L",.242,.187],["Q",.242,.158,.294,.158],["L",.294,.158],["Z"]]},b:{w:.744,d:[["M",.474,.556],["Q",.541,.556,.594,.516],["Q",.646,.475,.675,.409],["Q",.704,.342,.704,.267],["L",.704,.267],["Q",.704,.191,.675,.128],["Q",.646,.064,.594,.027],["Q",.542,-.01,.477,-.01],["L",.477,-.01],["Q",.401,-.01,.345,.023],["Q",.289,.055,.261,.125],["L",.261,.125],["L",.232,0],["L",.04,0],["Q",.046,.188,.046,.389],["L",.046,.389],["Q",.046,.592,.04,.778],["L",.04,.778],["L",.266,.778],["L",.263,.655],["Q",.258,.525,.258,.423],["L",.258,.423],["Q",.285,.491,.341,.524],["Q",.396,.556,.474,.556],["L",.474,.556],["Z"],["M",.372,.158],["Q",.42,.158,.448,.19],["Q",.476,.222,.476,.273],["L",.476,.273],["Q",.476,.319,.446,.348],["Q",.415,.376,.37,.376],["L",.37,.376],["Q",.347,.376,.322,.366],["Q",.297,.355,.279,.332],["Q",.261,.308,.261,.273],["L",.261,.273],["Q",.261,.211,.289,.185],["Q",.317,.158,.372,.158],["L",.372,.158],["Z"]]},c:{w:.707,d:[["M",.243,.273],["Q",.245,.222,.276,.191],["Q",.306,.16,.366,.16],["L",.366,.16],["Q",.399,.16,.425,.173],["Q",.451,.185,.473,.21],["L",.473,.21],["Q",.558,.177,.672,.153],["L",.672,.153],["Q",.639,.076,.561,.033],["Q",.482,-.01,.357,-.01],["L",.357,-.01],["Q",.19,-.01,.11,.068],["Q",.03,.146,.03,.273],["L",.03,.273],["Q",.03,.4,.11,.478],["Q",.19,.556,.357,.556],["L",.357,.556],["Q",.482,.556,.561,.513],["Q",.639,.47,.672,.393],["L",.672,.393],["Q",.583,.374,.473,.336],["L",.473,.336],["Q",.451,.361,.425,.374],["Q",.399,.386,.366,.386],["L",.366,.386],["Q",.306,.386,.276,.355],["Q",.245,.324,.243,.273],["L",.243,.273],["Z"]]},d:{w:.734,d:[["M",.694,.778],["Q",.688,.592,.688,.389],["L",.688,.389],["Q",.688,.188,.694,0],["L",.694,0],["L",.468,0],["L",.471,.12],["Q",.442,.053,.387,.022],["Q",.332,-.01,.257,-.01],["L",.257,-.01],["Q",.192,-.01,.14,.027],["Q",.088,.064,.059,.128],["Q",.03,.191,.03,.267],["L",.03,.267],["Q",.03,.342,.059,.409],["Q",.088,.475,.141,.516],["Q",.193,.556,.26,.556],["L",.26,.556],["Q",.338,.556,.394,.524],["Q",.449,.491,.476,.423],["L",.476,.423],["Q",.476,.48,.472,.606],["L",.472,.606],["Q",.468,.728,.468,.778],["L",.468,.778],["L",.694,.778],["Z"],["M",.362,.158],["Q",.411,.158,.442,.186],["Q",.473,.213,.473,.273],["L",.473,.273],["Q",.473,.326,.442,.351],["Q",.411,.376,.364,.376],["L",.364,.376],["Q",.319,.376,.289,.348],["Q",.258,.319,.258,.273],["L",.258,.273],["Q",.258,.222,.286,.19],["Q",.314,.158,.362,.158],["L",.362,.158],["Z"]]},e:{w:.725,d:[["M",.693,.25],["L",.569,.25],["L",.243,.25],["Q",.251,.206,.283,.179],["Q",.314,.151,.372,.151],["L",.372,.151],["Q",.414,.151,.451,.168],["Q",.488,.184,.51,.214],["L",.51,.214],["Q",.577,.181,.688,.143],["L",.688,.143],["Q",.657,.073,.576,.032],["Q",.494,-.01,.363,-.01],["L",.363,-.01],["Q",.193,-.01,.112,.069],["Q",.03,.147,.03,.275],["L",.03,.275],["Q",.03,.4,.111,.478],["Q",.192,.556,.363,.556],["L",.363,.556],["Q",.465,.556,.54,.522],["Q",.615,.488,.655,.428],["Q",.695,.367,.695,.289],["L",.695,.289],["Q",.695,.263,.693,.25],["L",.693,.25],["Z"],["M",.377,.405],["Q",.327,.405,.295,.386],["Q",.263,.367,.25,.334],["L",.25,.334],["L",.486,.334],["Q",.474,.366,.447,.386],["Q",.42,.405,.377,.405],["L",.377,.405],["Z"]]},f:{w:.47,d:[["M",.261,.592],["Q",.259,.587,.259,.579],["L",.259,.579],["Q",.259,.563,.273,.554],["Q",.286,.544,.31,.544],["L",.31,.544],["L",.442,.544],["L",.442,.367],["Q",.359,.374,.31,.375],["L",.31,.375],["Q",.311,.189,.318,0],["L",.318,0],["L",.081,0],["Q",.082,.118,.082,.372],["L",.082,.372],["Q",.061,.371,.01,.367],["L",.01,.367],["L",.01,.544],["L",.081,.544],["L",.081,.563],["Q",.081,.641,.113,.696],["Q",.145,.751,.202,.779],["Q",.258,.807,.331,.807],["L",.331,.807],["Q",.39,.807,.45,.79],["L",.45,.79],["Q",.43,.717,.41,.607],["L",.41,.607],["L",.404,.577],["Q",.382,.596,.356,.606],["Q",.329,.615,.307,.615],["L",.307,.615],["Q",.289,.615,.277,.609],["Q",.265,.603,.261,.592],["L",.261,.592],["Z"]]},g:{w:.744,d:[["M",.487,.437],["L",.512,.546],["L",.704,.546],["Q",.699,.382,.699,.08],["L",.699,.08],["Q",.699,-.039,.652,-.115],["Q",.604,-.191,.526,-.225],["Q",.448,-.26,.352,-.26],["L",.352,-.26],["Q",.257,-.26,.182,-.232],["Q",.107,-.205,.068,-.159],["L",.068,-.159],["L",.113,-.006],["Q",.167,-.037,.215,-.05],["Q",.263,-.064,.315,-.064],["L",.315,-.064],["Q",.485,-.064,.485,.08],["L",.485,.08],["Q",.485,.101,.486,.11],["L",.486,.11],["Q",.486,.116,.487,.126],["Q",.487,.136,.486,.152],["L",.486,.152],["Q",.435,.01,.27,.01],["L",.27,.01],["Q",.203,.01,.151,.046],["Q",.098,.082,.069,.144],["Q",.04,.205,.04,.279],["L",.04,.279],["Q",.04,.355,.069,.419],["Q",.098,.482,.15,.519],["Q",.202,.556,.267,.556],["L",.267,.556],["Q",.436,.556,.487,.437],["L",.487,.437],["Z"],["M",.374,.17],["Q",.397,.17,.422,.181],["Q",.447,.191,.465,.215],["Q",.483,.238,.483,.273],["L",.483,.273],["Q",.483,.335,.455,.362],["Q",.427,.388,.372,.388],["L",.372,.388],["Q",.324,.388,.296,.356],["Q",.268,.324,.268,.273],["L",.268,.273],["Q",.268,.227,.299,.199],["Q",.329,.17,.374,.17],["L",.374,.17],["Z"]]},h:{w:.695,d:[["M",.655,0],["L",.43,0],["Q",.436,.147,.436,.271],["L",.436,.271],["Q",.436,.315,.415,.341],["Q",.393,.367,.36,.367],["L",.36,.367],["Q",.325,.367,.301,.333],["Q",.276,.299,.276,.24],["L",.276,.24],["L",.275,.242],["Q",.275,.079,.279,0],["L",.279,0],["L",.04,0],["Q",.048,.144,.048,.39],["L",.048,.39],["Q",.048,.636,.04,.78],["L",.04,.78],["L",.278,.78],["L",.279,.472],["L",.278,.419],["Q",.302,.489,.35,.523],["Q",.397,.556,.457,.556],["L",.457,.556],["Q",.517,.556,.561,.53],["Q",.605,.503,.628,.458],["Q",.65,.413,.65,.357],["L",.65,.357],["L",.65,.213],["Q",.65,.08,.655,0],["L",.655,0],["Z"]]},i:{w:.348,d:[["M",.174,.605],["Q",.111,.605,.081,.636],["Q",.05,.667,.05,.717],["L",.05,.717],["Q",.05,.766,.081,.798],["Q",.111,.83,.174,.83],["L",.174,.83],["Q",.234,.83,.266,.798],["Q",.298,.765,.298,.717],["L",.298,.717],["Q",.298,.667,.267,.636],["Q",.236,.605,.174,.605],["L",.174,.605],["Z"],["M",.296,0],["L",.058,0],["Q",.065,.161,.065,.266],["L",.065,.266],["Q",.065,.391,.057,.546],["L",.057,.546],["L",.297,.546],["Q",.289,.397,.289,.266],["L",.289,.266],["Q",.289,.156,.296,0],["L",.296,0],["Z"]]},j:{w:.323,d:[["M",.159,.605],["Q",.096,.605,.066,.636],["Q",.035,.667,.035,.717],["L",.035,.717],["Q",.035,.766,.066,.798],["Q",.096,.83,.159,.83],["L",.159,.83],["Q",.219,.83,.251,.798],["Q",.283,.765,.283,.717],["L",.283,.717],["Q",.283,.667,.252,.636],["Q",.221,.605,.159,.605],["L",.159,.605],["Z"],["M",.042,.546],["L",.282,.546],["Q",.276,.446,.276,.314],["L",.276,.314],["L",.277,.184],["Q",.278,.144,.278,.065],["L",.278,.065],["Q",.278,-.09,.209,-.156],["Q",.14,-.222,.007,-.222],["L",.007,-.222],["Q",-.024,-.222,-.057,-.219],["L",-.057,-.219],["L",-.057,-.188],["Q",-.057,-.128,-.07,-.071],["L",-.07,-.071],["L",-.051,-.072],["Q",-.001,-.072,.024,-.048],["Q",.048,-.025,.049,.03],["L",.049,.03],["Q",.051,.12,.051,.173],["L",.051,.173],["Q",.051,.366,.042,.546],["L",.042,.546],["Z"]]},k:{w:.746,d:[["M",.453,.547],["L",.746,.547],["L",.498,.321],["Q",.625,.141,.735,0],["L",.735,0],["L",.47,0],["L",.419,.082],["Q",.369,.165,.353,.19],["L",.353,.19],["L",.27,.114],["L",.27,0],["L",.04,0],["Q",.048,.19,.048,.385],["L",.048,.385],["Q",.048,.581,.04,.778],["L",.04,.778],["L",.27,.778],["L",.27,.354],["Q",.367,.453,.453,.547],["L",.453,.547],["Z"]]},l:{w:.316,d:[["M",.275,.4],["Q",.274,.34,.274,.216],["L",.274,.216],["Q",.274,.067,.276,0],["L",.276,0],["L",.04,0],["L",.041,.113],["Q",.043,.299,.043,.4],["L",.043,.4],["Q",.043,.496,.041,.672],["L",.041,.672],["L",.04,.78],["L",.276,.78],["Q",.274,.638,.274,.548],["L",.274,.548],["Q",.274,.448,.275,.4],["L",.275,.4],["Z"]]},m:{w:1.098,d:[["M",1.048,0],["L",.815,0],["Q",.823,.131,.823,.271],["L",.823,.271],["Q",.823,.316,.801,.342],["Q",.778,.367,.741,.367],["L",.741,.367],["Q",.707,.367,.683,.337],["Q",.658,.307,.658,.25],["L",.658,.25],["L",.658,.251],["Q",.658,.074,.663,0],["L",.663,0],["L",.438,0],["Q",.444,.147,.444,.271],["L",.444,.271],["Q",.444,.315,.423,.341],["Q",.401,.367,.368,.367],["L",.368,.367],["Q",.333,.367,.31,.338],["Q",.286,.308,.282,.257],["L",.282,.257],["Q",.28,.181,.28,.149],["L",.28,.149],["Q",.28,.081,.284,0],["L",.284,0],["L",.045,0],["Q",.053,.144,.053,.272],["L",.053,.272],["Q",.053,.4,.045,.546],["L",.045,.546],["Q",.111,.543,.146,.543],["L",.146,.543],["Q",.183,.543,.247,.546],["L",.247,.546],["L",.277,.398],["Q",.3,.479,.35,.518],["Q",.4,.556,.465,.556],["L",.465,.556],["Q",.543,.556,.593,.513],["Q",.642,.47,.654,.401],["L",.654,.401],["Q",.677,.472,.731,.514],["Q",.785,.556,.854,.556],["L",.854,.556],["Q",.944,.556,.995,.496],["Q",1.046,.435,1.046,.33],["L",1.046,.33],["L",1.046,.164],["Q",1.046,.051,1.048,0],["L",1.048,0],["Z"]]},n:{w:.695,d:[["M",.655,0],["L",.43,0],["Q",.436,.147,.436,.271],["L",.436,.271],["Q",.436,.315,.415,.341],["Q",.393,.367,.36,.367],["L",.36,.367],["Q",.327,.367,.304,.338],["Q",.281,.308,.277,.257],["L",.277,.257],["Q",.275,.181,.275,.149],["L",.275,.149],["Q",.275,.081,.279,0],["L",.279,0],["L",.04,0],["Q",.048,.144,.048,.272],["L",.048,.272],["Q",.048,.4,.04,.546],["L",.04,.546],["Q",.106,.543,.141,.543],["L",.141,.543],["Q",.178,.543,.242,.546],["L",.242,.546],["L",.271,.399],["Q",.294,.479,.343,.518],["Q",.392,.556,.457,.556],["L",.457,.556],["Q",.517,.556,.561,.53],["Q",.605,.503,.628,.458],["Q",.65,.413,.65,.357],["L",.65,.357],["L",.65,.213],["Q",.65,.08,.655,0],["L",.655,0],["Z"]]},o:{w:.736,d:[["M",.362,-.01],["Q",.191,-.01,.111,.069],["Q",.03,.147,.03,.275],["L",.03,.275],["Q",.03,.4,.111,.478],["Q",.191,.556,.362,.556],["L",.362,.556],["Q",.477,.556,.555,.519],["Q",.632,.481,.669,.418],["Q",.706,.354,.706,.275],["L",.706,.275],["Q",.706,.146,.621,.068],["Q",.535,-.01,.362,-.01],["L",.362,-.01],["Z"],["M",.366,.16],["Q",.431,.16,.463,.191],["Q",.495,.222,.495,.274],["L",.495,.274],["Q",.495,.323,.463,.355],["Q",.431,.386,.366,.386],["L",.366,.386],["Q",.301,.386,.271,.355],["Q",.241,.324,.241,.274],["L",.241,.274],["Q",.241,.222,.271,.191],["Q",.301,.16,.366,.16],["L",.366,.16],["Z"]]},p:{w:.734,d:[["M",.477,.556],["Q",.542,.556,.594,.519],["Q",.646,.482,.675,.419],["Q",.704,.355,.704,.279],["L",.704,.279],["Q",.704,.204,.675,.138],["Q",.646,.071,.594,.031],["Q",.541,-.01,.474,-.01],["L",.474,-.01],["Q",.396,-.01,.341,.023],["Q",.285,.055,.258,.123],["L",.258,.123],["Q",.258,.066,.262,-.06],["L",.262,-.06],["Q",.266,-.182,.266,-.232],["L",.266,-.232],["L",.04,-.232],["Q",.046,-.046,.046,.157],["L",.046,.157],["Q",.046,.36,.04,.546],["L",.04,.546],["L",.232,.546],["L",.261,.421],["Q",.289,.491,.345,.524],["Q",.401,.556,.477,.556],["L",.477,.556],["Z"],["M",.37,.17],["Q",.415,.17,.446,.199],["Q",.476,.227,.476,.273],["L",.476,.273],["Q",.476,.324,.448,.356],["Q",.42,.388,.372,.388],["L",.372,.388],["Q",.317,.388,.289,.362],["Q",.261,.335,.261,.273],["L",.261,.273],["Q",.261,.238,.279,.215],["Q",.297,.191,.322,.181],["Q",.347,.17,.37,.17],["L",.37,.17],["Z"]]},q:{w:.734,d:[["M",.694,.546],["Q",.688,.36,.688,.157],["L",.688,.157],["Q",.688,-.046,.694,-.232],["L",.694,-.232],["L",.468,-.232],["Q",.468,-.182,.472,-.06],["L",.472,-.06],["Q",.476,.066,.476,.123],["L",.476,.123],["Q",.449,.055,.394,.023],["Q",.338,-.01,.26,-.01],["L",.26,-.01],["Q",.193,-.01,.141,.031],["Q",.088,.071,.059,.138],["Q",.03,.204,.03,.279],["L",.03,.279],["Q",.03,.355,.059,.419],["Q",.088,.482,.14,.519],["Q",.192,.556,.257,.556],["L",.257,.556],["Q",.333,.556,.389,.524],["Q",.445,.491,.473,.421],["L",.473,.421],["L",.502,.546],["L",.694,.546],["Z"],["M",.364,.17],["Q",.387,.17,.412,.181],["Q",.437,.191,.455,.215],["Q",.473,.238,.473,.273],["L",.473,.273],["Q",.473,.335,.445,.362],["Q",.417,.388,.362,.388],["L",.362,.388],["Q",.314,.388,.286,.356],["Q",.258,.324,.258,.273],["L",.258,.273],["Q",.258,.227,.289,.199],["Q",.319,.17,.364,.17],["L",.364,.17],["Z"]]},r:{w:.577,d:[["M",.242,.546],["L",.272,.398],["Q",.314,.549,.481,.549],["L",.481,.549],["Q",.51,.549,.537,.545],["L",.537,.545],["L",.505,.321],["Q",.433,.348,.387,.348],["L",.387,.348],["Q",.33,.348,.303,.314],["Q",.276,.28,.276,.223],["L",.276,.223],["L",.276,.224],["L",.275,.158],["Q",.275,.087,.279,0],["L",.279,0],["L",.04,0],["Q",.048,.144,.048,.272],["L",.048,.272],["Q",.048,.4,.04,.546],["L",.04,.546],["Q",.106,.543,.141,.543],["L",.141,.543],["Q",.178,.543,.242,.546],["L",.242,.546],["Z"]]},s:{w:.709,d:[["M",.363,-.01],["Q",.279,-.01,.193,.014],["Q",.106,.037,.03,.085],["L",.03,.085],["L",.135,.228],["Q",.181,.195,.246,.177],["Q",.311,.158,.358,.158],["L",.358,.158],["Q",.403,.158,.428,.171],["Q",.452,.183,.452,.203],["L",.452,.203],["Q",.452,.219,.44,.228],["Q",.428,.237,.407,.237],["L",.407,.237],["Q",.394,.237,.378,.236],["Q",.361,.235,.351,.234],["L",.351,.234],["Q",.299,.228,.244,.228],["L",.244,.228],["Q",.155,.228,.1,.262],["Q",.044,.295,.044,.371],["L",.044,.371],["Q",.044,.459,.127,.507],["Q",.21,.556,.371,.556],["L",.371,.556],["Q",.45,.556,.531,.534],["Q",.611,.511,.673,.466],["L",.673,.466],["L",.558,.35],["Q",.501,.38,.452,.393],["Q",.402,.405,.352,.405],["L",.352,.405],["Q",.317,.405,.292,.391],["Q",.267,.377,.267,.359],["L",.267,.359],["Q",.267,.345,.278,.337],["Q",.288,.329,.305,.329],["L",.305,.329],["Q",.322,.329,.352,.332],["L",.352,.332],["Q",.425,.337,.461,.337],["L",.461,.337],["Q",.565,.337,.622,.302],["Q",.679,.267,.679,.195],["L",.679,.195],["Q",.679,.087,.595,.039],["Q",.511,-.01,.363,-.01],["L",.363,-.01],["Z"]]},t:{w:.513,d:[["M",.493,.544],["L",.493,.367],["Q",.401,.373,.325,.376],["L",.325,.376],["L",.324,.27],["Q",.324,.216,.348,.186],["Q",.371,.155,.431,.155],["L",.431,.155],["Q",.454,.155,.475,.159],["L",.475,.159],["Q",.471,.122,.471,.084],["L",.471,.084],["Q",.471,.066,.473,.002],["L",.473,.002],["Q",.429,-.006,.399,-.008],["Q",.369,-.01,.321,-.01],["L",.321,-.01],["Q",.204,-.01,.156,.047],["Q",.107,.103,.107,.204],["L",.107,.204],["L",.108,.373],["Q",.061,.371,.01,.367],["L",.01,.367],["L",.01,.544],["Q",.062,.544,.098,.577],["Q",.134,.61,.141,.656],["L",.141,.656],["L",.413,.656],["Q",.362,.586,.3,.544],["L",.3,.544],["L",.493,.544],["Z"]]},u:{w:.695,d:[["M",.655,.546],["Q",.648,.42,.648,.274],["L",.648,.274],["Q",.648,.127,.655,0],["L",.655,0],["Q",.591,.003,.554,.003],["L",.554,.003],["Q",.519,.003,.453,0],["L",.453,0],["L",.424,.147],["Q",.401,.067,.352,.029],["Q",.303,-.01,.238,-.01],["L",.238,-.01],["Q",.178,-.01,.134,.017],["Q",.09,.043,.068,.088],["Q",.045,.133,.045,.189],["L",.045,.189],["L",.045,.333],["Q",.045,.466,.04,.546],["L",.04,.546],["L",.265,.546],["Q",.259,.399,.259,.255],["L",.259,.255],["Q",.259,.211,.281,.185],["Q",.302,.159,.335,.159],["L",.335,.159],["Q",.366,.159,.39,.187],["Q",.413,.214,.418,.262],["L",.418,.262],["L",.418,.285],["Q",.42,.363,.42,.393],["L",.42,.393],["Q",.42,.462,.416,.546],["L",.416,.546],["L",.655,.546],["Z"]]},v:{w:.698,d:[["M",.466,.546],["L",.698,.546],["Q",.59,.255,.506,0],["L",.506,0],["L",.193,0],["Q",.103,.273,0,.546],["L",0,.546],["L",.235,.546],["L",.351,.134],["L",.466,.546],["Z"]]},w:{w:.88,d:[["M",.539,.546],["L",.595,.154],["L",.681,.546],["L",.88,.546],["L",.769,0],["L",.502,0],["L",.439,.255],["L",.368,0],["L",.111,0],["L",0,.546],["L",.199,.546],["L",.284,.155],["L",.342,.546],["L",.539,.546],["Z"]]},x:{w:.683,d:[["M",.675,.546],["L",.473,.28],["L",.683,0],["L",.435,0],["Q",.416,.038,.365,.111],["L",.365,.111],["L",.342,.144],["Q",.336,.135,.329,.125],["Q",.321,.115,.314,.103],["L",.314,.103],["Q",.294,.075,.277,.048],["Q",.259,.021,.248,0],["L",.248,0],["L",0,0],["L",.21,.28],["L",.008,.546],["L",.255,.546],["Q",.269,.518,.309,.459],["L",.309,.459],["L",.342,.409],["L",.37,.452],["Q",.412,.515,.428,.546],["L",.428,.546],["L",.675,.546],["Z"]]},y:{w:.698,d:[["M",.468,.546],["L",.698,.546],["L",.675,.488],["Q",.58,.235,.476,0],["L",.476,0],["Q",.422,-.12,.32,-.192],["Q",.218,-.265,.064,-.262],["L",.064,-.262],["Q",.045,-.179,.033,-.132],["Q",.02,-.086,0,-.039],["L",0,-.039],["Q",.055,-.052,.103,-.052],["L",.103,-.052],["Q",.181,-.052,.227,-.019],["L",.227,-.019],["Q",.191,.088,.142,.211],["Q",.093,.334,0,.546],["L",0,.546],["L",.237,.546],["Q",.249,.496,.27,.43],["Q",.291,.364,.312,.303],["L",.312,.303],["Q",.318,.284,.332,.246],["Q",.345,.207,.353,.181],["L",.353,.181],["L",.379,.26],["Q",.454,.477,.468,.546],["L",.468,.546],["Z"]]},z:{w:.671,d:[["M",.321,.168],["Q",.403,.17,.484,.174],["L",.484,.174],["Q",.584,.178,.631,.179],["L",.631,.179],["Q",.623,.126,.623,0],["L",.623,0],["L",.046,0],["L",.046,.168],["Q",.089,.192,.139,.227],["Q",.189,.262,.268,.319],["L",.268,.319],["Q",.31,.351,.338,.37],["L",.338,.37],["Q",.27,.369,.154,.363],["L",.154,.363],["Q",.075,.359,.046,.358],["L",.046,.358],["Q",.046,.49,.04,.546],["L",.04,.546],["L",.623,.546],["L",.623,.378],["Q",.561,.337,.478,.277],["L",.478,.277],["Q",.357,.191,.321,.168],["L",.321,.168],["Z"]]},".":{w:.272,d:[["M",.136,-.01],["Q",.092,-.01,.061,.022],["Q",.03,.053,.03,.097],["L",.03,.097],["Q",.03,.141,.061,.172],["Q",.092,.203,.136,.203],["L",.136,.203],["Q",.179,.203,.211,.172],["Q",.242,.14,.242,.097],["L",.242,.097],["Q",.242,.053,.211,.022],["Q",.179,-.01,.136,-.01],["L",.136,-.01],["Z"]]},",":{w:.272,d:[["M",.136,.203],["Q",.181,.203,.212,.169],["Q",.242,.134,.242,.073],["L",.242,.073],["Q",.242,.023,.225,-.032],["Q",.207,-.087,.176,-.121],["L",.176,-.121],["L",.091,-.121],["Q",.133,-.064,.144,-.009],["L",.144,-.009],["Q",.092,-.009,.061,.022],["Q",.03,.053,.03,.097],["L",.03,.097],["Q",.03,.141,.061,.172],["Q",.092,.203,.136,.203],["L",.136,.203],["Z"]]},"!":{w:.309,d:[["M",.03,.78],["L",.279,.78],["Q",.279,.713,.274,.523],["L",.274,.523],["Q",.272,.493,.272,.479],["L",.272,.479],["Q",.252,.338,.247,.233],["L",.247,.233],["L",.062,.233],["Q",.057,.338,.037,.479],["L",.037,.479],["L",.036,.523],["Q",.03,.677,.03,.78],["L",.03,.78],["Z"],["M",.27,.158],["L",.27,-.02],["L",.038,-.02],["L",.038,.158],["L",.27,.158],["Z"]]},"?":{w:.764,d:[["M",.384,.792],["Q",.479,.792,.56,.76],["Q",.64,.728,.687,.671],["Q",.734,.614,.734,.54],["L",.734,.54],["Q",.734,.48,.705,.437],["Q",.676,.394,.631,.367],["L",.631,.367],["L",.578,.337],["Q",.535,.313,.521,.304],["L",.521,.304],["Q",.498,.29,.489,.273],["Q",.48,.256,.48,.233],["L",.48,.233],["L",.251,.233],["Q",.251,.309,.287,.361],["Q",.323,.412,.408,.45],["L",.408,.45],["Q",.446,.467,.464,.488],["Q",.481,.508,.481,.534],["L",.481,.534],["Q",.481,.563,.454,.584],["Q",.426,.605,.384,.605],["L",.384,.605],["Q",.327,.605,.296,.577],["Q",.264,.549,.264,.498],["L",.264,.498],["Q",.264,.478,.27,.452],["L",.27,.452],["Q",.19,.475,.031,.475],["L",.031,.475],["Q",.03,.484,.03,.5],["L",.03,.5],["Q",.03,.584,.075,.651],["Q",.119,.717,.2,.755],["Q",.28,.792,.384,.792],["L",.384,.792],["Z"],["M",.481,.158],["L",.481,-.02],["L",.249,-.02],["L",.249,.158],["L",.481,.158],["Z"]]},"-":{w:.49,d:[["M",.46,.438],["L",.46,.243],["L",.03,.243],["L",.03,.438],["L",.46,.438],["Z"]]},":":{w:.272,d:[["M",.136,.388],["Q",.092,.388,.061,.42],["Q",.03,.451,.03,.495],["L",.03,.495],["Q",.03,.539,.061,.57],["Q",.092,.601,.136,.601],["L",.136,.601],["Q",.179,.601,.211,.57],["Q",.242,.538,.242,.495],["L",.242,.495],["Q",.242,.451,.211,.42],["Q",.179,.388,.136,.388],["L",.136,.388],["Z"],["M",.136,.088],["Q",.092,.088,.061,.12],["Q",.03,.151,.03,.195],["L",.03,.195],["Q",.03,.239,.061,.27],["Q",.092,.301,.136,.301],["L",.136,.301],["Q",.179,.301,.211,.27],["Q",.242,.238,.242,.195],["L",.242,.195],["Q",.242,.151,.211,.12],["Q",.179,.088,.136,.088],["L",.136,.088],["Z"]]},"\u2019":{w:.294,d:[["M",.264,.78],["L",.264,.656],["Q",.264,.566,.226,.503],["Q",.187,.441,.125,.411],["L",.125,.411],["Q",.078,.458,.045,.481],["L",.045,.481],["Q",.144,.508,.168,.58],["L",.168,.58],["L",.03,.58],["L",.03,.78],["L",.264,.78],["Z"]]},"&":{w:.771,d:[["M",.665,.189],["Q",.697,.169,.761,.145],["L",.761,.145],["Q",.717,.113,.683,.078],["Q",.648,.043,.606,-.005],["L",.606,-.005],["Q",.569,.024,.542,.048],["L",.542,.048],["Q",.451,-.003,.32,-.003],["L",.32,-.003],["Q",.228,-.003,.158,.022],["Q",.087,.047,.049,.093],["Q",.01,.138,.01,.198],["L",.01,.198],["Q",.01,.251,.038,.295],["Q",.066,.339,.125,.376],["L",.125,.376],["Q",.088,.415,.071,.45],["Q",.053,.485,.053,.526],["L",.053,.526],["Q",.053,.579,.09,.625],["Q",.127,.671,.189,.699],["Q",.251,.726,.321,.726],["L",.321,.726],["Q",.391,.726,.452,.698],["Q",.513,.669,.55,.621],["Q",.586,.572,.586,.516],["L",.586,.516],["Q",.586,.45,.537,.402],["L",.537,.402],["Q",.574,.399,.645,.399],["L",.645,.399],["Q",.677,.332,.677,.265],["L",.677,.265],["Q",.677,.225,.665,.189],["L",.665,.189],["Z"],["M",.326,.561],["Q",.304,.561,.289,.55],["Q",.274,.539,.274,.521],["L",.274,.521],["Q",.274,.508,.282,.498],["Q",.29,.487,.316,.464],["L",.316,.464],["Q",.351,.481,.363,.495],["Q",.375,.509,.375,.523],["L",.375,.523],["Q",.375,.537,.362,.549],["Q",.349,.561,.326,.561],["L",.326,.561],["Z"],["M",.498,.279],["Q",.5,.315,.476,.357],["L",.476,.357],["Q",.455,.345,.427,.332],["L",.427,.332],["Q",.446,.317,.498,.279],["L",.498,.279],["Z"],["M",.312,.171],["Q",.343,.171,.367,.175],["L",.367,.175],["Q",.317,.212,.258,.26],["L",.258,.26],["Q",.238,.249,.23,.239],["Q",.222,.229,.222,.218],["L",.222,.218],["Q",.222,.195,.241,.183],["Q",.26,.171,.312,.171],["L",.312,.171],["Z"]]},"/":{w:.499,d:[["M",.469,.717],["L",.278,-.02],["L",.03,-.02],["L",.221,.717],["L",.469,.717],["Z"]]}," ":{w:.3,d:[]}};var Z_=.018,J_=.021,p0=7,Qe=()=>(p0=p0*16807%2147483647)/2147483647,m0=()=>(Qe()-.5)*.011,$e=(...i)=>[{pts:i.map(([t,e])=>[t+m0(),e+m0()]),holes:[]}],rt=(i,t,e,n,s=0)=>s?$_(i,t,e,n,s):$e([i,t],[i+e,t],[i+e,t+n],[i,t+n]);function $_(i,t,e,n,s){let r=[];for(let[a,l,o]of[[i+e-s,t+s,-90],[i+e-s,t+n-s,0],[i+s,t+n-s,90],[i+s,t+s,180]])for(let c=0;c<=6;c++){let h=(o+c*15)*Math.PI/180;r.push([a+s*Math.cos(h),l+s*Math.sin(h)])}return[{pts:r,holes:[]}]}var Yt=(i,t,e,n=e,s=0,r=360,a=40)=>{let l=[];for(let o=0;o<=a;o++){let c=(s+(r-s)*o/a)*Math.PI/180;l.push([i+e*Math.cos(c),t+n*Math.sin(c)])}return r-s===360&&l.pop(),[{pts:l,holes:[]}]},Ti=(i,t,e,n,s=e)=>[{pts:Yt(i,t,e,s)[0].pts,holes:[Yt(i,t,e-n,s-n)[0].pts]}];function ln(i,t,e=!0){let n=[],s=[];i.forEach(([a,l],o)=>{let c=i[Math.max(0,o-1)],h=i[Math.min(i.length-1,o+1)],d=Math.hypot(h[0]-c[0],h[1]-c[1])||1,u=-(h[1]-c[1])/d*t/2,f=(h[0]-c[0])/d*t/2;n.push([a+u,l+f]),s.unshift([a-u,l-f])});let r=[{pts:[...s,...n].reverse(),holes:[]}];if(e)for(let a of[i[0],i[i.length-1]])r.push(...Yt(a[0],a[1],t/2,t/2,0,360,16));return r}var zr=(i,t,e,n,s,r,a=e)=>{let l=[];for(let o=0;o<=28;o++){let c=(s+(r-s)*o/28)*Math.PI/180;l.push([i+e*Math.cos(c),t+a*Math.sin(c)])}return ln(l,n,!1)},bn=(i,t,e,n=1,s=0)=>{let r=Math.cos(s),a=Math.sin(s),l=([o,c])=>[t+n*(o*r-c*a),e+n*(o*a+c*r)];return i.map(o=>({pts:o.pts.map(l),holes:o.holes.map(c=>c.map(l))}))},Qc=(i,t=1,e=0)=>[...i].reduce((n,s)=>n+nl[s].w*t+e,-e);function Le(i,t,e,n,s=.5,r=0){let a=t-Qc(i,n,r)*s,l=[];for(let o of i){let c=new Tr,h=u=>a+u*n,d=u=>e+u*n;for(let[u,...f]of nl[o].d)u==="M"?c.moveTo(h(f[0]),d(f[1])):u==="L"?c.lineTo(h(f[0]),d(f[1])):u==="Q"?c.quadraticCurveTo(h(f[0]),d(f[1]),h(f[2]),d(f[3])):u==="C"&&c.bezierCurveTo(h(f[0]),d(f[1]),h(f[2]),d(f[3]),h(f[4]),d(f[5]));for(let u of c.toShapes()){let f=u.extractPoints(n>.4?8:4),m=S=>S.map(g=>[g.x,g.y]);l.push({pts:m(f.shape),holes:f.holes.map(m)})}a+=nl[o].w*n+r}return l}function K_(i,t){let e=s=>{let r=[];return s.forEach((a,l)=>{let o=s[(l+1)%s.length],c=a[0]*t>=0,h=o[0]*t>=0;if(c&&r.push(a),c!==h){let d=a[0]/(a[0]-o[0]);r.push([0,a[1]+d*(o[1]-a[1])])}}),r},n=e(i.pts);return n.length<3?null:{pts:n,holes:i.holes.map(e).filter(s=>s.length>2)}}var j_=new Vt,Pn=class{constructor(){this.parts=[]}add(t,e,n=0,{thick:s=Z_,edge:r=.5,glow:a=0}={}){for(let l of t)this.parts.push({o:l,color:e,z:n*J_,thick:s,edge:r,glow:a});return this}mesh(t=0){let e=[];for(let{o:s,color:r,z:a,thick:l,edge:o,glow:c}of this.parts){let h=t?K_(s,t):s;if(!h)continue;let d=new Fi(h.pts.map(b=>new ft(...b)));d.holes=h.holes.map(b=>new ni(b.map(w=>new ft(...w))));let u=new pr(d,{depth:l,bevelEnabled:!1});u.translate(0,0,a);let f=u.attributes.position.count,m=new Float32Array(f*3),S=new Float32Array(f).fill(c),g=new Vt(r),_=g.clone().lerp(j_.set("#ffffff"),o);for(let{start:b,count:w,materialIndex:E}of u.groups)for(let A=b;A<b+w;A++)(E?_:g).toArray(m,A*3);u.setAttribute("color",new ze(m,3)),u.setAttribute("glow",new ze(S,1)),u.deleteAttribute("uv"),u.clearGroups(),e.push(u)}if(!e.length)return null;let n=new He(f0(e),Xc());return n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,e.forEach(s=>s.dispose()),n}};function tx(){let t=Object.assign(document.createElement("canvas"),{width:256,height:256}),e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let s=0;s<5200;s++){let r=Qe()>.5?255:0,a=Qe()*256,l=Qe()*256,o=Qe()*6.3,c=2+Qe()*9;e.strokeStyle=`rgba(${r},${r},${r},${.05+Qe()*.1})`,e.lineWidth=.6+Qe()*.9;for(let[h,d]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]])e.beginPath(),e.moveTo(a+h,l+d),e.quadraticCurveTo(a+h+c*Math.cos(o)/2+Qe()*2,l+d+c*Math.sin(o)/2,a+h+c*Math.cos(o),l+d+c*Math.sin(o)),e.stroke()}let n=new sr(t);return n.wrapS=n.wrapT=ds,n.anisotropy=4,n}var g0={grain:{value:null}};function Wc(i,t=null){return g0.grain.value||=tx(),i.onBeforeCompile=e=>{e.uniforms.uGrain=g0.grain,t&&(e.uniforms.uRef=t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;${t?"":" attribute float glow; varying float vGlow;"}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = position;${t?"":" vGlow = glow;"}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform sampler2D uGrain;${t?" uniform float uRef;":" varying float vGlow;"}`).replace("#include <opaque_fragment>",t?"gl_FragColor = vec4(0., 0., 0., outgoingLight.g / uRef);":`float fleck = texture2D(uGrain, vAt.xy * .8 + vAt.z).g - .5;
           outgoingLight *= 1. + fleck * .2;
           outgoingLight = mix(outgoingLight, diffuseColor.rgb, vGlow);
           gl_FragColor = vec4(outgoingLight, 0.);`)},i}var ex,Xc=()=>ex||=Wc(new zi({vertexColors:!0,side:Mn}));var nx="varying vec2 uvv; void main() { uvv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",_0=(i,t)=>{let e=new Ve;e.setAttribute("position",new Ee([-1,-1,0,3,-1,0,-1,3,0],3));let n=new He(e,new yn({vertexShader:nx,fragmentShader:"varying vec2 uvv;"+i,uniforms:t,depthTest:!1,depthWrite:!1,blending:ii}));n.frustumCulled=!1;let s=new xs;return s.add(n),s.u=t,s};function ix(i){let t=i.createProgram(),e=(r,a)=>{let l=i.createShader(r);i.shaderSource(l,`#version 300 es
precision highp float; `+a),i.compileShader(l),i.attachShader(t,l),i.deleteShader(l)};e(i.VERTEX_SHADER,"void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1., 0., 1.); }"),e(i.FRAGMENT_SHADER,"uniform highp sampler2DShadow s; out vec4 c; void main() { c = vec4(texture(s, vec3(.5, .5, .2))); }"),i.linkProgram(t),i.useProgram(t);let n=i.createTexture(),s=new Uint8Array(4);i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.DEPTH_COMPONENT32F,1,1,0,i.DEPTH_COMPONENT,i.FLOAT,new Float32Array([.5]));for(let[r,a]of[[i.TEXTURE_MIN_FILTER,i.NEAREST],[i.TEXTURE_MAG_FILTER,i.NEAREST],[i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE],[i.TEXTURE_COMPARE_FUNC,i.LEQUAL]])i.texParameteri(i.TEXTURE_2D,r,a);return i.drawArrays(i.TRIANGLES,0,3),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,s),i.deleteTexture(n),i.deleteProgram(t),s[0]>0}function x0(i,{small:t}){let e=new jo({canvas:i,antialias:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=ix(e.getContext())?Vi:tc,e.resetState(),e.toneMapping=Sn,e.setClearColor(0,1);let n=new xs,s=new Ye(26,1,1,60),r=pt=>{let Ot=new Sr(16777215,1),Pt=Ot.shadow.camera;return Ot.castShadow=!0,Ot.shadow.mapSize.set(pt,pt),Pt.left=Pt.bottom=-4.9,Pt.right=Pt.top=4.9,Pt.near=1,Pt.far=24,Ot.shadow.normalBias=.012,Ot.shadow.bias=-6e-4,Ot.target.position.set(0,.6,0),n.add(Ot,Ot.target),Ot},a=r(t?1536:2048),l=r(1024),o=new yr("#ffdca6",1,0,.4,.9,0),c=new N;o.castShadow=!0,o.visible=!1,o.shadow.mapSize.set(t?1024:2048,t?1024:2048),o.shadow.camera.near=.1,o.shadow.camera.far=14,o.shadow.normalBias=.012,o.shadow.bias=-6e-4,n.add(o,o.target);let h=new xr(16777215,16777215,1),d=new br(16777215,1);n.add(h,d);let u=new N(-3.4,5.6,4.6).normalize(),f=Math.PI,m={key:.98,sky:.56,fill:.14,torch:0,tint:new Vt("#ffffff")},S={value:1},g={r:0,focus:new N},_=new N,b=new rn,w=new N,E=new He(new Bi(80,80).rotateX(-f/2),Wc(new zi({color:16777215}),S));E.receiveShadow=!0,n.add(E);let A={type:gn,minFilter:ke,magFilter:ke},T=new Ge(4,4,{...A,samples:4}),p=new Ge(4,4,A),y=new Ge(4,4,{...A,depthBuffer:!1}),P=y.clone(),C=_0("uniform sampler2D a, b; uniform float k; void main() { gl_FragColor = mix(texture2D(a, uvv), texture2D(b, uvv), k); }",{a:{value:null},b:{value:null},k:{value:1}}),O=_0(`uniform sampler2D a, b; uniform float k, most; uniform vec3 bg;
    void main() {
      vec4 c = mix(texture2D(a, uvv), texture2D(b, uvv), k);
      vec3 l = c.rgb + bg * pow(vec3(min(c.a, most)), vec3(1.) + (1. - bg) * .25);
      vec3 s = mix(l * 12.92, 1.055 * pow(max(l, 0.), vec3(1. / 2.4)) - .055, step(.0031308, l));
      gl_FragColor = vec4(s + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.);
    }`,{a:{value:T.texture},b:{value:null},k:{value:0},bg:{value:new Vt},most:{value:1.02}}),V=new Gi,F=t?72:110,Q=20,W=()=>g.r?F*1.6:F,J=()=>g.r?44:Q,B=0,tt=1,H=1,et=1,mt=[0,0],At=(pt,Ot)=>{pt.position.copy(Ot).multiplyScalar(11).add(pt.target.position)},Xt=(pt,Ot)=>s.setViewOffset(tt,H,mt[0]+pt,mt[1]+Ot,tt,H),$=new N,Mt=new N,wt=pt=>[(.5+pt*.7548776662)%1,(.5+pt*.569840291)%1];function Bt(){let pt=m;a.color.copy(pt.tint),l.color.copy(pt.tint),h.color.copy(pt.tint),h.groundColor.copy(pt.tint).multiplyScalar(.05),d.color.copy(pt.tint),a.intensity=pt.key*f,d.intensity=pt.fill*f,o.intensity=pt.torch*f,o.visible=pt.torch>0,a.visible=pt.key>0,c.copy(o.position),O.u.most.value=1.02+pt.torch*6}let ut=(pt,Ot)=>{S.value=(m.key*pt+m.sky*Ot+m.fill)*m.tint.g};return{gl:e,scene:n,camera:s,mood:m,sun:u,table:E,lens:g,torch:o,bg:O.u.bg.value,shift(pt,Ot){mt=[-pt*et,-Ot*et]},size(pt,Ot,Pt){et=Pt,tt=Math.round(pt*Pt),H=Math.round(Ot*Pt),e.setSize(tt,H,!1);for(let Kt of[T,p,y,P])Kt.setSize(tt,H);s.aspect=tt/H,B=0},frame(pt){if(pt&&(B=0),B>=W())return!1;if(Bt(),B===0)At(a,u),l.visible=!1,h.intensity=m.sky*2/3*f,Xt(0,0),ut(u.y,2/3),e.setRenderTarget(T),e.render(n,s),O.u.k.value=0,B=1;else for(let Pt=t?1:2;Pt--;){let[Kt,se]=wt(B),[it,gt]=wt(B+311),ct=Kt*2*f,Rt=Math.sqrt(se)*.085;At(a,Mt.set(u.x+Math.cos(ct)*Rt,u.y,u.z+Math.sin(ct)*Rt).normalize()),o.visible&&o.position.set(c.x+Math.cos(ct)*Rt*.8,c.y+Math.sin(ct)*Rt*.8,c.z);let yt=it*2*f,Ht=Math.sqrt(gt*.985);if(l.visible=!0,l.intensity=m.sky*f,h.intensity=0,At(l,$.set(Math.cos(yt)*Ht,Math.sqrt(1-Ht*Ht),Math.sin(yt)*Ht)),ut(Mt.y,$.y),Xt(wt(B+77)[0]-.5,wt(B+77)[1]-.5),g.r){let Nt=wt(B+153),jt=Nt[0]*2*f,qt=Math.sqrt(Nt[1])*g.r;_.copy(s.position),b.copy(s.quaternion),s.position.add(w.set(Math.cos(jt)*qt,Math.sin(jt)*qt,0).applyQuaternion(b)),s.lookAt(g.focus),s.updateMatrixWorld()}e.setRenderTarget(p),e.render(n,s),o.visible&&o.position.copy(c),g.r&&(s.position.copy(_),s.quaternion.copy(b),s.updateMatrixWorld()),C.u.a.value=y.texture,C.u.b.value=p.texture,C.u.k.value=1/B,e.setRenderTarget(P),e.render(C,V),[y,P]=[P,y],B++}O.u.b.value=y.texture;let Ot=Math.min(1,Math.max(0,(B-J())/40));return O.u.k.value=Ot*Ot*(3-2*Ot),e.setRenderTarget(null),e.render(O,V),!0},wake(){B=0},read(pt){let Ot=new Uint16Array(4),Pt=pt?y:T;return e.readRenderTargetPixels(Pt,60,H-60,1,1,Ot),[...Ot].map(wr.fromHalfFloat)},get settled(){return B>=W()}}}var $c={};U0($c,{D:()=>rx,LEAF:()=>ax,W:()=>sx,at:()=>Gr,cross:()=>il,dot:()=>ox,flap:()=>Jc,float:()=>rl,page:()=>wi,post:()=>Zc,vfold:()=>Yc});var sx=3.1,rx=4.2,ax=.034,Ns=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],cn=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],il=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ox=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],kr=[0,0,-1],sl=(i,t,e)=>({o:i,x:t,y:e,z:il(t,e)}),Gr=(i,[t,e,n=0])=>Ns(i.o,Ns(cn(i.x,t),Ns(cn(i.y,e),cn(i.z,n))));function wi(i,t,e){let n=i>0?t:e;return sl([0,0,0],[i*Math.cos(n),i*Math.sin(n),0],kr)}var qc=(i,t)=>{let e=(i+t)/2;return[Math.cos(e),Math.sin(e),0]};function Yc(i,t,e,n,s,r){let a=i>0?t:e,l=(e-t)/2,o=Math.sin(s)*Math.cos(l),c=Math.cos(s),h=Math.hypot(o,c),d=Ns(cn([Math.cos(a),Math.sin(a),0],Math.sin(s)),cn(kr,r*c)),u=Ns(cn(qc(t,e),c/h),cn(kr,-r*o/h));return sl(cn(kr,n),cn(d,i),u)}function rl(i,t,e,n){return{...wi(i,t,e),o:cn(qc(t,e),n)}}function Zc(i,t,e,n){let s=wi(i,t,e);return sl(cn(s.x,n),cn(kr,-1),qc(t,e))}function Jc(i,t,e,n,s,r=.35,a=null,l=1){let o=a||wi(i,t,e),c=Math.min(1,Math.max(0,((e-t)/Math.PI-r)/(1-r))),h=c*c*(3-2*c)*Math.PI/2*l;return sl(Gr(o,[n,s]),o.x,Ns(cn(o.y,Math.cos(h)),cn(o.z,Math.sin(h))))}var{W:Vr,D:Us,LEAF:lx}=$c,ol=(i,t)=>{i.matrix.fromArray([...t.x,0,...t.y,0,...t.z,0,...t.o,1]),i.matrixWorldNeedsUpdate=!0},ai=class{constructor(t){this.paper=t,this.group=new Ce,this.tilt=0,this.pieces=[],this.art={"-1":new Pn,1:new Pn}}#e(t,e){if(!t)return null;this.group.add(t);let n={mesh:t,place:e};return this.pieces.push(n),n}#t(t){let e=new Pn;return t(e),e}print(t){return this.flat=this.#t(t),this}vfold(t,e,n,s){let r=this.#t(s),a=e*Math.PI/180;return[-1,1].map(l=>this.#e(r.mesh(l),(o,c)=>Yc(l,o,c,t,a,n)))}float(t,e,n=[]){let s=this.#t(e);for(let[r,a,l,o]of n)this.#e(this.#t(c=>c.add(rt(-a,0,l,t),o)).mesh(),(c,h)=>Zc(Math.sign(r)||1,c,h,r));return[-1,1].map(r=>this.#e(s.mesh(r),(a,l)=>rl(r,a,l,t)))}flap(t,e,n,{from:s=.35,lift:r=0}={}){let a=n.isObject3D?n:this.#t(n).mesh();a.isMesh&&(a.matrixAutoUpdate=!1);let l=this.#e(a,(o,c)=>Jc(Math.sign(t)||1,o,c,t,e,s,r?rl(Math.sign(t)||1,o,c,r):null,l.up));return l.up=1,l}strip(t,e,n,s){let r=this.#e(this.#t(s).mesh(),(a,l)=>{let o=wi(Math.sign(t)||1,a,l),c=Math.cos(r.turn),h=Math.sin(r.turn),d=(u,f)=>o.x.map((m,S)=>m*u+o.y[S]*f);return{...o,x:d(c,h),y:d(-h,c),o:Gr(o,[t,e+r.pull,n+(Math.sign(t)||1)*this.tilt])}});return r.pull=r.turn=0,r}on(t,e,n=1){let s=new Ce,r=e.isObject3D?e:this.#t(e).mesh();s.add(r),s.matrixAutoUpdate=!1,r.matrixAutoUpdate=!0,this.group.add(s);let a={mesh:s,inner:r,get lift(){return t.lift},place:(l,o)=>{let c=t.place(l,o);return{...c,o:Gr(c,[0,0,n*.021])}}};return this.pieces.push(a),a}pose(t,e){let n=e-t;if(this.group.visible=n>.03,this.group.visible)for(let s of this.pieces)ol(s.mesh,s.place(t,e))}},al=(i,t,e,n,s)=>new Pn().add(rt(s>0?0:-t,-e/2,t,e,.05),i,0,{thick:n,edge:.25}).mesh();function v0(i,t){let e=new Ce,n=i.length,s=.05,r=lx;i.forEach(g=>e.add(g.group));let a=[];for(let g=0;g<n;g++){let _=new Ce,b=g===0,w=al(b?t.color:i[g-1].paper,Vr+(b?.08:0),Us+(b?.16:0),r/2,1),E=al(i[g].paper,Vr,Us,r/2,-1),A=new Ce,T=new Ce;A.add(w),T.add(E);let p=b?t.art.mesh():i[g-1].flat?.mesh(1),y=i[g].flat?.mesh(-1);p&&(p.matrixAutoUpdate=!0,p.position.z=r/2,A.add(p)),y&&(y.matrixAutoUpdate=!0,y.position.z=r/2,T.add(y));for(let P of[w,E,p,y])P&&(P.matrixAutoUpdate=!0);A.matrixAutoUpdate=T.matrixAutoUpdate=!1,_.add(A,T),_.matrixAutoUpdate=!0,e.add(_),a.push({g:_,f:A,b:T,fa:p,ba:y})}let l=new Ce,o=al(i[n-1].paper,Vr,Us,r,1),c=i[n-1].flat?.mesh(1),h=al(t.color,Vr+.08,Us+.16,s,1);for(let g of[o,c,h])g&&(g.matrixAutoUpdate=!0,l.add(g));o.position.z=s,c&&(c.position.z=s+r),l.rotation.x=-Math.PI/2,e.add(l);let d=s+r*(n+1.5),u=new Pn().add(rt(-Us/2-.08,0,Us+.16,d,.02),t.color,0,{thick:.03,edge:.25}).mesh();e.add(u);let f=g=>g*g*(3-2*g),m=g=>s+r*(n-g+1),S=g=>r*(g+1)+.004;return{root:e,leaves:a,count:n,turn(g,_=0){let b=E=>f(Math.min(1,Math.max(0,g-E)))*Math.PI;a.forEach(({g:E,f:A,b:T},p)=>{let y=b(p),P=y/Math.PI;E.position.y=m(p)*(1-P)+S(p)*P,ol(A,wi(1,y,Math.PI)),ol(T,wi(-1,0,y))}),a.forEach(({fa:E,ba:A},T)=>{E&&(E.visible=b(T)<Math.PI-.02&&(T===0||b(T-1)>.02)),A&&(A.visible=b(T)>.02&&(T===n-1||b(T+1)<Math.PI-.02))}),c&&(c.visible=b(n-1)>.02),i.forEach((E,A)=>{let T=b(A),p=A+1<n?b(A+1):0,y=a[A].g.position,P=A+1<n?a[A+1].g.position:l.position,C=A+1<n?0:s+r/2;if(A+1===n&&(P.y=0),_&&A===Math.round(g)-1){let F=(y.y-P.y-C)*_;F<0?y.y-=F:P.y+=F}let O=y.y,V=P.y+C;E.group.position.y=(O+V+r)/2,E.tilt=(V-O)/2,E.pose(p,T)});let w=Math.PI/2*f(Math.min(1,g));ol(u,{o:[0,.002,0],x:[0,0,1],y:[-Math.sin(w),Math.cos(w),0],z:il([0,0,1],[-Math.sin(w),Math.cos(w),0])}),e.position.x=-Vr/2*(1-f(Math.min(1,g)))}}}var nn="#1d2440",ve="#fffdf8",M0="#e5563f",y0=(i,t,e=1)=>[...Yt(i-.22*e,t,.16*e),...Yt(i,t+.08*e,.22*e),...Yt(i+.24*e,t,.17*e),...rt(i-.24*e,t-.16*e,.5*e,.16*e)],oi=(i,t,e,n,s=!1)=>{let r=[[0,n*.7],[0,-n*.7],[e,n*.7],[e,-n*.7]].map(([a,l])=>Yt(a,l,n,n,0,360,20)).flat();return bn([...r,...rt(0,-n*.62,e,n*1.24)],i,t,1,s?Math.PI/2:0)},Fs=(i,t,e,n,s)=>bn([{pts:[...Array(13)].map((r,a)=>[a/12*e,Math.sin(a/12*Math.PI)*n]).concat([...Array(11)].map((r,a)=>[(11-a)/12*e,-Math.sin((11-a)/12*Math.PI)*n])),holes:[]}],i,t,1,s),S0=(i,t,e,n,s="#ee7b30")=>{i.add(Yt(t,e,n),s,0).add([...ln([[t-n*.97,e],[t+n*.97,e]],n*.09,!1),...ln([[t,e-n*.97],[t,e+n*.97]],n*.09,!1),...zr(t-n*1.18,e,n*.83,n*.09,-56,56),...zr(t+n*1.18,e,n*.83,n*.09,124,236)],nn,1,{edge:.1})},b0=(i,t,e)=>[{pts:[...Array(10)].map((n,s)=>{let r=Math.PI/2+s*Math.PI/5,a=s%2?e*.45:e;return[i+Math.cos(r)*a,t+Math.sin(r)*a]}),holes:[]}];function E0(){let i=new Pn,t=1.6;i.add(rt(.2,-2.06,.05,4.12),"#16305e",0);let e=1.13,n=.35,s=(r,a,l,o,c,h)=>{let d=[];for(let E=0;E<=40;E++){let A=-e+E/40*2*e;d.push([A,Math.min(r+Math.sin(A*l+o)*a,Math.sqrt(Math.max(0,e*e-A*A)))])}let u=d.filter(([E,A])=>A>-Math.sqrt(Math.max(0,e*e-E*E))),[f,m]=u[0],[S,g]=u[u.length-1],_=Math.atan2(g,S),b=Math.atan2(m,f),w=[...Array(41)].map((E,A)=>{let T=_-A/40*(_-b+(_>b,0)+(b>_?2*Math.PI:0));return[e*Math.cos(T),e*Math.sin(T)]});i.add([{pts:[...u,...w].map(([E,A])=>[t+E,n+A]),holes:[]}],c,h)};i.add(Yt(t,n,e+.09),ve,0).add(Yt(t,n,e),"#ffd36e",1).add(Yt(t+.42,n+.48,.29),"#ff6f4e",2),s(.12,.13,3.1,.6,"#f58ca8",2),s(-.2,.12,3.6,2.4,"#2f9e83",3),s(-.62,.09,3.2,4.6,"#1d6f6a",7);for(let[r,a,l]of[[-.62,.26,.5],[-.3,.22,.78],[.02,.3,.6],[.4,.24,.4]]){i.add(rt(t+r,-.42,a,l+.1),ve,5);for(let o=0;o<Math.floor(l/.19);o++)for(let c of[.22,.6])i.add(rt(t+r+a*c,-.16+o*.18,a*.18,.08),"#2b57a5",6,{edge:0})}return i.add(Le("AHMAD",t,-1.38,.52),ve,1).add(Le("HOESIN",t,-1.86,.44),"#f6b93b",1),{color:"#2b57a5",art:i}}function T0(){let i=(t,e,n,s)=>{let r=new Pn;s(r);let a=r.mesh(),l=new Ce;return a.matrixAutoUpdate=!0,a.rotation.x=-Math.PI/2,l.add(a),l.position.set(t,.004,e),l.rotation.y=n,l.userData={x:t,y:e,turn:n},l};return[i(2.42,-1.28,-.5,t=>[-1,1].forEach((e,n)=>{t.add(bn($e([-.075,-.12],[.075,-.12],[.06,.5],[0,1.02],[-.03,1]),0,0,1,e*.2),n?"#eef2fa":"#cdd6e6",n*2,{edge:.1}),t.add([...bn(Ti(0,-.55,.22,.075,.29),0,0,1,e*.36),...bn(rt(-.05,-.31,.1,.26),0,0,1,e*.28)],"#1d6f6a",n*2,{thick:.03}),n&&t.add(Yt(0,0,.05),nn,3)})),i(-2.35,.55,-.42,t=>{t.add(rt(-.1,-.72,.2,1.3),"#f6b93b",0,{thick:.09,edge:.15}).add(rt(-.035,-.72,.07,1.3),"#ffd36e",4,{edge:.1}),t.add($e([-.1,.58],[.1,.58],[0,.92]),"#ffe3c2",0,{thick:.07}).add($e([-.032,.812],[.032,.812],[0,.92]),nn,3.4),t.add(rt(-.105,-.83,.21,.12),"#cdd6e6",0,{thick:.1}).add(rt(-.1,-1,.2,.18,.05),"#f58ca8",0,{thick:.09})}),i(-1.72,-1.98,.5,t=>t.add(b0(0,0,.24),"#ffd36e")),i(-2.35,-1.2,1.1,t=>t.add($e([-.24,-.16],[.26,-.1],[-.05,.24]),"#2f9e83")),i(2.3,.35,.7,t=>S0(t,0,0,.27)),i(2.45,1.35,2.2,t=>t.add(oi(-.24,0,.5,.075),ve)),i(-2.05,1.95,.9,t=>t.add(Fs(-.25,0,.55,.11,0),"#1d6f6a").add(Fs(-.2,0,.45,.02,0),"#8ad6bb",1)),i(1.15,-2.42,.2,t=>t.add($e([-.3,-.06],[.28,-.1],[.33,.02],[-.26,.1]),"#5f3f9c")),i(1.75,2.35,-.4,t=>t.add(Yt(0,0,.2,.2,10,190),"#f58ca8")),i(-.5,2.5,.3,t=>t.add($e([-.2,-.05],[.24,-.09],[.2,.06]),"#8cc8ec"))]}function cx(i){let t=new ai("#2f9e83");return t.print(e=>{e.add(Yt(0,-.3,2.75,1.45),"#3db195",0);for(let n=0;n<46;n++){let s=Qe()*6.3,r=.5+Qe()*.5;e.add(Fs(Math.cos(s)*2.75*r,-.3+Math.sin(s)*1.4*r,.12+Qe()*.1,.02,1.2+Qe()*.7),Qe()>.5?"#1f7f6c":"#8ad6bb",1,{edge:.1})}}),t.vfold(1.45,76,1,e=>{e.add([{pts:[[-2.5,-.12],[2.5,-.12],[2.5,.35],...Yt(1.55,.35,.95,.75,0,150,18)[0].pts,...Yt(-.2,.55,1.15,.98,25,165,18)[0].pts,...Yt(-1.7,.35,.8,.6,40,180,18)[0].pts],holes:[]}],"#1d6f6a",0),e.add(y0(-1.65,1.32,1.25),ve,1).add(y0(1.75,1.42,.95),ve,1),e.add(rt(-1.67,.7,.03,.5),"#cfe9df",0).add(rt(1.72,.8,.03,.5),"#cfe9df",0),e.add([...Yt(.75,1.72,.36),...rt(.73,.9,.04,.6)],"#ff6f4e",-1)}),t.vfold(.5,80,1,e=>{e.add(rt(-2.12,-.12,4.24,.24),"#f6b93b",0).add(Le("AHMAD",0,.06,1.18,.5,.015),"#f6b93b",0,{thick:.05}).add(Le("AHMAD",0,.1,1.18,.5,.015),ve,2.4,{thick:.03})}),t.vfold(-.75,80,1,e=>{e.add(rt(-1.9,-.12,3.8,.22),"#c93f35",0).add(Le("HOESIN",0,.05,.82,.5,.012),"#c93f35",0,{thick:.05}).add(Le("HOESIN",0,.085,.82,.5,.012),"#ffd9c9",2.4,{thick:.03})}),t.flap(-2.42,-1.15,e=>{e.add(rt(-.42,0,.84,.58,.05),"#dfe6f3",0).add(rt(-.36,.07,.72,.45),nn,1),e.add(oi(-.24,.38,.2,.035),"#ff6f4e",2).add(oi(-.24,.26,.34,.035),"#f6b93b",2).add(oi(-.24,.14,.12,.035),"#7ec4e8",2)}),t.flat.add(rt(-2.87,-1.61,.9,.44,.04),"#c4cee2",2).add(rt(-2.79,-1.41,.74,.18),"#98a6c4",3),t.flap(2.45,-.95,e=>S0(e,0,.3,.3)),t.flap(2.62,1.3,e=>{e.add(rt(-.3,0,.6,.62),"#f58ca8",0).add($e([-.38,.6],[.38,.6],[0,.98]),"#c93f35",1).add(rt(-.08,0,.17,.3),nn,1).add([...rt(-.21,.36,.12,.14),...rt(.1,.36,.12,.14)],"#ffe08a",1)}),t.flap(-2.68,1.25,e=>{e.add(rt(-.03,0,.06,.5),"#7a4a2b",0);for(let[n,s,r]of[[-.14,.5,.2],[.15,.55,.22],[0,.78,.22]])e.add(Yt(n,s,r),"#8ad6bb",1)}),t.flap(-1.1,-1.55,e=>{for(let[n,s]of[[2.2,"#f6b93b"],[1.57,"#ffd36e"],[.95,"#f6b93b"]])e.add(Fs(0,0,.42,.07,n),s,n===1.57?1:0)}),t.flap(1.35,-1.5,e=>{for(let n of[2.3,1.57,.85])e.add(Fs(0,0,.36,.06,n),"#f58ca8",n===1.57?1:0)}),i.wheel=t.strip(1.62,-2.1,-.02,e=>{e.add([{pts:[...Array(120)].map((n,s)=>{let r=s/120*Math.PI*2,a=.56+Math.cos(r*20)*.018;return[Math.cos(r)*a,Math.sin(r)*a]}),holes:[]}],M0,0,{thick:.014});for(let n=0;n<4;n++)e.add(bn(Le("TURN",0,-.42,.15),0,0,1,n*Math.PI/2),ve,.7,{edge:0,thick:.004}).add(bn(b0(0,-.4,.075),0,0,1,(n+.5)*Math.PI/2),"#ffd36e",.7,{edge:0,thick:.004})}),t}function hx(i){let t=new ai("#f3f6fd"),e={late:"#a83232",today:"#e5563f",soon:"#efb03f",later:"#7fa3df",done:"#cbd7f0"},n=[.72,.95,0,1.2,.6,0,0,.82,0,.55];t.print(h=>{for(let d=0;d<15;d++)h.add(rt(-3+d*.41,-2,.012,4),"#d9e2f5",0,{edge:0});for(let d=0;d<10;d++)h.add(rt(-3,-1.95+d*.41,6,.012),"#d9e2f5",0,{edge:0})}),t.vfold(1.35,78,1,h=>{h.add(rt(-2.45,-.12,4.9,2,.06),"#233a78",0).add(rt(-2.45,1.5,4.9,.42,.05),"#e5563f",1);for(let d=-5;d<=5;d++)d&&h.add(Ti(d*.44,1.93,.07,.025),"#c9d3ea",2);for(let d=0;d<3;d++)for(let u=0;u<10;u++){let f=-2.3+u*.47,m=d===1&&u===3;h.add(rt(f,.98-d*.46,.38,.38,.03),m?"#efb03f":d===0&&u<4?"#1b2e63":"#4a68b8",1),d===0&&u<4&&h.add([...ln([[f+.1,1.08],[f+.28,1.26]],.035),...ln([[f+.1,1.26],[f+.28,1.08]],.035)],"#e5563f",2,{edge:0})}});let s=t.vfold(.35,84,1,h=>{let d="#fffdf8";h.add(rt(-.05,-.12,.1,1.2),d,0);for(let[u,f]of[[.88,.42],[.7,.46],[.52,.42],[.35,.32]])h.add([...zr(0,u-.1,f,.075,12,168,.17)],d,1);h.add([...Yt(-.17,.08,.2,.14),...Yt(.17,.08,.2,.14)],d,1).add([...Yt(-.17,.08,.08,.05),...Yt(.17,.08,.08,.05)],"#233a78",2,{edge:0}),h.add(rt(-.5,.98,1,.085,.04),d,2),h.add([...Yt(0,1.56,.42,.38),...rt(-.23,1.12,.46,.25,.07)],d,3),h.add([...Yt(-.16,1.54,.115,.125),...Yt(.16,1.54,.115,.125),...$e([-.045,1.33],[.045,1.33],[0,1.42])],"#233a78",4,{edge:0});for(let u=-2;u<=2;u++)h.add(rt(u*.085-.011,1.13,.022,.13),"#233a78",4,{edge:0});h.add([...Yt(-.13,1.57,.03),...Yt(.19,1.57,.03)],"#ffd36e",5,{edge:0})}),r=(h,d)=>u=>u.add([...oi(0,0,h,.055),...bn(oi(0,0,d,.05),h+.05,0,1,1.25)],"#fffdf8",0).add(bn([...Yt(0,0,.1),...[-.5,-.1,.3,.7].flatMap(f=>ln([[0,0],[Math.cos(f)*.22,Math.sin(f)*.22]],.045))],h+.05+Math.cos(1.25)*(d+.1),Math.sin(1.25)*(d+.1),1,1.25),"#fffdf8",1),a=t.on(s[1],r(.4,.45),3);a.inner.position.set(.5,1,0),a.inner.rotation.z=.35;let l=t.on(s[0],h=>{h.add([...oi(0,0,.42,.055),...bn(oi(0,0,.4,.05),.46,0,1,1.35)],"#fffdf8",0),h.add(Ti(.55,.68,.27,.06),"#e5563f",1).add(Yt(.55,.68,.22),ve,1).add([...ln([[.55,.68],[.55,.83]],.035),...ln([[.55,.68],[.64,.63]],.035)],nn,2,{edge:0}).add([...Yt(.36,.92,.09),...Yt(.74,.92,.09)],"#e5563f",0)},3);l.inner.position.set(-.5,1,0),l.inner.scale.x=-1,l.inner.rotation.z=-.25;let o=[],c=n.map((h,d)=>{let u=-2.6+d*.578,f=d?String(26+d>30?d-4:26+d):"!";return t.flat.add(rt(u-.2,-.82,.4,.4,.05),"#cbd7f0",1).add(Le(f,u,-.7,.18),"#233a78",2,{edge:0,thick:.004}),d&&(o[d]=t.strip(u,-.82,.045,m=>m.add(rt(-.2,0,.4,.4,.05),e.today,0).add(Le(f,0,.12,.18),ve,1,{edge:0,thick:.004}))),h&&{i:d,cuts:Object.fromEntries((d?["today","soon","later","done"]:["late"]).map(m=>[m,t.flap(u,-.36,S=>S.add(oi(0,.09,h-.1,.095,!0),e[m],0),{from:.4+d*.03})]))}}).filter(Boolean);return i.tab=t.strip(1.62,-2.1,-.02,h=>h.add(rt(-.36,-.42,.72,1.26,.07),M0,0,{thick:.014}).add(Le("PULL",0,-.26,.19),ve,.7,{edge:0,thick:.004}).add($e([-.07,-.31],[0,-.38],[.07,-.31]),ve,.7,{edge:0,thick:.004})),i.today=o,i.clock=l,i.wave=a,i.bones=c,i.skeleton=s,t}function ux(i){let t=new ai("#ffb35c");t.print(l=>{l.add(rt(-2.9,-1.9,5.8,3.75,.1),"#ffc67f",0),l.add(rt(-1.45,-1.5,2.55,.92,.09),"#f4eee9",1);for(let o=0;o<4;o++)for(let c=0;c<11-(o===3?6:0);c++){let h=o===3&&c===2;l.add(rt(-1.37+(c+(o===3&&c>2?4:0))*.22,-.8-o*.205,h?1.05:.185,.165,.03),Qe()>.93?"#ff6f4e":ve,2)}l.add(Yt(1.62,-1.05,.21,.32),"#f4eee9",1).add(rt(1.6,-.92,.04,.12,.02),"#c9b8ac",2)});let e=t.vfold(.75,86,1,l=>{l.add(rt(-.5,-.12,1,.5),"#e4d8d0",-2).add(rt(-1.9,.26,3.8,2.3,.12),"#f4eee9",0,{thick:.05}).add(rt(-1.8,.42,3.6,2.04,.05),"#5b3f8f",2.4);let o=(h,d,u)=>l.add([{pts:[[-1.8,.42],[1.8,.42],...h],holes:[]}],d,u);l.add(Yt(-.75,1.55,.42),"#ffd36e",3.4);let c=(h,d,u,f)=>[...Array(25)].map((m,S)=>{let g=1.8-S*.15;return[g,h+Math.sin(g*u+f)*d]});o(c(1.42,.16,1.7,.4),"#d9527c",4.4),o(c(1.1,.18,2.1,2.2),"#f07a5a",5.4),o(c(.76,.12,2.6,4),"#7a2f63",6.4),l.add(rt(-1.8,2.27,3.6,.19,.03),"#fdf3ec",7.4),l.add([...Yt(-1.68,2.365,.045),...rt(-1.52,2.34,.26,.05,.02),...rt(-1.18,2.34,.2,.05,.02),...rt(-.9,2.34,.22,.05,.02),...rt(1.42,2.34,.28,.05,.02),...Yt(1.3,2.365,.035)],"#5b3f8f",8.4,{edge:0}),l.add(rt(.42,2.285,.42,.16,.07),"#ff6f4e",8.4)}),n=["Fix the bug","Write the test","Read the diff","Take a break"],s=t.on(e[1],l=>l.add(rt(.1,.72,1.5,1.5,.09),"#fdf3ec",0).add($e([.55,2.2],[.71,2.2],[.63,2.29]),"#fdf3ec",0),12),r=n.map((l,o)=>{let c=1.87-o*.345,h=t.on(e[1],u=>u.add(rt(-.68,-.13,1.36,.28,.07),["#f07a5a","#d9527c","#8a5bb5","#5b3f8f"][o],0).add(Ti(-.52,.01,.075,.022),ve,1,{edge:0}).add(Le(l,-.38,-.05,.118,0),ve,1,{edge:0,thick:.006}),13.4),d=t.on(e[1],u=>u.add(ln([[-.58,.02],[-.53,-.04],[-.43,.09]],.045),ve,0).add(rt(-.4,0,.92,.018),ve,0,{edge:0}),15.4);for(let u of[h,d])u.inner.position.set(.85,c,0);return d.inner.visible=!1,{row:h,tick:d}}),a=[0,1,2,3,4].map(l=>{let o=t.on(e[1],c=>c.add(Le(String(l),.63,2.318,.125),ve,0,{edge:0,thick:.006}),9.6);return o.inner.visible=l===4,o});return t.flap(-2.45,-.15,l=>{l.add(Ti(.27,.27,.17,.06),"#5b3f8f",0).add(rt(-.26,0,.52,.56,.05),"#5b3f8f",1).add(rt(-.26,.3,.52,.1),"#ffd36e",2);for(let[o,c]of[[-.12,.2],[.05,.3]])l.add(ln([...Array(8)].map((h,d)=>[o+Math.sin(d*.9)*.03,.64+d/7*c]),.035),ve,0)}),t.flap(2.4,.05,l=>{l.add($e([-.2,0],[.2,0],[.26,.38],[-.26,.38]),"#d9527c",1);for(let[o,c]of[[.7,.55],[1.1,.75],[1.57,.85],[2.05,.75],[2.5,.52]])l.add(Fs(0,.34,c,.085,o),o===1.57?"#1d6f6a":"#2f9e83",0)}),Object.assign(i,{rows:r,digits:a,panel:s}),t}var Kc=[["pipx",3,-2.5,.2,.74,1.3,"#e5563f"],["rust-url",1,-1.72,.55,.6,1.62,"#3a7bd5"],["trybuild",1,-1.05,.05,.62,1.02,"#f0a63a"],["delta",1,-.42,.62,.5,1.45,"#d9527c"],["openchamber",2,.5,.15,.84,1.18,"#2f9e83"],["mermaid",1,1.22,.6,.6,1.7,"#f58ca8"],["zip2",1,1.85,.1,.52,.98,"#7fa3df"],["waveform",4,2.5,.5,.76,1.4,"#ef8a4c"],["dill",1,-1.9,-1,.56,.72,"#7ec9a8"],["skill-scanner",1,1.75,-1.05,.86,.76,"#a77bd0"],["fallow",1,-.95,-1.35,.54,.7,"#e2b04a"],["compiler-explorer",1,.82,-1.35,.92,.74,"#5fb3c9"],["insta",1,-2.35,-1.72,.54,.72,"#e88f7a"]];function dx(i){let t=new ai("#2a3a70"),e="#ffd773";t.print(r=>{r.add(rt(-3,-.62,6,.5),"#1b2750",0);for(let a=0;a<12;a++)r.add(rt(-2.9+a*.5,-.39,.26,.035),"#ffd773",1,{edge:0});r.add(rt(-.25,-2.05,.5,1.43),"#1b2750",0);for(let a=0;a<4;a++)r.add(rt(-.09,-1.95+a*.36,.035,.2),"#ffd773",1,{edge:0});for(let a=0;a<5;a++)r.add(rt(.33+a*.1,-.6,.055,.46),"#dfe6f7",1,{edge:0});r.add([...rt(-2.95,-1.95,2.55,1.2,.1),...rt(.4,-1.95,2.55,1.2,.1)],"#2f5a78",0)}),t.vfold(1.5,76,1,r=>{r.add([{pts:[[-2.7,-.12],[2.7,-.12],[2.7,.9],[2.1,1.35],[1.5,1],[.7,1.75],[0,1.25],[-.8,1.7],[-1.5,1.05],[-2.2,1.5],[-2.7,1]],holes:[]}],"#1d2b5c",0),r.add(Yt(-1.15,2.05,.34),"#fff1c4",-1,{glow:.75}).add([...Yt(-1.25,2.12,.07),...Yt(-1.02,1.97,.05),...Yt(-1.08,2.2,.035)],"#ecd9a0",0,{edge:0,glow:.6}).add(rt(-1.165,1.3,.03,.5),"#3a4d8f",-1);for(let[a,l,o]of[[.75,2.2,.09],[1.75,1.95,.065],[-2.25,2.1,.07]])r.add([{pts:[...Array(10)].map((c,h)=>{let d=h*Math.PI/5+Math.PI/2,u=h%2?o*.45:o;return[a+Math.cos(d)*u,l+Math.sin(d)*u]}),holes:[]}],"#fff1c4",0,{glow:.8}).add(rt(a-.008,l-.8,.016,.74),"#3a4d8f",-1)});let n=[],s=Kc.map(([r,a,l,o,c,h,d],u)=>{let f,m=t.flap(l,o,S=>{let g=c/2,_=Math.min(.15,(c-.17)/Qc(r)),b=u%4;S.add(rt(-g,0,c,h),d,0),b===0?S.add($e([-g-.06,h-.02],[g+.06,h-.02],[0,h+.36]),"#f3e4d3",1):b===1?S.add([...rt(-g-.04,h-.04,c+.08,.09),...rt(-.02,h,.035,.34)],"#f3e4d3",1).add(Yt(0,h+.36,.04),"#ff6f4e",2,{glow:.8}):b===2?S.add([...rt(-g-.04,h-.04,c+.08,.1),...[0,1,2,3].flatMap(p=>rt(-g+p*c/3.6,h+.05,c/7,.1))],"#f3e4d3",1):S.add(Yt(0,h-.02,g*.92,g*.75,0,180),"#f3e4d3",1),S.add(rt(-g+.03,h-.34,c-.06,.23,.03),ve,1).add(Le(r,0,h-.27,_),nn,2,{edge:0,thick:.006});let w=c>.7?3:2,E=Math.max(1,Math.floor((h-.72)/.27)),A=[];for(let p=0;p<E;p++)for(let y=0;y<w;y++)A.push([-g+c*(y+.5)/w-.07+(h<.8?(y?.035:-.035)*(w===2):0),h-(h<.8?.56:.6)-p*.27]);let T=new Set([...Array(a)].map((p,y)=>(y*2+u+Math.floor(y*2/A.length))%A.length));S.add(A.flatMap(([p,y])=>rt(p,y,.14,.17)),"#1b2750",1,{edge:.2}),f=A.filter((p,y)=>T.has(y)),S.add(rt(-.06,0,.12,h<.8?.2:.25,.02),"#7d4630",2)},{from:.3+u%5*.06});for(let[S,g]of f)n.push(t.on(m,_=>_.add(rt(S,g,.14,.17),e,.5,{glow:1,edge:.2})));return m.name=r,m});for(let[r,a,l]of[[-2.6,-1.35,1],[1.42,-1.75,.6],[2.6,-1.4,1.05],[-1.42,-1.05,.6],[2.95,-.05,.8],[-2.98,0,.9]])t.flap(r,a,o=>o.add(rt(-.03,0,.06,.24*l),"#6b4632",0).add($e([-.24*l,.16*l],[.24*l,.16*l],[0,.6*l]),"#2f8f78",1).add($e([-.18*l,.38*l],[.18*l,.38*l],[0,.76*l]),"#49ad92",2));return i.houses=s,i.lights=n,t}function fx(i){let t=new ai("#e2a35f");t.print(n=>{for(let r=0;r<9;r++)n.add(rt(-3.05,-2.08+r*.465,6.1,.225),r%2?"#dc9a54":"#e8ad6c",0,{edge:0,thick:.004});(r=>n.add(r,ve,1,{edge:0,thick:.005}))(Ti(0,.62,2.45,.05,2.2).map(r=>({pts:r.pts.map(([a,l])=>[a,Math.min(1.7,l)]),holes:r.holes.map(a=>a.map(([l,o])=>[l,Math.min(1.65,o)]))}))),n.add(rt(-.72,-.35,1.44,2.05),"#c93f35",1,{edge:0,thick:.005}),n.add([...rt(-.75,-.38,.05,2.1),...rt(.7,-.38,.05,2.1),...rt(-.75,-.38,1.5,.05),...zr(0,-.36,.7,.05,180,360)],ve,2,{edge:0,thick:.005})}),t.vfold(1.5,80,1,n=>n.add(rt(-2.5,-.12,5,.62),"#174f58",2)),i.crowd=t.vfold(1.55,80,1,n=>{let s=["#8d5a3b","#c98d5e","#e8b98f","#5f3b28"],r=["#2b57a5","#f6b93b","#2f9e83","#d9527c",ve];for(let a=1;a>=0;a--)for(let l=0;l<11;l++){let o=-2.25+l*.45+(a?.2:0),c=.55+a*.42+Qe()*.09;o>2.35||(n.add(rt(o-.18,c-.5,.36,.42,.12),r[(l*2+a)%5],a?-2:0).add(Yt(o,c+.06,.135),s[(l*3+a)%4],a?-1:1).add(Yt(o,c+.09,.142,.13,0,180),nn,a?0:2,{edge:.1}),(l+a)%3===0&&n.add([...ln([[o-.15,c-.15],[o-.25,c+.25]],.075),...ln([[o+.15,c-.15],[o+.25,c+.25]],.075)],s[(l*3+a)%4],a?-1:1))}}),i.hoop=t.vfold(.95,87,1,n=>{n.add(rt(-.1,-.12,.2,1.5),nn,0).add(rt(-.82,1.18,1.64,1.12,.06),ve,1,{thick:.04}),n.add([{pts:rt(-.72,1.28,1.44,.92)[0].pts,holes:[rt(-.67,1.33,1.34,.82)[0].pts]},{pts:rt(-.3,1.42,.6,.46)[0].pts,holes:[rt(-.25,1.47,.5,.36)[0].pts]}],"#c93f35",3,{edge:0})}),t.float(1.36,n=>n.add(Ti(0,.52,.31,.055),"#ee6a2c",0,{thick:.04}).add(rt(-.07,.8,.14,.16),"#ee6a2c",0,{thick:.04})),t.flap(-2.3,.45,n=>{n.add([...rt(-.42,0,.07,.75),...rt(.35,0,.07,.75)],nn,0).add(rt(-.6,.6,1.2,.86,.06),"#174f58",1).add(Le("SHOTS",0,1.22,.15),"#ffd36e",2,{edge:0,thick:.006}).add([...rt(-.48,.7,.44,.44,.03),...rt(.04,.7,.44,.44,.03)],nn,2)});let e=n=>[...Array(10)].map((s,r)=>{let a=t.flap(-2.3+n,.45,l=>l.add(Le(String(r),0,.8,.32),"#ffb35c",3,{edge:0,glow:.4}));return a.mesh.visible=r===0,a});return i.score=[e(-.26),e(.26)],t.flap(2.35,.3,n=>{n.add(rt(-.03,0,.06,.5),nn,0).add([{pts:[[-.36,.4],[.36,.4],[.33,1],[.4,1.3],[.2,1.38],[.1,1.24],[-.1,1.24],[-.2,1.38],[-.4,1.3],[-.33,1]],holes:[]}],"#2b57a5",1).add(Le("C",0,.62,.42),"#ffd36e",2).add([...rt(-.35,.44,.7,.05)],"#ffd36e",2)}),t}function px(i){let t=new ai("#c93f35");return t.print(e=>{for(let n=0;n<34;n++){let s=-2.8+n%9*.7,r=-1.75+Math.floor(n/9)*1.12+n%2*.4;r<1.9&&e.add(bn(rt(-.09,-.02,.18,.045,.02),s,r,1,n*1.1),n%3?"#e0594b":"#f6b93b",0,{edge:.1})}}),i.envelope=t.vfold(.75,78,1,e=>{e.add(rt(-1.5,-.1,3,2.55,.03),ve,0),e.add([...Le("HIRE",-.09,1.96,.34,1),...Le("THE",.09,1.96,.34,0)],nn,1,{edge:0,thick:.01}).add(Le("INTERN",0,1.42,.56),"#c93f35",1,{edge:0,thick:.016})}),t.vfold(.25,78,1,e=>{e.add([{pts:[[-1.85,-.12],[1.85,-.12],[1.85,1.35],[0,.55],[-1.85,1.35]],holes:[]}],"#f7a1b5",0),e.add([{pts:[[-1.85,-.12],[1.85,-.12],[0,.85]],holes:[]}],"#fbc3cf",1).add([{pts:[[-.27,.46],...Yt(0,.5,.27,.27,0,360,22)[0].pts],holes:[]}],"#f6b93b",3).add(Le("A",0,.36,.3),"#a83232",4)}),t.flap(-2.45,-.55,e=>{e.add(rt(-.05,0,.1,.62),nn,0).add([...rt(-.34,.55,.68,.42),...Yt(0,.96,.34,.26,0,180)],"#2b57a5",1).add(rt(-.2,.82,.4,.07,.02),nn,2,{edge:0}).add([...rt(.36,.72,.05,.42),...rt(.36,1,.24,.16)],"#f6b93b",2)}),t.flap(2.4,-.5,e=>{for(let[n,s,r]of[[-.2,.62,"#f6b93b"],[.05,.88,"#fbc3cf"],[.28,.55,"#f6b93b"]]){e.add(ln([[0,0],[n*.5,s*.5],[n,s]],.04),"#1d6f6a",0);for(let a=0;a<6;a++)e.add(Yt(n+Math.cos(a*1.05)*.09,s+Math.sin(a*1.05)*.09,.07),r,1);e.add(Yt(n,s,.06),ve,2)}}),t}function w0(){let i={};return{extra:i,spreads:[cx(i),hx(i),ux(i),dx(i),fx(i),px(i)]}}var ye,Yi,jc,ll,qi=!1;function mx(){ye=new AudioContext,Yi=ye.createGain(),Yi.gain.value=0,Yi.connect(ye.destination),jc=ye.createBuffer(1,ye.sampleRate,ye.sampleRate);let i=jc.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;let t=ye.createBuffer(2,ye.sampleRate*2,ye.sampleRate);for(let[n,s,r,a]of[[0,4300,.1,1],[1,3900,.9,.5]]){let l=t.getChannelData(n);for(let o=0;o<5;o++)for(let c=0,h=ye.sampleRate*.03,d=Math.floor((r+o*.055)*ye.sampleRate);c<h;c++)l[d+c]=Math.sin(c/ye.sampleRate*s*6.283)*Math.sin(c/h*Math.PI)*a}let e=ye.createBufferSource();e.buffer=t,e.loop=!0,ll=ye.createGain(),ll.gain.value=0,e.connect(ll).connect(Yi),e.start()}function Ai(i,t,e,n=e,{q:s=.8,wait:r=0,rough:a=0}={}){if(!qi)return;let l=ye.currentTime+r,o=i/1e3,c=ye.createBufferSource(),h=ye.createBiquadFilter(),d=ye.createGain();c.buffer=jc,c.loop=!0,h.type="bandpass",h.Q.value=s,h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(n,l+o),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(t,l+o*.25);for(let u=0;u<a;u++)d.gain.linearRampToValueAtTime(t*(.25+Math.random()*.75),l+o*(.25+.5*(u+1)/a));d.gain.exponentialRampToValueAtTime(1e-4,l+o),c.connect(h).connect(d).connect(Yi),c.start(l,Math.random()),c.stop(l+o+.02)}function th(i,t,e,n){if(!qi)return;let s=ye.currentTime,r=i/1e3,a=ye.createOscillator(),l=ye.createGain();a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(n,s+r),l.gain.setValueAtTime(t,s),l.gain.exponentialRampToValueAtTime(1e-4,s+r),a.connect(l).connect(Yi),a.start(s),a.stop(s+r+.02)}function L0(){return ye||mx(),qi=!qi,ye.resume(),Yi.gain.setTargetAtTime(qi?.7:0,ye.currentTime,.05),qi&&eh(),qi}function eh(){Ai(520,.32,1400,3600,{rough:9}),Ai(160,.2,500,300,{wait:.42})}function cl(){Ai(70,.35,1900,900),th(90,.18,210,120)}function nh(){Ai(25,.5,3200),th(40,.2,320,200)}function R0(){Ai(900,.12,300,900,{q:.5})}function ih(){Ai(420,.16,500,1500)}function C0(){Ai(260,.4,5200,2600,{rough:5})}function sh(){th(150,.7,150,62),Ai(40,.12,900)}var A0=!1;function I0(i){ye&&i!==A0&&(A0=i,ll.gain.setTargetAtTime(i?.05:0,ye.currentTime,.6))}var je=i=>document.querySelector(i),Li=i=>[...document.querySelectorAll(i)],Ke=document.documentElement,fe=je("canvas"),_n=Li("main > section"),Zi=matchMedia("(prefers-reduced-motion: reduce)").matches,Ae=(i,t,e)=>Math.min(e,Math.max(t,i)),Ue=(i,t,e)=>i+(t-i)*e,sn=i=>i*i*(3-2*i),hl=["#ff7f5c","#f6b93b","#8cc8ec","#5f3f9c","#0f1838","#16736a","#f7a1b5"].map(i=>new Vt(i)),_x=[0,0,0,1,1,1,0],P0={key:.98,sky:.56,fill:.14,tint:new Vt("#ffffff")},rh={key:0,sky:.13,fill:.045,tint:new Vt("#8fa2ff")},D0={key:.36,sky:.36,fill:.13,tint:new Vt("#b9c8ff")},ah=[{at:[-1.95,.5,2.05],to:[.25,.68,-.3],fov:62},{at:[.45,.34,2.4],to:[0,1,0],fov:62},{at:[-.35,.5,2.6],to:[.05,1.05,0],fov:58},{at:[.1,.3,1.95],to:[0,.95,-.4],fov:62},{at:[.3,.42,2],to:[0,1,-.6],fov:58},{at:[-1.6,.35,1.95],to:[.15,1.05,-.2],fov:60}];function xx(){let i=x0(fe,{small:innerWidth<760}),{camera:t,mood:e}=i,{spreads:n,extra:s}=w0(),r=v0(n,E0()),a=T0();i.scene.add(r.root,...a);let l=2,o=!0,c={w:1,h:1};function h(){o=!matchMedia("(max-width: 59.99rem)").matches;let x=innerWidth,R=fe.clientHeight,z=c.w>1&&c.w!==x,X=F(),k=Math.min(l,devicePixelRatio,Math.sqrt(4e6/(x*R))),K=o?_n[0].getBoundingClientRect().right+24:0;(c.w!==x||c.h!==R||c.dpr!==k)&&i.size(x,R,k),c={w:x,h:R,dpr:k,left:K,free:x-K,book:o||!Ke.classList.contains("inside")?R:R*.44},w(),V(),z&&!y&&(W(),scrollTo(0,_[X]),p=X)}let d=new N,u=new N,f=new N,m={in:0,full:0,x:0,y:0,tx:0,ty:0},S={x:.3,y:.1,tx:.3,ty:.1};function g(x){let R=x-Math.floor(x),z=1-sn(Ae(x,0,1)),X=Math.tan(13*Math.PI/180),k=2*X,St=Math.max(7.35*c.book/(k*c.free),(o?5.7:5.3)/k)*Ue(1,.92,z),vt=Math.sin(R*Math.PI)*.1-z*.32;d.set(Math.sin(vt)*.8,Ue(.6,.8,z),Math.cos(vt)*.8).normalize(),t.position.copy(d).multiplyScalar(St),t.position.y+=Ue(.78,.1,z),u.set(0,Ue(.78,.1,z),0);let Ft=m.in,It=ah[Ae(Math.round(x),1,ah.length)-1],Jt=1-m.full,_e=X*c.h/c.book;if(Ft){let me=c.h>c.w*1.1,pe=m.x*-.62,Fe=m.y*.3;d.set(...It.at),d.x+=m.x*.3,d.y+=m.y*.12,f.set(...It.to).sub(d);let Dt=Math.hypot(f.x,f.z),Oe=Math.atan2(f.x,-f.z)-pe,le=Math.atan2(f.y,Dt)+Fe;f.set(Math.sin(Oe)*Math.cos(le),Math.sin(le),-Math.cos(Oe)*Math.cos(le)).multiplyScalar(3).add(d),t.position.lerp(d,Ft),u.lerp(f,Ft),_e=Ue(_e,Math.tan((me?It.fov+14:It.fov)/2*Math.PI/180),Ft)}t.fov=2*Math.atan(_e)*180/Math.PI,t.near=.04**Ft,i.lens.r=Ft>.99?.02:0,i.shift(c.left/2*Jt,o?0:(c.book*.02-(c.h-c.book)/2)*Jt),t.lookAt(u),t.updateMatrixWorld()}let _=[],b=innerHeight,w=()=>{_=_n.map(x=>x.offsetTop),b=parseFloat(getComputedStyle(_n[0]).minHeight)||innerHeight},E=x=>_[x+1]-b,A=x=>{let R=0;for(let z=0;z<_.length-1&&x>E(z);z++)R=z+Math.min(1,(x-E(z))/b);return R},T=x=>{let R=Math.min(_.length-2,Math.floor(x));return x===R?_[R]:E(R)+(x-R)*b},p=0,y=null,P=null,C=!0,O=0,V=()=>{C=!0},F=()=>P?.i??Math.round(p);function Q(x,R=1150,z){x=Ae(x,0,_n.length-1);let X=scrollY,k=z??_[x];if(Ke.style.scrollSnapType="none",Zi){scrollTo(0,k),Ke.style.scrollSnapType="";return}P={i:x,a:X,b:k,t0:performance.now(),ms:R}}let W=()=>{P&&(P=null,Ke.style.scrollSnapType="")};addEventListener("wheel",W,{passive:!0}),addEventListener("touchstart",W,{passive:!0}),addEventListener("scroll",V,{passive:!0});let J=new Set,B=(x,R,z)=>{let X={t0:performance.now(),ms:Zi?1:x,step:R,done:z};return J.add(X),V(),X},tt=(x,R)=>{let z=x.index?x.toNonIndexed():x,X=z.attributes.position.count,k=new Vt(R),K=new Float32Array(X*3);for(let vt=0;vt<X;vt++)k.toArray(K,vt*3);z.setAttribute("color",new ze(K,3)),z.setAttribute("glow",new ze(new Float32Array(X),1)),z.deleteAttribute("uv"),z.computeVertexNormals();let St=new He(z,Xc());return St.castShadow=St.receiveShadow=!0,St},H=new Ce,et=.21;H.add(tt(new mr(et,7),"#f08a3c"));for(let[x,R,z,X]of[[et,0,0,0],[et,0,Math.PI/2,0],[et*.8,et*.6,0,Math.PI/2],[et*.8,-et*.6,0,Math.PI/2]]){let k=new gr(x,.0075,6,48).rotateY(z).rotateX(X).translate(0,R,0);H.add(tt(k,"#1d2440"))}H.rotation.set(.5,.4,.3);let mt=H.rotation.x,At=new N(.75,.2,1.35),Xt=new N(0,1.4,-.52);H.position.copy(At),n[4].group.add(H);let $=(...x)=>{let R=new Ve;return R.setAttribute("position",new Ee(x.flat(),3)),R},Mt=[.62,0,0],wt=[-.42,0,0],Bt=[-.42,-.2,0],ut=new Ce;ut.add(tt($(Mt,wt,[-.5,.09,.42],Mt,[-.5,.09,-.42],wt),"#fffdf8"),tt($(Mt,wt,[-.42,.04,.09],Mt,Bt,wt,Mt,wt,Bt),"#d9e4f7"));let pt=new N(.95,.23,1.3);ut.position.copy(pt),ut.rotation.set(0,.5,.12),n[5].group.add(ut);let Ot=!1,Pt=0,Kt=0,se=x=>s.score.forEach((R,z)=>R.forEach((X,k)=>{X.mesh.visible=k===Math.floor(x/(z?1:10))%10}));function it(){if(Ot)return;Ot=!0,ih();let x=Kt++%4!==2,R=H.position.clone(),z=Xt.clone().add(new N(x?0:.3,.12,x?0:.12)),X=x?new N(.05,.2,-.35):new N(1.5,.2,.7);B(900,k=>{H.position.lerpVectors(R,z,k),H.position.y+=Math.sin(k*Math.PI)*1.15,H.rotation.x=mt-k*7},()=>{x&&(Pt++,se(Math.min(99,Pt)),B(900,K=>{for(let St of s.crowd)St.lift=Math.abs(Math.sin(K*Math.PI*3))*.16*(1-K)},()=>{for(let K of s.crowd)K.lift=0}));let k=H.position.clone();x?C0():sh(),B(420,K=>{H.position.lerpVectors(k,X,K),H.position.y=Ue(k.y,X.y,K*K)+(x?0:Math.sin(K*Math.PI)*.3)},()=>sh()||B(1100,K=>{H.position.lerpVectors(X,At,sn(K)),H.position.y=.2+Math.abs(Math.sin(K*Math.PI*3))*.5*(1-K)**1.5,H.rotation.x=mt-7+K*7},()=>{Ot=!1}))})}let gt=new Es([[.95,.23,1.3],[2.3,.9,.9],[2.7,1.9,-.9],[.4,3,-1.7],[-2.5,2.2,-.6],[-2.2,1.2,1.4],[-.4,.5,1.7]].map(x=>new N(...x)),!0,"centripetal"),ct=new N;function Rt(){if(Ot)return;Ot=!0,ih();let x=ut.quaternion.clone(),R=new rn,z=new N(1,0,0);B(3e3,X=>{let k=sn(X);gt.getPointAt(k%1,ut.position),gt.getTangentAt(k%1,ct),R.setFromUnitVectors(z,ct);let K=Math.min(1,X*8,(1-X)*8);ut.quaternion.slerpQuaternions(x,R,K)},()=>{ut.position.copy(pt),ut.quaternion.copy(x),Ot=!1})}let yt=4;function Ht(x){cl();let R=!x.tick.inner.visible;x.tick.inner.visible=R,yt+=R?-1:1,s.digits.forEach((z,X)=>{z.inner.visible=X===yt}),B(260,z=>{x.row.inner.position.z=Math.sin(z*Math.PI)*-.05,x.row.inner.scale.setScalar(1-Math.sin(z*Math.PI)*.05)}),yt===0&&B(1500,z=>{s.rows.forEach((X,k)=>{let K=Ae(z*2-k*.18,0,1);X.row.inner.rotation.z=X.tick.inner.rotation.z=Math.sin(K*Math.PI*3)*.05*(1-K)})})}let Nt=.07,jt=s.today.length-2,qt=-1,ne=0,U=!1;function Me(x){ne=Ae(x,0,jt),s.tab.pull=-ne*Nt,V();let R=Math.round(ne);if(R===qt)return;let z=R>qt&&qt>=0;qt>=0&&nh(),qt=R,s.today.forEach((X,k)=>{X.mesh.visible=k===qt+1});for(let X of s.bones){let k=X.i-qt-1,K=X.i?k<0?"done":k===0?"today":k<3?"soon":"later":"late";for(let Ft in X.cuts)X.cuts[Ft].mesh.visible=Ft===K;if(X.now=X.cuts[K],!X.i)continue;let St=X.up??1,vt=k<0?0:1;J.delete(X.act),St!==vt&&(X.act=B(420,Ft=>{X.up=Ue(St,vt,sn(Ft));for(let It in X.cuts)X.cuts[It].up=X.up})),z&&k===1&&B(900,Ft=>{s.clock.inner.rotation.z=-.25+Math.sin(Ft*Math.PI*10)*.1*(1-Ft)})}}let ee=null,he=x=>{let R=ne;J.delete(ee),ee=B(x<R-1?900:380,z=>Me(Ue(R,x,sn(z))))},_t=()=>he(qt<jt?qt+1:0);Me(0),je("[data-pull]").addEventListener("click",_t);let ue=i.sun.clone(),zt=new Vt("#ffb27a"),kt=0,L=null,v=x=>{kt=x,s.wheel.turn=x,V()},G=()=>{let x=kt;J.delete(L),L=B(1100,R=>v(x+sn(R)*Math.PI/3))};je("[data-spin]").addEventListener("click",G);function ot(){let x=sn(Ae((1-Math.abs(p-1))/.7,0,1)),R=Math.atan2(Math.sin(kt),Math.cos(kt))*x,z=(1-Math.cos(R))/2,X=Ue(ue.y,.42,z),k=Math.sqrt(1-X*X)/Math.hypot(ue.x,ue.z),K=Math.cos(R),St=Math.sin(R);i.sun.set((ue.x*K+ue.z*St)*k,X,(ue.z*K-ue.x*St)*k);let vt=sn(Ae(.5-i.sun.z*.87,0,1))*x*(1-hn);e.tint.lerp(zt,vt*.75),e.fill+=vt*.42,e.sky+=vt*.16}let nt=()=>cl()||B(1500,x=>{s.wave.inner.rotation.z=.35+Math.sin(x*Math.PI*6)*.28*Math.sin(x*Math.PI)}),xt=(x,R=.16)=>cl()||B(520,z=>{x.lift=Math.sin(z*Math.PI)*R},()=>{x.lift=0});function bt(x){xt(x),Li(".merged .lit").forEach(k=>k.classList.remove("lit"));let R=je(`[data-house="${x.name}"]`);if(R.classList.add("lit"),oe)return Os(R);let z=scrollY+R.getBoundingClientRect().top-(o?innerHeight*.4:fe.clientHeight+24),X=Ae(z,_[4],Math.max(_[4],E(4)));Math.abs(X-scrollY)>8&&(Ke.style.scrollSnapType="none",P={i:4,a:scrollY,b:X,t0:performance.now(),ms:Zi?1:500})}let j=[[],[],[],[],[],[]],Y=(x,R,z)=>R&&R.traverse(X=>{X.isMesh&&(X.userData.tap=z,j[x].push(X))});n[1].pieces.forEach(x=>{(x.mesh.isGroup||x.skeleton)&&Y(1,x.mesh,nt)}),s.skeleton.forEach(x=>Y(1,x.mesh,nt)),s.bones.forEach(x=>Object.values(x.cuts).forEach(R=>Y(1,R.mesh,()=>xt(x.now,.3)))),Y(1,s.tab.mesh,_t),Y(0,s.wheel.mesh,G),s.rows.forEach(x=>Y(2,x.row.mesh,()=>Ht(x))),s.houses.forEach(x=>Y(3,x.mesh,()=>bt(x))),Y(4,H,it),Y(4,s.hoop[0].mesh,it),Y(4,s.hoop[1].mesh,it),Y(5,ut,Rt),s.envelope.forEach(x=>Y(5,x.mesh,Rt));let dt=new Er,Ct=new ft,I=new ft;function Z(x){let R=fe.getBoundingClientRect();Ct.set((x.clientX-R.left)/R.width*2-1,1-(x.clientY-R.top)/R.height*2),dt.setFromCamera(Ct,t);let z=Math.round(p);if(Math.abs(p-z)>.12)return null;if(z===0)return dt.intersectObject(r.leaves[0].f,!0).length?{userData:{tap:()=>Q(1)}}:null;let X=()=>dt.intersectObjects(j[z-1],!1)[0]?.object,k=X();if(k||x.type==="pointermove")return k;let K=Ct.x,St=Ct.y,vt=x.pointerType==="mouse"?8:20;for(let Ft=0;Ft<8;Ft++){let It=Ft*Math.PI/4;Ct.set(K+Math.cos(It)*vt*2/R.width,St+Math.sin(It)*vt*2/R.height),dt.setFromCamera(Ct,t);let Jt=X();if(Jt)return Jt}}let at=x=>{let R=fe.getBoundingClientRect();S.tx=(x.clientX-R.left)/R.width*2-1,S.ty=1-(x.clientY-R.top)/R.height*2,(oe||Ie)&&V()},lt=null,ht=null,Et=(x,R)=>{x.stopImmediatePropagation(),W(),ht=R,fe.setPointerCapture(x.pointerId),fe.classList.add("held")};fe.addEventListener("pointerdown",x=>{if(at(x),x.button||!x.isPrimary)return;let R=!oe&&Z(x);if(R&&R===s.wheel.mesh){let z=K=>new N(K,.2,2.6).project(t).x,X=fe.getBoundingClientRect(),k=kt;Et(x,{x:x.clientX,px:(z(2.18)-z(1.62))/2*X.width,run:K=>v(k+(K.now.clientX-K.x)/K.px),far:K=>K.now.clientX-K.x,tap:G}),J.delete(L)}if(R&&R===s.tab.mesh){let z=k=>new N(1.62,.2,k).project(t).y,X=fe.getBoundingClientRect();Et(x,{y:x.clientY,v:ne,px:(z(2.1)-z(3.1))/2*X.height*Nt,run:k=>Me(k.v+(k.now.clientY-k.y)/k.px),far:k=>k.now.clientY-k.y,tap:_t,end:()=>he(Math.round(ne))}),J.delete(ee)}oe&&(x.stopImmediatePropagation(),lt={x:x.clientX,y:x.clientY,tx:m.tx,ty:m.ty,moved:!1},fe.setPointerCapture(x.pointerId))}),addEventListener("pointermove",x=>{if(x.isPrimary&&at(x),ht){ht.now=x,Math.abs(ht.far(ht))>5&&(ht.moved=!0),ht.moved&&ht.run(ht);return}if(!oe)return;if(x.pointerType==="mouse"){m.tx=S.tx,m.ty=S.ty,fe.style.cursor=Z(x)?"pointer":"default";return}if(!lt)return;let R=x.clientX-lt.x,z=x.clientY-lt.y;Math.hypot(R,z)>8&&(lt.moved=!0),lt.moved&&(m.tx=Ae(lt.tx-R/c.w*2.2,-1,1),m.ty=Ae(lt.ty+z/c.h*2.2,-1,1))}),fe.addEventListener("pointerup",x=>{let R=lt;lt=null,oe&&R&&!R.moved&&(Os(),Z(x)?.userData.tap?.())}),fe.addEventListener("pointercancel",()=>{lt=null});let Gt=()=>{if(!ht)return;let x=ht;ht=null,fe.classList.remove("held"),x.moved?x.end?.():x.tap()};fe.addEventListener("pointerup",Gt),fe.addEventListener("pointercancel",Gt),fe.addEventListener("touchstart",x=>{ht&&x.preventDefault()},{passive:!1}),fe.addEventListener("pointerdown",x=>{x.button||!x.isPrimary||oe||(W(),y={y0:scrollY,x:x.clientX,y:x.clientY,p,last:x.clientX,v:0,t:performance.now(),moved:!1,id:x.pointerId})}),fe.addEventListener("pointermove",x=>{if(oe||ht||y&&x.pointerId!==y.id)return;if(y&&x.pointerType==="mouse"&&!x.buttons)return st(x);if(!y){x.pointerType==="mouse"&&(fe.style.cursor=Z(x)?"pointer":"grab");return}let R=x.clientX-y.x;if(!y.moved&&Math.abs(R)>7&&Math.abs(R)>Math.abs(x.clientY-y.y)&&(y.moved=!0,fe.setPointerCapture(y.id),fe.classList.add("held"),fe.style.cursor="",Ke.style.scrollSnapType="none"),!y.moved)return;let z=performance.now();y.v=Ue(y.v,(x.clientX-y.last)/Math.max(1,z-y.t),.5),y.last=x.clientX,y.t=z;let X=Math.round(y.p),k=Ae(y.p-R/(Math.min(c.free,1100)*.72),Math.max(0,X-1),Math.min(_n.length-1,X+1));scrollTo(0,T(k)),p=k,V()});let st=x=>{if(!y||x.pointerId!==y.id)return;let R=y;if(y=null,fe.classList.remove("held"),R.moved){let z=Math.round(R.p),X=p-z,k=performance.now()-R.t<100&&Math.abs(R.v)>.45&&Math.sign(-R.v)===Math.sign(X),K=Math.abs(X)>.35||k?z+Math.sign(X):z;Q(K,650,K===z?Ae(R.y0,_[z],Math.max(_[z],E(z))):void 0)}else x.type==="pointerup"&&Z(x)?.userData.tap?.()};fe.addEventListener("pointerup",st),fe.addEventListener("pointercancel",st);let Zt=je("[data-step]"),Ut=je("[data-lamp]"),Tt=je("[data-sound]"),te=je(".note"),oe=!1,Ie=!1,hn=0,Dn=null,Os=x=>{te.textContent="",te.hidden=!x,x&&te.append(...[...x.children].map(R=>R.cloneNode(!0)))};function Qn(x){if(x===oe||x&&F()===0)return;W(),x&&Math.abs(p-F())>.001&&(scrollTo(0,_[F()]),p=F()),oe=x,Ke.classList.remove("dipping"),Os(),R0(),je("main").inert=x,fe.style.cursor="",x&&(Ke.classList.add("inside"),h(),m.x=m.tx=m.y=m.ty=0),Ke.classList.toggle("leaving",!x),Zt.lastElementChild.textContent=x?"Step back":"Step inside",Zt.setAttribute("aria-pressed",x);let R=m.in,z=m.full;Dn&&J.delete(Dn),Dn=B(1500,X=>{let k=sn(sn(X));m.in=Ue(R,+x,k),m.full=Ue(z,+x,k)},()=>{Dn=null,x||(Ke.classList.remove("inside","leaving"),h())})}Zt.addEventListener("click",()=>Qn(!oe)),Ut.addEventListener("click",()=>{Ie=!Ie,Ut.setAttribute("aria-pressed",Ie),Ke.classList.toggle("dark",Ie),nh();let x=hn;B(500,R=>{hn=Ue(x,+Ie,R)})}),Tt.addEventListener("click",()=>{Tt.setAttribute("aria-pressed",L0())});let Ji=Zi||A(scrollY)>0;function Wn(){Ji||oe||p<.12||(Ji=!0,!(p>.6)&&(Ke.classList.add("dipping"),Dn=B(3400,x=>{m.in=m.full=sn(Ae(x/.3,0,1))*(1-sn(Ae((x-.55)/.45,0,1)))*Ae(1-(p-1)*2,0,1),(x>.8||p>1.05)&&Ke.classList.remove("dipping")},()=>{Dn=null})))}let Bs=new N;function Hr(){I.set(S.x,S.y),dt.setFromCamera(I,t);let x=dt.ray,R=Ue((-.3-x.origin.z)/Math.min(-.01,x.direction.z),2.6,m.in);i.torch.target.position.copy(x.origin).addScaledVector(x.direction,R),i.torch.target.position.y=Math.max(0,i.torch.target.position.y),i.torch.position.set(1.5-S.x*.9,1.7,5.2).lerp(Bs.set(.55,.12,.1).applyQuaternion(t.quaternion).add(t.position),m.in),i.torch.angle=Ue(.3,.42,m.in),i.torch.distance=Ue(9,7,m.in)}Li("[data-next]").forEach(x=>x.addEventListener("click",()=>{Qn(!1),Q(F()+1)})),Li("[data-prev]").forEach(x=>x.addEventListener("click",()=>{Qn(!1),Q(F()-1)})),Li('a[href^="#"]').forEach(x=>x.addEventListener("click",R=>{R.preventDefault();let z=_n.findIndex(X=>"#"+X.id===x.hash);history.replaceState(null,"",x.hash),_n[z].tabIndex=-1,_n[z].focus({preventScroll:!0}),Q(z,900+260*Math.abs(z-F()))})),addEventListener("keydown",x=>{if(!(x.repeat||x.altKey||x.metaKey||x.ctrlKey||je("dialog").open)){if(x.key==="Escape")return Qn(!1);x.key.startsWith("Arrow")&&Qn(!1),x.key==="ArrowRight"?Q(F()+1):x.key==="ArrowLeft"&&Q(F()-1)}}),Li("[data-house]").forEach(x=>{let R=s.houses.find(z=>z.name===x.dataset.house);x.addEventListener("pointerenter",z=>{z.pointerType==="mouse"&&!R.lift&&xt(R)})});let Qr=Li("nav a"),Xn=i.bg,Wr=je("[data-prev]"),Xr=je("[data-next]"),li=-1,ci=0;function qr(){!U&&Math.abs(p-2)<.02&&(U=!0,Zi||B(900,x=>{ne||(s.tab.pull=-(Math.sin(x*Math.PI)**2)*.12)})),Math.abs(p-4)>.9?ci!==0&&(ci=0):!ci&&Math.abs(p-4)<.06&&(ci=.01,B(1900,x=>{ci=Math.max(.01,x*s.lights.length)})),s.lights.forEach((x,R)=>{x.inner.visible=R<Math.floor(ci)})}let Yr=new Vt;function zs(){let x=Math.min(hl.length-2,Math.floor(p)),R=p-x,z=sn(Ae((R-.2)/.6,0,1)),X=x===4?1-z:x===3?z:0;Xn.lerpColors(hl[x],hl[x+1],z),hn&&Xn.lerp(Yr.copy(Xn).multiply(rh.tint).multiplyScalar(.2),hn),Ke.style.setProperty("--page",`#${Xn.getHexString()}`);for(let vt of["key","sky","fill"])e[vt]=Ue(Ue(P0[vt],D0[vt],X),rh[vt],hn);e.tint.lerpColors(P0.tint,D0.tint,X).lerp(rh.tint,hn),e.torch=hn*1.25,ot();let k=sn(Ae(p/.7,0,1));for(let vt of a){let{x:Ft,y:It,turn:Jt}=vt.userData;vt.visible=p<.7,vt.position.x=Ft*(1+k*1.6),vt.position.z=It*(1+k*1.6),vt.rotation.y=Jt+k*Math.sign(Ft)*.9}qr(),r.turn(p+O,m.in);for(let vt of n)for(let Ft of vt.pieces)Ft.lift&&(Ft.mesh.matrix.elements[13]+=Ft.lift);let K=vt=>sn(Ae((1-Math.abs(p-vt)-.72)/.28,0,1));H.scale.setScalar(Math.max(.001,K(5))),ut.scale.setScalar(Math.max(.001,K(6))),g(p),hn&&Hr();let St=Ae(Math.round(p),0,_n.length-1);St!==li&&(li=St,Ke.classList.toggle("pale",!!_x[St]),Wr.disabled=Zt.disabled=St===0,Xr.disabled=St===_n.length-1,Qr.forEach(vt=>vt.hash==="#"+_n[St].id?vt.setAttribute("aria-current","true"):vt.removeAttribute("aria-current")),je("meta[name=theme-color]").content=`#${hl[St].getHexString()}`)}let ks=!1;function dl(){ks=!0,dt.setFromCamera(Ct,t),t.getWorldDirection(f);let x=dt.intersectObject(n[Math.round(p)-1].group,!0).find(k=>k.object.visible),{origin:R,direction:z}=dt.ray,X=Math.min(x?.distance??9,z.y<0?R.y/-z.y:9);i.lens.focus.copy(t.position).addScaledVector(f,Ae(X===9?3:X*z.dot(f),.5,5))}let Gs=0,M=0,D=-1;function q(x){requestAnimationFrame(q);let R=Math.min(100,x-Gs);if(Gs=x,P){let k=Ae((x-P.t0)/P.ms,0,1);scrollTo(0,Ue(P.a,P.b,k<.5?4*k**3:1-(-2*k+2)**3/2)),k===1&&W(),C=!0}let z=C;C=!1;for(let[k,K]of[[m,oe],[S,Ie]])for(let St of["x","y"]){let vt=k["t"+St]-k[St];K&&vt&&(k[St]=Math.abs(vt)<.002?k["t"+St]:k[St]+vt*(1-Math.exp(-R/110)),z=!0)}if(!y?.moved){let k=A(scrollY),K=k-p;Math.abs(K)>4e-4?(p=Zi||P?k:p+K*(1-Math.exp(-R/65)),z=!0):K&&(p=k,z=!0),Wn()}let X=Math.floor(p+.5);X!==D&&(D>=0&&eh(),D=X),I0(hn>.5||oe&&D===4);for(let k of[...J]){let K=Ae((x-k.t0)/k.ms,0,1);k.step(K),z=!0,K===1&&(J.delete(k),k.done?.(),C=!0)}z?(zs(),ks=!1):m.in&&!ks&&dl(),M=z&&R>34?M+R:0,M>700&&c.dpr>=1&&(l=c.dpr*.75,M=0,h()),i.frame(z)}se(0),addEventListener("resize",h),fe.addEventListener("webglcontextrestored",V),je("main").addEventListener("focusin",x=>{let R=_n.indexOf(x.target.closest("section"));if(x.target===_n[R]||!x.target.matches(":focus-visible"))return;let z=scrollY+x.target.getBoundingClientRect().top-(o?innerHeight*.4:fe.clientHeight+24);Q(R,500,Ae(z,_[R],Math.max(_[R],E(R))))}),new ResizeObserver(()=>{w(),V()}).observe(je("main")),h(),p=A(scrollY),zs(),document.fonts?.ready.then(h),!Zi&&p===0&&setTimeout(()=>B(1500,x=>{O=p<.01?Math.sin(x*Math.PI)**2*.2:0},()=>{O=0}),700),requestAnimationFrame(q),location.search==="?lab"&&(window.lab={pull:Me,sunTo:v,VIEWS:ah,eye:m,hand:S,wake:V,step:Qn,go:x=>{scrollTo(0,_[x]),p=x,Ji=!0,V()},stage:i,extra:s,ball:H,plane:ut,draw:zs,set p(x){p=x},acts:J,get p(){return p},scrollToPage:Q,taps:j,camera:t,book:r,HOUSES:Kc})}var ul=je("dialog");Li(".photo").forEach(i=>i.addEventListener("click",()=>{let t=i.firstElementChild,e=ul.firstElementChild;e.src=t.dataset.full,e.alt=t.alt,ul.showModal()}));ul.addEventListener("click",()=>ul.close());try{xx()}catch(i){Ke.classList.add("flat"),console.warn("The book needs WebGL, so this is the plain version.",i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
