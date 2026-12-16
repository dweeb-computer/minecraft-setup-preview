var Bc=0,$o=1,zc=2;var ks=1,kc=2,Qi=3,jn=0,Ce=1,Xe=2,mi=0,ji=1,gi=2,Jo=3,Ko=4,Gc=5;var _i=100,Hc=101,Vc=102,Wc=103,Xc=104,qc=200,Yc=201,Zc=202,$c=203,Qo=204,jo=205,Jc=206,Kc=207,Qc=208,jc=209,th=210,eh=211,nh=212,ih=213,sh=214,Nr=0,Ur=1,Fr=2,Vi=3,Or=4,Br=5,zr=6,kr=7,tl=0,rh=1,ah=2,En=0,el=1,nl=2,il=3,sl=4,rl=5,al=6,ol=7;var ll=300,xi=301,ts=302,fa=303,pa=304,Wi=1e3,vn=1001,Gr=1002,pe=1003,oh=1004;var vi=1005;var we=1006,ma=1007;var On=1008;var Qe=1009,cl=1010,hl=1011,es=1012,ga=1013,fn=1014,an=1015,pn=1016,_a=1017,xa=1018,yi=1020,ul=35902,dl=35899,fl=1021,pl=1022,mn=1023,Un=1026,Bn=1027,va=1028,ya=1029,ti=1030,Sa=1031;var Ma=1033,Gs=33776,Hs=33777,Vs=33778,Ws=33779,ba=35840,Aa=35841,Ea=35842,Ta=35843,wa=36196,Ra=37492,Ca=37496,Ia=37488,Pa=37489,Xs=37490,La=37491,Da=37808,Na=37809,Ua=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Ga=37816,Ha=37817,Va=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,$a=36495,Ja=36283,Ka=36284,qs=36285,Qa=36286;var Ms=2300,Hr=2301,Lr=2302,Fo=2303,Oo=2400,Bo=2401,zo=2402;var lh=3200;var ml=0,ch=1,zn="",Ze="srgb",bs="srgb-linear",As="linear",jt="srgb";var Dr=7680;var hh=519,uh=512,dh=513,fh=514,gl=515,ph=516,mh=517,_l=518,xl=519,vl=35044;var yl="300 es",en=2e3,Es=2001;function zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=Ts("canvas");return i.style.display="block",i}var ic={},Xi=null;function ws(...i){let t="THREE."+i.shift();Xi?Xi("log",t,...i):console.log(t,...i)}function _h(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=_h(i);let t="THREE."+i.shift();if(Xi)Xi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=_h(i);let t="THREE."+i.shift();if(Xi)Xi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ys(...i){let t=i.join(" ");t in ic||(ic[t]=!0,Rt(...i))}function xh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vh={[Nr]:Nr,[Fr]:zr,[Or]:Or,[Vi]:Br,[Ur]:Ur,[zr]:Fr,[kr]:kr,[Br]:Vi},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sc=1234567,Gi=Math.PI/180,qi=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Sl(i,t){return(i%t+t)%t}function Gu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function Vu(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function Wu(i,t=1){return t-Math.abs(Sl(i,t*2)-t)}function Xu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function $u(i){return i*(.5-Math.random())}function Ju(i){i!==void 0&&(sc=i);let t=sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(i){return i*Gi}function Qu(i){return i*qi}function ju(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ml(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ed(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ja(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bl(i,t){if(t.constructor===Float32Array)return i;let e=ja(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Al(i,t){if(t.constructor===Float32Array)return i;let e=ja(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nd={DEG2RAD:Gi,RAD2DEG:qi,generateUUID:ei,clamp:qt,euclideanModulo:Sl,mapLinear:Gu,inverseLerp:Hu,lerp:Ss,damp:Vu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:Zu,randFloatSpread:$u,seededRandom:Ju,degToRad:Ku,radToDeg:Qu,isPowerOfTwo:ju,ceilPowerOfTwo:td,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:ed,normalize:Al,denormalize:bl},kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==m||h!==_){let f=l*u+c*m+h*_+d*v;f<0&&(u=-u,m=-m,_=-_,v=-v,f=-f);let p=1-o;if(f<.9995){let S=Math.acos(f),R=Math.sin(S);p=Math.sin(p*S)/R,o=Math.sin(o*S)/R,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,d=d*p+v*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,d=d*p+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*m-c*u,t[e+1]=l*_+h*u+c*d-o*m,t[e+2]=c*_+h*m+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"YZX":this._x=u*h*d+c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d-u*m*_;break;case"XZY":this._x=u*h*d-c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d+u*m*_;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new O,rc=new Sn,Nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],_=n[8],v=s[0],f=s[3],p=s[6],S=s[1],R=s[4],b=s[7],w=s[2],T=s[5],g=s[8];return r[0]=a*v+o*S+l*w,r[3]=a*f+o*R+l*T,r[6]=a*p+o*b+l*g,r[1]=c*v+h*S+d*w,r[4]=c*f+h*R+d*T,r[7]=c*p+h*b+d*g,r[2]=u*v+m*S+_*w,r[5]=u*f+m*R+_*T,r[8]=u*p+m*b+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=e*d+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(t,e)),this}rotate(t){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mo=new Nt,ac=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:As,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ht=id();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bi,Vr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bi===void 0&&(bi=Ts("canvas")),bi.width=t.width,bi.height=t.height;let s=bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sd=0,Yi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var rd=0,_o=new O,Re=class i extends yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=we,a=On,o=mn,l=Qe,c=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ei(),this.name="",this.source=new Yi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=ll;Re.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],_=l[9],v=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(m+1)/2,w=(p+1)/2,T=(h+u)/4,g=(d+v)/4,M=(_+f)/4;return R>b&&R>w?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=T/n,r=g/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((f-_)*(f-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(f-_)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wr=class extends yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Re({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Wr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xr=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,_,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,_,v,f)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,_,v,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=_,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,_=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,_=c*h,v=c*d;e[0]=u+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,_=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,_=o*h,v=o*d;e[0]=l*h,e[4]=_*c-m,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=_*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+_,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,od)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Vn.crossVectors(n,qe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Vn.crossVectors(n,qe)),Vn.normalize(),er.crossVectors(qe,Vn),s[0]=Vn.x,s[4]=er.x,s[8]=qe.x,s[1]=Vn.y,s[5]=er.y,s[9]=qe.y,s[2]=Vn.z,s[6]=er.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],_=n[2],v=n[6],f=n[10],p=n[14],S=n[3],R=n[7],b=n[11],w=n[15],T=s[0],g=s[4],M=s[8],U=s[12],L=s[1],C=s[5],z=s[9],Z=s[13],E=s[2],F=s[6],H=s[10],B=s[14],tt=s[3],W=s[7],j=s[11],et=s[15];return r[0]=a*T+o*L+l*E+c*tt,r[4]=a*g+o*C+l*F+c*W,r[8]=a*M+o*z+l*H+c*j,r[12]=a*U+o*Z+l*B+c*et,r[1]=h*T+d*L+u*E+m*tt,r[5]=h*g+d*C+u*F+m*W,r[9]=h*M+d*z+u*H+m*j,r[13]=h*U+d*Z+u*B+m*et,r[2]=_*T+v*L+f*E+p*tt,r[6]=_*g+v*C+f*F+p*W,r[10]=_*M+v*z+f*H+p*j,r[14]=_*U+v*Z+f*B+p*et,r[3]=S*T+R*L+b*E+w*tt,r[7]=S*g+R*C+b*F+w*W,r[11]=S*M+R*z+b*H+w*j,r[15]=S*U+R*Z+b*B+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],_=t[3],v=t[7],f=t[11],p=t[15],S=l*m-c*u,R=o*m-c*d,b=o*u-l*d,w=a*m-c*h,T=a*u-l*h,g=a*d-o*h;return e*(v*S-f*R+p*b)-n*(_*S-f*w+p*T)+s*(_*R-v*w+p*g)-r*(_*b-v*T+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],_=t[12],v=t[13],f=t[14],p=t[15],S=e*o-n*a,R=e*l-s*a,b=e*c-r*a,w=n*l-s*o,T=n*c-r*o,g=s*c-r*l,M=h*v-d*_,U=h*f-u*_,L=h*p-m*_,C=d*f-u*v,z=d*p-m*v,Z=u*p-m*f,E=S*Z-R*z+b*C+w*L-T*U+g*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/E;return t[0]=(o*Z-l*z+c*C)*F,t[1]=(s*z-n*Z-r*C)*F,t[2]=(v*g-f*T+p*w)*F,t[3]=(u*T-d*g-m*w)*F,t[4]=(l*L-a*Z-c*U)*F,t[5]=(e*Z-s*L+r*U)*F,t[6]=(f*b-_*g-p*R)*F,t[7]=(h*g-u*b+m*R)*F,t[8]=(a*z-o*L+c*M)*F,t[9]=(n*L-e*z-r*M)*F,t[10]=(_*T-v*b+p*S)*F,t[11]=(d*b-h*T-m*S)*F,t[12]=(o*U-a*C-l*M)*F,t[13]=(e*C-n*U+s*M)*F,t[14]=(v*R-_*w-f*S)*F,t[15]=(h*w-d*R+u*S)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,_=r*d,v=a*h,f=a*d,p=o*d,S=l*c,R=l*h,b=l*d,w=n.x,T=n.y,g=n.z;return s[0]=(1-(v+p))*w,s[1]=(m+b)*w,s[2]=(_-R)*w,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(u+p))*T,s[6]=(f+S)*T,s[7]=0,s[8]=(_+R)*g,s[9]=(f-S)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ai.set(s[0],s[1],s[2]).length(),o=Ai.set(s[4],s[5],s[6]).length(),l=Ai.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,h=1/o,d=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===en)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Es)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===en)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Es)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new O,cn=new ne,ad=new O(0,0,0),od=new O(1,1,1),Vn=new O,er=new O,qe=new O,lc=new ne,cc=new Sn,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Zi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ld=0,hc=new O,Ei=new Sn,Cn=new ne,nr=new O,hs=new O,cd=new O,hd=new Sn,uc=new O(1,0,0),dc=new O(0,1,0),fc=new O(0,0,1),pc={type:"added"},ud={type:"removed"},Ti={type:"childadded",child:null},xo={type:"childremoved",child:null},Ve=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Zn,n=new Sn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Nt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(hs,nr,this.up):Cn.lookAt(nr,hs,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new O(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,n),p=this._getHandJoint(c,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=Sl(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vo(a,r,t+1/3),this.g=vo(a,r,t),this.b=vo(a,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ht.workingToColorSpace(De.copy(this),t),Math.round(qt(De.r*255,0,255))*65536+Math.round(qt(De.g*255,0,255))*256+Math.round(qt(De.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ze){Ht.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ir);let n=Ss(Wn.h,ir.h,e),s=Ss(Wn.s,ir.s,e),r=Ss(Wn.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Vt;Vt.NAMES=yh;var ko=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new O,In=new O,yo=new O,Pn=new O,wi=new O,Ri=new O,mc=new O,So=new O,Mo=new O,bo=new O,Ao=new he,Eo=new he,To=new he,xn=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),In.subVectors(n,e),yo.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(In),l=hn.dot(yo),c=In.dot(In),h=In.dot(yo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ao.setScalar(0),Eo.setScalar(0),To.setScalar(0),Ao.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),To.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ao,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(To,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),In.subVectors(t,e),hn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),hn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wi.subVectors(s,n),Ri.subVectors(r,n),So.subVectors(t,n);let l=wi.dot(So),c=Ri.dot(So);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,s);let h=wi.dot(Mo),d=Ri.dot(Mo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(wi,a);bo.subVectors(t,r);let m=wi.dot(bo),_=Ri.dot(bo);if(_>=0&&m<=_)return e.copy(r);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ri,o);let f=h*_-m*d;if(f<=0&&d-h>=0&&m-_>=0)return mc.subVectors(r,s),o=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(mc,o);let p=1/(f+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(wi,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),rr.subVectors(this.max,us),Ci.subVectors(t.a,us),Ii.subVectors(t.b,us),Pi.subVectors(t.c,us),Xn.subVectors(Ii,Ci),qn.subVectors(Pi,Ii),ri.subVectors(Ci,Pi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ri.z,ri.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ri.z,0,-ri.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ri.y,ri.x,0];return!wo(e,Ci,Ii,Pi,rr)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,Ci,Ii,Pi,rr))?!1:(ar.crossVectors(Xn,qn),e=[ar.x,ar.y,ar.z],wo(e,Ci,Ii,Pi,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,sr=new sn,Ci=new O,Ii=new O,Pi=new O,Xn=new O,qn=new O,ri=new O,us=new O,rr=new O,ar=new O,ai=new O;function wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _e=new O,or=new kt,fd=0,He=class extends yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?ja(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Al(t,this.array)}};var Cs=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Is=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},pd=new sn,ds=new O,Ro=new O,rn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Ro)),this.expandByPoint(ds.copy(t.center).sub(Ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},md=0,tn=new ne,Co=new Ve,Li=new O,Ye=new sn,fs=new sn,Ae=new O,Ee=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Is:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ye.min,fs.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,fs.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(fs.min),Ye.expandByPoint(fs.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(t,c),Ae.add(Li)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new O,l[U]=new O;let h=new O,d=new O,u=new O,m=new kt,_=new kt,v=new kt,f=new O,p=new O;function S(U,L,C){c[U]=c[L]=c[C]=1,h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),m.fromBufferAttribute(r,U),_.fromBufferAttribute(r,L),v.fromBufferAttribute(r,C),d.sub(h),u.sub(h),_.sub(m),v.sub(m);let z=1/(_.x*v.y-v.x*_.y);isFinite(z)&&(f.copy(d).multiplyScalar(v.y).addScaledVector(u,-_.y).multiplyScalar(z),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(z),o[U].add(f),o[L].add(f),o[C].add(f),l[U].add(p),l[L].add(p),l[C].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let U=0,L=R.length;U<L;++U){let C=R[U],z=C.start,Z=C.count;for(let E=z,F=z+Z;E<F;E+=3)S(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let b=new O,w=new O,T=new O,g=new O;function M(U){T.fromBufferAttribute(s,U),g.copy(T);let L=o[U];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),w.crossVectors(g,L);let z=w.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,z)}for(let U=0,L=n.count;U<L;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),v=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let p=0;p<h;p++)u[_++]=c[m++]}return new He(u,h,d)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ge=new O,Ps=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ja(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ws("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ws("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bl(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Al(t,this.data.array)}},Io=new O,gd=new O,_d=new Nt,dn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Io.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Io),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_d.getNormalMatrix(t),s=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xd=0,Mn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=ji,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=jo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=class extends Mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Di,ps=new O,Ni=new O,Ui=new O,Fi=new kt,ms=new kt,Sh=new ne,lr=new O,gs=new O,cr=new O,_c=new kt,Po=new kt,xc=new kt,Ji=class extends Ve{constructor(t=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qr(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Ps(n,3,0,!1)),Di.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ui.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Ui.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;hr(lr.set(-.5,-.5,0),Ui,a,Ni,s,r),hr(gs.set(.5,-.5,0),Ui,a,Ni,s,r),hr(cr.set(.5,.5,0),Ui,a,Ni,s,r),_c.set(0,0),Po.set(1,0),xc.set(1,1);let o=t.ray.intersectTriangle(lr,gs,cr,!1,ps);if(o===null&&(hr(gs.set(-.5,.5,0),Ui,a,Ni,s,r),Po.set(0,1),o=t.ray.intersectTriangle(lr,cr,gs,!1,ps),o===null))return;let l=t.ray.origin.distanceTo(ps);l<t.near||l>t.far||e.push({distance:l,point:ps.clone(),uv:xn.getInterpolation(ps,lr,gs,cr,_c,Po,xc,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function hr(i,t,e,n,s,r){Fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ms.x=r*Fi.x-s*Fi.y,ms.y=s*Fi.x+r*Fi.y):ms.copy(Fi),i.copy(t),i.x+=ms.x,i.y+=ms.y,i.applyMatrix4(Sh)}var Dn=new O,Lo=new O,ur=new O,dr=new O,hi=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ur),o=dr.dot(this.direction),l=-dr.dot(ur),c=dr.lengthSq(),h=Math.abs(1-a*a),d,u,m,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let v=1/h;d*=v,u*=v,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lo).addScaledVector(ur,u),m}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,_=e.x-a.x,v=e.y-a.y,f=e.z-a.z,p=n.x-a.x,S=n.y-a.y,R=n.z-a.z,b=Math.abs(l),w=Math.abs(c),T=Math.abs(h),g,M,U,L,C,z,Z,E,F,H,B,tt;if(b>=w&&b>=T?(U=l,z=d,F=_,tt=p,l>=0?(g=c,M=h,L=u,C=m,Z=v,E=f,H=S,B=R):(g=h,M=c,L=m,C=u,Z=f,E=v,H=R,B=S)):w>=T?(U=c,z=u,F=v,tt=S,c>=0?(g=h,M=l,L=m,C=d,Z=f,E=_,H=R,B=p):(g=l,M=h,L=d,C=m,Z=_,E=f,H=p,B=R)):(U=h,z=m,F=f,tt=R,h>=0?(g=l,M=c,L=d,C=u,Z=_,E=v,H=p,B=S):(g=c,M=l,L=u,C=d,Z=v,E=_,H=S,B=p)),U===0)return null;let W=g/U,j=M/U,et=1/U,xt=L-W*z,Ct=C-j*z,$=Z-W*F,D=E-j*F,rt=H-W*tt,Mt=B-j*tt,ft=rt*D-Mt*$,Dt=xt*Mt-Ct*rt,Jt=$*Ct-D*xt;if(s){if(ft<0||Dt<0||Jt<0)return null}else if((ft<0||Dt<0||Jt<0)&&(ft>0||Dt>0||Jt>0))return null;let At=ft+Dt+Jt;if(At===0)return null;let Yt=et*(ft*z+Dt*F+Jt*tt);return(At>0?Yt<0:Yt>0)?null:this.at(Yt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vc=new ne,oi=new hi,fr=new rn,yc=new O,pr=new O,mr=new O,gr=new O,Do=new O,_r=new O,Sc=new O,xr=new O,xe=class extends Ve{constructor(t=new Ee,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Do.fromBufferAttribute(d,t),a?_r.addScaledVector(Do,h):_r.addScaledVector(Do.sub(e),h))}e.add(_r)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(fr.containsPoint(oi.origin)===!1&&(oi.intersectSphere(fr,yc)===null||oi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(vc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let f=u[_],p=a[f.materialIndex],S=Math.max(f.start,m.start),R=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=S,w=R;b<w;b+=3){let T=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=vr(this,p,t,n,c,h,d,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=_,p=v;f<p;f+=3){let S=o.getX(f),R=o.getX(f+1),b=o.getX(f+2);s=vr(this,a,t,n,c,h,d,S,R,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let f=u[_],p=a[f.materialIndex],S=Math.max(f.start,m.start),R=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let b=S,w=R;b<w;b+=3){let T=b,g=b+1,M=b+2;s=vr(this,p,t,n,c,h,d,T,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=_,p=v;f<p;f+=3){let S=f,R=f+1,b=f+2;s=vr(this,a,t,n,c,h,d,S,R,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function vd(i,t,e,n,s,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===jn,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xr);return c<e.near||c>e.far?null:{distance:c,point:xr.clone(),object:i}}function vr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,pr),i.getVertexPosition(l,mr),i.getVertexPosition(c,gr);let h=vd(i,t,e,n,pr,mr,gr,Sc);if(h){let d=new O;xn.getBarycoord(Sc,pr,mr,gr,d),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,d,new kt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,d,new kt)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};xn.getNormal(pr,mr,gr,u.normal),h.face=u,h.barycoord=d}return h}var Ls=class extends Re{constructor(t=null,e=1,n=1,s,r,a,o,l,c=pe,h=pe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oi=new ne,Mc=new ne,yr=[],bc=new sn,yd=new ne,_s=new xe,xs=new rn,Go=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),bc.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),xs.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oi),Mc.multiplyMatrices(n,Oi),_s.matrixWorld=Mc,_s.raycast(t,yr);for(let a=0,o=yr.length;a<o;a++){let l=yr[a];l.instanceId=r,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,va,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},li=new rn,Sd=new kt(.5,.5),Sr=new O,ui=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=en,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],_=r[8],v=r[9],f=r[10],p=r[11],S=r[12],R=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,p-_,w-S).normalize(),s[1].setComponents(c+a,m+h,p+_,w+S).normalize(),s[2].setComponents(c+o,m+d,p+v,w+R).normalize(),s[3].setComponents(c-o,m-d,p-v,w-R).normalize(),n)s[4].setComponents(l,u,f,b).normalize(),s[5].setComponents(c-l,m-u,p-f,w-b).normalize();else if(s[4].setComponents(c-l,m-u,p-f,w-b).normalize(),e===en)s[5].setComponents(c+l,m+u,p+f,w+b).normalize();else if(e===Es)s[5].setComponents(l,u,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=Sd.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ac=new ne,Yr=class i{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ui),n[s].setFromProjectionMatrix(Ac,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zr=class extends Mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$r=new O,Jr=new O,Ec=new ne,vs=new hi,Mr=new rn,No=new O,Tc=new O,Kr=class extends Ve{constructor(t=new Ee,e=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$r.fromBufferAttribute(e,s-1),Jr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$r.distanceTo(Jr);t.setAttribute("lineDistance",new oe(n,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;Ec.copy(s).invert(),vs.copy(t.ray).applyMatrix4(Ec);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=m,f=_-1;v<f;v+=c){let p=h.getX(v),S=h.getX(v+1),R=br(this,t,vs,l,p,S,v);R&&e.push(R)}if(this.isLineLoop){let v=h.getX(_-1),f=h.getX(m),p=br(this,t,vs,l,v,f,_-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let v=m,f=_-1;v<f;v+=c){let p=br(this,t,vs,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=br(this,t,vs,l,_-1,m,_-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function br(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if($r.fromBufferAttribute(o,s),Jr.fromBufferAttribute(o,r),e.distanceSqToSegment($r,Jr,No,Tc)>n)return;No.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(No);if(!(c<t.near||c>t.far))return{distance:c,point:Tc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wc=new O,Rc=new O,Ho=class extends Kr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)wc.fromBufferAttribute(e,s),Rc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wc.distanceTo(Rc);t.setAttribute("lineDistance",new oe(n,1))}else Rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var di=class extends Mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cc=new ne,Vo=new hi,Ar=new rn,Er=new O,fi=class extends Ve{constructor(t=new Ee,e=new di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;Cc.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(Cc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=u,v=m;_<v;_++){let f=c.getX(_);Er.fromBufferAttribute(d,f),Ic(Er,f,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=u,v=m;_<v;_++)Er.fromBufferAttribute(d,_),Ic(Er,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ic(i,t,e,n,s,r,a){let o=Vo.distanceSqToPoint(i);if(o<e){let l=new O;Vo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ns=class extends Re{constructor(t=[],e=xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends Re{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Re{constructor(t,e,n=fn,s,r,a,o=pe,l=pe,c,h=Un,d=1){if(h!==Un&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Us=class extends Fn{constructor(t,e=fn,n=xi,s,r,a=pe,o=pe,l,c=Un){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends Re{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function _(v,f,p,S,R,b,w,T,g,M,U){let L=b/g,C=w/M,z=b/2,Z=w/2,E=T/2,F=g+1,H=M+1,B=0,tt=0,W=new O;for(let j=0;j<H;j++){let et=j*C-Z;for(let xt=0;xt<F;xt++){let Ct=xt*L-z;W[v]=Ct*S,W[f]=et*R,W[p]=E,c.push(W.x,W.y,W.z),W[v]=0,W[f]=0,W[p]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(xt/g),d.push(1-j/M),B+=1}}for(let j=0;j<M;j++)for(let et=0;et<g;et++){let xt=u+et+F*j,Ct=u+et+F*(j+1),$=u+(et+1)+F*(j+1),D=u+(et+1)+F*j;l.push(xt,Ct,D),l.push(Ct,$,D),tt+=6}o.addGroup(m,tt,U),m+=tt,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Tr=new O,wr=new O,Uo=new O,Rr=new xn,Wo=class extends Ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gi*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:f,c:p}=Rr;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Rr.getNormal(Uo),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){let R=(S+1)%3,b=d[S],w=d[R],T=Rr[h[S]],g=Rr[h[R]],M=`${b}_${w}`,U=`${w}_${b}`,L=u.get(U);L?(Uo.dot(L.normal)<=r&&(m.push(T.x,T.y,T.z),m.push(g.x,g.y,g.z)),u.set(U,null)):u.has(M)||u.set(M,{index0:c[S],index1:c[R],normal:Uo.clone()})}}for(let _ of u.values())if(_){let{index0:v,index1:f}=_;Tr.fromBufferAttribute(o,v),wr.fromBufferAttribute(o,f),m.push(Tr.x,Tr.y,Tr.z),m.push(wr.x,wr.y,wr.z)}this.setAttribute("position",new oe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var An=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],_=[],v=[],f=[];for(let p=0;p<h;p++){let S=p*u-a;for(let R=0;R<c;R++){let b=R*d-r;_.push(b,-S,0),v.push(0,0,1),f.push(R/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let R=S+c*p,b=S+c*(p+1),w=S+1+c*(p+1),T=S+1+c*p;m.push(R,b,T),m.push(b,w,T)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,m=[],_=[],v=[],f=[];for(let p=0;p<=n;p++){let S=[],R=p/n,b=a+R*o,w=t*Math.cos(b),T=Math.sqrt(t*t-w*w),g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let U=M/e,L=s+U*r;d.x=-T*Math.cos(L),d.y=w,d.z=T*Math.sin(L),_.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(U+g,1-R),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let R=h[p][S+1],b=h[p][S],w=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&m.push(R,b,T),(p!==n-1||l<Math.PI)&&m.push(b,w,T)}this.setIndex(m),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pc(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Md(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function El(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Mh={clone:Si,merge:Ne},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qr=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends Jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oo,endingEnd:Oo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bo:r=t,o=2*e-n;break;case zo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bo:a=t,l=2*n-e;break;case zo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),v=_*_,f=v*_,p=-u*f+2*u*v-u*_,S=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*_+1,R=(-1-m)*f+(1.5+m)*v+.5*_,b=m*f-m*v;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+S*a[c+w]+R*a[l+w]+b*a[d+w];return r}},na=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ia=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sa=class extends Jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),v=1-_;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*_;return r}let u=o*2,m=t-1;for(let _=0;_!==o;++_){let v=a[c+_],f=a[l+_],p=m*u+_*2,S=d[p],R=d[p+1],b=t*u+_*2,w=h[b],T=h[b+1],g=Td(n,e,S,w,s);r[_]=bh(g,v,R,T,f)}return r}};function bh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ed(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Td(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ed(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bi(e,this.TimeBufferType),this.values=Bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bi(t.times,Array),values:Bi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Cr(t.settings)&&(n.settings={inTangents:Bi(t.settings.inTangents,Array),outTangents:Bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break;case Fo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Lr;case this.InterpolantFactoryMethodBezier:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Cr(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Cr(this.settings)&&(Dc(this.settings.inTangents,t),Dc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ku(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let _=0;_!==n;++_){let v=e[d+_];if(v!==e[u+_]||v!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Hr;var Kn=class extends Ke{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Ms;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="color";var aa=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="number";var oa=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bs=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Ke{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Ms;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new ca,ha=class{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new O,Pr=new Sn,_n=new O,zs=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ir,Pr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Pr,_n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ir,Pr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ir,Pr,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new O,Nc=new kt,Uc=new kt,$e=class extends zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(Gi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Uc),e.subVectors(Uc,Nc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ua=class extends zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zi=-90,ki=1,Ki=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(zi,ki,t,e);s.layers=this.layers,this.add(s);let r=new $e(zi,ki,t,e);r.layers=this.layers,this.add(r);let a=new $e(zi,ki,t,e);a.layers=this.layers,this.add(a);let o=new $e(zi,ki,t,e);o.layers=this.layers,this.add(o);let l=new $e(zi,ki,t,e);l.layers=this.layers,this.add(l);let c=new $e(zi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},da=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tl="\\[\\]\\.:\\/",wd=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",Rd="[^"+Tl.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",wl),Id=/(WCOD+)?/.source.replace("WCOD",Rd),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),Dd=new RegExp("^"+Cd+Id+Pd+Ld+"$"),Nd=["material","materials","bones","map"],Xo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Xo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var Fc=new ne,qo=class{constructor(t,e,n=0,s=1/0){this.ray=new hi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fc),this}intersectObject(t,e=!0,n=[]){return Yo(t,this,n,e),n.sort(Oc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yo(t[s],this,n,e);return n.sort(Oc),n}};function Oc(i,t){return i.distance-t.distance}function Yo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yo(r[a],t,e,!0)}}var Zo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Rl(i,t,e,n){let s=Ud(n);switch(e){case fl:return i*t;case va:return i*t/s.components*s.byteLength;case ya:return i*t/s.components*s.byteLength;case ti:return i*t*2/s.components*s.byteLength;case Sa:return i*t*2/s.components*s.byteLength;case pl:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case Ma:return i*t*4/s.components*s.byteLength;case Gs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ra:case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Xs:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Za:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qs:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(i){switch(i){case Qe:case cl:return{byteLength:1,components:1};case es:case hl:case pn:return{byteLength:2,components:1};case _a:case xa:return{byteLength:2,components:4};case fn:case ga:case an:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Od(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<d.length;m++){let _=d[u],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,d[u]=v)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let v=d[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lf=`#define PI 3.141592653589793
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
} // validated`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,If=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Ff=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Of=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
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
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Bd,alphahash_pars_fragment:zd,alphamap_fragment:kd,alphamap_pars_fragment:Gd,alphatest_fragment:Hd,alphatest_pars_fragment:Vd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:Yd,begin_vertex:Zd,beginnormal_vertex:$d,bsdfs:Jd,iridescence_fragment:Kd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:ef,clipping_planes_vertex:nf,color_fragment:sf,color_pars_fragment:rf,color_pars_vertex:af,color_vertex:of,common:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:_f,envmap_pars_fragment:xf,envmap_pars_vertex:vf,envmap_physical_pars_fragment:If,envmap_vertex:yf,fog_vertex:Sf,fog_pars_vertex:Mf,fog_fragment:bf,fog_pars_fragment:Af,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Rf,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Lf,lights_phong_fragment:Df,lights_phong_pars_fragment:Nf,lights_physical_fragment:Uf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:zf,lightprobes_pars_fragment:kf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Wf,map_fragment:Xf,map_pars_fragment:qf,map_particle_fragment:Yf,map_particle_pars_fragment:Zf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Kf,morphcolor_vertex:Qf,morphnormal_vertex:jf,morphtarget_pars_vertex:tp,morphtarget_vertex:ep,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:_p,roughnessmap_fragment:xp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Sp,shadowmap_vertex:Mp,shadowmask_pars_fragment:bp,skinbase_vertex:Ap,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:wp,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Pp,transmission_fragment:Lp,transmission_pars_fragment:Dp,uv_pars_fragment:Np,uv_pars_vertex:Up,uv_vertex:Fp,worldpos_vertex:Op,background_vert:Bp,background_frag:zp,backgroundCube_vert:kp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Vp,depth_vert:Wp,depth_frag:Xp,distance_vert:qp,distance_frag:Yp,equirect_vert:Zp,equirect_frag:$p,linedashed_vert:Jp,linedashed_frag:Kp,meshbasic_vert:Qp,meshbasic_frag:jp,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:_m},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},wn={basic:{uniforms:Ne([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ne([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ne([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ne([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ne([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ne([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ne([gt.points,gt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ne([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ne([gt.common,gt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ne([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ne([gt.sprite,gt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ne([gt.common,gt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ne([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};wn.physical={uniforms:Ne([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var to={r:0,b:0,g:0},xm=new ne,Zh=new Nt;Zh.set(-1,0,0,0,1,0,0,0,1);function vm(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function m(S){let R=S.isScene===!0?S.background:null;if(R&&R.isTexture){let b=S.backgroundBlurriness>0;R=t.get(R,b)}return R}function _(S){let R=!1,b=m(S);b===null?f(a,o):b&&b.isColor&&(f(b,1),R=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,R){let b=m(R);b&&b.isCubeTexture?(c===void 0&&(c=new xe(new $n(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Si(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zh),c.material.toneMapped=Ht.getTransfer(b.colorSpace)!==jt,(h!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new xe(new An(2,2),new We({name:"BackgroundMaterial",uniforms:Si(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(b.colorSpace)!==jt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,R){S.getRGB(to,El(i)),e.buffers.color.setClear(to.r,to.g,to.b,R,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,R=1){a.set(S),o=R,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,f(a,o)},render:_,addToRenderList:v,dispose:p}}function ym(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,z,Z,E,F){let H=!1,B=d(C,E,Z,z);r!==B&&(r=B,c(r.object)),H=m(C,E,Z,F),H&&_(C,E,Z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(C,z,Z,E),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,z,Z,E){let F=E.wireframe===!0,H=n[z.id];H===void 0&&(H={},n[z.id]=H);let B=C.isInstancedMesh===!0?C.id:0,tt=H[B];tt===void 0&&(tt={},H[B]=tt);let W=tt[Z.id];W===void 0&&(W={},tt[Z.id]=W);let j=W[F];return j===void 0&&(j=u(l()),W[F]=j),j}function u(C){let z=[],Z=[],E=[];for(let F=0;F<e;F++)z[F]=0,Z[F]=0,E[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Z,attributeDivisors:E,object:C,attributes:{},index:null}}function m(C,z,Z,E){let F=r.attributes,H=z.attributes,B=0,tt=Z.getAttributes();for(let W in tt)if(tt[W].location>=0){let et=F[W],xt=H[W];if(xt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),et===void 0||et.attribute!==xt||xt&&et.data!==xt.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function _(C,z,Z,E){let F={},H=z.attributes,B=0,tt=Z.getAttributes();for(let W in tt)if(tt[W].location>=0){let et=H[W];et===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(et=C.instanceColor));let xt={};xt.attribute=et,et&&et.data&&(xt.data=et.data),F[W]=xt,B++}r.attributes=F,r.attributesNum=B,r.index=E}function v(){let C=r.newAttributes;for(let z=0,Z=C.length;z<Z;z++)C[z]=0}function f(C){p(C,0)}function p(C,z){let Z=r.newAttributes,E=r.enabledAttributes,F=r.attributeDivisors;Z[C]=1,E[C]===0&&(i.enableVertexAttribArray(C),E[C]=1),F[C]!==z&&(i.vertexAttribDivisor(C,z),F[C]=z)}function S(){let C=r.newAttributes,z=r.enabledAttributes;for(let Z=0,E=z.length;Z<E;Z++)z[Z]!==C[Z]&&(i.disableVertexAttribArray(Z),z[Z]=0)}function R(C,z,Z,E,F,H,B){B===!0?i.vertexAttribIPointer(C,z,Z,F,H):i.vertexAttribPointer(C,z,Z,E,F,H)}function b(C,z,Z,E){v();let F=E.attributes,H=Z.getAttributes(),B=z.defaultAttributeValues;for(let tt in H){let W=H[tt];if(W.location>=0){let j=F[tt];if(j===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let et=j.normalized,xt=j.itemSize,Ct=t.get(j);if(Ct===void 0)continue;let $=Ct.buffer,D=Ct.type,rt=Ct.bytesPerElement,Mt=D===i.INT||D===i.UNSIGNED_INT||j.gpuType===ga;if(j.isInterleavedBufferAttribute){let ft=j.data,Dt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Jt=j.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let At=0;At<W.locationSize;At++)p(W.location+At,ft.meshPerAttribute);C.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let At=0;At<W.locationSize;At++)f(W.location+At);i.bindBuffer(i.ARRAY_BUFFER,$);for(let At=0;At<W.locationSize;At++)R(W.location+At,xt/W.locationSize,D,et,Dt*rt,(Jt+xt/W.locationSize*At)*rt,Mt)}else{if(j.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)p(W.location+ft,j.meshPerAttribute);C.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ft=0;ft<W.locationSize;ft++)f(W.location+ft);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ft=0;ft<W.locationSize;ft++)R(W.location+ft,xt/W.locationSize,D,et,xt*rt,xt/W.locationSize*ft*rt,Mt)}}else if(B!==void 0){let et=B[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(W.location,et);break;case 3:i.vertexAttrib3fv(W.location,et);break;case 4:i.vertexAttrib4fv(W.location,et);break;default:i.vertexAttrib1fv(W.location,et)}}}}S()}function w(){U();for(let C in n){let z=n[C];for(let Z in z){let E=z[Z];for(let F in E){let H=E[F];for(let B in H)h(H[B].object),delete H[B];delete E[F]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let z=n[C.id];for(let Z in z){let E=z[Z];for(let F in E){let H=E[F];for(let B in H)h(H[B].object),delete H[B];delete E[F]}}delete n[C.id]}function g(C){for(let z in n){let Z=n[z];for(let E in Z){let F=Z[E];if(F[C.id]===void 0)continue;let H=F[C.id];for(let B in H)h(H[B].object),delete H[B];delete F[C.id]}}}function M(C){for(let z in n){let Z=n[z],E=C.isInstancedMesh===!0?C.id:0,F=Z[E];if(F!==void 0){for(let H in F){let B=F[H];for(let tt in B)h(B[tt].object),delete B[tt];delete F[H]}delete Z[E],Object.keys(Z).length===0&&delete n[z]}}}function U(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:f,disableUnusedAttributes:S}}function Sm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==mn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Qe&&g!==an&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:b,maxSamples:w,samples:T}}function bm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new dn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let S=r?0:n,R=S*4,b=p.clippingState||null;l.value=b,b=h(_,u,R,m);for(let w=0;w!==R;++w)b[w]=e[w];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,_){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,_!==!0||f===null){let p=m+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<p)&&(f=new Float32Array(p));for(let R=0,b=m;R!==v;++R,b+=4)a.copy(d[R]).applyMatrix4(S,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var $s=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:mi});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===On&&(e.minFilter=we),new Ki(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Eh=256,Am=3,Em=20,$h=256,Jh=16,Tm=3,wm=new O,Rm=new Vt,no=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ki(1,10,null),this._boxMesh=new xe(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Rm));let f=new Ki(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eh,Ml(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===ts?this._setSize(t.image.length===0?Eh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Th(t,!1,!1),n=Math.log2(t)-Am;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=Im());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($h*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Th(i,t,e){return new $s(i,{minFilter:On,generateMipmaps:t,type:pn,colorSpace:bs,depthBuffer:e})}function Js(i,t,e){return new We({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Ce,blending:mi,depthTest:!1,depthWrite:!1})}function Cm(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function Im(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jh}},`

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
	`)}function Pm(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Em}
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
	`)}function wh(){return Js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rh(){return Js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===fa||m===pa)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new $s(_.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===fa||m===pa,v=m===xi||m===ts;if(_||v){let f=e.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new no(i)),f=_?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let S=u.image;return _&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new no(i)),f=_?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===fa?u.mapping=xi:m===pa&&(u.mapping=ts),u}function l(u){let m=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Dm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ys("WebGLRenderer: "+n+" extension not supported."),s}}}function Nm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let f in v)t.update(v[f],i.ARRAY_BUFFER)}function d(_){let v=_.index,f=_.attributes.position,p=0;if(f===void 0)return;let S=v!==null?v.array.length:f.array.length/3-1,R=f.count>=65535?Is:Cs,b=new R(Math.ceil(S/3)*6,1),w=b.array;if(v!==null){let g=v.array;p=v.version;for(let M=0,U=0;M<S;M+=3){let L=g[M+0],C=g[M+1],z=g[M+2];w[U++]=L,w[U++]=C,w[U++]=C,w[U++]=z,w[U++]=z,w[U++]=L}}else{p=f.version;for(let g=0,M=0;g<S;g+=3){let U=g+0,L=g+1,C=g+2;w[M++]=U,w[M++]=L,w[M++]=L,w[M++]=C,w[M++]=C,w[M++]=U}}b.version=p;let T=r.get(_);T&&t.remove(T),r.set(_,b)}function u(_){let v=r.get(_);if(v){let f=_.index;f!==null&&v.version<f.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Um(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let v=0;for(let f=0;f<m;f++)v+=u[f];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Om(i,t,e){let n=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],R=0;m===!0&&(R=1),_===!0&&(R=2),v===!0&&(R=3);let b=o.attributes.position.count*R,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*w*4*d),g=new Rs(T,b,w,d);g.type=an,g.needsUpdate=!0;let M=R*4;for(let L=0;L<d;L++){let C=f[L],z=p[L],Z=S[L],E=b*w*4*L;for(let F=0;F<C.count;F++){let H=F*M;m===!0&&(s.fromBufferAttribute(C,F),T[E+H+0]=s.x,T[E+H+1]=s.y,T[E+H+2]=s.z,T[E+H+3]=0),_===!0&&(s.fromBufferAttribute(z,F),T[E+H+4]=s.x,T[E+H+5]=s.y,T[E+H+6]=s.z,T[E+H+7]=0),v===!0&&(s.fromBufferAttribute(Z,F),T[E+H+8]=s.x,T[E+H+9]=s.y,T[E+H+10]=s.z,T[E+H+11]=Z.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new kt(b,w)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Bm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var zm={[el]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function km(i,t,e,n,s,r){let a=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xe(h,d),m=new ua(-1,1,1,-1,0,1),_=null,v=null,f=!1,p,S=null,R=[],b=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let g=0;g<R.length;g++){let M=R[g];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){R=w,b=R.length>0&&R[0].isRenderPass===!0;let T=a.width,g=a.height;R.length>0&&o===null&&(o=new Je(T,g,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(T,g,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&R.some(U=>U.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Fn(T,g),r===!0&&(c.format=Bn,c.type=yi)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let U=0;U<R.length;U++){let L=R[U];L.setSize&&L.setSize(T,g),M&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,T){if(f||w.toneMapping===En&&R.length===0)return!1;if(S=T,T!==null){let g=T.width,M=T.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return b===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=En,!0},this.hasRenderPass=function(){return b},this.end=function(w,T){w.toneMapping=p,f=!0;let g=a,M=o;for(let U=0;U<R.length;U++){let L=R[U];L.enabled!==!1&&(L.render(w,M,g,T),L.needsSwap!==!1&&(g=M,M=M===o?l:o))}if(_!==w.outputColorSpace||v!==w.toneMapping){_=w.outputColorSpace,v=w.toneMapping,d.defines={},Ht.getTransfer(_)===jt&&(d.defines.SRGB_TRANSFER="");let U=zm[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(S),w.render(u,m),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Kh=new Re,Qh=new Fn(1,1),jh=new Us(1),tu=new Rs,eu=new Xr,nu=new Ns,Ch=[],Ih=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Se(e,n)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Se(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Se(e,n)}}function Zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function so(i){return i.version===0&&(i.compareFunction=xl,i.needsUpdate=!0),i}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=so(Qh):r=Kh,e.setTexture2D(t||r,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=so(jh):r=nu,e.setTextureCube(t||r,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function ag(i){switch(i){case 5126:return Gm;case 35664:return Hm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return $m;case 35668:case 35672:return Jm;case 35669:case 35673:return Km;case 5125:return Qm;case 36294:return jm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,t){i.uniform1fv(this.addr,t)}function lg(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function cg(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function hg(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function ug(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dg(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fg(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pg(i,t){i.uniform1iv(this.addr,t)}function mg(i,t){i.uniform2iv(this.addr,t)}function gg(i,t){i.uniform3iv(this.addr,t)}function _g(i,t){i.uniform4iv(this.addr,t)}function xg(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){let n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=so(Qh):a=Kh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bg(i,t,e){let n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||eu,r[a])}function Ag(i,t,e){let n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=so(jh):a=nu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=io(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tu,r[a])}function Tg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Eg}}var Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){let n=i.name,s=n.length;for(Cl.lastIndex=0;;){let r=Cl.exec(n),a=Cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nh(e,c===void 0?new Pl(o,i,t):new Ll(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Dl(o),Nh(e,d)),e=d}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Cg=0;function Ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fh=new Nt;function Pg(i){Ht._getMatrix(Fh,Ht.workingColorSpace,i);let t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ig(i.getShaderSource(t),o)}else return r}function Lg(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[el]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[sl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function Ng(i,t){let e=Dg[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eo=new O;function Ug(){Ht.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(zg,kg)}function kg(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nl(e)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(Gg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vg={[ks]:"SHADOWMAP_TYPE_PCF",[Qi]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[ts]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[tl]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function $g(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qg(e),d=Zg(e),u=Fg(e),m=Og(r),_=s.createProgram(),v,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zs).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zs).join(`
`),f.length>0&&(f+=`
`)):(v=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),f=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?zt.tonemapping_pars_fragment:"",e.toneMapping!==En?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Nl(a),a=Bh(a,e),a=zh(a,e),o=Nl(o),o=Bh(o,e),o=zh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=p+v+a,R=p+f+o,b=Uh(s,s.VERTEX_SHADER,S),w=Uh(s,s.FRAGMENT_SHADER,R);s.attachShader(_,b),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(b)||"",Z=s.getShaderInfoLog(w)||"",E=C.trim(),F=z.trim(),H=Z.trim(),B=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,w);else{let W=Oh(s,b,"vertex"),j=Oh(s,w,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+E+`
`+W+`
`+j)}else E!==""?Rt("WebGLProgram: Program Info Log:",E):(F===""||H==="")&&(tt=!1);tt&&(L.diagnostics={runnable:B,programLog:E,vertexShader:{log:F,prefix:v},fragmentShader:{log:H,prefix:f}})}s.deleteShader(b),s.deleteShader(w),g=new ns(s,_),M=Bg(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,Rg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var Jg=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fl(t),e.set(t,n)),n}},Fl=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function Kg(i){return i===ti||i===Xs||i===qs}function Qg(i,t,e,n,s,r){let a=new Zi,o=new Ul,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,U,L,C,z){let Z=L.fog,E=C.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||F,H),tt=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Rt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let j=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,et=j!==void 0?j.length:0,xt=0;E.morphAttributes.position!==void 0&&(xt=1),E.morphAttributes.normal!==void 0&&(xt=2),E.morphAttributes.color!==void 0&&(xt=3);let Ct,$,D,rt;if(tt){let mt=wn[tt];Ct=mt.vertexShader,$=mt.fragmentShader}else{Ct=g.vertexShader,$=g.fragmentShader;let mt=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,mt,ee),D=mt.id,rt=ee.id}let Mt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Dt=C.isInstancedMesh===!0,Jt=C.isBatchedMesh===!0,At=!!g.map,Yt=!!g.matcap,$t=!!B,Gt=$t&&B.isPMREMTexture===!0,de=!!g.aoMap,te=!!g.lightMap,ve=!!g.bumpMap&&g.wireframe===!1,se=!!g.normalMap,Ut=!!g.displacementMap,ue=!!g.emissiveMap,Oe=!!g.metalnessMap,Be=!!g.roughnessMap,me=g.anisotropy>0,N=g.clearcoat>0,ze=g.diffuseRoughness>0,Qt=g.dispersion>0,re=g.retroreflectivity>0,ct=g.iridescence>0,fe=g.sheen>0,wt=g.transmission>0,Pt=me&&!!g.anisotropyMap,A=N&&!!g.clearcoatMap,x=N&&!!g.clearcoatNormalMap,k=N&&!!g.clearcoatRoughnessMap,nt=ze&&!!g.diffuseRoughnessMap,Q=ct&&!!g.iridescenceMap,ot=ct&&!!g.iridescenceThicknessMap,it=fe&&!!g.sheenColorMap,q=fe&&!!g.sheenRoughnessMap,J=!!g.specularMap,ht=!!g.specularColorMap,I=!!g.specularIntensityMap,K=wt&&!!g.transmissionMap,Y=wt&&!!g.thicknessMap,ut=!!g.gradientMap,at=!!g.alphaMap,lt=g.alphaTest>0,Et=!!g.alphaHash,Bt=!!g.extensions,st=En;g.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Tt=Gt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ot={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:Ct,fragmentShader:$,defines:g.defines,customVertexShaderID:D,customFragmentShaderID:rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Jt,batchingColor:Jt&&C._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&C.instanceColor!==null,instancingMorph:Dt&&C.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:At,matcap:Yt,envMap:$t,envMapMode:$t&&B.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Tt.length-1:null,envMapSize:Gt?Tt[0].width:null,aoMap:de,lightMap:te,bumpMap:ve,normalMap:se,displacementMap:Ut,emissiveMap:ue,normalMapObjectSpace:se&&g.normalMapType===ch,normalMapTangentSpace:se&&g.normalMapType===ml,packedNormalMap:se&&g.normalMapType===ml&&Kg(g.normalMap.format),metalnessMap:Oe,roughnessMap:Be,anisotropy:me,anisotropyMap:Pt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:ze,diffuseRoughnessMap:nt,dispersion:Qt,retroreflection:re,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:fe,sheenColorMap:it,sheenRoughnessMap:q,specularMap:J,specularColorMap:ht,specularIntensityMap:I,transmission:wt,transmissionMap:K,thicknessMap:Y,gradientMap:ut,opaque:g.transparent===!1&&g.blending===ji&&g.alphaToCoverage===!1,alphaMap:at,alphaTest:lt,alphaHash:Et,combine:g.combine,mapUv:At&&m(g.map.channel),aoMapUv:de&&m(g.aoMap.channel),lightMapUv:te&&m(g.lightMap.channel),bumpMapUv:ve&&m(g.bumpMap.channel),normalMapUv:se&&m(g.normalMap.channel),displacementMapUv:Ut&&m(g.displacementMap.channel),emissiveMapUv:ue&&m(g.emissiveMap.channel),metalnessMapUv:Oe&&m(g.metalnessMap.channel),roughnessMapUv:Be&&m(g.roughnessMap.channel),anisotropyMapUv:Pt&&m(g.anisotropyMap.channel),clearcoatMapUv:A&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:it&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&m(g.sheenRoughnessMap.channel),specularMapUv:J&&m(g.specularMap.channel),specularColorMapUv:ht&&m(g.specularColorMap.channel),specularIntensityMapUv:I&&m(g.specularIntensityMap.channel),transmissionMapUv:K&&m(g.transmissionMap.channel),thicknessMapUv:Y&&m(g.thicknessMap.channel),alphaMapUv:at&&m(g.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(se||me),vertexNormals:!!E.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!E.attributes.uv&&(At||at),fog:!!Z,useFog:g.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||E.attributes.normal===void 0&&se===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:xt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:At&&g.map.isVideoTexture===!0&&Ht.getTransfer(g.map.colorSpace)===jt,decodeVideoTextureEmissive:ue&&g.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(g.emissiveMap.colorSpace)===jt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xe,flipSided:g.side===Ce,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)M.push(U),M.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(f(M,g),p(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function f(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let M=u[g.type],U;if(M){let L=wn[M];U=Mh.clone(L.uniforms)}else U=g.uniforms;return U}function R(g,M){let U=h.get(M);return U!==void 0?++U.usedTimes:(U=new $g(i,M,g,s),c.push(U),h.set(M,U)),U}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:R,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function jg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,v,f,p){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:p},i[t]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=_,S.materialVariant=a(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=f,S.group=p),t++,S}function l(u,m,_,v,f,p,S){S.reversedDepth===!0&&(f=-f);let R=o(u,m,_,v,f,p);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):e.push(R)}function c(u,m,_,v,f,p){let S=o(u,m,_,v,f,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,m){e.length>1&&e.sort(u||t0),n.length>1&&n.sort(m||Hh),s.length>1&&s.sort(m||Hh)}function d(){for(let u=t,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function e0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vh,i.set(n,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Vt};break;case"SpotLight":e={position:new O,direction:new O,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function i0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s0=0;function r0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a0(i){let t=new n0,e=i0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ne,a=new ne;function o(c){let h=0,d=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let m=0,_=0,v=0,f=0,p=0,S=0,R=0,b=0,w=0,T=0,g=0,M=0,U=0,L=0;c.sort(r0);for(let z=0,Z=c.length;z<Z;z++){let E=c[z],F=E.color,H=E.intensity,B=E.distance,tt=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ti?tt=E.shadow.map.texture:tt=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=F.r*H,d+=F.g*H,u+=F.b*H;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],H);L++}else if(E.isSunLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,et=e.get(E);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=et,n.sunShadowMap[_]=tt;let xt=j.getViewportCount();for(let Ct=0;Ct<xt;Ct++)n.sunShadowMatrix[v+Ct]=j.getMatrix(Ct),n.sunShadowCascade[v+Ct]=j._cascadeData[Ct];v+=xt,_++}n.sun[m]=W,m++}else if(E.isDirectionalLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,et=e.get(E);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[f]=et,n.directionalShadowMap[f]=tt,n.directionalShadowMatrix[f]=E.shadow.matrix,w++}n.directional[f]=W,f++}else if(E.isSpotLight){let W=t.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(F).multiplyScalar(H),W.distance=B,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[S]=W;let j=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,j.updateMatrices(E),E.castShadow&&U++),n.spotLightMatrix[S]=j.matrix,E.castShadow){let et=e.get(E);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[S]=et,n.spotShadowMap[S]=tt,g++}S++}else if(E.isRectAreaLight){let W=t.get(E);W.color.copy(F).multiplyScalar(H),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[R]=W,R++}else if(E.isPointLight){let W=t.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let j=E.shadow,et=e.get(E);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=E.shadow.matrix,T++}n.point[p]=W,p++}else if(E.isHemisphereLight){let W=t.get(E);W.skyColor.copy(E.color).multiplyScalar(H),W.groundColor.copy(E.groundColor).multiplyScalar(H),n.hemi[b]=W,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==m||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==S||C.rectAreaLength!==R||C.hemiLength!==b||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==M||C.numLightProbes!==L)&&(n.sun.length=m,n.directional.length=f,n.spot.length=S,n.rectArea.length=R,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,C.sunLength=m,C.directionalLength=f,C.pointLength=p,C.spotLength=S,C.rectAreaLength=R,C.hemiLength=b,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=M,C.numLightProbes=L,n.version=s0++)}function l(c,h){let d=0,u=0,m=0,_=0,v=0,f=0,p=h.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let b=c[S];if(b.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(b.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function Wh(i){let t=new a0(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h0=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],u0=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Xh=new ne,Ys=new O,Il=new O;function d0(i,t,e){let n=new ui,s=new kt,r=new kt,a=new he,o=new jr,l=new ta,c={},h=e.maxTextureSize,d={[jn]:Ce,[Ce]:jn,[Xe]:Xe},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:l0,fragmentShader:c0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ee;_.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xe(_,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(T,g,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===kc&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(mi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Z=p!==this.type;Z&&g.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(F=>F.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,F=T.length;E<F;E++){let H=T[E],B=H.shadow;if(B===void 0){Rt("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let tt=B.getFrameExtents();s.multiply(tt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||Z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Qi){if(H.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Je(s.x,s.y,{format:ti,type:pn,minFilter:we,magFilter:we,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new Fn(s.x,s.y,an),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Un,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pe,B.map.depthTexture.magFilter=pe}else H.isPointLight?(B.map=new $s(s.x),B.map.depthTexture=new Us(s.x,fn)):(B.map=new Je(s.x,s.y),B.map.depthTexture=new Fn(s.x,s.y,fn)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Un,this.type===ks?(B.map.depthTexture.compareFunction=W?_l:gl,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pe,B.map.depthTexture.magFilter=pe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,M);let et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let xt=0;xt<j;xt++){let Ct=B.getCamera(xt);if(H.isPointLight){let $=B.camera,D=B.matrix,rt=H.distance||$.far;rt!==$.far&&($.far=rt,$.updateProjectionMatrix()),Ys.setFromMatrixPosition(H.matrixWorld),$.position.copy(Ys),Il.copy($.position),Il.add(h0[xt]),$.up.copy(u0[xt]),$.lookAt(Il),$.updateMatrixWorld(),D.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Xh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Xh,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(xt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a)}n=B.getFrustum(xt),b(g,M,Ct,H,et,this.type)}B.isPointLightShadow!==!0&&this.type===Qi&&S(B,M),B.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(U,L,C)};function S(T,g){let M=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(s.x,s.y,{format:ti,type:pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,m,v,null)}function R(T,g,M,U){let L=null,C=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)L=C;else if(L=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=L.uuid,Z=g.uuid,E=c[z];E===void 0&&(E={},c[z]=E);let F=E[Z];F===void 0&&(F=L.clone(),E[Z]=F,g.addEventListener("dispose",w)),L=F}if(L.visible=g.visible,L.wireframe=g.wireframe,U===Qi?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:d[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=M}return L}function b(T,g,M,U,L,C){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===Qi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let E=t.update(T),F=T.material;if(Array.isArray(F)){let H=E.groups;for(let B=0,tt=H.length;B<tt;B++){let W=H[B],j=F[W.materialIndex];if(j&&j.visible){let et=R(T,j,U,C);T.onBeforeShadow(i,T,g,M,E,et,W),i.renderBufferDirect(M,null,E,et,T,W),T.onAfterShadow(i,T,g,M,E,et,W)}}}else if(F.visible){let H=R(T,F,U,C);T.onBeforeShadow(i,T,g,M,E,H,null),i.renderBufferDirect(M,null,E,H,T,null),T.onAfterShadow(i,T,g,M,E,H,null)}}let Z=T.children;for(let E=0,F=Z.length;E<F;E++)b(Z[E],g,M,U,L,C)}function w(T){T.target.removeEventListener("dispose",w);for(let M in c){let U=c[M],L=T.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function f0(i,t){function e(){let I=!1,K=new he,Y=null,ut=new he(0,0,0,0);return{setMask:function(at){Y!==at&&!I&&(i.colorMask(at,at,at,at),Y=at)},setLocked:function(at){I=at},setClear:function(at,lt,Et,Bt,st){st===!0&&(at*=Bt,lt*=Bt,Et*=Bt),K.set(at,lt,Et,Bt),ut.equals(K)===!1&&(i.clearColor(at,lt,Et,Bt),ut.copy(K))},reset:function(){I=!1,Y=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,Y=null,ut=null,at=null;return{setReversed:function(lt){if(K!==lt){let Et=t.get("EXT_clip_control");lt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),K=lt;let Bt=at;at=null,this.setClear(Bt)}},getReversed:function(){return K},setTest:function(lt){lt?ft(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!I&&(i.depthMask(lt),Y=lt)},setFunc:function(lt){if(K&&(lt=vh[lt]),ut!==lt){switch(lt){case Nr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Fr:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case Br:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=lt}},setLocked:function(lt){I=lt},setClear:function(lt){at!==lt&&(at=lt,K&&(lt=1-lt),i.clearDepth(lt))},reset:function(){I=!1,Y=null,ut=null,at=null,K=!1}}}function s(){let I=!1,K=null,Y=null,ut=null,at=null,lt=null,Et=null,Bt=null,st=null;return{setTest:function(Tt){I||(Tt?ft(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Tt){K!==Tt&&!I&&(i.stencilMask(Tt),K=Tt)},setFunc:function(Tt,Ot,mt){(Y!==Tt||ut!==Ot||at!==mt)&&(i.stencilFunc(Tt,Ot,mt),Y=Tt,ut=Ot,at=mt)},setOp:function(Tt,Ot,mt){(lt!==Tt||Et!==Ot||Bt!==mt)&&(i.stencilOp(Tt,Ot,mt),lt=Tt,Et=Ot,Bt=mt)},setLocked:function(Tt){I=Tt},setClear:function(Tt){st!==Tt&&(i.clearStencil(Tt),st=Tt)},reset:function(){I=!1,K=null,Y=null,ut=null,at=null,lt=null,Et=null,Bt=null,st=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],v=null,f=!1,p=null,S=null,R=null,b=null,w=null,T=null,g=null,M=new Vt(0,0,0),U=0,L=!1,C=null,z=null,Z=null,E=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,tt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=tt>=2);let j=null,et={},xt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),$=new he().fromArray(xt),D=new he().fromArray(Ct);function rt(I,K,Y,ut){let at=new Uint8Array(4),lt=i.createTexture();i.bindTexture(I,lt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<Y;Et++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(K+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return lt}let Mt={};Mt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Vi),ve(!1),se($o),ft(i.CULL_FACE),de(mi);function ft(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Dt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Jt(I,K){return u[I]!==K?(i.bindFramebuffer(I,K),u[I]=K,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function At(I,K){let Y=_,ut=!1;if(I){Y=m.get(K),Y===void 0&&(Y=[],m.set(K,Y));let at=I.textures;if(Y.length!==at.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Et=at.length;lt<Et;lt++)Y[lt]=i.COLOR_ATTACHMENT0+lt;Y.length=at.length,ut=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ut=!0);ut&&i.drawBuffers(Y)}function Yt(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let $t={[_i]:i.FUNC_ADD,[Hc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};$t[Wc]=i.MIN,$t[Xc]=i.MAX;let Gt={[qc]:i.ZERO,[Yc]:i.ONE,[Zc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[th]:i.SRC_ALPHA_SATURATE,[Qc]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[$c]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[nh]:i.ONE_MINUS_CONSTANT_COLOR,[ih]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(I,K,Y,ut,at,lt,Et,Bt,st,Tt){if(I===mi){f===!0&&(Dt(i.BLEND),f=!1);return}if(f===!1&&(ft(i.BLEND),f=!0),I!==Gc){if(I!==p||Tt!==L){if((S!==_i||w!==_i)&&(i.blendEquation(i.FUNC_ADD),S=_i,w=_i),Tt)switch(I){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case Jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",I);break}else switch(I){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jo:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",I);break}R=null,b=null,T=null,g=null,M.set(0,0,0),U=0,p=I,L=Tt}return}at=at||K,lt=lt||Y,Et=Et||ut,(K!==S||at!==w)&&(i.blendEquationSeparate($t[K],$t[at]),S=K,w=at),(Y!==R||ut!==b||lt!==T||Et!==g)&&(i.blendFuncSeparate(Gt[Y],Gt[ut],Gt[lt],Gt[Et]),R=Y,b=ut,T=lt,g=Et),(Bt.equals(M)===!1||st!==U)&&(i.blendColor(Bt.r,Bt.g,Bt.b,st),M.copy(Bt),U=st),p=I,L=!1}function te(I,K){I.side===Xe?Dt(i.CULL_FACE):ft(i.CULL_FACE);let Y=I.side===Ce;K&&(Y=!Y),ve(Y),I.blending===ji&&I.transparent===!1?de(mi):de(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ue(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(I){C!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),C=I)}function se(I){I!==Bc?(ft(i.CULL_FACE),I!==z&&(I===$o?i.cullFace(i.BACK):I===zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),z=I}function Ut(I){I!==Z&&(B&&i.lineWidth(I),Z=I)}function ue(I,K,Y){I?(ft(i.POLYGON_OFFSET_FILL),(E!==K||F!==Y)&&(E=K,F=Y,a.getReversed()&&(K=-K,Y=-Y),i.polygonOffset(K,Y))):Dt(i.POLYGON_OFFSET_FILL)}function Oe(I){I?ft(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function Be(I){I===void 0&&(I=i.TEXTURE0+H-1),j!==I&&(i.activeTexture(I),j=I)}function me(I,K,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+H-1:Y=j);let ut=et[Y];ut===void 0&&(ut={type:void 0,texture:void 0},et[Y]=ut),(ut.type!==I||ut.texture!==K)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(I,K||Mt[I]),ut.type=I,ut.texture=K)}function N(){let I=et[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function re(){try{i.texSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function ct(){try{i.texSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Pt(){try{i.texStorage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function A(){try{i.texStorage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function x(){try{i.texImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function k(){try{i.texImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function nt(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function Q(I,K){d[I]!==K&&(i.pixelStorei(I,K),d[I]=K)}function ot(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function it(I){D.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),D.copy(I))}function q(I,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let ut=Y.get(I);ut===void 0&&(ut=i.getUniformBlockIndex(K,I.name),i.uniformBlockBinding(K,ut,ut),Y.set(I,ut))}function J(I,K,Y){let at=c.get(K).get(I);l[at]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Y),l[at]=Y)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,et={},u={},l={},m=new WeakMap,_=[],v=null,f=!1,p=null,S=null,R=null,b=null,w=null,T=null,g=null,M=new Vt(0,0,0),U=0,L=!1,C=null,z=null,Z=null,E=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Dt,bindFramebuffer:Jt,drawBuffers:At,useProgram:Yt,setBlending:de,setMaterial:te,setFlipSided:ve,setCullFace:se,setLineWidth:Ut,setPolygonOffset:ue,setScissorTest:Oe,activeTexture:Be,bindTexture:me,unbindTexture:N,compressedTexImage2D:ze,compressedTexImage3D:Qt,texImage2D:x,texImage3D:k,pixelStorei:Q,getParameter:nt,updateUBOMapping:q,uniformBlockBinding:J,texStorage2D:Pt,texStorage3D:A,texSubImage2D:re,texSubImage3D:ct,compressedTexSubImage2D:fe,compressedTexSubImage3D:wt,scissor:ot,viewport:it,reset:ht}}function p0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,u,m=new WeakMap,_=new Set,v=new FinalizationRegistry(A=>_.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,x){return f?new OffscreenCanvas(A,x):Ts("canvas")}function S(A,x,k){let nt=1,Q=Pt(A);if((Q.width>k||Q.height>k)&&(nt=k/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(nt*Q.width),it=Math.floor(nt*Q.height);u===void 0&&(u=p(ot,it));let q=x?p(ot,it):u;return q.width=ot,q.height=it,q.getContext("2d").drawImage(A,0,0,ot,it),Rt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+it+")."),q}else return"data"in A&&Rt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function R(A){return A.generateMipmaps}function b(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,x,k,nt,Q,ot=!1){if(A!==null){if(i[A]!==void 0)return i[A];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it;nt&&(it=t.get("EXT_texture_norm16"),it||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(k===i.FLOAT&&(q=i.R32F),k===i.HALF_FLOAT&&(q=i.R16F),k===i.UNSIGNED_BYTE&&(q=i.R8),k===i.UNSIGNED_SHORT&&it&&(q=it.R16_EXT),k===i.SHORT&&it&&(q=it.R16_SNORM_EXT)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.R8UI),k===i.UNSIGNED_SHORT&&(q=i.R16UI),k===i.UNSIGNED_INT&&(q=i.R32UI),k===i.BYTE&&(q=i.R8I),k===i.SHORT&&(q=i.R16I),k===i.INT&&(q=i.R32I)),x===i.RG&&(k===i.FLOAT&&(q=i.RG32F),k===i.HALF_FLOAT&&(q=i.RG16F),k===i.UNSIGNED_BYTE&&(q=i.RG8),k===i.UNSIGNED_SHORT&&it&&(q=it.RG16_EXT),k===i.SHORT&&it&&(q=it.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RG8UI),k===i.UNSIGNED_SHORT&&(q=i.RG16UI),k===i.UNSIGNED_INT&&(q=i.RG32UI),k===i.BYTE&&(q=i.RG8I),k===i.SHORT&&(q=i.RG16I),k===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(q=i.RGB16UI),k===i.UNSIGNED_INT&&(q=i.RGB32UI),k===i.BYTE&&(q=i.RGB8I),k===i.SHORT&&(q=i.RGB16I),k===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),k===i.UNSIGNED_INT&&(q=i.RGBA32UI),k===i.BYTE&&(q=i.RGBA8I),k===i.SHORT&&(q=i.RGBA16I),k===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_SHORT&&it&&(q=it.RGB16_EXT),k===i.SHORT&&it&&(q=it.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let J=ot?As:Ht.getTransfer(Q);k===i.FLOAT&&(q=i.RGBA32F),k===i.HALF_FLOAT&&(q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(q=J===jt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&it&&(q=it.RGBA16_EXT),k===i.SHORT&&it&&(q=it.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function g(A,x){let k;return A?x===null||x===fn||x===yi?k=i.DEPTH24_STENCIL8:x===an?k=i.DEPTH32F_STENCIL8:x===es&&(k=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===yi?k=i.DEPTH_COMPONENT24:x===an?k=i.DEPTH_COMPONENT32F:x===es&&(k=i.DEPTH_COMPONENT16),k}function M(A,x){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==pe&&A.minFilter!==we?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function U(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),v.register(A,x,x)}function L(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),v.unregister(x))}function C(A){Z(A.target)}function z(A){E(A.target)}function Z(A){A.removeEventListener("dispose",C),L(A),H(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function E(A){A.removeEventListener("dispose",z),L(A),tt(A)}function F(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?E(x):Z(x))}_.clear(),d.clear()}function H(A){let x=n.get(A);if(x.__webglInit===void 0)return;let k=A.source,nt=m.get(k);if(nt){let Q=nt[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(A),Object.keys(nt).length===0&&m.delete(k)}n.remove(A)}function B(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let k=A.source,nt=m.get(k);delete nt[x.__cacheKey],a.memory.textures--}function tt(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&Z(k),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ot=0;ot<x.__webglFramebuffer[Q].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[Q][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=A.textures;for(let Q=0,ot=nt.length;Q<ot;Q++){let it=n.get(nt[Q]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(A)}let W=0;function j(){W=0}function et(){return W}function xt(A){W=A}function Ct(){let A=W;return A>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function D(A,x){let k=n.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let nt=A.image;if(nt===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{te(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function rt(A,x){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){te(k,A,x);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function Mt(A,x){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){te(k,A,x);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function ft(A,x){let k=n.get(A);if(A.version>0&&k.__version!==A.version){ve(k,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let Dt={[Wi]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},Jt={[pe]:i.NEAREST,[oh]:i.NEAREST_MIPMAP_NEAREST,[vi]:i.NEAREST_MIPMAP_LINEAR,[we]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},At={[uh]:i.NEVER,[xl]:i.ALWAYS,[dh]:i.LESS,[gl]:i.LEQUAL,[fh]:i.EQUAL,[_l]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function Yt(A,x){if(x.type===an&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===we||x.magFilter===ma||x.magFilter===vi||x.magFilter===On||x.minFilter===we||x.minFilter===ma||x.minFilter===vi||x.minFilter===On)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Dt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Dt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Dt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Jt[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Jt[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pe||x.minFilter!==vi&&x.minFilter!==On||x.type===an&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function $t(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C),U(x));let nt=x.source,Q=m.get(nt);Q===void 0&&(Q={},m.set(nt,Q));let ot=$(x);if(ot!==A.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ot].usedTimes++;let it=Q[A.__cacheKey];it!==void 0&&(Q[A.__cacheKey].usedTimes--,it.usedTimes===0&&B(x)),A.__cacheKey=ot,A.__webglTexture=Q[ot].texture}return k}function Gt(A,x,k){return Math.floor(Math.floor(A/k)/x)}function de(A,x,k,nt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,nt,x.data);else{ot.sort((I,K)=>I.start-K.start);let it=0;for(let I=1;I<ot.length;I++){let K=ot[it],Y=ot[I],ut=K.start+K.count,at=Gt(Y.start,x.width,4),lt=Gt(K.start,x.width,4);Y.start<=ut+1&&at===lt&&Gt(Y.start+Y.count-1,x.width,4)===at?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++it,ot[it]=Y)}ot.length=it+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let I=0,K=ot.length;I<K;I++){let Y=ot[I],ut=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),lt=ut%x.width,Et=Math.floor(ut/x.width),Bt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,lt,Et,Bt,st,k,nt,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function te(A,x,k){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=$t(A,x),ot=x.source;e.bindTexture(nt,A.__webglTexture,i.TEXTURE0+k);let it=n.get(ot);if(ot.version!==it.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=Ht.getPrimaries(Ht.workingColorSpace),Tt=x.colorSpace===zn?null:Ht.getPrimaries(x.colorSpace),Ot=x.colorSpace===zn||st===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=wt(x,J);let ht=r.convert(x.format,x.colorSpace),I=r.convert(x.type),K=T(x.internalFormat,ht,I,x.normalized,x.colorSpace,x.isVideoTexture);Yt(nt,x);let Y,ut=x.mipmaps,at=x.isVideoTexture!==!0,lt=it.__version===void 0||Q===!0,Et=ot.dataReady,Bt=M(x,J);if(x.isDepthTexture)K=g(x.format===Bn,x.type),lt&&(at?e.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ht,I,null));else if(x.isDataTexture)if(ut.length>0){at&&lt&&e.texStorage2D(i.TEXTURE_2D,Bt,K,ut[0].width,ut[0].height);for(let st=0,Tt=ut.length;st<Tt;st++)Y=ut[st],at?Et&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ht,I,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ht,I,Y.data);x.generateMipmaps=!1}else at?(lt&&e.texStorage2D(i.TEXTURE_2D,Bt,K,J.width,J.height),Et&&de(x,J,ht,I)):e.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,ht,I,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){at&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,K,ut[0].width,ut[0].height,J.depth);for(let st=0,Tt=ut.length;st<Tt;st++)if(Y=ut[st],x.format!==mn)if(ht!==null)if(at){if(Et)if(x.layerUpdates.size>0){let Ot=Rl(Y.width,Y.height,x.format,x.type);for(let mt of x.layerUpdates){let ee=Y.data.subarray(mt*Ot/Y.data.BYTES_PER_ELEMENT,(mt+1)*Ot/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,mt,Y.width,Y.height,1,ht,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ht,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ht,I,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,K,Y.width,Y.height,J.depth,0,ht,I,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{at&&lt&&e.texStorage2D(i.TEXTURE_2D,Bt,K,ut[0].width,ut[0].height);for(let st=0,Tt=ut.length;st<Tt;st++)Y=ut[st],x.format!==mn?ht!==null?at?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,Y.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Et&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ht,I,Y.data):e.texImage2D(i.TEXTURE_2D,st,K,Y.width,Y.height,0,ht,I,Y.data)}else if(x.isDataArrayTexture)if(at){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,K,J.width,J.height,J.depth),Et)if(x.layerUpdates.size>0){let st=Rl(J.width,J.height,x.format,x.type);for(let Tt of x.layerUpdates){let Ot=J.data.subarray(Tt*st/J.data.BYTES_PER_ELEMENT,(Tt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,J.width,J.height,1,ht,I,Ot)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,I,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ht,I,J.data);else if(x.isData3DTexture)at?(lt&&e.texStorage3D(i.TEXTURE_3D,Bt,K,J.width,J.height,J.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,I,J.data)):e.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ht,I,J.data);else if(x.isFramebufferTexture){if(lt)if(at)e.texStorage2D(i.TEXTURE_2D,Bt,K,J.width,J.height);else{let st=J.width,Tt=J.height;for(let Ot=0;Ot<Bt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,K,st,Tt,0,ht,I,null),st>>=1,Tt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),J.parentNode!==st){st.appendChild(J),d.add(x),st.onpaint=Tt=>{let Ot=Tt.changedElements;for(let mt of d)Ot.includes(mt.image)&&(mt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Ot=i.RGBA,mt=i.RGBA,ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,mt,ee,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(at&&lt){let st=Pt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Bt,K,st.width,st.height)}for(let st=0,Tt=ut.length;st<Tt;st++)Y=ut[st],at?Et&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,I,Y):e.texImage2D(i.TEXTURE_2D,st,K,ht,I,Y);x.generateMipmaps=!1}else if(at){if(lt){let st=Pt(J);e.texStorage2D(i.TEXTURE_2D,Bt,K,st.width,st.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,I,J)}else e.texImage2D(i.TEXTURE_2D,0,K,ht,I,J);R(x)&&x.mipmapsAutoUpdate===!0&&b(nt),it.__version=ot.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ve(A,x,k){if(x.image.length!==6)return;let nt=$t(A,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let ot=n.get(Q);if(Q.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let it=Ht.getPrimaries(Ht.workingColorSpace),q=x.colorSpace===zn?null:Ht.getPrimaries(x.colorSpace),J=x.colorSpace===zn||it===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,K=[];for(let mt=0;mt<6;mt++)!ht&&!I?K[mt]=S(x.image[mt],!0,s.maxCubemapSize):K[mt]=I?x.image[mt].image:x.image[mt],K[mt]=wt(x,K[mt]);let Y=K[0],ut=r.convert(x.format,x.colorSpace),at=r.convert(x.type),lt=T(x.internalFormat,ut,at,x.normalized,x.colorSpace),Et=x.isVideoTexture!==!0,Bt=ot.__version===void 0||nt===!0,st=Q.dataReady,Tt=M(x,Y);Yt(i.TEXTURE_CUBE_MAP,x);let Ot;if(x.isDepthTexture){if(lt=g(x.format===Bn,x.type),Bt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,lt,Y.width,Y.height,0,ut,at,null)}else if(ht){Et&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,lt,Y.width,Y.height);for(let mt=0;mt<6;mt++){Ot=K[mt].mipmaps;for(let ee=0;ee<Ot.length;ee++){let Me=Ot[ee];x.format!==mn?ut!==null?Et?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,Me.width,Me.height,ut,Me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,lt,Me.width,Me.height,0,Me.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,Me.width,Me.height,ut,at,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,lt,Me.width,Me.height,0,ut,at,Me.data)}}}else{if(Ot=x.mipmaps,Et&&Bt){Ot.length>0&&Tt++;let mt=Pt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,lt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(I){Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,K[mt].width,K[mt].height,ut,at,K[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,lt,K[mt].width,K[mt].height,0,ut,at,K[mt].data);for(let ee=0;ee<Ot.length;ee++){let Gn=Ot[ee].image[mt].image;Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,Gn.width,Gn.height,ut,at,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,lt,Gn.width,Gn.height,0,ut,at,Gn.data)}}else{Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ut,at,K[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,lt,ut,at,K[mt]);for(let ee=0;ee<Ot.length;ee++){let Me=Ot[ee];Et?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,ut,at,Me.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,lt,ut,at,Me.image[mt])}}}R(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ot.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function se(A,x,k,nt,Q,ot){let it=r.convert(k.format,k.colorSpace),q=r.convert(k.type),J=T(k.internalFormat,it,q,k.normalized,k.colorSpace),ht=n.get(x),I=n.get(k);if(I.__renderTarget=x,!ht.__hasExternalTextures){let K=Math.max(1,x.width>>ot),Y=Math.max(1,x.height>>ot);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,J,K,Y,x.depth,0,it,q,null):e.texImage2D(Q,ot,J,K,Y,0,it,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,I.__webglTexture,0,re(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,I.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(A,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let nt=x.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ot=g(x.stencilBuffer,Q),it=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),ot,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,A)}else{let nt=x.textures;for(let Q=0;Q<nt.length;Q++){let ot=nt[Q],it=r.convert(ot.format,ot.colorSpace),q=r.convert(ot.type),J=T(ot.internalFormat,it,q,ot.normalized,ot.colorSpace);ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),J,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(A,x,k){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let ot=nt?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),nt?ft(x.depthTexture,0):D(x.depthTexture,0);let it=Q.__webglTexture,q=re(x),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ht=x.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Un)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,it,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,it,0);else if(x.depthTexture.format===Bn)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,it,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(A){let x=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=nt}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)ue(x.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?ue(x.__webglFramebuffer[0],A,0):ue(x.__webglFramebuffer,A,0);else if(k){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ut(x.__webglDepthbuffer[nt],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ut(x.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(A,x,k){let nt=n.get(A);x!==void 0&&se(nt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Oe(A)}function me(A){let x=A.texture,k=n.get(A),nt=n.get(x);A.addEventListener("dispose",z),U(A);let Q=A.textures,ot=A.isWebGLCubeRenderTarget===!0,it=Q.length>1;if(it||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),ot){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let J=0;J<x.mipmaps.length;J++)k.__webglFramebuffer[q][J]=i.createFramebuffer()}else k.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)k.__webglFramebuffer[q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(it)for(let q=0,J=Q.length;q<J;q++){let ht=n.get(Q[q]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){let J=Q[q];k.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let ht=r.convert(J.format,J.colorSpace),I=r.convert(J.type),K=T(J.internalFormat,ht,I,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=re(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,K,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,k.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)se(k.__webglFramebuffer[q][J],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else se(k.__webglFramebuffer[q],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);R(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(it){for(let q=0,J=Q.length;q<J;q++){let ht=Q[q],I=n.get(ht),K=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,I.__webglTexture),Yt(K,ht),se(k.__webglFramebuffer,A,ht,i.COLOR_ATTACHMENT0+q,K,0),R(ht)&&b(K)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,nt.__webglTexture),Yt(q,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)se(k.__webglFramebuffer[J],A,x,i.COLOR_ATTACHMENT0,q,J);else se(k.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,q,0);R(x)?b(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Oe(A)}function N(A){let x=A.textures;for(let k=0,nt=x.length;k<nt;k++){let Q=x[k];if(R(Q)&&Q.mipmapsAutoUpdate===!0){let ot=w(A),it=n.get(Q).__webglTexture;e.bindTexture(ot,it),b(ot),e.unbindTexture()}}}let ze=[];function Qt(A){if(A.samples>0){if(ct(A)===!1){let x=A.textures,k=A.width,nt=A.height,Q=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(A),q=x.length>1;if(q)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let I=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,k,nt,0,0,k,nt,Q,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ze.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let I=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(A){return Math.min(s.maxSamples,A.samples)}function ct(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function wt(A,x){let k=A.colorSpace,nt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==bs&&k!==zn&&(Ht.getTransfer(k)===jt?(nt!==mn||Q!==Qe)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",k)),x}function Pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=xt,this.setTexture2D=D,this.setTexture2DArray=rt,this.setTexture3D=Mt,this.setTextureCube=ft,this.rebindTextures=Be,this.setupRenderTarget=me,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ct,this.dispose=F}function m0(i,t){function e(n,s=zn){let r,a=Ht.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===mn)return i.RGBA;if(n===Un)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===va)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===ti)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===Gs||n===Hs||n===Vs||n===Ws)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===Aa||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ra||n===Ca||n===Ia||n===Pa||n===Xs||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ra)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return r.COMPRESSED_R11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===La)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===$a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Ka||n===qs||n===Qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:g0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,_=null,v=typeof XRWebGLBinding<"u",f=new Ol,p={},S=e.getContextAttributes(),R=null,b=null,w=[],T=[],g=new kt,M=null,U=null,L=new $e;L.viewport=new he;let C=new $e;C.viewport=new he;let z=[L,C],Z=new da,E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let D=w[$];return D===void 0&&(D=new $i,w[$]=D),D.getTargetRaySpace()},this.getControllerGrip=function($){let D=w[$];return D===void 0&&(D=new $i,w[$]=D),D.getGripSpace()},this.getHand=function($){let D=w[$];return D===void 0&&(D=new $i,w[$]=D),D.getHandSpace()};function H($){let D=T.indexOf($.inputSource);if(D===-1)return;let rt=w[D];rt!==void 0&&(rt.update($.inputSource,$.frame,c||a),rt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",tt);for(let $=0;$<w.length;$++){let D=T[$];D!==null&&(T[$]=null,w[$].disconnect(D))}E=null,F=null,f.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(R),m=null,u=null,d=null,s=null,b=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Mt=null,ft=null;S.depth&&(ft=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=S.stencil?Bn:Un,Mt=S.stencil?yi:fn);let Dt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Je(u.textureWidth,u.textureHeight,{format:mn,type:Qe,depthTexture:new Fn(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Je(m.framebufferWidth,m.framebufferHeight,{format:mn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt($){for(let D=0;D<$.removed.length;D++){let rt=$.removed[D],Mt=T.indexOf(rt);Mt>=0&&(T[Mt]=null,w[Mt].disconnect(rt))}for(let D=0;D<$.added.length;D++){let rt=$.added[D],Mt=T.indexOf(rt);if(Mt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=T.length){T.push(rt),Mt=Dt;break}else if(T[Dt]===null){T[Dt]=rt,Mt=Dt;break}if(Mt===-1)break}let ft=w[Mt];ft&&ft.connect(rt)}}function W($,D){D===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(D.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let D=$.near,rt=$.far;f.texture!==null&&(f.depthNear>0&&(D=f.depthNear),f.depthFar>0&&(rt=f.depthFar)),Z.near=C.near=L.near=D,Z.far=C.far=L.far=rt,(E!==Z.near||F!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),E=Z.near,F=Z.far),Z.layers.mask=$.layers.mask|6,L.layers.mask=Z.layers.mask&-5,C.layers.mask=Z.layers.mask&-3;let Mt=$.parent,ft=Z.cameras;W(Z,Mt);for(let Dt=0;Dt<ft.length;Dt++)W(ft[Dt],Mt);Z.projectionMatrix.copy(L.projectionMatrix),Z.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),j($,Z,Mt)};function j($,D,rt){rt===null?$.matrix.copy(D.matrixWorld):($.matrix.copy(rt.matrixWorld),$.matrix.invert(),$.matrix.multiply(D.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(D.projectionMatrix),$.projectionMatrixInverse.copy(D.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function($){return p[$]};let et=null;function xt($,D){if(h=D.getViewerPose(c||a),_=D,h!==null){let rt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Mt=!1;rt.length!==Z.cameras.length&&(Z.cameras.length=0,Mt=!0);for(let At=0;At<rt.length;At++){let Yt=rt[At],$t=null;if(m!==null)$t=m.getViewport(Yt);else{let de=d.getViewSubImage(u,Yt);$t=de.viewport,At===0&&(t.setRenderTargetTextures(b,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(b))}let Gt=z[At];Gt===void 0&&(Gt=new $e,Gt.layers.enable(At),Gt.viewport=new he,z[At]=Gt),Gt.matrix.fromArray(Yt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Yt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set($t.x,$t.y,$t.width,$t.height),At===0&&(Z.matrix.copy(Gt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Mt===!0&&Z.cameras.push(Gt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let At=d.getDepthInformation(rt[0]);At&&At.isValid&&At.texture&&f.init(At,s.renderState)}if(ft&&ft.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let At=0;At<rt.length;At++){let Yt=rt[At].camera;if(Yt){let $t=p[Yt];$t||($t=new Fs,p[Yt]=$t);let Gt=d.getCameraImage(Yt);$t.sourceTexture=Gt}}}}for(let rt=0;rt<w.length;rt++){let Mt=T[rt],ft=w[rt];Mt!==null&&ft!==void 0&&ft.update(Mt,D,c||a)}et&&et($,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),_=null}let Ct=new Yh;Ct.setAnimationLoop(xt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},x0=new ne,iu=new Nt;iu.set(-1,0,0,0,1,0,0,0,1);function v0(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,El(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,S,R,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,b)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),v(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,S,R):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ce&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ce&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let S=t.get(p),R=S.envMap,b=S.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(x0.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(iu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,S,R){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*S,f.scale.value=R*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,S){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ce&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let S=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y0(i,t,e,n){let s={},r={};function a(S,R){let b=R.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,R){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",f));let w=R.program;n.updateUBOMapping(S,w);let T=t.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let R=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],b=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let T=0,g=b.length;T<g;T++){let M=b[T];if(Array.isArray(M))for(let U=0,L=M.length;U<L;U++)h(M[U],T,U,w);else h(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,b,w){if(u(S,R,b,w)===!0){let T=S.__offset,g=S.value;if(Array.isArray(g)){let M=0;for(let U=0;U<g.length;U++){let L=g[U],C=v(L,!0);d(L,S.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function d(S,R,b){typeof S=="number"||typeof S=="boolean"?R[b]=S:S.isMatrix3?(R[b]=S.elements[0],R[b+1]=S.elements[1],R[b+2]=S.elements[2],R[b+3]=0,R[b+4]=S.elements[3],R[b+5]=S.elements[4],R[b+6]=S.elements[5],R[b+7]=0,R[b+8]=S.elements[6],R[b+9]=S.elements[7],R[b+10]=S.elements[8],R[b+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-b),b):S.toArray(R,b)}function u(S,R,b,w){let T=S.value,g=R+"_"+b;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);let M=w[g],U=!1;for(let L=0;L<T.length;L++)m(T[L],M,L)===!0&&(U=!0);return U}return m(T,w,g)}function m(S,R,b){if(R[b]===void 0)return typeof S=="number"||typeof S=="boolean"?R[b]=S:ArrayBuffer.isView(S)?R[b]=S.slice():R[b]=S.clone(),!0;{let w=R[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return R[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){let R=S.uniforms,b=0,w=16;for(let g=0,M=R.length;g<M;g++){let U=Array.isArray(R[g])?R[g]:[R[g]];for(let L=0,C=U.length;L<C;L++){let z=U[L],Z=Array.isArray(z.value)?z.value:[z.value],E=Array.isArray(R[g])||Array.isArray(z.value),F=b;for(let B=0,tt=Z.length;B<tt;B++){let W=Z[B],j=v(W,E),et=b%w,xt=et%j.boundary,Ct=et+xt;b+=xt,Ct!==0&&w-Ct<j.storage&&(b+=w-Ct),B===0&&(F=b),b+=j.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((b-F)/Float32Array.BYTES_PER_ELEMENT),z.__offset=F}}let T=b%w;return T>0&&(b+=w-T),S.__size=b,S.__cache={},this}function v(S,R){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(S){let R=S.target;R.removeEventListener("dispose",f),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var S0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function M0(){return Tn===null&&(Tn=new Ls(S0,16,16,ti,pn),Tn.name="DFG_LUT",Tn.minFilter=we,Tn.magFilter=we,Tn.wrapS=vn,Tn.wrapT=vn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var qh=class{constructor(t={}){let{canvas:e=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=m,f=new Set([Ma,Sa,ya]),p=new Set([Qe,fn,es,yi,_a,xa]),S=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,T=null,g=[],M=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,C=!1,z=null,Z=null,E=null,F=null;this._outputColorSpace=Ze;let H=0,B=0,tt=null,W=-1,j=null,et=new he,xt=new he,Ct=null,$=new Vt(0),D=0,rt=e.width,Mt=e.height,ft=1,Dt=null,Jt=null,At=new he(0,0,rt,Mt),Yt=new he(0,0,rt,Mt),$t=!1,Gt=new ui,de=new Yr,te=!1,ve=!1,se=new ne,Ut=new O,ue=new he,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function me(){return tt===null?ft:1}let N=n;function ze(y,P){return e.getContext(y,P)}let Qt,re,ct,fe,wt,Pt,A,x,k,nt,Q,ot,it,q,J,ht,I,K,Y,ut,at,lt,Et;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){let P="webgl2";if(N=ze(P,y),N===null)throw ze(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(y){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Lt("WebGLRenderer: "+y.message),y}function Bt(){Qt=new Dm(N),Qt.init(),at=new m0(N,Qt),re=new Mm(N,Qt,t,at),ct=new f0(N,Qt),re.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),Z=N.createFramebuffer(),E=N.createFramebuffer(),F=N.createFramebuffer(),fe=new Fm(N),wt=new jg,Pt=new p0(N,Qt,ct,wt,re,at,fe),A=new Lm(L),x=new Od(N),lt=new ym(N,x),k=new Nm(N,x,fe,lt),nt=new Bm(N,k,x,lt,fe),K=new Om(N,re,Pt),J=new bm(wt),Q=new Qg(L,A,Qt,re,lt,J),ot=new v0(L,wt),it=new e0,q=new o0(Qt),I=new vm(L,A,ct,nt,_,l),ht=new d0(L,nt,re),Et=new y0(N,fe,re,ct),Y=new Sm(N,Qt,fe),ut=new Um(N,Qt,fe),fe.programs=Q.programs,L.capabilities=re,L.extensions=Qt,L.properties=wt,L.renderLists=it,L.shadowMap=ht,L.state=ct,L.info=fe}v!==Qe&&(U=new km(v,e.width,e.height,o,s,r));let st=new Bl(L,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Qt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Qt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(y){y!==void 0&&(ft=y,this.setSize(rt,Mt,!1))},this.getSize=function(y){return y.set(rt,Mt)},this.setSize=function(y,P,X=!0){if(st.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=y,Mt=P,e.width=Math.floor(y*ft),e.height=Math.floor(P*ft),X===!0&&(e.style.width=y+"px",e.style.height=P+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(rt*ft,Mt*ft).floor()},this.setDrawingBufferSize=function(y,P,X){rt=y,Mt=P,ft=X,e.width=Math.floor(y*X),e.height=Math.floor(P*X),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(v===Qe){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(At)},this.setViewport=function(y,P,X,G){y.isVector4?At.set(y.x,y.y,y.z,y.w):At.set(y,P,X,G),ct.viewport(et.copy(At).multiplyScalar(me()).round())},this.getScissor=function(y){return y.copy(Yt)},this.setScissor=function(y,P,X,G){y.isVector4?Yt.set(y.x,y.y,y.z,y.w):Yt.set(y,P,X,G),ct.scissor(xt.copy(Yt).multiplyScalar(me()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(y){ct.setScissorTest($t=y)},this.setOpaqueSort=function(y){Dt=y},this.setTransparentSort=function(y){Jt=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,X=!0){let G=0;if(y){let V=!1;if(tt!==null){let pt=tt.texture.format;V=f.has(pt)}if(V){let pt=tt.texture.type,vt=p.has(pt),dt=I.getClearColor(),_t=I.getClearAlpha(),bt=dt.r,Ft=dt.g,Wt=dt.b;vt?(S[0]=bt,S[1]=Ft,S[2]=Wt,S[3]=_t,N.clearBufferuiv(N.COLOR,0,S)):(R[0]=bt,R[1]=Ft,R[2]=Wt,R[3]=_t,N.clearBufferiv(N.COLOR,0,R))}else G|=N.COLOR_BUFFER_BIT}P&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),I.dispose(),it.dispose(),q.dispose(),Pt.dispose(),wt.dispose(),A.dispose(),nt.dispose(),k.dispose(),lt.dispose(),Et.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Yl),st.removeEventListener("sessionend",Zl),ni.stop()};function Tt(y){y.preventDefault(),ws("WebGLRenderer: Context Lost."),C=!0}function Ot(){ws("WebGLRenderer: Context Restored."),C=!1;let y=fe.autoReset,P=ht.enabled,X=ht.autoUpdate,G=ht.needsUpdate,V=ht.type;Bt(),fe.autoReset=y,ht.enabled=P,ht.autoUpdate=X,ht.needsUpdate=G,ht.type=V}function mt(y){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let P=y.target;P.removeEventListener("dispose",ee),Me(P)}function Me(y){Gn(y),wt.remove(y)}function Gn(y){let P=wt.get(y).programs;P!==void 0&&(P.forEach(function(X){Q.releaseProgram(X)}),y.isShaderMaterial&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,X,G,V,pt){P===null&&(P=Oe);let vt=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=Fu(y,P,X,G,V);ct.setMaterial(G,vt);let _t=X.index,bt=1;if(G.wireframe===!0){if(_t=k.getWireframeAttribute(X),_t===void 0)return;bt=2}let Ft=X.drawRange,Wt=X.attributes.position,yt=Ft.start*bt,Xt=(Ft.start+Ft.count)*bt;pt!==null&&(yt=Math.max(yt,pt.start*bt),Xt=Math.min(Xt,(pt.start+pt.count)*bt)),_t!==null?(yt=Math.max(yt,0),Xt=Math.min(Xt,_t.count)):Wt!=null&&(yt=Math.max(yt,0),Xt=Math.min(Xt,Wt.count));let ge=Xt-yt;if(ge<0||ge===1/0)return;lt.setup(V,G,dt,X,_t);let ae,ie=Y;if(_t!==null&&(ae=x.get(_t),ie=ut,ie.setIndex(ae)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*me()),ie.setMode(N.LINES)):ie.setMode(N.TRIANGLES);else if(V.isLine){let Ie=G.linewidth;Ie===void 0&&(Ie=1),ct.setLineWidth(Ie*me()),V.isLineSegments?ie.setMode(N.LINES):V.isLineLoop?ie.setMode(N.LINE_LOOP):ie.setMode(N.LINE_STRIP)}else V.isPoints?ie.setMode(N.POINTS):V.isSprite&&ie.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ie.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ie=V._multiDrawStarts,St=V._multiDrawCounts,ke=V._multiDrawCount,Kt=_t?x.get(_t).bytesPerElement:1,ii=wt.get(G).currentProgram.getUniforms();for(let Pe=0;Pe<ke;Pe++)ii.setValue(N,"_gl_DrawID",Pe),ie.render(Ie[Pe]/Kt,St[Pe])}else if(V.isInstancedMesh)ie.renderInstances(yt,ge,V.count);else if(X.isInstancedBufferGeometry){let Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,St=Math.min(X.instanceCount,Ie);ie.renderInstances(yt,ge,St)}else ie.render(yt,ge)};function ql(y,P,X,G){z!==null&&y.isNodeMaterial&&z.setObject(G,y),te===!0&&J.setState(y,X,!1),y.transparent===!0&&y.side===Xe&&y.forceSinglePass===!1?(y.side=Ce,y.needsUpdate=!0,cs(y,P,G),y.side=jn,y.needsUpdate=!0,cs(y,P,G),y.side=Xe):cs(y,P,G)}this.compile=function(y,P,X=null){X===null&&(X=y),z!==null&&z.renderStart(y,P,X),T=q.get(X),T.init(P),M.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(P.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),ve=this.localClippingEnabled,te=J.init(this.clippingPlanes,ve),te===!0&&J.setGlobalState(this.clippingPlanes,P),z!==null&&ht.render(T.state.shadowsArray,X,P);let G=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let vt=0;vt<pt.length;vt++){let dt=pt[vt];ql(dt,X,P,V),G.add(dt)}else ql(pt,X,P,V),G.add(pt)}),T=M.pop(),z!==null&&z.renderEnd(),G},this.compileAsync=function(y,P,X=null){let G=this.compile(y,P,X);return new Promise(V=>{function pt(){if(G.forEach(function(vt){let _t=wt.get(vt).currentProgram;(_t===void 0||_t.isReady())&&G.delete(vt)}),G.size===0){V(y);return}setTimeout(pt,10)}Qt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let uo=null;function Nu(y){uo&&uo(y)}function Yl(){ni.stop()}function Zl(){ni.start()}let ni=new Yh;ni.setAnimationLoop(Nu),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(y){uo=y,st.setAnimationLoop(y),y===null?ni.stop():ni.start()},st.addEventListener("sessionstart",Yl),st.addEventListener("sessionend",Zl),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;z!==null&&z.renderStart(y,P);let X=st.enabled===!0&&st.isPresenting===!0,G=U!==null&&(tt===null||X)&&U.begin(L,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(P),P=st.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,P,tt),T=q.get(y,M.length),T.init(P),T.state.textureUnits=Pt.getTextureUnits(),M.push(T),se.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?de.setFromArrayCamera(P):Gt.setFromProjectionMatrix(se,en,P.reversedDepth),ve=this.localClippingEnabled,te=J.init(this.clippingPlanes,ve),w=it.get(y,g.length),w.init(),g.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let vt=L.xr.getDepthSensingMesh();vt!==null&&fo(vt,P,-1/0,L.sortObjects)}fo(y,P,0,L.sortObjects),w.finish(),z!==null&&z.updateLights(T.state.lightsArray),L.sortObjects===!0&&w.sort(Dt,Jt),Be=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Be&&I.addToRenderList(w,y),this.info.autoReset===!0&&this.info.reset(),te===!0&&J.beginShadows();let V=T.state.shadowsArray;if(ht.render(V,y,P),te===!0&&J.endShadows(),(G&&U.hasRenderPass())===!1){let vt=w.opaque,dt=w.transmissive;if(T.setupLights(),P.isArrayCamera){let _t=P.cameras;if(dt.length>0)for(let bt=0,Ft=_t.length;bt<Ft;bt++){let Wt=_t[bt];Jl(vt,dt,y,Wt)}Be&&I.render(y);for(let bt=0,Ft=_t.length;bt<Ft;bt++){let Wt=_t[bt];$l(w,y,Wt,Wt.viewport)}}else dt.length>0&&Jl(vt,dt,y,P),Be&&I.render(y),$l(w,y,P)}tt!==null&&B===0&&(Pt.updateMultisampleRenderTarget(tt),Pt.updateRenderTargetMipmap(tt)),G&&U.end(L),y.isScene===!0&&y.onAfterRender(L,y,P),lt.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(T=M[M.length-1],Pt.setTextureUnits(T.state.textureUnits),te===!0&&J.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,z!==null&&z.renderEnd()};function fo(y,P,X,G){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let vt=P.isArrayCamera?de:Gt;if(!y.frustumCulled||y.intersectsFrustum(vt)){G&&ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(se);let dt=nt.update(y),_t=y.material;_t.visible&&w.push(y,dt,_t,X,ue.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let vt=P.isArrayCamera?de:Gt;if(!y.frustumCulled||y.intersectsFrustum(vt)){let dt=nt.update(y),_t=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ue.copy(y.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ue.copy(dt.boundingSphere.center)),ue.applyMatrix4(y.matrixWorld).applyMatrix4(se)),Array.isArray(_t)){let bt=dt.groups;for(let Ft=0,Wt=bt.length;Ft<Wt;Ft++){let yt=bt[Ft],Xt=_t[yt.materialIndex];Xt&&Xt.visible&&w.push(y,dt,Xt,X,ue.z,yt,P)}}else _t.visible&&w.push(y,dt,_t,X,ue.z,null,P)}}}let pt=y.children;for(let vt=0,dt=pt.length;vt<dt;vt++)fo(pt[vt],P,X,G)}function $l(y,P,X,G){let{opaque:V,transmissive:pt,transparent:vt}=y;T.setupLightsView(X),te===!0&&J.setGlobalState(L.clippingPlanes,X),G&&ct.viewport(et.copy(G)),V.length>0&&js(V,P,X),pt.length>0&&js(pt,P,X),vt.length>0&&js(vt,P,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Jl(y,P,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let yt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Je(1,1,{generateMipmaps:!0,type:yt?pn:Qe,minFilter:On,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let pt=T.state.transmissionRenderTarget[G.id],vt=G.viewport||et;pt.setSize(vt.z*L.transmissionResolutionScale,vt.w*L.transmissionResolutionScale);let dt=L.getRenderTarget(),_t=L.getActiveCubeFace(),bt=L.getActiveMipmapLevel();L.setRenderTarget(pt),L.getClearColor($),D=L.getClearAlpha(),D<1&&L.setClearColor(16777215,.5),L.clear(),Be&&I.render(X);let Ft=L.toneMapping;L.toneMapping=En;let Wt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),te===!0&&J.setGlobalState(L.clippingPlanes,G),js(y,X,G),Pt.updateMultisampleRenderTarget(pt),Pt.updateRenderTargetMipmap(pt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let Xt=0,ge=P.length;Xt<ge;Xt++){let ae=P[Xt],{object:ie,geometry:Ie,material:St,group:ke}=ae;if(St.side===Xe&&ie.layers.test(G.layers)){let Kt=St.side;St.side=Ce,St.needsUpdate=!0,Kl(ie,X,G,Ie,St,ke),St.side=Kt,St.needsUpdate=!0,yt=!0}}yt===!0&&(Pt.updateMultisampleRenderTarget(pt),Pt.updateRenderTargetMipmap(pt))}L.setRenderTarget(dt,_t,bt),L.setClearColor($,D),Wt!==void 0&&(G.viewport=Wt),L.toneMapping=Ft}function js(y,P,X){let G=P.isScene===!0?P.overrideMaterial:null;for(let V=0,pt=y.length;V<pt;V++){let vt=y[V],{object:dt,geometry:_t,group:bt}=vt,Ft=vt.material;Ft.allowOverride===!0&&G!==null&&(Ft=G),dt.layers.test(X.layers)&&Kl(dt,P,X,_t,Ft,bt)}}function Kl(y,P,X,G,V,pt){z!==null&&V.isNodeMaterial&&z.setObject(y,V),y.onBeforeRender(L,P,X,G,V,pt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(L,P,X,G,y,pt),V.transparent===!0&&V.side===Xe&&V.forceSinglePass===!1?(V.side=Ce,V.needsUpdate=!0,L.renderBufferDirect(X,P,G,V,y,pt),V.side=jn,V.needsUpdate=!0,L.renderBufferDirect(X,P,G,V,y,pt),V.side=Xe):L.renderBufferDirect(X,P,G,V,y,pt),y.onAfterRender(L,P,X,G,V,pt)}function Ql(y){let P=0;for(let X of y)X.texture!==null&&P++;return P}function cs(y,P,X){P.isScene!==!0&&(P=Oe);let G=wt.get(y),V=T.state.lights,pt=T.state.shadowsArray,vt=V.state.version,dt=Q.getParameters(y,V.state,pt,P,X,T.state.lightProbeGridArray),_t=Q.getProgramCacheKey(dt),bt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,G.fog=P.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=A.get(y.envMap||G.environment,Ft),G.envMapRotation=G.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,bt===void 0&&(y.addEventListener("dispose",ee),bt=new Map,G.programs=bt,G.programVariants=new Map);let Wt=bt.get(_t);if(Wt!==void 0){if(G.currentProgram===Wt&&G.lightsStateVersion===vt)return tc(y,dt),Wt}else dt.uniforms=Q.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,X,dt),y.onBeforeCompile(dt,L),Wt=Q.acquireProgram(dt,_t),bt.set(_t,Wt),G.uniforms=dt.uniforms;let yt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(yt.clippingPlanes=J.uniform),tc(y,dt),G.needsLights=Bu(y),G.lightsStateVersion=vt,G.needsLights&&(yt.ambientLightColor.value=V.state.ambient,yt.lightProbe.value=V.state.probe,yt.sunLights.value=V.state.sun,yt.sunLightShadows.value=V.state.sunShadow,yt.directionalLights.value=V.state.directional,yt.directionalLightShadows.value=V.state.directionalShadow,yt.spotLights.value=V.state.spot,yt.spotLightShadows.value=V.state.spotShadow,yt.rectAreaLights.value=V.state.rectArea,yt.ltc_1.value=V.state.rectAreaLTC1,yt.ltc_2.value=V.state.rectAreaLTC2,yt.pointLights.value=V.state.point,yt.pointLightShadows.value=V.state.pointShadow,yt.hemisphereLights.value=V.state.hemi,yt.sunShadowMatrix.value=V.state.sunShadowMatrix,yt.sunShadowCascade.value=V.state.sunShadowCascade,yt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,yt.spotLightMatrix.value=V.state.spotLightMatrix,yt.spotLightMap.value=V.state.spotLightMap,yt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Ql(T.state.lightProbeGridArray),G.currentProgram=Wt,G.uniformsList=null,Wt}function Uu(y,P,X,G,V){let pt=wt.get(y),vt=pt.currentProgram.id+","+G+","+V,dt=pt.programVariants.get(vt);return dt===void 0?(dt=cs(y,P,X),pt.programVariants.set(vt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=V),dt}function jl(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=ns.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function tc(y,P){let X=wt.get(y);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Fu(y,P,X,G,V){P.isScene!==!0&&(P=Oe),Pt.resetTextureUnits();let pt=P.fog,vt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?P.environment:null,dt=tt===null?L.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ht.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,bt=A.get(G.envMap||vt,_t),Ft=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),yt=!!X.morphAttributes.position,Xt=!!X.morphAttributes.normal,ge=!!X.morphAttributes.color,ae=En;G.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ae=L.toneMapping);let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ie=ie!==void 0?ie.length:0,St=wt.get(G),ke=T.state.lights;if(te===!0&&(ve===!0||y!==j)){let ce=y===j&&G.id===W;J.setState(G,y,ce)}let Kt=!1,ii=!1;G.version===St.__version?St.needsLights&&St.lightsStateVersion!==ke.state.version||V.isBatchedMesh&&St.batching===!1||!V.isBatchedMesh&&St.batching===!0||V.isBatchedMesh&&St.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&St.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&St.instancing===!1||!V.isInstancedMesh&&St.instancing===!0||V.isSkinnedMesh&&St.skinning===!1||!V.isSkinnedMesh&&St.skinning===!0||V.isInstancedMesh&&St.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&St.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&St.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&St.instancingMorph===!1&&V.morphTexture!==null||St.envMap!==bt||G.fog===!0&&St.fog!==pt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==J.numPlanes||St.numIntersection!==J.numIntersection)||St.vertexAlphas!==Ft||St.vertexTangents!==Wt||St.morphTargets!==yt||St.morphNormals!==Xt||St.morphColors!==ge||St.morphTargetsCount!==Ie||St.numLightProbeGrids!==Ql(T.state.lightProbeGridArray)?Kt=!0:(St.outputColorSpace!==dt||St.toneMapping!==ae)&&(ii=!0):(Kt=!0,St.__version=G.version);let Pe=St.currentProgram;(Kt===!0||ii===!0)&&(Pe=ii===!0?Uu(G,P,V,dt,ae):cs(G,P,V),z&&G.isNodeMaterial&&z.onUpdateProgram(G,Pe,St));let tr=!1,Hn=!1,si=!1,Zt=Pe.getUniforms(),Te=St.uniforms;if(ct.useProgram(Pe.program)&&(tr=!0,Hn=!0,si=!0),G.id!==W&&(W=G.id,Hn=!0),tr||j!==y){ct.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Zt.setValue(N,"projectionMatrix",y.projectionMatrix),Zt.setValue(N,"viewMatrix",y.matrixWorldInverse);let be=Zt.map.cameraPosition;be!==void 0&&be.setValue(N,Ut.setFromMatrixPosition(y.matrixWorld)),re.logarithmicDepthBuffer&&Zt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Zt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Hn=!0,si=!0)}if(St.needsLights&&(ke.state.sunShadowMap.length>0&&Zt.setValue(N,"sunShadowMap",ke.state.sunShadowMap,Pt),ke.state.directionalShadowMap.length>0&&Zt.setValue(N,"directionalShadowMap",ke.state.directionalShadowMap,Pt),ke.state.spotShadowMap.length>0&&Zt.setValue(N,"spotShadowMap",ke.state.spotShadowMap,Pt),ke.state.pointShadowMap.length>0&&Zt.setValue(N,"pointShadowMap",ke.state.pointShadowMap,Pt)),V.isSkinnedMesh){Zt.setOptional(N,V,"bindMatrix"),Zt.setOptional(N,V,"bindMatrixInverse");let ce=V.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Zt.setValue(N,"boneTexture",ce.boneTexture,Pt))}V.isBatchedMesh&&(Zt.setOptional(N,V,"batchingTexture"),Zt.setValue(N,"batchingTexture",V._matricesTexture,Pt),Zt.setOptional(N,V,"batchingIdTexture"),Zt.setValue(N,"batchingIdTexture",V._indirectTexture,Pt),Zt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Zt.setValue(N,"batchingColorTexture",V._colorsTexture,Pt));let ln=X.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&K.update(V,X,Pe),(Hn||St.receiveShadow!==V.receiveShadow)&&(St.receiveShadow=V.receiveShadow,Zt.setValue(N,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&P.environment!==null&&(Te.envMapIntensity.value=P.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=M0()),Hn){if(Zt.setValue(N,"toneMappingExposure",L.toneMappingExposure),St.needsLights&&Ou(Te,si),pt&&G.fog===!0&&ot.refreshFogUniforms(Te,pt),ot.refreshMaterialUniforms(Te,G,ft,Mt,T.state.transmissionRenderTarget[y.id]),St.needsLights&&St.numLightProbeGrids>0){let ce=b,be=0;for(let Rn of T.state.lightProbeGridArray)Rn.texture!==null&&(ce.textures[be]=Rn.texture,ce.min[be]=Rn.boundingBox.min,ce.max[be]=Rn.boundingBox.max,ce.resolution[be]=Rn.resolution,be++);for(let Rn in ce)ce[Rn].length=be;Te.probesSH.value=ce.textures,Te.probesMin.value=ce.min,Te.probesMax.value=ce.max,Te.probesResolution.value=ce.resolution}ns.upload(N,jl(St),Te,Pt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ns.upload(N,jl(St),Te,Pt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Zt.setValue(N,"center",V.center),Zt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Zt.setValue(N,"normalMatrix",V.normalMatrix),Zt.setValue(N,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let ce=G.uniformsGroups;for(let be=0,Rn=ce.length;be<Rn;be++){let nc=ce[be];Et.update(nc,Pe),Et.bind(nc,Pe)}}return Pe}function Ou(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function Bu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,P,X){let G=wt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),wt.get(y.texture).__webglTexture=P,wt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let X=wt.get(y);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,X=0){tt=y,H=P,B=X;let G=null,V=!1,pt=!1;if(y){let dt=wt.get(y);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(y.viewport),xt.copy(y.scissor),Ct=y.scissorTest,ct.viewport(et),ct.scissor(xt),ct.setScissorTest(Ct),W=-1;return}else if(dt.__webglFramebuffer===void 0)Pt.setupRenderTarget(y);else if(dt.__hasExternalTextures)Pt.rebindTextures(y,wt.get(y.texture).__webglTexture,wt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(dt.__boundDepthTexture!==Ft){if(Ft!==null&&wt.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(y)}}let _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(pt=!0);let bt=wt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(bt[P])?G=bt[P][X]:G=bt[P],V=!0):y.samples>0&&Pt.useMultisampledRTT(y)===!1?G=wt.get(y).__webglMultisampledFramebuffer:Array.isArray(bt)?G=bt[X]:G=bt,et.copy(y.viewport),xt.copy(y.scissor),Ct=y.scissorTest}else et.copy(At).multiplyScalar(ft).floor(),xt.copy(Yt).multiplyScalar(ft).floor(),Ct=$t;if(X!==0&&(G=Z),ct.bindFramebuffer(N.FRAMEBUFFER,G)&&ct.drawBuffers(y,G),ct.viewport(et),ct.scissor(xt),ct.setScissorTest(Ct),V){let dt=wt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,dt.__webglTexture,X)}else if(pt){let dt=P;for(let _t=0;_t<y.textures.length;_t++){let bt=wt.get(y.textures[_t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_t,bt.__webglTexture,X,dt)}}else if(y!==null&&X!==0){let dt=wt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,X)}W=-1};function ec(y){let P=wt.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=re.textureFormatReadable(y.format),P.__typeReadable=re.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,X,G,V,pt,vt,dt=0){if(!(y&&y.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&vt!==void 0&&(_t=_t[vt],Array.isArray(_t)&&(_t=_t[0])),_t){ct.bindFramebuffer(N.FRAMEBUFFER,_t);try{let bt=y.textures[dt],Ft=bt.format,Wt=bt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let yt=ec(bt);if(yt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-G&&X>=0&&X<=y.height-V&&N.readPixels(P,X,G,V,at.convert(Ft),at.convert(Wt),pt)}finally{let bt=tt!==null?wt.get(tt).__webglFramebuffer:null;ct.bindFramebuffer(N.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(y,P,X,G,V,pt,vt,dt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&vt!==void 0&&(_t=_t[vt],Array.isArray(_t)&&(_t=_t[0])),_t)if(P>=0&&P<=y.width-G&&X>=0&&X<=y.height-V){ct.bindFramebuffer(N.FRAMEBUFFER,_t);let bt=y.textures[dt],Ft=bt.format,Wt=bt.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let yt=ec(bt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(P,X,G,V,at.convert(Ft),at.convert(Wt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let ge=tt!==null?wt.get(tt).__webglFramebuffer:null;ct.bindFramebuffer(N.FRAMEBUFFER,ge);let ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await xh(N,ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Xt),N.deleteSync(ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,X=0){let G=Math.pow(2,-X),V=Math.floor(y.image.width*G),pt=Math.floor(y.image.height*G),vt=P!==null?P.x:0,dt=P!==null?P.y:0;Pt.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,vt,dt,V,pt),ct.unbindTexture()},this.copyTextureToTexture=function(y,P,X=null,G=null,V=0,pt=0){let vt,dt,_t,bt,Ft,Wt,yt,Xt,ge,ae=y.isCompressedTexture?y.mipmaps[pt]:y.image;if(X!==null)vt=X.max.x-X.min.x,dt=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,bt=X.min.x,Ft=X.min.y,Wt=X.isBox3?X.min.z:0;else{let Zt=Math.pow(2,-V);vt=Math.floor(ae.width*Zt),dt=Math.floor(ae.height*Zt),y.isDataArrayTexture?_t=ae.depth:y.isData3DTexture?_t=Math.floor(ae.depth*Zt):_t=1,bt=0,Ft=0,Wt=0}G!==null?(yt=G.x,Xt=G.y,ge=G.z):(yt=0,Xt=0,ge=0);let ie=at.convert(P.format),Ie=at.convert(P.type),St;P.isData3DTexture?(Pt.setTexture3D(P,0),St=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Pt.setTexture2DArray(P,0),St=N.TEXTURE_2D_ARRAY):(Pt.setTexture2D(P,0),St=N.TEXTURE_2D),ct.activeTexture(N.TEXTURE0),ct.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),ct.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ct.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let ke=ct.getParameter(N.UNPACK_ROW_LENGTH),Kt=ct.getParameter(N.UNPACK_IMAGE_HEIGHT),ii=ct.getParameter(N.UNPACK_SKIP_PIXELS),Pe=ct.getParameter(N.UNPACK_SKIP_ROWS),tr=ct.getParameter(N.UNPACK_SKIP_IMAGES);ct.pixelStorei(N.UNPACK_ROW_LENGTH,ae.width),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ae.height),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,bt),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Ft),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,Wt);let Hn=y.isDataArrayTexture||y.isData3DTexture,si=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let Zt=wt.get(y),Te=wt.get(P),ln=wt.get(Zt.__renderTarget),ce=wt.get(Te.__renderTarget);ct.bindFramebuffer(N.READ_FRAMEBUFFER,ln.__webglFramebuffer),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let be=0;be<_t;be++)Hn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(y).__webglTexture,V,Wt+be),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,pt,ge+be)),N.blitFramebuffer(bt,Ft,bt+vt,Ft+dt,yt,Xt,yt+vt,Xt+dt,N.DEPTH_BUFFER_BIT,N.NEAREST);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||wt.has(y)){let Zt=wt.get(y),Te=wt.get(P);ct.bindFramebuffer(N.READ_FRAMEBUFFER,E),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let ln=0;ln<_t;ln++)Hn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.__webglTexture,V,Wt+ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zt.__webglTexture,V),si?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.__webglTexture,pt,ge+ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,pt),V!==0?N.blitFramebuffer(bt,Ft,bt+vt,Ft+dt,yt,Xt,yt+vt,Xt+dt,N.COLOR_BUFFER_BIT,N.NEAREST):si?N.copyTexSubImage3D(St,pt,yt,Xt,ge+ln,bt,Ft,vt,dt):N.copyTexSubImage2D(St,pt,yt,Xt,bt,Ft,vt,dt);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else si?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(St,pt,yt,Xt,ge,vt,dt,_t,ie,Ie,ae.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(St,pt,yt,Xt,ge,vt,dt,_t,ie,ae.data):N.texSubImage3D(St,pt,yt,Xt,ge,vt,dt,_t,ie,Ie,ae):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,yt,Xt,vt,dt,ie,Ie,ae.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,yt,Xt,ae.width,ae.height,ie,ae.data):N.texSubImage2D(N.TEXTURE_2D,pt,yt,Xt,vt,dt,ie,Ie,ae);ct.pixelStorei(N.UNPACK_ROW_LENGTH,ke),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,ii),ct.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,tr),pt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(St),ct.unbindTexture()},this.initRenderTarget=function(y){wt.get(y).__webglFramebuffer===void 0&&Pt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Pt.setTextureCube(y,0):y.isData3DTexture?Pt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Pt.setTexture2DArray(y,0):Pt.setTexture2D(y,0),ct.unbindTexture()},this.resetState=function(){H=0,B=0,tt=null,ct.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var ss={x:88,z:38,tall:27},b0=i=>i<3||i>ss.tall?0:(ss.tall-i)*.46+(ss.tall-i)%5*.45+1,gn=[null,["snow",0,0,0,0,"snow"],["snowgrass",1,0,2,0,"snowgrass"],["dirt",2,2,2,0,"dirt"],["stone",3,3,3,0,"stone"],["deepslate",4,4,4,0,"deepslate"],["bedrock",5,5,5,0,"bedrock"],["coal",6,6,6,0,"coal"],["iron",7,7,7,0,"iron"],["gold",8,8,8,0,"gold"],["redstone",9,9,9,3,"redstone"],["lapis",10,10,10,0,"lapis"],["emerald",11,11,11,0,"emerald"],["diamond",12,12,12,0,"diamond"],["deep_diamond",13,13,13,0,"deep_diamond"],["deep_redstone",14,14,14,3,"deep_redstone"],["deep_gold",15,15,15,0,"deep_gold"],["log",16,17,17,0,"wood"],["planks",18,18,18,0,"wood"],["leaves",19,19,19,0,"leaves"],["bulb_red",20,20,20,9,"lights"],["bulb_gold",21,21,21,10,"lights"],["bulb_blue",22,22,22,8,"lights"],["ice",23,23,23,0,"ice"],["cobble",24,24,24,0,"stone"],["bricks",25,25,25,0,"stone"],["window",26,18,18,13,"wood"],["present",27,27,27,0,"present"],["glowstone",28,28,28,15,"lights"],["lantern",29,29,29,14,"lights",[5,0,5,11,9,11]],["gold_block",30,30,30,12,"gold"],["red",31,31,31,0,"snow"],["white",32,32,32,0,"snow"],["deep_lapis",34,34,34,0,"deep_lapis"],["amethyst",35,35,35,5,"stone"],["post",16,16,16,0,"wood",[6,0,6,10,16,10]],["layer",0,0,0,0,"snow",[0,0,0,16,2,16]],["path",36,36,36,0,"stone"]],ru=Object.fromEntries(gn.map((i,t)=>[i?i[0]:"air",t])),Mi=gn.map(i=>!!i&&!i[6]&&!/leaves|bulb/.test(i[0])),au=gn.map(i=>!!i&&!i[6]),je=(i,t,e=0)=>{let n=91733^Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483629);return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>16,2246822519),((n^n>>>15)>>>0)/4294967296},zl=i=>i*i*(3-2*i),ro=(i,t,e)=>i+(t-i)*e;function Ks(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=zl(i-n),a=zl(t-s);return ro(ro(je(n,s,e),je(n+1,s,e),r),ro(je(n,s+1,e),je(n+1,s+1,e),r),a)}function ou(i,t,e,n){let s=Math.floor(e),r=zl(e-s);return ro(Ks(i,t,n+s*17),Ks(i,t,n+(s+1)*17),r)}var lu=class{constructor(t){this.blocks=new Uint8Array(11880*60),this.sky=new Uint8Array(11880*60),this.glow=new Uint8Array(11880*60),this.generate(),t?.(this),this.light()}i(t,e,n){return t+132*(n+60*e)}inside(t,e,n){return t>=0&&e>=0&&n>=0&&t<132&&e<90&&n<60}get(t,e,n){return this.inside(t,e,n)?this.blocks[this.i(t,e,n)]:0}set(t,e,n,s){this.inside(t,e,n)&&(this.blocks[this.i(t,e,n)]=ru[s])}ground(t,e){for(let n=89;n>=0;n-=1)if(/snow$|snowgrass|dirt|stone|path|ice/.test(gn[this.get(t,n,e)]?.[0]||""))return n;return 0}top(t,e){for(let n=89;n>=0;n-=1)if(au[this.get(t,n,e)])return n;return 0}generate(){let t=[];for(let e=0;e<60;e+=1)for(let n=0;n<132;n+=1){let s=Math.max(0,(30-e)/30),r=Math.abs(n-132/2)/(132/2),a=46+Ks(n/13,e/13,1)*2.2-.8;a+=s**1.4*(9+Ks(n/10,e/10,2)*15),a+=Math.max(0,r-.5)**1.3*(10+Ks(n/8,e/8,3)*12)*Math.min(1,(68-e)/26),t[n+e*132]=Math.round(a)}for(let e=0;e<60;e+=1)for(let n=0;n<132;n+=1){let s=t[n+e*132];for(let r=0;r<=s;r+=1){let a="stone",o=s-r;if(r===0)a="bedrock";else if(o===0)a=s>59?"snow":"snowgrass";else if(o<=2+je(n,e,4)*2)a="dirt";else{a="stone";let c=je(n>>1,r>>1,(e>>1)+500);je(n,r,e+900)<.62&&(c<.028?a="coal":c<.055?a="iron":c<.066?a="lapis":c<.071?a="emerald":c<.08&&r<24&&(a="diamond"));let d=ou(n/11,r/6.5,e/10,40);o>5&&r>3&&d>.655&&(a="air")}this.set(n,r,e,a)}}this.cave(90,30,57,11,5,13),this.cave(66,17,57,13,6,15);for(let[e,n,s]of[[84,26,55],[95,26,52],[89,26,48],[59,12,55],[72,12,54],[66,12,47],[64,12,57]]){let r=n+4;for(;r>1&&!au[this.get(e,r,s)];)r-=1;this.set(e,r+1,s,"lantern")}for(let e=0;e<90;e+=1){let n=52+Math.floor(je(e,1)*28),s=9+Math.floor(je(e,2)*16),r=38+Math.floor(je(e,3)*20);/stone|deepslate/.test(gn[this.get(n,s,r)]?.[0]||"")&&this.set(n,s,r,e%4?e%3?"amethyst":"diamond":"redstone")}this.house(36,35,11,8),this.house(57,23,9,8),this.house(110,24,10,8),this.bigTree(ss.x,ss.z);for(let[e,n]of[[10,44],[16,30],[5,33],[20,20],[34,14],[52,11],[72,15],[82,12],[121,44],[66,20],[126,28],[24,40],[104,30],[113,50],[108,44],[12,52],[3,50],[92,14],[60,6],[44,8],[27,9],[14,12],[108,18],[31,47],[116,10],[104,8]])this.tree(e,n);for(let e=30;e<77;e+=1){let n=Math.round(46-Math.sin((e-30)/10)*2-Math.max(0,e-46)*.45);for(let s=0;s<2;s+=1)this.set(e,this.ground(e,n+s),n+s,"path");e%8===1&&this.lamp(e,n-2)}for(let[e,n]of[[8,48],[74,55],[106,53]])this.lamp(e,n);for(let[e,n]of[[75,53],[76,54],[78,52],[81,55],[85,54],[86,55],[91,54],[94,55],[95,53],[99,52]])this.set(e,this.ground(e,n)+1,n,"present");for(let e=0;e<60;e+=1)for(let n=0;n<132;n+=1){let s=this.top(n,e),r=gn[this.get(n,s,e)]?.[0];(/^(planks|log|cobble|bricks)$/.test(r)||/leaves|bulb/.test(r)&&je(n,e,77)<.72)&&this.set(n,s+1,e,"layer")}}cave(t,e,n,s,r,a){for(let o=e-r;o<=e+r;o+=1)for(let l=n-a;l<60;l+=1)for(let c=t-s;c<=t+s;c+=1)((c-t)/s)**2+((o-e)/r)**2+((l-n)/a)**2+ou(c/4,o/4,l/4,60)*.55<1.05&&o>e-r+1&&this.set(c,o,l,"air")}tree(t,e){let n=this.top(t,e),s=7+Math.floor(je(t,e,8)*5);if(/snow/.test(gn[this.get(t,n,e)]?.[0])){for(let r=1;r<s;r+=1)this.set(t,n+r,e,"log");for(let r=2;r<=s+1;r+=1){let a=s+1-r,o=a===0?0:Math.min(3,(a%2?1:2)+(a>5?1:0));for(let l=-o;l<=o;l+=1)for(let c=-o;c<=o;c+=1)o&&Math.abs(c)===o&&Math.abs(l)===o||this.get(t+c,n+r,e+l)||this.set(t+c,n+r,e+l,"leaves")}}}bigTree(t,e){let n=this.ground(t,e),s=ss.tall;this.treeBase=n;for(let a=1;a<s;a+=1)for(let[o,l]of[[0,0],[1,0],[0,1],[1,1]])this.set(t+o,n+a,e+l,"log");for(let a=3;a<=s;a+=1){let o=b0(a);for(let l=-16;l<=17;l+=1)for(let c=-16;c<=17;c+=1){let h=Math.hypot(c-.5,l-.5);if(h>o||h<o-4.5||this.get(t+c,n+a,e+l)===ru.log)continue;let d=Math.atan2(l-.5,c-.5)/Math.PI/2+a/6.5,u=h>o-1.05&&d-Math.floor(d)<.17,m=je(c+20,a,l+20);this.set(t+c,n+a,e+l,u&&m<.85?["bulb_gold","bulb_red","bulb_gold","bulb_blue"][Math.floor(m*40)%4]:"leaves")}}let r=n+s+1;for(let[a,o,l]of[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[-1,1,0],[2,1,0],[0,2,0],[1,2,0],[0,3,0],[1,3,0]])this.set(t+a,r+o,e+l,"gold_block");this.set(t,r+1,e+1,"glowstone"),this.set(t+1,r+1,e+1,"glowstone")}house(t,e,n,s){let r=this.ground(t+(n>>1),e+s);for(let o=-1;o<=s;o+=1)for(let l=-1;l<=n;l+=1){for(let c=r+1;c<r+14;c+=1)this.set(t+l,c,e+o,"air");o>=0&&o<s&&l>=0&&l<n||this.ground(t+l,e+o)>=r&&this.set(t+l,r,e+o,"snowgrass")}for(let o=0;o<s;o+=1)for(let l=0;l<n;l+=1){for(let d=this.top(t+l,e+o);d<=r;d+=1)this.set(t+l,d,e+o,"cobble");let c=l===0||o===0||l===n-1||o===s-1,h=(l===0||l===n-1)&&(o===0||o===s-1);for(let d=1;d<=5;d+=1){let u=c&&!h&&d>=2&&d<=3&&(o===s-1||o===0?l%4===2:o%3===2);this.set(t+l,r+d,e+o,c?h?"log":d===1?"cobble":u?"window":"planks":"air")}}let a=t+(n>>1);for(let o=1;o<=2;o+=1)this.set(a,r+o,e+s-1,"air");this.set(a,r+1,e+s-3,"lantern");for(let o=-1;o<=n;o+=1){let l=Math.min(o+1,n-o);for(let c=-1;c<=s;c+=1)if(this.set(t+o,r+5+l,e+c,"log"),c>-1&&c<s&&(c===0||c===s-1))for(let h=6;h<5+l;h+=1)this.set(t+o,r+h,e+c,"planks")}for(let o=0;o<n;o+=2)this.set(t+o,r+5,e+s,["bulb_red","bulb_gold","bulb_blue"][(o>>1)%3]);for(let o=6;o<13;o+=1)this.set(t+2,r+o,e+2,"bricks");(this.smoke||=[]).push([t+2.5,r+13.2,e+2.5])}lamp(t,e){let n=this.ground(t,e);this.set(t,n+1,e,"post"),this.set(t,n+2,e,"post"),this.set(t,n+3,e,"lantern")}light(){let{blocks:t,sky:e,glow:n}=this;e.fill(0),n.fill(0);let s=(o,l)=>{for(let c=0;c<l.length;c+=1){let h=l[c],d=o[h]-1;if(d<=0)continue;let u=h%132,m=Math.floor(h/132)%60,_=Math.floor(h/7920),v=f=>{!Mi[t[f]]&&o[f]<d&&(o[f]=d,l.push(f))};u>0&&v(h-1),u<131&&v(h+1),m>0&&v(h-132),m<59&&v(h+132),_>0&&v(h-7920),_<89&&v(h+7920)}},r=[],a=[];for(let o=0;o<60;o+=1)for(let l=0;l<132;l+=1)for(let c=89;c>=0;c-=1){let h=this.i(l,c,o);if(Mi[t[h]])break;e[h]=15,r.push(h)}for(let o=0;o<t.length;o+=1){let l=t[o]&&gn[t[o]][4];l&&(n[o]=l,a.push(o))}s(e,r),s(n,a)}lightAt(t,e,n){if(n>=60)return[e>45?15:10,0];if(!this.inside(t,e,n))return[15,0];let s=this.i(t,e,n);return[this.sky[s],this.glow[s]]}mesh(t,e,n,s){let r=[],a=[],o=[],l=[];for(let c=n;c<s;c+=1)for(let h=0;h<60;h+=1)for(let d=t;d<e;d+=1){let u=this.blocks[this.i(d,c,h)];if(!u)continue;let m=gn[u],_=m[6];for(let v of A0){let f=d+v.n[0],p=c+v.n[1],S=h+v.n[2];if(p<0||S<0||f<0||f>=132)continue;let R=this.get(f,p,S);if(Mi[R]&&!(_&&v.n[1]>=0)||R===u&&!Mi[u]&&!_&&v.n[0]+v.n[1]+v.n[2]<0)continue;let b=v.n[1]>0?m[2]:v.n[1]<0?m[3]:m[1],w=r.length/3,T=[];for(let g of v.c){let M=_||[0,0,0,16,16,16];r.push(d+M[g[0]*3]/16,c+M[g[1]*3+1]/16,h+M[g[2]*3+2]/16);let U=_?v.u===0?M[g[0]*3]:M[g[2]*3+2]:g[3]*16,L=_&&!v.n[1]?M[g[1]*3+1]:g[4]*16;a.push((b%16*16+.02+U*.9975)/256,1-((b>>4)*16+15.98-L*.9975)/256);let C=[0,0,0],z=[0,0,0];C[v.a]=g[v.a]?1:-1,z[v.b]=g[v.b]?1:-1;let Z=[f+C[0],p+C[1],S+C[2]],E=[f+z[0],p+z[1],S+z[2]],F=[f+C[0]+z[0],p+C[1]+z[1],S+C[2]+z[2]],H=Mi[this.get(...Z)],B=Mi[this.get(...E)],tt=H&&B||Mi[this.get(...F)],W=this.lightAt(f,p,S),j=[W,H?W:this.lightAt(...Z),B?W:this.lightAt(...E),tt?W:this.lightAt(...F)],et=1-(H+B+tt)*.2;T.push(et);let xt=m[4]>=8?15:0;o.push(j.reduce((Ct,$)=>Ct+$[0],0)/60,Math.max(xt,j.reduce((Ct,$)=>Ct+$[1],0)/4)/15,et*v.shade)}T[0]+T[2]>T[1]+T[3]?l.push(w,w+1,w+2,w,w+2,w+3):l.push(w+1,w+2,w+3,w+1,w+3,w)}}return{pos:r,uv:a,lit:o,index:l}}},A0=[{n:[0,1,0],a:0,b:2,u:0,shade:1,c:[[0,1,1,0,0],[1,1,1,1,0],[1,1,0,1,1],[0,1,0,0,1]]},{n:[0,-1,0],a:0,b:2,u:0,shade:.5,c:[[0,0,0,0,0],[1,0,0,1,0],[1,0,1,1,1],[0,0,1,0,1]]},{n:[0,0,1],a:0,b:1,u:0,shade:.8,c:[[0,0,1,0,0],[1,0,1,1,0],[1,1,1,1,1],[0,1,1,0,1]]},{n:[1,0,0],a:2,b:1,u:2,shade:.6,c:[[1,0,1,0,0],[1,0,0,1,0],[1,1,0,1,1],[1,1,1,0,1]]},{n:[-1,0,0],a:2,b:1,u:2,shade:.6,c:[[0,0,0,0,0],[0,0,1,1,0],[0,1,1,1,1],[0,1,0,0,1]]}];var zy="data:image/png;base64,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";var Gy="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAkFBMVEUAAAAAAAEAAQIBAgMAAQMBAgQBAgUCAwYBAgYCAwcDBAgDBQkEBgoDBQoEBgsFBw0FCA4GCRAHChIHCxMEBgwIDBQIDBUJDRcHChEKDxoLEBsKDxsIDBYJDRgMER4MEh8NEyAKDhkLEBwOFCIOFCMOFSQPFiYPFicQFyjZ5P+Ql6VQVmZfZ3qvuMx0fZMPFSVUzqJUAAABHElEQVR42oWTWW7DMAxEh4tQ5f4X7V/ciqQC0k4EOB8aLzA8DxotJOEjwtK8/aUbMdeb3k9e9PYn8iqErptK+Z1eqpCJ5fKJ4LTjYtJFucyJIJV2RDGYBXDpzLgSonQCRMzC3YjkivA59QiPHINQvnTrQzKkArwdengRhPKF+3hQSAHO89mO8CKIwJIAPxq5FmAyxzPCk6gZiCiz/jRvV8SQ8WcR5p4jkCSgrNoaAJpMxzALS8BPQJVVWhMhMUDw72O4hdkFqAq3BJjE1FqMBEa42QeQDBBSuBjDfQwz/wZ4ggQTtoBbhAL4jliT7E4AO90muZbZgUkAbsu8bxT679qo/VbvDmt73NuC2Zfctmh3Zb9tnH3r7Zt31/4v6PpqPDT+u7kAAAAASUVORK5CYII=";var Vy="data:image/png;base64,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";Ht.enabled=!1;var Xy=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function hu(i,{mips:t=0,repeat:e=!1}={}){let n=new Re(i);if(n.magFilter=pe,n.minFilter=pe,n.generateMipmaps=!1,e&&(n.wrapS=n.wrapT=Wi),t){let s=[];for(let r=0;r<=t;r+=1){let a=document.createElement("canvas");a.width=i.width>>r,a.height=i.height>>r,a.getContext("2d",{willReadFrequently:!0}).drawImage(r?s[r-1]:i,0,0,a.width,a.height),s.push(a)}n.image=s[0],n.mipmaps=s,n.minFilter=vi}return n.needsUpdate=!0,n}var R0={torch:{value:new O(0,-99,0)},torchOn:{value:0},flicker:{value:1},time:{value:0},fog:{value:new Vt("#141b3d")}};function qy(i,t={}){return new We({uniforms:{map:{value:i},...R0},vertexShader:`
      attribute vec3 lit; centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
      void main() {
        vUv = uv; vLit = lit;
        vec4 w = modelMatrix * vec4(position, 1.0); vPos = w.xyz;
        vec4 v = viewMatrix * w; vFar = -v.z;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      uniform sampler2D map; uniform vec3 torch; uniform float torchOn; uniform float flicker; uniform vec3 fog;
      centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
      void main() {
        vec4 t = texture2D(map, vUv);
        if (t.a < .4) discard;
        float near = clamp(1.0 - distance(vPos, torch) / 11.0, 0.0, 1.0);
        vec3 light = vec3(.20, .21, .26)
          + vec3(.36, .45, .74) * pow(vLit.x, 1.35)
          + vec3(1.12, .76, .40) * pow(vLit.y, 1.7) * flicker
          + vec3(1.05, .78, .48) * near * near * torchOn * flicker;
        vec3 c = t.rgb * vLit.z * min(light, vec3(1.32, 1.18, 1.08));
        float haze = smoothstep(52.0, 128.0, vFar) * .72;
        gl_FragColor = vec4(mix(c, fog, haze), 1.0);
      }`,...t})}function C0(i){return i.updateMatrix(),i.matrixAutoUpdate=!1,i}function Yy({pos:i,uv:t,lit:e,index:n}){let s=new Ee;return s.setAttribute("position",new oe(i,3)),s.setAttribute("uv",new oe(t,2)),s.setAttribute("lit",new oe(e,3)),s.setIndex(n),s}function Zy(i,t){let e=new xe(new Os(400,24,16),new We({side:Ce,depthWrite:!1,vertexShader:"varying vec3 p; void main() { p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 p; void main() {
      float h = p.y;
      vec3 c = mix(vec3(.31, .22, .40), vec3(.10, .13, .31), smoothstep(-.04, .20, h));
      c = mix(c, vec3(.025, .035, .11), smoothstep(.16, .62, h));
      gl_FragColor = vec4(c, 1.0); }`})),n=[];for(let l=0;l<900;l+=1){let c=Math.random()*Math.PI*2,h=Math.random()**.8*.95+.04,d=Math.sqrt(1-Math.min(.99,h*h));n.push(Math.cos(c)*d*380,h*380,Math.sin(c)*d*380)}let s=new fi(new Ee().setAttribute("position",new oe(n,3)),new di({color:"#dfe6ff",size:2,sizeAttenuation:!1,transparent:!0,opacity:.75,depthWrite:!1})),r=new xe(new An(74,74),new bn({map:hu(i),blending:gi,transparent:!0,depthWrite:!1})),a=hu(t,{repeat:!0});a.repeat.set(.22,.22);let o=new xe(new An(680,680),new bn({map:a,transparent:!0,opacity:.2,color:"#b7c4ff",depthWrite:!1,side:Xe}));return o.rotation.x=-Math.PI/2,o.position.set(132/2,108,-90),{sky:e,stars:s,moon:r,clouds:o}}function $y(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgb(255 255 255 / .75)"),e.addColorStop(.25,"rgb(255 255 255 / .22)"),e.addColorStop(1,"rgb(255 255 255 / 0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new pi(i)}var kl={lantern:["#ffb45c",7],glowstone:["#ffd98a",13],window:["#ffae52",3],bulb_red:["#ff5548",2.4],bulb_gold:["#ffc34d",2.4],bulb_blue:["#58a8ff",2.4]};function Jy(i,t){let e={};return i.blocks.forEach((n,s)=>{let r=gn[n]?.[0];if(!kl[r])return;let a=s%132,o=Math.floor(s/132)%60,l=Math.floor(s/7920);(e[r]||=[]).push(a+.5,l+(r==="lantern"?.35:.5),o+(r==="lantern"?.5:1.06))}),Object.entries(e).map(([n,s])=>C0(new fi(new Ee().setAttribute("position",new oe(s,3)),new di({map:t,color:kl[n][0],size:kl[n][1],transparent:!0,blending:gi,depthWrite:!1}))))}var uu=class{constructor(t=900){this.max=t,this.next=0,this.pos=new Float32Array(t*3).fill(-999),this.vel=new Float32Array(t*3),this.look=new Float32Array(t*4),this.age=new Float32Array(t).fill(9),this.span=new Float32Array(t).fill(1),this.size=new Float32Array(t),this.fall=new Float32Array(t);let e=new Ee;e.setAttribute("position",new He(this.pos,3)),e.setAttribute("look",new He(this.look,4)),this.scale={value:900},this.points=new fi(e,new We({uniforms:{scale:this.scale},transparent:!0,depthWrite:!1,blending:gi,vertexShader:`attribute vec4 look; uniform float scale; varying vec3 c;
        void main() { c = look.rgb; vec4 v = viewMatrix * vec4(position, 1.0); gl_PointSize = clamp(scale * look.a / -v.z, 0.0, 40.0); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec3 c; void main() { // a five pixel cross
        vec2 q = abs(floor(gl_PointCoord * 5.0) - 2.0); if (min(q.x, q.y) > .5) discard;
        gl_FragColor = vec4(c * (q.x + q.y < .5 ? 1.0 : q.x + q.y < 1.5 ? .75 : .35), 1.0); }`})),this.points.frustumCulled=!1}add(t,e,n,s,r,a,o,l,c,h=0){let d=this.next;this.next=(d+1)%this.max,this.pos.set([t,e,n],d*3),this.vel.set([s,r,a],d*3),this.look.set([...o,0],d*4),this.busy=!0,this.age[d]=0,this.span[d]=c,this.size[d]=l,this.fall[d]=h}burst(t,e,n,s,r,a){for(let o=0;o<e;o+=1){let l=Math.random()*Math.PI*2,c=n*(.4+Math.random()*.6);this.add(t.x,t.y,t.z+.4,Math.cos(l)*c,(a?Math.random():Math.sin(l))*c,Math.abs(Math.sin(l))*c*.6,s,r,.5+Math.random()*.5,a)}}step(t){if(this.busy){this.busy=!1;for(let e=0;e<this.max;e+=1){if(this.age[e]>=this.span[e]){this.look[e*4+3]=0;continue}this.busy=!0,this.age[e]+=t,this.vel[e*3+1]-=this.fall[e]*t;for(let n=0;n<3;n+=1)this.pos[e*3+n]+=this.vel[e*3+n]*t;this.look[e*4+3]=this.size[e]*Math.sin(Math.min(1,this.age[e]/this.span[e])*Math.PI)}this.points.geometry.attributes.position.needsUpdate=this.points.geometry.attributes.look.needsUpdate=!0}}};var Ue="idle",Fe="crossed";var du=[[58.3,31.4,"sit",!0],[42.2,43.4,"sit",!0],[43.6,38.4,Ue,!0],[63,28,Fe,!0],[66,26.6,"sit",!0],[110.6,32.4,"sit",!0],[69,23.8,Ue],[73,21.4,"sit"],[76.6,24.4,Fe],[70.4,18.4,Fe],[75.8,17.5,"sit"],[50.6,27,"sit"],[54,29.4,Ue],[106.4,23.4,"sit"],[49.4,35.6,Fe],[53.4,33.8,"sit"],[49.2,43.2,"sit"],[56,37.4,Ue],[60.2,36.2,"sit"],[68.6,33.6,"sit"],[71.6,35.8,Fe],[61.4,42.8,"sit"],[70.2,42.4,Ue],[48,47.4,"sit"],[73.2,30.4,Ue],[74,38.6,Fe],[74.4,43.4,"sit"],[76.4,46.8,Ue],[101.8,50.2,Fe],[104.6,48.6,"sit"],[102.4,45.4,Ue],[104,41.2,"sit"],[103.8,36,Fe]],fu=[[74.3,47,Ue],[77,50,"sit"],[74.6,43,Fe],[72.8,39,"sit"],[74.2,35,Ue],[71.8,31.5,Fe],[74.4,28,"sit"],[70.6,25,Ue],[75.4,24,Fe],[72.8,21.5,"sit"],[70.4,18.4,Ue],[75.8,17.5,"sit"],[101.8,49.6,Fe],[104,46.8,"sit"],[102.2,44,Ue],[104,40.5,Fe],[103.6,36,"sit"],[76.6,52.6,Fe],[80.2,52.6,Ue],[82.4,52.6,"sit"],[84.6,52.6,"sit"],[86.8,52.6,"sit"],[89,52.6,Fe],[91.2,52.6,"sit"],[93.4,52.6,Ue],[95.6,52.4,"sit"],[97.8,52.6,Fe],[100.4,52.6,"sit"],[102.6,52.6,Ue],[80.6,55.9,"sit"],[86,56.1,"sit"],[92.6,56,"sit"],[98,56,"sit"]];function pu(i){let[t,e,n,s=!1]=du[(i*13+6)%du.length],[r,a,o]=fu[(i*13+6)%fu.length];return{at:[t,e],tall:[r,a],roof:s,act:n,tallAct:o}}var I0=["#f2c9a5","#e0ac7e","#c68a5c","#96623c","#6b4329"],P0=["#2b1d14","#4d321d","#7a4c24","#b98a45","#1c1c22","#8a3f22"],L0=["#2f3b5c","#3a3a40","#4a3a2c","#2c4637"];function D0(i){let t=document.createElement("canvas");t.width=t.height=16;let e=t.getContext("2d",{willReadFrequently:!0}),n=Array.from({length:12},()=>[0,0,0,0]);e.drawImage(i,0,0,16,16);let{data:s}=e.getImageData(0,0,16,16),r=0;for(let o=0;o<s.length;o+=4){let[l,c,h]=[s[o]/255,s[o+1]/255,s[o+2]/255],d=Math.max(l,c,h),u=d-Math.min(l,c,h);if(r+=d/256,u<.12)continue;let m=(d===l?(c-h)/u+6:d===c?(h-l)/u+2:(l-c)/u+4)%6*60,_=n[Math.floor(m/30)%12];_[0]+=u,_[1]+=m%30*u,_[2]+=u/d*u}let a=n.reduce((o,l,c)=>l[0]>o[0]?[l[0],c*30+l[1]/l[0],l[2]/l[0]]:o,[0]);return a[0]>5?[a[1],35+a[2]*35,40]:[220,6,25+r*50]}function mu(i,t){let e=7;for(let w of i)e=(e*31+w.codePointAt(0))%2147483647;let n=()=>(e=e*16807%2147483647,e/2147483647),s=w=>w[Math.floor(n()*w.length)];n();let r=[355,60,38];try{r=D0(t)}catch{}let[a,o,l]=r,c=`hsl(${a} ${o}% ${l}%)`,h=l>55?"#b3313a":"#f1ede2",d=s(I0),u=s(P0),m=s(L0),_=n()<.4,v=!_&&n()<.35,f=document.createElement("canvas");f.width=f.height=64;let p=f.getContext("2d",{willReadFrequently:!0}),S=(w,T,g,M,U)=>{p.fillStyle=w,p.fillRect(T,g,M,U)};S(d,0,8,32,8),S(d,16,0,8,8),S(u,8,0,8,8),S(u,0,8,32,3),S(u,24,8,8,_?8:6),S(u,0,11,5,_?5:1),S(u,19,11,5,_?5:1),_&&(S(u,8,11,1,4),S(u,15,11,1,4)),v&&(S(u,8,14,8,2),S(u,6,13,2,3),S(u,16,13,2,3));for(let[w,T]of[[9,10],[14,13]])S("#fff",w,12,1,1),S("#2b2f4a",T,12,1,1);S("#8c4a3c",11,14,2,1);let R=(w,T,g)=>{S(c,w,T,g,12),S(h,w,T+3,g,1);for(let M=0;M<g;M+=2)S(h,w+M,T+5,1,1);S(h,w,T+7,g,1)};S(c,20,16,16,4),R(16,20,24),S("#2a211b",16,31,24,1);for(let[w,T]of[[40,16],[32,48]])S(c,w+4,T,4,4),S(d,w+8,T,4,4),R(w,T+4,16),S(d,w,T+14,16,2);for(let[w,T]of[[0,16],[16,48]])S(m,w+4,T,4,4),S("#1d1815",w+8,T,4,4),S(m,w,T+4,16,12),S("#3b2a20",w,T+13,16,3);S("#c3202c",40,0,8,8),S("#fff",43,3,2,2),S("#c3202c",32,8,32,2),S("#f4f1ea",32,10,32,1);let b=p.getImageData(0,0,64,64);for(let w=0;w<b.data.length;w+=4){let T=.93+n()*.12;for(let g=0;g<3;g+=1)b.data[w+g]*=T}return p.putImageData(b,0,0),f}var gu="data:image/png;base64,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";var _u="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAMuElEQVR4Xu1b+29UxxW+UAoxlJRSlRrvGq8h4Pfu2jy8xsbYoQW1NHi7i73m9UNSYWLsQEioRKo0TYFEIQmElxI1CQFXRSRQE97mbTAOopAqjRJKYwLFQNKUqj/wF5zqO7NnGF/f9drUNqXmSEd3Zs6Z2fnOzJyZe8+sZcWh0rEumhcYS3hmj/ges1k2augQzSI3y3RDsQk6MXnd8FRqSLDoY9dDdH1CMj+RB0OmW+kpMsGbQMUIksfTqUw3FJvagTZ5e8IIbQC7ESDTrfQULX/MR2AxhICUcgEOwFIuBuqKAUyyG8AEf2tGZu8aQMABjMkCUoDfOLuRbpzdQNea3qCvz23iMsg0zNikDeCUNqc/wONpzgLdSk9RvBkAkDfPbqJrTevpauM6unJyLRvimwtvdrsBTCP0mgEEuDkLZPQhQ7616Q26fOJ1ajn2Kv3t2Bq62riWjQKZhhmb2oE20+IDnMD3ig8QoGIEE/y0NDeDbjm8mvlSw0r6omEVXT68mhmG0DBjkwbrxKYTFPC9agAZdSdOHTaUWk68xkAxC1qb1zNjCeAJX6BhxqZ2oE2WbVCMYILvlm0QoymMUZXRBgNkcUoij3rS0MGcBiONMqShE6u+nZ3kHY2wCdy+BJx0RE9kZtsik11EdNpMcTzh2CQNcCb4YHoKsxgBDB2pbzpLE2hHcumgvePCGOXm5ma6cuUK+4Zbt25xGmWQmbqx2pJyRx8iHZNOSRpPgBPwsv6FxQjQMeuYYPE0005yO2iAMkEDsAncqUyMYRpEQKPMNIzMAJRBZgGMdMZuAAHqSxxOp+uepZNblzM3bv2llpn17QDFWB3JBXQswChHHWlnU/VUTqOsozqmMcQIMgMEPGRsAOmUaQD5UfD5z29y2cc7ltGftj/LaZSJ3ARlttUZeSwAoif14K8AXnyX9FPa6sgYr1gPMViMPBhplEHGXh6NoDPS2KX9K+ive1ZoAJev/1uV711BF/es4DTKRN5y4Dn6Yr8qN9tC22b7TnLppJRBR0BK+5K3k11utm8aRIyAkQcLeMjYAKggHQVfPbaKrh03eSU/Ww7/lq4cXUmtx1fR34+tousnX9JpPKW+2aZT+2aZAMFT5FE8XSazvrQJgiHWrFnDM0PSeLJQOimdko7hKPv1uc3MN5o30rWmDdTatIGunlrL+75wa9N6+ip66jPrO7GTPNrHXiGZbR3/WJWPrIiHTjR9QgeOnqPa4Ax68melzEhrvVhUPZGsyhRKCI4jqzqPuX8oldmqzicrkkJJhdnMSLfLx6NFfrIqUxUv9NFzT8ygJ0q89I9PttNXf66LXz8uRTz0/Vk+Bn/hLy0MfP6PpzAjrfVi0ODwOEoszWQWAyQVZjBb5ckMNCUvnVmAm3ndUAz6VrmH9UYWZZM1ZxzVVhTT08HJ9M/P6un62c1x68enqAHOXrhIuw82d9kAVsUYck3x0aWGF+na8Zf105WfRgODozVgtG1yZw2A/iWW+ig5P5MGlY+lFxb9lH41t4RnwL8uHYxfPy4tzOMlgBnQcOJ815dAzXjqH/Fo8MJDgulkLSnUU95uAAbfmSVQ5aeHy7w0pCyLsFzhl5YtmMajj1mg9TpNi/084gDNHYQBKsbQW9v207b3j9KZc5/RqY8+JavSQ1btJOI1CN356Spd4yUr7OY6vMZrAmRFUunLI6vp0qEX6fN9v6arx17mMqsql2CghNmZNDSYo34rqs9cU8icEEq/o1/lJ2u2m/rBOFVZ6jcrU6gffErNRGKfE3arfLVf6VemqvahG4+27jiiRwFp5vr9VH/gDKdFhiWBzisnqToMOQDA4SWUZagfB6CKUXT79m2eBV8eeYnTA8rHKFlNgIaEs9SMWArASt9uAK0f8dCIRzMoscSrZkjYzenEkmxVL+wm11QfuQq8DPzhWZmUVJLDM2pIOOPuDFB/8IzOi8zUMdPoLDrkKsim/rNTaEBFKrkL/QzaZHQYozIwNJZ1kwOZ7BRFP6nES9+OPELW3DHkKszR+tCBriuQwWAHoX5RNiUWZ9CAsIcGlY2hxOIcSpyazTMDBvsh+lOUrQYlHtkBcf7Aadp9oKlTBuARmOKjkcWZ3Bmsz8TibAcDeKlfGCOWxB4c+YRZaVpfjbCHWY1wVH8xlhyAYYYE1AysHKXAYsZBHnazg1UzNJcNM+Dno9WSiUcb3v5QA0ca/Lv36mnzu3t03i4389wp+Ad0qnqCmsYRTzsDMDjIlhQy8IGhR8hagiWh9LUcSwBnCJ0PMJhhcHpsgFyeBWyU6lyyniogKzKavhPKUj6oyscGGBKEk8y9OwNsfqee3tyi0k7yNgaA44QDRIcwAvEMUD2JR6t/KIWsWjjNqAHmjNMG4HRUHzMkqcjL2yjXiXh4y0yelMVpGAfLQclx4EohVyCdXIEsnpEaaCyyAwJv/+NR2rXvtCNgex5TEw4oaYqXvTUMgelrNwCmeb9wKntrV5GPlwH2cdGHXHyA5KE/LJjN7bPPmJfGv5c8KZvXPNpiHzBV5WEsGAXgeVstT45vAAAx17Q9L2mnMqT54FPspZElPvWD0TXczgB6jcNpZfBBRkaUATv4AM5X5/KuMTiYpk6WNQH2DQwWs69mIo88+4DqSbzuef3DZ2B5xCM7IHte0k5lbAB2Uh61DNAhPuw4LAEY5ymsUezTAAqnNl7rM8sSQFr0Wa7eGXhNIx92R5dQgXKK5W5lEMgX+3ln4fqdOQfYpzTYCay9TPTZMZVHD0J8MBrvbACAgrFqAvTdWVm8X3PdqH47A4h+JJXck7GvZ1BCKI2BufLTyV3oU9tcxRje9zFj4PxgXGyzWGLYcjXQWLTy9T9o4EhL3jwCmwyZgIcub4NFap3iIIKRQWcem15MO3fupLq6OgrNfJTXJDw/Oonpz/qRO/qmD0gq8Wv95xf+hH6zaCYtCRcxL60soeVzS2lRWYFeAuIDZAngBWnTigpaszQY3wD2s74wXn4qS/P1i5CwlIk+th/20oWZbAxMVXTenFFIcwejgNmpsRfHiVLpY8QeLvfS8KCPfjAtS+sDyOLgZKqdVUCtZ9Q3CRiiNjiZfjE9j54JTaalZQW0PFRIT5cXs3Hwivz283Np7TOh+Ab4f6AF08f3DaCxaP6MPm6APk0YfTjGPm2EB9QThO1LZ/oS9VngD+gBtaU+vRRwdteWeED3mB7P4VffkaV+QhqMT2LxeoU6rH/f0+M5DF4DihokeUKazkNuGqiN/v1OtZUlBF624EdtwJiAk/MVaNMAWvF+J4B/4cmZ9w8gxBI5jIZPWlW+Nl+WkI47IAsR+IjG/xf59cXLm+e3cARY6/2vEu4UwAAScAVw+ZqEdNx+zxnHX4fwlQh3AXD7nO8en99Cty7ujV//XhMiyTDC3RoAsQJ8M8QdANSXa7cA3z3x/x6mvYfP8r0CXgIL87q+BKp8HPtXn7n9+j8IiP9/8+kH8ev3OuHOQKWHpz3W/+5DH9EHe06pz+SI/0e/+/OMwGdufDrH3QIYCOlqv4rt44MqYv01E1UewU/Iq7LU3QBEnRBTWORXUWP4COTvOdWMV8AdYglIO+XV12AAUA4PX4kR42cjVIzi0DhHhqJfmZHGHQEYDTF/+AfEAji20FPU2eOwgDNB7viwsUMDmHmMNH/XL87hOB/iBhzsROwQgQ3EHQIZ+j4BgiGQ4Q4Az6KeoK68CAkYE9SO3Y20e3+jI2Az/+7v93JkiON6GG0sEQ6dpahwO2YI3xJR8QMlV7E/jgJ1Jvzd0ySBDzDS4G3vH6G6HQ1tAiOm3Mwjps+x/choFcxEzD+Sokaf7xQF+G4ABzyj9wMQ+1cGUHeIu50kRKYLOiA7IDAMsHX7IUfAZn79W7s4sovYPl954aiuh6NG/MIT8ahIUn4aR5+wM2CZIPyNOwAcIO0pQkd1pgNyBthAW3ccbgfYnn/ltfcYlMT2AA47ANK4A8BTf16auiNU4OW7AvADcIIwQo/5gK6QrGdzndcfOEW79qk7RmBTZubfqdtv3BiJXntbom6F8P0gTPnqPL4bgDsCd67EpKrZ0pk7QD1NAsYEiadcs+vIAEhjTfOhByF2rOnaAjW14RRxhoAfkPsByONsEL1dxk4xBpmvy/bXZ053FwkYE5Sk7VPezEOOXYC3vRIv7+s4PGGbQ4dxB4C3vVAa3w3AHQGMPGL+eFfAHQC+aOHwOoz65vcDyOxynf9vSY65JuPIC6DmfQN7HkaAE8QSEB8gSwBX8FubEQpXT/W33I0q37Se/6XKb4ZYAg4G6Mz3gG4zgLzoCMv9ARhB2DSM5EUX/zC9emod/+9Qzv3y/0Mpw7NNOfOGbnk5+g82kzVEh9rO5QAAAABJRU5ErkJggg==";var xu="data:image/png;base64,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";var vu="data:image/png;base64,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";var yu="data:image/png;base64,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";var Su="data:image/png;base64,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";var Mu="data:image/png;base64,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";var bu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAOAUlEQVR4XrVbf5BXVRX/rumMTn/kONlIKApSTU6/1LRJnEr/aXJqAi1rRmTzD51GrdGMJgsYLQVWd0EEQvdrCqwsCmqssWra7MIC/mAVgmgHF9YksXZxaowgIlZP8zn3fe4777773vf7Xe3MnO/9cX7cc84979733n3fSqVSqTQB8aO1pJ38Ns+4Wtrb26V5xnQtZySl66/K5dOmSnu1XZqbHZ+226tKb2trk1RrIYCnEBecMlGePqkiL48/Uf7y+TO0RBsIGsbDOGpP1Y3v2+1V6HhvACWbN/aqsu3b+tVJls+sX6eDOXq7DA8Paxv0trZWpTstpSHIOW1x1Ukf8QEIgwCaG79HSzs+7cMApaNbYowxzYBYWdWZx6CXT8XMp3SXCe1qQAjBOOqohTAA1vkDXz0nEwCOd8W0qVINxoddfpSaEPO+UqlAKSOKCKdlmhGxDEA7zYAUIsP4AMTqNv3hPEqbBeH4uAzKxlfIzHrEIgJIdsZthF1ZlVfuukWG1y2Rg70rRHasUzzYs0Jef/guGVg2J25AFnJOFwXABoEBKJtl2OkbyarWADh2KIlnQLts2dgrf318kXf+3SQAQAQFtERZGeSctnWuATHneQkUOQaabxRDIB40szOeL4ceukPeXLNADvV1yH9eWC3H+tdqfd/qVtm7/Jey6dZrTvXKPGQG8c7G0C6CdN4GADZ4TQGQVhSgugBKnlnfpQP5a36Du+bWdq6Ut566z836H9LZByIY/+x5qNA4AxmHQ+Q2yCBY50Erm+UymoOmSmVGMpNctXVmsa8H/Rl60s6vCYYvc18QoWu7WjrD1vHwEojxkI80q5s07iLkqZxw/HHyqTNPkROO/4BM+eRpgvb5k0/VcvK4D2n5adBPOK6Q7uTz9I8F9Isi8jQwNJyIWd68ebMMDQ3p2nDgwAGtow80y1uki/2xNSR3jV8+bVpmpqZPmSTTL5ooX//ceJkxZaJcf+lkufLCM2XGxZOiM8p2OPPRjKi255yGU9ZpOGwdj/UxGDYgdBp9NjDMAPSBpte43Uevv2SSXPOls+W7XzhTSzh/xQUTZMPMa+Sb550uzVPO0mB864IzPM9VXzxLrvuK44We7du2aol9ONTv6Ok+TaeLHEY/L9cQymRsMBgEZgCdB63Ce3zOFJy5espELb9/ydnq/LJly+QT406WrS23yDfOHS8fH3eyLF68WK66aKIPwo2Xni3NF0/Kz3xQhvQiByyf9zgA1ZfcgZYFY37lRHUWMw9EHX0aXBU2M/SdCyf4Wb3yggly2Wc/qgovO3eCHNnWJa89ukDrIu9qML58zjh1nIGAnnSG3e5RlgE0Ejc0IxF62Y0O+LAQe/0j6Z2oDQiDgJkH0nnQ/Brgr/3zT9dURvnm44vkzcfukbd7lsuxHb+V0aE+DcLBvlXy1pNLZf+jbYrgn3reeC2LZpprQEhHCaNtv91dsEt5jwOI7VZoQ59tIxAtLS06kayjBD3NgKqboa99Zpxe30d2rNf9/PCmVfLOrm55Z+8GGd3fr0EYffX3Svv3poflyJZOeXvjKs0EZAH02Rn0+gsyAMZaepXPGNVU3nscQEw/n12gFxnIDEGb2bZtW7+0Kn2dBGtLU2XP4KuqCCUQjh598RH5x7O/lqEV89SYyHrkAUqBGBSI22WU7N++vV/1YgyPI248GO4VFQD5oBf6YvZFocxoCxgA1yID8M6gm20M8reuJcUDJABnYWBfX1+Km/q0j7QwAByrngCAfzDhhb5G7asJUMwZwWDH/rxF3h14Wo5u75LXOltqDmAD8MqCn8jrj7RqHWkXBkDLkTQI9QYAvNQXs4+TXeekgy1l1QDQuOFhGf1Tt0Z3/7rFsmvprJoGwiik55Y7fqDOY3ZGB3vU2GgATBYUBUCtS0y0vNA3uqsx+3KAdLJK0wDsluHhEWegmSUi23ggerB9qSLqdHTLL26UkSfulSMv/yYTAM9fdfzhmkFkP8eySFvBt2jhfLnz9p8rLlowX57pdrroi3e0CMAEZ7E4cXAGwQ7oDUmCAQQfjIQjdMbK733wTjm061nPS8csf2gw7Eh5uzIBoB02AAgmHAei/jtjA9A7WgQcgEpzA+7JzwCQvDTUO29W+VTXiNef8ndpncbqWBEHUx3Qt9vTSPcZlWQg7cAjO3i8o0VAA2mwNYYDpwZkjUQfDbGOYBchf5gxIT9lyENEn6WhZJ/q2JBeJpmMajQD8OBiFRcZk+8fcTJJynr5PVg7UjkrY/kyMgkfA0dZS2Mf++EkHQ7RBtg7WrQr0GAqBtqF0RpgkcYx5Slv+UNZ6rf8oQwx1efS3uqgg3DWzjzrXAeQJd7RItD0T/b9mCEhko+8GYeCuzytRy4BZp3KFASBtFAf+8eSAVGwA1hjiOHgbLPP8tt6ypPPMM+fXD6WP8vrAsU+IG6AQKsVAI7lHY2AXhLDTy2Twy90yuFXnhDUgXtXt0jP7Gul64YrZf2PrpLBjrnSf89M6b5lunTd8G3pnXOd7Lx/jvJmHAqcCeshbz381hnOrHWeC2CIDASdzUOyIvz9uQfkvy+vlaM7nhTUgW88fo+8MPeH8tzM70nPrGtl35o22XXfHOmdfZ089+NmeWn+TTK4Yq7yhk6xbh0Kty/UeT/Ptl0AHbqts2777k/sm0n75imv89KCc9wviHiHj9tV3E+jfmhTh76stDjy5FIZWjlPts6/WZ6/7XrZee/P5I01C5U/H4D4LmB5QhkEw/KSH7RDfSuz9vV1yFvd98nORT+V52+7QV6ad1POvj8a++inQmwbgOLRvRvk2P5+fXsLhw/3dciB9ctkd/vteryFvn9tWCH7Ou+WgaWzZd9jC+Vg73I1LHQmvBGy9ZjzbKvjwS03aM6+jXJs/1atAw9von23qX2wQ+1bfbcMLKF97rQq5nMKoDbFA6PQVKmc/uEPyuTTXCag7mkF4N7wtPo3PZmytfj1loVCewBNHMPp9P01IKoz2hkAHEdmMDs8oUAYhmHm3BuZ7BsfXZQK5BoB6HJjtNYdgDGDZkCyFtSbATDOdySA/rLXW42AfQ+I9vsQ0wJoKsmAGDS52YltP0X9Y4E0A+q7pGoCF56yNpBt0LBtoe6uR3fNkx4DO2v2+rVtX7ambcrbebZvfm3JMXjJeYFaAIdwh8U2ohs6XBQQDIwbj9RYZ6iVR52G4W3sGsPPdcLOql1DqCMG4MFjMGTxPgClBqfVBcMzlkOTGoi9mEG2Dha1eZ3jPAGGYBZIJyBolINBeEUdziydB693oK1NzwMsXxlw5lnWK+chdLBsxhEkS88MWLIagQ9BQ+nXgmRL46EJEWNBJ4NcC3Aoi2yhLSg9sRa4G5fdOhgM46zZpzg6jLq9ZYUMsJ504+zEMgUAGjIEelFnJniGUmhSeejG5Zizp2RifJqi5JOW7WM9i+5lCF6X5aNtR0vr4INMjl+/0nIfZLogVZWH/J6vBmAtQMCAuQCUgX19VfT+zyKDwsDkHCqBQl4TM2YK9DMDODZ5EBi7pSL9gQwiaPYyKwU7w1DMDEidTN8XWl7yNxLtKG/EQBzZczbR5gsb0nMB6HYBQJ0BqDt76BydYh0K+JQWOk46+qNOvUeATmRB/WuAhUhEy8A+geVnP3XY9lu6V/Q+Ay8D3/F/gAZDRaglVotuoZgXWTC2DBgj8H7fdxjbaj4DNAjFbjsAXW+Y3o/H5xDyzGUvBBp/GvSXzYhbJ3Bmj7P7oy8+qi8oHBcHDEu3onMRwyXg5B/QA9BUvhh4p4mycNdpBBp6GrQBSBZKnNnDeHxHjLN8z+ghG33vfLIlO3kXvLh8FrzzyZ8nPGFMwDdCDWQAjIfhvKnCmT3O7vEqC2f5njEDaRBwmAFZLrL1yafAmedO4gkWwowP2xYazQAGACUQZ/Y4u0cW4CzfMxaATX/oKZfPW27TXzMgz5IHDAQkLx1ImpmnuhAoSyQvA2CdQYm25cdjrD3fDwNAxB0r5YHgw3qB/zDRaTxqo0Q7c39SvsylTrDNgShFY1wrC9ZIRf/B01ZnrHlLjDbPA8j/YPuSzPm+DUD4upx2ARkAzDTqTPcxbZ1QDGQ7vPWkEWxboCx5rLEwDEgaHbcyeHqz5/sMAINAWcrReQaAj9LeoLEAB2Cbg7JNg9j20JTKMkWt0ZQj0gHK4DkDTtjjLLsNUob6KA9kAKwtpVBET43JYmxwllkniMn3RA3K02mLDICVt7I2A0LPyv4DFQUO4gZKnUCbAykNNzbb8ynsMXiURl9GPrgEeH3j/SAdZyZgK4Qc+W12USdlvCNjhdBoZ5g734MBRBpAo2hYKO/QyrvFMCYPxMcM+F7IlUEG7HEyVj/02SDAh1gwIM865V2rSbdaoDbDlVazwHwwYWl0JHQihvXK03iLDAD5Y98YaAC66wsAs5NtZLIPQOaNUGCwxZDGNr4ZwLcD+IYA3xLgmwJ8W7C3s8V/b4BvDw4/3+nb+LYA3xjgWwOmvcOOTBCI/JCCbdCVf/XKjNNjgtTJ7PUP5MAxxxk4nMnjbB5n9L2zrtUze5zd4wyf5/k428cZP9uDy+fqGT7O8q08zvrrkl+RyntHotDoilgXZG+rtrbcLEMd8/SMns8MRJzt6/cHA0/rwwzP999Yu0DP8HGWjzN9nO1D/sV5N+mZ/85Ft+o3AOTPya9Z6OW9IbWgVizC+3zy594TBPD66rv1bB7yOKvHNwU4u8cZPvogi28P8A0CHmjgCM7ucYY/sGSWnulDHv0Dv8rK83uAVP6pQH52oV0KhU6T0FT5H6nn8DEalHfDAAAAAElFTkSuQmCC";var Au="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAEz0lEQVR4Xu1aO47UQBTcBLGLhJAAQYAIyFaIkAsQcQNOs+Rswi2IOAAX2HAlTrAS2nBSQCJBg8pMPdXU9HPbHns80rqkkvt9uvvVc9uzw3ByUsH9e8/X+zAWyoGclJ8fv1p/OztZX784Xd++fdlcYYOIxSpTwQX1ZSyUY0e08svZs2iANwGxWGUquCDwyaN3O76MsVCORqjCG6DiV+9fz9sAiP/962/aBPeHzBzRgNJYjz/E46qnIFaZCiqGdJHq9+bEQjl2RGcN0CbM2gAXrvTmhMwcO6J1zHdASfxs7wAVWGPIzBFiS9SXIMXfqQbwY5BNUPGjfAz6HWujH+8x2HaHVbg/AqUc5jGmazPGTxHmbDUgE/jwwZudFxx8njeELNALJ3GXr66u1jc3N827YbVaNWP4ENPcbC36i+8QFuICQYgEn55/iCbQT1/fRniTXTREqWgIVuElH5uhDaFo+LQxPAHwIZaeAIoEzz9+3RKsPvp1nYylJlN0Jhj+eF4NbXO0GWwCTwDFI1Z8B6hIEEWDFEybcW+C32WlxzIBoXID7FcaE23N+HRy2ojFnQcxhq/ZR4tRDj0BpbvcxkzwvtCGsAm48yDFI5Y2AFTBKlJ96ie7igej4gmBRlxeXjYng2Ncm6AXVGJJZMk3hJsaD4JOp83vNp93MhITuEBn6Z2BMXyIxUIJdK0+dXWGF6ebdNlICyxxacByAo7sEcCRd+IRqL3J+dy6X4kcfZzGYq02MJ7JGliksutneZs4xLShHh/KWm30h8AafGJm9yHF3/740xQ7RRPcRz+bEwJr8Im+aF9OLb5GagiBNSAZBar4UsHuc1v9EP39+mfThDEa4PPbbI5DYA0sGFfSi6bPbc1RMj60CX4zsvpKNschsAZM0C82auui5xdft23LUWrhzKGvRIoF9XFETPci22yOQ2ANmIA7hStJOxa9+O/TTTxHSVEqkGJKLDVBxWf1lWyOQ2ANSMYx1UW27I14+DDmJo0tRShdlIopsZaf1UeqzbpCYA2YgCOHK0lbF3WbOSxKWRPkbMvXvcg2m+MQWAMmZNRFSzboYmqCSmzL172UXovbIbAGThhKF1MTVGJbvu/XlSFwDEy28AiYvC4Vf2wNOEhdd74BesyO7QQc5BFYsGDBYBzjO+OgwF9mB91wwYIFg+DPqtuA+9yeEr6X2vx6TttzOwFva53oNsZuH/IN7/XQJtXuXRcmZNRFSzYYC00E3UvptbgdC3SBT6JdI/Onhu/ndTiZNwr6Luz/qKHzu6zB+WCfeSXsMzegRXRZ7Bgb0KXuFEsDetx94BhPQBQ3BfSZVfIdUKL+A2hf9v7xc2p4gUoILREx/f3PmcX0Z7MoYG54kVqs+zRGIX1ijOM6t+6AF8gi20Qwx31dYmQUMDdQDI+10n1qt8VqNsdz6w6gGH+xYUwfqbbme6xmcxwFzA0Ug1+NvUj+5EWqrT+Heaxmczy37gCKwVdSNoFFNj75/U9tjrvkus1xFDAG8C0qjA3cp7aOIRx2U1jy/wfcjnyJ4Up2mcv9AffB5hhQ22MN4PQk/cvPbYyZzwJBFcAcUm2Ou+S6zTFr8Thtj9P2+ZGgi9Cu0fPdrtHz3c6InH3q1/k7X3aUnuP2nKzV4vHM/gdRutdpYCJWzwAAAABJRU5ErkJggg==";var Eu="data:image/png;base64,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";var Tu="data:image/png;base64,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";var wu="data:image/png;base64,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";var Ru="data:image/png;base64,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";var Cu="data:image/png;base64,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";var Iu="data:image/png;base64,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";var co=Math.PI*2,{sin:It,cos:Gl,abs:kn,max:os,min:as}=Math,on=(i,t=0,e=1)=>as(e,os(t,i)),ls=1.8*.9375/16,oo=32*ls,$0=.6,J0=9,Pu=1.05,Lu=.22,K0=1.5,Q0=24,ho=1,Qs=(i,t)=>{i.rz=-2.65+It(t*9)*.32,i.rx=-.1,i.hz=.1},Vl=(i,t)=>{i.y=kn(It(t*5))*.75,i.rz=-2.6+It(t*10)*.2,i.lz=2.6-It(t*10)*.2},j0={cheer:Vl,waveHard:Qs,wave(i,t){t%7<4.6?Qs(i,t):(i.hz=It(t*1.6)*.08,i.roll=It(t*1.6)*.03)},dance(i,t){let e=t*5.2;i.y=kn(It(e))*.16,i.roll=It(e)*.1,i.twist=It(e)*.3,i.hz=-It(e)*.16,i.rx=-1.5+It(e)*.9,i.lx=-1.5-It(e)*.9,i.rz=.25,i.lz=-.25,i.rl=os(0,It(e))*-.45,i.ll=os(0,-It(e))*-.45},idle(i,t){i.hz=It(t*.7)*.05,i.roll=It(t*.5)*.015,i.hy=It(t*.31)*.2},crossed(i,t){i.rx=i.lx=-.95,i.rz=.85,i.lz=-.85,i.hx=-.06,i.roll=It(t*.5)*.015,i.hy=It(t*.31)*.25},sit(i,t){i.y=-10*ls,i.rl=-1.45,i.ll=-1.5,i.rx=i.lx=-.35,i.hz=It(t*.9)*.05,i.hy=It(t*.31)*.2},flex(i,t){let e=t%8,n=2.15+It(t*12)*.05;i.rz=e<2.4||e>4.8?-n:-.25,i.lz=e>2.4?n:.25,i.hy=e<2.4?-.7:e<4.8?.7:0,i.look=e<4.8?0:1,i.roll=e<2.4?.06:e<4.8?-.06:0},spin(i,t){let e=t%9;e<3.4?(i.spin=(e/3.4)**2*(3-2*e/3.4)*co*3,i.rz=-1.5,i.lz=1.5,i.look=0):e<5.6?(i.roll=It(t*6)*.12*(5.6-e)/2.2,i.hz=It(t*6+1)*.3*(5.6-e)/2.2,i.rz=-.5,i.lz=.5,i.look=0):e<7&&Vl(i,t)},stargaze(i,t,e){i.y=-10*ls,i.look=0,i.rl=-1.35+It(t*2.2+e.phase)*.22,i.ll=-1.35-It(t*2.2+e.phase)*.22,i.hx=-.38+It(t*.5+e.phase)*.12,i.hy=It(t*.37+e.phase)*.4,i.lean=-.12,i.rx=.35,i.lx=.35,i.rz=-.2,i.lz=.2,(t+e.phase*3)%11<2.6&&(i.rx=-2.3,i.rz=-.2,i.hy=0)},walk(i,t,e){let{from:n,to:s,pace:r}=e,a=kn(s-n)/r,o=2.4,l=(t+e.phase)%((a+o)*2),c=l>a+o,h=c?l-a-o:l,d=h<a,u=(s>n?1:-1)*(c?-1:1),m=on(h/a);if(i.at=n+(s-n)*(c?1-m:m),i.yaw=d?u*1.35:0,d){let _=It(t*r*3.1+e.phase)*.75;i.rx=_,i.lx=-_,i.rl=-_,i.ll=_,i.y=kn(_)*.07,i.look=.35}else h<a+1.7&&Qs(i,t)},throws(i,t,e,n){let s=(t+(e.side<0?0:2.4))%4.8,r=(t+(e.side<0?2.4:0))%4.8,a=e.side<0?"r":"l";i.yaw=-e.side*1.3-e.face,i.look=0;let o=s<.7?-2.7*rs(s/.7):s<.95?-2.7+2*rs((s-.7)/.25):-.7*(1-rs(on((s-.95)/.5)));i[`${a}x`]=o,i.twist=-e.side*.3*(s<.7?-rs(s/.7):s<.95?-1+2*rs((s-.7)/.25):1-rs(on((s-.95)/.5))),r>1.6&&r<1.95&&(i.lean=-.35,i.hx=-.3,i.rz=-.9,i.lz=.9),n.ball(e,e[a],(s-.84)/.76)},friends(i,t,e,n){let s=t%Q0,r=e.side,a=r>0,o=r<0?"l":"r",l=r<0?"r":"l",c=-r,h=It(t*2.4);if(i.x=r*ho,i.look=.35,i.closed=a&&t%3.7<.13,s<5)i[`${o}x`]=h*.45,i[`${o}z`]=c*.2,i.roll=-h*.05,i.hz=r*.2,i.look=.15,i.hy=-r*.35,i.y=kn(It(t*2.4))*.06;else if(s<8.4){let d=(s-5.6)*4.6,u=s>5.6?kn(It(d)):0;i.yaw=-r*1.5,i.look=0,i.y=u*.85,i.x=r*(ho-.02),i.rx=i.lx=s>5.6?-1.75-u*.5:-.3,i.hx=-.12,i.rl=-u*.35,i.ll=u*.35,s>5.6&&n.once(e,`five${Math.floor(d/Math.PI+.5)}`)&&a&&n.clap()}else if(s<14)i.yaw=-r*.95,i.x=r*.68,i.look=0,i.sway=It(t*1.7)*.06,i.y=It(t*2.6)*.03,i.closed=a,i[`${o}x`]=-.5,i[`${o}z`]=c*.35,i[`${l}x`]=-1.5,i[`${l}z`]=c*.5,i.hy=r*.6,i.hz=r*.24,i.hx=.06;else if(s<21.6){let d=a&&s>15.6;i.closed=d||a&&s>14.9&&s<15.2,i.y=-10*ls,i.x=r*.9,i.rl=-1.45,i.ll=-1.5,i.look=a?0:.1,i.yaw=0,i[`${l}x`]=-.55,a?(i.lean=d?.04+It(t*1.5)*.02:0,i.roll=d?.13:0,i.hz=d?.5:It(t*2)*.1,i.hx=d?.3:0,i.rx=-.5,i.lx=-.6,d&&n.every("z",1.1,()=>n.float(e,3.5))):(i.lz=1.25+(s>16?It(t*3)*.07:0),i.lx=.3,i.hz=s>16?-.2:0,i.hy=s>17&&s<19.5?.75:.1,i.hx=.1)}else i[`${l}z`]=r*(2.6+It(t*9)*.3),i[`${o}z`]=c*.2,i.hz=r*.12,i.look=.8,i.y=s<22.2?kn(It((s-21.6)*5.2))*.35:0}},Wl=[{name:"frangona",skin:Su,act:"friends",side:-1,at:[64.6,50.4],tall:[89,57.6],turn:.42},{name:"SleepyyTeddy",skin:Tu,act:"friends",side:1,at:[64.6,50.4],tall:[89,57.6],turn:.42},{name:"Drastic_MC",skin:vu,act:"throws",side:-1,at:[53.4,50.2],tall:[78.4,57.4]},{name:"KcinXavi",skin:bu,act:"throws",side:1,at:[58.9,50.2],tall:[83.4,57.4]},{name:"Skibze",skin:Eu,act:"wave",at:[70,50],tall:[94.4,57.4]},{name:"stupdity503",skin:wu,act:"spin",at:[51,45],tall:[80.9,54.4]},{name:"Veamoth",skin:Ru,act:"wave",at:[57.6,44.8],tall:[85.8,54.4]},{name:"Fibolino",skin:yu,act:"dance",at:[64.4,44.4],tall:[92,54.4]},{name:"XdodaX",skin:Cu,act:"flex",at:[75.2,46.6],tall:[96,54.2]},{name:"Cluft",skin:xu,act:"walk",at:[51.6,40.6],to:60.5,pace:1.7,tall:[99.6,55]},{name:"HogSqueezer1ST",skin:Mu,act:"walk",at:[67.4,39.8],to:73.6,pace:1.5,tall:[89,54]},{name:"RetakeEden",skin:Au,act:"stargaze",at:[64.5,31.4],roof:!0,tall:[100.4,57.6]},{name:"8xR",skin:gu,act:"stargaze",at:[45.5,43.4],roof:!0,tall:[77.6,55]},{name:"Badrinio",skin:_u,act:"wave",at:[63.4,34.4],tall:[75.6,57.2]},{name:"Zaynom",skin:Iu,act:"wave",at:[99.2,52.6],tall:[75,54.2]}],rs=i=>i*i*(3-2*i),Du=Wl.map(i=>i.name),IS=i=>Wl.find(t=>t.name===i).skin;function t_(i,t,e,n,s,r,a){let o=[],l=[],c=[],h=[],d=([u,m],_)=>{let v=i/2+_,f=e/2+_,p=a+_,S=a-t-_,R=(b,w,T,g,M,U)=>{let L=o.length/3;b.forEach((C,z)=>{o.push(...C),c.push(1,.66,U),l.push((w+(z===1||z===2?g-.02:.02))/64,1-(T+(z>1?.02:M-.02))/64)}),h.push(L,L+1,L+2,L,L+2,L+3)};R([[-v,S,f],[v,S,f],[v,p,f],[-v,p,f]],u+e,m+e,i,t,.95),R([[v,S,-f],[-v,S,-f],[-v,p,-f],[v,p,-f]],u+e*2+i,m+e,i,t,.72),R([[-v,S,-f],[-v,S,f],[-v,p,f],[-v,p,-f]],u,m+e,e,t,.7),R([[v,S,f],[v,S,-f],[v,p,-f],[v,p,f]],u+e+i,m+e,e,t,.7),R([[-v,p,f],[v,p,f],[v,p,-f],[-v,p,-f]],u+e,m,i,e,1),R([[-v,S,-f],[v,S,-f],[v,S,f],[-v,S,f]],u+e+i,m,i,e,.5)};return d(n,0),d(s,r),{pos:o,uv:l,lit:c,index:h}}function e_(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0),e.getImageData(54,20,1,1).data[3]===0}function n_(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.drawImage(i,0,0);for(let n of[9,13])e.fillStyle="#ffcc99",e.fillRect(n,12,2,1),e.fillStyle="#17120e",e.fillRect(n,13,2,1);return t}var i_=`attribute vec3 lit; attribute float limb; uniform mat4 limbs[6];
  centroid varying vec2 vUv; varying vec3 vLit; varying vec3 vPos; varying float vFar;
  void main() {
    vUv = uv; vLit = lit;
    vec4 w = limbs[int(limb + .5)] * vec4(position, 1.0); vPos = w.xyz;
    vec4 v = viewMatrix * w; vFar = -v.z;
    gl_Position = projectionMatrix * v;
  }`;function s_(i,{bufferOf:t,blockMaterial:e,pixelTexture:n}){let s=e(n(i),{side:Xe,vertexShader:i_}),r=e_(i)?3:4,a=new nn,o=new nn,l={pos:[],uv:[],lit:[],index:[]},c=[],h=[],d=(S,R,b,...w)=>{let T=new nn,g=t_(...w),M=l.pos.length/3;for(let U of g.index)l.index.push(U+M);for(let U of["pos","uv","lit"])for(let L of g[U])l[U].push(L);for(let U=0;U<g.pos.length/3;U+=1)c.push(h.length);return T.position.set(R,b,0),S.add(T),h.push(T),T};o.position.y=12,d(o,0,0,8,12,4,[16,16],[16,32],.25,12);let u=d(o,0,12,8,8,8,[0,0],[32,0],.5,8),m=d(o,-4-r/2,10,r,12,4,[40,16],[40,32],.25,2),_=d(o,4+r/2,10,r,12,4,[32,48],[48,48],.25,2),v=d(a,-2,12,4,12,4,[0,16],[0,32],.24,0),f=d(a,2,12,4,12,4,[16,48],[0,48],.24,0),p=new xe(t(l),s);return p.geometry.setAttribute("limb",new oe(c,1)),p.geometry.boundingSphere=new rn(new O(0,16,0),30),s.uniforms.limbs={value:h.map(S=>S.matrixWorld)},p.onBeforeRender=()=>{s.uniformsNeedUpdate=!0},a.add(o,p),a.scale.setScalar(ls),{root:a,torso:o,head:u,r:m,l:_,rl:v,ll:f,mat:s}}function Xl(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new pi(n);return s.generateMipmaps=!1,s.minFilter=we,s}function r_(i){let t='32px "Mine", "Monocraft", monospace',e=document.createElement("canvas").getContext("2d");e.font=t;let n=Math.ceil(e.measureText(i).width)+16,s=44,r=Xl(n,s,o=>{o.fillStyle="rgb(0 0 0 / .5)",o.fillRect(0,0,n,s),o.font=t,o.textBaseline="middle",o.fillStyle="#fff",o.fillText(i,8,s/2+1)}),a=new Ji(new ci({map:r,transparent:!0,depthWrite:!1}));return a.userData.ratio=n/s,a.renderOrder=6,a}var a_=(i,t)=>Xl(i[0].length*8,i.length*8,e=>i.forEach((n,s)=>[...n].forEach((r,a)=>{t[r]&&(e.fillStyle=t[r],e.fillRect(a*8,s*8,8,8))}))),PS=[".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrrk",".krrrrrk.","..krrrk..","...krk...","....k...."],o_=["kkkkkkk","kwwwwwk","kkkkwwk",".kkwwkk","kkwwkk.","kwwkkkk","kwwwwwk","kkkkkkk"],lo={x:0,y:0,z:0,yaw:0,spin:0,roll:0,sway:0,lean:0,twist:0,hx:0,hy:0,hz:0,rx:0,rz:-.06,lx:0,lz:.06,rl:0,ll:0,look:1},Hl=[.75,.85,1],l_=[1,.82,.4];function LS({scene:i,terrain:t,camera:e,sparks:n,tools:s}){let r=new nn;i.add(r);let a=Xl(64,64,E=>{let F=E.createRadialGradient(32,32,4,32,32,31);F.addColorStop(0,"rgb(8 12 40 / .62)"),F.addColorStop(.55,"rgb(8 12 40 / .34)"),F.addColorStop(1,"rgb(8 12 40 / 0)"),E.fillStyle=F,E.fillRect(0,0,64,64)}),o=new An(2.5,2.1).rotateX(-Math.PI/2),l=[],c={pos:new O},h=new Set;function d(E,F){let H=l.length,B=s_(F,s),tt=r_(E.name),W=new xe(o,new bn({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return r.add(B.root,tt,W),{...E,...B,tag:tt,shadow:W,phase:E.side?0:H*1.37,pose:{...lo},hy:0,hx:0,floor:null,cell:"",glad:2.2,box:new sn,pos:new O,lift:0,tagAt:null,paused:0,age:0,pair:c,eyes:E.name==="SleepyyTeddy"?[B.mat.uniforms.map.value,s.pixelTexture(n_(F))]:null}}let u=a_(o_,{w:"#eef3ff",k:"#27346f"}),m=Array.from({length:18},()=>{let E=new Ji(new ci({map:u,transparent:!0,depthWrite:!1}));return E.visible=!1,E.renderOrder=5,r.add(E),{s:E,age:9,at:new O,r:0}}),_=new xe(new $n(.42,.42,.42),new bn({color:"#f4f8ff"}));_.visible=!1,r.add(_);let v=E=>l.find(F=>F!==E&&F.act===E.act),f=new O,p=new O,S={},R={by:null,hit:!1,start:new O},b=0,w=!1,T={once(E,F){return S[E.name]===F?!1:(S[E.name]=F,!0)},every(E,F,H){b-(S[E]??-9)<F||(S[E]=b,H())},float(E,F){let H=m.find(B=>B.age>2.2);H&&(H.age=0,H.r=Math.random(),H.at.set(E.pos.x+.5,E.pos.y+F,E.pos.z+.7))},clap(){n.burst(f.copy(c.pos).setY(c.pos.y+3.1),10,4,l_,.3,0)},ball(E,F,H){if(H<-.95||H>1.1)return;if(H<0){if(E.busy){R.by=null;return}R.by=E.name,R.hit=!1,F.localToWorld(f.set(0,-10.5,1.5)),R.start.copy(f),_.position.copy(f),_.scale.setScalar(as(1,(H+.95)*4)),_.visible=w=!0;return}if(R.by!==E.name||R.hit)return;let B=v(l.find(tt=>tt.name===E.name));if(p.copy(B.pos).y+=oo*.66,p.x+=B.side*-.5,H>=1){R.hit=!0,n.burst(p,12,4,Hl,.3,10);return}_.position.lerpVectors(R.start,p,H),_.position.y+=It(H*Math.PI)*.9,_.rotation.set(H*5,H*4,0),_.visible=w=!0}},g=!1,M=0,U=null,L=(E,F,H)=>{let B=Math.floor(F),tt=Math.floor(H),W=`${B},${tt}`;return E.cell!==W&&(E.cell=W,E.ground=(E.roof&&!g?t.top(B,tt):t.ground(B,tt))+1),E.ground},C={},z=new O;function Z(E){let[F,H]=g?E.tall:E.at;E.x=F,E.z=H,E.cell="",E.floor=null,E.from=g?F-.6:F,E.goal=g?F+.6:E.to,E.delay=.8*on((F-(g?75:45))/(g?28:58)),E.face=E.turn!==void 0&&!g?E.turn:on(Math.atan2((g?89:80)-F,41),-.5,.5)}return{group:r,people:l,arrange(E){g=E,l.forEach(Z)},async join(E,F,skinOverride){let H=Wl.find(W=>W.name===E)||{name:E,guest:!0,...pu(M)},B=l.find(W=>W.name===E);if(B){B.glad=1.5;return}if(h.has(E))return;h.add(E),H.guest&&(M+=1);let tt=d(H,H.guest?(typeof skinOverride==="string"&&skinOverride.startsWith("data:image/png;base64,")?await s.image(skinOverride).catch(()=>mu(E,F)):mu(E,F)):await s.image(H.skin));Z(tt),l.push(tt),l.sort((W,j)=>!!W.guest-!!j.guest||Du.indexOf(W.name)-Du.indexOf(j.name))},settle(){for(let E of l)E.cell=""},find(E,F){let H=null;for(let B of l){let tt=E.intersectBox(B.box,z);if(!tt)continue;let W=tt.distanceTo(E.origin);W<F&&(F=W,H=B)}return H},update(E,F,{scroll:H=0,still:B,lookAt:tt,poked:W,cheered:j,px:et,view:xt}){b=F,w=!1,U!==null&&(U+=E),(U===null?H>.006:H<.003&&U>4)&&(U=U===null?0:null);for(let D of l){let rt=B||D.age===0,Mt=rt?1:1-Math.exp(-E*11),ft=B?1:on(D.age/$0),Dt=ft===1&&!D.landed;D.age+=E,Object.assign(C,lo),C.at=void 0,C.closed=!1;let Jt=/^(throws|friends)$/.test(D.act)&&!(D.landed&&v(D)?.landed),At=D.act==="friends"&&!Jt;At&&(c.since??=F-5);let Yt=g&&D.tallAct||D.act,$t=D.roof&&!g||Yt==="sit",Gt=j0[Jt||g&&Yt==="stargaze"?"wave":Yt];D.act==="walk"&&D.busy&&(D.paused+=E),Gt(C,At?F-c.since:D.side?F:F+D.phase-D.paused,{...D,to:D.goal,phase:D.side?0:D.phase,pair:c,pos:D.pos},T),Jt&&D.act==="friends"&&(C.x=D.side*ho),D.eyes&&(D.mat.uniforms.map.value=D.eyes[C.closed?1:0]),D.glad=j===D?1.5:os(0,D.glad-E),At||(D.glad>0?(C.lean=C.hx=0,$t?Qs(C,F):(Vl(C,F),C.yaw=0),C.look=1):W===D&&D.act!=="walk"&&($t||(C.yaw=C.y=C.lean=C.spin=0),Qs(C,F),C.look=1));let de=rt||U===null?-1:U-D.delay,te=on((de-Lu)/Pu),ve=It(te*Math.PI),se=de>0&&de<Lu+Pu+(At?.25:K0);if(se){let{at:it}=C;Object.assign(C,lo,{at:it,closed:!1,look:te>0&&te<1?0:.6});let q=$t?1-as(1,ve*1.1):0;C.y=-10*ls*q,At&&(C.x=D.side*ho,C.hz=D.side*.16),te===0?($t||(C.y=-.14,C.lean=.22,C.hx=-.15),C.rx=C.lx=.45):te<1?(At?(C[D.side<0?"lz":"rz"]=-D.side*2.3,C[D.side<0?"rz":"lz"]=D.side*2.4):(C.rz=-2.4,C.lz=2.4,C.spin=(te-It(te*co)/co)*co),C.rl=-.4*ve,C.ll=.4*ve):At||(C.rz=-2.5+It(F*7+D.phase)*.22,C.lz=2.5-It(F*7+D.phase)*.22,C.roll=It(F*3.5+D.phase)*.05),q&&(C.rl=C.rl*(1-q)-1.35*q,C.ll=C.ll*(1-q)-1.35*q),D.leap<1&&te===1&&n.burst(f.copy(D.pos).setY(D.floor+.2),10,4,Hl,.3,12)}if(D.busy=se,D.leap=te,!rt){let it=It(F*1.7+D.phase)*.035;C.rz-=it,C.lz+=it}let Ut=D.pose;for(let it in lo)if(it==="spin"){let q=C.spin-Ut.spin;Ut.spin+=Math.atan2(It(q),Gl(q))*(rt?1:1-Math.exp(-E*(D.busy?11:24)))}else it==="y"||/^(rl|ll)$/.test(it)?Ut[it]+=(C[it]-Ut[it])*(rt?1:1-Math.exp(-E*20)):Ut[it]+=(C[it]-Ut[it])*Mt;let ue=ve*(At?1.9:1.6+D.phase%1*.5)+J0*(1-ft*ft),Oe=Gl(D.face),Be=It(D.face),me=(C.at??D.x)+Ut.x*Oe+Ut.z*Be,N=D.z-Ut.x*Be+Ut.z*Oe,ze=L(D,me,N);D.floor=D.floor===null||rt?ze:D.floor+(ze-D.floor)*(1-Math.exp(-E*10)),D.pos.set(me,D.floor+Ut.y+ue,N),Dt&&(D.landed=!0,B||n.burst(f.copy(D.pos).setY(D.floor+.2),16,5,Hl,.3,12)),D.root.position.copy(D.pos),D.root.rotation.set(0,D.face+Ut.yaw+Ut.spin,Ut.roll+Ut.sway,"YXZ"),D.torso.rotation.set(Ut.lean,Ut.twist,0),D.r.rotation.set(Ut.rx,0,Ut.rz),D.l.rotation.set(Ut.lx,0,Ut.lz),D.rl.rotation.x=Ut.rl,D.ll.rotation.x=Ut.ll,z.copy(D.pos).y+=oo*.85;let Qt=tt||e.position,re=D.face+Ut.yaw+Ut.spin,ct=Math.atan2(Qt.x-z.x,Qt.z-z.z)-re;ct=Math.atan2(It(ct),Gl(ct));let fe=on(-Math.atan2(Qt.y-z.y,Math.hypot(Qt.x-z.x,Qt.z-z.z)),-.6,.5);D.hy+=(on(ct,-1,1)*Ut.look-D.hy)*(rt?1:1-Math.exp(-E*7)),D.hx+=(fe*Ut.look-D.hx)*(rt?1:1-Math.exp(-E*7)),D.head.rotation.set(on(D.hx+Ut.hx,-1,.8),on(D.hy+Ut.hy,-1.2,1.2),Ut.hz,"YXZ"),D.shadow.position.set(me,D.floor+.03,N),D.shadow.material.opacity=on(1-os(0,Ut.y+ue)*.5,.2,1);let wt=e.position.z-N,Pt=wt*et,A=Pt*(D===W?21:17);D.tag.scale.set(A*D.tag.userData.ratio,A,1);let x=D.floor+as(0,Ut.y)+oo+.55;z.set(me,x,N+.2).project(e);let k=A/Pt,nt=z.x*xt.w/2,Q=z.y*xt.h/2,ot=k*D.tag.userData.ratio/2;D.tagAt={X:nt,Y:Q,half:ot,pxH:k,unit:Pt,x:me,y:x+os(0,Ut.y)+ue+A/2,z:N+.2},D.box.min.set(me-1,D.floor,N-.7),D.box.max.set(me+1,D.pos.y+oo,N+.7)}let Ct=[];for(let D of l){let rt=D.tagAt;if(D.tag.visible=!g||D.act==="friends"||D===W||D.age<5,!D.tag.visible)continue;let Mt=0;for(let ft=!0,Dt=0;ft&&Dt<8;Dt+=1){ft=!1;for(let Jt of Ct)kn(rt.X-Jt.X)<rt.half+Jt.half+3&&kn(rt.Y+Mt-Jt.Y)<(rt.pxH+Jt.pxH)/2+1&&(Mt=Jt.Y+(rt.pxH+Jt.pxH)/2+1.5-rt.Y,ft=!0)}if(D.guest&&D!==W&&D.age>5&&Mt>rt.pxH*1.3){D.tag.visible=!1;continue}Ct.push({...rt,Y:rt.Y+Mt}),D.lift+=(Mt-D.lift)*(B?1:1-Math.exp(-E*11)),D.tag.position.set(rt.x,rt.y+D.lift*rt.unit,rt.z)}let $=l.filter(D=>D.act==="friends");$.length===2&&c.pos.copy($[0].pos).add($[1].pos).multiplyScalar(.5),_.visible=w&&!B;for(let D of m){if(D.age+=E,D.s.visible=!B&&D.age<2.2,!D.s.visible)continue;let rt=D.age/2.2,Mt=(.55+rt*.4)*as(1,D.age*6);D.s.position.set(D.at.x+It(D.age*3+D.r*6)*.18+rt*.9,D.at.y+rt*2,D.at.z),D.s.scale.set(Mt*7/8,Mt,1),D.s.material.opacity=as(1,(1-rt)*2.2)}}}}export{gi as a,pe as b,bs as c,nd as d,kt as e,O as f,Re as g,ne as h,nn as i,ko as j,He as k,oe as l,Ee as m,ci as n,Ji as o,bn as p,xe as q,Go as r,Zr as s,Ho as t,fi as u,$n as v,Wo as w,An as x,Os as y,We as z,$e as A,qo as B,qh as C,ss as D,b0 as E,gn as F,lu as G,zy as H,Gy as I,Vy as J,Xy as K,hu as L,R0 as M,qy as N,C0 as O,Yy as P,Zy as Q,$y as R,Jy as S,uu as T,ls as U,oo as V,j0 as W,Du as X,IS as Y,n_ as Z,s_ as _,Xl as $,r_ as aa,a_ as ba,PS as ca,o_ as da,lo as ea,LS as fa};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
