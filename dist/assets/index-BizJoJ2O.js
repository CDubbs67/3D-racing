(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Po="174",Ih=0,lc=1,Lh=2,Cl=1,Rl=2,Dn=3,Jn=0,Ze=1,Ge=2,qn=0,Wi=1,pe=2,hc=3,fc=4,Dh=5,di=100,Uh=101,Nh=102,Fh=103,Oh=104,zh=200,Bh=201,kh=202,Gh=203,Da=204,Ua=205,Hh=206,Vh=207,Wh=208,Xh=209,Yh=210,qh=211,Zh=212,$h=213,Kh=214,Na=0,Fa=1,Oa=2,$i=3,za=4,Ba=5,ka=6,Ga=7,Pl=0,Jh=1,jh=2,Zn=0,Qh=1,tf=2,ef=3,Il=4,nf=5,sf=6,rf=7,Ll=300,Ki=301,Ji=302,Er=303,Ha=304,kr=306,ve=1e3,gi=1001,Va=1002,nn=1003,af=1004,Vs=1005,Sn=1006,Kr=1007,xi=1008,zn=1009,Dl=1010,Ul=1011,Cs=1012,Io=1013,_i=1014,bn=1015,Ns=1016,Lo=1017,Do=1018,ji=1020,Nl=35902,Fl=1021,Ol=1022,xn=1023,zl=1024,Bl=1025,Xi=1026,Qi=1027,Uo=1028,No=1029,kl=1030,Fo=1031,Oo=1033,_r=33776,vr=33777,Mr=33778,yr=33779,Wa=35840,Xa=35841,Ya=35842,qa=35843,Za=36196,$a=37492,Ka=37496,Ja=37808,ja=37809,Qa=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,co=37819,lo=37820,ho=37821,wr=36492,fo=36494,uo=36495,Gl=36283,po=36284,mo=36285,go=36286,of=3200,cf=3201,Hl=0,lf=1,Yn="",Ft="srgb",ts="srgb-linear",Ar="linear",de="srgb",Si=7680,uc=519,hf=512,ff=513,uf=514,Vl=515,df=516,pf=517,mf=518,gf=519,xo=35044,dc="300 es",Nn=2e3,Cr=2001;class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pc=1234567;const Ss=Math.PI/180,Rs=180/Math.PI;function Tn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function zo(s,t){return(s%t+t)%t}function xf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _f(s,t,e){return s!==t?(e-s)/(t-s):0}function bs(s,t,e){return(1-e)*s+e*t}function vf(s,t,e,n){return bs(s,t,1-Math.exp(-e*n))}function Mf(s,t=1){return t-Math.abs(zo(s,t*2)-t)}function yf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function wf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Sf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bf(s,t){return s+Math.random()*(t-s)}function Tf(s){return s*(.5-Math.random())}function Ef(s){s!==void 0&&(pc=s);let t=pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Af(s){return s*Ss}function Cf(s){return s*Rs}function Rf(s){return(s&s-1)===0&&s!==0}function Pf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function If(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lf(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const he={DEG2RAD:Ss,RAD2DEG:Rs,generateUUID:Tn,clamp:Zt,euclideanModulo:zo,mapLinear:xf,inverseLerp:_f,lerp:bs,damp:vf,pingpong:Mf,smoothstep:yf,smootherstep:wf,randInt:Sf,randFloat:bf,randFloatSpread:Tf,seededRandom:Ef,degToRad:Af,radToDeg:Cf,isPowerOfTwo:Rf,ceilPowerOfTwo:Pf,floorPowerOfTwo:If,setQuaternionFromProperEuler:Lf,normalize:fe,denormalize:mn};class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,r,a,o,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],M=i[1],v=i[4],_=i[7],C=i[2],b=i[5],E=i[8];return r[0]=a*x+o*M+c*C,r[3]=a*p+o*v+c*b,r[6]=a*m+o*_+c*E,r[1]=l*x+h*M+u*C,r[4]=l*p+h*v+u*b,r[7]=l*m+h*_+u*E,r[2]=f*x+d*M+g*C,r[5]=f*p+d*v+g*b,r[8]=f*m+d*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new Wt;function Wl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Df(){const s=Rr("canvas");return s.style.display="block",s}const mc={};function hi(s){s in mc||(mc[s]=!0,console.warn(s))}function Uf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Nf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ff(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const gc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){const s={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Ar:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ts]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:t,whitePoint:n,transfer:de,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}const re=Of();function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bi;class zf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Rr("canvas")),bi.width=t.width,bi.height=t.height;const n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bf=0;class Bo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(jr(i[a].image)):r.push(jr(i[a]))}else r=jr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function jr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kf=0;class Ve extends ss{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=gi,i=gi,r=Sn,a=xi,o=xn,c=zn,l=Ve.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Tn(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ve:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ve:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Ll;Ve.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(d+1)/2,C=(m+1)/2,b=(h+f)/4,E=(u+x)/4,A=(g+p)/4;return v>_&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=E/n):_>C?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=A/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=E/r,i=A/r),this.set(n,i,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Gf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xl extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hf extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-o;const m=c*f+l*d+h*g+u*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const C=Math.sqrt(v),b=Math.atan2(C,m*M);p=Math.sin(p*b)/C,o=Math.sin(o*b)/C}const _=o*M;if(c=c*p+f*_,l=l*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new I,_c=new Fs;class yi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Xs.subVectors(this.max,cs),Ti.subVectors(t.a,cs),Ei.subVectors(t.b,cs),Ai.subVectors(t.c,cs),kn.subVectors(Ei,Ti),Gn.subVectors(Ai,Ei),ei.subVectors(Ti,Ai);let e=[0,-kn.z,kn.y,0,-Gn.z,Gn.y,0,-ei.z,ei.y,kn.z,0,-kn.x,Gn.z,0,-Gn.x,ei.z,0,-ei.x,-kn.y,kn.x,0,-Gn.y,Gn.x,0,-ei.y,ei.x,0];return!ta(e,Ti,Ei,Ai,Xs)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,Ti,Ei,Ai,Xs))?!1:(Ys.crossVectors(kn,Gn),e=[Ys.x,Ys.y,Ys.z],ta(e,Ti,Ei,Ai,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,Ws=new yi,Ti=new I,Ei=new I,Ai=new I,kn=new I,Gn=new I,ei=new I,cs=new I,Xs=new I,Ys=new I,ni=new I;function ta(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ni.fromArray(s,r);const o=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),c=t.dot(ni),l=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Vf=new yi,ls=new I,ea=new I;class Os{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ls,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(ea)),this.expandByPoint(ls.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new I,na=new I,qs=new I,Hn=new I,ia=new I,Zs=new I,sa=new I;class Wf{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){na.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(na);const r=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=Hn.dot(this.direction),c=-Hn.dot(qs),l=Hn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(na).addScaledVector(qs,f),d}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,i,r){ia.subVectors(e,t),Zs.subVectors(n,t),sa.crossVectors(ia,Zs);let a=this.direction.dot(sa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,t);const c=o*this.direction.dot(Zs.crossVectors(Hn,Zs));if(c<0)return null;const l=o*this.direction.dot(ia.cross(Hn));if(l<0||c+l>a)return null;const h=-o*Hn.dot(sa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,r,a,o,c,l,h,u,f,d,g,x,p){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,d,g,x,p)}set(t,e,n,i,r,a,o,c,l,h,u,f,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,Yf)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Vn.crossVectors(n,Je),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Vn.crossVectors(n,Je)),Vn.normalize(),$s.crossVectors(Je,Vn),i[0]=Vn.x,i[4]=$s.x,i[8]=Je.x,i[1]=Vn.y,i[5]=$s.y,i[9]=Je.y,i[2]=Vn.z,i[6]=$s.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],M=n[3],v=n[7],_=n[11],C=n[15],b=i[0],E=i[4],A=i[8],w=i[12],y=i[1],P=i[5],N=i[9],U=i[13],F=i[2],V=i[6],B=i[10],q=i[14],H=i[3],st=i[7],K=i[11],ht=i[15];return r[0]=a*b+o*y+c*F+l*H,r[4]=a*E+o*P+c*V+l*st,r[8]=a*A+o*N+c*B+l*K,r[12]=a*w+o*U+c*q+l*ht,r[1]=h*b+u*y+f*F+d*H,r[5]=h*E+u*P+f*V+d*st,r[9]=h*A+u*N+f*B+d*K,r[13]=h*w+u*U+f*q+d*ht,r[2]=g*b+x*y+p*F+m*H,r[6]=g*E+x*P+p*V+m*st,r[10]=g*A+x*N+p*B+m*K,r[14]=g*w+x*U+p*q+m*ht,r[3]=M*b+v*y+_*F+C*H,r[7]=M*E+v*P+_*V+C*st,r[11]=M*A+v*N+_*B+C*K,r[15]=M*w+v*U+_*q+C*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+x*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+p*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+m*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=u*p*l-x*f*l+x*c*d-o*p*d-u*c*m+o*f*m,v=g*f*l-h*p*l-g*c*d+a*p*d+h*c*m-a*f*m,_=h*x*l-g*u*l+g*o*d-a*x*d-h*o*m+a*u*m,C=g*u*c-h*x*c-g*o*f+a*x*f+h*o*p-a*u*p,b=e*M+n*v+i*_+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=M*E,t[1]=(x*f*r-u*p*r-x*i*d+n*p*d+u*i*m-n*f*m)*E,t[2]=(o*p*r-x*c*r+x*i*l-n*p*l-o*i*m+n*c*m)*E,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*E,t[4]=v*E,t[5]=(h*p*r-g*f*r+g*i*d-e*p*d-h*i*m+e*f*m)*E,t[6]=(g*c*r-a*p*r-g*i*l+e*p*l+a*i*m-e*c*m)*E,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*d+e*c*d)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*m-e*u*m)*E,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*m+e*o*m)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*E,t[12]=C*E,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*p+e*u*p)*E,t[14]=(g*o*i-a*x*i-g*n*c+e*x*c+a*n*p-e*o*p)*E,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,M=c*l,v=c*h,_=c*u,C=n.x,b=n.y,E=n.z;return i[0]=(1-(x+m))*C,i[1]=(d+_)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(d-_)*b,i[5]=(1-(f+m))*b,i[6]=(p+M)*b,i[7]=0,i[8]=(g+v)*E,i[9]=(p-M)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ci.set(i[0],i[1],i[2]).length();const a=Ci.set(i[4],i[5],i[6]).length(),o=Ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const l=1/r,h=1/a,u=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Nn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(o===Nn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Cr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Nn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*l,d=(n+i)*h;let g,x;if(o===Nn)g=(a+r)*u,x=-2*u;else if(o===Cr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new I,dn=new ue,Xf=new I(0,0,0),Yf=new I(1,1,1),Vn=new I,$s=new I,Je=new I,vc=new ue,Mc=new Fs;class _n{constructor(t=0,e=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qf=0;const yc=new I,Ri=new Fs,Pn=new ue,Ks=new I,hs=new I,Zf=new I,$f=new Fs,wc=new I(1,0,0),Sc=new I(0,1,0),bc=new I(0,0,1),Tc={type:"added"},Kf={type:"removed"},Pi={type:"childadded",child:null},ra={type:"childremoved",child:null};class Pe extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new I,e=new _n,n=new Fs,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(hs,Ks,this.up):Pn.lookAt(Ks,hs,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ri.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new I,In=new I,aa=new I,Ln=new I,Ii=new I,Li=new I,Ec=new I,oa=new I,ca=new I,la=new I,ha=new me,fa=new me,ua=new me;class on{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),In.subVectors(n,e),aa.subVectors(t,e);const a=pn.dot(pn),o=pn.dot(In),c=pn.dot(aa),l=In.dot(In),h=In.dot(aa),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return ha.setScalar(0),fa.setScalar(0),ua.setScalar(0),ha.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),ua.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ha,r.x),a.addScaledVector(fa,r.y),a.addScaledVector(ua,r.z),a}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),In.subVectors(t,e),pn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),pn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ii.subVectors(i,n),Li.subVectors(r,n),oa.subVectors(t,n);const c=Ii.dot(oa),l=Li.dot(oa);if(c<=0&&l<=0)return e.copy(n);ca.subVectors(t,i);const h=Ii.dot(ca),u=Li.dot(ca);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ii,a);la.subVectors(t,r);const d=Ii.dot(la),g=Li.dot(la);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Li,o);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Ec.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Ec,o);const m=1/(p+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Ii,a).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function da(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ft){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=zo(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=da(a,r,t+1/3),this.g=da(a,r,t),this.b=da(a,r,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ft){const n=ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ft){return re.fromWorkingColorSpace(ke.copy(this),t),Math.round(Zt(ke.r*255,0,255))*65536+Math.round(Zt(ke.g*255,0,255))*256+Math.round(Zt(ke.b*255,0,255))}getHexString(t=Ft){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,r=ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ft){re.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==Ft?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Js);const n=bs(Wn.h,Js.h,e),i=bs(Wn.s,Js.s,e),r=bs(Wn.l,Js.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Ht;Ht.NAMES=ql;let Jf=0;class rs extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=Wi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _e extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new I,js=new Q;let jf=0;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}}class Zl extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $l extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qf=0;const an=new ue,pa=new Pe,Di=new I,je=new yi,fs=new yi,De=new I;class Ce extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?$l:Zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(je.min,fs.min),je.expandByPoint(De),De.addVectors(je.max,fs.max),je.expandByPoint(De)):(je.expandByPoint(fs.min),je.expandByPoint(fs.max))}je.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&(Di.fromBufferAttribute(t,l),De.add(Di)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new I,c[A]=new I;const l=new I,h=new I,u=new I,f=new Q,d=new Q,g=new Q,x=new I,p=new I;function m(A,w,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[A].add(x),o[w].add(x),o[y].add(x),c[A].add(p),c[w].add(p),c[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,w=M.length;A<w;++A){const y=M[A],P=y.start,N=y.count;for(let U=P,F=P+N;U<F;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new I,_=new I,C=new I,b=new I;function E(A){C.fromBufferAttribute(i,A),b.copy(C);const w=o[A];v.copy(w),v.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(b,w);const P=_.dot(c[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,w=M.length;A<w;++A){const y=M[A],P=y.start,N=y.count;for(let U=P,F=P+N;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new ue,ii=new Wf,Qs=new Os,Cc=new I,tr=new I,er=new I,nr=new I,ma=new I,ir=new I,Rc=new I,sr=new I;class D extends Pe{constructor(t=new Ce,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ma.fromBufferAttribute(u,t),a?ir.addScaledVector(ma,h):ir.addScaledVector(ma.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(Qs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Qs,Cc)===null||ii.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,C=v;_<C;_+=3){const b=o.getX(_),E=o.getX(_+1),A=o.getX(_+2);i=rr(this,m,t,n,l,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const M=o.getX(p),v=o.getX(p+1),_=o.getX(p+2);i=rr(this,a,t,n,l,h,u,M,v,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,C=v;_<C;_+=3){const b=_,E=_+1,A=_+2;i=rr(this,m,t,n,l,h,u,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const M=p,v=p+1,_=p+2;i=rr(this,a,t,n,l,h,u,M,v,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function tu(s,t,e,n,i,r,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Jn,o),c===null)return null;sr.copy(o),sr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(sr);return l<e.near||l>e.far?null:{distance:l,point:sr.clone(),object:s}}function rr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,tr),s.getVertexPosition(c,er),s.getVertexPosition(l,nr);const h=tu(s,t,e,n,tr,er,nr,Rc);if(h){const u=new I;on.getBarycoord(Rc,tr,er,nr,u),i&&(h.uv=on.getInterpolatedAttribute(i,o,c,l,u,new Q)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,c,l,u,new Q)),a&&(h.normal=on.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new I,materialIndex:0};on.getNormal(tr,er,nr,f.normal),h.face=f,h.barycoord=u}return h}class ot extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(x,p,m,M,v,_,C,b,E,A,w){const y=_/E,P=C/A,N=_/2,U=C/2,F=b/2,V=E+1,B=A+1;let q=0,H=0;const st=new I;for(let K=0;K<B;K++){const ht=K*P-U;for(let It=0;It<V;It++){const zt=It*y-N;st[x]=zt*M,st[p]=ht*v,st[m]=F,l.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[m]=b>0?1:-1,h.push(st.x,st.y,st.z),u.push(It/E),u.push(1-K/A),q+=1}}for(let K=0;K<A;K++)for(let ht=0;ht<E;ht++){const It=f+ht+V*K,zt=f+ht+V*(K+1),$=f+(ht+1)+V*(K+1),ut=f+(ht+1)+V*K;c.push(It,zt,ut),c.push(zt,$,ut),H+=6}o.addGroup(d,H,w),d+=H,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=es(s[e]);for(const i in n)t[i]=n[i]}return t}function eu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const nu={clone:es,merge:Ye};var iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jl extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new I,Pc=new Q,Ic=new Q;class tn extends Jl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Ic),e.subVectors(Ic,Pc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ui=-90,Ni=1;class ru extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Ui,Ni,t,e);i.layers=this.layers,this.add(i);const r=new tn(Ui,Ni,t,e);r.layers=this.layers,this.add(r);const a=new tn(Ui,Ni,t,e);a.layers=this.layers,this.add(a);const o=new tn(Ui,Ni,t,e);o.layers=this.layers,this.add(o);const c=new tn(Ui,Ni,t,e);c.layers=this.layers,this.add(c);const l=new tn(Ui,Ni,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jl extends Ve{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class au extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ot(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:qn});r.uniforms.tEquirect.value=e;const a=new D(i,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=Sn),new ru(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ce extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ou={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ou)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ko{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new ko(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cu extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new I;class Pr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ue extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fi;const us=new I,Oi=new I,zi=new I,Bi=new Q,ds=new Q,Ql=new ue,ar=new I,ps=new I,or=new I,Lc=new Q,xa=new Q,Dc=new Q;class Oe extends Pe{constructor(t=new Ue){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lu(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Pr(n,3,0,!1)),Fi.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new Q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Ql.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-zi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;cr(ar.set(-.5,-.5,0),zi,a,Oi,i,r),cr(ps.set(.5,-.5,0),zi,a,Oi,i,r),cr(or.set(.5,.5,0),zi,a,Oi,i,r),Lc.set(0,0),xa.set(1,0),Dc.set(1,1);let o=t.ray.intersectTriangle(ar,ps,or,!1,us);if(o===null&&(cr(ps.set(-.5,.5,0),zi,a,Oi,i,r),xa.set(0,1),o=t.ray.intersectTriangle(ar,or,ps,!1,us),o===null))return;const c=t.ray.origin.distanceTo(us);c<t.near||c>t.far||e.push({distance:c,point:us.clone(),uv:on.getInterpolation(us,ar,ps,or,Lc,xa,Dc,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function cr(s,t,e,n,i,r){Bi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ds.x=r*Bi.x-i*Bi.y,ds.y=i*Bi.x+r*Bi.y):ds.copy(Bi),s.copy(t),s.x+=ds.x,s.y+=ds.y,s.applyMatrix4(Ql)}class hu extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,c,l=nn,h=nn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uc extends ln{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ki=new ue,Nc=new ue,lr=[],Fc=new yi,fu=new ue,ms=new D,gs=new Os;class Oc extends D{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ki),Fc.copy(t.boundingBox).applyMatrix4(ki),this.boundingBox.union(Fc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ki),gs.copy(t.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ki),Nc.multiplyMatrices(n,ki),ms.matrixWorld=Nc,ms.raycast(t,lr);for(let a=0,o=lr.length;a<o;a++){const c=lr[a];c.instanceId=r,c.object=this,e.push(c)}lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hu(new Float32Array(i*this.count),i,this.count,Uo,bn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _a=new I,uu=new I,du=new Wt;class fi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_a.subVectors(n,e).cross(uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_a),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||du.getNormalMatrix(t),i=this.coplanarPoint(_a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Os,hr=new I;class Go{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],p=i[11],m=i[12],M=i[13],v=i[14],_=i[15];if(n[0].setComponents(c-r,f-l,p-d,_-m).normalize(),n[1].setComponents(c+r,f+l,p+d,_+m).normalize(),n[2].setComponents(c+a,f+h,p+g,_+M).normalize(),n[3].setComponents(c-a,f-h,p-g,_-M).normalize(),n[4].setComponents(c-o,f-u,p-x,_-v).normalize(),e===Nn)n[5].setComponents(c+o,f+u,p+x,_+v).normalize();else if(e===Cr)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(hr.x=i.normal.x>0?t.max.x:t.min.x,hr.y=i.normal.y>0?t.max.y:t.min.y,hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kt extends Ve{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class th extends Ve{constructor(t,e,n,i,r,a,o,c,l,h=Xi){if(h!==Xi&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=_i),n===void 0&&h===Qi&&(n=ji),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new Q:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],r=[],a=[],o=new I,c=new ue;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Zt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ho extends En{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Q){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class pu extends Ho{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vo(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const fr=new I,va=new Vo,Ma=new Vo,ya=new Vo;class Re extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(fr.subVectors(i[0],i[1]).add(i[0]),l=fr);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(fr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),va.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),Ma.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),ya.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(va.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ma.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ya.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(va.calc(c),Ma.calc(c),ya.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function mu(s,t){const e=1-s;return e*e*t}function gu(s,t){return 2*(1-s)*s*t}function xu(s,t){return s*s*t}function Ts(s,t,e,n){return mu(s,t)+gu(s,e)+xu(s,n)}function _u(s,t){const e=1-s;return e*e*e*t}function vu(s,t){const e=1-s;return 3*e*e*s*t}function Mu(s,t){return 3*(1-s)*s*s*t}function yu(s,t){return s*s*s*t}function Es(s,t,e,n,i){return _u(s,t)+vu(s,e)+Mu(s,n)+yu(s,i)}class eh extends En{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,r.x,a.x,o.x),Es(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wu extends En{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,i.x,r.x,a.x,o.x),Es(t,i.y,r.y,a.y,o.y),Es(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nh extends En{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends En{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ih extends En{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,i.x,r.x,a.x),Ts(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sh extends En{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ts(t,i.x,r.x,a.x),Ts(t,i.y,r.y,a.y),Ts(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(zc(o,c.x,l.x,h.x,u.x),zc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Q().fromArray(i))}return this}}var Ir=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:Re,CubicBezierCurve:eh,CubicBezierCurve3:wu,EllipseCurve:Ho,LineCurve:nh,LineCurve3:Su,QuadraticBezierCurve:ih,QuadraticBezierCurve3:sh,SplineCurve:rh});class bu extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ir[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ir[i.type]().fromJSON(i))}return this}}class _o extends bu{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new nh(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ih(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new eh(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Ho(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zs extends Ce{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Zt(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new I,f=new Q,d=new I,g=new I,x=new I;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){const v=n+M*h*i,_=Math.sin(v),C=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*C,a.push(u.x,u.y,u.z),f.x=M/e,f.y=b/(t.length-1),o.push(f.x,f.y);const E=c[3*b+0]*_,A=c[3*b+1],w=c[3*b+0]*C;l.push(E,A,w)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const _=v+M*t.length,C=_,b=_+t.length,E=_+t.length+1,A=_+1;r.push(C,b,A),r.push(E,A,b)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.points,t.segments,t.phiStart,t.phiLength)}}class pi extends zs{constructor(t=1,e=1,n=4,i=8){const r=new _o;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new pi(t.radius,t.length,t.capSegments,t.radialSegments)}}class Gr extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,h=new Q;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dt extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],p=n/2;let m=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function M(){const _=new I,C=new I;let b=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const w=[],y=A/r,P=y*(e-t)+t;for(let N=0;N<=i;N++){const U=N/i,F=U*c+o,V=Math.sin(F),B=Math.cos(F);C.x=P*V,C.y=-y*n+p,C.z=P*B,u.push(C.x,C.y,C.z),_.set(V,E,B).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-y),w.push(g++)}x.push(w)}for(let A=0;A<i;A++)for(let w=0;w<r;w++){const y=x[w][A],P=x[w+1][A],N=x[w+1][A+1],U=x[w][A+1];(t>0||w!==0)&&(h.push(y,P,U),b+=3),(e>0||w!==r-1)&&(h.push(P,N,U),b+=3)}l.addGroup(m,b,0),m+=b}function v(_){const C=g,b=new Q,E=new I;let A=0;const w=_===!0?t:e,y=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let N=0;N<=i;N++){const F=N/i*c+o,V=Math.cos(F),B=Math.sin(F);E.x=w*B,E.y=p*y,E.z=w*V,u.push(E.x,E.y,E.z),f.push(0,y,0),b.x=V*.5+.5,b.y=B*.5*y+.5,d.push(b.x,b.y),g++}for(let N=0;N<i;N++){const U=C+N,F=P+N;_===!0?h.push(F,F+1,U):h.push(F+1,F,U),A+=3}l.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ns extends Dt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bs extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new I,_=new I,C=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],v),d(e[b+1],_),d(e[b+2],C),c(v,_,C,M)}function c(M,v,_,C){const b=C+1,E=[];for(let A=0;A<=b;A++){E[A]=[];const w=M.clone().lerp(_,A/b),y=v.clone().lerp(_,A/b),P=b-A;for(let N=0;N<=P;N++)N===0&&A===b?E[A][N]=w:E[A][N]=w.clone().lerp(y,N/P)}for(let A=0;A<b;A++)for(let w=0;w<2*(b-A)-1;w++){const y=Math.floor(w/2);w%2===0?(f(E[A][y+1]),f(E[A+1][y]),f(E[A][y])):(f(E[A][y+1]),f(E[A+1][y+1]),f(E[A+1][y]))}}function l(M){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=p(M)/2/Math.PI+.5,C=m(M)/Math.PI+.5;a.push(_,1-C)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const v=a[M+0],_=a[M+2],C=a[M+4],b=Math.max(v,_,C),E=Math.min(v,_,C);b>.9&&E<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new I,v=new I,_=new I,C=new I,b=new Q,E=new Q,A=new Q;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),b.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),A.set(a[y+4],a[y+5]),C.copy(M).add(v).add(_).divideScalar(3);const P=p(C);x(b,y+0,M,P),x(E,y+2,v,P),x(A,y+4,_,P)}}function x(M,v,_,C){C<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=C/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.vertices,t.indices,t.radius,t.details)}}class Hr extends Bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hr(t.radius,t.detail)}}class As extends _o{constructor(t){super(t),this.uuid=Tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new _o().fromJSON(i))}return this}}class Tu{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let a=ah(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let c,l,h,u,f,d,g;if(i&&(a=Pu(t,e,a,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let x=n;x<r;x+=n)f=t[x],d=t[x+1],f<c&&(c=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return Ps(a,o,n,c,l,g,0),o}}function ah(s,t,e,n,i){let r,a;if(i===Gu(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Bc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Bc(r,s[r],s[r+1],a);return a&&Vr(a,a.next)&&(Ls(a),a=a.next),a}function Mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||ye(e.prev,e,e.next)===0)){if(Ls(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ps(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Nu(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Au(s,n,i,r):Eu(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Ls(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Cu(Mi(s),t,e),Ps(s,t,e,n,i,r,2)):a===2&&Ru(s,t,e,n,i,r):Ps(Mi(s),t,e,n,i,r,1);break}}}function Eu(s){const t=s.prev,e=s,n=s.next;if(ye(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=i>r?i>a?i:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Hi(i,o,r,c,a,l,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Au(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ye(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=o>c?o>l?o:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=vo(d,g,t,e,n),M=vo(x,p,t,e,n);let v=s.prevZ,_=s.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==i&&v!==a&&Hi(o,h,c,u,l,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==a&&Hi(o,h,c,u,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==i&&v!==a&&Hi(o,h,c,u,l,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==a&&Hi(o,h,c,u,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Vr(i,r)&&oh(i,n,n.next,r)&&Is(i,r)&&Is(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ls(n),Ls(n.next),n=s=r),n=n.next}while(n!==s);return Mi(n)}function Ru(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zu(a,o)){let c=ch(a,o);a=Mi(a,a.next),c=Mi(c,c.next),Ps(a,t,e,n,i,r,0),Ps(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Pu(s,t,e,n){const i=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=ah(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Ou(l));for(i.sort(Iu),r=0;r<i.length;r++)e=Lu(i[r],e);return e}function Iu(s,t){return s.x-t.x}function Lu(s,t){const e=Du(s,t);if(!e)return t;const n=ch(e,s);return Mi(n,n.next),Mi(e,e.next)}function Du(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Hi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Is(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Uu(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function Uu(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function Nu(s,t,e,n){let i=s;do i.z===0&&(i.z=vo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Fu(i)}function Fu(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function vo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ou(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Hi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function zu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Bu(s,t)&&(Is(s,t)&&Is(t,s)&&ku(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||Vr(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vr(s,t){return s.x===t.x&&s.y===t.y}function oh(s,t,e,n){const i=dr(ye(s,t,e)),r=dr(ye(s,t,n)),a=dr(ye(e,n,s)),o=dr(ye(e,n,t));return!!(i!==r&&a!==o||i===0&&ur(s,e,t)||r===0&&ur(s,n,t)||a===0&&ur(e,s,n)||o===0&&ur(e,t,n))}function ur(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function dr(s){return s>0?1:s<0?-1:0}function Bu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Is(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function ku(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ch(s,t){const e=new Mo(s.i,s.x,s.y),n=new Mo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bc(s,t,e,n){const i=new Mo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ls(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gu(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class $n{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return $n.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];kc(t),Gc(n,t);let a=t.length;e.forEach(kc);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Gc(n,e[c]);const o=Tu.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function kc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Gc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Lr extends Ce{constructor(t=new As([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Hu;let v,_=!1,C,b,E,A;m&&(v=m.getSpacedPoints(h),_=!0,f=!1,C=m.computeFrenetFrames(h,!1),b=new I,E=new I,A=new I),f||(p=0,d=0,g=0,x=0);const w=o.extractPoints(l);let y=w.shape;const P=w.holes;if(!$n.isClockWise(y)){y=y.reverse();for(let at=0,it=P.length;at<it;at++){const L=P[at];$n.isClockWise(L)&&(P[at]=L.reverse())}}const U=$n.triangulateShape(y,P),F=y;for(let at=0,it=P.length;at<it;at++){const L=P[at];y=y.concat(L)}function V(at,it,L){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(it,L)}const B=y.length,q=U.length;function H(at,it,L){let Rt,X,rt;const tt=at.x-it.x,bt=at.y-it.y,pt=L.x-at.x,R=L.y-at.y,S=tt*tt+bt*bt,G=tt*R-bt*pt;if(Math.abs(G)>Number.EPSILON){const J=Math.sqrt(S),nt=Math.sqrt(pt*pt+R*R),j=it.x-bt/J,Ct=it.y+tt/J,gt=L.x-R/nt,wt=L.y+pt/nt,jt=((gt-j)*R-(wt-Ct)*pt)/(tt*R-bt*pt);Rt=j+tt*jt-at.x,X=Ct+bt*jt-at.y;const ft=Rt*Rt+X*X;if(ft<=2)return new Q(Rt,X);rt=Math.sqrt(ft/2)}else{let J=!1;tt>Number.EPSILON?pt>Number.EPSILON&&(J=!0):tt<-Number.EPSILON?pt<-Number.EPSILON&&(J=!0):Math.sign(bt)===Math.sign(R)&&(J=!0),J?(Rt=-bt,X=tt,rt=Math.sqrt(S)):(Rt=tt,X=bt,rt=Math.sqrt(S/2))}return new Q(Rt/rt,X/rt)}const st=[];for(let at=0,it=F.length,L=it-1,Rt=at+1;at<it;at++,L++,Rt++)L===it&&(L=0),Rt===it&&(Rt=0),st[at]=H(F[at],F[L],F[Rt]);const K=[];let ht,It=st.concat();for(let at=0,it=P.length;at<it;at++){const L=P[at];ht=[];for(let Rt=0,X=L.length,rt=X-1,tt=Rt+1;Rt<X;Rt++,rt++,tt++)rt===X&&(rt=0),tt===X&&(tt=0),ht[Rt]=H(L[Rt],L[rt],L[tt]);K.push(ht),It=It.concat(ht)}for(let at=0;at<p;at++){const it=at/p,L=d*Math.cos(it*Math.PI/2),Rt=g*Math.sin(it*Math.PI/2)+x;for(let X=0,rt=F.length;X<rt;X++){const tt=V(F[X],st[X],Rt);dt(tt.x,tt.y,-L)}for(let X=0,rt=P.length;X<rt;X++){const tt=P[X];ht=K[X];for(let bt=0,pt=tt.length;bt<pt;bt++){const R=V(tt[bt],ht[bt],Rt);dt(R.x,R.y,-L)}}}const zt=g+x;for(let at=0;at<B;at++){const it=f?V(y[at],It[at],zt):y[at];_?(E.copy(C.normals[0]).multiplyScalar(it.x),b.copy(C.binormals[0]).multiplyScalar(it.y),A.copy(v[0]).add(E).add(b),dt(A.x,A.y,A.z)):dt(it.x,it.y,0)}for(let at=1;at<=h;at++)for(let it=0;it<B;it++){const L=f?V(y[it],It[it],zt):y[it];_?(E.copy(C.normals[at]).multiplyScalar(L.x),b.copy(C.binormals[at]).multiplyScalar(L.y),A.copy(v[at]).add(E).add(b),dt(A.x,A.y,A.z)):dt(L.x,L.y,u/h*at)}for(let at=p-1;at>=0;at--){const it=at/p,L=d*Math.cos(it*Math.PI/2),Rt=g*Math.sin(it*Math.PI/2)+x;for(let X=0,rt=F.length;X<rt;X++){const tt=V(F[X],st[X],Rt);dt(tt.x,tt.y,u+L)}for(let X=0,rt=P.length;X<rt;X++){const tt=P[X];ht=K[X];for(let bt=0,pt=tt.length;bt<pt;bt++){const R=V(tt[bt],ht[bt],Rt);_?dt(R.x,R.y+v[h-1].y,v[h-1].x+L):dt(R.x,R.y,u+L)}}}$(),ut();function $(){const at=i.length/3;if(f){let it=0,L=B*it;for(let Rt=0;Rt<q;Rt++){const X=U[Rt];Lt(X[2]+L,X[1]+L,X[0]+L)}it=h+p*2,L=B*it;for(let Rt=0;Rt<q;Rt++){const X=U[Rt];Lt(X[0]+L,X[1]+L,X[2]+L)}}else{for(let it=0;it<q;it++){const L=U[it];Lt(L[2],L[1],L[0])}for(let it=0;it<q;it++){const L=U[it];Lt(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(at,i.length/3-at,0)}function ut(){const at=i.length/3;let it=0;yt(F,it),it+=F.length;for(let L=0,Rt=P.length;L<Rt;L++){const X=P[L];yt(X,it),it+=X.length}n.addGroup(at,i.length/3-at,1)}function yt(at,it){let L=at.length;for(;--L>=0;){const Rt=L;let X=L-1;X<0&&(X=at.length-1);for(let rt=0,tt=h+p*2;rt<tt;rt++){const bt=B*rt,pt=B*(rt+1),R=it+Rt+bt,S=it+X+bt,G=it+X+pt,J=it+Rt+pt;Jt(R,S,G,J)}}}function dt(at,it,L){c.push(at),c.push(it),c.push(L)}function Lt(at,it,L){Pt(at),Pt(it),Pt(L);const Rt=i.length/3,X=M.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);ne(X[0]),ne(X[1]),ne(X[2])}function Jt(at,it,L,Rt){Pt(at),Pt(it),Pt(Rt),Pt(it),Pt(L),Pt(Rt);const X=i.length/3,rt=M.generateSideWallUV(n,i,X-6,X-3,X-2,X-1);ne(rt[0]),ne(rt[1]),ne(rt[3]),ne(rt[1]),ne(rt[2]),ne(rt[3])}function Pt(at){i.push(c[at*3+0]),i.push(c[at*3+1]),i.push(c[at*3+2])}function ne(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ir[i.type]().fromJSON(i)),new Lr(n,t.options)}}const Hu={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Q(r,a),new Q(o,c),new Q(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Q(a,1-c),new Q(l,1-u),new Q(f,1-g),new Q(x,1-m)]:[new Q(o,1-c),new Q(h,1-u),new Q(d,1-g),new Q(p,1-m)]}};function Vu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wo extends Bs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class Xo extends Bs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xo(t.radius,t.detail)}}class ee extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const M=m*f-a;for(let v=0;v<l;v++){const _=v*u-r;g.push(_,-M,0),x.push(0,0,1),p.push(v/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const v=M+l*m,_=M+l*(m+1),C=M+1+l*(m+1),b=M+1+l*m;d.push(v,_,b),d.push(_,C,b)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.widthSegments,t.heightSegments)}}class qi extends Ce{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new I,g=new Q;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const p=x*(n+1);for(let m=0;m<n;m++){const M=m+p,v=M,_=M+n+1,C=M+n+2,b=M+1;o.push(v,_,b),o.push(_,C,b)}}this.setIndex(o),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yo extends Ce{constructor(t=new As([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function l(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;$n.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const M=g[p];$n.isClockWise(M)===!0&&(g[p]=M.reverse())}const x=$n.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){const M=d[p];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){const M=x[p],v=M[0]+u,_=M[1]+u,C=M[2]+u;n.push(v,_,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Wu(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new Yo(n,t.curveSegments)}}function Wu(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class en extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const M=[],v=m/n;let _=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const b=C/e;u.x=-t*Math.cos(i+b*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+b*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(b+_,1-v),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const v=h[m][M+1],_=h[m][M],C=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&d.push(v,_,b),(m!==n-1||c<Math.PI)&&d.push(_,C,b)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bn extends Ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const x=g/i*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const x=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,M=(i+1)*d+g;a.push(x,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class be extends Ce{constructor(t=new sh(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new I,c=new I,l=new Q;let h=new I;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),M(),m()}function p(v){h=t.getPointAt(v/e,h);const _=a.normals[v],C=a.binormals[v];for(let b=0;b<=i;b++){const E=b/i*Math.PI*2,A=Math.sin(E),w=-Math.cos(E);c.x=w*_.x+A*C.x,c.y=w*_.y+A*C.y,c.z=w*_.z+A*C.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){const C=(i+1)*(v-1)+(_-1),b=(i+1)*v+(_-1),E=(i+1)*v+_,A=(i+1)*(v-1)+_;g.push(C,b,A),g.push(b,E,A)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)l.x=v/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new be(new Ir[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class lt extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class He extends lt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xu extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yu extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qo extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qu extends qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new ue,Hc=new I,Vc=new I;class lh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wc=new ue,xs=new I,Sa=new I;class Zu extends lh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),Wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc)}}class Ds extends qo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hh extends Jl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $u extends lh{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xc extends qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ku extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Ju{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yc(){return performance.now()}function qc(s,t,e,n){const i=ju(n);switch(e){case Fl:return s*t;case zl:return s*t;case Bl:return s*t*2;case Uo:return s*t/i.components*i.byteLength;case No:return s*t/i.components*i.byteLength;case kl:return s*t*2/i.components*i.byteLength;case Fo:return s*t*2/i.components*i.byteLength;case Ol:return s*t*3/i.components*i.byteLength;case xn:return s*t*4/i.components*i.byteLength;case Oo:return s*t*4/i.components*i.byteLength;case _r:case vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:case qa:return Math.max(s,16)*Math.max(t,8)/4;case Wa:case Ya:return Math.max(s,8)*Math.max(t,8)/2;case Za:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wr:case fo:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gl:case po:return Math.ceil(s/4)*Math.ceil(t/4)*8;case mo:case go:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(s){switch(s){case zn:case Dl:return{byteLength:1,components:1};case Cs:case Ul:case Ns:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case _i:case Io:case bn:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Po);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qu(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cd=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,pd=`#ifdef USE_BUMPMAP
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Td=`vec3 transformedNormal = objectNormal;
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
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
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
#endif`,jd=`struct PhysicalMaterial {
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
}`,Qd=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,_0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,E0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:nd,alphamap_pars_fragment:id,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:ad,aomap_pars_fragment:od,batching_pars_vertex:cd,batching_vertex:ld,begin_vertex:hd,beginnormal_vertex:fd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:xd,clipping_planes_vertex:_d,color_fragment:vd,color_pars_fragment:Md,color_pars_vertex:yd,color_vertex:wd,common:Sd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Td,displacementmap_pars_vertex:Ed,displacementmap_vertex:Ad,emissivemap_fragment:Cd,emissivemap_pars_fragment:Rd,colorspace_fragment:Pd,colorspace_pars_fragment:Id,envmap_fragment:Ld,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Ud,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:Yd,envmap_vertex:Fd,fog_vertex:Od,fog_pars_vertex:zd,fog_fragment:Bd,fog_pars_fragment:kd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Wd,lights_pars_begin:Xd,lights_toon_fragment:qd,lights_toon_pars_fragment:Zd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:Jd,lights_physical_pars_fragment:jd,lights_fragment_begin:Qd,lights_fragment_maps:tp,lights_fragment_end:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:cp,map_particle_pars_fragment:lp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:fp,morphinstance_vertex:up,morphcolor_vertex:dp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:xp,normal_fragment_maps:_p,normal_pars_fragment:vp,normal_pars_vertex:Mp,normal_vertex:yp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ep,opaque_fragment:Ap,packing:Cp,premultiplied_alpha_fragment:Rp,project_vertex:Pp,dithering_fragment:Ip,dithering_pars_fragment:Lp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:zp,skinbase_vertex:Bp,skinning_pars_vertex:kp,skinning_vertex:Gp,skinnormal_vertex:Hp,specularmap_fragment:Vp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:Yp,transmission_fragment:qp,transmission_pars_fragment:Zp,uv_pars_fragment:$p,uv_pars_vertex:Kp,uv_vertex:Jp,worldpos_vertex:jp,background_vert:Qp,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:s0,depth_vert:r0,depth_frag:a0,distanceRGBA_vert:o0,distanceRGBA_frag:c0,equirect_vert:l0,equirect_frag:h0,linedashed_vert:f0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:x0,meshmatcap_frag:_0,meshnormal_vert:v0,meshnormal_frag:M0,meshphong_vert:y0,meshphong_frag:w0,meshphysical_vert:S0,meshphysical_frag:b0,meshtoon_vert:T0,meshtoon_frag:E0,points_vert:A0,points_frag:C0,shadow_vert:R0,shadow_frag:P0,sprite_vert:I0,sprite_frag:L0},mt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},yn={basic:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ye([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ye([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ye([mt.points,mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ye([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ye([mt.common,mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ye([mt.sprite,mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ye([mt.common,mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ye([mt.lights,mt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};yn.physical={uniforms:Ye([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const pr={r:0,b:0,g:0},ri=new _n,D0=new ue;function U0(s,t,e,n,i,r,a){const o=new Ht(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const C=g(v);C===null?m(o,c):C&&C.isColor&&(m(C,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===kr)?(h===void 0&&(h=new D(new ot(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:es(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ri.copy(_.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(ri)),h.material.toneMapped=re.getTransfer(C.colorSpace)!==de,(u!==C||f!==C.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new D(new ee(2,2),new jn({name:"BackgroundMaterial",uniforms:es(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(C.colorSpace)!==de,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(pr,Kl(s)),n.buffers.color.setClear(pr.r,pr.g,pr.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:x,addToRenderList:p,dispose:M}}function N0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,P,N,U,F){let V=!1;const B=u(U,N,P);r!==B&&(r=B,l(r.object)),V=d(y,U,N,F),V&&g(y,U,N,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(y,P,N,U),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,N){const U=N.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let V=F[P.id];V===void 0&&(V={},F[P.id]=V);let B=V[U];return B===void 0&&(B=f(c()),V[U]=B),B}function f(y){const P=[],N=[],U=[];for(let F=0;F<e;F++)P[F]=0,N[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,P,N,U){const F=r.attributes,V=P.attributes;let B=0;const q=N.getAttributes();for(const H in q)if(q[H].location>=0){const K=F[H];let ht=V[H];if(ht===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),K===void 0||K.attribute!==ht||ht&&K.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(y,P,N,U){const F={},V=P.attributes;let B=0;const q=N.getAttributes();for(const H in q)if(q[H].location>=0){let K=V[H];K===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));const ht={};ht.attribute=K,K&&K.data&&(ht.data=K.data),F[H]=ht,B++}r.attributes=F,r.attributesNum=B,r.index=U}function x(){const y=r.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const N=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;N[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),F[y]!==P&&(s.vertexAttribDivisor(y,P),F[y]=P)}function M(){const y=r.newAttributes,P=r.enabledAttributes;for(let N=0,U=P.length;N<U;N++)P[N]!==y[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function v(y,P,N,U,F,V,B){B===!0?s.vertexAttribIPointer(y,P,N,F,V):s.vertexAttribPointer(y,P,N,U,F,V)}function _(y,P,N,U){x();const F=U.attributes,V=N.getAttributes(),B=P.defaultAttributeValues;for(const q in V){const H=V[q];if(H.location>=0){let st=F[q];if(st===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const K=st.normalized,ht=st.itemSize,It=t.get(st);if(It===void 0)continue;const zt=It.buffer,$=It.type,ut=It.bytesPerElement,yt=$===s.INT||$===s.UNSIGNED_INT||st.gpuType===Io;if(st.isInterleavedBufferAttribute){const dt=st.data,Lt=dt.stride,Jt=st.offset;if(dt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<H.locationSize;Pt++)m(H.location+Pt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)p(H.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let Pt=0;Pt<H.locationSize;Pt++)v(H.location+Pt,ht/H.locationSize,$,K,Lt*ut,(Jt+ht/H.locationSize*Pt)*ut,yt)}else{if(st.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt,st.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let dt=0;dt<H.locationSize;dt++)p(H.location+dt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let dt=0;dt<H.locationSize;dt++)v(H.location+dt,ht/H.locationSize,$,K,ht*ut,ht/H.locationSize*dt*ut,yt)}}else if(B!==void 0){const K=B[q];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(H.location,K);break;case 3:s.vertexAttrib3fv(H.location,K);break;case 4:s.vertexAttrib4fv(H.location,K);break;default:s.vertexAttrib1fv(H.location,K)}}}}M()}function C(){A();for(const y in n){const P=n[y];for(const N in P){const U=P[N];for(const F in U)h(U[F].object),delete U[F];delete P[N]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const N in P){const U=P[N];for(const F in U)h(U[F].object),delete U[F];delete P[N]}delete n[y.id]}function E(y){for(const P in n){const N=n[P];if(N[y.id]===void 0)continue;const U=N[y.id];for(const F in U)h(U[F].object),delete U[F];delete N[y.id]}}function A(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function F0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function O0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==xn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bn&&!A)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:b}}function z0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new fi,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,v=M*4;let _=m.clippingState||null;c.value=_,_=h(g,f,v,d);for(let C=0;C!==v;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,_=d;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function B0(s){let t=new WeakMap;function e(a,o){return o===Er?a.mapping=Ki:o===Ha&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Er||o===Ha)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new au(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Vi=4,Zc=[.125,.215,.35,.446,.526,.582],mi=20,ba=new hh,$c=new Ht;let Ta=null,Ea=0,Aa=0,Ca=!1;const ui=(1+Math.sqrt(5))/2,Gi=1/ui,Kc=[new I(-ui,Gi,0),new I(ui,Gi,0),new I(-Gi,0,ui),new I(Gi,0,ui),new I(0,ui,-Gi),new I(0,ui,Gi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],k0=new I;class yo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=k0}=r;Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ta,Ea,Aa),this._renderer.xr.enabled=Ca,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Ns,format:xn,colorSpace:ts,depthBuffer:!1},i=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(r)),this._blurMaterial=H0(r,t,e)}return i}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,i,r){const c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor($c),u.toneMapping=Zn,u.autoClear=!1;const g=new _e({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),x=new D(new ot,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy($c),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;mr(i,v*_,M>2?_:0,_,_),u.setRenderTarget(i),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ki||t.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;mr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kc[(i-r-1)%Kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new D(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):mi;p>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mi}`);const m=[];let M=0;for(let E=0;E<mi;++E){const A=E/x,w=Math.exp(-A*A/2);m.push(w),E===0?M+=w:E<p&&(M+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[i],C=3*_*(i>v-Vi?i-v+Vi:0),b=4*(this._cubeSize-_);mr(e,C,b,3*_,2*_),c.setRenderTarget(e),c.render(u,ba)}}function G0(s){const t=[],e=[],n=[];let i=s;const r=s-Vi+1+Zc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Vi?c=Zc[a-s+Vi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),v=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,A=b>2?0:-1,w=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(w,x*g*b),v.set(f,p*g*b);const y=[b,b,b,b,b,b];_.set(y,m*g*b)}const C=new Ce;C.setAttribute("position",new ln(M,x)),C.setAttribute("uv",new ln(v,p)),C.setAttribute("faceIndex",new ln(_,m)),t.push(C),i>Vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(s,t,e){const n=new vi(s,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function H0(s,t,e){const n=new Float32Array(mi),i=new I(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function jc(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Qc(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function V0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Er||c===Ha,h=c===Ki||c===Ji;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new yo(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new yo(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function W0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function X0(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let v=0,_=M.length;v<_;v+=3){const C=M[v+0],b=M[v+1],E=M[v+2];f.push(C,b,b,E,E,C)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const C=v+0,b=v+1,E=v+2;f.push(C,b,b,E,E,C)}}else return;const p=new(Wl(f)?$l:Zl)(f,1);p.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Y0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*x[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function q0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Z0(s,t,e){const n=new WeakMap,i=new me;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let C=o.attributes.position.count*_,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*b*4*u),A=new Xl(E,C,b,u);A.type=bn,A.needsUpdate=!0;const w=_*4;for(let P=0;P<u;P++){const N=m[P],U=M[P],F=v[P],V=C*b*4*P;for(let B=0;B<N.count;B++){const q=B*w;g===!0&&(i.fromBufferAttribute(N,B),E[V+q+0]=i.x,E[V+q+1]=i.y,E[V+q+2]=i.z,E[V+q+3]=0),x===!0&&(i.fromBufferAttribute(U,B),E[V+q+4]=i.x,E[V+q+5]=i.y,E[V+q+6]=i.z,E[V+q+7]=0),p===!0&&(i.fromBufferAttribute(F,B),E[V+q+8]=i.x,E[V+q+9]=i.y,E[V+q+10]=i.z,E[V+q+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Q(C,b)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function $0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const uh=new Ve,tl=new th(1,1),dh=new Xl,ph=new Hf,mh=new jl,el=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),rl=new Float32Array(4);function as(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=el[i];if(r===void 0&&(r=new Float32Array(i),el[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wr(s,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function K0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;rl.set(n),s.uniformMatrix2fv(this.addr,!1,rl),Le(e,n)}}function em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;sl.set(n),s.uniformMatrix3fv(this.addr,!1,sl),Le(e,n)}}function nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;il.set(n),s.uniformMatrix4fv(this.addr,!1,il),Le(e,n)}}function im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(tl.compareFunction=Vl,r=tl):r=uh,e.setTexture2D(t||r,i)}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ph,i)}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||mh,i)}function pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dh,i)}function mm(s){switch(s){case 5126:return K0;case 35664:return J0;case 35665:return j0;case 35666:return Q0;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return cm;case 36295:return lm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(s,t){s.uniform1fv(this.addr,t)}function xm(s,t){const e=as(t,this.size,2);s.uniform2fv(this.addr,e)}function _m(s,t){const e=as(t,this.size,3);s.uniform3fv(this.addr,e)}function vm(s,t){const e=as(t,this.size,4);s.uniform4fv(this.addr,e)}function Mm(s,t){const e=as(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ym(s,t){const e=as(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wm(s,t){const e=as(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Sm(s,t){s.uniform1iv(this.addr,t)}function bm(s,t){s.uniform2iv(this.addr,t)}function Tm(s,t){s.uniform3iv(this.addr,t)}function Em(s,t){s.uniform4iv(this.addr,t)}function Am(s,t){s.uniform1uiv(this.addr,t)}function Cm(s,t){s.uniform2uiv(this.addr,t)}function Rm(s,t){s.uniform3uiv(this.addr,t)}function Pm(s,t){s.uniform4uiv(this.addr,t)}function Im(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||uh,r[a])}function Lm(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ph,r[a])}function Dm(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||mh,r[a])}function Um(s,t,e){const n=this.cache,i=t.length,r=Wr(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||dh,r[a])}function Nm(s){switch(s){case 5126:return gm;case 35664:return xm;case 35665:return _m;case 35666:return vm;case 35674:return Mm;case 35675:return ym;case 35676:return wm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Cm;case 36295:return Rm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}}class Om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}}class zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function al(s,t){s.seq.push(t),s.map[t.id]=t}function Bm(s,t,e){const n=s.name,i=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),a=Ra.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){al(e,l===void 0?new Fm(o,s,t):new Om(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new zm(o),al(e,u)),e=u}}}class Sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Bm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ol(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const km=37297;let Gm=0;function Hm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cl=new Wt;function Vm(s){re._getMatrix(cl,re.workingColorSpace,s);const t=`mat3( ${cl.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case Ar:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ll(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Hm(s.getShaderSource(t),a)}else return i}function Wm(s,t){const e=Vm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(s,t){let e;switch(t){case Qh:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case Il:e="ACESFilmic";break;case sf:e="AgX";break;case rf:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new I;function Ym(){re.getLuminanceCoefficients(gr);const s=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Zm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $m(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function vs(s){return s!==""}function hl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(s){return s.replace(Km,jm)}const Jm=new Map;function jm(s,t){let e=qt[t];if(e===void 0){const n=Jm.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wo(e)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(s){return s.replace(Qm,tg)}function tg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function dl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ki:case Ji:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case jh:t="ENVMAP_BLENDING_ADD";break}return t}function rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ag(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=eg(e),l=ng(e),h=ig(e),u=sg(e),f=rg(e),d=qm(e),g=Zm(r),x=i.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`)):(p=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),m=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),Ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),a=wo(a),a=hl(a,e),a=fl(a,e),o=wo(o),o=hl(o,e),o=fl(o,e),a=ul(a),o=ul(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+p+a,_=M+m+o,C=ol(i,i.VERTEX_SHADER,v),b=ol(i,i.FRAGMENT_SHADER,_);i.attachShader(x,C),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),U=i.getShaderInfoLog(C).trim(),F=i.getShaderInfoLog(b).trim();let V=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,b);else{const q=ll(i,C,"vertex"),H=ll(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+q+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||F==="")&&(B=!1);B&&(P.diagnostics={runnable:V,programLog:N,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:m}})}i.deleteShader(C),i.deleteShader(b),A=new Sr(i,x),w=$m(i,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,km)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=b,this}let og=0;class cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lg(t),e.set(t,n)),n}}class lg{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}}function hg(s,t,e,n,i,r,a){const o=new Yl,c=new cg,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,y,P,N,U){const F=N.fog,V=U.geometry,B=w.isMeshStandardMaterial?N.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),H=q&&q.mapping===kr?q.image.height:null,st=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=K!==void 0?K.length:0;let It=0;V.morphAttributes.position!==void 0&&(It=1),V.morphAttributes.normal!==void 0&&(It=2),V.morphAttributes.color!==void 0&&(It=3);let zt,$,ut,yt;if(st){const le=yn[st];zt=le.vertexShader,$=le.fragmentShader}else zt=w.vertexShader,$=w.fragmentShader,c.update(w),ut=c.getVertexShaderID(w),yt=c.getFragmentShaderID(w);const dt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),Jt=U.isInstancedMesh===!0,Pt=U.isBatchedMesh===!0,ne=!!w.map,at=!!w.matcap,it=!!q,L=!!w.aoMap,Rt=!!w.lightMap,X=!!w.bumpMap,rt=!!w.normalMap,tt=!!w.displacementMap,bt=!!w.emissiveMap,pt=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,G=w.clearcoat>0,J=w.dispersion>0,nt=w.iridescence>0,j=w.sheen>0,Ct=w.transmission>0,gt=S&&!!w.anisotropyMap,wt=G&&!!w.clearcoatMap,jt=G&&!!w.clearcoatNormalMap,ft=G&&!!w.clearcoatRoughnessMap,Tt=nt&&!!w.iridescenceMap,Ot=nt&&!!w.iridescenceThicknessMap,Bt=j&&!!w.sheenColorMap,Et=j&&!!w.sheenRoughnessMap,te=!!w.specularMap,Yt=!!w.specularColorMap,ge=!!w.specularIntensityMap,O=Ct&&!!w.transmissionMap,xt=Ct&&!!w.thicknessMap,Z=!!w.gradientMap,et=!!w.alphaMap,Mt=w.alphaTest>0,vt=!!w.alphaHash,Vt=!!w.extensions;let we=Zn;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(we=s.toneMapping);const ze={shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:zt,fragmentShader:$,defines:w.defines,customVertexShaderID:ut,customFragmentShaderID:yt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&U._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&U.instanceColor!==null,instancingMorph:Jt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?s.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ts,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:at,envMap:it,envMapMode:it&&q.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Rt,bumpMap:X,normalMap:rt,displacementMap:f&&tt,emissiveMap:bt,normalMapObjectSpace:rt&&w.normalMapType===lf,normalMapTangentSpace:rt&&w.normalMapType===Hl,metalnessMap:pt,roughnessMap:R,anisotropy:S,anisotropyMap:gt,clearcoat:G,clearcoatMap:wt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ft,dispersion:J,iridescence:nt,iridescenceMap:Tt,iridescenceThicknessMap:Ot,sheen:j,sheenColorMap:Bt,sheenRoughnessMap:Et,specularMap:te,specularColorMap:Yt,specularIntensityMap:ge,transmission:Ct,transmissionMap:O,thicknessMap:xt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Wi&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:Mt,alphaHash:vt,combine:w.combine,mapUv:ne&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:Rt&&x(w.lightMap.channel),bumpMapUv:X&&x(w.bumpMap.channel),normalMapUv:rt&&x(w.normalMap.channel),displacementMapUv:tt&&x(w.displacementMap.channel),emissiveMapUv:bt&&x(w.emissiveMap.channel),metalnessMapUv:pt&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:gt&&x(w.anisotropyMap.channel),clearcoatMapUv:wt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(w.sheenRoughnessMap.channel),specularMapUv:te&&x(w.specularMap.channel),specularColorMapUv:Yt&&x(w.specularColorMap.channel),specularIntensityMapUv:ge&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:xt&&x(w.thicknessMap.channel),alphaMapUv:et&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(rt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(ne||et),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&re.getTransfer(w.map.colorSpace)===de,decodeVideoTextureEmissive:bt&&w.emissiveMap.isVideoTexture===!0&&re.getTransfer(w.emissiveMap.colorSpace)===de,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ge,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function m(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(M(y,w),v(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=g[w.type];let P;if(y){const N=yn[y];P=nu.clone(N.uniforms)}else P=w.uniforms;return P}function C(w,y){let P;for(let N=0,U=h.length;N<U;N++){const F=h[N];if(F.cacheKey===y){P=F,++P.usedTimes;break}}return P===void 0&&(P=new ag(s,y,w,r),h.push(P)),P}function b(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function fg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ug(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function pl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ml(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function o(u,f,d,g,x,p){const m=a(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,g,x,p){const m=a(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||ug),n.length>1&&n.sort(f||pl),i.length>1&&i.sort(f||pl)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function dg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new ml,s.set(n,[a])):i>=r.length?(a=new ml,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function pg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gg=0;function xg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _g(s){const t=new pg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new ue,a=new ue;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,M=0,v=0,_=0,C=0,b=0,E=0;l.sort(xg);for(let w=0,y=l.length;w<y;w++){const P=l[w],N=P.color,U=P.intensity,F=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*U,u+=N.g*U,f+=N.b*U;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],U);E++}else if(P.isDirectionalLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,H=e.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=P.shadow.matrix,M++}n.directional[d]=B,d++}else if(P.isSpotLight){const B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(N).multiplyScalar(U),B.distance=F,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[x]=B;const q=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,q.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=q.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=V,_++}x++}else if(P.isRectAreaLight){const B=t.get(P);B.color.copy(N).multiplyScalar(U),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=B,p++}else if(P.isPointLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const q=P.shadow,H=e.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=B,g++}else if(P.isHemisphereLight){const B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(U),B.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[m]=B,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==C||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=C,A.numLightProbes=E,n.version=gg++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function gl(s){const t=new _g(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function vg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new gl(s),t.set(i,[o])):r>=a.length?(o=new gl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function wg(s,t,e){let n=new Go;const i=new Q,r=new Q,a=new me,o=new Xu({depthPacking:cf}),c=new Yu,l={},h=e.maxTextureSize,u={[Jn]:Ze,[Ze]:Jn,[Ge]:Ge},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Mg,fragmentShader:yg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new D(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let m=this.type;this.render=function(b,E,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=m!==Dn&&this.type===Dn,F=m===Dn&&this.type!==Dn;for(let V=0,B=b.length;V<B;V++){const q=b[V],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const st=H.getFrameExtents();if(i.multiply(st),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,H.mapSize.y=r.y)),H.map===null||U===!0||F===!0){const ht=this.type!==Dn?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new vi(i.x,i.y,ht),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const K=H.getViewportCount();for(let ht=0;ht<K;ht++){const It=H.getViewport(ht);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),N.viewport(a),H.updateMatrices(q,ht),n=H.getFrustum(),_(E,A,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Dn&&M(H,A),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(w,y,P)};function M(b,E){const A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new vi(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,A,d,x,null)}function v(b,E,A,w){let y=null;const P=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=y.uuid,U=E.uuid;let F=l[N];F===void 0&&(F={},l[N]=F);let V=F[U];V===void 0&&(V=y.clone(),F[U]=V,E.addEventListener("dispose",C)),y=V}if(y.visible=E.visible,y.wireframe=E.wireframe,w===Dn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=s.properties.get(y);N.light=A}return y}function _(b,E,A,w,y){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Dn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const U=t.update(b),F=b.material;if(Array.isArray(F)){const V=U.groups;for(let B=0,q=V.length;B<q;B++){const H=V[B],st=F[H.materialIndex];if(st&&st.visible){const K=v(b,st,w,y);b.onBeforeShadow(s,b,E,A,U,K,H),s.renderBufferDirect(A,null,U,K,b,H),b.onAfterShadow(s,b,E,A,U,K,H)}}}else if(F.visible){const V=v(b,F,w,y);b.onBeforeShadow(s,b,E,A,U,V,null),s.renderBufferDirect(A,null,U,V,b,null),b.onAfterShadow(s,b,E,A,U,V,null)}}const N=b.children;for(let U=0,F=N.length;U<F;U++)_(N[U],E,A,w,y)}function C(b){b.target.removeEventListener("dispose",C);for(const A in l){const w=l[A],y=b.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Sg={[Na]:Fa,[Oa]:ka,[za]:Ga,[$i]:Ba,[Fa]:Na,[ka]:Oa,[Ga]:za,[Ba]:$i};function bg(s,t){function e(){let O=!1;const xt=new me;let Z=null;const et=new me(0,0,0,0);return{setMask:function(Mt){Z!==Mt&&!O&&(s.colorMask(Mt,Mt,Mt,Mt),Z=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,vt,Vt,we,ze){ze===!0&&(Mt*=we,vt*=we,Vt*=we),xt.set(Mt,vt,Vt,we),et.equals(xt)===!1&&(s.clearColor(Mt,vt,Vt,we),et.copy(xt))},reset:function(){O=!1,Z=null,et.set(-1,0,0,0)}}}function n(){let O=!1,xt=!1,Z=null,et=null,Mt=null;return{setReversed:function(vt){if(xt!==vt){const Vt=t.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const we=Mt;Mt=null,this.setClear(we)}xt=vt},getReversed:function(){return xt},setTest:function(vt){vt?dt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!O&&(s.depthMask(vt),Z=vt)},setFunc:function(vt){if(xt&&(vt=Sg[vt]),et!==vt){switch(vt){case Na:s.depthFunc(s.NEVER);break;case Fa:s.depthFunc(s.ALWAYS);break;case Oa:s.depthFunc(s.LESS);break;case $i:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=vt}},setLocked:function(vt){O=vt},setClear:function(vt){Mt!==vt&&(xt&&(vt=1-vt),s.clearDepth(vt),Mt=vt)},reset:function(){O=!1,Z=null,et=null,Mt=null,xt=!1}}}function i(){let O=!1,xt=null,Z=null,et=null,Mt=null,vt=null,Vt=null,we=null,ze=null;return{setTest:function(le){O||(le?dt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(le){xt!==le&&!O&&(s.stencilMask(le),xt=le)},setFunc:function(le,hn,An){(Z!==le||et!==hn||Mt!==An)&&(s.stencilFunc(le,hn,An),Z=le,et=hn,Mt=An)},setOp:function(le,hn,An){(vt!==le||Vt!==hn||we!==An)&&(s.stencilOp(le,hn,An),vt=le,Vt=hn,we=An)},setLocked:function(le){O=le},setClear:function(le){ze!==le&&(s.clearStencil(le),ze=le)},reset:function(){O=!1,xt=null,Z=null,et=null,Mt=null,vt=null,Vt=null,we=null,ze=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,C=null,b=null,E=new Ht(0,0,0),A=0,w=!1,y=null,P=null,N=null,U=null,F=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=q>=2);let st=null,K={};const ht=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),zt=new me().fromArray(ht),$=new me().fromArray(It);function ut(O,xt,Z,et){const Mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(O,vt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<Z;Vt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(xt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return vt}const yt={};yt[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),a.setFunc($i),X(!1),rt(lc),dt(s.CULL_FACE),L(qn);function dt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Lt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Jt(O,xt){return u[O]!==xt?(s.bindFramebuffer(O,xt),u[O]=xt,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=xt),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function Pt(O,xt){let Z=d,et=!1;if(O){Z=f.get(xt),Z===void 0&&(Z=[],f.set(xt,Z));const Mt=O.textures;if(Z.length!==Mt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Vt=Mt.length;vt<Vt;vt++)Z[vt]=s.COLOR_ATTACHMENT0+vt;Z.length=Mt.length,et=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,et=!0);et&&s.drawBuffers(Z)}function ne(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const at={[di]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[Nh]:s.FUNC_REVERSE_SUBTRACT};at[Fh]=s.MIN,at[Oh]=s.MAX;const it={[zh]:s.ZERO,[Bh]:s.ONE,[kh]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Wh]:s.DST_COLOR,[Hh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[Ua]:s.ONE_MINUS_SRC_ALPHA,[Xh]:s.ONE_MINUS_DST_COLOR,[Vh]:s.ONE_MINUS_DST_ALPHA,[qh]:s.CONSTANT_COLOR,[Zh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function L(O,xt,Z,et,Mt,vt,Vt,we,ze,le){if(O===qn){x===!0&&(Lt(s.BLEND),x=!1);return}if(x===!1&&(dt(s.BLEND),x=!0),O!==Dh){if(O!==p||le!==w){if((m!==di||_!==di)&&(s.blendEquation(s.FUNC_ADD),m=di,_=di),le)switch(O){case Wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pe:s.blendFunc(s.ONE,s.ONE);break;case hc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case hc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,C=null,b=null,E.set(0,0,0),A=0,p=O,w=le}return}Mt=Mt||xt,vt=vt||Z,Vt=Vt||et,(xt!==m||Mt!==_)&&(s.blendEquationSeparate(at[xt],at[Mt]),m=xt,_=Mt),(Z!==M||et!==v||vt!==C||Vt!==b)&&(s.blendFuncSeparate(it[Z],it[et],it[vt],it[Vt]),M=Z,v=et,C=vt,b=Vt),(we.equals(E)===!1||ze!==A)&&(s.blendColor(we.r,we.g,we.b,ze),E.copy(we),A=ze),p=O,w=!1}function Rt(O,xt){O.side===Ge?Lt(s.CULL_FACE):dt(s.CULL_FACE);let Z=O.side===Ze;xt&&(Z=!Z),X(Z),O.blending===Wi&&O.transparent===!1?L(qn):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const et=O.stencilWrite;o.setTest(et),et&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),bt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function X(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function rt(O){O!==Ih?(dt(s.CULL_FACE),O!==P&&(O===lc?s.cullFace(s.BACK):O===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),P=O}function tt(O){O!==N&&(B&&s.lineWidth(O),N=O)}function bt(O,xt,Z){O?(dt(s.POLYGON_OFFSET_FILL),(U!==xt||F!==Z)&&(s.polygonOffset(xt,Z),U=xt,F=Z)):Lt(s.POLYGON_OFFSET_FILL)}function pt(O){O?dt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function R(O){O===void 0&&(O=s.TEXTURE0+V-1),st!==O&&(s.activeTexture(O),st=O)}function S(O,xt,Z){Z===void 0&&(st===null?Z=s.TEXTURE0+V-1:Z=st);let et=K[Z];et===void 0&&(et={type:void 0,texture:void 0},K[Z]=et),(et.type!==O||et.texture!==xt)&&(st!==Z&&(s.activeTexture(Z),st=Z),s.bindTexture(O,xt||yt[O]),et.type=O,et.texture=xt)}function G(){const O=K[st];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(O){zt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),zt.copy(O))}function Et(O){$.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function te(O,xt){let Z=l.get(xt);Z===void 0&&(Z=new WeakMap,l.set(xt,Z));let et=Z.get(O);et===void 0&&(et=s.getUniformBlockIndex(xt,O.name),Z.set(O,et))}function Yt(O,xt){const et=l.get(xt).get(O);c.get(xt)!==et&&(s.uniformBlockBinding(xt,et,O.__bindingPointIndex),c.set(xt,et))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,K={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,M=null,v=null,_=null,C=null,b=null,E=new Ht(0,0,0),A=0,w=!1,y=null,P=null,N=null,U=null,F=null,zt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Lt,bindFramebuffer:Jt,drawBuffers:Pt,useProgram:ne,setBlending:L,setMaterial:Rt,setFlipSided:X,setCullFace:rt,setLineWidth:tt,setPolygonOffset:bt,setScissorTest:pt,activeTexture:R,bindTexture:S,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:Tt,texImage3D:Ot,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:jt,texStorage3D:ft,texSubImage2D:j,texSubImage3D:Ct,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Bt,viewport:Et,reset:ge}}function Tg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Rr("canvas")}function x(R,S,G){let J=1;const nt=pt(R);if((nt.width>G||nt.height>G)&&(J=G/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(J*nt.width),Ct=Math.floor(J*nt.height);u===void 0&&(u=g(j,Ct));const gt=S?g(j,Ct):u;return gt.width=j,gt.height=Ct,gt.getContext("2d").drawImage(R,0,0,j,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+Ct+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,S,G,J,nt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=S;if(S===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),S===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),S===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),S===s.RGBA){const Ct=nt?Ar:re.getTransfer(J);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=Ct===de?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,S){let G;return R?S===null||S===_i||S===ji?G=s.DEPTH24_STENCIL8:S===bn?G=s.DEPTH32F_STENCIL8:S===Cs&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_i||S===ji?G=s.DEPTH_COMPONENT24:S===bn?G=s.DEPTH_COMPONENT32F:S===Cs&&(G=s.DEPTH_COMPONENT16),G}function C(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){const S=R.target;S.removeEventListener("dispose",b),A(S),S.isVideoTexture&&h.delete(S)}function E(R){const S=R.target;S.removeEventListener("dispose",E),y(S)}function A(R){const S=n.get(R);if(S.__webglInit===void 0)return;const G=R.source,J=f.get(G);if(J){const nt=J[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(R),Object.keys(J).length===0&&f.delete(G)}n.remove(R)}function w(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const G=R.source,J=f.get(G);delete J[S.__cacheKey],a.memory.textures--}function y(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let nt=0;nt<S.__webglFramebuffer[J].length;nt++)s.deleteFramebuffer(S.__webglFramebuffer[J][nt]);else s.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)s.deleteFramebuffer(S.__webglFramebuffer[J]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=R.textures;for(let J=0,nt=G.length;J<nt;J++){const j=n.get(G[J]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(R)}let P=0;function N(){P=0}function U(){const R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function F(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function V(R,S){const G=n.get(R);if(R.isVideoTexture&&tt(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){const J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,R,S);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function B(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){$(G,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function q(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){$(G,R,S);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function H(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){ut(G,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}const st={[ve]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},K={[nn]:s.NEAREST,[af]:s.NEAREST_MIPMAP_NEAREST,[Vs]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Kr]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},ht={[hf]:s.NEVER,[gf]:s.ALWAYS,[ff]:s.LESS,[Vl]:s.LEQUAL,[uf]:s.EQUAL,[mf]:s.GEQUAL,[df]:s.GREATER,[pf]:s.NOTEQUAL};function It(R,S){if(S.type===bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===Kr||S.magFilter===Vs||S.magFilter===xi||S.minFilter===Sn||S.minFilter===Kr||S.minFilter===Vs||S.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,K[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==Vs&&S.minFilter!==xi||S.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function zt(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",b));const J=S.source;let nt=f.get(J);nt===void 0&&(nt={},f.set(J,nt));const j=F(S);if(j!==R.__cacheKey){nt[j]===void 0&&(nt[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[j].usedTimes++;const Ct=nt[R.__cacheKey];Ct!==void 0&&(nt[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(S)),R.__cacheKey=j,R.__webglTexture=nt[j].texture}return G}function $(R,S,G){let J=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=s.TEXTURE_3D);const nt=zt(R,S),j=S.source;e.bindTexture(J,R.__webglTexture,s.TEXTURE0+G);const Ct=n.get(j);if(j.version!==Ct.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);const gt=re.getPrimaries(re.workingColorSpace),wt=S.colorSpace===Yn?null:re.getPrimaries(S.colorSpace),jt=S.colorSpace===Yn||gt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ft=x(S.image,!1,i.maxTextureSize);ft=bt(S,ft);const Tt=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type);let Bt=v(S.internalFormat,Tt,Ot,S.colorSpace,S.isVideoTexture);It(J,S);let Et;const te=S.mipmaps,Yt=S.isVideoTexture!==!0,ge=Ct.__version===void 0||nt===!0,O=j.dataReady,xt=C(S,ft);if(S.isDepthTexture)Bt=_(S.format===Qi,S.type),ge&&(Yt?e.texStorage2D(s.TEXTURE_2D,1,Bt,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Bt,ft.width,ft.height,0,Tt,Ot,null));else if(S.isDataTexture)if(te.length>0){Yt&&ge&&e.texStorage2D(s.TEXTURE_2D,xt,Bt,te[0].width,te[0].height);for(let Z=0,et=te.length;Z<et;Z++)Et=te[Z],Yt?O&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Et.width,Et.height,Tt,Ot,Et.data):e.texImage2D(s.TEXTURE_2D,Z,Bt,Et.width,Et.height,0,Tt,Ot,Et.data);S.generateMipmaps=!1}else Yt?(ge&&e.texStorage2D(s.TEXTURE_2D,xt,Bt,ft.width,ft.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,Tt,Ot,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,ft.width,ft.height,0,Tt,Ot,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Bt,te[0].width,te[0].height,ft.depth);for(let Z=0,et=te.length;Z<et;Z++)if(Et=te[Z],S.format!==xn)if(Tt!==null)if(Yt){if(O)if(S.layerUpdates.size>0){const Mt=qc(Et.width,Et.height,S.format,S.type);for(const vt of S.layerUpdates){const Vt=Et.data.subarray(vt*Mt/Et.data.BYTES_PER_ELEMENT,(vt+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,vt,Et.width,Et.height,1,Tt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,ft.depth,Tt,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Bt,Et.width,Et.height,ft.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,ft.depth,Tt,Ot,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Bt,Et.width,Et.height,ft.depth,0,Tt,Ot,Et.data)}else{Yt&&ge&&e.texStorage2D(s.TEXTURE_2D,xt,Bt,te[0].width,te[0].height);for(let Z=0,et=te.length;Z<et;Z++)Et=te[Z],S.format!==xn?Tt!==null?Yt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Et.width,Et.height,Tt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?O&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Et.width,Et.height,Tt,Ot,Et.data):e.texImage2D(s.TEXTURE_2D,Z,Bt,Et.width,Et.height,0,Tt,Ot,Et.data)}else if(S.isDataArrayTexture)if(Yt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Bt,ft.width,ft.height,ft.depth),O)if(S.layerUpdates.size>0){const Z=qc(ft.width,ft.height,S.format,S.type);for(const et of S.layerUpdates){const Mt=ft.data.subarray(et*Z/ft.data.BYTES_PER_ELEMENT,(et+1)*Z/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,Tt,Ot,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ot,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,ft.width,ft.height,ft.depth,0,Tt,Ot,ft.data);else if(S.isData3DTexture)Yt?(ge&&e.texStorage3D(s.TEXTURE_3D,xt,Bt,ft.width,ft.height,ft.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ot,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,ft.width,ft.height,ft.depth,0,Tt,Ot,ft.data);else if(S.isFramebufferTexture){if(ge)if(Yt)e.texStorage2D(s.TEXTURE_2D,xt,Bt,ft.width,ft.height);else{let Z=ft.width,et=ft.height;for(let Mt=0;Mt<xt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,Bt,Z,et,0,Tt,Ot,null),Z>>=1,et>>=1}}else if(te.length>0){if(Yt&&ge){const Z=pt(te[0]);e.texStorage2D(s.TEXTURE_2D,xt,Bt,Z.width,Z.height)}for(let Z=0,et=te.length;Z<et;Z++)Et=te[Z],Yt?O&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Tt,Ot,Et):e.texImage2D(s.TEXTURE_2D,Z,Bt,Tt,Ot,Et);S.generateMipmaps=!1}else if(Yt){if(ge){const Z=pt(ft);e.texStorage2D(s.TEXTURE_2D,xt,Bt,Z.width,Z.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Ot,ft)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Tt,Ot,ft);p(S)&&m(J),Ct.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ut(R,S,G){if(S.image.length!==6)return;const J=zt(R,S),nt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);const j=n.get(nt);if(nt.version!==j.__version||J===!0){e.activeTexture(s.TEXTURE0+G);const Ct=re.getPrimaries(re.workingColorSpace),gt=S.colorSpace===Yn?null:re.getPrimaries(S.colorSpace),wt=S.colorSpace===Yn||Ct===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const jt=S.isCompressedTexture||S.image[0].isCompressedTexture,ft=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let et=0;et<6;et++)!jt&&!ft?Tt[et]=x(S.image[et],!0,i.maxCubemapSize):Tt[et]=ft?S.image[et].image:S.image[et],Tt[et]=bt(S,Tt[et]);const Ot=Tt[0],Bt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),te=v(S.internalFormat,Bt,Et,S.colorSpace),Yt=S.isVideoTexture!==!0,ge=j.__version===void 0||J===!0,O=nt.dataReady;let xt=C(S,Ot);It(s.TEXTURE_CUBE_MAP,S);let Z;if(jt){Yt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,te,Ot.width,Ot.height);for(let et=0;et<6;et++){Z=Tt[et].mipmaps;for(let Mt=0;Mt<Z.length;Mt++){const vt=Z[Mt];S.format!==xn?Bt!==null?Yt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,vt.width,vt.height,Bt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,te,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,vt.width,vt.height,Bt,Et,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,te,vt.width,vt.height,0,Bt,Et,vt.data)}}}else{if(Z=S.mipmaps,Yt&&ge){Z.length>0&&xt++;const et=pt(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,te,et.width,et.height)}for(let et=0;et<6;et++)if(ft){Yt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt[et].width,Tt[et].height,Bt,Et,Tt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,Tt[et].width,Tt[et].height,0,Bt,Et,Tt[et].data);for(let Mt=0;Mt<Z.length;Mt++){const Vt=Z[Mt].image[et].image;Yt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Vt.width,Vt.height,Bt,Et,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,te,Vt.width,Vt.height,0,Bt,Et,Vt.data)}}else{Yt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Et,Tt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,te,Bt,Et,Tt[et]);for(let Mt=0;Mt<Z.length;Mt++){const vt=Z[Mt];Yt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Bt,Et,vt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,te,Bt,Et,vt.image[et])}}}p(S)&&m(s.TEXTURE_CUBE_MAP),j.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function yt(R,S,G,J,nt,j){const Ct=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),wt=v(G.internalFormat,Ct,gt,G.colorSpace),jt=n.get(S),ft=n.get(G);if(ft.__renderTarget=S,!jt.__hasExternalTextures){const Tt=Math.max(1,S.width>>j),Ot=Math.max(1,S.height>>j);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,wt,Tt,Ot,S.depth,0,Ct,gt,null):e.texImage2D(nt,j,wt,Tt,Ot,0,Ct,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),rt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,nt,ft.__webglTexture,0,X(S)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,nt,ft.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(R,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const J=S.depthTexture,nt=J&&J.isDepthTexture?J.type:null,j=_(S.stencilBuffer,nt),Ct=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=X(S);rt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,j,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,j,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,j,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,R)}else{const J=S.textures;for(let nt=0;nt<J.length;nt++){const j=J[nt],Ct=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),wt=v(j.internalFormat,Ct,gt,j.colorSpace),jt=X(S);G&&rt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt,wt,S.width,S.height):rt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt,wt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,wt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const nt=J.__webglTexture,j=X(S);if(S.depthTexture.format===Xi)rt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Qi)rt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Jt(R){const S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(S.__webglFramebuffer,R)}else if(G){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=s.createRenderbuffer(),dt(S.__webglDepthbuffer[J],R,!1);else{const nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),dt(S.__webglDepthbuffer,R,!1);else{const J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(R,S,G){const J=n.get(R);S!==void 0&&yt(J.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Jt(R)}function ne(R){const S=R.texture,G=n.get(R),J=n.get(S);R.addEventListener("dispose",E);const nt=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=S.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)G.__webglFramebuffer[gt][wt]=s.createFramebuffer()}else G.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)G.__webglFramebuffer[gt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let gt=0,wt=nt.length;gt<wt;gt++){const jt=n.get(nt[gt]);jt.__webglTexture===void 0&&(jt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&rt(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){const wt=nt[gt];G.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);const jt=r.convert(wt.format,wt.colorSpace),ft=r.convert(wt.type),Tt=v(wt.internalFormat,jt,ft,wt.colorSpace,R.isXRRenderTarget===!0),Ot=X(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),It(s.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)yt(G.__webglFramebuffer[gt][wt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else yt(G.__webglFramebuffer[gt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(S)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let gt=0,wt=nt.length;gt<wt;gt++){const jt=nt[gt],ft=n.get(jt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),It(s.TEXTURE_2D,jt),yt(G.__webglFramebuffer,R,jt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),p(jt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),It(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)yt(G.__webglFramebuffer[wt],R,S,s.COLOR_ATTACHMENT0,gt,wt);else yt(G.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,gt,0);p(S)&&m(gt),e.unbindTexture()}R.depthBuffer&&Jt(R)}function at(R){const S=R.textures;for(let G=0,J=S.length;G<J;G++){const nt=S[G];if(p(nt)){const j=M(R),Ct=n.get(nt).__webglTexture;e.bindTexture(j,Ct),m(j),e.unbindTexture()}}}const it=[],L=[];function Rt(R){if(R.samples>0){if(rt(R)===!1){const S=R.textures,G=R.width,J=R.height;let nt=s.COLOR_BUFFER_BIT;const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(R),gt=S.length>1;if(gt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);const jt=n.get(S[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,jt,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,nt,s.NEAREST),c===!0&&(it.length=0,L.length=0,it.push(s.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(it.push(j),L.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);const jt=n.get(S[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function X(R){return Math.min(i.maxSamples,R.samples)}function rt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function tt(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function bt(R,S){const G=R.colorSpace,J=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ts&&G!==Yn&&(re.getTransfer(G)===de?(J!==xn||nt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function pt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Pt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=rt}function Eg(s,t){function e(n,i=Yn){let r;const a=re.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===Lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return s.BYTE;if(n===Ul)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===Io)return s.INT;if(n===_i)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===Ns)return s.HALF_FLOAT;if(n===Fl)return s.ALPHA;if(n===Ol)return s.RGB;if(n===xn)return s.RGBA;if(n===zl)return s.LUMINANCE;if(n===Bl)return s.LUMINANCE_ALPHA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Qi)return s.DEPTH_STENCIL;if(n===Uo)return s.RED;if(n===No)return s.RED_INTEGER;if(n===kl)return s.RG;if(n===Fo)return s.RG_INTEGER;if(n===Oo)return s.RGBA_INTEGER;if(n===_r||n===vr||n===Mr||n===yr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===Ya||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===$a||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===$a)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===fo||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wr)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`;class Rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new jn({vertexShader:Ag,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends ss{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new Rg,p=e.getContextAttributes();let m=null,M=null;const v=[],_=[],C=new Q;let b=null;const E=new tn;E.viewport=new me;const A=new tn;A.viewport=new me;const w=[E,A],y=new Ku;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=v[$];return ut===void 0&&(ut=new ga,v[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=v[$];return ut===void 0&&(ut=new ga,v[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=v[$];return ut===void 0&&(ut=new ga,v[$]=ut),ut.getHandSpace()};function U($){const ut=_.indexOf($.inputSource);if(ut===-1)return;const yt=v[ut];yt!==void 0&&(yt.update($.inputSource,$.frame,l||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",V);for(let $=0;$<v.length;$++){const ut=_[$];ut!==null&&(_[$]=null,v[$].disconnect(ut))}P=null,N=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,dt=null,Lt=null;p.depth&&(Lt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=p.stencil?Qi:Xi,dt=p.stencil?ji:_i);const Jt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Jt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new vi(f.textureWidth,f.textureHeight,{format:xn,type:zn,depthTexture:new th(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new vi(d.framebufferWidth,d.framebufferHeight,{format:xn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V($){for(let ut=0;ut<$.removed.length;ut++){const yt=$.removed[ut],dt=_.indexOf(yt);dt>=0&&(_[dt]=null,v[dt].disconnect(yt))}for(let ut=0;ut<$.added.length;ut++){const yt=$.added[ut];let dt=_.indexOf(yt);if(dt===-1){for(let Jt=0;Jt<v.length;Jt++)if(Jt>=_.length){_.push(yt),dt=Jt;break}else if(_[Jt]===null){_[Jt]=yt,dt=Jt;break}if(dt===-1)break}const Lt=v[dt];Lt&&Lt.connect(yt)}}const B=new I,q=new I;function H($,ut,yt){B.setFromMatrixPosition(ut.matrixWorld),q.setFromMatrixPosition(yt.matrixWorld);const dt=B.distanceTo(q),Lt=ut.projectionMatrix.elements,Jt=yt.projectionMatrix.elements,Pt=Lt[14]/(Lt[10]-1),ne=Lt[14]/(Lt[10]+1),at=(Lt[9]+1)/Lt[5],it=(Lt[9]-1)/Lt[5],L=(Lt[8]-1)/Lt[0],Rt=(Jt[8]+1)/Jt[0],X=Pt*L,rt=Pt*Rt,tt=dt/(-L+Rt),bt=tt*-L;if(ut.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(bt),$.translateZ(tt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Lt[10]===-1)$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const pt=Pt+tt,R=ne+tt,S=X-bt,G=rt+(dt-bt),J=at*ne/R*pt,nt=it*ne/R*pt;$.projectionMatrix.makePerspective(S,G,J,nt,pt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function st($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ut=$.near,yt=$.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),y.near=A.near=E.near=ut,y.far=A.far=E.far=yt,(P!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,N=y.far),E.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,y.layers.mask=E.layers.mask|A.layers.mask;const dt=$.parent,Lt=y.cameras;st(y,dt);for(let Jt=0;Jt<Lt.length;Jt++)st(Lt[Jt],dt);Lt.length===2?H(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),K($,y,dt)};function K($,ut,yt){yt===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Rs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ht=null;function It($,ut){if(h=ut.getViewerPose(l||a),g=ut,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let dt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let Pt=0;Pt<yt.length;Pt++){const ne=yt[Pt];let at=null;if(d!==null)at=d.getViewport(ne);else{const L=u.getViewSubImage(f,ne);at=L.viewport,Pt===0&&(t.setRenderTargetTextures(M,L.colorTexture,f.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(M))}let it=w[Pt];it===void 0&&(it=new tn,it.layers.enable(Pt),it.viewport=new me,w[Pt]=it),it.matrix.fromArray(ne.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ne.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(at.x,at.y,at.width,at.height),Pt===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(it)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Pt=u.getDepthInformation(yt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(t,Pt,i.renderState)}}for(let yt=0;yt<v.length;yt++){const dt=_[yt],Lt=v[yt];dt!==null&&Lt!==void 0&&Lt.update(dt,ut,l||a)}ht&&ht($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}const zt=new fh;zt.setAnimationLoop(It),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}}const ai=new _n,Ig=new ue;function Lg(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Kl(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,M,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(p.envMap.value=v,ai.copy(_),ai.x*=-1,ai.y*=-1,ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),p.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(ai)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dg(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=i[M.id];_===void 0&&(g(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",p));const C=v.program;n.updateUBOMapping(M,C);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){const v=u();M.__bindingPointIndex=v;const _=s.createBuffer(),C=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=i[M.id],_=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,E=_.length;b<E;b++){const A=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,y=A.length;w<y;w++){const P=A[w];if(d(P,b,w,C)===!0){const N=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let V=0;V<U.length;V++){const B=U[V],q=x(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,N+F,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,v,_,C){const b=M.value,E=v+"_"+_;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const A=C[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return C[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(M){const v=M.uniforms;let _=0;const C=16;for(let E=0,A=v.length;E<A;E++){const w=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,P=w.length;y<P;y++){const N=w[y],U=Array.isArray(N.value)?N.value:[N.value];for(let F=0,V=U.length;F<V;F++){const B=U[F],q=x(B),H=_%C,st=H%q.boundary,K=H+st;_+=st,K!==0&&C-K<q.storage&&(_+=C-K),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=q.storage}}}const b=_%C;return b>0&&(_+=C-b),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){const v=M.target;v.removeEventListener("dispose",p);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:m}}class Ug{constructor(t={}){const{canvas:e=Df(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Zn,this.toneMappingExposure=1;const _=this;let C=!1,b=0,E=0,A=null,w=-1,y=null;const P=new me,N=new me;let U=null;const F=new Ht(0);let V=0,B=e.width,q=e.height,H=1,st=null,K=null;const ht=new me(0,0,B,q),It=new me(0,0,B,q);let zt=!1;const $=new Go;let ut=!1,yt=!1;this.transmissionResolutionScale=1;const dt=new ue,Lt=new ue,Jt=new I,Pt=new me,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function it(){return A===null?H:1}let L=n;function Rt(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Po}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){const z="webgl2";if(L=Rt(z,T),L===null)throw Rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let X,rt,tt,bt,pt,R,S,G,J,nt,j,Ct,gt,wt,jt,ft,Tt,Ot,Bt,Et,te,Yt,ge,O;function xt(){X=new W0(L),X.init(),Yt=new Eg(L,X),rt=new O0(L,X,t,Yt),tt=new bg(L,X),rt.reverseDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),bt=new q0(L),pt=new fg,R=new Tg(L,X,tt,pt,rt,Yt,bt),S=new B0(_),G=new V0(_),J=new Qu(L),ge=new N0(L,J),nt=new X0(L,J,bt,ge),j=new $0(L,nt,J,bt),Bt=new Z0(L,rt,R),ft=new z0(pt),Ct=new hg(_,S,G,X,rt,ge,ft),gt=new Lg(_,pt),wt=new dg,jt=new vg(X),Ot=new U0(_,S,G,tt,j,d,c),Tt=new wg(_,j,rt),O=new Dg(L,bt,rt,tt),Et=new F0(L,X,bt),te=new Y0(L,X,bt),bt.programs=Ct.programs,_.capabilities=rt,_.extensions=X,_.properties=pt,_.renderLists=wt,_.shadowMap=Tt,_.state=tt,_.info=bt}xt();const Z=new Pg(_,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=X.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=X.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(B,q,!1))},this.getSize=function(T){return T.set(B,q)},this.setSize=function(T,z,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,q=z,e.width=Math.floor(T*H),e.height=Math.floor(z*H),W===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(B*H,q*H).floor()},this.setDrawingBufferSize=function(T,z,W){B=T,q=z,H=W,e.width=Math.floor(T*W),e.height=Math.floor(z*W),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,z,W,Y){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,z,W,Y),tt.viewport(P.copy(ht).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,z,W,Y){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,z,W,Y),tt.scissor(N.copy(It).multiplyScalar(H).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){tt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,W=!0){let Y=0;if(T){let k=!1;if(A!==null){const ct=A.texture.format;k=ct===Oo||ct===Fo||ct===No}if(k){const ct=A.texture.type,_t=ct===zn||ct===_i||ct===Cs||ct===ji||ct===Lo||ct===Do,St=Ot.getClearColor(),At=Ot.getClearAlpha(),kt=St.r,Gt=St.g,Ut=St.b;_t?(g[0]=kt,g[1]=Gt,g[2]=Ut,g[3]=At,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=kt,x[1]=Gt,x[2]=Ut,x[3]=At,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}z&&(Y|=L.DEPTH_BUFFER_BIT),W&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot.dispose(),wt.dispose(),jt.dispose(),pt.dispose(),S.dispose(),G.dispose(),j.dispose(),ge.dispose(),O.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",nc),Z.removeEventListener("sessionend",ic),Qn.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=bt.autoReset,z=Tt.enabled,W=Tt.autoUpdate,Y=Tt.needsUpdate,k=Tt.type;xt(),bt.autoReset=T,Tt.enabled=z,Tt.autoUpdate=W,Tt.needsUpdate=Y,Tt.type=k}function vt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Vt(T){const z=T.target;z.removeEventListener("dispose",Vt),we(z)}function we(T){ze(T),pt.remove(T)}function ze(T){const z=pt.get(T).programs;z!==void 0&&(z.forEach(function(W){Ct.releaseProgram(W)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,W,Y,k,ct){z===null&&(z=ne);const _t=k.isMesh&&k.matrixWorld.determinant()<0,St=Th(T,z,W,Y,k);tt.setMaterial(Y,_t);let At=W.index,kt=1;if(Y.wireframe===!0){if(At=nt.getWireframeAttribute(W),At===void 0)return;kt=2}const Gt=W.drawRange,Ut=W.attributes.position;let ie=Gt.start*kt,ae=(Gt.start+Gt.count)*kt;ct!==null&&(ie=Math.max(ie,ct.start*kt),ae=Math.min(ae,(ct.start+ct.count)*kt)),At!==null?(ie=Math.max(ie,0),ae=Math.min(ae,At.count)):Ut!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,Ut.count));const Ee=ae-ie;if(Ee<0||Ee===1/0)return;ge.setup(k,Y,St,W,At);let Se,se=Et;if(At!==null&&(Se=J.get(At),se=te,se.setIndex(Se)),k.isMesh)Y.wireframe===!0?(tt.setLineWidth(Y.wireframeLinewidth*it()),se.setMode(L.LINES)):se.setMode(L.TRIANGLES);else if(k.isLine){let Nt=Y.linewidth;Nt===void 0&&(Nt=1),tt.setLineWidth(Nt*it()),k.isLineSegments?se.setMode(L.LINES):k.isLineLoop?se.setMode(L.LINE_LOOP):se.setMode(L.LINE_STRIP)}else k.isPoints?se.setMode(L.POINTS):k.isSprite&&se.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))se.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Nt=k._multiDrawStarts,Ne=k._multiDrawCounts,oe=k._multiDrawCount,fn=At?J.get(At).bytesPerElement:1,wi=pt.get(Y).currentProgram.getUniforms();for(let Ke=0;Ke<oe;Ke++)wi.setValue(L,"_gl_DrawID",Ke),se.render(Nt[Ke]/fn,Ne[Ke])}else if(k.isInstancedMesh)se.renderInstances(ie,Ee,k.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,Nt);se.renderInstances(ie,Ee,Ne)}else se.render(ie,Ee)};function le(T,z,W){T.transparent===!0&&T.side===Ge&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,Hs(T,z,W),T.side=Jn,T.needsUpdate=!0,Hs(T,z,W),T.side=Ge):Hs(T,z,W)}this.compile=function(T,z,W=null){W===null&&(W=T),m=jt.get(W),m.init(z),v.push(m),W.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const Y=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ct=k.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const St=ct[_t];le(St,W,k),Y.add(St)}else le(ct,W,k),Y.add(ct)}),m=v.pop(),Y},this.compileAsync=function(T,z,W=null){const Y=this.compile(T,z,W);return new Promise(k=>{function ct(){if(Y.forEach(function(_t){pt.get(_t).currentProgram.isReady()&&Y.delete(_t)}),Y.size===0){k(T);return}setTimeout(ct,10)}X.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let hn=null;function An(T){hn&&hn(T)}function nc(){Qn.stop()}function ic(){Qn.start()}const Qn=new fh;Qn.setAnimationLoop(An),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){hn=T,Z.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},Z.addEventListener("sessionstart",nc),Z.addEventListener("sessionend",ic),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,A),m=jt.get(T,v.length),m.init(z),v.push(m),Lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(Lt),yt=this.localClippingEnabled,ut=ft.init(this.clippingPlanes,yt),p=wt.get(T,M.length),p.init(),M.push(p),Z.enabled===!0&&Z.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&Zr(ct,z,-1/0,_.sortObjects)}Zr(T,z,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(st,K),at=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,at&&Ot.addToRenderList(p,T),this.info.render.frame++,ut===!0&&ft.beginShadows();const W=m.state.shadowsArray;Tt.render(W,T,z),ut===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,k=p.transmissive;if(m.setupLights(),z.isArrayCamera){const ct=z.cameras;if(k.length>0)for(let _t=0,St=ct.length;_t<St;_t++){const At=ct[_t];rc(Y,k,T,At)}at&&Ot.render(T);for(let _t=0,St=ct.length;_t<St;_t++){const At=ct[_t];sc(p,T,At,At.viewport)}}else k.length>0&&rc(Y,k,T,z),at&&Ot.render(T),sc(p,T,z);A!==null&&E===0&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(_,T,z),ge.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],ut===!0&&ft.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Zr(T,z,W,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){Y&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);const _t=j.update(T),St=T.material;St.visible&&p.push(T,_t,St,W,Pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const _t=j.update(T),St=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Pt.copy(_t.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(St)){const At=_t.groups;for(let kt=0,Gt=At.length;kt<Gt;kt++){const Ut=At[kt],ie=St[Ut.materialIndex];ie&&ie.visible&&p.push(T,_t,ie,W,Pt.z,Ut)}}else St.visible&&p.push(T,_t,St,W,Pt.z,null)}}const ct=T.children;for(let _t=0,St=ct.length;_t<St;_t++)Zr(ct[_t],z,W,Y)}function sc(T,z,W,Y){const k=T.opaque,ct=T.transmissive,_t=T.transparent;m.setupLightsView(W),ut===!0&&ft.setGlobalState(_.clippingPlanes,W),Y&&tt.viewport(P.copy(Y)),k.length>0&&Gs(k,z,W),ct.length>0&&Gs(ct,z,W),_t.length>0&&Gs(_t,z,W),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function rc(T,z,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new vi(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Ns:zn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const ct=m.state.transmissionRenderTarget[Y.id],_t=Y.viewport||P;ct.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const St=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(F),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),at&&Ot.render(W);const At=_.toneMapping;_.toneMapping=Zn;const kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ut===!0&&ft.setGlobalState(_.clippingPlanes,Y),Gs(T,W,Y),R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct),X.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ut=0,ie=z.length;Ut<ie;Ut++){const ae=z[Ut],Ee=ae.object,Se=ae.geometry,se=ae.material,Nt=ae.group;if(se.side===Ge&&Ee.layers.test(Y.layers)){const Ne=se.side;se.side=Ze,se.needsUpdate=!0,ac(Ee,W,Y,Se,se,Nt),se.side=Ne,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(ct),R.updateRenderTargetMipmap(ct))}_.setRenderTarget(St),_.setClearColor(F,V),kt!==void 0&&(Y.viewport=kt),_.toneMapping=At}function Gs(T,z,W){const Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ct=T.length;k<ct;k++){const _t=T[k],St=_t.object,At=_t.geometry,kt=Y===null?_t.material:Y,Gt=_t.group;St.layers.test(W.layers)&&ac(St,z,W,At,kt,Gt)}}function ac(T,z,W,Y,k,ct){T.onBeforeRender(_,z,W,Y,k,ct),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,z,W,Y,T,ct),k.transparent===!0&&k.side===Ge&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,_.renderBufferDirect(W,z,Y,k,T,ct),k.side=Jn,k.needsUpdate=!0,_.renderBufferDirect(W,z,Y,k,T,ct),k.side=Ge):_.renderBufferDirect(W,z,Y,k,T,ct),T.onAfterRender(_,z,W,Y,k,ct)}function Hs(T,z,W){z.isScene!==!0&&(z=ne);const Y=pt.get(T),k=m.state.lights,ct=m.state.shadowsArray,_t=k.state.version,St=Ct.getParameters(T,k.state,ct,z,W),At=Ct.getProgramCacheKey(St);let kt=Y.programs;Y.environment=T.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(T.isMeshStandardMaterial?G:S).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",Vt),kt=new Map,Y.programs=kt);let Gt=kt.get(At);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===_t)return cc(T,St),Gt}else St.uniforms=Ct.getUniforms(T),T.onBeforeCompile(St,_),Gt=Ct.acquireProgram(St,At),kt.set(At,Gt),Y.uniforms=St.uniforms;const Ut=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=ft.uniform),cc(T,St),Y.needsLights=Ah(T),Y.lightsStateVersion=_t,Y.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function oc(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=Sr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function cc(T,z){const W=pt.get(T);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Th(T,z,W,Y,k){z.isScene!==!0&&(z=ne),R.resetTextureUnits();const ct=z.fog,_t=Y.isMeshStandardMaterial?z.environment:null,St=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ts,At=(Y.isMeshStandardMaterial?G:S).get(Y.envMap||_t),kt=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,ae=!!W.morphAttributes.color;let Ee=Zn;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=Se!==void 0?Se.length:0,Nt=pt.get(Y),Ne=m.state.lights;if(ut===!0&&(yt===!0||T!==y)){const We=T===y&&Y.id===w;ft.setState(Y,T,We)}let oe=!1;Y.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ne.state.version||Nt.outputColorSpace!==St||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==At||Y.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ft.numPlanes||Nt.numIntersection!==ft.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==Gt||Nt.morphTargets!==Ut||Nt.morphNormals!==ie||Nt.morphColors!==ae||Nt.toneMapping!==Ee||Nt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Nt.__version=Y.version);let fn=Nt.currentProgram;oe===!0&&(fn=Hs(Y,z,k));let wi=!1,Ke=!1,os=!1;const xe=fn.getUniforms(),sn=Nt.uniforms;if(tt.useProgram(fn.program)&&(wi=!0,Ke=!0,os=!0),Y.id!==w&&(w=Y.id,Ke=!0),wi||y!==T){tt.buffers.depth.getReversed()?(dt.copy(T.projectionMatrix),Nf(dt),Ff(dt),xe.setValue(L,"projectionMatrix",dt)):xe.setValue(L,"projectionMatrix",T.projectionMatrix),xe.setValue(L,"viewMatrix",T.matrixWorldInverse);const $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(L,Jt.setFromMatrixPosition(T.matrixWorld)),rt.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ke=!0,os=!0)}if(k.isSkinnedMesh){xe.setOptional(L,k,"bindMatrix"),xe.setOptional(L,k,"bindMatrixInverse");const We=k.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),xe.setValue(L,"boneTexture",We.boneTexture,R))}k.isBatchedMesh&&(xe.setOptional(L,k,"batchingTexture"),xe.setValue(L,"batchingTexture",k._matricesTexture,R),xe.setOptional(L,k,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",k._indirectTexture,R),xe.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",k._colorsTexture,R));const rn=W.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Bt.update(k,W,fn),(Ke||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,xe.setValue(L,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(sn.envMap.value=At,sn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(sn.envMapIntensity.value=z.environmentIntensity),Ke&&(xe.setValue(L,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&Eh(sn,os),ct&&Y.fog===!0&&gt.refreshFogUniforms(sn,ct),gt.refreshMaterialUniforms(sn,Y,H,q,m.state.transmissionRenderTarget[T.id]),Sr.upload(L,oc(Nt),sn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Sr.upload(L,oc(Nt),sn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(L,"center",k.center),xe.setValue(L,"modelViewMatrix",k.modelViewMatrix),xe.setValue(L,"normalMatrix",k.normalMatrix),xe.setValue(L,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const We=Y.uniformsGroups;for(let $e=0,$r=We.length;$e<$r;$e++){const ti=We[$e];O.update(ti,fn),O.bind(ti,fn)}}return fn}function Eh(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Ah(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,z,W){pt.get(T.texture).__webglTexture=z,pt.get(T.depthTexture).__webglTexture=W;const Y=pt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const W=pt.get(T);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const Ch=L.createFramebuffer();this.setRenderTarget=function(T,z=0,W=0){A=T,b=z,E=W;let Y=!0,k=null,ct=!1,_t=!1;if(T){const At=pt.get(T);if(At.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(At.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(At.__hasExternalTextures)R.rebindTextures(T,pt.get(T.texture).__webglTexture,pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(At.__boundDepthTexture!==Ut){if(Ut!==null&&pt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);const Gt=pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?k=Gt[z][W]:k=Gt[z],ct=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[W]:k=Gt,P.copy(T.viewport),N.copy(T.scissor),U=T.scissorTest}else P.copy(ht).multiplyScalar(H).floor(),N.copy(It).multiplyScalar(H).floor(),U=zt;if(W!==0&&(k=Ch),tt.bindFramebuffer(L.FRAMEBUFFER,k)&&Y&&tt.drawBuffers(T,k),tt.viewport(P),tt.scissor(N),tt.setScissorTest(U),ct){const At=pt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,W)}else if(_t){const At=pt.get(T.texture),kt=z;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.__webglTexture,W,kt)}else if(T!==null&&W!==0){const At=pt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,At.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(T,z,W,Y,k,ct,_t){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){tt.bindFramebuffer(L.FRAMEBUFFER,St);try{const At=T.texture,kt=At.format,Gt=At.type;if(!rt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&W>=0&&W<=T.height-k&&L.readPixels(z,W,Y,k,Yt.convert(kt),Yt.convert(Gt),ct)}finally{const At=A!==null?pt.get(A).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,z,W,Y,k,ct,_t){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){const At=T.texture,kt=At.format,Gt=At.type;if(!rt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-Y&&W>=0&&W<=T.height-k){tt.bindFramebuffer(L.FRAMEBUFFER,St);const Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(z,W,Y,k,Yt.convert(kt),Yt.convert(Gt),0);const ie=A!==null?pt.get(A).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,ie);const ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Uf(L,ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(Ut),L.deleteSync(ae),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,W=0){T.isTexture!==!0&&(hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-W),k=Math.floor(T.image.width*Y),ct=Math.floor(T.image.height*Y),_t=z!==null?z.x:0,St=z!==null?z.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,_t,St,k,ct),tt.unbindTexture()};const Rh=L.createFramebuffer(),Ph=L.createFramebuffer();this.copyTextureToTexture=function(T,z,W=null,Y=null,k=0,ct=null){T.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],z=arguments[2],ct=arguments[3]||0,W=null),ct===null&&(k!==0?(hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=k,k=0):ct=0);let _t,St,At,kt,Gt,Ut,ie,ae,Ee;const Se=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(W!==null)_t=W.max.x-W.min.x,St=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,kt=W.min.x,Gt=W.min.y,Ut=W.isBox3?W.min.z:0;else{const rn=Math.pow(2,-k);_t=Math.floor(Se.width*rn),St=Math.floor(Se.height*rn),T.isDataArrayTexture?At=Se.depth:T.isData3DTexture?At=Math.floor(Se.depth*rn):At=1,kt=0,Gt=0,Ut=0}Y!==null?(ie=Y.x,ae=Y.y,Ee=Y.z):(ie=0,ae=0,Ee=0);const se=Yt.convert(z.format),Nt=Yt.convert(z.type);let Ne;z.isData3DTexture?(R.setTexture3D(z,0),Ne=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),Ne=L.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),Ne=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const oe=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wi=L.getParameter(L.UNPACK_SKIP_PIXELS),Ke=L.getParameter(L.UNPACK_SKIP_ROWS),os=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ut);const xe=T.isDataArrayTexture||T.isData3DTexture,sn=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const rn=pt.get(T),We=pt.get(z),$e=pt.get(rn.__renderTarget),$r=pt.get(We.__renderTarget);tt.bindFramebuffer(L.READ_FRAMEBUFFER,$e.__webglFramebuffer),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let ti=0;ti<At;ti++)xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(T).__webglTexture,k,Ut+ti),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,ct,Ee+ti)),L.blitFramebuffer(kt,Gt,_t,St,ie,ae,_t,St,L.DEPTH_BUFFER_BIT,L.NEAREST);tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||pt.has(T)){const rn=pt.get(T),We=pt.get(z);tt.bindFramebuffer(L.READ_FRAMEBUFFER,Rh),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ph);for(let $e=0;$e<At;$e++)xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,k,Ut+$e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,k),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.__webglTexture,ct,Ee+$e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,We.__webglTexture,ct),k!==0?L.blitFramebuffer(kt,Gt,_t,St,ie,ae,_t,St,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(Ne,ct,ie,ae,Ee+$e,kt,Gt,_t,St):L.copyTexSubImage2D(Ne,ct,ie,ae,kt,Gt,_t,St);tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ne,ct,ie,ae,Ee,_t,St,At,se,Nt,Se.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,ct,ie,ae,Ee,_t,St,At,se,Se.data):L.texSubImage3D(Ne,ct,ie,ae,Ee,_t,St,At,se,Nt,Se):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,ie,ae,_t,St,se,Nt,Se.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,ie,ae,Se.width,Se.height,se,Se.data):L.texSubImage2D(L.TEXTURE_2D,ct,ie,ae,_t,St,se,Nt,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,os),ct===0&&z.generateMipmaps&&L.generateMipmap(Ne),tt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,W=null,Y=null,k=0){return T.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],z=arguments[3],k=arguments[4]||0),hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,W,Y,k)},this.initRenderTarget=function(T){pt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),tt.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,tt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function Me(s){let t=s;return function(){let e=t+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ng(){const e=Me(42099),n=document.createElement("canvas");n.width=1024,n.height=1024;const i=n.getContext("2d"),r=document.createElement("canvas");r.width=1024,r.height=1024;const a=r.getContext("2d"),o=document.createElement("canvas");o.width=1024,o.height=1024;const c=o.getContext("2d");i.fillStyle="#22262e",i.fillRect(0,0,1024,1024),a.fillStyle="#808080",a.fillRect(0,0,1024,1024),c.fillStyle="#b4b4b4",c.fillRect(0,0,1024,1024);for(let g=0;g<90;g++){const x=e()*1024,p=e()*1024,m=28+e()*95,M=60+e()*210,v=e()>.45,_=i.createRadialGradient(x,p,4,x,p,Math.max(m,M));if(_.addColorStop(0,v?"rgba(12, 14, 19, 0.32)":"rgba(54, 58, 68, 0.18)"),_.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=_,i.fillRect(x-m,p-M,m*2,M*2),v){const C=c.createRadialGradient(x,p,4,x,p,Math.max(m,M));C.addColorStop(0,"rgba(38, 38, 38, 0.65)"),C.addColorStop(1,"rgba(180, 180, 180, 0)"),c.fillStyle=C,c.fillRect(x-m,p-M,m*2,M*2)}}for(let g=0;g<65e3;g++){const x=Math.floor(e()*1024),p=Math.floor(e()*1024),m=24+Math.floor(e()*38),M=e()>.85?2:1;i.fillStyle=`rgb(${m}, ${m+2}, ${m+5})`,i.fillRect(x,p,M,M);const v=95+Math.floor(e()*70);a.fillStyle=`rgb(${v}, ${v}, ${v})`,a.fillRect(x,p,M,M)}i.strokeStyle="rgba(10, 11, 15, 0.72)",a.strokeStyle="rgba(30, 30, 30, 0.8)",c.strokeStyle="rgba(55, 55, 55, 0.85)";for(let g=0;g<7;g++){let x=70+e()*884,p=e()*1024;const m=12+Math.floor(e()*14);for(const[M,v]of[[i,2.2],[a,2.5],[c,3.5]]){M.lineWidth=v,M.beginPath();let _=x,C=p;M.moveTo(_,C);const b=Me(1e3+g*97);for(let E=0;E<m;E++)_+=(b()-.5)*26,C+=14+b()*34,M.lineTo(_,C);M.stroke()}}const l=[1024*.17,1024*.39,1024*.61,1024*.83];for(const g of l)for(const x of[-44,44]){const p=i.createLinearGradient(g+x-28,0,g+x+28,0);p.addColorStop(0,"rgba(10,12,16,0)"),p.addColorStop(.5,"rgba(10,12,16,0.36)"),p.addColorStop(1,"rgba(10,12,16,0)"),i.fillStyle=p,i.fillRect(g+x-28,0,56,1024);const m=c.createLinearGradient(g+x-24,0,g+x+24,0);m.addColorStop(0,"rgba(90,90,90,0)"),m.addColorStop(.5,"rgba(65,65,65,0.45)"),m.addColorStop(1,"rgba(90,90,90,0)"),c.fillStyle=m,c.fillRect(g+x-24,0,48,1024)}i.fillStyle="#2d313b",i.fillRect(0,0,48,1024),i.fillRect(976,0,48,1024);for(let g=0;g<1024;g+=20)i.fillStyle="rgba(12, 14, 18, 0.55)",i.fillRect(10,g,22,8),i.fillRect(992,g,22,8),a.fillStyle="#383838",a.fillRect(10,g,22,8),a.fillRect(992,g,22,8);const h=(g,x,p,m,M)=>{i.fillStyle=M,i.fillRect(g,x,p,m),a.fillStyle="#a8a8a8",a.fillRect(g,x,p,m),c.fillStyle="#909090",c.fillRect(g,x,p,m)};h(52,0,10,1024,"rgba(232, 236, 242, 0.9)"),h(962,0,10,1024,"rgba(232, 236, 242, 0.9)"),h(1024/2-14,0,10,1024,"rgba(238, 178, 36, 0.92)"),h(1024/2+4,0,10,1024,"rgba(238, 178, 36, 0.92)");const u=Math.round(1024*.28),f=Math.round(1024*.72);for(let g=24;g<1024;g+=128)h(u-5,g,10,62,"rgba(228, 233, 242, 0.86)"),h(f-5,g,10,62,"rgba(228, 233, 242, 0.86)"),i.fillStyle="#fff9d6",i.fillRect(u-4,g+88,8,8),i.fillRect(f-4,g+88,8,8),a.fillStyle="#ffffff",a.fillRect(u-4,g+88,8,8),a.fillRect(f-4,g+88,8,8);for(let g=0;g<4200;g++){const x=Math.floor(e()*1024),p=Math.floor(e()*1024);i.fillStyle="rgba(28, 32, 40, 0.35)",i.fillRect(x,p,2,2)}const d=(g,x=!1)=>{const p=new Kt(g);return p.wrapS=ve,p.wrapT=ve,p.repeat.set(1,24),p.anisotropy=16,x&&(p.colorSpace=Ft),p};return{map:d(n,!0),bumpMap:d(r,!1),roughnessMap:d(o,!1)}}function Fg(){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),i=Me(7712),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#091224"),r.addColorStop(.22,"#17294a"),r.addColorStop(.37,"#3b4f73"),r.addColorStop(.45,"#9d6b68"),r.addColorStop(.495,"#e8965c"),r.addColorStop(.52,"#ffbe78"),r.addColorStop(.555,"#59424d"),r.addColorStop(.68,"#1b1d26"),r.addColorStop(1,"#0d0f15"),n.fillStyle=r,n.fillRect(0,0,1024,512);const a=1024*.5,o=512*.485,c=n.createRadialGradient(a,o,4,a,o,210);c.addColorStop(0,"rgba(255, 248, 224, 1)"),c.addColorStop(.08,"rgba(255, 214, 146, 0.88)"),c.addColorStop(.28,"rgba(244, 134, 78, 0.42)"),c.addColorStop(.65,"rgba(166, 78, 92, 0.12)"),c.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=c,n.fillRect(0,0,1024,512);for(let h=0;h<160;h++){const u=i()*1024,f=512*(.14+i()*.34),d=45+i()*140,g=8+i()*26,x=Math.max(0,1-Math.abs(f-512*.47)/(512*.25)),p=n.createRadialGradient(u,f,g*.15,u,f,d*.65);if(p.addColorStop(0,`rgba(${62+Math.floor(x*110)}, ${54+Math.floor(x*58)}, ${78+Math.floor(x*18)}, ${.22+i()*.28})`),p.addColorStop(1,"rgba(30, 36, 54, 0)"),n.save(),n.scale(1,g/d),n.fillStyle=p,n.beginPath(),n.arc(u,f*(d/g),d*.65,0,Math.PI*2),n.fill(),n.restore(),x>.25){const m=n.createRadialGradient(u,f+g*.32,2,u,f+g*.32,d*.55);m.addColorStop(0,`rgba(255, 178, 108, ${.28*x})`),m.addColorStop(1,"rgba(255, 140, 80, 0)"),n.save(),n.scale(1,g*.55/d),n.fillStyle=m,n.beginPath(),n.arc(u,(f+g*.32)*(d/(g*.55)),d*.55,0,Math.PI*2),n.fill(),n.restore()}}n.fillStyle="#181c2b",n.beginPath(),n.moveTo(0,512*.53);for(let h=0;h<=1024;h+=8){const u=Math.sin(h*.018)*6+Math.sin(h*.047)*3.5+(i()-.5)*2;n.lineTo(h,512*.515-Math.abs(u))}n.lineTo(1024,512*.56),n.lineTo(0,512*.56),n.closePath(),n.fill();const l=new Kt(e);return l.mapping=Er,l.colorSpace=Ft,l}function xl(s="#f5b82e",t="#14161c"){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle=t;const r=32;for(let c=-256;c<256*2;c+=r*2)i.beginPath(),i.moveTo(c,0),i.lineTo(c+r,0),i.lineTo(c+r-256,256),i.lineTo(c-256,256),i.closePath(),i.fill();const a=Me(991);for(let c=0;c<1200;c++)i.fillStyle=a()>.5?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.06)",i.fillRect(a()*256,a()*256,3,3);const o=new Kt(n);return o.wrapS=ve,o.wrapT=ve,o.colorSpace=Ft,o}function On(s,t,e,n,i,r,a,o='"Segoe UI", Arial, sans-serif'){let c=a;for(s.font=`${r} ${c}px ${o}`;c>12&&s.measureText(t).width>i;)c-=2,s.font=`${r} ${c}px ${o}`;s.fillText(t,e,n)}function Og(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const n=e.getContext("2d");n.fillStyle="#0c1018",n.fillRect(0,0,1024,1024);const i=Math.round(1024*.29),r=Math.round(1024*.4),a=[{y:Math.round(1024*.13),bh:Math.round(1024*.2),centerY:Math.round(1024*.225),sx:1,sy:-1},{y:Math.round(1024*.67),bh:Math.round(1024*.2),centerY:Math.round(1024*.775),sx:-1,sy:1}];for(const c of a)n.fillStyle="#eef2f9",n.fillRect(i,c.y,r,c.bh),n.save(),n.translate(i+r*.5,c.centerY),n.scale(c.sx,c.sy),n.fillStyle="#182b4d",n.fillRect(-1024*.38,30,1024*.76,15),n.fillStyle="#e0b13a",n.fillRect(-1024*.38,25,1024*.76,5),n.fillRect(-1024*.38,45,1024*.76,4),n.fillStyle="#e0b13a",n.beginPath(),n.arc(-114,-4,21,0,Math.PI*2),n.fill(),n.fillStyle="#101b30",n.font="900 16px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("911",-114,-3),n.fillStyle="#101b30",On(n,"POLICE",22,-4,240,"900",52),n.fillStyle="#47566e",On(n,"HIGHWAY INTERCEPTOR",6,62,300,"800",14),n.restore();n.fillStyle="#d8e0ec",n.fillRect(1024*.08,1024*.495,1024*.04,1024*.01);const o=new Kt(e);return o.colorSpace=Ft,o.anisotropy=8,o}function zg(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d"),i=Me(44921);n.clearRect(0,0,256,512);const r=n.createLinearGradient(0,512,0,0);r.addColorStop(0,"#5a5328"),r.addColorStop(.5,"#466828"),r.addColorStop(1,"#688a34"),n.fillStyle=r,n.beginPath(),n.moveTo(256*.5-6,512),n.lineTo(256*.5+6,512),n.lineTo(256*.5+1.5,16),n.lineTo(256*.5-1.5,16),n.closePath(),n.fill();const a=28;for(let c=0;c<a;c++){const l=c/(a-1),h=476-l*456,f=18+Math.sin(Math.pow(l,.72)*Math.PI*.94+.14)*(256*.45);for(const d of[-1,1]){const g=10+(1-l)*14+(i()-.5)*6,x=256*.5+d*f,p=h-g,m=256*.5+d*f*.52,M=h-g*.45-6,v=Math.floor(72+l*34+i()*24),_=Math.floor(32+l*24+i()*14),C=Math.floor(24+i()*12);n.fillStyle=`rgb(${_}, ${v}, ${C})`,n.beginPath(),n.moveTo(256*.5,h+3),n.quadraticCurveTo(m,M-4,x,p),n.quadraticCurveTo(m,M+5,256*.5,h-3),n.closePath(),n.fill(),n.strokeStyle=`rgba(170, 206, 86, ${.18+l*.16})`,n.lineWidth=1,n.beginPath(),n.moveTo(256*.5,h),n.quadraticCurveTo(m,M,x,p),n.stroke()}}const o=new Kt(e);return o.colorSpace=Ft,o.anisotropy=4,o}function Bg(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d"),i=Me(99103);n.fillStyle="#6c472a",n.fillRect(0,0,256,128);for(let a=0;a<128;a+=2){const o=Math.floor((i()-.5)*26);n.fillStyle=`rgb(${108+o}, ${71+Math.floor(o*.7)}, ${42+Math.floor(o*.5)})`,n.fillRect(0,a,256,2)}n.fillStyle="rgba(20, 12, 6, 0.55)";for(let a=32;a<128;a+=32)n.fillRect(0,a,256,2);const r=new Kt(e);return r.colorSpace=Ft,r}function _l(s="OUTLAW"){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#eef2f8",e.fillRect(0,0,256,128),e.strokeStyle="#1c3b7a",e.lineWidth=8,e.strokeRect(8,8,240,112),e.fillStyle="#c82032",e.font="bold 20px sans-serif",e.textAlign="center",e.fillText("CALIFORNIA",128,34),e.fillStyle="#13244a",e.font="900 54px monospace",e.fillText(s,128,88);const n=new Kt(t);return n.colorSpace=Ft,n}function kg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=Me(3133);e.fillStyle="#6c7078",e.fillRect(0,0,256,256);for(let r=0;r<6500;r++){const a=85+Math.floor(n()*44);e.fillStyle=`rgb(${a},${a},${a+2})`,e.fillRect(n()*256,n()*256,2,2)}e.fillStyle="rgba(25, 27, 32, 0.5)",e.fillRect(0,0,4,256),e.fillRect(128,0,3,256);const i=new Kt(t);return i.wrapS=ve,i.wrapT=ve,i.repeat.set(36,1),i.colorSpace=Ft,i}function Gg(){const e=Me(8129),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#232730",i.fillRect(0,0,512,512);for(let a=0;a<16e3;a++){const o=26+Math.floor(e()*30);i.fillStyle=`rgb(${o}, ${o+2}, ${o+5})`,i.fillRect(Math.floor(e()*512),Math.floor(e()*512),2,2)}i.fillStyle="rgba(238, 178, 36, 0.9)",i.fillRect(48,512/2-9,464,6),i.fillRect(48,512/2+3,464,6),i.fillStyle="rgba(232, 236, 242, 0.85)",i.fillRect(0,26,512,7),i.fillRect(0,479,512,7),i.fillStyle="rgba(238, 242, 248, 0.9)";for(let a=48;a<456;a+=44)i.fillRect(10,a,36,22);const r=new Kt(n);return r.colorSpace=Ft,r.anisotropy=8,r}function vl(s=1){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle="#f5b82e",i.fillRect(0,0,256,128),i.strokeStyle="#14161c",i.lineWidth=8,i.strokeRect(4,4,248,120),i.fillStyle="#14161c";for(const a of[72,160])i.beginPath(),s>0?(i.moveTo(a-28,22),i.lineTo(a+12,22),i.lineTo(a+42,64),i.lineTo(a+12,106),i.lineTo(a-28,106),i.lineTo(a+2,64)):(i.moveTo(a+28,22),i.lineTo(a-12,22),i.lineTo(a-42,64),i.lineTo(a-12,106),i.lineTo(a+28,106),i.lineTo(a-2,64)),i.closePath(),i.fill();const r=new Kt(n);return r.colorSpace=Ft,r}function Hg(){const t=Me(4119),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#5c606a",n.fillRect(0,0,256,256);for(let r=0;r<9e3;r++){const a=76+Math.floor(t()*34);n.fillStyle=`rgb(${a}, ${a}, ${a+4})`,n.fillRect(t()*256,t()*256,2,2)}n.strokeStyle="rgba(24, 27, 34, 0.55)",n.lineWidth=3;for(let r=0;r<256;r+=64)n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke();n.beginPath(),n.moveTo(256/2,0),n.lineTo(256/2,256),n.stroke();const i=new Kt(e);return i.wrapS=ve,i.wrapT=ve,i.repeat.set(2,46),i.colorSpace=Ft,i}function Dr(s=!1){const n=document.createElement("canvas");n.width=128,n.height=256;const i=n.getContext("2d"),r=Me(s?441:882);if(i.fillStyle=s?"#5a4a3c":"#3d2e22",i.fillRect(0,0,128,256),s)for(let o=0;o<256;o+=10)i.fillStyle="rgba(26, 20, 15, 0.55)",i.fillRect(0,o,128,3),i.fillStyle="rgba(135, 114, 92, 0.25)",i.fillRect(0,o+3,128,3);else for(let o=0;o<65;o++){const c=r()*128;i.fillStyle=r()>.5?"rgba(20, 14, 10, 0.5)":"rgba(92, 74, 56, 0.28)",i.fillRect(c,0,2+r()*4,256)}const a=new Kt(n);return a.wrapS=ve,a.wrapT=ve,a.repeat.set(1,s?4:2),a.colorSpace=Ft,a}function Vg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=Me(6161);e.clearRect(0,0,256,256);for(let r=0;r<170;r++){const a=n()*Math.PI*2,o=Math.sqrt(n())*92,c=256/2+Math.cos(a)*o,l=256/2+Math.sin(a)*o,h=n()*Math.PI*2,u=10+n()*14,f=20+n()*24,d=n();e.fillStyle=d<.35?"#162d1c":d<.72?"#244528":d<.9?"#355c31":"#576b36",e.save(),e.translate(c,l),e.rotate(h),e.beginPath(),e.ellipse(0,0,u*.5,f*.5,0,0,Math.PI*2),e.fill(),e.restore()}const i=new Kt(t);return i.colorSpace=Ft,i}function Wg(){const s=(e,n,i,r)=>{const c=document.createElement("canvas");c.width=256,c.height=512;const l=c.getContext("2d"),h=Me(e);l.fillStyle="#1b222e",l.fillRect(0,0,256,512);const u=8,f=20,d=5,g=6,x=(256-d*(u+1))/u,p=(512-g*(f+1))/f;for(let M=0;M<f;M++){l.fillStyle="#252f3f",l.fillRect(0,M*(p+g),256,g);const v=h()>.32;for(let _=0;_<u;_++){if(v&&h()>.45){const b=h()>.25;l.fillStyle=b?`rgba(255, ${204+Math.floor(h()*38)}, 142, ${.55+h()*.4})`:`rgba(186, 224, 255, ${.45+h()*.35})`}else{const b=.7+(1-M/f)*.5;l.fillStyle=`rgb(${Math.floor(n*b)}, ${Math.floor(i*b)}, ${Math.floor(r*b)})`}l.fillRect(d+_*(x+d),g+M*(p+g),x,p)}}const m=new Kt(c);return m.colorSpace=Ft,m},t=(e,n)=>{const a=document.createElement("canvas");a.width=256,a.height=512;const o=a.getContext("2d"),c=Me(e);o.fillStyle=n,o.fillRect(0,0,256,512);for(let p=0;p<4e3;p++)o.fillStyle=c()>.5?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.05)",o.fillRect(c()*256,c()*512,6,3);const l=5,h=14,u=14,f=12,d=(256-u*(l+1))/l,g=(512-f*(h+1))/h;for(let p=0;p<h;p++){p%2===0&&(o.fillStyle="rgba(205, 200, 192, 0.25)",o.fillRect(0,p*(g+f)-2,256,4));for(let m=0;m<l;m++){const M=u+m*(d+u),v=f+p*(g+f);o.fillStyle="#12151c",o.fillRect(M-2,v-2,d+4,g+4);const _=c()>.52;o.fillStyle=_?`rgba(255, ${198+Math.floor(c()*35)}, 125, ${.55+c()*.35})`:"#222b3a",o.fillRect(M,v,d,g),o.fillStyle="#8b8780",o.fillRect(M-3,v+g,d+6,3)}}o.fillStyle="#1d222c",o.fillRect(0,470,256,42);for(let p=0;p<3;p++)o.fillStyle="rgba(255, 224, 165, 0.72)",o.fillRect(14+p*82,478,64,28);const x=new Kt(a);return x.colorSpace=Ft,x};return[s(101,46,68,96),s(202,72,64,82),t(303,"#5c463c"),t(404,"#565961")]}function br(s=0){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=[{bg1:"#0e1b33",bg2:"#1f3d6e",accent:"#ffb703",l1:"PACIFIC MOTORS",l2:"TURBO GT • ZERO TO 60 IN 2.8s"},{bg1:"#2b121a",bg2:"#5c1d2e",accent:"#ff4d6d",l1:"METRO FM 98.7",l2:"LIVE TRAFFIC & PURSUIT ALERTS"},{bg1:"#102622",bg2:"#1d4d42",accent:"#52e5a8",l1:"APEX ENERGY",l2:"STAY SHARP ON THE INTERSTATE"}],i=n[s%n.length],r=e.createLinearGradient(0,0,512,256);r.addColorStop(0,i.bg1),r.addColorStop(1,i.bg2),e.fillStyle=r,e.fillRect(0,0,512,256),e.fillStyle="rgba(255,255,255,0.06)",e.beginPath(),e.moveTo(0,0),e.lineTo(260,0),e.lineTo(140,256),e.lineTo(0,256),e.closePath(),e.fill(),e.strokeStyle=i.accent,e.lineWidth=8,e.strokeRect(12,12,488,232),e.fillStyle="#ffffff",e.textAlign="center",e.textBaseline="middle",On(e,i.l1,256,102,430,"900",46),e.fillStyle=i.accent,On(e,i.l2,256,166,436,"800",24);const a=new Kt(t);return a.colorSpace=Ft,a}function Xg(){const t=Me(8381),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const r=i.getContext("2d");n.fillStyle="#244524",n.fillRect(0,0,512,512),r.fillStyle="#808080",r.fillRect(0,0,512,512);for(let o=0;o<512;o+=64)n.fillStyle=o/64%2===0?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",n.fillRect(o,0,64,512);for(let o=0;o<42e3;o++){const c=Math.floor(t()*512),l=Math.floor(t()*512),h=48+Math.floor(t()*48),u=Math.floor(h*(.52+t()*.16)),f=Math.floor(h*(.36+t()*.12));n.fillStyle=`rgb(${u}, ${h}, ${f})`,n.fillRect(c,l,2,3);const d=55+Math.floor(t()*145);r.fillStyle=`rgb(${d}, ${d}, ${d})`,r.fillRect(c,l,2,3)}const a=(o,c)=>{const l=new Kt(o);return l.wrapS=ve,l.wrapT=ve,l.repeat.set(3,3),c&&(l.colorSpace=Ft),l};return{map:a(e,!0),bumpMap:a(i,!1)}}function Yg(){const t=Me(9491),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512),n.strokeStyle="#36261a",n.lineCap="round";for(let r=0;r<14;r++){const a=r/14*Math.PI*2+(t()-.5)*.3,o=110+t()*90;n.lineWidth=5,n.beginPath(),n.moveTo(256,256),n.quadraticCurveTo(256+Math.cos(a+.2)*o*.5,256+Math.sin(a+.2)*o*.5,256+Math.cos(a)*o,256+Math.sin(a)*o),n.stroke()}for(let r=0;r<420;r++){const a=t()*Math.PI*2,o=Math.pow(t(),.62)*208,c=256+Math.cos(a)*o,l=256+Math.sin(a)*o,h=a+(t()-.5)*1.6,u=14+t()*18,f=26+t()*26,d=o/208,g=t();let x;d<.45&&g<.6?x="#112516":g<.45?x="#1d3c21":g<.8?x="#2d572a":g<.94?x="#447032":x="#6b853a",n.save(),n.translate(c,l),n.rotate(h),n.fillStyle=x,n.beginPath(),n.moveTo(0,-f*.5),n.quadraticCurveTo(u*.65,0,0,f*.5),n.quadraticCurveTo(-u*.65,0,0,-f*.5),n.closePath(),n.fill(),n.strokeStyle="rgba(255, 255, 220, 0.12)",n.lineWidth=1,n.beginPath(),n.moveTo(0,-f*.4),n.lineTo(0,f*.4),n.stroke(),n.restore()}const i=new Kt(e);return i.colorSpace=Ft,i}function qg(){const t=Me(4141),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#142d18",n.fillRect(0,0,256,256);for(let r=0;r<3200;r++){const a=t()*256,o=t()*256,c=38+Math.floor(t()*54);n.fillStyle=`rgb(${Math.floor(c*.45)}, ${c}, ${Math.floor(c*.38)})`,n.beginPath(),n.ellipse(a,o,4+t()*3,2.5+t()*2,t()*Math.PI,0,Math.PI*2),n.fill()}const i=new Kt(e);return i.wrapS=ve,i.wrapT=ve,i.repeat.set(6,1),i.colorSpace=Ft,i}function Zg(){const t=Me(7878),e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n.clearRect(0,0,128,128);const i=n.createRadialGradient(64,64,4,64,64,58);i.addColorStop(0,"rgba(235, 252, 255, 0.92)"),i.addColorStop(.35,"rgba(170, 238, 255, 0.52)"),i.addColorStop(.7,"rgba(110, 215, 250, 0.16)"),i.addColorStop(1,"rgba(80, 195, 240, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128);for(let a=0;a<24;a++){const o=t()*Math.PI*2,c=t()*44;n.fillStyle=`rgba(255, 255, 255, ${.35+t()*.5})`,n.beginPath(),n.arc(64+Math.cos(o)*c,64+Math.sin(o)*c,1.4+t()*1.8,0,Math.PI*2),n.fill()}const r=new Kt(e);return r.colorSpace=Ft,r}function $g(){const e=Me(5151),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#dde3ec",i.fillRect(0,0,256,256),i.strokeStyle="rgba(120, 132, 148, 0.35)",i.lineWidth=2;for(let a=0;a<256;a+=32)i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();for(let a=0;a<7;a++){const o=18+a*34;i.fillStyle="#1e3044",i.fillRect(10,o,236,17);for(let c=0;c<8;c++){const l=14+c*29,h=e()>.34;i.fillStyle=h?e()>.35?"rgba(230, 246, 255, 0.85)":"rgba(255, 234, 192, 0.78)":"rgba(42, 74, 108, 0.85)",i.fillRect(l,o+2,23,13)}}const r=new Kt(n);return r.colorSpace=Ft,r}function Kg(){const e=Me(6262),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#d6cfc2",i.fillRect(0,0,256,256),i.strokeStyle="rgba(84, 76, 66, 0.25)",i.lineWidth=1.5;for(let a=0;a<256;a+=20){i.beginPath(),i.moveTo(0,a),i.lineTo(256,a),i.stroke();const o=a/20%2===0?0:20;for(let c=o;c<256;c+=40)i.beginPath(),i.moveTo(c,a),i.lineTo(c,a+20),i.stroke()}for(let a=0;a<3;a++){const o=24+a*78;for(let c=0;c<4;c++){const l=20+c*58;i.fillStyle="#5c554c",i.fillRect(l-3,o+12,34,46),i.beginPath(),i.arc(l+14,o+14,17,Math.PI,0),i.fill();const h=e()>.22;i.fillStyle=h?"#ffd98c":"#2a3648",i.fillRect(l,o+14,28,42),i.beginPath(),i.arc(l+14,o+14,14,Math.PI,0),i.fill(),i.strokeStyle="#3b352e",i.lineWidth=2,i.beginPath(),i.moveTo(l+14,o),i.lineTo(l+14,o+56),i.moveTo(l,o+34),i.lineTo(l+28,o+34),i.stroke()}}const r=new Kt(n);return r.colorSpace=Ft,r}function Jg(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");for(let n=0;n<256;n+=32)t.fillStyle=n/32%2===0?"#a81c2e":"#f2ece1",t.fillRect(n,0,32,128);const e=new Kt(s);return e.colorSpace=Ft,e}function Ms(s="#ffffff",t="rgba(255,255,255,0)"){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d"),r=i.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);r.addColorStop(0,s),r.addColorStop(.32,s),r.addColorStop(1,t),i.fillStyle=r,i.fillRect(0,0,128,128);const a=new Kt(n);return a.colorSpace=Ft,a}function gh(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);return n.addColorStop(0,"rgba(0, 0, 0, 0.82)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.52)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Kt(t)}function jg(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");t.fillStyle="#f5b82e",t.fillRect(0,0,256,128),t.strokeStyle="#111318",t.lineWidth=10,t.strokeRect(8,8,240,112),t.fillStyle="#111318",t.textAlign="center",t.textBaseline="middle",On(t,"LOW SIGNAL",128,46,208,"900",30,"Arial, sans-serif"),On(t,`5' 2"`,128,92,208,"900",36,"Arial, sans-serif");const e=new Kt(s);return e.colorSpace=Ft,e}function Qg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=Me(5051);e.clearRect(0,0,256,256);for(let r=0;r<26;r++){const a=n()*Math.PI*2,o=Math.sqrt(n())*56,c=256*.5+Math.cos(a)*o,l=256*.5+Math.sin(a)*o,h=34+n()*44,u=e.createRadialGradient(c,l,4,c,l,h),f=195+Math.floor(n()*60);u.addColorStop(0,`rgba(${f}, ${f}, ${f}, 0.24)`),u.addColorStop(.55,`rgba(${f-25}, ${f-25}, ${f-20}, 0.12)`),u.addColorStop(1,"rgba(120, 120, 120, 0)"),e.fillStyle=u,e.beginPath(),e.arc(c,l,h,0,Math.PI*2),e.fill()}const i=new Kt(t);return i.colorSpace=Ft,i}function tx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=Me(9909);e.clearRect(0,0,256,256);const i=e.createRadialGradient(128,128,6,128,128,118);i.addColorStop(0,"rgba(255, 255, 240, 1)"),i.addColorStop(.22,"rgba(255, 224, 120, 0.96)"),i.addColorStop(.48,"rgba(255, 118, 22, 0.78)"),i.addColorStop(.75,"rgba(198, 32, 8, 0.32)"),i.addColorStop(1,"rgba(80, 10, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let a=0;a<18;a++){const o=n()*Math.PI*2,c=16+n()*48,l=128+Math.cos(o)*c,h=128+Math.sin(o)*c,u=24+n()*34,f=e.createRadialGradient(l,h,2,l,h,u);f.addColorStop(0,"rgba(255, 240, 175, 0.52)"),f.addColorStop(.5,"rgba(255, 110, 16, 0.30)"),f.addColorStop(1,"rgba(180, 20, 0, 0)"),e.fillStyle=f,e.beginPath(),e.arc(l,h,u,0,Math.PI*2),e.fill()}const r=new Kt(t);return r.colorSpace=Ft,r}function ex(){const e=document.createElement("canvas");e.width=128,e.height=32;const n=e.getContext("2d");n.clearRect(0,0,128,32);const i=n.createLinearGradient(0,16,128,16);i.addColorStop(0,"rgba(255, 70, 0, 0)"),i.addColorStop(.35,"rgba(255, 145, 20, 0.7)"),i.addColorStop(.78,"rgba(255, 238, 170, 1)"),i.addColorStop(.92,"rgba(255, 255, 255, 1)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=i,n.beginPath(),n.ellipse(128*.56,32*.5,128*.44,32*.24,0,0,Math.PI*2),n.fill();const r=n.createRadialGradient(128*.84,32*.5,1,128*.84,32*.5,12);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,210,100,0)"),n.fillStyle=r,n.fillRect(0,0,128,32);const a=new Kt(e);return a.colorSpace=Ft,a}function nx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256);const n=e.createRadialGradient(128,128,72,128,128,124);n.addColorStop(0,"rgba(255, 180, 90, 0)"),n.addColorStop(.45,"rgba(255, 145, 50, 0.15)"),n.addColorStop(.74,"rgba(255, 224, 150, 0.85)"),n.addColorStop(.86,"rgba(255, 120, 30, 0.45)"),n.addColorStop(1,"rgba(255, 60, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,256,256);const i=new Kt(t);return i.colorSpace=Ft,i}function ix(){const s=document.createElement("canvas");s.width=512,s.height=192;const t=s.getContext("2d");t.fillStyle="#090c14",t.fillRect(0,0,512,192);for(const[n,i]of[[130,"RPM x1000"],[382,"MPH"]]){t.strokeStyle="#3c4d6e",t.lineWidth=6,t.beginPath(),t.arc(n,102,70,Math.PI*.78,Math.PI*2.22),t.stroke(),t.strokeStyle="#ff2a4b",t.lineWidth=7,t.beginPath(),t.arc(n,102,70,Math.PI*1.9,Math.PI*2.22),t.stroke();for(let r=0;r<=10;r++){const a=Math.PI*.78+r/10*Math.PI*1.44;t.strokeStyle=r>=8?"#ff4455":"#dce8ff",t.lineWidth=3,t.beginPath(),t.moveTo(n+Math.cos(a)*56,102+Math.sin(a)*56),t.lineTo(n+Math.cos(a)*68,102+Math.sin(a)*68),t.stroke()}t.fillStyle="#8fa6cc",t.font="bold 16px sans-serif",t.textAlign="center",t.fillText(i,n,152)}t.fillStyle="#111b2e",t.fillRect(216,48,80,96),t.strokeStyle="#00d2ff",t.lineWidth=2,t.strokeRect(216,48,80,96),t.fillStyle="#00e5ff",t.font="900 22px monospace",t.textAlign="center",t.fillText("SPORT",256,86),t.fillStyle="#ff3850",t.font="900 18px monospace",t.fillText("CHASE",256,122);const e=new Kt(s);return e.colorSpace=Ft,e}function sx(s,t="",e="#101828",n="#ffcf48",i="#ffffff"){const r=document.createElement("canvas");r.width=512,r.height=160;const a=r.getContext("2d");a.fillStyle=e,a.fillRect(0,0,512,160),a.strokeStyle=n,a.lineWidth=8,a.strokeRect(10,10,492,140),a.textAlign="center",a.textBaseline="middle",a.fillStyle=i,t?(On(a,s,256,62,444,"900",50),a.fillStyle=n,On(a,t,256,118,444,"800",28)):On(a,s,256,82,444,"900",58);const o=new Kt(r);return o.colorSpace=Ft,o}function rx(){const s=document.createElement("canvas");s.width=1024,s.height=96;const t=s.getContext("2d");t.fillStyle="#080e1a",t.fillRect(0,0,1024,96),t.fillStyle="#142642",t.fillRect(0,0,1024,6),t.fillRect(0,90,1024,6),t.font="900 36px monospace",t.textBaseline="middle";const e=[["METRO +4.8%","#24ff88"],["GOLD $2,840","#ffd24d"],["APEX +9.2%","#24ff88"],["BANK +3.1%","#44ccff"],["DOW +214","#24ff88"]];let n=22;for(const[r,a]of e)t.fillStyle=a,t.fillText(r,n,48),n+=t.measureText(r).width+36;const i=new Kt(s);return i.wrapS=ve,i.colorSpace=Ft,i}function ax(s="#d8d2c6"){const e=Me(6041),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256);for(let a=0;a<6e3;a++)i.fillStyle=e()>.5?"rgba(255,255,255,0.08)":"rgba(60,55,48,0.08)",i.fillRect(e()*256,e()*256,2,2);i.strokeStyle="rgba(72, 66, 58, 0.24)",i.lineWidth=2;for(let a=0;a<256;a+=64)i.beginPath(),i.moveTo(0,a),i.lineTo(256,a),i.stroke();for(let a=0;a<6;a++){i.strokeStyle="rgba(120, 112, 102, 0.16)",i.lineWidth=1.5,i.beginPath();let o=e()*256,c=0;i.moveTo(o,c);for(let l=0;l<8;l++)o+=(e()-.5)*34,c+=32,i.lineTo(o,c);i.stroke()}const r=new Kt(n);return r.wrapS=ve,r.wrapT=ve,r.colorSpace=Ft,r}function ox(){const t=Me(2277),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7c7872",n.fillRect(0,0,256,256);const i=32;for(let a=0;a<256;a+=i)for(let o=0;o<256;o+=i){const c=112+Math.floor(t()*26);n.fillStyle=`rgb(${c+6}, ${c+2}, ${c-4})`,n.fillRect(o+2,a+2,i-4,i-4)}const r=new Kt(e);return r.wrapS=ve,r.wrapT=ve,r.repeat.set(10,10),r.colorSpace=Ft,r}function cx(){const t=Me(9182),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createRadialGradient(128,128,12,128,128,128);i.addColorStop(0,"#3be8ff"),i.addColorStop(.55,"#1396c4"),i.addColorStop(1,"#094f75"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle="rgba(205, 252, 255, 0.28)",n.lineWidth=2;for(let a=18;a<120;a+=16)n.beginPath(),n.arc(128,128,a,0,Math.PI*2),n.stroke();for(let a=0;a<220;a++)n.fillStyle=`rgba(220, 255, 255, ${.15+t()*.35})`,n.fillRect(t()*256,t()*256,3+t()*5,2);const r=new Kt(e);return r.wrapS=ve,r.wrapT=ve,r.colorSpace=Ft,r}function lx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#323842",e.fillRect(0,0,256,256),e.strokeStyle="#ffcb38",e.lineWidth=14,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font="900 132px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("H",128,134);const n=new Kt(t);return n.colorSpace=Ft,n}function Pa(s,t="",e="#0c1018",n="#ffd24d",i="#ffd24d"){const o=document.createElement("canvas");o.width=512,o.height=192;const c=o.getContext("2d");c.fillStyle=e,c.fillRect(0,0,512,192),c.fillStyle=i,c.fillRect(0,0,512,10),c.fillRect(0,182,512,10),c.fillStyle=n,c.textAlign="center",c.textBaseline="middle",c.font='900 96px "Arial Black", "Segoe UI", sans-serif',c.fillText(s,512*.5,t?192*.44:192*.52),t&&(c.fillStyle="#dbe7ff",c.font='800 24px "Segoe UI", sans-serif',c.fillText(t,512*.5,192*.8));const l=new Kt(o);return l.colorSpace=Ft,l.anisotropy=4,l}const Ur=108,xr=14.8,hx=8.4,ys=0,ws=3,qe=[-162,-54,54,162];function oi(s){return(s-1.5)*Ur}function fx(s){return he.clamp(Math.round(s/Ur+1.5),ys,ws)}const ux=[{bx:0,bz:0,label:"FOUNTAIN",color:"#2de2ff",isFountain:!0},{bx:-108,bz:-108,label:"NAT BANK",color:"#ffd24d"},{bx:0,bz:-108,label:"OFFICES",color:"#78b8ff"},{bx:108,bz:-108,label:"POLICE HQ",color:"#ff4d6d"},{bx:-108,bz:0,label:"METRO BANK",color:"#ffd24d"},{bx:108,bz:0,label:"TECH HUB",color:"#44ffd2"},{bx:-108,bz:108,label:"HOTEL",color:"#ff8fab"},{bx:0,bz:108,label:"HOSPITAL",color:"#ff595e"},{bx:108,bz:108,label:"WORK LOFTS",color:"#c4b5fd"}];class dx{constructor(t){this.scene=t,this._dummy=new Pe,this.stockTickerTex=null,this.fountainWaterTex=null,this.fountainClock=0,this._initMaterials(),this._buildRoadNetwork(),this._buildCentralFountainPlaza(),this._buildLandmarkDistricts(),this._buildOuterSkylineBackdrop()}_initMaterials(){this.roadMaps=Ng();for(const n of[this.roadMaps.map,this.roadMaps.bumpMap,this.roadMaps.roughnessMap])n.repeat.set(1,6.2);this.roadMat=new lt({map:this.roadMaps.map,bumpMap:this.roadMaps.bumpMap,bumpScale:.08,roughnessMap:this.roadMaps.roughnessMap,roughness:.92,metalness:.14}),this.interMat=new lt({map:this._createIntersectionTexture(),roughness:.68,metalness:.12}),this.sidewalkTex=Hg(),this.sidewalkTex.repeat.set(6,6),this.sidewalkMat=new lt({map:this.sidewalkTex,roughness:.86,metalness:.05}),this.concreteTex=kg(),this.concreteTex.repeat.set(8,1),this.concreteMat=new lt({map:this.concreteTex,roughness:.88,metalness:.05}),this.marbleTex=ax("#ded8cc"),this.marbleMat=new lt({map:this.marbleTex,bumpMap:this.marbleTex,bumpScale:.06,roughness:.38,metalness:.08}),this.darkMarbleMat=new lt({color:3422016,roughness:.3,metalness:.25}),this.civicStoneTex=Kg(),this.civicStoneMat=new lt({map:this.civicStoneTex,bumpMap:this.marbleTex,bumpScale:.05,roughness:.52,metalness:.06}),this.hospitalTex=$g(),this.hospitalMat=new lt({map:this.hospitalTex,roughness:.32,metalness:.22}),this.cafeAwningMat=new lt({map:Jg(),roughness:.72}),this.plazaStoneTex=ox(),this.plazaStoneMat=new lt({map:this.plazaStoneTex,bumpMap:this.plazaStoneTex,bumpScale:.06,roughness:.76,metalness:.06});const t=Xg();this.grassMat=new lt({map:t.map,bumpMap:t.bumpMap,bumpScale:.14,roughness:.94}),this.hedgeMat=new lt({map:qg(),roughness:.9}),this.oakBarkMat=new lt({map:Dr(!1),roughness:.95,metalness:.02}),this.palmBarkMat=new lt({map:Dr(!0),roughness:.92,metalness:.02}),this.leafCanopyMat=new lt({map:Yg(),alphaTest:.36,roughness:.82,side:Ge}),this.palmFrondMat=new lt({map:zg(),alphaTest:.34,roughness:.72,side:Ge}),this.woodMat=new lt({map:Bg(),roughness:.78}),this.bronzeMat=new He({color:10385980,roughness:.26,metalness:.88,clearcoat:.6}),this.shadowPlaneMat=new _e({map:gh(),transparent:!0,opacity:.55,depthWrite:!1}),this.waterMistTex=Zg(),this.goldMat=new He({color:15120446,roughness:.18,metalness:.92,clearcoat:.8}),this.steelMat=new lt({color:5660786,roughness:.36,metalness:.8}),this.darkMat=new lt({color:1448482,roughness:.45,metalness:.5}),this.whiteMat=new lt({color:15397112,roughness:.45,metalness:.12}),this.glassMat=new He({color:1717588,roughness:.06,metalness:.68,clearcoat:1,reflectivity:1}),this.warmWindowMat=new lt({color:16770216,emissive:16758868,emissiveIntensity:.9,roughness:.2}),this.bulbMat=new _e({color:16770224}),this.greenLampMat=new _e({color:2293640}),this.redLampMat=new _e({color:16720435}),this.cyanAccentMat=new _e({color:58879}),this.palmFrondGeo=new ee(2.15,4.3,3,6),this.palmFrondGeo.translate(0,2.15,0);const e=this.palmFrondGeo.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),a=e.getY(n)/4.3;e.setZ(n,Math.sin(a*Math.PI*.85)*.96-a*a*1.48-Math.abs(i)*.14)}this.palmFrondGeo.computeVertexNormals(),this.leafCardGeo=new ee(1,1),this.amberGlowTex=Ms("rgba(255,186,62,1)","rgba(255,186,62,0)"),this.poolMat=new _e({map:this.amberGlowTex,transparent:!0,opacity:.14,blending:pe,depthWrite:!1}),this.facadeTexs=Wg(),this.facadeMats=this.facadeTexs.map((n,i)=>new lt({map:n,roughness:i<2?.18:.72,metalness:i<2?.74:.1}))}_createIntersectionTexture(){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.fillStyle="#22262e",n.fillRect(0,0,512,512);let i=1337;const r=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let o=0;o<12e3;o++){const c=26+Math.floor(r()*32);n.fillStyle=`rgb(${c}, ${c+2}, ${c+5})`,n.fillRect(Math.floor(r()*512),Math.floor(r()*512),2,2)}n.fillStyle="rgba(232, 237, 245, 0.88)";for(let o=68;o<444;o+=40)n.fillRect(o,14,20,42),n.fillRect(o,456,20,42),n.fillRect(14,o,42,20),n.fillRect(456,o,42,20);n.fillStyle="rgba(240, 244, 250, 0.72)",n.fillRect(62,62,388,5),n.fillRect(62,445,388,5),n.fillRect(62,62,5,388),n.fillRect(445,62,5,388);const a=new Kt(e);return a.colorSpace=Ft,a.anisotropy=4,a}_addSign(t,e,n,i,r,a,o,c,l=0,h="#101828",u="#ffcf48",f="#ffffff"){const d=sx(e,n,h,u,f),g=new lt({map:d,emissiveMap:d,emissive:16777215,emissiveIntensity:.42,roughness:.3}),x=new D(new ot(i+.35,r+.35,.25),this.darkMat);x.position.set(a,o,c),x.rotation.y=l,t.add(x);const p=new D(new ee(i,r),g);return p.position.set(0,0,.14),x.add(p),x}_buildRoadNetwork(){const t=new D(new ee(900,900),new lt({color:1909033,roughness:.94}));t.rotation.x=-Math.PI/2,t.position.y=-.05,t.receiveShadow=!0,this.scene.add(t);const e=Ur-xr,n=new ee(xr,e);n.rotateX(-Math.PI/2);const i=new ee(xr+.4,xr+.4);i.rotateX(-Math.PI/2);const r=Ur-hx*2-2,a=new As;a.moveTo(-.34,0),a.lineTo(.34,0),a.lineTo(.24,.34),a.lineTo(.14,.94),a.lineTo(-.14,.94),a.lineTo(-.24,.34),a.closePath();const o=new Lr(a,{depth:r,bevelEnabled:!1});o.translate(0,0,-r*.5);const c=new Dt(.1,.15,8,6),l=new ot(2.6,.12,.14),h=new ot(.54,.08,.24),u=new ee(8.2,10.5);u.rotateX(-Math.PI/2);const f=new ot(.42,1,.36),d=new ot(.2,.2,.4),g=(y,P,N,U=!1)=>{const F=new Oc(y,P,N);return F.count=0,F.frustumCulled=!1,F.receiveShadow=U,this.scene.add(F),F},x=g(n,this.roadMat,24,!0),p=g(i,this.interMat,16,!0),m=g(o,this.concreteMat,64,!1),M=g(c,this.steelMat,140,!1),v=g(l,this.steelMat,140,!1),_=g(h,this.bulbMat,120,!1),C=g(u,this.poolMat,120,!1),b=g(f,this.darkMat,32,!1),E=g(d,this.greenLampMat,32,!1),A=(y,P,N,U,F=0,V=0,B=0,q=1,H=1,st=1)=>{y.count>=y.instanceMatrix.count||(this._dummy.position.set(P,N,U),this._dummy.rotation.set(F,V,B),this._dummy.scale.set(q,H,st),this._dummy.updateMatrix(),y.setMatrixAt(y.count++,this._dummy.matrix))};for(let y=0;y<=3;y++)for(let P=0;P<=3;P++){const N=qe[y],U=qe[P];A(p,N,.01,U);for(const[F,V]of[[-8.3,-8.3],[8.3,8.3]])A(M,N+F,3.1,U+V,0,0,0,1,.78,1),A(v,N+F-Math.sign(F)*1.4,5.9,U+V),A(b,N+F-Math.sign(F)*2.5,5.5,U+V),A(E,N+F-Math.sign(F)*2.5,5.25,U+V)}for(let y=0;y<=3;y++){const P=qe[y];for(let N=0;N<3;N++){const U=(qe[N]+qe[N+1])*.5;A(x,P,0,U);for(const F of[-1,1]){A(m,P+F*7.72,0,U);for(const V of[-26,26])A(M,P+F*8.45,4,U+V),A(v,P+F*7.15,7.95,U+V),A(_,P+F*5.95,7.86,U+V),A(C,P+F*5.6,.025,U+V)}}}for(let y=0;y<=3;y++){const P=qe[y];for(let N=0;N<3;N++){const U=(qe[N]+qe[N+1])*.5;A(x,U,0,P,0,Math.PI*.5,0);for(const F of[-1,1]){A(m,U,0,P+F*7.72,0,Math.PI*.5,0);for(const V of[-26,26])A(M,U+V,4,P+F*8.45),A(v,U+V,7.95,P+F*7.15,0,Math.PI*.5,0),A(_,U+V,7.86,P+F*5.95,0,Math.PI*.5,0),A(C,U+V,.025,P+F*5.6)}}}const w=new ot(15.6,1,.8);for(let y=0;y<=3;y++){const P=qe[y];for(const N of[-170.5,170.5]){const U=new D(w,this.concreteMat);U.position.set(P,.5,N),this.scene.add(U)}for(const N of[-170.5,170.5]){const U=new D(w,this.concreteMat);U.rotation.y=Math.PI*.5,U.position.set(N,.5,P),this.scene.add(U)}}for(const y of[x,p,m,M,v,_,C,b,E])y.instanceMatrix.needsUpdate=!0}_createHyperOakTree(t=1){const e=new ce,n=new D(new ee(5.6,5.6),this.shadowPlaneMat);n.rotation.x=-Math.PI/2,n.position.y=.03,e.add(n);const i=new D(new Dt(.18,.38,4.4,9),this.oakBarkMat);i.position.y=2.2,e.add(i);const r=[[-.85,4.1,.35,.52,.32],[.88,4.2,-.35,-.5,-.34],[.15,4.5,.82,.14,-.52],[-.25,4.4,-.8,-.18,.48]];for(const[o,c,l,h,u]of r){const f=new D(new Dt(.07,.14,2.3,6),this.oakBarkMat);f.position.set(o*.55,c-.55,l*.55),f.rotation.set(u,0,h),e.add(f)}const a=[[0,5.7,0,4.8],[-1.6,4.9,.65,3.6],[1.6,5,-.55,3.7],[.3,5.1,1.5,3.4],[-.35,5.15,-1.45,3.4],[.1,6.9,.1,3.3]];for(const[o,c,l,h]of a)for(let u=0;u<3;u++){const f=new D(this.leafCardGeo,this.leafCanopyMat);f.scale.set(h,h,1),f.position.set(o,c,l),f.rotation.set((u-1)*.32,u/3*Math.PI+o*.4,(u-1)*.2),e.add(f)}return e.scale.setScalar(t),e}_createHyperPalmTree(t=10.5){const e=new ce,n=.75,i=new Re([new I(0,0,0),new I(n*.35,t*.42,.2),new I(n,t,.35)]),r=new D(new be(i,10,.22,7,!1),this.palmBarkMat);e.add(r);const a=new ce;a.position.set(n,t,.35);for(let o=0;o<10;o++){const c=new D(this.palmFrondGeo,this.palmFrondMat);c.rotation.y=o/10*Math.PI*2,c.rotation.x=.56+o%3*.22,a.add(c)}return e.add(a),e}_createParkBench(){const t=new ce,e=new D(new ot(2.2,.08,.56),this.woodMat);e.position.set(0,.52,0),t.add(e);const n=new D(new ot(2.2,.42,.07),this.woodMat);n.position.set(0,.8,-.26),n.rotation.x=-.18,t.add(n);for(const i of[-.95,.95]){const r=new D(new ot(.1,.52,.58),this.darkMat);r.position.set(i,.26,0),t.add(r)}return t}_buildCentralFountainPlaza(){const t=new ce;t.position.set(0,.04,0);const e=new D(new ee(93.2,93.2),this.plazaStoneMat);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,t.add(e);const n=new lt({color:3883084,bumpMap:this.plazaStoneTex,bumpScale:.05,roughness:.72,metalness:.08}),i=new D(new qi(22,29.6,56),n);i.rotation.x=-Math.PI/2,i.position.y=.025,i.receiveShadow=!0,t.add(i);const r=new D(new qi(21.6,22.05,56),this.marbleMat);r.rotation.x=-Math.PI/2,r.position.y=.032,t.add(r);const a=new D(new qi(29.55,30.05,56),this.marbleMat);a.rotation.x=-Math.PI/2,a.position.y=.032,t.add(a);for(const[N,U]of[[-34.2,-34.2],[34.2,-34.2],[-34.2,34.2],[34.2,34.2]]){const F=new D(new ot(21.2,.34,21.2),this.marbleMat);F.position.set(N,.14,U),t.add(F);const V=new D(new ot(19.8,.36,19.8),this.grassMat);V.position.set(N,.18,U),V.receiveShadow=!0,t.add(V);const B=N>0?-9.6:9.6,q=U>0?-9.6:9.6,H=new D(new ot(.92,.82,16),this.hedgeMat);H.position.set(N+B,.72,U),t.add(H);const st=new D(new ot(16,.82,.92),this.hedgeMat);st.position.set(N,.72,U+q),t.add(st);for(const[ht,It,zt]of[[-4.8,-4.6,1.12],[4.8,4.6,1.02],[-4.6,4.8,.94]]){const $=this._createHyperOakTree(zt);$.position.set(N+ht,.36,U+It),t.add($)}const K=this._createHyperPalmTree(11);K.position.set(N+(N>0?7.2:-7.2),.36,U+(U>0?7.2:-7.2)),K.rotation.y=Math.atan2(N,U),t.add(K)}const o=new D(new Dt(18.8,19.6,.46,32),this.marbleMat);o.position.y=.23,t.add(o);const c=new D(new Bn(17.6,.98,12,32),this.marbleMat);c.rotation.x=Math.PI/2,c.position.y=1.08,t.add(c);const l=new D(new Dt(18,18.5,1.04,32),this.marbleMat);l.position.y=.56,t.add(l),this.fountainWaterTex=cx();const h=new He({map:this.fountainWaterTex,color:3925247,emissive:743544,emissiveIntensity:.65,roughness:.06,metalness:.16,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.92}),u=new D(new Dt(17.2,17.2,.2,32),h);u.position.y=1.16,t.add(u);const f=new _e({color:13629695,transparent:!0,opacity:.36,side:Ge,blending:pe,depthWrite:!1}),d=new D(new Dt(2.6,3.6,3.2,16),this.marbleMat);d.position.y=2.6,t.add(d);const g=new D(new Dt(8.2,3.2,1.2,24),this.marbleMat);g.position.y=4.4,t.add(g);const x=new D(new Dt(7.7,7.7,.15,24),h);x.position.y=4.98,t.add(x);const p=new D(new Dt(8.15,8.65,3.8,24,1,!0),f);p.position.y=3.05,t.add(p);const m=new D(new Dt(1.5,2.1,3,14),this.marbleMat);m.position.y=6.2,t.add(m);const M=new D(new Dt(4.4,1.8,.95,20),this.marbleMat);M.position.y=7.9,t.add(M);const v=new D(new Dt(4,4,.15,20),h);v.position.y=8.36,t.add(v);const _=new D(new Dt(4.35,4.75,3.3,20,1,!0),f);_.position.y=6.65,t.add(_);const C=new D(new Dt(.65,1.15,2.5,14),this.marbleMat);C.position.y=9.45,t.add(C);const b=[new Q(0,0),new Q(.85,.12),new Q(.55,.42),new Q(1.05,1.05),new Q(.92,1.62),new Q(.38,2.05),new Q(.52,2.38),new Q(.14,2.85),new Q(0,3.15)],E=new D(new zs(b,18),this.bronzeMat);E.position.y=10.6,t.add(E);const A=new _e({color:14220031,transparent:!0,opacity:.56,blending:pe,depthWrite:!1}),w=new _e({map:this.waterMistTex,transparent:!0,opacity:.52,blending:pe,depthWrite:!1});for(let N=0;N<16;N++){const U=N/16*Math.PI*2,F=Math.cos(U),V=Math.sin(U),B=new Re([new I(F*14.5,1.25,V*14.5),new I(F*10.2,6.5,V*10.2),new I(F*5.8,4.9,V*5.8)]);t.add(new D(new be(B,14,.13,6,!1),A));const q=new D(new ee(2.6,2.6),w);q.rotation.x=-Math.PI/2,q.position.set(F*14.5,1.28,V*14.5),t.add(q)}const y=new Ds(3728639,44,52,1.4);y.position.set(0,6.8,0),t.add(y),this.fountainMistSprites=[];const P=44;for(let N=0;N<P;N++){const U=N<18,F=new Ue({map:this.waterMistTex,transparent:!0,opacity:.65,blending:pe,depthWrite:!1}),V=new Oe(F);t.add(V),this.fountainMistSprites.push({sprite:V,isCenter:U,angle:N/(U?18:26)*Math.PI*2+Math.random()*.4,phase:Math.random(),speed:U?.58+Math.random()*.32:.44+Math.random()*.28})}for(let N=0;N<8;N++){const U=N/8*Math.PI*2+Math.PI/8,F=Math.cos(U)*21,V=Math.sin(U)*21,B=new D(new Dt(.1,.16,4.6,8),this.darkMat);B.position.set(F,2.3,V),t.add(B);const q=new D(new en(.36,8,8),this.bulbMat);q.position.set(F,4.75,V),t.add(q);const H=new Oe(new Ue({map:this.amberGlowTex,transparent:!0,opacity:.65,blending:pe,depthWrite:!1}));H.scale.set(2.8,2.8,1),H.position.set(F,4.75,V),t.add(H);const st=U+Math.PI/8,K=this._createParkBench();K.position.set(Math.cos(st)*20.6,0,Math.sin(st)*20.6),K.rotation.y=Math.atan2(-Math.cos(st),-Math.sin(st)),t.add(K)}this.scene.add(t)}_buildLandmarkDistricts(){const t=(n,i)=>{const r=new ce;r.position.set(n,.04,i);const a=new D(new ee(93.2,93.2),this.sidewalkMat);return a.rotation.x=-Math.PI/2,a.receiveShadow=!0,r.add(a),this.scene.add(r),r},e=(n,i,r,a,o,c,l=0,h=!0)=>{const u=l<2,f=Math.min(4.2,o*.2),d=new D(new ot(a*1.04,f,c*1.04),this.darkMarbleMat);d.position.set(i,f*.5,r),n.add(d);const g=new D(new ot(a,o-f,c),this.facadeMats[l]);g.position.set(i,f+(o-f)*.5,r),n.add(g);const x=new D(new ot(a*1.05,.6,c*1.05),u?this.steelMat:this.marbleMat);x.position.set(i,o+.2,r),n.add(x);let p=o+.5;if(h&&o>24){const v=new D(new ot(a*.72,6.5,c*.72),this.facadeMats[l]);v.position.set(i,p+3.25,r),n.add(v),p+=6.5}const m=new D(new ot(a*.38,2.2,c*.38),this.darkMat);return m.position.set(i,p+1.1,r),n.add(m),p};{const n=t(-108,-108),i=new D(new ot(44,1.8,36),this.marbleMat);i.position.set(12,.9,12),n.add(i);const r=new D(new ot(36,17,26),this.civicStoneMat);r.position.set(12,10.3,8),n.add(r);const a=new D(new ot(6.2,7.2,.5),this.bronzeMat);a.position.set(12,5.4,21.1),n.add(a);const o=new D(new ee(4.8,5.8),this.warmWindowMat);o.position.set(12,5.4,21.4),n.add(o);for(let x=0;x<6;x++){const p=-3+x*6,m=new D(new Dt(.75,.88,15.5,12),this.marbleMat);m.position.set(p,9.6,26.2),n.add(m);const M=new D(new ot(2.1,.9,2.1),this.marbleMat);M.position.set(p,17.5,26.2),n.add(M)}const c=new D(new ot(38,2.4,31),this.marbleMat);c.position.set(12,19.2,13),n.add(c);const l=new As;l.moveTo(-19.4,0),l.lineTo(19.4,0),l.lineTo(0,6.4),l.closePath();const h=new Lr(l,{depth:3.8,bevelEnabled:!0,bevelThickness:.28,bevelSize:.24,bevelSegments:2}),u=new D(h,this.marbleMat);u.position.set(12,20.4,24.4),n.add(u);const f=new As;f.moveTo(-15.5,.55),f.lineTo(15.5,.55),f.lineTo(0,5.1),f.closePath();const d=new D(new Yo(f),this.darkMarbleMat);d.position.set(12,20.4,28.52),n.add(d);const g=new D(new en(8.5,18,12,0,Math.PI*2,0,Math.PI*.5),this.goldMat);g.position.set(12,20.3,8),n.add(g),this._addSign(n,"FIRST NATIONAL BANK","FEDERAL RESERVE VAULT",18,4.4,12,20,29,0,"#102418","#ffd24d"),this._addSign(n,"FIRST NATIONAL BANK","EST. 1924",16,4,31.4,16.5,12,Math.PI/2,"#102418","#ffd24d"),e(n,-24,-18,26,34,28,0),e(n,-24,20,22,20,22,2,!1);for(const[x,p]of[[36,34],[-10,36]]){const m=new D(new ot(3.4,.65,3.4),this.marbleMat);m.position.set(x,.32,p),n.add(m);const M=this._createHyperOakTree(.92);M.position.set(x,.62,p),n.add(M)}}{const n=t(0,-108),i=e(n,-20,4,26,46,28,0,!0);e(n,22,4,26,38,28,1,!0);const r=new D(new ot(20,4.2,6.5),this.glassMat);r.position.set(1,22,4),n.add(r);const a=new D(new ot(20.4,.45,7),this.cyanAccentMat);a.position.set(1,19.9,4),n.add(a);const o=new D(new ee(14,14),new lt({map:lx(),roughness:.7}));o.rotation.x=-Math.PI/2,o.position.set(-20,i+2.3,4),n.add(o),this._addSign(n,"APEX CORP","CORPORATE WORK TOWERS",18,4.6,1,26.5,8.2,0,"#0a182e","#00e5ff"),this._addSign(n,"WORLD TRADE OFFICES","EXECUTIVE CENTER",16,4,22,16,18.6,0,"#0e1726","#ffd24d"),e(n,0,-28,52,26,20,3,!1)}{const n=t(108,-108);e(n,-16,14,34,28,28,0,!0),this._addSign(n,"METRO POLICE HQ","HIGHWAY PATROL PRECINCT 01",18,4.8,-16,16.5,28.6,0,"#0c1c3b","#3b9eff"),this._addSign(n,"POLICE HQ","DISPATCH CENTER",15,4.2,-33.6,16.5,14,-Math.PI/2,"#0c1c3b","#ff3b5c");const i=new D(new Dt(.18,.85,22,6),this.steelMat);i.position.set(-16,44,14),n.add(i);const r=new D(new en(.65,8,8),this.redLampMat);r.position.set(-16,55.2,14),n.add(r),e(n,22,-16,28,34,32,3,!0),e(n,-18,-24,26,22,20,2,!1)}{const n=t(-108,0);e(n,14,-8,30,50,30,1,!0),this.stockTickerTex=rx();const i=new _e({map:this.stockTickerTex}),r=new D(new ee(31.6,3),i);r.rotation.y=Math.PI/2,r.position.set(29.8,7.2,-8),n.add(r);const a=new D(new ee(31.6,3),i);a.position.set(14,7.2,7.8),n.add(a),this._addSign(n,"METRO BANK","GLOBAL INVESTMENT TOWER",18,4.8,29.8,17,-8,Math.PI/2,"#0b101d","#ffd24d"),this._addSign(n,"STOCK EXCHANGE","WALL PLAZA",15,3.8,14,15,7.8,0,"#0b101d","#24ff88"),e(n,-22,18,28,24,28,2,!1),e(n,-22,-22,26,32,26,0,!0),e(n,18,26,24,18,22,3,!1)}{const n=t(108,0);e(n,8,-10,34,42,32,0,!0);for(const c of[12,24,36]){const l=new D(new ot(34.6,.45,32.6),this.cyanAccentMat);l.position.set(8,c,-10),n.add(l)}this._addSign(n,"TECH HUB","INNOVATION WORK CAMPUS",18,4.6,-9.4,18,-10,-Math.PI/2,"#081b26","#00e5ff");const i=new D(new ot(20,9.5,20),this.facadeMats[2]);i.position.set(-24,4.75,24),n.add(i);const r=new D(new ot(21.4,.45,3.6),this.cafeAwningMat);r.position.set(-24,4.3,34.8),r.rotation.x=.28,n.add(r);const a=new D(new ee(16,3.2),this.warmWindowMat);a.position.set(-24,2.2,34.08),n.add(a),this._addSign(n,"24H COFFEE","METRO BISTRO",12,3.2,-34.3,7.2,24,-Math.PI/2,"#2b1610","#ffcf70");const o=this._createHyperPalmTree(9.5);o.position.set(-37,0,37),n.add(o),e(n,16,26,26,28,24,1,!0),e(n,-24,-24,22,22,22,3,!1)}{const n=t(-108,108);e(n,14,-14,30,44,28,2,!0);const i=new D(new ot(16,1.4,6),new lt({color:9048100,roughness:.35}));i.position.set(14,5.2,-30.5),n.add(i),this._addSign(n,"GRAND HOTEL","★★★★★ LUXURY SUITES",16,4.4,14,14,-28.6,Math.PI,"#380914","#ffd24d"),this._addSign(n,"GRAND HOTEL","DOWNTOWN",15,4,29.6,16,-14,Math.PI/2,"#380914","#ffd24d");const r=new D(new ot(36,13,30),this.facadeMats[3]);r.position.set(-20,6.5,16),n.add(r);const a=new D(new en(12,18,10,0,Math.PI*2,0,Math.PI*.5),this.glassMat);a.position.set(-20,13,16),n.add(a),this._addSign(n,"CITY GALLERIA","SHOPPING & DINING",16,3.8,-20,11,.5,Math.PI,"#122238","#ff8fab");for(const[o,c]of[[32,-35],[-4,-35]]){const l=this._createHyperPalmTree(10.5);l.position.set(o,0,c),n.add(l)}}{const n=t(0,108),i=new D(new ot(32,24,26),this.hospitalMat);i.position.set(20,12,8),n.add(i);const r=new D(new ot(14,.6,7),this.steelMat);r.position.set(20,4.6,-8.5),n.add(r);for(const f of[14,26]){const d=new D(new Dt(.22,.22,4.6,8),this.steelMat);d.position.set(f,2.3,-11.5),n.add(d)}const a=new D(new ot(6.5,2,.5),this.redLampMat);a.position.set(20,19,-5.2),n.add(a);const o=new D(new ot(2,6.5,.5),this.redLampMat);o.position.set(20,19,-5.2),n.add(o),this._addSign(n,"METRO HOSPITAL","24H EMERGENCY CENTER",16,4,20,11.5,-5.3,Math.PI,"#ffffff","#e61c2e","#101828");const c=new D(new ot(34,16,26),this.civicStoneMat);c.position.set(-20,8,-12),n.add(c);for(let f=0;f<4;f++){const d=new D(new Dt(.65,.78,14,10),this.marbleMat);d.position.set(-29+f*6,7,-26.2),n.add(d)}const l=new D(new en(9.5,18,12,0,Math.PI*2,0,Math.PI*.5),this.marbleMat);l.position.set(-20,16,-12),n.add(l);const h=new D(new Dt(1.6,1.8,3.2,10),this.warmWindowMat);h.position.set(-20,25.5,-12),n.add(h);const u=new D(new Dt(.15,.55,5.5,8),this.goldMat);u.position.set(-20,29.8,-12),n.add(u),this._addSign(n,"CITY HALL","CIVIC PLAZA SOUTH",16,4,-20,13.5,-26.8,Math.PI,"#182232","#ffd24d"),e(n,-18,24,26,22,20,3,!1);for(const[f,d]of[[-38,-34],[4,-34],[36,-34]]){const g=new D(new ot(3.2,.6,3.2),this.marbleMat);g.position.set(f,.3,d),n.add(g);const x=this._createHyperOakTree(.88);x.position.set(f,.58,d),n.add(x)}}{const n=t(108,108),i=34,r=28;for(let c=0;c<5;c++){const l=new D(new ot(i,.7,r),this.concreteMat);l.position.set(-16,c*3.6+.35,-14),n.add(l);const h=new D(new ot(i,1.15,.45),this.concreteMat);h.position.set(-16,c*3.6+1,-14-r*.5+.25),n.add(h);const u=new D(new ot(.45,1.15,r),this.concreteMat);if(u.position.set(-16-i*.5+.25,c*3.6+1,-14),n.add(u),c<4){const f=new D(new ot(24,.22,1.2),this.bulbMat);f.position.set(-16,c*3.6+3.2,-24),n.add(f)}}for(const c of[-32,-16,0])for(const l of[-27,-1]){const h=new D(new ot(1.1,16,1.1),this.concreteMat);h.position.set(c,8,l),n.add(h)}this._addSign(n,"P  PARKING","PUBLIC GARAGE • OPEN",15,4,-33.4,12.5,-14,-Math.PI/2,"#0c3b8a","#ffffff"),e(n,22,-10,26,30,32,2,!0),e(n,14,26,34,24,22,0,!1),e(n,-22,24,24,20,24,3,!1);const a=br(0),o=new D(new ee(14,7),new lt({map:a,emissiveMap:a,emissive:16777215,emissiveIntensity:.45}));o.position.set(22,36,-26.2),o.rotation.y=Math.PI,n.add(o)}}_buildOuterSkylineBackdrop(){const t=new ot(1,1,1),e=[];for(let i=-310;i<=310;i+=36)for(const r of[-210,-265,210,265])e.push([i,r]);for(let i=-175;i<=175;i+=36)for(const r of[-210,-265,210,265])e.push([r,i]);const n=this.facadeMats.map(i=>{const r=new Oc(t,i,e.length);return r.count=0,r.frustumCulled=!1,this.scene.add(r),r});e.forEach(([i,r],a)=>{const o=a%n.length,c=22+a*37%12,l=22+a*53%12,h=26+a*71%44;this._dummy.position.set(i,h*.5,r),this._dummy.rotation.set(0,0,0),this._dummy.scale.set(c,h,l),this._dummy.updateMatrix(),n[o].setMatrixAt(n[o].count++,this._dummy.matrix)});for(const i of n)i.instanceMatrix.needsUpdate=!0}update(t){if(this.fountainClock+=t,this.fountainWaterTex&&(this.fountainWaterTex.rotation=this.fountainClock*.18,this.fountainWaterTex.center.set(.5,.5)),this.stockTickerTex&&(this.stockTickerTex.offset.x+=t*.16),this.fountainMistSprites)for(let e=0;e<this.fountainMistSprites.length;e++){const n=this.fountainMistSprites[e];n.phase=(n.phase+t*n.speed)%1;const i=n.phase,r=Math.cos(n.angle),a=Math.sin(n.angle);if(n.isCenter){const o=.25+i*3.6,c=11.4+Math.sin(i*Math.PI)*7.6-i*3.2;n.sprite.position.set(r*o,c,a*o);const l=1.4+Math.sin(i*Math.PI)*2.4;n.sprite.scale.set(l,l,1),n.sprite.material.opacity=Math.sin(i*Math.PI)*.68}else{const o=he.lerp(14.5,5.6,i),c=1.35+Math.sin(i*Math.PI)*6+i*3.5;n.sprite.position.set(r*o,c,a*o);const l=1.1+Math.sin(i*Math.PI)*1.9;n.sprite.scale.set(l,l,1),n.sprite.material.opacity=Math.sin(i*Math.PI)*.58}}}}class px{constructor(){this.ctx=null,this.enabled=!0,this.running=!1,this.masterGain=null,this.engineOsc1=null,this.engineOsc2=null,this.engineGain=null,this.sirenOsc=null,this.sirenGain=null,this.sirenPhase=0,this.screechGain=null,this.nitroGain=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.42:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=55,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=110,this.engineOsc1.connect(e),this.engineOsc2.connect(e),e.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc1.start(),this.engineOsc2.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=680;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1050,n.Q.value=2.2,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(n),n.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start();const i=this.ctx.sampleRate*2,r=this.ctx.createBuffer(1,i,this.ctx.sampleRate),a=r.getChannelData(0);for(let u=0;u<i;u++)a[u]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=r,o.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=1850,c.Q.value=8,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,o.connect(c),c.connect(this.screechGain),this.screechGain.connect(this.masterGain),o.start();const l=this.ctx.createBufferSource();l.buffer=r,l.loop=!0;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=460,h.Q.value=1.4,this.nitroGain=this.ctx.createGain(),this.nitroGain.gain.value=0,l.connect(h),h.connect(this.nitroGain),this.nitroGain.connect(this.masterGain),l.start()}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.42:0,this.ctx.currentTime,.05)}update(t,{active:e,speedRatio:n,copCloseness:i,steerIntensity:r,nitroActive:a,busted:o}){if(!this.ctx||!this.enabled)return;const c=this.ctx.currentTime;if(!e&&!o){this.engineGain.gain.setTargetAtTime(0,c,.1),this.sirenGain.gain.setTargetAtTime(0,c,.1),this.screechGain.gain.setTargetAtTime(0,c,.08),this.nitroGain.gain.setTargetAtTime(0,c,.08);return}const l=o?38:48+n*95+(a?28:0);this.engineOsc1.frequency.setTargetAtTime(l,c,.05),this.engineOsc2.frequency.setTargetAtTime(l*1.98,c,.05),this.engineGain.gain.setTargetAtTime(o?.04:.16+n*.1,c,.08);const h=o?5.2:1.7+i*2.4;this.sirenPhase+=t*h;const f=640+(.5+.5*Math.sin(this.sirenPhase*Math.PI))*520;this.sirenOsc.frequency.setTargetAtTime(f,c,.02);const d=o?.13:.045+i*.11;this.sirenGain.gain.setTargetAtTime(d,c,.06);const g=!o&&r>.65?(r-.65)*.18:0;this.screechGain.gain.setTargetAtTime(g,c,.04),this.nitroGain.gain.setTargetAtTime(!o&&a?.22:0,c,.05)}playCoin(t=0){if(!this.ctx||!this.enabled)return;const e=this.ctx.currentTime,n=880+Math.min(t,6)*75;for(const[i,r,a,o]of[[1,0,.14,.16],[1.5,.055,.18,.14]]){const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(n*i,e+r),l.gain.setValueAtTime(.001,e+r),l.gain.linearRampToValueAtTime(o,e+r+.012),l.gain.exponentialRampToValueAtTime(.001,e+r+a),c.connect(l),l.connect(this.masterGain),c.start(e+r),c.stop(e+r+a+.02)}}playNearMiss(t=1){if(!this.ctx||!this.enabled)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine";const r=460+Math.min(t,8)*65;n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*1.65,e+.14),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.18,e+.02),i.gain.exponentialRampToValueAtTime(.001,e+.22),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+.24)}playCrashAndBusted(){if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*1.15),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let u=0;u<e;u++)i[u]=(Math.random()*2-1)*Math.exp(-u/(e*.34));const r=this.ctx.createBufferSource();r.buffer=n;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,t),a.frequency.exponentialRampToValueAtTime(110,t+.95);const o=this.ctx.createGain();o.gain.setValueAtTime(.95,t),o.gain.exponentialRampToValueAtTime(.008,t+1.1),r.connect(a),a.connect(o),o.connect(this.masterGain),r.start(t);const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(145,t),c.frequency.exponentialRampToValueAtTime(24,t+.65),l.gain.setValueAtTime(.85,t),l.gain.exponentialRampToValueAtTime(.001,t+.7),c.connect(l),l.connect(this.masterGain),c.start(t),c.stop(t+.72),[196,233.08,293.66].forEach(u=>{const f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type="sawtooth",f.frequency.setValueAtTime(u,t+.45),f.frequency.linearRampToValueAtTime(u*.96,t+1.25);const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=720,d.gain.setValueAtTime(.001,t+.45),d.gain.linearRampToValueAtTime(.11,t+.52),d.gain.exponentialRampToValueAtTime(.001,t+1.3),f.connect(g),g.connect(d),d.connect(this.masterGain),f.start(t+.45),f.stop(t+1.35)})}}const mx=[["crimson_gt","Crimson GT","Balanced street coupe","Street",0,12717864,14476528,14228523,55807,"coupe","gt","metallic",null,!1,null],["cobalt_sprint","Cobalt Sprint","Nimble alley runner","Street",20,1789880,14213356,16760366,3902975,"coupe","lip","metallic",null,!1,null],["ash_drifter","Ash Drifter","Matte grey street tuner","Street",20,4936546,1711654,16722507,58879,"coupe","lip","matte",null,!1,null],["citrus_pulse","Citrus Pulse","High-vis yellow coupe","Street",25,15251732,2106412,1580068,16769126,"coupe","gt","metallic",1382432,!1,null],["mint_runner","Mint Runner","Fresh turquoise cruiser","Street",25,1353867,15265528,16728672,3735496,"roadster","lip","metallic",null,!1,null],["copper_fox","Copper Fox","Burnished copper GT","Street",35,12079906,14209216,16739115,16749634,"gt","none","metallic",null,!1,null],["plum_shadow","Plum Shadow","Deep violet midnight coupe","Street",35,5643130,13950192,14701311,11885823,"coupe","lip","metallic",null,!1,9187071],["ivory_cruiser","Ivory Cruiser","Clean pearl street coupe","Street",45,15001840,2764860,14228523,6478079,"gt","lip","pearl",1777707,!1,null],["forest_dash","Forest Dash","British racing green coupe","Street",45,1199404,13938774,13938774,4521881,"gt","none","metallic",null,!1,null],["midnight_viper","Midnight Viper","Razor-sharp cornering","Street",50,1197240,15122012,16758830,3902975,"coupe","lip","metallic",null,!1,2258943],["scarlet_flash","Scarlet Flash","Twin-stripe street racer","Street",50,14229046,15659768,16760366,16734774,"coupe","gt","metallic",15922682,!1,null],["graphite_edge","Graphite Edge","Stealth charcoal tuner","Street",60,2764859,12109016,58879,58879,"coupe","gt","matte",null,!0,55807],["tangerine_rush","Tangerine Rush","Punchy orange hatchback GT","Street",60,15885337,1843240,16760366,16747556,"coupe","gt","metallic",1316639,!1,null],["skyline_breeze","Skyline Breeze","Glacier blue street coupe","Street",60,2856406,15791356,16722507,6742271,"roadster","lip","metallic",null,!1,null],["burgundy_velvet","Burgundy Velvet","Wine-red grand tourer","Street",70,7016484,14206616,16726096,16732791,"gt","lip","metallic",null,!1,null],["olive_tactical","Olive Tactical","Matte military street spec","Street",70,4543027,1580058,16752412,12123981,"muscle","lip","matte",null,!0,null],["neon_lime_r","Neon Lime R","Electric green tuner","Street",80,7132692,1645860,7132692,8453944,"coupe","tall","metallic",1382431,!0,5635874],["rose_quartz","Rose Quartz","Metallic pink night drifter","Street",80,14039164,15397114,16737962,16735400,"roadster","gt","pearl",null,!1,16726938],["azure_blade","Azure Blade","Sharp blue track coupe","Sport",100,942792,15265528,58879,55807,"coupe","gt","metallic",15922940,!0,null],["obsidian_s","Obsidian S","Gloss black street outlaw","Sport",100,1053466,13161186,16719420,16722507,"coupe","gt","metallic",null,!1,16719420],["solar_flare","Solar Flare","Blazing yellow-gold coupe","Sport",100,15902228,1843242,16726096,16762941,"coupe","gt","metallic",1316640,!0,null],["sunset_stallion","Sunset Stallion","Widebody muscle powerhouse","Sport",120,15226900,2238e3,16734720,16747556,"muscle","tall","metallic",1448226,!1,null],["teal_vortex","Teal Vortex","Ocean-metallic sport GT","Sport",120,883330,14871285,65488,61652,"gt","gt","metallic",null,!0,58828],["ruby_gt_r","Ruby GT-R","Deep ruby aero coupe","Sport",120,10357538,15122012,16760366,16728160,"coupe","tall","metallic",null,!0,null],["silver_arrow","Silver Arrow","Brushed aluminum precision","Sport",140,12108496,2238516,16722507,7395583,"gt","lip","chrome",null,!0,null],["indigo_drift","Indigo Drift","Deep purple-blue canyon carver","Sport",140,2760588,14410996,5614335,6715391,"coupe","tall","metallic",6728447,!1,4482815],["desert_storm","Desert Storm","Matte sand desert runner","Sport",140,12098414,1842724,16739115,16758861,"muscle","lip","matte",1579552,!0,null],["frost_bite","Frost Bite","Icy white & cyan sport spec","Sport",160,14477560,1976376,58879,4517631,"coupe","gt","pearl",51455,!0,55807],["crimson_fang","Crimson Fang","Matte red aggressive coupe","Sport",160,11866660,1382432,16760366,16726843,"muscle","tall","matte",1185052,!0,null],["emerald_spark","Emerald Spark","Bright green turbo roadster","Sport",160,1481803,15659770,16760366,3735432,"roadster","gt","metallic",null,!1,2289254],["bronze_titan","Bronze Titan","Heavyweight metallic GT","Sport",180,8015398,14071932,16752412,16755268,"gt","lip","metallic",null,!0,null],["magenta_rush","Magenta Rush","Neon magenta street beast","Sport",180,12063854,1843242,16729258,16724923,"coupe","tall","metallic",null,!0,16720537],["steel_falcon","Steel Falcon","Gunmetal twin-turbo coupe","Sport",180,4608614,14542322,16726862,5623039,"gt","gt","metallic",14542322,!1,null],["cobalt_gt","Cobalt GT","Track-tuned sapphire coupe","Sport",200,804006,15791356,16722507,2267647,"coupe","tall","metallic",15791356,!0,1144831],["amber_wasp","Amber Wasp","Black-striped yellow stinger","Sport",200,15906565,1447967,15906565,16765517,"roadster","tall","metallic",1316380,!0,16759552],["midnight_jade","Midnight Jade","Dark teal stealth cruiser","Sport",200,739914,13161696,65450,58808,"gt","gt","metallic",null,!0,52394],["emerald_phantom","Emerald Phantom","Low-slung track hypercar","Muscle",225,752200,13358304,2162568,65450,"hyper","gt","metallic",null,!0,58743],["iron_bull","Iron Bull","Widebody gunmetal bruiser","Muscle",225,3291204,1316638,16726072,16739115,"muscle","lip","matte",14229552,!1,null],["inferno_v8","Inferno V8","Molten red-orange muscle car","Muscle",225,14234644,1711654,16760366,16734740,"muscle","gt","metallic",1316380,!0,null],["thunder_gt","Thunder GT","Electric blue widebody","Muscle",250,1331926,15265786,58879,3386111,"muscle","tall","metallic",15660287,!1,2263295],["black_panther","Black Panther","Matte black gold-rim muscle","Muscle",250,1119259,14463554,14463554,16760366,"muscle","lip","matte",14463554,!1,null],["venom_green","Venom Green","Toxic green widebody monster","Muscle",250,3586072,1448482,5635874,6750003,"muscle","tall","metallic",1185052,!0,3403281],["white_rhino","White Rhino","Glacier widebody charger","Muscle",275,15265526,1711654,16720440,5626111,"muscle","gt","pearl",1711656,!0,null],["copper_viper","Copper Viper","Metallic bronze widebody","Muscle",275,10242076,1711138,16746530,16747571,"muscle","tall","metallic",1579552,!0,null],["royal_amethyst","Royal Amethyst","Deep purple muscle king","Muscle",275,4920460,15122012,13133567,11158783,"muscle","gt","metallic",15122012,!1,8926207],["chrome_bandit","Chrome Bandit","Mirror-chrome getaway muscle","Muscle",300,13687530,1843242,16719420,8972543,"muscle","lip","chrome",null,!0,null],["hellfire_rs","Hellfire RS","Crimson twin-wing muscle","Muscle",300,12062240,1579810,16760366,16729344,"muscle","twin","metallic",1316380,!0,16720384],["glacial_wolf","Glacial Wolf","Silver-blue widebody GT","Muscle",300,8300246,15922940,2263295,6737151,"gt","gt","metallic",15922940,!0,null],["sunburst_v10","Sunburst V10","Bright golden-orange muscle","Muscle",325,15764500,1843240,16722507,16755234,"muscle","tall","metallic",1316380,!0,null],["shadow_reaper","Shadow Reaper","Stealth black crimson glow","Muscle",325,856086,2370102,16716083,16719420,"muscle","twin","matte",12062244,!0,16716083],["mint_fury","Mint Fury","Seafoam widebody track spec","Muscle",325,1885336,1580068,65484,2293691,"muscle","tall","metallic",1316896,!0,58794],["pearl_interceptor","Pearl Ghost","Stealth carbon aero racer","Muscle",350,15594234,1777707,16719420,10902783,"hyper","tall","pearl",null,!0,8934911],["crimson_baron","Crimson Baron","Wine-red chrome-rim muscle","Muscle",350,7998754,15265528,16724821,16729190,"gt","tall","metallic",15265528,!1,null],["cobalt_bruiser","Cobalt Bruiser","Heavy metallic blue muscle","Muscle",350,1063062,15122012,16760366,3381759,"muscle","twin","metallic",15122012,!0,1140479],["rosso_corsa","Rosso Corsa","Italian red mid-engine icon","Super",400,13898276,14542322,16760366,16729122,"hyper","gt","metallic",null,!0,null],["giallo_modena","Giallo Modena","Canary yellow exotic supercar","Super",400,16106516,1711654,16720435,16769109,"hyper","gt","metallic",null,!0,null],["nero_diablo","Nero Diablo","Pitch black Italian devil","Super",400,790293,14198834,16720435,16724753,"hyper","tall","metallic",null,!0,16720384],["cyan_mirage","Cyan Mirage","Electric cyan aerodynamic blade","Super",425,43222,15791612,61695,58879,"hyper","gt","metallic",null,!0,55807],["lime_huracan","Lime Huracan","Acid green wedge supercar","Super",425,7657748,1580068,7657748,8978210,"hyper","tall","metallic",null,!0,6749969],["papaya_spark","Papaya Spark","McLaren-inspired orange exotic","Super",425,16083476,1777706,16742178,16746530,"hyper","gt","metallic",1448482,!0,null],["violet_spectre","Violet Spectre","Ultraviolet supercar coupe","Super",450,6952136,15002874,13391359,12272895,"hyper","tall","metallic",null,!0,10040319],["arctic_falcon","Arctic Falcon","Matte white stealth exotic","Super",450,14871286,1448484,51455,4514047,"hyper","twin","matte",1448484,!0,51455],["cobalt_spyder","Cobalt Spyder","Open-top blue super-roadster","Super",450,1199830,15265786,16760366,2267647,"roadster","gt","metallic",15265786,!1,2263295],["gold_apex","24K Apex","Liquid gold getaway supercar","Super",500,14855976,1448226,16722507,16769126,"hyper","tall","metallic",null,!0,16762914],["ruby_valkyrie","Ruby Valkyrie","Deep candy-red twin-wing exotic","Super",500,10881058,14464072,16722507,16724821,"hyper","twin","metallic",14464072,!0,16716100],["emerald_cobra","Emerald Cobra","Chrome-green track exotic","Super",500,953428,1580068,2293640,2293657,"hyper","twin","chrome",null,!0,61047],["titanium_gt","Titanium GT","Liquid titanium grand supercar","Super",525,9345968,1777708,16726862,7395583,"gt","tall","chrome",1448482,!0,null],["sunset_spyder","Sunset Spyder","Pearl peach-orange roadster","Super",525,15889464,15922940,16760366,16749636,"roadster","gt","pearl",null,!1,16737826],["midnight_storm","Midnight Storm","Deep navy lightning supercar","Super",525,859996,55807,58879,55807,"hyper","twin","metallic",55807,!0,48127],["rose_gold_gt","Rose Gold GT","Metallic rose-gold exotic","Super",575,13927546,1842726,16737928,16751018,"hyper","gt","chrome",null,!0,16742280],["stealth_carbon","Stealth Carbon","Full matte-carbon track weapon","Super",575,1580068,2896962,16719420,16724804,"hyper","twin","matte",14228523,!0,16719420],["sapphire_crown","Sapphire Crown","Chrome-blue luxury supercar","Super",575,1599200,16054527,16760366,4500223,"hyper","tall","chrome",null,!0,2263295],["hyper_nova","Hyper Nova","Prototype Le Mans wedge","Hyper",600,14229046,15791356,16760366,16733474,"prototype","twin","metallic",15791356,!0,16724770],["cyber_volt","Cyber Volt","Neon cyan prototype racer","Hyper",600,795707,61695,61695,61695,"prototype","twin","metallic",61695,!0,58879],["acid_mantis","Acid Mantis","Radioactive green prototype","Hyper",600,5431316,1316896,6749986,7864115,"prototype","twin","metallic",1316896,!0,4521745],["solar_eclipse","Solar Eclipse","Matte black & solar orange","Hyper",650,1185052,16739092,16739092,16742178,"prototype","twin","matte",16739092,!0,16733440],["quicksilver_x","Quicksilver X","Mirror silver track prototype","Hyper",650,14477045,1712172,55807,8972543,"prototype","twin","chrome",1448484,!0,4508927],["crimson_zenith","Crimson Zenith","Chrome crimson hypercar","Hyper",650,13110824,1580068,16760366,16724804,"hyper","twin","chrome",null,!0,16716083],["plasma_violet","Plasma Violet","Electric purple prototype","Hyper",700,6165718,15265786,13915647,13387007,"prototype","twin","chrome",13915647,!0,11150079],["glacier_apex","Glacier Apex","Pearl ice track hypercar","Hyper",700,15791871,1581104,2263295,6745855,"prototype","twin","pearl",2263295,!0,3386111],["amber_phoenix","Amber Phoenix","Blazing bronze-gold prototype","Hyper",700,15235604,16769136,16755234,16759603,"prototype","twin","chrome",1580068,!0,16746496],["venom_eclipse","Venom Eclipse","Dark emerald carbon prototype","Hyper",750,543282,2293640,2293640,65450,"prototype","twin","metallic",2293640,!0,65416],["magenta_comet","Magenta Comet","Hot pink chrome hypercar","Hyper",750,14686336,16054527,16733627,16729258,"prototype","twin","chrome",null,!0,16720537],["cobalt_phantom","Cobalt Phantom","Deep blue twin-wing prototype","Hyper",750,799910,6737151,58879,2271999,"prototype","twin","chrome",6737151,!0,1149183],["golden_cobra","Golden Cobra","Matte gold & black prototype","Hyper",800,13934624,1316639,16720440,16765517,"prototype","twin","matte",1316639,!0,16759569],["blood_moon","Blood Moon","Deep dark crimson prototype","Hyper",800,7210516,16722507,16722507,16719420,"prototype","twin","metallic",16722507,!0,16711714],["titanium_wraith","Titanium Wraith","Stealth silver-grey prototype","Hyper",800,6714506,58879,58879,4517631,"prototype","twin","matte",58879,!0,55807],["neon_ronin","Neon Ronin","Midnight cyber-pink prototype","Hyper",850,1315366,16722565,61695,16724906,"prototype","twin","metallic",16722565,!0,16720520],["emerald_emperor","Emerald Emperor","Mirror jade gold-rim prototype","Hyper",850,829022,15122012,16760366,2293657,"prototype","twin","chrome",15122012,!0,65399],["white_lightning","White Lightning","Blinding pearl gold prototype","Hyper",850,16251647,15122012,16760366,16770168,"prototype","twin","pearl",15122012,!0,16768341],["astral_dragon","Astral Dragon","Cosmic violet-cyan legend","Legend",900,3871382,61695,61695,6744319,"prototype","twin","chrome",61695,!0,5583871],["inferno_king","Inferno King","Molten chrome-red legend","Legend",900,15080484,16760366,16739072,16737792,"prototype","twin","chrome",16760366,!0,16724736],["frost_monarch","Frost Monarch","Liquid diamond blue legend","Legend",900,9230591,16777215,58879,8975615,"prototype","twin","chrome",16777215,!0,4513279],["phantom_omega","Phantom Omega","Pitch matte-black cyan legend","Legend",950,526863,61695,61695,61695,"prototype","twin","matte",61695,!0,58879],["crimson_emperor","Crimson Emperor","Imperial ruby & gold legend","Legend",950,10225180,15910987,15910987,16729173,"prototype","twin","chrome",15910987,!0,16718387],["emerald_god","Emerald Deity","Radiant neon-jade legend","Legend",950,429132,4521898,4521898,3407769,"prototype","twin","chrome",4521898,!0,65416],["celestial_pearl","Celestial Pearl","Iridescent white & violet legend","Legend",975,16054271,11163135,11163135,13400063,"prototype","twin","pearl",11163135,!0,10044671],["solar_titan","Solar Titan","Sunfire chrome-orange legend","Legend",975,16742144,16770160,16770160,16755234,"prototype","twin","chrome",16770160,!0,16746496],["obsidian_eclipse","Obsidian Eclipse","Ultimate shadow-gold hypercar","Legend",1e3,724244,16765517,16720452,16765517,"prototype","twin","chrome",16765517,!0,16762914],["sovereign_apex","Sovereign 24K","Pinnacle pure-gold hypercar","Legend",1e3,16106536,16777215,16719420,16773256,"prototype","twin","chrome",16777215,!0,16766720]];function Ia(s){return`#${s.toString(16).padStart(6,"0")}`}const So=mx.map((s,t)=>{const[e,n,i,r,a,o,c,l,h,u,f,d,g,x,p]=s,m=Math.min(1,a/1e3),M=u==="muscle"?4:u==="prototype"?3:0,v=u==="roadster"||u==="hyper"?4:u==="prototype"?3:0,_=f==="twin"?3:0,C=Math.min(100,Math.round(54+m*44+M)),b=Math.min(100,Math.round(54+m*44+v)),E=Math.min(100,Math.round(54+m*44+_)),A=Ia(o),w=Ia(g||c);return{index:t+1,id:e,name:n,tagline:i,tier:r,price:a,paintHex:o,rimHex:c,caliperHex:l,flameHex:h,bodyStyle:u,spoilerStyle:f,finish:d,stripeHex:g,carbonRoof:x,underglowHex:p,swatch:`linear-gradient(135deg, ${A} 0%, ${A} 68%, ${w} 100%)`,stats:{speed:C,handling:b,nitro:E},perf:{speedMult:1+m*.34+M*.004,steerMult:1+m*.36+v*.005,nitroMult:1+m*.65+_*.01}}});function _s(s){return So.find(t=>t.id===s)||So[0]}class gx{constructor(t){this.scene=t,this.particles=[],this.lights=[],this.smokeTex=Qg(),this.fireTex=tx(),this.sparkTex=ex(),this.shockTex=nx(),this.sparkGeo=new ee(1,.14),this.debrisGeo=new Hr(.11,0),this.shockGeo=new ee(1,1),this.wreckFireTimer=0,this.wreckSmokeTimer=0,this.wreckSparkTimer=0,this.maxParticles=140,this._vel=new I,this._toCam=new I,this._side=new I,this._up=new I,this._mat=new ue,this.flashLight=new Ds(16747563,0,52,1.35),this.flashLight.position.set(0,2.2,0),this.scene.add(this.flashLight),this.flashIntensity=0,this.fireLight=new Ds(16733457,0,18,1.6),this.fireLight.position.set(0,1.2,0),this.scene.add(this.fireLight),this.fireLightTarget=0}clear(){for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material&&t.mesh.material.dispose();this.particles=[],this.flashIntensity=0,this.flashLight.intensity=0,this.fireLightTarget=0,this.fireLight.intensity=0}spawnExplosion(t,e,n,i=35){this.flashLight.position.set(t,e+1.5,n),this.flashIntensity=175,this.flashLight.intensity=175;const r=new _e({map:this.shockTex,transparent:!0,opacity:.95,blending:pe,depthWrite:!1,side:Ge}),a=new D(this.shockGeo,r);a.rotation.x=-Math.PI/2,a.position.set(t,.06,n),a.scale.set(1.2,1.2,1),this.scene.add(a),this.particles.push({mesh:a,kind:"shockwave",age:0,maxLife:.42,vx:0,vy:0,vz:0,startScale:1.2,endScale:15.5});for(let o=0;o<16;o++){const c=new Ue({map:this.fireTex,color:new Ht(16774614),transparent:!0,opacity:.95,blending:pe,depthWrite:!1,rotation:Math.random()*Math.PI*2}),l=new Oe(c),h=o<6?.55:1.55;l.position.set(t+(Math.random()-.5)*h,e+.35+Math.random()*.9,n+(Math.random()-.5)*h);const u=o<6?1.8+Math.random()*1:1.1+Math.random()*1.4;l.scale.set(u,u,1),this.scene.add(l);const f=Math.random()*Math.PI*2,d=(o<6?1.2:3.2)+Math.random()*6.5;this.particles.push({mesh:l,kind:"fireball",age:0,maxLife:.45+Math.random()*.58,vx:Math.cos(f)*d,vy:2.8+Math.random()*6.8,vz:Math.sin(f)*d-i*.14,drag:2.8,spin:(Math.random()-.5)*3.2,startScale:u,endScale:u*(2.6+Math.random()*1.4)})}for(let o=0;o<20;o++){const c=o<12,l=new Ue({map:this.smokeTex,color:new Ht(c?7028520:2500912),transparent:!0,opacity:0,depthWrite:!1,rotation:Math.random()*Math.PI*2}),h=new Oe(l);h.position.set(t+(Math.random()-.5)*1.8,e+.3+Math.random()*1.1,n+(Math.random()-.5)*1.8);const u=1.4+Math.random()*1.2;h.scale.set(u,u,1),this.scene.add(h);const f=Math.random()*Math.PI*2,d=2+Math.random()*5.8;this.particles.push({mesh:h,kind:"expSmoke",backlit:c,age:0,maxLife:1.55+Math.random()*1.5,vx:Math.cos(f)*d,vy:2.6+Math.random()*5.2,vz:Math.sin(f)*d-i*.08,drag:1.85,spin:(Math.random()-.5)*1.5,startScale:u,endScale:u*(3.6+Math.random()*2),peakOpacity:c?.58:.72})}this.spawnSparks(t,e+.45,n,65,{speedMin:9,speedMax:28,upMin:4,upMax:15,biasZ:-i*.22,lifeMin:.45,lifeMax:1.2});for(let o=0;o<12;o++){const c=Math.random()>.3,l=new lt({color:c?1711396:12063016,roughness:.45,metalness:.65}),h=new D(this.debrisGeo,l);h.scale.set(.6+Math.random()*1.4,.35+Math.random()*.7,.7+Math.random()*1.6),h.position.set(t+(Math.random()-.5)*1.2,e+.4+Math.random()*.7,n+(Math.random()-.5)*1),this.scene.add(h);const u=Math.random()*Math.PI*2,f=5+Math.random()*14;this.particles.push({mesh:h,kind:"debris",age:0,maxLife:1.4+Math.random()*1.1,vx:Math.cos(u)*f,vy:5+Math.random()*10,vz:Math.sin(u)*f-i*.16,rx:(Math.random()-.5)*18,ry:(Math.random()-.5)*18,rz:(Math.random()-.5)*18})}}spawnSparks(t,e,n,i=20,r={}){const{speedMin:a=6,speedMax:o=18,upMin:c=2,upMax:l=9,biasX:h=0,biasZ:u=8,lifeMin:f=.25,lifeMax:d=.75}=r;for(let g=0;g<i&&!(this.particles.length>=this.maxParticles);g++){const x=new _e({map:this.sparkTex,color:new Ht(16777215),transparent:!0,opacity:1,blending:pe,depthWrite:!1,side:Ge}),p=new D(this.sparkGeo,x);p.position.set(t+(Math.random()-.5)*.5,e+Math.random()*.35,n+(Math.random()-.5)*.5),this.scene.add(p);const m=Math.random()*Math.PI*2,M=a+Math.random()*(o-a),v=Math.cos(m)*M+h,_=c+Math.random()*(l-c),C=Math.sin(m)*M+u;this.particles.push({mesh:p,kind:"spark",age:0,maxLife:f+Math.random()*(d-f),vx:v,vy:_,vz:C,lengthScale:.045+Math.random()*.04})}}spawnRailScrape(t,e,n,i,r=0,a=-1,o=1,c=0){this.spawnSparks(t,e,n,7,{speedMin:2,speedMax:6,upMin:1.5,upMax:5.5,biasX:o*(3.5+Math.random()*3)-r*i*.42,biasZ:c*(3.5+Math.random()*3)-a*i*.42,lifeMin:.16,lifeMax:.42}),this.fireLight.position.set(t+o*.5,e+.3,n+c*.5),this.fireLightTarget=Math.max(this.fireLightTarget,14)}spawnTireSmoke(t,e,n){const i=new Ue({map:this.smokeTex,color:new Ht(13818084),transparent:!0,opacity:.28,depthWrite:!1,rotation:Math.random()*Math.PI*2}),r=new Oe(i);r.position.set(t+(Math.random()-.5)*.2,.24,e);const a=.55+Math.random()*.25;r.scale.set(a,a,1),this.scene.add(r),this.particles.push({mesh:r,kind:"tireSmoke",age:0,maxLife:.52+Math.random()*.24,vx:(Math.random()-.5)*1.4,vy:.65+Math.random()*.55,vz:n*.28,spin:(Math.random()-.5)*2.4,startScale:a,endScale:a*3.4,peakOpacity:.3})}emitWreckFire(t,e,n){if(this.fireLight.position.set(t,1.35,e),this.fireLightTarget=16+Math.sin(performance.now()*.025)*5+Math.random()*4,this.wreckFireTimer-=n,this.wreckFireTimer<=0){this.wreckFireTimer=.045;const i=new Ue({map:this.fireTex,color:new Ht(16758861),transparent:!0,opacity:.85,blending:pe,depthWrite:!1,rotation:Math.random()*Math.PI*2}),r=new Oe(i);r.position.set(t+(Math.random()-.5)*.9,.72,e+(Math.random()-.5)*.9);const a=.7+Math.random()*.65;r.scale.set(a,a,1),this.scene.add(r),this.particles.push({mesh:r,kind:"fireball",age:0,maxLife:.35+Math.random()*.3,vx:(Math.random()-.5)*1.2,vy:2.2+Math.random()*2.2,vz:(Math.random()-.5)*1.2,drag:1.5,spin:(Math.random()-.5)*3,startScale:a,endScale:a*1.9})}if(this.wreckSmokeTimer-=n,this.wreckSmokeTimer<=0){this.wreckSmokeTimer=.075;const i=new Ue({map:this.smokeTex,color:new Ht(2237740),transparent:!0,opacity:0,depthWrite:!1,rotation:Math.random()*Math.PI*2}),r=new Oe(i);r.position.set(t+(Math.random()-.5)*.8,1.05,e+(Math.random()-.5)*.8);const a=1.1+Math.random()*.6;r.scale.set(a,a,1),this.scene.add(r),this.particles.push({mesh:r,kind:"expSmoke",backlit:!1,age:0,maxLife:1.6+Math.random()*.9,vx:(Math.random()-.5)*1.1+.4,vy:2.4+Math.random()*1.6,vz:(Math.random()-.5)*1.1,drag:.6,spin:(Math.random()-.5)*1.2,startScale:a,endScale:a*3.8,peakOpacity:.58})}this.wreckSparkTimer-=n,this.wreckSparkTimer<=0&&(this.wreckSparkTimer=.14+Math.random()*.16,this.spawnSparks(t,.85,e,4,{speedMin:1.5,speedMax:4.5,upMin:3.5,upMax:7.5,biasZ:0,lifeMin:.35,lifeMax:.75}))}update(t,e){if(this.flashIntensity>.1){this.flashIntensity*=Math.exp(-t*4.8);const c=.85+Math.random()*.3;this.flashLight.intensity=this.flashIntensity*c}else this.flashLight.intensity=0;this.fireLight.intensity+=(this.fireLightTarget-this.fireLight.intensity)*Math.min(1,t*16),this.fireLightTarget*=Math.exp(-t*12);const n=this._vel,i=this._toCam,r=this._side,a=this._up,o=this._mat;for(let c=this.particles.length-1;c>=0;c--){const l=this.particles[c];l.age+=t;const h=l.age/l.maxLife;if(h>=1){this.scene.remove(l.mesh),l.mesh.material&&l.mesh.material.dispose(),this.particles.splice(c,1);continue}if(l.kind==="shockwave"){const u=1-Math.pow(1-h,3),f=he.lerp(l.startScale,l.endScale,u);l.mesh.scale.set(f,f,1),l.mesh.material.opacity=(1-h)*(1-h)*.92}else if(l.kind==="fireball"){const u=Math.exp(-l.drag*t);l.vx*=u,l.vy=l.vy*u+2.2*t,l.vz*=u,l.mesh.position.x+=l.vx*t,l.mesh.position.y+=l.vy*t,l.mesh.position.z+=l.vz*t;const f=he.lerp(l.startScale,l.endScale,Math.pow(h,.55));if(l.mesh.scale.set(f,f,1),l.mesh.material.rotation+=l.spin*t,h<.25)l.mesh.material.color.setRGB(1,.96-h*.6,.85-h*2.4);else{const d=(h-.25)/.75;l.mesh.material.color.setRGB(1-d*.3,Math.max(.08,.8-d*.72),Math.max(.02,.25-d*.23))}l.mesh.material.opacity=h<.12?h/.12:Math.pow(1-h,1.35)*.92}else if(l.kind==="expSmoke"){const u=Math.exp(-l.drag*t);l.vx*=u,l.vy=l.vy*u+1.4*t,l.vz*=u,l.mesh.position.x+=l.vx*t,l.mesh.position.y+=l.vy*t,l.mesh.position.z+=l.vz*t;const f=he.lerp(l.startScale,l.endScale,Math.pow(h,.65));if(l.mesh.scale.set(f,f,1),l.mesh.material.rotation+=l.spin*t,l.backlit){const x=Math.min(1,h*2.2);l.mesh.material.color.setRGB(he.lerp(.55,.14,x),he.lerp(.28,.15,x),he.lerp(.14,.18,x))}const d=Math.min(1,h/.14),g=Math.pow(1-h,1.4);l.mesh.material.opacity=l.peakOpacity*d*g}else if(l.kind==="tireSmoke"){l.vx*=Math.exp(-2*t),l.vz*=Math.exp(-2.4*t),l.mesh.position.x+=l.vx*t,l.mesh.position.y+=l.vy*t,l.mesh.position.z+=l.vz*t;const u=he.lerp(l.startScale,l.endScale,Math.pow(h,.7));l.mesh.scale.set(u,u,1),l.mesh.material.rotation+=l.spin*t,l.mesh.material.opacity=l.peakOpacity*(1-h)*(1-h)}else if(l.kind==="spark"){l.vy-=26*t,l.vx*=Math.exp(-.9*t),l.vz*=Math.exp(-.9*t),l.mesh.position.x+=l.vx*t,l.mesh.position.y+=l.vy*t,l.mesh.position.z+=l.vz*t,l.mesh.position.y<.04&&(l.mesh.position.y=.04,l.vy=Math.abs(l.vy)*.46,l.vx*=.78,l.vz*=.78),n.set(l.vx,l.vy,l.vz);const u=n.length(),f=Math.max(.24,Math.min(2.1,u*l.lengthScale));u>.05&&e&&(n.divideScalar(u),i.subVectors(e.position,l.mesh.position).normalize(),r.crossVectors(i,n),r.lengthSq()>1e-4&&(r.normalize(),a.crossVectors(n,r).normalize(),o.makeBasis(n,r,a),l.mesh.quaternion.setFromRotationMatrix(o))),l.mesh.scale.set(f,.75+(1-h)*.55,1),l.mesh.material.color.setRGB(1,Math.max(.22,1-h*.85),Math.max(.04,.82-h*1.4)),l.mesh.material.opacity=Math.pow(1-h,.65)}else l.kind==="debris"&&(l.vy-=28*t,l.mesh.position.x+=l.vx*t,l.mesh.position.y+=l.vy*t,l.mesh.position.z+=l.vz*t,l.mesh.rotation.x+=l.rx*t,l.mesh.rotation.y+=l.ry*t,l.mesh.rotation.z+=l.rz*t,l.mesh.position.y<.06&&(l.mesh.position.y=.06,l.vy=Math.abs(l.vy)*.38,l.vx*=.72,l.vz*=.72,l.rx*=.65,l.ry*=.65))}}}const Qt={};function vn(){return Qt.initialized||(Qt.initialized=!0,Qt.hazardTex=xl("#f5b82e","#14161c"),Qt.orangeHazardTex=xl("#ff5e00","#f0f3f9"),Qt.policeLiveryTex=Og(),Qt.plateTex=_l("OUTLAW"),Qt.copPlateTex=_l("911-PD"),Qt.fbiDecalTex=Pa("FBI","FEDERAL PURSUIT UNIT","#0c0f16","#ffd24d","#d9a520"),Qt.swatDecalTex=Pa("SWAT","SPECIAL WEAPONS & TACTICS","#10182b","#ffffff","#2288ff"),Qt.armyDecalTex=Pa("★ U.S. ARMY","ARMORED DIVISION 07","#3a4530","#e8e4c8","#b8b088"),Qt.lowSignTex=jg(),Qt.clusterTex=ix(),Qt.shadowTex=gh(),Qt.palmBarkTex=Dr(!0),Qt.oakBarkTex=Dr(!1),Qt.foliageTex=Vg(),Qt.billboardTexs=[br(0),br(1),br(2)],Qt.crossStreetTex=Gg(),Qt.chevronRightTex=vl(1),Qt.chevronLeftTex=vl(-1),Qt.redGlowTex=Ms("rgba(255,34,62,1)","rgba(255,34,62,0)"),Qt.blueGlowTex=Ms("rgba(32,144,255,1)","rgba(32,144,255,0)"),Qt.whiteGlowTex=Ms("rgba(255,248,232,1)","rgba(255,248,232,0)"),Qt.amberGlowTex=Ms("rgba(255,186,62,1)","rgba(255,186,62,0)"),Qt.tireMat=new lt({color:1382172,roughness:.86,metalness:.08}),Qt.rimMat=new lt({color:14476528,roughness:.14,metalness:.95}),Qt.rotorMat=new lt({color:9147298,roughness:.34,metalness:.86}),Qt.caliperMat=new lt({color:14228523,roughness:.28,metalness:.42}),Qt.carbonMat=new lt({color:1580069,roughness:.32,metalness:.45}),Qt.chromeMat=new lt({color:15660284,roughness:.07,metalness:.98}),Qt.steelMat=new lt({color:6121336,roughness:.4,metalness:.78}),Qt.darkMetalMat=new lt({color:1843500,roughness:.42,metalness:.72}),Qt.glassMat=new He({color:660258,roughness:.04,metalness:.12,clearcoat:1,clearcoatRoughness:.03,reflectivity:1,transparent:!0,opacity:.88}),Qt.interiorWindshieldMat=new He({color:10405096,roughness:.04,metalness:.05,clearcoat:1,transparent:!0,opacity:.08,depthWrite:!1})),Qt}function wn(s,t,e=.84){const n=vn(),i=new D(new ee(s,t),new _e({map:n.shadowTex,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.025,i}function Te(s,t,e){const n=he.clamp((e-s)/(t-s),0,1);return n*n*(3-2*n)}function gn(s,t,e){const n=(s-t)/e;return Math.exp(-.5*n*n)}function $o({length:s=4.6,uSegs:t=48,vSegs:e=36,profileFn:n}){const i=[],r=[],a=[];for(let l=0;l<=t;l++){const h=l/t,u=-s*.5+h*s,f=n(h);let d=1,g=1;if(l===0||l===t)d=.01,g=.01;else if(h<.032){const _=h/.032;d=.78+.22*Math.sin(_*Math.PI*.5),g=.76+.24*Math.sin(_*Math.PI*.5)}else if(h>.968){const _=(1-h)/.032;d=.8+.2*Math.sin(_*Math.PI*.5),g=.78+.22*Math.sin(_*Math.PI*.5)}const x=(f.bottomY+f.topY)*.5,p=(f.topY-f.bottomY)*.5*g,m=f.halfW*d,M=(f.crown||.04)*g,v=f.tumble||.11;for(let _=0;_<=e;_++){const C=_/e,b=C*Math.PI*2,E=Math.sin(b),A=-Math.cos(b);let w=Math.sign(E)*Math.pow(Math.abs(E),.36),y=Math.sign(A)*Math.pow(Math.abs(A),.42);A>0?w*=1-v*Math.pow(A,2.2):w*=1-.08*Math.pow(-A,2.5);const P=A>0?M*Math.pow(A,2)*(1-w*w*.8):0,N=(f.doorSculpt||0)*Math.exp(-Math.pow(A+.05,2)*12)*Math.abs(E),U=w*(m-N),F=x+y*p+P;i.push(U,F,u),r.push(h,C)}}const o=e+1;for(let l=0;l<t;l++)for(let h=0;h<e;h++){const u=l*o+h,f=(l+1)*o+h,d=(l+1)*o+(h+1),g=l*o+(h+1);a.push(u,g,f),a.push(f,g,d)}const c=new Ce;return c.setAttribute("position",new $t(i,3)),c.setAttribute("uv",new $t(r,2)),c.setIndex(a),c.computeVertexNormals(),c}function cn(s,t,e,n,i=0){const r=-s*.5+e*s,a=t(e);let o=1,c=1;if(e<=0||e>=1)o=.01,c=.01;else if(e<.032){const b=e/.032;o=.78+.22*Math.sin(b*Math.PI*.5),c=.76+.24*Math.sin(b*Math.PI*.5)}else if(e>.968){const b=(1-e)/.032;o=.8+.2*Math.sin(b*Math.PI*.5),c=.78+.22*Math.sin(b*Math.PI*.5)}const l=(a.bottomY+a.topY)*.5,h=(a.topY-a.bottomY)*.5*c,u=a.halfW*o,f=(a.crown||.04)*c,d=a.tumble||.11,g=Math.sin(n),x=-Math.cos(n);let p=Math.sign(g)*Math.pow(Math.abs(g),.36),m=Math.sign(x)*Math.pow(Math.abs(x),.42);x>0?p*=1-d*Math.pow(x,2.2):p*=1-.08*Math.pow(-x,2.5);const M=x>0?f*Math.pow(x,2)*(1-p*p*.8):0,v=(a.doorSculpt||0)*Math.exp(-Math.pow(x+.05,2)*12)*Math.abs(g),_=p*(u-v-i),C=l+m*Math.max(.02,h-i*.5)+M;return new I(_,C,r)}function Ko({zStart:s=-1.02,zEnd:t=1.62,uSegs:e=28,vSegs:n=24,baseYFn:i,peakYFn:r,halfWFn:a,roofUStart:o=.28,roofUEnd:c=.72}){const l=(f,d,g,x,p=0,m=1,M=e,v=n)=>{const _=[],C=[],b=[];for(let w=0;w<=M;w++){const y=w/M,P=he.lerp(f,d,y),N=he.lerp(s,t,P),U=Math.sin(P*Math.PI),F=i(P),V=r(P),B=a(P)*m;for(let q=0;q<=v;q++){const H=q/v,K=he.lerp(g,x,H)*Math.PI,ht=Math.cos(K),It=Math.sin(K),zt=Math.sign(ht)*Math.pow(Math.abs(ht),.44),$=Math.pow(It,.36),ut=zt*B*(1-.14*$),yt=F+$*(V-F)+p*(.4+.6*It)*Math.max(.25,U);_.push(ut,yt,N),C.push(y,H)}}const E=v+1;for(let w=0;w<M;w++)for(let y=0;y<v;y++){const P=w*E+y,N=(w+1)*E+y,U=(w+1)*E+(y+1),F=w*E+(y+1);b.push(P,F,N),b.push(N,F,U)}const A=new Ce;return A.setAttribute("position",new $t(_,3)),A.setAttribute("uv",new $t(C,2)),A.setIndex(b),A.computeVertexNormals(),A},h=l(0,1,0,1,0,1,e,n),u=l(o,c,.22,.78,.018,.99,16,16);return{glassGeo:h,roofGeo:u}}function Xr(s=.36,t=.29,e=!0,n=null,i=null){const r=vn(),a=n||r.rimMat,o=i||r.caliperMat,c=new ce,l=t*.5,h=s*.66,u=[new Q(h,-l*.84),new Q(s*.84,-l*1.02),new Q(s*.96,-l*.96),new Q(s,-l*.74),new Q(s*1.01,0),new Q(s,l*.74),new Q(s*.96,l*.96),new Q(s*.84,l*1.02),new Q(h,l*.84)],f=new zs(u,28);f.rotateZ(Math.PI/2);const d=new D(f,r.tireMat);d.castShadow=!0,c.add(d);const g=new D(new Bn(h,.022,10,24),a);g.rotation.y=Math.PI/2,g.position.x=e?-l*.78:l*.78,c.add(g);const x=new D(new Dt(h*.96,h*.96,t*.86,20),r.darkMetalMat);x.rotation.z=Math.PI/2,c.add(x);const p=new D(new Dt(s*.48,s*.48,.04,18),r.rotorMat);p.rotation.z=Math.PI/2,p.position.x=e?-.02:.02,c.add(p);const m=new D(new Bn(s*.42,.045,8,12,Math.PI*.42),o);m.rotation.y=Math.PI/2,m.rotation.x=.5,m.position.x=e?-.04:.04,c.add(m);const M=e?-l*.72:l*.72;for(let _=0;_<5;_++){const C=_/5*Math.PI*2,b=new D(new Dt(.018,.024,h*1.88,8),a);b.position.x=M,b.rotation.x=C,c.add(b)}const v=new D(new en(.075,12,10),r.chromeMat);return v.scale.set(.45,1,1),v.position.x=M,c.add(v),c}function Jo(s,t){const e=vn(),n=new ce,i=new D(new ot(.14,.06,.16),e.carbonMat);i.position.set(-s*.03,-.02,0),n.add(i);const r=new Re([new I(-s*.08,-.03,0),new I(s*.03,.01,.01),new I(s*.13,.055,.02)]),a=new D(new be(r,8,.024,8,!1),e.carbonMat);n.add(a);const o=new D(new en(.105,16,12),t);o.scale.set(1.25,.65,.92),o.position.set(s*.15,.06,.02),n.add(o);const c=new D(new Gr(.066,14),new lt({color:13689591,metalness:1,roughness:.05}));return c.scale.set(1.32,.7,1),c.position.set(s*.15,.06,.112),n.add(c),n}function xh(s,t,e){const n=new D(new Bn(s,t,10,22,Math.PI),e);return n.rotation.y=Math.PI/2,n}function Ml(s=null){const t=vn(),e=new ce,n=s?s.paintHex:12717864,i=s?s.rimHex:14476528,r=s?s.caliperHex:14228523,a=s?s.flameHex:55807,o=s?s.spoilerStyle:"gt",c=s?s.bodyStyle:"coupe",l=s&&s.finish||"metallic",h=s&&s.stripeHex||null,u=s?!!s.carbonRoof:!1,f=s&&s.underglowHex||null;let d=.14,g=.82,x=1,p=.04;l==="matte"?(d=.62,g=.25,x=.08,p=.55):l==="chrome"?(d=.06,g=.98,x=1,p=.02):l==="pearl"&&(d=.16,g=.38,x=1,p=.03);const m=new He({color:n,roughness:d,metalness:g,clearcoat:x,clearcoatRoughness:p,reflectivity:1}),M=new lt({color:i,roughness:.16,metalness:.92}),v=new lt({color:r,roughness:.28,metalness:.42});if(e.add(wn(2.85,5.25,.88)),f!==null){const X=new D(new ee(3.2,5.4),new _e({map:t.whiteGlowTex,color:f,transparent:!0,opacity:.34,blending:pe,depthWrite:!1}));X.rotation.x=-Math.PI/2,X.position.y=.032,e.add(X)}const _=c==="muscle"?.06:c==="prototype"?.07:c==="hyper"?.04:0,C=c==="prototype"?-.1:c==="hyper"||c==="roadster"?-.06:c==="muscle"?.04:0,b=c==="prototype"?4.76:c==="hyper"||c==="gt"?4.64:4.56,E=b*.5,A=E-2.28,w=b*.29,y=1.01+_,P=1.04+_*1.55,N=X=>{const rt=Te(0,c==="prototype"?.14:.11,X),tt=1-.08*Te(.88,1,X),bt=(.055+_*.55)*gn(X,.21,.08),pt=(.085+_*1.1)*gn(X,.79,.1),R=(c==="prototype"?-.065:-.035)*gn(X,.5,.12),S=(.85+_*.45+.14*rt+bt+pt+R)*tt,G=.22+.05*Te(.84,1,X),J=(c==="prototype"?.28:c==="hyper"?.32:.38)*Te(0,.24,X),nt=(c==="prototype"?.06:.035)*gn(X,.21,.08),j=.075*Te(.56,.86,X)-.04*Te(.92,1,X),Ct=(c==="prototype"?.4:c==="hyper"?.44:.48)+J+nt+j;return{bottomY:G,topY:Ct,halfW:S,crown:.035,tumble:.12,doorSculpt:(c==="prototype"?.055:.035)*gn(X,.5,.14)}},U=$o({length:b,uSegs:44,vSegs:32,profileFn:N}),F=new D(U,m);F.castShadow=!0,F.receiveShadow=!0,e.add(F);for(const[X,rt]of[[-(y+.02),-w],[y+.02,-w],[-(P+.02),w],[P+.02,w]]){const tt=xh(.41,.045,m);tt.position.set(X,.38,rt),e.add(tt)}const V=new Re([new I(-(.92+_),.02,.35),new I(-(.66+_*.5),.01,.04),new I(0,0,-.07),new I(.66+_*.5,.01,.04),new I(.92+_,.02,.35)]),B=new D(new be(V,24,.055,10,!1),t.carbonMat);B.scale.set(1,.52,1),B.position.set(0,.22,-(E-.04)),e.add(B);const q=new Re([new I(-.62,.36,-(E-.1)),new I(0,.36,-E),new I(.62,.36,-(E-.1))]),H=new D(new be(q,18,.085,8,!1),t.darkMetalMat);e.add(H);const st=new Re([new I(-(.84+_),.3,E-.13),new I(0,.3,E-.01),new I(.84+_,.3,E-.13)]),K=new D(new be(st,18,.09,8,!1),t.carbonMat);e.add(K);const ht=new D(new ot(.49,.25,.04),t.darkMetalMat);ht.position.set(0,.53,E+.015),e.add(ht);const It=new D(new ee(.45,.21),new lt({map:t.plateTex,roughness:.35,emissive:2501688}));if(It.position.set(0,.53,E+.038),e.add(It),o==="lip"){const X=new Re([new I(-.84,0,.06),new I(0,.04,-.02),new I(.84,0,.06)]),rt=new D(new be(X,18,.055,8,!1),t.carbonMat);rt.position.set(0,.9,2.04+A),e.add(rt)}else if(o!=="none"){const X=o==="tall"||o==="twin"?1.24:1.11,rt=(o==="tall"||o==="twin"?1.08:.96)+_,tt=new Re([new I(-rt,-.05,.04),new I(-rt*.54,0,.01),new I(0,.02,-.02),new I(rt*.54,0,.01),new I(rt,-.05,.04)]),bt=new be(tt,22,.075,8,!1);bt.scale(1,.3,1.95);const pt=new D(bt,t.carbonMat);if(pt.position.set(0,X,2+A),pt.castShadow=!0,e.add(pt),o==="twin"){const R=pt.clone();R.scale.set(.92,.85,.72),R.position.set(0,X+.14,2.06+A),e.add(R)}for(const R of[-.52,.52]){const S=new Re([new I(R,.85,1.88+A),new I(R,(.85+X)*.5,1.94+A),new I(R,X-.01,2+A)]),G=new D(new be(S,10,.028,8,!1),t.darkMetalMat);e.add(G)}}if(h!==null){const X=new lt({color:h,roughness:.25,metalness:.35});for(const rt of[-.19,.19]){const tt=new D(new ot(.11,.018,1.45),X);tt.position.set(rt,c==="prototype"?.78:.85,-1.35),tt.rotation.x=.14,e.add(tt)}}if(c==="prototype"){const X=new D(new ot(.05,.3,1.25),t.carbonMat);X.position.set(0,1.06,1.22),X.rotation.x=-.16,e.add(X)}for(const X of[-1,1]){const rt=Jo(X,m),tt=X>0?Math.PI*.68:Math.PI*1.32,bt=cn(b,N,.39,tt,.03);rt.position.copy(bt),e.add(rt)}const zt=new ce,{glassGeo:$,roofGeo:ut}=Ko({zStart:-1.04,zEnd:1.66,baseYFn:X=>.84+.05*Te(.5,1,X),peakYFn:X=>{const rt=Te(0,.34,X),tt=1-Te(.58,1,X);return .84+(.53+C)*rt*tt+.05*Math.sin(X*Math.PI)},halfWFn:X=>.78*Math.pow(Math.sin(X*Math.PI),.35)+.06,roofUStart:.27,roofUEnd:.68}),yt=new D($,t.glassMat);yt.castShadow=!0,zt.add(yt);const dt=new D(ut,u?t.carbonMat:m);dt.castShadow=!0,zt.add(dt),e.add(zt);const Lt=new lt({color:16777215,emissive:16774364,emissiveIntensity:5.5});for(const X of[-1,1]){const rt=cn(b,N,.032,X>0?Math.PI*.84:Math.PI*1.16,.015),tt=cn(b,N,.055,X>0?Math.PI*.72:Math.PI*1.28,.012),bt=cn(b,N,.105,X>0?Math.PI*.64:Math.PI*1.36,.012),pt=new Re([rt,tt,bt]),R=new D(new be(pt,14,.058,8,!1),t.darkMetalMat);R.position.y-=.012,R.position.z+=.018,e.add(R);const S=new D(new be(pt,14,.038,8,!1),Lt);e.add(S)}const Jt=new lt({color:16718130,emissive:16717358,emissiveIntensity:4}),Pt=new Re([new I(-(.86+_),.72,E-.22),new I(-(.56+_*.6),.75,E-.04),new I(0,.76,E+.01),new I(.56+_*.6,.75,E-.04),new I(.86+_,.72,E-.22)]),ne=new D(new be(Pt,24,.036,8,!1),Jt);e.add(ne);const at=[],it=new _e({color:a,transparent:!0,opacity:.86,blending:pe,depthWrite:!1}),L=new _e({color:16777215,transparent:!0,opacity:.95,blending:pe,depthWrite:!1});for(const X of[-.58,-.42,.42,.58]){const rt=new D(new Dt(.052,.052,.22,14),t.chromeMat);rt.rotation.x=Math.PI/2,rt.position.set(X,.3,E),e.add(rt)}for(const X of[-.5,.5]){const rt=new ce;rt.position.set(X,.3,E+.1);const tt=new D(new ns(.15,1.55,12),it);tt.rotation.x=Math.PI/2,tt.position.z=.75,rt.add(tt);const bt=new D(new ns(.075,.95,10),L);bt.rotation.x=Math.PI/2,bt.position.z=.45,rt.add(bt),rt.visible=!1,e.add(rt),at.push(rt)}const Rt=[];for(const[X,rt,tt,bt]of[[-y,.36,-w,!0],[y,.36,-w,!1],[-P,.36,w,!0],[P,.36,w,!1]]){const pt=Xr(.36,.29,bt,M,v);pt.position.set(X,rt,tt),e.add(pt),Rt.push(pt)}return e.userData={wheels:Rt,nitroFlames:at,tailMat:Jt},e}function yl(s=!0){const t=vn(),e=new ce,n=new He({map:t.policeLiveryTex,roughness:.15,metalness:.55,clearcoat:1,clearcoatRoughness:.04,reflectivity:1}),i=new He({color:15725562,roughness:.16,metalness:.28,clearcoat:1,clearcoatRoughness:.05}),r=new He({color:790552,roughness:.14,metalness:.72,clearcoat:1,clearcoatRoughness:.04});e.add(wn(2.95,5.45,.88));const a=4.72,o=B=>{const q=Te(0,.1,B),H=1-.06*Te(.89,1,B),st=.04*gn(B,.21,.08),K=.055*gn(B,.79,.09),ht=(.87+.13*q+st+K)*H,It=.25+.04*Te(.86,1,B),zt=.34*Te(0,.2,B),$=.05*Te(.4,.86,B)-.035*Te(.93,1,B),ut=.56+zt+$;return{bottomY:It,topY:ut,halfW:ht,crown:.032,tumble:.09,doorSculpt:.02*gn(B,.5,.16)}},c=$o({length:a,uSegs:52,vSegs:40,profileFn:o}),l=new D(c,n);l.castShadow=!0,l.receiveShadow=!0,e.add(l);for(const[B,q]of[[-1.01,-1.4],[1.01,-1.4],[-1.02,1.4],[1.02,1.4]]){const H=xh(.41,.042,r);H.position.set(B,.38,q),e.add(H)}const{glassGeo:h,roofGeo:u}=Ko({zStart:-1.12,zEnd:1.54,baseYFn:()=>.9,peakYFn:B=>{const q=Te(0,.28,B),H=1-Te(.68,1,B);return .9+.54*q*H+.04*Math.sin(B*Math.PI)},halfWFn:B=>.82*Math.pow(Math.sin(B*Math.PI),.3)+.06,roofUStart:.24,roofUEnd:.74}),f=new D(h,t.glassMat);f.castShadow=!0,e.add(f);const d=new D(u,i);d.castShadow=!0,e.add(d);for(const B of[-1,1]){const q=Jo(B,r),H=B>0?Math.PI*.68:Math.PI*1.32,st=cn(a,o,.39,H,.03);q.position.copy(st),e.add(q)}const g=new Re([new I(-.74,.68,-2.38),new I(0,.7,-2.48),new I(.74,.68,-2.38)]);e.add(new D(new be(g,16,.042,10,!1),t.darkMetalMat));const x=new Re([new I(-.74,.44,-2.38),new I(0,.44,-2.48),new I(.74,.44,-2.38)]);e.add(new D(new be(x,16,.042,10,!1),t.darkMetalMat));for(const B of[-.5,.5]){const q=new Re([new I(B,.32,-2.38),new I(B,.56,-2.46),new I(B,.8,-2.36)]);e.add(new D(new be(q,10,.046,10,!1),t.darkMetalMat))}const p=new Re([new I(-.62,.56,-2.3),new I(0,.56,-2.38),new I(.62,.56,-2.3)]);e.add(new D(new be(p,16,.095,8,!1),t.darkMetalMat));const m=new lt({color:16777215,emissive:15135743,emissiveIntensity:4.8});for(const B of[-1,1]){const q=cn(a,o,.028,B>0?Math.PI*.8:Math.PI*1.2,.014),H=cn(a,o,.05,B>0?Math.PI*.68:Math.PI*1.32,.012),st=cn(a,o,.092,B>0?Math.PI*.6:Math.PI*1.4,.012),K=new Re([q,H,st]),ht=new D(new be(K,12,.062,8,!1),t.darkMetalMat);ht.position.y-=.01,ht.position.z+=.016,e.add(ht),e.add(new D(new be(K,12,.042,8,!1),m))}const M=new D(new ee(.45,.21),new lt({map:t.copPlateTex,roughness:.4}));M.position.set(0,.55,2.38),e.add(M);const v=new Re([new I(-.82,.74,2.18),new I(0,.76,2.35),new I(.82,.74,2.18)]);e.add(new D(new be(v,20,.042,8,!1),new lt({color:16718384,emissive:13373472,emissiveIntensity:2.5})));const _=new lt({color:16719420,emissive:16716083,emissiveIntensity:6}),C=new lt({color:2001151,emissive:1144831,emissiveIntensity:6}),b=new D(new pi(.06,1.06,6,12),t.darkMetalMat);b.rotation.z=Math.PI/2,b.scale.set(.65,1,1.5),b.position.set(0,1.48,-.02),e.add(b);const E=new D(new pi(.065,.42,8,12),_);E.rotation.z=Math.PI/2,E.scale.set(.85,1,1.35),E.position.set(-.32,1.53,-.02),e.add(E);const A=new D(new pi(.065,.42,8,12),C);A.rotation.z=Math.PI/2,A.scale.set(.85,1,1.35),A.position.set(.32,1.53,-.02),e.add(A);const w=new D(new pi(.03,.14,4,8),_);w.rotation.z=Math.PI/2,w.position.set(-.24,.69,-2.5),e.add(w);const y=new D(new pi(.03,.14,4,8),C);y.rotation.z=Math.PI/2,y.position.set(.24,.69,-2.5),e.add(y);const P=new Oe(new Ue({map:t.redGlowTex,transparent:!0,blending:pe,depthWrite:!1}));P.scale.set(3.8,3.8,1),P.position.set(-.34,1.62,-.02),e.add(P);const N=new Oe(new Ue({map:t.blueGlowTex,transparent:!0,blending:pe,depthWrite:!1}));N.scale.set(3.8,3.8,1),N.position.set(.34,1.62,-.02),e.add(N);let U=null,F=null;s&&(U=new Ds(16718650,24,30,1.35),U.position.set(-.6,2.05,-.2),e.add(U),F=new Ds(1804031,24,30,1.35),F.position.set(.6,2.05,-.2),e.add(F));const V=[];for(const[B,q,H,st]of[[-.98,.36,-1.4,!0],[.98,.36,-1.4,!1],[-.99,.36,1.4,!0],[.99,.36,1.4,!1]]){const K=Xr(.36,.29,st);K.position.set(B,q,H),e.add(K),V.push(K)}return e.userData={wheels:V,redBeaconMat:_,blueBeaconMat:C,redGlow:P,blueGlow:N,redLight:U,blueLight:F},e}function xx(s){const t=vn(),e=new ce;let n=1.05,i=.82,r="an Obstacle";const a=[];if(s==="cone"){r="Traffic Cones",n=1.05,i=.72;const o=new He({color:16731648,roughness:.38,clearcoat:.4,emissive:2492672}),c=new lt({color:16251647,emissive:7042440,roughness:.2,metalness:.3}),l=new lt({color:1513501,roughness:.92}),h=[[-.68,.14],[.02,-.18],[.68,.12]];for(const[u,f]of h){const d=new ce;d.add(wn(.9,.9,.65));const g=new D(new Dt(.32,.36,.08,8),l);g.position.y=.04,d.add(g);const x=new D(new Dt(.048,.23,.92,16),o);x.position.y=.54,x.castShadow=!0,d.add(x);const p=new D(new Dt(.105,.145,.17,16),c);p.position.y=.68,d.add(p);const m=new D(new Dt(.165,.195,.12,16),c);m.position.y=.38,d.add(m),d.position.set(u,0,f),d.rotation.y=Math.random()*Math.PI,e.add(d)}}else if(s==="trash"){r="Roadside Trash",n=1.15,i=.86,e.add(wn(2.7,2.2,.72));const o=new He({color:1185053,roughness:.34,metalness:.12,clearcoat:.65,clearcoatRoughness:.35}),c=new lt({color:8095124,roughness:.36,metalness:.85}),l=new lt({color:10910024,roughness:.92}),h=new lt({color:13940354,roughness:.55}),u=new lt({color:8018232,roughness:.92}),f=new ce,d=new D(new Dt(.37,.31,.98,18),c);d.castShadow=!0,f.add(d);for(const v of[-.26,0,.26]){const _=new D(new Bn(.35,.02,8,18),c);_.rotation.x=Math.PI/2,_.position.y=v,f.add(_)}f.rotation.z=Math.PI/2-.1,f.rotation.y=.42,f.position.set(-.56,.36,.04),e.add(f);const g=new D(new Dt(.38,.38,.06,18),c);g.position.set(-.98,.04,.46),g.rotation.x=.14,e.add(g);for(const[v,_,C,b]of[[.12,.38,-.08,.44],[.64,.33,.2,.38],[.24,.72,.14,.3]]){const E=new D(new Wo(b,1),o);E.scale.set(1.18,.85,1.05),E.position.set(v,_,C),E.rotation.set(Math.random(),Math.random(),Math.random()),E.castShadow=!0,e.add(E);const A=new D(new ns(.11,.18,7),o);A.position.set(v,_+b*.78,C),A.rotation.x=Math.PI,e.add(A)}const x=new D(new ot(.68,.46,.56),l);x.position.set(.76,.23,-.34),x.rotation.y=-.38,x.castShadow=!0,e.add(x);const p=new D(new ot(.7,.02,.12),h);p.position.set(.76,.465,-.34),p.rotation.y=-.38,e.add(p);const m=new D(new ot(1.1,.06,.16),u);m.position.set(-.08,.04,.54),m.rotation.y=.25,e.add(m);const M=new lt({color:14475496,roughness:.9});for(let v=0;v<3;v++){const _=new D(new ee(.28,.22),M);_.rotation.x=-Math.PI/2,_.rotation.z=Math.random()*Math.PI,_.position.set((Math.random()-.5)*1.6,.03,.35+Math.random()*.45),e.add(_)}}else if(s==="low_stoplight"){r="a Low Stoplight",n=1.28,i=.76,e.add(wn(3,1.5,.65));const o=new lt({map:t.hazardTex,roughness:.48}),c=new lt({color:1382430,roughness:.45,metalness:.45}),l=new lt({color:14657052,roughness:.4,metalness:.25});for(const E of[-1.24,1.24]){const A=new D(new ot(.46,.38,.46),o);A.position.set(E,.19,0),e.add(A);const w=new D(new Dt(.095,.115,2.38,12),t.steelMat);w.position.set(E,1.2,0),w.castShadow=!0,e.add(w)}const h=new D(new ot(2.74,.22,.22),o);h.position.set(0,1.84,0),h.rotation.z=-.045,h.castShadow=!0,e.add(h);const u=new D(new ot(.76,.38,.05),new lt({map:t.lowSignTex,roughness:.35}));u.position.set(.76,1.62,.15),u.rotation.z=-.05,e.add(u);const f=new ce;f.position.set(-.14,1.26,.08),f.rotation.z=.04;const d=new D(new ot(.64,1.28,.06),c);d.position.z=-.14,f.add(d);const g=new D(new ot(.5,1.14,.34),l);f.add(g);const x=new D(new ot(.44,1.08,.38),c);f.add(x);const p=new lt({color:16720435,emissive:16715810,emissiveIntensity:6}),m=new lt({color:4862730,emissive:16752640,emissiveIntensity:.35}),M=new lt({color:667162,emissive:65382,emissiveIntensity:.12}),v=new Gr(.135,16),_=new Dt(.15,.15,.24,12,1,!0,-Math.PI*.5,Math.PI);for(const[E,A]of[[.32,p],[0,m],[-.32,M]]){const w=new D(v,A);w.position.set(0,E,.2),f.add(w);const y=new D(_,c);y.rotation.x=Math.PI/2,y.position.set(0,E+.01,.28),f.add(y)}const C=new Oe(new Ue({map:t.redGlowTex,transparent:!0,blending:pe,depthWrite:!1}));C.scale.set(2.4,2.4,1),C.position.set(0,.32,.35),f.add(C),e.add(f);const b=new D(new ee(3.2,3.2),new _e({map:t.redGlowTex,transparent:!0,opacity:.28,blending:pe,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.set(-.14,.03,.6),e.add(b),a.push({mat:p,sprite:C,kind:"red"})}else if(s==="barricade"){r="a Roadwork Barricade",n=1.24,i=.68,e.add(wn(2.8,1.4,.68));const o=new lt({map:t.orangeHazardTex,roughness:.42}),c=new lt({color:10193515,roughness:.95}),l=new D(new ot(2.42,.34,.1),o);l.position.set(0,.9,0),l.castShadow=!0,e.add(l);const h=new D(new ot(2.42,.24,.1),o);h.position.set(0,.46,0),e.add(h);for(const u of[-.96,.96]){const f=new D(new ot(.09,1.12,.09),t.steelMat);f.position.set(u,.54,-.22),f.rotation.x=.22,e.add(f);const d=new D(new ot(.09,1.12,.09),t.steelMat);d.position.set(u,.54,.22),d.rotation.x=-.22,e.add(d);const g=new D(new Hr(.24,1),c);g.scale.set(1.3,.52,.9),g.position.set(u,.11,0),e.add(g);const x=new lt({color:16758784,emissive:16754176,emissiveIntensity:5}),p=new D(new Dt(.11,.11,.18,12),x);p.position.set(u,1.16,0),e.add(p);const m=new Oe(new Ue({map:t.amberGlowTex,transparent:!0,blending:pe,depthWrite:!1}));m.scale.set(1.75,1.75,1),m.position.set(u,1.18,.1),e.add(m),a.push({mat:x,sprite:m,kind:"amber"})}}else{r="Construction Barrels",n=1.08,i=.74;const o=new He({color:16733440,roughness:.36,clearcoat:.45}),c=new lt({color:16054271,emissive:5594218,roughness:.22}),l=new lt({color:1382172,roughness:.92});for(const[h,u]of[[-.56,.1],[.56,-.1]]){const f=new ce;f.add(wn(1.15,1.15,.68));const d=new D(new Bn(.38,.09,10,18),l);d.rotation.x=Math.PI/2,d.position.y=.08,f.add(d);const g=new D(new Dt(.31,.35,1.04,16),o);g.position.y=.56,g.castShadow=!0,f.add(g);const x=new D(new Dt(.328,.335,.16,16),c);x.position.y=.78,f.add(x);const p=new D(new Dt(.34,.348,.16,16),c);p.position.y=.44,f.add(p),f.position.set(h,0,u),e.add(f)}}return e.userData={type:s,label:r,halfWidth:n,halfDepth:i,flashParts:a,nearMissed:!1,hit:!1,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0},e}function _x(){const s=vn();s.coinBodyGeo||(s.coinBodyGeo=new Dt(.46,.46,.11,18),s.coinBodyGeo.rotateX(Math.PI/2),s.coinRimGeo=new Bn(.44,.055,8,18),s.coinEmblemGeo=new Xo(.16,0),s.coinEmblemGeo.scale(.85,1.15,.45),s.coinGoldMat=new He({color:16762916,emissive:7029760,emissiveIntensity:.45,roughness:.14,metalness:.94,clearcoat:1,clearcoatRoughness:.06}),s.coinRimMat=new lt({color:16770168,emissive:5584384,roughness:.18,metalness:.96}));const t=new ce,e=new D(s.coinBodyGeo,s.coinGoldMat);t.add(e);const n=new D(s.coinRimGeo,s.coinRimMat);t.add(n);const i=new D(s.coinEmblemGeo,s.coinRimMat);return t.add(i),t}function vx(){const s=vn(),t=new ce,e=new lt({color:4476473,roughness:.72,metalness:.32}),n=new lt({color:2896678,roughness:.78,metalness:.36}),i=new lt({color:1711136,roughness:.92,metalness:.25}),r=new lt({map:s.armyDecalTex,roughness:.6}),a=new lt({color:16773320,emissive:16767112,emissiveIntensity:4.5}),o=new lt({color:16720435,emissive:16719411,emissiveIntensity:3.5});t.add(wn(4.1,6.6,.92));const c=[];for(const E of[-1,1]){const A=E*1.38,w=new D(new ot(.66,.88,5.45),i);w.position.set(A,.48,0),w.castShadow=!0,t.add(w);for(const N of[-2.68,2.68]){const U=new D(new Dt(.42,.42,.68,12),n);U.rotation.z=Math.PI/2,U.position.set(A,.56,N),t.add(U),c.push(U)}for(let N=0;N<6;N++){const U=-2+N*.8,F=new D(new Dt(.32,.32,.7,12),n);F.rotation.z=Math.PI/2,F.position.set(A,.34,U),t.add(F),c.push(F)}const y=new D(new ot(.14,.56,5.35),e);y.position.set(E*1.72,.76,0),y.castShadow=!0,t.add(y);const P=new D(new ee(1.85,.46),r);P.rotation.y=E>0?Math.PI/2:-Math.PI/2,P.position.set(E*1.8,.78,0),t.add(P)}const l=new D(new ot(2.38,.78,5.3),e);l.position.set(0,.92,.05),l.castShadow=!0,l.receiveShadow=!0,t.add(l);const h=new D(new ot(2.34,.52,1.35),e);h.position.set(0,.88,-2.55),h.rotation.x=.48,h.castShadow=!0,t.add(h);const u=new D(new ot(2.1,.14,1.55),n);u.position.set(0,1.35,1.78),t.add(u);for(const E of[-.95,.95]){const A=new D(new ot(.28,.18,.22),n);A.position.set(E,1.15,-2.55),t.add(A);const w=new D(new ot(.2,.11,.04),a);w.position.set(E,1.15,-2.66),t.add(w)}const f=new ce;f.position.set(0,1.36,-.15);const d=new D(new ot(2.26,.72,2.75),e);d.position.set(0,.36,.22),d.castShadow=!0,f.add(d);const g=new D(new ot(1.15,.68,1.35),e);g.position.set(-.56,.35,-1.25),g.rotation.y=.32,f.add(g);const x=new D(new ot(1.15,.68,1.35),e);x.position.set(.56,.35,-1.25),x.rotation.y=-.32,f.add(x);const p=new D(new ot(2,.44,.95),n);p.position.set(0,.44,1.95),f.add(p);for(const E of[-.85,.85]){const A=new D(new Dt(.014,.024,2.1,6),s.darkMetalMat);A.position.set(E,1.65,1.85),A.rotation.x=.14,f.add(A)}const m=new D(new Dt(.42,.46,.22,12),n);m.position.set(.54,.82,.35),f.add(m);const M=new D(new ot(.32,.24,.34),n);M.position.set(-.62,.82,-.58),f.add(M);const v=new D(new ot(.22,.12,.04),o);v.position.set(-.62,.82,-.76),f.add(v);const _=new D(new ot(.64,.42,.65),n);_.position.set(0,.38,-1.62),f.add(_);const C=new D(new Dt(.085,.11,4.35,14),n);C.rotation.x=Math.PI/2,C.position.set(0,.4,-3.75),C.castShadow=!0,f.add(C);const b=new D(new Dt(.15,.15,.72,14),e);return b.rotation.x=Math.PI/2,b.position.set(0,.4,-3.35),f.add(b),t.add(f),t.userData={wheels:c,turret:f},t}function Mx(){const s=vn(),t=new ce,e=new He({color:1449259,roughness:.24,metalness:.62,clearcoat:.9}),n=new lt({color:15397112,roughness:.32,metalness:.2}),i=new D(new en(1.55,22,16),e);i.scale.set(.92,.88,2.35),t.add(i);const r=new D(new ot(2.88,.22,3.6),n);r.position.set(0,-.15,.1),t.add(r);const a=new D(new en(1.38,18,14),s.glassMat);a.scale.set(.92,.78,1.38),a.position.set(0,.18,-1.65),t.add(a);const o=new D(new ot(1.45,.65,2.85),e);o.position.set(0,1.32,.35),t.add(o);const c=new D(new Dt(.18,.48,6.2,12),e);c.rotation.x=Math.PI/2,c.position.set(0,.38,5.4),t.add(c);const l=new D(new ot(.14,1.85,1.15),e);l.position.set(0,1.05,8.2),l.rotation.x=.28,t.add(l);const h=new D(new ot(2.4,.1,.55),e);h.position.set(0,.42,6.6),t.add(h);for(const w of[-1,1]){const y=new D(new Dt(.06,.06,4.4,8),s.steelMat);y.rotation.x=Math.PI/2,y.position.set(w*1.45,-1.65,-.2),t.add(y);for(const P of[-1.2,1.1]){const N=new D(new Dt(.045,.045,1.15,6),s.steelMat);N.position.set(w*1.18,-1.15,P),N.rotation.z=w*.46,t.add(N)}}const u=new ce;u.position.set(0,2.02,.15);const f=new D(new Dt(.12,.18,.72,10),s.steelMat);f.position.y=-.22,u.add(f);const d=new lt({color:1974826,roughness:.45,metalness:.55});for(let w=0;w<4;w++){const y=new D(new ot(.32,.04,11.4),d);y.rotation.y=w/4*Math.PI*2,u.add(y)}const g=new D(new qi(.6,5.7,28),new _e({color:9347773,transparent:!0,opacity:.18,side:Ge,depthWrite:!1}));g.rotation.x=-Math.PI/2,u.add(g),t.add(u);const x=new ce;x.position.set(.22,1.32,8.35);for(let w=0;w<2;w++){const y=new D(new ot(.04,1.65,.16),d);y.rotation.x=w*(Math.PI/2),x.add(y)}t.add(x);const p=new lt({color:16719420,emissive:16716083,emissiveIntensity:6}),m=new lt({color:2001151,emissive:1144831,emissiveIntensity:6}),M=new Oe(new Ue({map:s.redGlowTex,transparent:!0,blending:pe,depthWrite:!1}));M.scale.set(4.5,4.5,1),M.position.set(-1.35,-.65,-.4),t.add(M);const v=new Oe(new Ue({map:s.blueGlowTex,transparent:!0,blending:pe,depthWrite:!1}));v.scale.set(4.5,4.5,1),v.position.set(1.35,-.65,-.4),t.add(v);const _=new ce;_.position.set(0,-1.25,-1.9);const C=new D(new en(.26,10,10),new _e({color:16777215}));_.add(C);const b=new ns(4.8,24,18,1,!0);b.translate(0,-12,0),b.rotateX(Math.PI/2);const E=new D(b,new _e({color:15004927,transparent:!0,opacity:.13,side:Ge,blending:pe,depthWrite:!1}));_.add(E),t.add(_);const A=new D(new ee(11.5,11.5),new _e({map:s.whiteGlowTex,color:14676735,transparent:!0,opacity:.34,blending:pe,depthWrite:!1}));return A.rotation.x=-Math.PI/2,A.position.y=.045,A.visible=!1,t.userData={mainRotor:u,tailRotor:x,searchHub:_,groundSpot:A,redBeaconMat:p,blueBeaconMat:m,redGlow:M,blueGlow:v},t}function yx(){const s=vn(),t=new ce,e=new He({color:856086,roughness:.42,metalness:.48,clearcoat:.35}),n=new lt({map:s.fbiDecalTex,roughness:.35,metalness:.35});t.add(wn(3.1,5.7,.9));const i=5.05,r=b=>{const E=Te(0,.09,b),A=1-.04*Te(.92,1,b),w=.045*gn(b,.2,.08),y=.05*gn(b,.78,.09),P=(.94+.11*E+w+y)*A,N=.34,F=.78+.34*Te(0,.16,b);return{bottomY:N,topY:F,halfW:P,crown:.025,tumble:.06,doorSculpt:.015*gn(b,.5,.16)}},a=new D($o({length:i,uSegs:44,vSegs:32,profileFn:r}),e);a.castShadow=!0,a.receiveShadow=!0,t.add(a);const{glassGeo:o,roofGeo:c}=Ko({zStart:-1.05,zEnd:2.3,baseYFn:()=>1.08,peakYFn:b=>{const E=Te(0,.22,b),A=1-Te(.86,1,b);return 1.08+.74*E*A+.03*Math.sin(b*Math.PI)},halfWFn:b=>.93*Math.pow(Math.sin(b*Math.PI),.22)+.05,roofUStart:.18,roofUEnd:.9});t.add(new D(o,s.glassMat));const l=new D(c,e);l.castShadow=!0,t.add(l);for(const b of[-1,1]){const E=Jo(b,e);E.position.copy(cn(i,r,.36,b>0?Math.PI*.68:Math.PI*1.32,.03)),t.add(E);const A=new Re([cn(i,r,.028,b>0?Math.PI*.8:Math.PI*1.2,.012),cn(i,r,.052,b>0?Math.PI*.68:Math.PI*1.32,.01),cn(i,r,.09,b>0?Math.PI*.6:Math.PI*1.4,.01)]);t.add(new D(new be(A,10,.044,8,!1),new lt({color:16777215,emissive:15135743,emissiveIntensity:4.8})));const w=new D(new ee(1.55,.48),n);w.rotation.y=b>0?Math.PI/2:-Math.PI/2,w.position.set(b*1.045,.82,.1),t.add(w)}const h=new D(new ot(1.52,.42,.16),s.darkMetalMat);h.position.set(0,.72,-2.56),t.add(h);const u=new D(new ee(1.15,.36),n);u.position.set(0,.88,2.54),t.add(u);const f=new lt({color:16719420,emissive:16716083,emissiveIntensity:6}),d=new lt({color:2001151,emissive:1144831,emissiveIntensity:6}),g=new D(new ot(.46,.07,.1),f);g.position.set(-.34,1.72,-.58),t.add(g);const x=new D(new ot(.46,.07,.1),d);x.position.set(.34,1.72,-.58),t.add(x);const p=new D(new ot(.24,.08,.08),f);p.position.set(-.32,.84,-2.58),t.add(p);const m=new D(new ot(.24,.08,.08),d);m.position.set(.32,.84,-2.58),t.add(m);const M=new Oe(new Ue({map:s.redGlowTex,transparent:!0,blending:pe,depthWrite:!1}));M.scale.set(3.4,3.4,1),M.position.set(-.36,1.82,-.62),t.add(M);const v=new Oe(new Ue({map:s.blueGlowTex,transparent:!0,blending:pe,depthWrite:!1}));v.scale.set(3.4,3.4,1),v.position.set(.36,1.82,-.62),t.add(v);const _=new lt({color:2238258,roughness:.25,metalness:.85}),C=[];for(const[b,E,A]of[[-1.05,-1.52,!0],[1.05,-1.52,!1],[-1.06,1.48,!0],[1.06,1.48,!1]]){const w=Xr(.42,.32,A,_,s.caliperMat);w.position.set(b,.42,E),t.add(w),C.push(w)}return t.userData={wheels:C,redBeaconMat:f,blueBeaconMat:d,redGlow:M,blueGlow:v},t}function wx(){const s=vn(),t=new ce,e=new lt({color:1252659,roughness:.56,metalness:.42}),n=new lt({map:s.swatDecalTex,roughness:.4}),i=new lt({color:16777215,emissive:15135743,emissiveIntensity:4.8});t.add(wn(3.4,6.2,.92));const r=new D(new ot(2.38,1.72,4.35),e);r.position.set(0,1.38,.52),r.castShadow=!0,r.receiveShadow=!0,t.add(r);const a=new D(new ot(2.22,.96,1.55),e);a.position.set(0,.98,-2.18),a.castShadow=!0,t.add(a);const o=new D(new ot(2.04,.52,.14),s.glassMat);o.position.set(0,1.78,-1.68),o.rotation.x=-.22,t.add(o);const c=new D(new ot(2.44,.44,.36),s.darkMetalMat);c.position.set(0,.64,-2.98),t.add(c);for(const M of[-.84,.84]){const v=new D(new ot(.32,.18,.06),i);v.position.set(M,1.04,-2.97),t.add(v)}for(const M of[-1,1]){const v=new D(new ee(2.1,.68),n);v.rotation.y=M>0?Math.PI/2:-Math.PI/2,v.position.set(M*1.2,1.35,.65),t.add(v)}const l=new D(new Dt(.48,.54,.24,12),s.darkMetalMat);l.position.set(0,2.34,.45),t.add(l);const h=new lt({color:16719420,emissive:16716083,emissiveIntensity:6}),u=new lt({color:2001151,emissive:1144831,emissiveIntensity:6}),f=new D(new ot(.62,.14,.24),h);f.position.set(-.46,2.32,-1.12),t.add(f);const d=new D(new ot(.62,.14,.24),u);d.position.set(.46,2.32,-1.12),t.add(d);const g=new Oe(new Ue({map:s.redGlowTex,transparent:!0,blending:pe,depthWrite:!1}));g.scale.set(3.8,3.8,1),g.position.set(-.46,2.42,-1.12),t.add(g);const x=new Oe(new Ue({map:s.blueGlowTex,transparent:!0,blending:pe,depthWrite:!1}));x.scale.set(3.8,3.8,1),x.position.set(.46,2.42,-1.12),t.add(x);const p=new lt({color:2501944,roughness:.35,metalness:.78}),m=[];for(const[M,v,_]of[[-1.24,-1.85,!0],[1.24,-1.85,!1],[-1.24,1.55,!0],[1.24,1.55,!1]]){const C=Xr(.48,.36,_,p,s.caliperMat);C.position.set(M,.48,v),t.add(C),m.push(C)}return t.userData={wheels:m,redBeaconMat:h,blueBeaconMat:u,redGlow:g,blueGlow:x},t}const ci=[-4.65,-1.55,1.55,4.65],li=6.1,wl=["cone","trash","low_stoplight","barricade","barrel"],Sx=[.26,.24,.27,.13,.1],Qe=[{fx:0,fz:-1,rx:1,rz:0,yaw:0,axis:"ns"},{fx:1,fz:0,rx:0,rz:1,yaw:-Math.PI*.5,axis:"ew"},{fx:0,fz:1,rx:-1,rz:0,yaw:-Math.PI,axis:"ns"},{fx:-1,fz:0,rx:0,rz:-1,yaw:Math.PI*.5,axis:"ew"}];function bx(){const s=Math.random();let t=0;for(let e=0;e<wl.length;e++)if(t+=Sx[e],s<=t)return wl[e];return"cone"}function Mn(s,t){let e=(t-s)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}class Tx{constructor(t,e={}){this.canvas=t,this.callbacks=e,this.sound=new px,this.state="title",this.keys={left:!1,right:!1,up:!1,down:!1,nitro:!1},this.baseSpeed=35,this.speed=35,this.distance=0,this.score=0,this.bestScore=0,this.totalCoins=0,this.ownedCars=["crimson_gt"],this.selectedCarId="crimson_gt",this._loadProgress(),this.runCoins=0,this.coinStreak=0,this.coinStreakTimer=0,this.topSpeedMph=0,this.hudAccum=0,this.nitro=100,this.nitroActive=!1,this.headingIdx=0,this.roadGridIdx=2,this.laneX=ci[1],this.worldX=oi(2)+this.laneX,this.worldZ=42,this.laneVX=0,this.carYaw=0,this.playerRoll=0,this.playerPitch=0,this.playerSpinVel=0,this.cameraYaw=0,this.queuedTurn=0,this.turning=null,this.lastTurnInterKey="",this.copDistance=16,this.wantedLevel=1,this.sirenClock=0,this.playerTrail=[],this.lastTrailX=0,this.lastTrailZ=0,this.bustTimer=0,this.bustedReason="",this.shakeIntensity=0,this.crashOnFire=!1,this.obstacles=[],this.coins=[],this.smokeTimer=0,this.scrapeTimer=0,this.spawnDistAccum=0,this.coinSpawnAccum=0,this.garageOpen=!1,this.garageLoopDist=28,this.spectateActive=!1,this.spectateHudAccum=0,this.spectate={x:0,y:22,z:56,yaw:0,pitch:-.32,speed:44,keys:{forward:!1,back:!1,left:!1,right:!1,up:!1,down:!1,fast:!1,lookLeft:!1,lookRight:!1,lookUp:!1,lookDown:!1}},this._initRenderer(),this._initScene(),this.fx=new gx(this.scene),this.city=new dx(this.scene),this._initVehicles(),this.clock=new Ju,this._boundResize=()=>this._onResize(),window.addEventListener("resize",this._boundResize),this._loop=()=>{this._animId=requestAnimationFrame(this._loop);const n=Math.min(this.clock.getDelta(),.05);this._update(n),this._render()},this._loop()}_initRenderer(){this.renderer=new Ug({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rl,this.renderer.toneMapping=Il,this.renderer.toneMappingExposure=1.15}_initScene(){this.scene=new cu;const t=Fg(),e=new yo(this.renderer);e.compileEquirectangularShader();const n=e.fromEquirectangular(t);this.scene.environment=n.texture,this.scene.environmentIntensity=1.35,e.dispose(),this.skyDome=new D(new en(280,32,24),new _e({map:t,side:Ze,fog:!1})),this.skyDome.rotation.y=Math.PI/2,this.scene.add(this.skyDome),this.scene.fog=new ko(3551040,.0086),this.camera=new tn(62,window.innerWidth/window.innerHeight,.1,300),this.hemiLight=new qu(10139880,3877930,1.12),this.scene.add(this.hemiLight),this.sunLight=new Xc(16758132,2.35),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=120,this.sunLight.shadow.camera.left=-16,this.sunLight.shadow.camera.right=16,this.sunLight.shadow.camera.top=16,this.sunLight.shadow.camera.bottom=-16,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.03,this.sunLight.shadow.radius=2.5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Xc(8168150,.72),this.rimLight.position.set(18,16,32),this.scene.add(this.rimLight)}_loadProgress(){try{this.bestScore=Number(localStorage.getItem("highway_pursuit_best")||0),this.totalCoins=Math.max(0,Number(localStorage.getItem("highway_pursuit_coins")||0));const t=JSON.parse(localStorage.getItem("highway_pursuit_owned")||'["crimson_gt"]');Array.isArray(t)&&t.length>0&&(this.ownedCars=Array.from(new Set(["crimson_gt",...t])));const e=localStorage.getItem("highway_pursuit_car")||"crimson_gt";this.ownedCars.includes(e)&&(this.selectedCarId=e)}catch{}}_saveProgress(){try{localStorage.setItem("highway_pursuit_best",String(this.bestScore)),localStorage.setItem("highway_pursuit_coins",String(this.totalCoins)),localStorage.setItem("highway_pursuit_owned",JSON.stringify(this.ownedCars)),localStorage.setItem("highway_pursuit_car",this.selectedCarId)}catch{}}getGarageState(){return{coins:this.totalCoins,ownedCars:[...this.ownedCars],selectedCarId:this.selectedCarId,catalog:So}}setGarageOpen(t){if(this.garageOpen=t,t){this.spectateActive&&this.setSpectateMode(!1),this.fx.clear(),this.crashOnFire=!1;for(const r of this.obstacles)this.scene.remove(r);this.obstacles=[];for(const r of this.coins)this.scene.remove(r);this.coins=[],this.garageLoopDist=28,this.headingIdx=0,this.roadGridIdx=2,this.laneX=0,this.playerRoll=0,this.playerPitch=0,this.playerSpinVel=0;const e=this._sampleFountainRoadLoop(this.garageLoopDist,0);this.worldX=e.x,this.worldZ=e.z,this.carYaw=e.yaw,this.cameraYaw=e.yaw,this._swapPlayerCarMesh(this.selectedCarId),this.playerCar.position.set(e.x,0,e.z),this.playerCar.rotation.set(0,e.yaw,e.roll),this.copLead.visible=!0,this.copWing.visible=!0,this._hideEscalationUnits();const n=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,-2),i=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,2);this.copLead.position.set(n.x,0,n.z),this.copLead.rotation.set(0,n.yaw,n.roll),this.copWing.position.set(i.x,0,i.z),this.copWing.rotation.set(0,i.yaw,i.roll)}else this.copLead.visible=!0,this.copWing.visible=!0,this._swapPlayerCarMesh(this.selectedCarId)}setSpectateMode(t){this.spectateActive=t;for(const e of Object.keys(this.spectate.keys))this.spectate.keys[e]=!1;if(t){const e=this.camera.position.x,n=Math.max(8,this.camera.position.y+4),i=this.camera.position.z;this.spectate.x=Number.isFinite(e)?e:0,this.spectate.y=Number.isFinite(n)?n:24,this.spectate.z=Number.isFinite(i)?i:58;const r=this.state==="playing"||this.state==="gameover"?this.worldX:0,a=this.state==="playing"||this.state==="gameover"?2:6,o=this.state==="playing"||this.state==="gameover"?this.worldZ:0,c=r-this.spectate.x,l=a-this.spectate.y,h=o-this.spectate.z,u=Math.hypot(c,h)||1;this.spectate.yaw=Math.atan2(-c,-h),this.spectate.pitch=he.clamp(Math.atan2(l,u),-1.48,1.48),this.camera.far=950,this.camera.fov=68,this.camera.updateProjectionMatrix(),this.scene.fog.density=.0022,this.sound.update(.016,{active:!1,speedRatio:0,copCloseness:0,steerIntensity:0,nitroActive:!1,busted:!1})}else this.camera.far=300,this.camera.fov=64,this.camera.updateProjectionMatrix(),this.scene.fog.density=.0086}setSpectateKey(t,e){t in this.spectate.keys&&(this.spectate.keys[t]=e)}rotateSpectateCamera(t,e){this.spectateActive&&(this.spectate.yaw+=t,this.spectate.pitch=he.clamp(this.spectate.pitch+e,-1.52,1.52))}adjustSpectateSpeed(t){this.spectate.speed=he.clamp(this.spectate.speed+t,8,180)}teleportSpectate(t,e,n,i=0,r=-.35){this.spectate.x=t,this.spectate.y=e,this.spectate.z=n,this.spectate.yaw=i,this.spectate.pitch=r}previewCar(t){this._swapPlayerCarMesh(t)}buyOrEquipCar(t){const e=_s(t);return e?this.ownedCars.includes(e.id)?(this.selectedCarId=e.id,this._swapPlayerCarMesh(e.id),this._saveProgress(),this.sound.init(),this.sound.playCoin(3),{ok:!0,action:"equipped",state:this.getGarageState()}):this.totalCoins<e.price?{ok:!1,reason:"Not enough coins",state:this.getGarageState()}:(this.totalCoins-=e.price,this.ownedCars.push(e.id),this.selectedCarId=e.id,this._swapPlayerCarMesh(e.id),this._saveProgress(),this.sound.init(),this.sound.playCoin(6),{ok:!0,action:"bought",state:this.getGarageState()}):{ok:!1}}_swapPlayerCarMesh(t){const e=_s(t),n=this.playerCar?this.playerCar.position.clone():new I(this.worldX,0,this.worldZ),i=this.playerCar?this.playerCar.rotation.clone():new _n(0,this.carYaw,0);this.playerCar&&this.scene.remove(this.playerCar),this.playerCar=Ml(e),this.playerCar.position.copy(n),this.playerCar.rotation.copy(i),this.scene.add(this.playerCar)}_initVehicles(){this.playerCar=Ml(_s(this.selectedCarId)),this.playerCar.position.set(this.worldX,0,this.worldZ),this.scene.add(this.playerCar),this.copLead=yl(!0),this.copLead.position.set(this.worldX-2.3,0,this.worldZ+5.6),this.scene.add(this.copLead),this.copWing=yl(!1),this.copWing.position.set(this.worldX+2.3,0,this.worldZ+5.6),this.scene.add(this.copWing),this.tankUnit=vx(),this.tankUnit.visible=!1,this.scene.add(this.tankUnit),this.heliUnit=Mx(),this.heliUnit.visible=!1,this.scene.add(this.heliUnit),this.heliSpot=this.heliUnit.userData.groundSpot,this.scene.add(this.heliSpot),this.fbiUnit=yx(),this.fbiUnit.visible=!1,this.scene.add(this.fbiUnit),this.swatUnit=wx(),this.swatUnit.visible=!1,this.scene.add(this.swatUnit)}_hideEscalationUnits(){this.tankUnit&&(this.tankUnit.visible=!1),this.heliUnit&&(this.heliUnit.visible=!1),this.heliSpot&&(this.heliSpot.visible=!1),this.fbiUnit&&(this.fbiUnit.visible=!1),this.swatUnit&&(this.swatUnit.visible=!1)}setInput(t,e){t in this.keys&&(this.keys[t]=e)}queueTurn(t){this.state!=="playing"||this.turning||(this.queuedTurn=this.queuedTurn===t?0:t)}toggleSound(){this.sound.init();const t=!this.sound.enabled;return this.sound.setEnabled(t),t}startGame(){this.sound.init(),this.garageOpen=!1,this._swapPlayerCarMesh(this.selectedCarId);for(const e of this.obstacles)this.scene.remove(e);this.obstacles=[];for(const e of this.coins)this.scene.remove(e);this.coins=[],this.fx.clear(),this.crashOnFire=!1;const t=_s(this.selectedCarId).perf;this.state="playing",this.baseSpeed=35*t.speedMult,this.speed=this.baseSpeed,this.distance=0,this.score=0,this.runCoins=0,this.coinStreak=0,this.coinStreakTimer=0,this.topSpeedMph=0,this.hudAccum=0,this.nitro=100,this.nitroActive=!1,this.headingIdx=0,this.roadGridIdx=2,this.laneX=ci[1],this.laneVX=0,this.worldX=oi(2)+this.laneX,this.worldZ=44,this.carYaw=0,this.cameraYaw=0,this.playerRoll=0,this.playerPitch=0,this.playerSpinVel=0,this.queuedTurn=0,this.turning=null,this.lastTurnInterKey="",this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,0,0),this.copDistance=17,this.wantedLevel=1,this._hideEscalationUnits(),this.copLead.visible=!0,this.copWing.visible=!0,this.copLead.position.set(this.worldX-2.3,0,this.worldZ+5.8),this.copLead.rotation.set(0,0,0),this.copWing.position.set(this.worldX+2.3,0,this.worldZ+5.8),this.copWing.rotation.set(0,0,0),this.playerTrail=[];for(let e=24;e>=0;e-=2)this.playerTrail.push({x:this.worldX,z:this.worldZ+e,yaw:0});this.lastTrailX=this.worldX,this.lastTrailZ=this.worldZ,this.bustTimer=0,this.bustedReason="",this.shakeIntensity=0,this.spawnDistAccum=0,this.coinSpawnAccum=0,this._spawnCoinRowAhead(26,4),this._spawnObstacleAhead(58,1,"cone"),this._spawnObstacleAhead(132,1,"low_stoplight"),this._spawnCoinRowAhead(116,4),this._spawnObstacleAhead(172,1,"trash"),this.callbacks.onStateChange&&this.callbacks.onStateChange("playing")}_isInsideMap(t,e){return t>=-166&&t<=166&&e>=-166&&e<=166}_isNearAnyIntersection(t){for(let e=0;e<qe.length;e++)if(Math.abs(t-qe[e])<16.5)return!0;return!1}_spawnCoinRowAhead(t=110,e=4){const n=Qe[this.headingIdx],i=oi(this.roadGridIdx),r=n.axis==="ns"?i:this.worldX,a=n.axis==="ew"?i:this.worldZ,o=[0,1,2,3];for(let l=o.length-1;l>0;l--){const h=Math.floor(Math.random()*(l+1));[o[l],o[h]]=[o[h],o[l]]}let c=ci[o[0]];for(const l of o){const h=ci[l],u=r+n.fx*(t+8)+n.rx*h,f=a+n.fz*(t+8)+n.rz*h;if(!this.obstacles.some(g=>{const x=g.position.x-u,p=g.position.z-f;return x*x+p*p<256})){c=h;break}}for(let l=0;l<e;l++){const h=t+l*5.2,u=r+n.fx*h+n.rx*c,f=a+n.fz*h+n.rz*c;if(!this._isInsideMap(u,f)||this.obstacles.some(x=>{const p=x.position.x-u,m=x.position.z-f;return p*p+m*m<2.8*2.8}))continue;const g=_x();g.position.set(u,.85,f),g.rotation.y=l*.4,g.userData={headingIdx:this.headingIdx,phase:l*.65},this.scene.add(g),this.coins.push(g)}}_spawnObstacleAhead(t=128,e=null,n=null){const i=Qe[this.headingIdx],r=oi(this.roadGridIdx),a=i.axis==="ns"?r:this.worldX,o=i.axis==="ew"?r:this.worldZ,c=a+i.fx*t,l=o+i.fz*t;if(!this._isInsideMap(c,l))return;const h=i.axis==="ns"?l:c;if(this._isNearAnyIntersection(h))return;const u=Math.min(1,this.distance/2600);let f=e;if(f===null){const x=Math.random();u<.25?f=x<.65?1:2:u<.65?f=x<.3?1:x<.84?2:3:f=x<.2?1:x<.68?2:3}const d=[0,1,2,3];for(let x=d.length-1;x>0;x--){const p=Math.floor(Math.random()*(x+1));[d[x],d[p]]=[d[p],d[x]]}const g=d.slice(0,Math.min(f,3));for(let x=0;x<g.length;x++){const p=ci[g[x]],m=n&&x===0?n:bx(),M=xx(m),v=x===0?0:(Math.random()-.5)*3.2;M.position.set(c+i.rx*p+i.fx*v,0,l+i.rz*p+i.fz*v),M.rotation.y=i.yaw,M.userData.headingIdx=this.headingIdx,this.scene.add(M),this.obstacles.push(M)}}_triggerBust(t,e=null){if(this.state!=="playing")return;this.state="busting",this.bustTimer=0,this.bustedReason=t,this.shakeIntensity=e?1.15:.65,this.nitroActive=!1,this.turning=null,this.queuedTurn=0,this.playerSpinVel=(Math.random()>.5?1:-1)*4.2,this.sound.playCrashAndBusted();const n=Qe[this.headingIdx];if(e){this.crashOnFire=!0;const i=(this.worldX+e.position.x)*.5,r=(this.worldZ+e.position.z)*.5;this.fx.spawnExplosion(i,.55,r,this.speed),e.userData.hit=!0;const a=Math.random()>.5?1:-1;e.userData.vx=n.fx*(18+Math.random()*10)+n.rx*a*(7+Math.random()*6),e.userData.vy=11+Math.random()*6,e.userData.vz=n.fz*(18+Math.random()*10)+n.rz*a*(7+Math.random()*6),e.userData.rx=(Math.random()-.5)*16,e.userData.ry=(Math.random()-.5)*16,e.userData.rz=(Math.random()-.5)*16}else this.crashOnFire=!1,this.fx.spawnSparks(this.worldX,.7,this.worldZ,42,{speedMin:5,speedMax:14,upMin:2,upMax:7,biasZ:0})}_resolveCarCollisions(t=!0){const e=[{mesh:this.copLead,r:1.18,half:1.15},{mesh:this.copWing,r:1.18,half:1.15}];this.tankUnit&&this.tankUnit.visible&&e.push({mesh:this.tankUnit,r:1.58,half:1.65}),this.fbiUnit&&this.fbiUnit.visible&&e.push({mesh:this.fbiUnit,r:1.22,half:1.32}),this.swatUnit&&this.swatUnit.visible&&e.push({mesh:this.swatUnit,r:1.3,half:1.48});const n=(i,r=1.22,a=1.15)=>{const o=-Math.sin(i.rotation.y),c=-Math.cos(i.rotation.y);return[{x:i.position.x+o*a,z:i.position.z+c*a,r},{x:i.position.x-o*a,z:i.position.z-c*a,r}]};for(let i=0;i<4;i++){const r=n(this.playerCar,1.2,1.15);for(const a of e){const o=n(a.mesh,a.r,a.half);for(const c of r)for(const l of o){const h=l.x-c.x,u=l.z-c.z,f=h*h+u*u,d=c.r+l.r;if(f<d*d){const g=Math.sqrt(f)||.001,x=d-g+.05;a.mesh.position.x+=h/g*x,a.mesh.position.z+=u/g*x}}}for(let a=0;a<e.length;a++)for(let o=a+1;o<e.length;o++){const c=e[a],l=e[o],h=n(c.mesh,c.r,c.half),u=n(l.mesh,l.r,l.half);for(const f of h)for(const d of u){const g=d.x-f.x,x=d.z-f.z,p=g*g+x*x,m=f.r+d.r+.14;if(p<m*m){const M=Math.sqrt(p)||.001,v=(m-M)*.55;c.mesh.position.x-=g/M*v,c.mesh.position.z-=x/M*v,l.mesh.position.x+=g/M*v,l.mesh.position.z+=x/M*v}}}if(t){const a=Qe[this.headingIdx],o=oi(this.roadGridIdx);for(const c of e){const l=c.mesh,h=a.axis==="ns"?l.position.z:l.position.x;if(!this._isNearAnyIntersection(h)){const f=li-(c.r-1.15);a.axis==="ns"?l.position.x=he.clamp(l.position.x,o-f,o+f):l.position.z=he.clamp(l.position.z,o-f,o+f)}}}}}_update(t){if(this.sirenClock+=t,this._updatePoliceLights(),this.spectateActive){this._updateSpectate(t),this.city.update(t),this.skyDome.position.set(this.spectate.x,0,this.spectate.z),this.sunLight.position.set(this.spectate.x-18,26,this.spectate.z-65),this.sunLight.target.position.set(this.spectate.x,0,this.spectate.z),this.fx.update(t,this.camera);return}this.garageOpen?this._updateGarageShowcase(t):this.state==="title"?this._updateTitlePreview(t):this.state==="playing"?this._updatePlaying(t):this.state==="busting"?this._updateBusting(t):this.state==="gameover"&&this._updateGameOver(t),this.city.update(t),this.skyDome.position.set(this.worldX,0,this.worldZ),this.sunLight.position.set(this.worldX-18,26,this.worldZ-65),this.sunLight.target.position.set(this.worldX,0,this.worldZ),this._updateCamera(t),this.fx.update(t,this.camera)}_updateSpectate(t){const e=this.spectate,n=e.keys,i=1.9;n.lookLeft&&(e.yaw+=i*t),n.lookRight&&(e.yaw-=i*t),n.lookUp&&(e.pitch=he.clamp(e.pitch+i*.85*t,-1.52,1.52)),n.lookDown&&(e.pitch=he.clamp(e.pitch-i*.85*t,-1.52,1.52));const r=Math.cos(e.pitch),a=Math.sin(e.pitch),o=Math.sin(e.yaw),c=Math.cos(e.yaw),l=-o*r,h=a,u=-c*r,f=c,d=-o,g=(n.forward?1:0)-(n.back?1:0),x=(n.right?1:0)-(n.left?1:0),p=(n.up?1:0)-(n.down?1:0);let m=l*g+f*x,M=h*g+p,v=u*g+d*x;const _=Math.hypot(m,M,v);if(_>.001){const C=e.speed*(n.fast?2.6:1);m=m/_*C,M=M/_*C,v=v/_*C,e.x=he.clamp(e.x+m*t,-340,340),e.y=he.clamp(e.y+M*t,.55,260),e.z=he.clamp(e.z+v*t,-340,340)}this.camera.position.set(e.x,e.y,e.z),this.camera.lookAt(e.x+l*20,e.y+h*20,e.z+u*20),this.callbacks.onSpectateUpdate&&(this.spectateHudAccum+=t,this.spectateHudAccum>=.065&&(this.spectateHudAccum=0,this.callbacks.onSpectateUpdate({x:Math.round(e.x),y:Math.round(e.y),z:Math.round(e.z),speed:Math.round(e.speed*(n.fast?2.6:1)),mapState:{x:e.x,z:e.z,yaw:e.yaw,cop1X:this.copLead.position.x,cop1Z:this.copLead.position.z,cop2X:this.copWing.position.x,cop2Z:this.copWing.position.z}})))}_sampleFountainRoadLoop(t,e=0){const o=Math.PI*.5*6.5,c=95+o,l=c*4,h=(t%l+l)%l,u=Math.floor(h/c),f=h-u*c;let d=0,g=0,x=0,p=0;if(f<=95)u===0?(d=54,g=47.5-f,x=0):u===1?(d=47.5-f,g=-54,x=Math.PI*.5):u===2?(d=-54,g=-47.5+f,x=Math.PI):(d=-47.5+f,g=54,x=Math.PI*1.5);else{const v=(f-95)/o*(Math.PI*.5);p=-.045*Math.sin(v*2),u===0?(d=47.5+6.5*Math.cos(v),g=-47.5-6.5*Math.sin(v),x=v):u===1?(d=-47.5-6.5*Math.sin(v),g=-47.5-6.5*Math.cos(v),x=Math.PI*.5+v):u===2?(d=-47.5-6.5*Math.cos(v),g=47.5+6.5*Math.sin(v),x=Math.PI+v):(d=47.5+6.5*Math.sin(v),g=47.5+6.5*Math.cos(v),x=Math.PI*1.5+v)}const m=Math.cos(x),M=-Math.sin(x);return{x:d+m*e,z:g+M*e,yaw:x,roll:p}}_updateGarageShowcase(t){this.garageLoopDist+=19*t;const n=this._sampleFountainRoadLoop(this.garageLoopDist,0);this.worldX=n.x,this.worldZ=n.z,this.carYaw=n.yaw,this.playerCar.position.set(n.x,0,n.z),this.playerCar.rotation.set(0,n.yaw,n.roll);const i=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,-2),r=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,2);this.copLead.position.set(i.x,0,i.z),this.copLead.rotation.set(0,i.yaw,i.roll),this.copWing.position.set(r.x,0,r.z),this.copWing.rotation.set(0,r.yaw,r.roll),this._spinWheels(this.playerCar,19,t),this._spinWheels(this.copLead,19,t),this._spinWheels(this.copWing,19,t),this.sound.update(t,{active:!1,speedRatio:0,copCloseness:0,steerIntensity:0,nitroActive:!1,busted:!1})}_updateTitlePreview(t){this.worldZ-=22*t,this.worldZ<-130&&(this.worldZ=130),this.laneX=Math.sin(this.sirenClock*.55)*2.5,this.worldX=oi(2)+this.laneX,this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,Math.cos(this.sirenClock*.55)*-.05,Math.cos(this.sirenClock*.55)*-.035),this.copLead.position.set(this.worldX-2.2,0,this.worldZ+5.6),this.copLead.rotation.set(0,0,0),this.copWing.position.set(this.worldX+2.2,0,this.worldZ+5.6),this.copWing.rotation.set(0,0,0),this._spinWheels(this.playerCar,22,t),this._spinWheels(this.copLead,22,t),this._spinWheels(this.copWing,22,t),this.sound.update(t,{active:!1,speedRatio:0,copCloseness:0,steerIntensity:0,nitroActive:!1,busted:!1})}_updatePlaying(t){if(this.turning){this._updateIntersectionTurn(t);return}const e=Qe[this.headingIdx],n=_s(this.selectedCarId).perf,i=Math.min(1,this.distance/3200);this.baseSpeed=(35+i*29)*n.speedMult;const r=this.keys.nitro&&this.nitro>4;this.nitroActive=r;let a=this.baseSpeed;this.nitroActive?(a*=1.38,this.nitro=Math.max(0,this.nitro-36/n.nitroMult*t)):(this.nitro=Math.min(100,this.nitro+8.5*n.nitroMult*t),this.keys.up&&(a+=6.5*n.speedMult),this.keys.down&&(a=Math.max(16,a-18))),this.speed+=(a-this.speed)*Math.min(1,t*5.5),this.playerCar.userData.tailMat.emissiveIntensity=this.keys.down?8.5:3.4;for(const K of this.playerCar.userData.nitroFlames)K.visible=this.nitroActive,this.nitroActive&&K.scale.set(1,1,.8+Math.random()*.55);const o=(this.keys.right?1:0)-(this.keys.left?1:0),c=(15+i*3.5)*n.steerMult,l=o*c,h=o!==0?15.5:12;this.laneVX+=(l-this.laneVX)*Math.min(1,t*h),this.laneX+=this.laneVX*t;const u=this.speed*t;this.worldX+=e.fx*u,this.worldZ+=e.fz*u;const f=e.axis==="ns"?this.worldZ:this.worldX,d=e.axis==="ns"?e.fz:e.fx;let g=d>0?ws:ys,x=999;for(let K=ys;K<=ws;K++){const ht=(qe[K]-f)*d;ht>=-6&&ht<x&&(x=ht,g=K)}const p=e.axis==="ns"?this.roadGridIdx:g,m=e.axis==="ew"?this.roadGridIdx:g,M=qe[p],v=qe[m],_=`${p},${m}`;x<=-5&&(this.queuedTurn=0);let C=!1;const b=Math.abs(x)<9;this.laneX<-li?(this.laneX=-li,this.laneVX=Math.max(0,this.laneVX),C=!b):this.laneX>li&&(this.laneX=li,this.laneVX=Math.min(0,this.laneVX),C=!b);const E=oi(this.roadGridIdx);e.axis==="ns"?this.worldX=E+e.rx*this.laneX:this.worldZ=E+e.rz*this.laneX;const A=K=>{const ht=Qe[K],It=p+ht.fx,zt=m+ht.fz;return It>=ys&&It<=ws&&zt>=ys&&zt<=ws},w=A(this.headingIdx),y=(this.headingIdx+3)%4,P=(this.headingIdx+1)%4,N=A(y),U=A(P);if(_!==this.lastTurnInterKey&&x<=7.8&&x>=-5.5){let K=this.queuedTurn;if(K===0&&(this.keys.left&&this.laneX<-2.2?K=-1:this.keys.right&&this.laneX>2.2&&(K=1)),K===-1&&!N&&(K=0),K===1&&!U&&(K=0),K===0&&!w&&(N&&U?K=this.keys.left?-1:this.keys.right?1:this.laneX<0?-1:1:N?K=-1:U&&(K=1)),K!==0){this._beginIntersectionTurn(K,M,v,_);return}}if(this.scrapeTimer-=t,C&&(this.speed=Math.max(20,this.speed-22*t),this.copDistance=Math.max(1.5,this.copDistance-6*t),this.shakeIntensity=Math.max(this.shakeIntensity,.16),this.scrapeTimer<=0)){const K=this.laneX<0?-7.2:7.2,ht=this.laneX<0?1:-1,It=e.axis==="ns"?E+e.rx*K:this.worldX,zt=e.axis==="ew"?E+e.rz*K:this.worldZ;this.fx.spawnRailScrape(It,.52,zt,this.speed,e.fx,e.fz,e.rx*ht,e.rz*ht),this.scrapeTimer=.032}const F=this.laneVX/c;this.playerRoll+=(-F*.07-this.playerRoll)*Math.min(1,t*10),this.carYaw=e.yaw-F*.1;const V=this.nitroActive?.028:this.keys.down?-.032:0;this.playerPitch+=(V-this.playerPitch)*Math.min(1,t*7);const B=Math.sin(this.sirenClock*36)*.008*(this.speed/45);if(this.playerCar.position.set(this.worldX,B,this.worldZ),this.playerCar.rotation.set(this.playerPitch,this.carYaw,this.playerRoll),this._recordTrail(),this.smokeTimer-=t,(Math.abs(F)>.68||this.keys.down)&&this.smokeTimer<=0){const K=this.worldX-e.fx*1.48,ht=this.worldZ-e.fz*1.48;this.fx.spawnTireSmoke(K-e.rx*.88,ht-e.rz*.88,this.speed),this.fx.spawnTireSmoke(K+e.rx*.88,ht+e.rz*.88,this.speed),this.smokeTimer=.04}this._spinWheels(this.playerCar,this.speed,t),this.distance+=u,this.score+=u*2.5*(this.nitroActive?1.5:1);const q=Math.round(this.speed*2.24);if(q>this.topSpeedMph&&(this.topSpeedMph=q),this.nitroActive)this.copDistance=Math.min(28,this.copDistance+6.5*t);else if(this.keys.down)this.copDistance=Math.max(0,this.copDistance-11*t);else{const K=Math.max(6.5,16-i*5.5);this.copDistance+=(K-this.copDistance)*t*.45}if(this.copDistance<=.25){this._triggerBust("You slowed down too much and the cops boxed you in!");return}this._updatePursuingCops(t);const H=Math.max(30,44-i*11);if(this.spawnDistAccum+=u,this.spawnDistAccum>=H&&(this.spawnDistAccum=0,this._spawnObstacleAhead(142)),this.coinSpawnAccum+=u,this.coinSpawnAccum>=52&&(this.coinSpawnAccum=0,this._spawnCoinRowAhead(126,3+Math.floor(Math.random()*3))),this._updateCoins(t,e),this._updateObstaclesAndCollisions(t,e))return;const st=he.clamp(1-this.copDistance/28,0,1);this.sound.update(t,{active:!0,speedRatio:he.clamp((this.speed-20)/65,0,1),copCloseness:st,steerIntensity:Math.abs(F),nitroActive:this.nitroActive,busted:!1}),this._emitHudUpdate(q,st,t)}_beginIntersectionTurn(t,e,n,i){this.lastTurnInterKey=i,this.queuedTurn=0;const r=Qe[this.headingIdx],a=(this.headingIdx+t+4)%4,o=Qe[a],c=fx(o.axis==="ns"?e:n),l=t>0?ci[2]:ci[1],h=8.4,u=e+o.fx*h+o.rx*l,f=n+o.fz*h+o.rz*l,d=e+o.rx*(l*.25),g=n+o.rz*(l*.25),x=r.yaw,p=x-t*Math.PI*.5;this.turning={dir:t,progress:0,duration:Math.max(.42,Math.min(.68,22/Math.max(this.speed,28))),startX:this.worldX,startZ:this.worldZ,ctrlX:d,ctrlZ:g,endX:u,endZ:f,startYaw:x,endYaw:p,newHeadingIdx:a,newRoadGridIdx:c,targetLaneX:l},this.score+=500,this.nitro=Math.min(100,this.nitro+28),this.copDistance=Math.min(28,this.copDistance+7)}_updateIntersectionTurn(t){const e=this.turning;e.progress=Math.min(1,e.progress+t/e.duration);const n=e.progress,i=1-n;this.worldX=i*i*e.startX+2*i*n*e.ctrlX+n*n*e.endX,this.worldZ=i*i*e.startZ+2*i*n*e.ctrlZ+n*n*e.endZ;const r=2*i*(e.ctrlX-e.startX)+2*n*(e.endX-e.ctrlX),a=2*i*(e.ctrlZ-e.startZ)+2*n*(e.endZ-e.ctrlZ),o=Math.atan2(-r,-a),c=-e.dir*Math.sin(n*Math.PI)*.26;if(this.carYaw=o+c,this.playerRoll=e.dir*Math.sin(n*Math.PI)*.11,this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(.015,this.carYaw,this.playerRoll),this._recordTrail(),this._spinWheels(this.playerCar,this.speed,t),this.smokeTimer-=t,this.smokeTimer<=0){const u=-Math.sin(this.carYaw),f=-Math.cos(this.carYaw),d=Math.cos(this.carYaw),g=-Math.sin(this.carYaw),x=this.worldX-u*1.45,p=this.worldZ-f*1.45;this.fx.spawnTireSmoke(x-d*.82,p-g*.82,this.speed*.45),this.fx.spawnTireSmoke(x+d*.82,p+g*.82,this.speed*.45),this.smokeTimer=.025}this.distance+=this.speed*t,this._updatePursuingCops(t);const l=Math.round(this.speed*2.24),h=he.clamp(1-this.copDistance/28,0,1);this.sound.update(t,{active:!0,speedRatio:he.clamp((this.speed-20)/65,0,1),copCloseness:h,steerIntensity:.96,nitroActive:this.nitroActive,busted:!1}),this._emitHudUpdate(l,h,t),n>=1&&(this.headingIdx=e.newHeadingIdx,this.roadGridIdx=e.newRoadGridIdx,this.laneX=e.targetLaneX,this.laneVX=0,this.carYaw=Qe[this.headingIdx].yaw,this.turning=null,this.spawnDistAccum=0,this.coinSpawnAccum=0,this._spawnObstacleAhead(72,1),this._spawnCoinRowAhead(46,4),this._spawnObstacleAhead(136,2))}_updateCoins(t,e){this.coinStreakTimer>0&&(this.coinStreakTimer-=t,this.coinStreakTimer<=0&&(this.coinStreak=0));for(let n=this.coins.length-1;n>=0;n--){const i=this.coins[n];i.rotation.y+=t*3.4,i.position.y=.85+Math.sin(this.sirenClock*4.2+i.userData.phase)*.14;const r=i.position.x-this.worldX,a=i.position.z-this.worldZ;if(r*r+a*a>44100){this.scene.remove(i),this.coins.splice(n,1);continue}const c=r*e.fx+a*e.fz;if(Math.abs(r*e.rx+a*e.rz)<1.65&&Math.abs(c)<2.35){this.runCoins+=1,this.totalCoins+=1,this.score+=50,this.nitro=Math.min(100,this.nitro+5),this.coinStreak+=1,this.coinStreakTimer=1.6,this.sound.playCoin(this.coinStreak),this._saveProgress(),this.fx.spawnSparks(i.position.x,.9,i.position.z,7,{speedMin:3,speedMax:8,upMin:2,upMax:6,biasZ:0,lifeMin:.18,lifeMax:.36}),this.scene.remove(i),this.coins.splice(n,1),this.hudAccum=1;continue}c<-28&&i.userData.headingIdx===this.headingIdx&&(this.scene.remove(i),this.coins.splice(n,1))}}_recordTrail(){const t=this.worldX-this.lastTrailX,e=this.worldZ-this.lastTrailZ;t*t+e*e>=3.2&&(this.playerTrail.push({x:this.worldX,z:this.worldZ,yaw:this.carYaw}),this.lastTrailX=this.worldX,this.lastTrailZ=this.worldZ,this.playerTrail.length>60&&this.playerTrail.shift())}_sampleTrailBack(t){if(this.playerTrail.length===0){const r=Qe[this.headingIdx];return{x:this.worldX-r.fx*t,z:this.worldZ-r.fz*t,yaw:r.yaw}}let e=0,n=this.worldX,i=this.worldZ;for(let r=this.playerTrail.length-1;r>=0;r--){const a=this.playerTrail[r],o=Math.hypot(n-a.x,i-a.z);if(e+o>=t&&o>.001){const c=(t-e)/o;return{x:n+(a.x-n)*c,z:i+(a.z-i)*c,yaw:a.yaw}}e+=o,n=a.x,i=a.z}return this.playerTrail[0]}_updatePursuingCops(t){const e=this.wantedLevel;let n=1;this.distance>=1400?n=5:this.distance>=1e3?n=4:this.distance>=650?n=3:this.distance>=300&&(n=2),this.wantedLevel=Math.max(e,n);const i=he.clamp(this.copDistance/28,0,1),r=5+i*2.2,a=this._sampleTrailBack(r),o=Math.cos(a.yaw),c=-Math.sin(a.yaw),l=Math.sin(this.sirenClock*1.2)*.42,h=a.x+o*(-2.35+l),u=a.z+c*(-2.35+l),f=a.x+o*(2.35+l),d=a.z+c*(2.35+l),g=Math.min(1,t*6),x=Math.min(1,t*7.2);if(this.copLead.position.x+=(h-this.copLead.position.x)*g,this.copLead.position.z+=(u-this.copLead.position.z)*g,this.copLead.rotation.y+=Mn(this.copLead.rotation.y,a.yaw)*x,this.copWing.position.x+=(f-this.copWing.position.x)*g,this.copWing.position.z+=(d-this.copWing.position.z)*g,this.copWing.rotation.y+=Mn(this.copWing.rotation.y,a.yaw)*x,this._spinWheels(this.copLead,this.speed,t),this._spinWheels(this.copWing,this.speed,t),this.wantedLevel>=2){const p=this._sampleTrailBack(10.8+i*1.6),m=Math.cos(p.yaw),M=-Math.sin(p.yaw),v=Math.sin(this.sirenClock*.7)*.45,_=p.x+m*v,C=p.z+M*v;if(!this.tankUnit.visible){const y=this._sampleTrailBack(28);this.tankUnit.position.set(y.x,0,y.z),this.tankUnit.rotation.set(0,y.yaw,0),this.tankUnit.visible=!0}this.tankUnit.position.x+=(_-this.tankUnit.position.x)*Math.min(1,t*3.6),this.tankUnit.position.z+=(C-this.tankUnit.position.z)*Math.min(1,t*3.6),this.tankUnit.rotation.y+=Mn(this.tankUnit.rotation.y,p.yaw)*Math.min(1,t*4.5);const b=this.worldX-this.tankUnit.position.x,E=this.worldZ-this.tankUnit.position.z,A=Math.atan2(-b,-E),w=Mn(this.tankUnit.rotation.y,A);this.tankUnit.userData.turret.rotation.y+=(w-this.tankUnit.userData.turret.rotation.y)*Math.min(1,t*4),this._spinWheels(this.tankUnit,this.speed*.85,t)}if(this.wantedLevel>=3){const p=Qe[this.headingIdx],m=Math.sin(this.sirenClock*.42)*12.5,M=this.worldX+p.fx*18+p.rx*m,v=this.worldZ+p.fz*18+p.rz*m,_=14.5+Math.sin(this.sirenClock*.9)*1.4;this.heliUnit.visible||(this.heliUnit.position.set(M-p.fx*45,34,v-p.fz*45),this.heliUnit.rotation.set(0,this.carYaw,0),this.heliUnit.visible=!0,this.heliSpot.visible=!0),this.heliUnit.position.x+=(M-this.heliUnit.position.x)*Math.min(1,t*2.6),this.heliUnit.position.y+=(_-this.heliUnit.position.y)*Math.min(1,t*2.2),this.heliUnit.position.z+=(v-this.heliUnit.position.z)*Math.min(1,t*2.6),this.heliUnit.rotation.y+=Mn(this.heliUnit.rotation.y,this.carYaw)*Math.min(1,t*3.2),this.heliUnit.rotation.x=-.14,this.heliUnit.rotation.z=-Math.cos(this.sirenClock*.42)*.16,this.heliUnit.userData.mainRotor.rotation.y+=t*34,this.heliUnit.userData.tailRotor.rotation.x+=t*48;const C=this.worldX+Math.sin(this.sirenClock*1.9)*1.3,b=this.worldZ+Math.cos(this.sirenClock*1.5)*1.3;this.heliSpot.position.set(C,.045,b),this.heliUnit.userData.searchHub.lookAt(C,.2,b)}if(this.wantedLevel>=4){const p=this._sampleTrailBack(10.5+i*1.5),m=Math.cos(p.yaw),M=-Math.sin(p.yaw),v=p.x+m*(-4.15+Math.sin(this.sirenClock*1.5)*.25),_=p.z+M*(-4.15+Math.sin(this.sirenClock*1.5)*.25);if(!this.fbiUnit.visible){const C=this._sampleTrailBack(32);this.fbiUnit.position.set(C.x,0,C.z),this.fbiUnit.rotation.set(0,C.yaw,0),this.fbiUnit.visible=!0}this.fbiUnit.position.x+=(v-this.fbiUnit.position.x)*Math.min(1,t*5.2),this.fbiUnit.position.z+=(_-this.fbiUnit.position.z)*Math.min(1,t*5.2),this.fbiUnit.rotation.y+=Mn(this.fbiUnit.rotation.y,p.yaw)*x,this._spinWheels(this.fbiUnit,this.speed,t)}if(this.wantedLevel>=5){const p=this._sampleTrailBack(11.1+i*1.6),m=Math.cos(p.yaw),M=-Math.sin(p.yaw),v=p.x+m*(4.15-Math.sin(this.sirenClock*1.3)*.25),_=p.z+M*(4.15-Math.sin(this.sirenClock*1.3)*.25);if(!this.swatUnit.visible){const C=this._sampleTrailBack(36);this.swatUnit.position.set(C.x,0,C.z),this.swatUnit.rotation.set(0,C.yaw,0),this.swatUnit.visible=!0}this.swatUnit.position.x+=(v-this.swatUnit.position.x)*Math.min(1,t*4.4),this.swatUnit.position.z+=(_-this.swatUnit.position.z)*Math.min(1,t*4.4),this.swatUnit.rotation.y+=Mn(this.swatUnit.rotation.y,p.yaw)*Math.min(1,t*5.5),this._spinWheels(this.swatUnit,this.speed,t)}this._resolveCarCollisions(!this.turning)}_updateObstaclesAndCollisions(t,e){for(let r=this.obstacles.length-1;r>=0;r--){const a=this.obstacles[r];for(const g of a.userData.flashParts){const x=g.kind==="red"?.55+.45*Math.sin(this.sirenClock*11+r):.5+.5*Math.sin(this.sirenClock*8+r);g.mat.emissiveIntensity=1.8+x*4.8,g.sprite.material.opacity=.35+x*.65}const o=a.position.x-this.worldX,c=a.position.z-this.worldZ;if(o*o+c*c>48400){this.scene.remove(a),this.obstacles.splice(r,1);continue}const h=o*e.fx+c*e.fz,u=Math.abs(o*e.rx+c*e.rz),f=.88+a.userData.halfWidth,d=1.98+a.userData.halfDepth;if(u<f&&Math.abs(h)<d)return this._triggerBust(`You hit ${a.userData.label} and the cops caught you!`,a),!0;h<-32&&a.userData.headingIdx===this.headingIdx&&(this.scene.remove(a),this.obstacles.splice(r,1))}return!1}_updateBusting(t){this.bustTimer+=t;const e=Qe[this.headingIdx];if(this.speed=Math.max(0,this.speed-38*t),this.worldX+=e.fx*this.speed*t,this.worldZ+=e.fz*this.speed*t,this._spinWheels(this.playerCar,this.speed,t),this.carYaw+=this.playerSpinVel*t,this.playerSpinVel*=Math.max(0,1-t*2.4),this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,this.carYaw,0),this.heliUnit&&this.heliUnit.visible&&(this.heliUnit.userData.mainRotor.rotation.y+=t*32,this.heliUnit.userData.tailRotor.rotation.x+=t*44,this.heliUnit.userData.searchHub.lookAt(this.worldX,.5,this.worldZ),this.heliSpot.position.set(this.worldX,.045,this.worldZ)),this.crashOnFire){const x=-Math.sin(this.carYaw),p=-Math.cos(this.carYaw);this.fx.emitWreckFire(this.worldX+x*1.45,this.worldZ+p*1.45,t)}for(const x of this.obstacles)x.userData.hit&&(x.position.x+=x.userData.vx*t,x.position.y+=x.userData.vy*t,x.position.z+=x.userData.vz*t,x.userData.vy-=26*t,x.rotation.x+=x.userData.rx*t,x.rotation.y+=x.userData.ry*t,x.rotation.z+=x.userData.rz*t,x.position.y<0&&(x.position.y=0,x.userData.vy*=-.35));const n=this.laneX- -li,i=li-this.laneX;let r,a,o,c,l,h;n>=3.4&&i>=3.4?(r=-3.45,a=2.6,o=-.32,c=3.45,l=2.6,h=.32):i>=n?(r=3.55,a=1.8,o=.32,c=1.2,l=6.6,h=-.18):(r=-3.55,a=1.8,o=-.32,c=-1.2,l=6.6,h=.18);const u=this.worldX-e.fx*a+e.rx*r,f=this.worldZ-e.fz*a+e.rz*r,d=this.worldX-e.fx*l+e.rx*c,g=this.worldZ-e.fz*l+e.rz*c;if(this.copLead.position.x+=(u-this.copLead.position.x)*Math.min(1,t*3.4),this.copLead.position.z+=(f-this.copLead.position.z)*Math.min(1,t*3.4),this.copLead.rotation.y+=Mn(this.copLead.rotation.y,e.yaw+o)*Math.min(1,t*3.5),this.copWing.position.x+=(d-this.copWing.position.x)*Math.min(1,t*3.1),this.copWing.position.z+=(g-this.copWing.position.z)*Math.min(1,t*3.1),this.copWing.rotation.y+=Mn(this.copWing.rotation.y,e.yaw+h)*Math.min(1,t*3.2),this._resolveCarCollisions(!0),this._spinWheels(this.copLead,this.speed+5,t),this._spinWheels(this.copWing,this.speed+5,t),this.copDistance=Math.max(0,this.copDistance-16*t),this.shakeIntensity=Math.max(0,this.shakeIntensity-.7*t),this.sound.update(t,{active:!0,speedRatio:this.speed/60,copCloseness:1,steerIntensity:0,nitroActive:!1,busted:!0}),this._emitHudUpdate(Math.round(this.speed*2.24),1,t),this.bustTimer>=1.55){this.state="gameover";const x=Math.floor(this.score),p=x>this.bestScore;p&&(this.bestScore=x),this._saveProgress(),this.callbacks.onGameOver&&this.callbacks.onGameOver({reason:this.bustedReason,score:x,bestScore:this.bestScore,isNewBest:p,distanceKm:(this.distance/1e3).toFixed(2),topSpeedMph:this.topSpeedMph,runCoins:this.runCoins,totalCoins:this.totalCoins})}}_updateGameOver(t){if(this.heliUnit&&this.heliUnit.visible&&(this.heliUnit.userData.mainRotor.rotation.y+=t*32,this.heliUnit.userData.tailRotor.rotation.x+=t*44,this.heliUnit.userData.searchHub.lookAt(this.worldX,.5,this.worldZ),this.heliSpot.position.set(this.worldX,.045,this.worldZ)),this.crashOnFire){const e=-Math.sin(this.carYaw),n=-Math.cos(this.carYaw);this.fx.emitWreckFire(this.worldX+e*1.45,this.worldZ+n*1.45,t)}this.sound.update(t,{active:!1,speedRatio:0,copCloseness:1,steerIntensity:0,nitroActive:!1,busted:!0})}_updatePoliceLights(){const t=Math.sin(this.sirenClock*16)>0,e=t?1:.08,n=t?.08:1;for(const r of[this.copLead,this.copWing,this.heliUnit,this.fbiUnit,this.swatUnit]){if(!r||!r.userData.redBeaconMat)continue;const a=r.userData;a.redBeaconMat.emissiveIntensity=t?7.5:.5,a.blueBeaconMat.emissiveIntensity=t?.5:7.5,a.redGlow.material.opacity=t?.95:.14,a.blueGlow.material.opacity=t?.14:.95,a.redLight&&a.blueLight&&(a.redLight.intensity=e*26,a.blueLight.intensity=n*26)}const i=this.state==="playing"?he.clamp(1-this.copDistance/28,0,1):this.state==="busting"||this.state==="gameover"?1:.25;this.callbacks.onSirenFlash&&this.callbacks.onSirenFlash(t,i)}_spinWheels(t,e,n){const i=e*n*2.6;for(const r of t.userData.wheels)r.rotation.x-=i}_updateCamera(t){this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.2);const e=(Math.random()-.5)*this.shakeIntensity,n=(Math.random()-.5)*this.shakeIntensity,i=this.nitroActive?74:64;if(this.camera.fov+=(i-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix(),this.garageOpen){const f=this.carYaw+this.sirenClock*.42;this.camera.position.set(this.worldX+Math.sin(f)*6.6,2.25,this.worldZ+Math.cos(f)*6.6),this.camera.lookAt(this.worldX,.85,this.worldZ);return}if(this.state==="title"){const f=Math.sin(this.sirenClock*.3)*.24;this.camera.position.set(this.worldX*.4+Math.sin(f)*4.2,4.4,this.worldZ+14.8),this.camera.lookAt(this.worldX*.5,1,this.worldZ-14);return}if(this.state==="busting"||this.state==="gameover"){const f=this.cameraYaw+Math.min(.65,this.bustTimer*.45),d=this.worldX+Math.sin(f)*11.2+e,g=this.worldZ+Math.cos(f)*11.2;this.camera.position.lerp(new I(d,4.3+n,g),Math.min(1,t*4.5)),this.camera.lookAt(this.worldX,.95,this.worldZ);return}const r=this.turning?this.carYaw:Qe[this.headingIdx].yaw,a=this.turning?8.5:7;this.cameraYaw+=Mn(this.cameraYaw,r)*Math.min(1,t*a);const o=-Math.sin(this.cameraYaw),c=-Math.cos(this.cameraYaw),l=this.nitroActive?15.8:15.2,h=this.worldX-o*l+e,u=this.worldZ-c*l;this.camera.position.x+=(h-this.camera.position.x)*Math.min(1,t*11),this.camera.position.y+=(4.55-this.camera.position.y)*Math.min(1,t*6)+n,this.camera.position.z+=(u-this.camera.position.z)*Math.min(1,t*11),this.camera.lookAt(this.worldX+o*14,1.1,this.worldZ+c*14)}_emitHudUpdate(t,e,n=.016){this.callbacks.onHudUpdate&&(this.hudAccum+=n,!(this.hudAccum<.065)&&(this.hudAccum=0,this.callbacks.onHudUpdate({score:Math.floor(this.score),bestScore:Math.max(this.bestScore,Math.floor(this.score)),distanceKm:(this.distance/1e3).toFixed(2),coins:this.totalCoins,runCoins:this.runCoins,speedMph:t,nitro:Math.round(this.nitro),copDistance:Math.max(0,Math.round(this.copDistance)),copCloseness:e,wantedLevel:this.wantedLevel,mapState:{x:this.worldX,z:this.worldZ,yaw:this.carYaw,cop1X:this.copLead.position.x,cop1Z:this.copLead.position.z,cop2X:this.copWing.position.x,cop2Z:this.copWing.position.z,tank:this.tankUnit&&this.tankUnit.visible?{x:this.tankUnit.position.x,z:this.tankUnit.position.z}:null,heli:this.heliUnit&&this.heliUnit.visible?{x:this.heliUnit.position.x,z:this.heliUnit.position.z}:null,fbi:this.fbiUnit&&this.fbiUnit.visible?{x:this.fbiUnit.position.x,z:this.fbiUnit.position.z}:null,swat:this.swatUnit&&this.swatUnit.visible?{x:this.swatUnit.position.x,z:this.swatUnit.position.z}:null}})))}_render(){this.renderer.render(this.scene,this.camera)}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}}const jo=document.getElementById("game-canvas"),ks=document.getElementById("start-screen"),is=document.getElementById("gameover-screen"),Kn=document.getElementById("garage-screen"),Yr=document.getElementById("hud"),La=document.getElementById("siren-vignette"),Ex=document.getElementById("hud-score"),Ax=document.getElementById("hud-distance"),_h=document.getElementById("hud-coins"),Cx=document.getElementById("hud-speed"),Rx=document.getElementById("hud-nitro-pct"),Px=document.getElementById("hud-nitro-fill"),Ix=document.getElementById("hud-cop-bar"),Lx=document.getElementById("hud-cop-marker"),Dx=document.getElementById("hud-cop-distance"),Ux=document.getElementById("hud-chase-status"),Sl=document.getElementById("hud-wanted-stars"),Nx=document.getElementById("hud-best"),Tr=document.getElementById("btn-sound"),bo=document.getElementById("minimap-canvas"),Fx=bo?bo.getContext("2d"):null,Qo=document.getElementById("spectate-hud"),Ox=document.getElementById("spec-coords"),zx=document.getElementById("spec-speed"),To=document.getElementById("spec-minimap-canvas"),Bx=To?To.getContext("2d"):null;function bl(s,t=bo,e=Fx){if(!e||!s)return;const n=e,i=t.width,r=14,a=360,o=d=>r+(d+180)/a*(i-r*2);n.fillStyle="#0c111d",n.fillRect(0,0,i,i);const c=90/a*(i-r*2);for(const d of ux){const g=o(d.bx),x=o(d.bz);n.fillStyle=d.isFountain?"rgba(20, 68, 72, 0.92)":"rgba(28, 36, 54, 0.92)",n.fillRect(g-c*.5,x-c*.5,c,c),d.isFountain?(n.fillStyle="#2de2ff",n.beginPath(),n.arc(g,x,8.5,0,Math.PI*2),n.fill(),n.strokeStyle="#d8f8ff",n.lineWidth=1.6,n.stroke()):(n.fillStyle=d.color,n.font="bold 7px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(d.label,g,x))}n.strokeStyle="#525f7a",n.lineWidth=4.5;const l=o(-162),h=o(162);for(const d of qe){const g=o(d);n.beginPath(),n.moveTo(g,l),n.lineTo(g,h),n.stroke(),n.beginPath(),n.moveTo(l,g),n.lineTo(h,g),n.stroke()}for(const[d,g,x]of[[s.cop1X,s.cop1Z,"#ff2a4b"],[s.cop2X,s.cop2Z,"#2288ff"]])n.fillStyle=x,n.beginPath(),n.arc(o(d),o(g),3.6,0,Math.PI*2),n.fill();if(s.tank&&(n.fillStyle="#89b050",n.fillRect(o(s.tank.x)-4,o(s.tank.z)-4,8,8)),s.fbi&&(n.fillStyle="#111622",n.strokeStyle="#ffd24d",n.lineWidth=1.6,n.beginPath(),n.arc(o(s.fbi.x),o(s.fbi.z),4,0,Math.PI*2),n.fill(),n.stroke()),s.swat&&(n.fillStyle="#3b82f6",n.strokeStyle="#ffffff",n.lineWidth=1.2,n.fillRect(o(s.swat.x)-4,o(s.swat.z)-4,8,8),n.strokeRect(o(s.swat.x)-4,o(s.swat.z)-4,8,8)),s.heli){const d=o(s.heli.x),g=o(s.heli.z);n.strokeStyle="#2de2ff",n.lineWidth=1.8,n.beginPath(),n.moveTo(d-5,g),n.lineTo(d+5,g),n.moveTo(d,g-5),n.lineTo(d,g+5),n.stroke()}const u=o(s.x),f=o(s.z);n.save(),n.translate(u,f),n.rotate(-s.yaw),n.fillStyle="#ffbe2e",n.beginPath(),n.moveTo(0,-6.5),n.lineTo(4.5,5),n.lineTo(0,2.5),n.lineTo(-4.5,5),n.closePath(),n.fill(),n.restore()}const vh=document.getElementById("title-coins"),kx=document.getElementById("gameover-reason"),Gx=document.getElementById("go-score"),Hx=document.getElementById("go-distance"),Vx=document.getElementById("go-coins"),Mh=document.getElementById("go-total-coins"),Wx=document.getElementById("go-topspeed"),Tl=document.getElementById("go-new-best"),Xx=document.getElementById("garage-coins"),Yx=document.getElementById("garage-owned-count"),El=document.getElementById("garage-filters"),Nr=document.getElementById("garage-cards"),qx=document.getElementById("garage-car-meta"),Zx=document.getElementById("garage-car-name"),$x=document.getElementById("garage-car-tagline"),Kx=document.getElementById("g-stat-speed"),Jx=document.getElementById("g-stat-handling"),jx=document.getElementById("g-stat-nitro"),Un=document.getElementById("btn-garage-action"),Qx=document.getElementById("btn-garage-prev"),t_=document.getElementById("btn-garage-next");let Al=null,yh="title",Eo="title",Fe=null,Zi="All";const Xt=new Tx(jo,{onStateChange(s){s==="playing"&&(ks.classList.add("hidden"),is.classList.add("hidden"),Kn.classList.add("hidden"),Qo.classList.add("hidden"),Yr.classList.remove("hidden"))},onSpectateUpdate(s){Ox.textContent=`X: ${s.x} • Y: ${s.y} • Z: ${s.z}`,zx.textContent=`SPEED: ${s.speed} m/s`,bl(s.mapState,To,Bx)},onHudUpdate(s){Ex.textContent=s.score.toLocaleString(),Ax.textContent=`${s.distanceKm} km`,_h.textContent=`🪙 ${s.coins.toLocaleString()}`,Cx.textContent=String(s.speedMph),Rx.textContent=`${s.nitro}%`,Px.style.width=`${s.nitro}%`,Nx.textContent=`BEST: ${s.bestScore.toLocaleString()}`;const t=Math.max(8,Math.min(96,Math.round(s.copCloseness*96)));Ix.style.width=`${t}%`,Lx.style.left=`${t}%`,Dx.textContent=s.copDistance>0?`COPS: ${s.copDistance}m BEHIND`:"COPS RIGHT ON YOU!";const e=s.wantedLevel||1;Sl&&(Sl.textContent="★".repeat(e)+"☆".repeat(5-e));const n=["POLICE IN PURSUIT","TANK DEPLOYED!","CHOPPER OVERHEAD!","FBI JOINED CHASE!","MAX HEAT • SWAT CONVOY!"];Ux.textContent=s.copCloseness>.78?"WARNING: CLOSING IN!":n[e-1]||"POLICE IN PURSUIT",bl(s.mapState)},onSirenFlash(s,t){const e=t<.15?0:s?1:2;if(e===Al)return;if(Al=e,e===0){La.style.opacity="0";return}const n=Math.min(.4,t*.34).toFixed(2),i=s?`rgba(255, 32, 68, ${n})`:`rgba(34, 136, 255, ${n})`;La.style.opacity="1",La.style.boxShadow=`inset 0 0 110px 16px ${i}`},onGameOver(s){kx.textContent=s.reason,Gx.textContent=s.score.toLocaleString(),Hx.textContent=`${s.distanceKm} km`,Vx.textContent=`+🪙 ${s.runCoins}`,Mh.textContent=`🪙 ${s.totalCoins.toLocaleString()}`,vh.textContent=`🪙 ${s.totalCoins.toLocaleString()}`,Wx.textContent=`${s.topSpeedMph} MPH`,s.isNewBest?Tl.classList.remove("hidden"):Tl.classList.add("hidden"),is.classList.remove("hidden")}});function tc(){const s=Xt.getGarageState();vh.textContent=`🪙 ${s.coins.toLocaleString()}`,Mh.textContent=`🪙 ${s.coins.toLocaleString()}`,Xx.textContent=s.coins.toLocaleString(),_h.textContent=`🪙 ${s.coins.toLocaleString()}`}function Ao(s){return Zi==="All"?s.catalog:Zi==="Owned"?s.catalog.filter(t=>s.ownedCars.includes(t.id)):s.catalog.filter(t=>t.tier===Zi)}function Us(s=!1){const t=Xt.getGarageState();tc(),Yx.textContent=`${t.ownedCars.length} / ${t.catalog.length} OWNED`;const e=["All","Owned","Street","Sport","Muscle","Super","Hyper","Legend"];El.innerHTML="";for(const l of e){const h=document.createElement("button");h.className=`filter-pill${l===Zi?" active":""}`;const u=l==="All"?t.catalog.length:l==="Owned"?t.ownedCars.length:t.catalog.filter(f=>f.tier===l).length;h.textContent=`${l} (${u})`,h.addEventListener("click",()=>{Zi=l;const f=Ao(Xt.getGarageState());f.length>0&&!f.some(d=>d.id===Fe)&&(Fe=f[0].id,Xt.previewCar(Fe)),Us(!0)}),El.appendChild(h)}const n=Ao(t);(!Fe||!t.catalog.some(l=>l.id===Fe))&&(Fe=t.selectedCarId);const i=t.catalog.find(l=>l.id===Fe)||t.catalog[0],r=t.ownedCars.includes(i.id),a=t.selectedCarId===i.id,o=t.coins>=i.price;qx.textContent=`#${i.index} / ${t.catalog.length} • ${i.tier.toUpperCase()} • ${i.finish.toUpperCase()}`,Zx.textContent=i.name,$x.textContent=i.tagline,Kx.style.width=`${i.stats.speed}%`,Jx.style.width=`${i.stats.handling}%`,jx.style.width=`${i.stats.nitro}%`,a?(Un.textContent="✓ EQUIPPED",Un.disabled=!0):r?(Un.textContent="EQUIP CAR",Un.disabled=!1):o?(Un.textContent=`BUY — 🪙 ${i.price}`,Un.disabled=!1):(Un.textContent=`NEED 🪙 ${i.price}`,Un.disabled=!0),Nr.innerHTML="";let c=null;for(const l of n){const h=t.ownedCars.includes(l.id),u=t.selectedCarId===l.id,f=document.createElement("button");f.className=`car-card${l.id===Fe?" active":""}`,f.innerHTML=`
      <div class="car-card-top">
        <span>#${l.index}</span>
        <span>${l.tier.toUpperCase()}</span>
      </div>
      <div class="car-swatch" style="background: ${l.swatch}"></div>
      <div class="car-card-name">${l.name}</div>
      <div class="car-card-status${h?" owned":""}">
        ${u?"✓ EQUIPPED":h?"OWNED":`🪙 ${l.price}`}
      </div>
    `,f.addEventListener("click",()=>{Fe=l.id,Xt.previewCar(l.id),Us(!1)}),l.id===Fe&&(c=f),Nr.appendChild(f)}s&&c&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function Fr(s){const t=Xt.getGarageState(),e=Ao(t);if(e.length===0)return;const n=e.findIndex(r=>r.id===Fe),i=((n<0?0:n)+s+e.length)%e.length;Fe=e[i].id,Xt.previewCar(Fe),Us(!0)}function wh(s){yh=s;const t=Xt.getGarageState();Zi="All",Fe=t.selectedCarId,Xt.setGarageOpen(!0),Xt.previewCar(Fe),ks.classList.add("hidden"),is.classList.add("hidden"),Yr.classList.add("hidden"),Kn.classList.remove("hidden"),Us(!0)}function Sh(){Xt.setGarageOpen(!1),Kn.classList.add("hidden"),tc(),yh==="gameover"?is.classList.remove("hidden"):ks.classList.remove("hidden")}function qr(s){Eo=s,Kn.classList.contains("hidden")||(Xt.setGarageOpen(!1),Kn.classList.add("hidden")),ks.classList.add("hidden"),is.classList.add("hidden"),Yr.classList.add("hidden"),Qo.classList.remove("hidden"),document.body.classList.add("spectating"),Xt.setSpectateMode(!0)}function bh(){Xt.spectateActive&&(Xt.setSpectateMode(!1),Qo.classList.add("hidden"),document.body.classList.remove("spectating","dragging"),Eo==="playing"?Yr.classList.remove("hidden"):Eo==="gameover"?is.classList.remove("hidden"):ks.classList.remove("hidden"))}const e_={fountain:[0,20,48,0,-.32],overview:[0,155,195,0,-.68],bank:[-108,22,-55,0,-.25],hospital:[0,22,60,Math.PI,-.22],tech:[65,22,22,-1.15,-.24],parking:[60,20,72,-2.35,-.24]};tc();document.getElementById("btn-start").addEventListener("click",()=>{Xt.startGame()});document.getElementById("btn-restart").addEventListener("click",()=>{Xt.startGame()});document.getElementById("btn-open-garage").addEventListener("click",()=>{wh("title")});document.getElementById("btn-go-garage").addEventListener("click",()=>{wh("gameover")});document.getElementById("btn-close-garage").addEventListener("click",()=>{Sh()});document.getElementById("btn-title-spectate").addEventListener("click",()=>{qr("title")});document.getElementById("btn-hud-spectate").addEventListener("click",()=>{qr("playing")});document.getElementById("btn-go-spectate").addEventListener("click",()=>{qr("gameover")});document.getElementById("btn-exit-spectate").addEventListener("click",()=>{bh()});for(const s of document.querySelectorAll(".spec-jump-btn"))s.addEventListener("click",()=>{const t=e_[s.dataset.jump];t&&Xt.teleportSpectate(...t),s.blur()});let Or=!1,Co=0,Ro=0;jo.addEventListener("mousedown",s=>{Xt.spectateActive&&(Or=!0,Co=s.clientX,Ro=s.clientY,document.body.classList.add("dragging"))});window.addEventListener("mousemove",s=>{if(!Or||!Xt.spectateActive)return;const t=s.clientX-Co,e=s.clientY-Ro;Co=s.clientX,Ro=s.clientY,Xt.rotateSpectateCamera(-t*.0042,-e*.0036)});window.addEventListener("mouseup",()=>{Or&&(Or=!1,document.body.classList.remove("dragging"))});jo.addEventListener("wheel",s=>{Xt.spectateActive&&(s.preventDefault(),Xt.adjustSpectateSpeed(s.deltaY<0?8:-8))},{passive:!1});Un.addEventListener("click",()=>{if(!Fe)return;Xt.buyOrEquipCar(Fe).ok&&Us(!1)});Qx.addEventListener("click",()=>Fr(-1));t_.addEventListener("click",()=>Fr(1));Nr.addEventListener("wheel",s=>{Math.abs(s.deltaY)>Math.abs(s.deltaX)&&(s.preventDefault(),Nr.scrollLeft+=s.deltaY*1.6)},{passive:!1});Tr.addEventListener("click",()=>{const s=Xt.toggleSound();Tr.textContent=s?"🔊":"🔇",Tr.blur()});const zr={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"nitro",ShiftLeft:"nitro",ShiftRight:"nitro"},Br={KeyW:"forward",KeyS:"back",KeyA:"left",KeyD:"right",Space:"up",KeyE:"up",KeyQ:"down",KeyC:"down",ControlLeft:"down",ControlRight:"down",ShiftLeft:"fast",ShiftRight:"fast",ArrowLeft:"lookLeft",ArrowRight:"lookRight",ArrowUp:"lookUp",ArrowDown:"lookDown"};window.addEventListener("keydown",s=>{if(Xt.spectateActive){if(s.code==="Escape"||s.code==="KeyF"&&!s.repeat){s.preventDefault(),bh();return}s.code in Br&&(s.preventDefault(),Xt.setSpectateKey(Br[s.code],!0));return}if(!Kn.classList.contains("hidden")){s.code==="Escape"?Sh():s.code==="ArrowLeft"||s.code==="KeyA"?(s.preventDefault(),Fr(-1)):(s.code==="ArrowRight"||s.code==="KeyD")&&(s.preventDefault(),Fr(1));return}if(s.code==="KeyF"&&!s.repeat){s.preventDefault();const e=Xt.state==="playing"?"playing":Xt.state==="gameover"?"gameover":"title";qr(e);return}if(s.code in zr&&(s.preventDefault(),Xt.setInput(zr[s.code],!0)),s.code==="KeyQ"&&!s.repeat)Xt.queueTurn(-1);else if(s.code==="KeyE"&&!s.repeat)Xt.queueTurn(1);else if(s.code==="KeyM"&&!s.repeat){const e=Xt.toggleSound();Tr.textContent=e?"🔊":"🔇"}else((s.code==="Enter"||s.code==="Space")&&Xt.state==="title"&&Kn.classList.contains("hidden")||(s.code==="KeyR"||s.code==="Enter")&&Xt.state==="gameover"&&Kn.classList.contains("hidden"))&&(s.preventDefault(),Xt.startGame())});window.addEventListener("keyup",s=>{s.code in Br&&Xt.setSpectateKey(Br[s.code],!1),s.code in zr&&Xt.setInput(zr[s.code],!1)});function ec(s,t){const e=document.getElementById(s);if(!e)return;const n=r=>{r.preventDefault(),Xt.setInput(t,!0)},i=r=>{r.preventDefault(),Xt.setInput(t,!1)};e.addEventListener("touchstart",n,{passive:!1}),e.addEventListener("touchend",i,{passive:!1}),e.addEventListener("touchcancel",i,{passive:!1}),e.addEventListener("mousedown",n),e.addEventListener("mouseup",i),e.addEventListener("mouseleave",i)}ec("touch-left-btn","left");ec("touch-right-btn","right");ec("touch-nitro-btn","nitro");
