(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="174",Uh=0,fc=1,Nh=2,Rl=1,Pl=2,zn=3,ni=0,Ue=1,Pe=2,jn=0,$i=1,fe=2,uc=3,pc=4,Fh=5,gi=100,zh=101,Oh=102,kh=103,Bh=104,Gh=200,Hh=201,Vh=202,Wh=203,Hr=204,Vr=205,Xh=206,Yh=207,qh=208,Zh=209,$h=210,Kh=211,Jh=212,jh=213,Qh=214,Wr=0,Xr=1,Yr=2,ts=3,qr=4,Zr=5,$r=6,Kr=7,Il=0,td=1,ed=2,Qn=0,nd=1,id=2,sd=3,Ll=4,od=5,rd=6,ad=7,Dl=300,es=301,ns=302,Uo=303,Jr=304,qo=306,se=1e3,_i=1001,jr=1002,rn=1003,cd=1004,qs=1005,An=1006,rr=1007,vi=1008,Hn=1009,Ul=1010,Nl=1011,Ps=1012,za=1013,Mi=1014,Cn=1015,Bs=1016,Oa=1017,ka=1018,is=1020,Fl=35902,zl=1021,Ol=1022,Mn=1023,kl=1024,Bl=1025,Ki=1026,ss=1027,Ba=1028,Ga=1029,Gl=1030,Ha=1031,Va=1033,To=33776,Eo=33777,Ao=33778,Co=33779,Qr=35840,ta=35841,ea=35842,na=35843,ia=36196,sa=37492,oa=37496,ra=37808,aa=37809,ca=37810,la=37811,ha=37812,da=37813,fa=37814,ua=37815,pa=37816,ma=37817,ga=37818,xa=37819,_a=37820,va=37821,Ro=36492,Ma=36494,wa=36495,Hl=36283,ya=36284,Sa=36285,ba=36286,ld=3200,hd=3201,Vl=0,dd=1,Jn="",Ot="srgb",os="srgb-linear",No="linear",xe="srgb",Ai=7680,mc=519,fd=512,ud=513,pd=514,Wl=515,md=516,gd=517,xd=518,_d=519,Ta=35044,gc="300 es",kn=2e3,Fo=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xc=1234567;const Es=Math.PI/180,Is=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Wa(s,t){return(s%t+t)%t}function vd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Md(s,t,e){return s!==t?(e-s)/(t-s):0}function As(s,t,e){return(1-e)*s+e*t}function wd(s,t,e,n){return As(s,t,1-Math.exp(-e*n))}function yd(s,t=1){return t-Math.abs(Wa(s,t*2)-t)}function Sd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Td(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ed(s,t){return s+Math.random()*(t-s)}function Ad(s){return s*(.5-Math.random())}function Cd(s){s!==void 0&&(xc=s);let t=xc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rd(s){return s*Es}function Pd(s){return s*Is}function Id(s){return(s&s-1)===0&&s!==0}function Ld(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Dd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ud(s,t,e,n,i){const o=Math.cos,r=Math.sin,c=o(e/2),l=r(e/2),a=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),f=r((t-n)/2),p=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(c*h,l*u,l*f,c*a);break;case"YZY":s.set(l*f,c*h,l*u,c*a);break;case"ZXZ":s.set(l*u,l*f,c*h,c*a);break;case"XZX":s.set(c*h,l*g,l*p,c*a);break;case"YXY":s.set(l*p,c*h,l*g,c*a);break;case"ZYZ":s.set(l*g,l*p,c*h,c*a);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const _e={DEG2RAD:Es,RAD2DEG:Is,generateUUID:Rn,clamp:ne,euclideanModulo:Wa,mapLinear:vd,inverseLerp:Md,lerp:As,damp:wd,pingpong:yd,smoothstep:Sd,smootherstep:bd,randInt:Td,randFloat:Ed,randFloatSpread:Ad,seededRandom:Cd,degToRad:Rd,radToDeg:Pd,isPowerOfTwo:Id,ceilPowerOfTwo:Ld,floorPowerOfTwo:Dd,setQuaternionFromProperEuler:Ud,normalize:pe,denormalize:_n};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,i,o,r,c,l,a){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,c,l,a)}set(t,e,n,i,o,r,c,l,a){const h=this.elements;return h[0]=t,h[1]=i,h[2]=c,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],c=n[3],l=n[6],a=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=i[0],m=i[3],d=i[6],v=i[1],M=i[4],_=i[7],b=i[2],E=i[5],C=i[8];return o[0]=r*x+c*v+l*b,o[3]=r*m+c*M+l*E,o[6]=r*d+c*_+l*C,o[1]=a*x+h*v+u*b,o[4]=a*m+h*M+u*E,o[7]=a*d+h*_+u*C,o[2]=f*x+p*v+g*b,o[5]=f*m+p*M+g*E,o[8]=f*d+p*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],c=t[5],l=t[6],a=t[7],h=t[8];return e*r*h-e*c*a-n*o*h+n*c*l+i*o*a-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],c=t[5],l=t[6],a=t[7],h=t[8],u=h*r-c*a,f=c*l-h*o,p=a*o-r*l,g=e*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*a-h*n)*x,t[2]=(c*n-i*r)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-c*e)*x,t[6]=p*x,t[7]=(n*l-a*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,c){const l=Math.cos(o),a=Math.sin(o);return this.set(n*l,n*a,-n*(l*r+a*c)+r+t,-i*a,i*l,-i*(-a*r+l*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(ar.makeScale(t,e)),this}rotate(t){return this.premultiply(ar.makeRotation(-t)),this}translate(t,e){return this.premultiply(ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ar=new Qt;function Xl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){const s=zo("canvas");return s.style.display="block",s}const _c={};function ui(s){s in _c||(_c[s]=!0,console.warn(s))}function Fd(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function zd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Od(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const vc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){const s={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===xe&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?No:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[os]:{primaries:t,whitePoint:n,transfer:No,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}const ce=kd();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ci;class Bd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=zo("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Bn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gd=0;class Xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,c=i.length;r<c;r++)i[r].isDataTexture?o.push(cr(i[r].image)):o.push(cr(i[r]))}else o=cr(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hd=0;class qe extends as{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=_i,i=_i,o=An,r=vi,c=Mn,l=Hn,a=qe.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Rn(),this.name="",this.source=new Xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case se:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case se:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Dl;qe.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,a=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(a+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(a+1)/2,_=(p+1)/2,b=(d+1)/2,E=(h+f)/4,C=(u+x)/4,L=(g+m)/4;return M>_&&M>b?M<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(M),i=E/n,o=C/n):_>b?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=E/i,o=L/i):b<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(b),n=C/o,i=L/o),this.set(n,i,o,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((a+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vd extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new qe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let c=0;c<r;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Vd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yl extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wd extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,c){let l=n[i+0],a=n[i+1],h=n[i+2],u=n[i+3];const f=o[r+0],p=o[r+1],g=o[r+2],x=o[r+3];if(c===0){t[e+0]=l,t[e+1]=a,t[e+2]=h,t[e+3]=u;return}if(c===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||a!==p||h!==g){let m=1-c;const d=l*f+a*p+h*g+u*x,v=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const b=Math.sqrt(M),E=Math.atan2(b,d*v);m=Math.sin(m*E)/b,c=Math.sin(c*E)/b}const _=c*v;if(l=l*m+f*_,a=a*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-c){const b=1/Math.sqrt(l*l+a*a+h*h+u*u);l*=b,a*=b,h*=b,u*=b}}t[e]=l,t[e+1]=a,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const c=n[i],l=n[i+1],a=n[i+2],h=n[i+3],u=o[r],f=o[r+1],p=o[r+2],g=o[r+3];return t[e]=c*g+h*u+l*p-a*f,t[e+1]=l*g+h*f+a*u-c*p,t[e+2]=a*g+h*p+c*f-l*u,t[e+3]=h*g-c*u-l*f-a*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,c=Math.cos,l=Math.sin,a=c(n/2),h=c(i/2),u=c(o/2),f=l(n/2),p=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*u+a*p*g,this._y=a*p*u-f*h*g,this._z=a*h*g+f*p*u,this._w=a*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+a*p*g,this._y=a*p*u-f*h*g,this._z=a*h*g-f*p*u,this._w=a*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-a*p*g,this._y=a*p*u+f*h*g,this._z=a*h*g+f*p*u,this._w=a*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-a*p*g,this._y=a*p*u+f*h*g,this._z=a*h*g-f*p*u,this._w=a*h*u+f*p*g;break;case"YZX":this._x=f*h*u+a*p*g,this._y=a*p*u+f*h*g,this._z=a*h*g-f*p*u,this._w=a*h*u-f*p*g;break;case"XZY":this._x=f*h*u-a*p*g,this._y=a*p*u-f*h*g,this._z=a*h*g+f*p*u,this._w=a*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],c=e[5],l=e[9],a=e[2],h=e[6],u=e[10],f=n+c+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-a)*p,this._z=(r-i)*p}else if(n>c&&n>u){const p=2*Math.sqrt(1+n-c-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(o+a)/p}else if(c>u){const p=2*Math.sqrt(1+c-n-u);this._w=(o-a)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-c);this._w=(r-i)/p,this._x=(o+a)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,c=e._x,l=e._y,a=e._z,h=e._w;return this._x=n*h+r*c+i*a-o*l,this._y=i*h+r*l+o*c-n*a,this._z=o*h+r*a+n*l-i*c,this._w=r*h-n*c-i*l-o*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let c=r*t._w+n*t._x+i*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-c*c;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const a=Math.sqrt(l),h=Math.atan2(a,c),u=Math.sin((1-e)*h)/a,f=Math.sin(e*h)/a;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,c=t.z,l=t.w,a=2*(r*i-c*n),h=2*(c*e-o*i),u=2*(o*n-r*e);return this.x=e+l*a+r*u-c*h,this.y=n+l*h+c*a-o*u,this.z=i+l*u+o*h-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,c=e.y,l=e.z;return this.x=i*l-o*c,this.y=o*r-n*l,this.z=n*c-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lr.copy(this).projectOnVector(t),this.sub(lr)}reflect(t){return this.sub(lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lr=new U,wc=new Gs;class Ti{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,c=o.count;r<c;r++)t.isMesh===!0?t.getVertexPosition(r,mn):mn.fromBufferAttribute(o,r),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),$s.subVectors(this.max,fs),Ri.subVectors(t.a,fs),Pi.subVectors(t.b,fs),Ii.subVectors(t.c,fs),Vn.subVectors(Pi,Ri),Wn.subVectors(Ii,Pi),ri.subVectors(Ri,Ii);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ri.z,ri.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ri.z,0,-ri.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ri.y,ri.x,0];return!hr(e,Ri,Pi,Ii,$s)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,Ri,Pi,Ii,$s))?!1:(Ks.crossVectors(Vn,Wn),e=[Ks.x,Ks.y,Ks.z],hr(e,Ri,Pi,Ii,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new U,new U,new U,new U,new U,new U,new U,new U],mn=new U,Zs=new Ti,Ri=new U,Pi=new U,Ii=new U,Vn=new U,Wn=new U,ri=new U,fs=new U,$s=new U,Ks=new U,ai=new U;function hr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ai.fromArray(s,o);const c=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=t.dot(ai),a=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,a,h),Math.min(l,a,h))>c)return!1}return!0}const Xd=new Ti,us=new U,dr=new U;class Hs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xd.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(dr)),this.expandByPoint(us.copy(t.center).sub(dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new U,fr=new U,Js=new U,Xn=new U,ur=new U,js=new U,pr=new U;class Yd{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fr.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(fr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Js),c=Xn.dot(this.direction),l=-Xn.dot(Js),a=Xn.lengthSq(),h=Math.abs(1-r*r);let u,f,p,g;if(h>0)if(u=r*l-c,f=r*c-l,g=o*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+r*f+2*c)+f*(r*u+f+2*l)+a}else f=o,u=Math.max(0,-(r*f+c)),p=-u*u+f*(f+2*l)+a;else f=-o,u=Math.max(0,-(r*f+c)),p=-u*u+f*(f+2*l)+a;else f<=-g?(u=Math.max(0,-(-r*o+c)),f=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+f*(f+2*l)+a):f<=g?(u=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+a):(u=Math.max(0,-(r*o+c)),f=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+f*(f+2*l)+a);else f=r>0?-o:o,u=Math.max(0,-(r*f+c)),p=-u*u+f*(f+2*l)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fr).addScaledVector(Js,f),p}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),c=n-r,l=n+r;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,c,l;const a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return a>=0?(n=(t.min.x-f.x)*a,i=(t.max.x-f.x)*a):(n=(t.max.x-f.x)*a,i=(t.min.x-f.x)*a),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(c=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(c=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||c>i)||((c>n||n!==n)&&(n=c),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,o){ur.subVectors(e,t),js.subVectors(n,t),pr.crossVectors(ur,js);let r=this.direction.dot(pr),c;if(r>0){if(i)return null;c=1}else if(r<0)c=-1,r=-r;else return null;Xn.subVectors(this.origin,t);const l=c*this.direction.dot(js.crossVectors(Xn,js));if(l<0)return null;const a=c*this.direction.dot(ur.cross(Xn));if(a<0||l+a>r)return null;const h=-c*Xn.dot(pr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,o,r,c,l,a,h,u,f,p,g,x,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,c,l,a,h,u,f,p,g,x,m)}set(t,e,n,i,o,r,c,l,a,h,u,f,p,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=o,d[5]=r,d[9]=c,d[13]=l,d[2]=a,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Li.setFromMatrixColumn(t,0).length(),o=1/Li.setFromMatrixColumn(t,1).length(),r=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),c=Math.sin(n),l=Math.cos(i),a=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,p=r*u,g=c*h,x=c*u;e[0]=l*h,e[4]=-l*u,e[8]=a,e[1]=p+g*a,e[5]=f-x*a,e[9]=-c*l,e[2]=x-f*a,e[6]=g+p*a,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=a*h,x=a*u;e[0]=f+x*c,e[4]=g*c-p,e[8]=r*a,e[1]=r*u,e[5]=r*h,e[9]=-c,e[2]=p*c-g,e[6]=x+f*c,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=a*h,x=a*u;e[0]=f-x*c,e[4]=-r*u,e[8]=g+p*c,e[1]=p+g*c,e[5]=r*h,e[9]=x-f*c,e[2]=-r*a,e[6]=c,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,p=r*u,g=c*h,x=c*u;e[0]=l*h,e[4]=g*a-p,e[8]=f*a+x,e[1]=l*u,e[5]=x*a+f,e[9]=p*a-g,e[2]=-a,e[6]=c*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,p=r*a,g=c*l,x=c*a;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=r*h,e[9]=-c*h,e[2]=-a*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*l,p=r*a,g=c*l,x=c*a;e[0]=l*h,e[4]=-u,e[8]=a*h,e[1]=f*u+x,e[5]=r*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=c*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Zd)}lookAt(t,e,n){const i=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Yn.crossVectors(n,en),Yn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Yn.crossVectors(n,en)),Yn.normalize(),Qs.crossVectors(en,Yn),i[0]=Yn.x,i[4]=Qs.x,i[8]=en.x,i[1]=Yn.y,i[5]=Qs.y,i[9]=en.y,i[2]=Yn.z,i[6]=Qs.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],c=n[4],l=n[8],a=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],v=n[3],M=n[7],_=n[11],b=n[15],E=i[0],C=i[4],L=i[8],S=i[12],w=i[1],R=i[5],N=i[9],F=i[13],H=i[2],Z=i[6],k=i[10],K=i[14],J=i[3],ht=i[7],dt=i[11],yt=i[15];return o[0]=r*E+c*w+l*H+a*J,o[4]=r*C+c*R+l*Z+a*ht,o[8]=r*L+c*N+l*k+a*dt,o[12]=r*S+c*F+l*K+a*yt,o[1]=h*E+u*w+f*H+p*J,o[5]=h*C+u*R+f*Z+p*ht,o[9]=h*L+u*N+f*k+p*dt,o[13]=h*S+u*F+f*K+p*yt,o[2]=g*E+x*w+m*H+d*J,o[6]=g*C+x*R+m*Z+d*ht,o[10]=g*L+x*N+m*k+d*dt,o[14]=g*S+x*F+m*K+d*yt,o[3]=v*E+M*w+_*H+b*J,o[7]=v*C+M*R+_*Z+b*ht,o[11]=v*L+M*N+_*k+b*dt,o[15]=v*S+M*F+_*K+b*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],c=t[5],l=t[9],a=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+o*l*u-i*a*u-o*c*f+n*a*f+i*c*p-n*l*p)+x*(+e*l*p-e*a*f+o*r*f-i*r*p+i*a*h-o*l*h)+m*(+e*a*u-e*c*p-o*r*u+n*r*p+o*c*h-n*a*h)+d*(-i*c*h-e*l*u+e*c*f+i*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],c=t[5],l=t[6],a=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],v=u*m*a-x*f*a+x*l*p-c*m*p-u*l*d+c*f*d,M=g*f*a-h*m*a-g*l*p+r*m*p+h*l*d-r*f*d,_=h*x*a-g*u*a+g*c*p-r*x*p-h*c*d+r*u*d,b=g*u*l-h*x*l-g*c*f+r*x*f+h*c*m-r*u*m,E=e*v+n*M+i*_+o*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=v*C,t[1]=(x*f*o-u*m*o-x*i*p+n*m*p+u*i*d-n*f*d)*C,t[2]=(c*m*o-x*l*o+x*i*a-n*m*a-c*i*d+n*l*d)*C,t[3]=(u*l*o-c*f*o-u*i*a+n*f*a+c*i*p-n*l*p)*C,t[4]=M*C,t[5]=(h*m*o-g*f*o+g*i*p-e*m*p-h*i*d+e*f*d)*C,t[6]=(g*l*o-r*m*o-g*i*a+e*m*a+r*i*d-e*l*d)*C,t[7]=(r*f*o-h*l*o+h*i*a-e*f*a-r*i*p+e*l*p)*C,t[8]=_*C,t[9]=(g*u*o-h*x*o-g*n*p+e*x*p+h*n*d-e*u*d)*C,t[10]=(r*x*o-g*c*o+g*n*a-e*x*a-r*n*d+e*c*d)*C,t[11]=(h*c*o-r*u*o-h*n*a+e*u*a+r*n*p-e*c*p)*C,t[12]=b*C,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*C,t[14]=(g*c*i-r*x*i-g*n*l+e*x*l+r*n*m-e*c*m)*C,t[15]=(r*u*i-h*c*i+h*n*l-e*u*l-r*n*f+e*c*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,c=t.y,l=t.z,a=o*r,h=o*c;return this.set(a*r+n,a*c-i*l,a*l+i*c,0,a*c+i*l,h*c+n,h*l-i*r,0,a*l-i*c,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,c=e._z,l=e._w,a=o+o,h=r+r,u=c+c,f=o*a,p=o*h,g=o*u,x=r*h,m=r*u,d=c*u,v=l*a,M=l*h,_=l*u,b=n.x,E=n.y,C=n.z;return i[0]=(1-(x+d))*b,i[1]=(p+_)*b,i[2]=(g-M)*b,i[3]=0,i[4]=(p-_)*E,i[5]=(1-(f+d))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+M)*C,i[9]=(m-v)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Li.set(i[0],i[1],i[2]).length();const r=Li.set(i[4],i[5],i[6]).length(),c=Li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);const a=1/o,h=1/r,u=1/c;return gn.elements[0]*=a,gn.elements[1]*=a,gn.elements[2]*=a,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=o,n.y=r,n.z=c,this}makePerspective(t,e,n,i,o,r,c=kn){const l=this.elements,a=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let p,g;if(c===kn)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(c===Fo)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=a,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,c=kn){const l=this.elements,a=1/(e-t),h=1/(n-i),u=1/(r-o),f=(e+t)*a,p=(n+i)*h;let g,x;if(c===kn)g=(r+o)*u,x=-2*u;else if(c===Fo)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=2*a,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new U,gn=new ge,qd=new U(0,0,0),Zd=new U(1,1,1),Yn=new U,Qs=new U,en=new U,yc=new ge,Sc=new Gs;class wn{constructor(t=0,e=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],c=i[8],l=i[1],a=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const bc=new U,Di=new Gs,Un=new ge,to=new U,ps=new U,Kd=new U,Jd=new Gs,Tc=new U(1,0,0),Ec=new U(0,1,0),Ac=new U(0,0,1),Cc={type:"added"},jd={type:"removed"},Ui={type:"childadded",child:null},mr={type:"childremoved",child:null};class Ne extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new U,e=new wn,n=new Gs,i=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ps,to,this.up):Un.lookAt(to,ps,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Un),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),mr.child=t,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cc),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let a=0,h=l.length;a<h;a++){const u=l[a];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,a=this.material.length;l<a;l++)c.push(o(t.materials,this.material[l]));i.material=c}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];i.animations.push(o(t.animations,l))}}if(e){const c=r(t.geometries),l=r(t.materials),a=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(c){const l=[];for(const a in c){const h=c[a];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new U,Nn=new U,gr=new U,Fn=new U,Ni=new U,Fi=new U,Rc=new U,xr=new U,_r=new U,vr=new U,Mr=new ve,wr=new ve,yr=new ve;class hn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){xn.subVectors(i,e),Nn.subVectors(n,e),gr.subVectors(t,e);const r=xn.dot(xn),c=xn.dot(Nn),l=xn.dot(gr),a=Nn.dot(Nn),h=Nn.dot(gr),u=r*a-c*c;if(u===0)return o.set(0,0,0),null;const f=1/u,p=(a*l-c*h)*f,g=(r*h-c*l)*f;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,o,r,c,l){return this.getBarycoord(t,e,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Fn.x),l.addScaledVector(r,Fn.y),l.addScaledVector(c,Fn.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Mr.setScalar(0),wr.setScalar(0),yr.setScalar(0),Mr.fromBufferAttribute(t,e),wr.fromBufferAttribute(t,n),yr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Mr,o.x),r.addScaledVector(wr,o.y),r.addScaledVector(yr,o.z),r}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),Nn.subVectors(t,e),xn.cross(Nn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),xn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,c;Ni.subVectors(i,n),Fi.subVectors(o,n),xr.subVectors(t,n);const l=Ni.dot(xr),a=Fi.dot(xr);if(l<=0&&a<=0)return e.copy(n);_r.subVectors(t,i);const h=Ni.dot(_r),u=Fi.dot(_r);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*a;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ni,r);vr.subVectors(t,o);const p=Ni.dot(vr),g=Fi.dot(vr);if(g>=0&&p<=g)return e.copy(o);const x=p*a-l*g;if(x<=0&&a>=0&&g<=0)return c=a/(a-g),e.copy(n).addScaledVector(Fi,c);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Rc.subVectors(o,i),c=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Rc,c);const d=1/(m+x+f);return r=x*d,c=f*d,e.copy(n).addScaledVector(Ni,r).addScaledVector(Fi,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Sr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ot){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Wa(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Sr(r,o,t+1/3),this.g=Sr(r,o,t),this.b=Sr(r,o,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=Ot){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],c=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ot){const n=Zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ot){return ce.fromWorkingColorSpace(We.copy(this),t),Math.round(ne(We.r*255,0,255))*65536+Math.round(ne(We.g*255,0,255))*256+Math.round(ne(We.b*255,0,255))}getHexString(t=Ot){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,o=We.b,r=Math.max(n,i,o),c=Math.min(n,i,o);let l,a;const h=(c+r)/2;if(c===r)l=0,a=0;else{const u=r-c;switch(a=h<=.5?u/(r+c):u/(2-r-c),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=a,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ot){ce.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==Ot?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(eo);const n=As(qn.h,eo.h,e),i=As(qn.s,eo.s,e),o=As(qn.l,eo.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Kt;Kt.NAMES=Zl;let Qd=0;class cs extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=$i,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Vr,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Vr&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const c in o){const l=o[c];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class le extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new U,no=new vt;let tf=0;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),o=pe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ta&&(t.usage=this.usage),t}}class $l extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kl extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ef=0;const ln=new ge,br=new Ne,zi=new U,nn=new Ti,ms=new Ti,Oe=new U;class Le extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xl(t)?Kl:$l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Qt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return br.lookAt(t),br.updateMatrix(),this.applyMatrix4(br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const c=e[o];ms.setFromBufferAttribute(c),this.morphTargetsRelative?(Oe.addVectors(nn.min,ms.min),nn.expandByPoint(Oe),Oe.addVectors(nn.max,ms.max),nn.expandByPoint(Oe)):(nn.expandByPoint(ms.min),nn.expandByPoint(ms.max))}nn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Oe.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let o=0,r=e.length;o<r;o++){const c=e[o],l=this.morphTargetsRelative;for(let a=0,h=c.count;a<h;a++)Oe.fromBufferAttribute(c,a),l&&(zi.fromBufferAttribute(t,a),Oe.add(zi)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),c=[],l=[];for(let L=0;L<n.count;L++)c[L]=new U,l[L]=new U;const a=new U,h=new U,u=new U,f=new vt,p=new vt,g=new vt,x=new U,m=new U;function d(L,S,w){a.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(o,L),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,w),h.sub(a),u.sub(a),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),c[L].add(x),c[S].add(x),c[w].add(x),l[L].add(m),l[S].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,S=v.length;L<S;++L){const w=v[L],R=w.start,N=w.count;for(let F=R,H=R+N;F<H;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new U,_=new U,b=new U,E=new U;function C(L){b.fromBufferAttribute(i,L),E.copy(b);const S=c[L];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(E,S);const R=_.dot(l[L])<0?-1:1;r.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,S=v.length;L<S;++L){const w=v[L],R=w.start,N=w.count;for(let F=R,H=R+N;F<H;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new U,o=new U,r=new U,c=new U,l=new U,a=new U,h=new U,u=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),c.add(h),l.add(h),a.add(h),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,a.x,a.y,a.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(c,l){const a=c.array,h=c.itemSize,u=c.normalized,f=new a.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){c.isInterleavedBufferAttribute?p=l[x]*c.data.stride+c.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=a[p++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,i=this.attributes;for(const c in i){const l=i[c],a=t(l,n);e.setAttribute(c,a)}const o=this.morphAttributes;for(const c in o){const l=[],a=o[c];for(let h=0,u=a.length;h<u;h++){const f=a[h],p=t(f,n);l.push(p)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let c=0,l=r.length;c<l;c++){const a=r[c];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const a in l)l[a]!==void 0&&(t[a]=l[a]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const a=n[l];t.data.attributes[l]=a.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const a=this.morphAttributes[l],h=[];for(let u=0,f=a.length;u<f;u++){const p=a[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const a in i){const h=i[a];this.setAttribute(a,h.clone(e))}const o=t.morphAttributes;for(const a in o){const h=[],u=o[a];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let a=0,h=r.length;a<h;a++){const u=r[a];this.addGroup(u.start,u.count,u.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pc=new ge,ci=new Yd,io=new Hs,Ic=new U,so=new U,oo=new U,ro=new U,Tr=new U,ao=new U,Lc=new U,co=new U;class y extends Ne{constructor(t=new Le,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const c=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const c=this.morphTargetInfluences;if(o&&c){ao.set(0,0,0);for(let l=0,a=o.length;l<a;l++){const h=c[l],u=o[l];h!==0&&(Tr.fromBufferAttribute(u,t),r?ao.addScaledVector(Tr,h):ao.addScaledVector(Tr.sub(e),h))}e.add(ao)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(o),ci.copy(t.ray).recast(t.near),!(io.containsPoint(ci.origin)===!1&&(ci.intersectSphere(io,Ic)===null||ci.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Pc.copy(o).invert(),ci.copy(t.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,c=o.index,l=o.attributes.position,a=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,p=o.drawRange;if(c!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,b=M;_<b;_+=3){const E=c.getX(_),C=c.getX(_+1),L=c.getX(_+2);i=lo(this,d,t,n,a,h,u,E,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const v=c.getX(m),M=c.getX(m+1),_=c.getX(m+2);i=lo(this,r,t,n,a,h,u,v,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,b=M;_<b;_+=3){const E=_,C=_+1,L=_+2;i=lo(this,d,t,n,a,h,u,E,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const v=m,M=m+1,_=m+2;i=lo(this,r,t,n,a,h,u,v,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function nf(s,t,e,n,i,o,r,c){let l;if(t.side===Ue?l=n.intersectTriangle(r,o,i,!0,c):l=n.intersectTriangle(i,o,r,t.side===ni,c),l===null)return null;co.copy(c),co.applyMatrix4(s.matrixWorld);const a=e.ray.origin.distanceTo(co);return a<e.near||a>e.far?null:{distance:a,point:co.clone(),object:s}}function lo(s,t,e,n,i,o,r,c,l,a){s.getVertexPosition(c,so),s.getVertexPosition(l,oo),s.getVertexPosition(a,ro);const h=nf(s,t,e,n,so,oo,ro,Lc);if(h){const u=new U;hn.getBarycoord(Lc,so,oo,ro,u),i&&(h.uv=hn.getInterpolatedAttribute(i,c,l,a,u,new vt)),o&&(h.uv1=hn.getInterpolatedAttribute(o,c,l,a,u,new vt)),r&&(h.normal=hn.getInterpolatedAttribute(r,c,l,a,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:c,b:l,c:a,normal:new U,materialIndex:0};hn.getNormal(so,oo,ro,f.normal),h.face=f,h.barycoord=u}return h}class et extends Le{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const c=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],a=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(x,m,d,v,M,_,b,E,C,L,S){const w=_/C,R=b/L,N=_/2,F=b/2,H=E/2,Z=C+1,k=L+1;let K=0,J=0;const ht=new U;for(let dt=0;dt<k;dt++){const yt=dt*R-F;for(let it=0;it<Z;it++){const tt=it*w-N;ht[x]=tt*v,ht[m]=yt*M,ht[d]=H,a.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[d]=E>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(it/C),u.push(1-dt/L),K+=1}}for(let dt=0;dt<L;dt++)for(let yt=0;yt<C;yt++){const it=f+yt+Z*dt,tt=f+yt+Z*(dt+1),D=f+(yt+1)+Z*(dt+1),W=f+(yt+1)+Z*dt;l.push(it,tt,W),l.push(tt,D,W),J+=6}c.addGroup(p,J,S),p+=J,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){const t={};for(let e=0;e<s.length;e++){const n=rs(s[e]);for(const i in n)t[i]=n[i]}return t}function sf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const of={clone:rs,merge:Ke};var rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jl extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new U,Dc=new vt,Uc=new vt;class on extends jl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Uc),e.subVectors(Uc,Dc)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Es*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,a=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/a,i*=r.width/l,n*=r.height/a}const c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,ki=1;class cf extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(Oi,ki,t,e);i.layers=this.layers,this.add(i);const o=new on(Oi,ki,t,e);o.layers=this.layers,this.add(o);const r=new on(Oi,ki,t,e);r.layers=this.layers,this.add(r);const c=new on(Oi,ki,t,e);c.layers=this.layers,this.add(c);const l=new on(Oi,ki,t,e);l.layers=this.layers,this.add(l);const a=new on(Oi,ki,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,c,l]=e;for(const a of e)this.remove(a);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,c,l,a,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,c),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,a),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ql extends qe{constructor(t,e,n,i,o,r,c,l,a,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,i,o,r,c,l,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lf extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ql(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new et(5,5,5),o=new ii({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:jn});o.uniforms.tEquirect.value=e;const r=new y(i,o),c=e.minFilter;return e.minFilter===vi&&(e.minFilter=An),new cf(1,10,this).update(t,r),e.minFilter=c,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class Wt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const c=this._targetRay,l=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),d=this._getHandJoint(a,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;a.inputState.pinching&&f>p+g?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=p-g&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return c!==null&&(c.visible=i!==null),l!==null&&(l.visible=o!==null),a!==null&&(a.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class df extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ff{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new U;class Oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),o=pe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ie extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const gs=new U,Gi=new U,Hi=new U,Vi=new vt,xs=new vt,th=new ge,ho=new U,_s=new U,fo=new U,Nc=new vt,Ar=new vt,Fc=new vt;class De extends Ne{constructor(t=new Ie){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ff(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new Oo(n,3,0,!1)),Bi.setAttribute("uv",new Oo(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),th.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Hi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;uo(ho.set(-.5,-.5,0),Hi,r,Gi,i,o),uo(_s.set(.5,-.5,0),Hi,r,Gi,i,o),uo(fo.set(.5,.5,0),Hi,r,Gi,i,o),Nc.set(0,0),Ar.set(1,0),Fc.set(1,1);let c=t.ray.intersectTriangle(ho,_s,fo,!1,gs);if(c===null&&(uo(_s.set(-.5,.5,0),Hi,r,Gi,i,o),Ar.set(0,1),c=t.ray.intersectTriangle(ho,fo,_s,!1,gs),c===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:hn.getInterpolation(gs,ho,_s,fo,Nc,Ar,Fc,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function uo(s,t,e,n,i,o){Vi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(xs.x=o*Vi.x-i*Vi.y,xs.y=i*Vi.x+o*Vi.y):xs.copy(Vi),s.copy(t),s.x+=xs.x,s.y+=xs.y,s.applyMatrix4(th)}class uf extends qe{constructor(t=null,e=1,n=1,i,o,r,c,l,a=rn,h=rn,u,f){super(null,r,c,l,a,h,i,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zc extends fn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new ge,Oc=new ge,po=[],kc=new Ti,pf=new ge,vs=new y,Ms=new Hs;class Bc extends y{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),kc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(kc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Ms.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let c=0;c<n.length;c++)n[c]=i[r+c]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Wi),Oc.multiplyMatrices(n,Wi),vs.matrixWorld=Oc,vs.raycast(t,po);for(let r=0,c=po.length;r<c;r++){const l=po[r];l.instanceId=o,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new uf(new Float32Array(i*this.count),i,this.count,Ba,Cn));const o=this.morphTexture.source.data.data;let r=0;for(let a=0;a<n.length;a++)r+=n[a];const c=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=c,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cr=new U,mf=new U,gf=new Qt;class pi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Cr.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Cr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gf.getNormalMatrix(t),i=this.coplanarPoint(Cr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new Hs,mo=new U;class qa{constructor(t=new pi,e=new pi,n=new pi,i=new pi,o=new pi,r=new pi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(i),c[4].copy(o),c[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,i=t.elements,o=i[0],r=i[1],c=i[2],l=i[3],a=i[4],h=i[5],u=i[6],f=i[7],p=i[8],g=i[9],x=i[10],m=i[11],d=i[12],v=i[13],M=i[14],_=i[15];if(n[0].setComponents(l-o,f-a,m-p,_-d).normalize(),n[1].setComponents(l+o,f+a,m+p,_+d).normalize(),n[2].setComponents(l+r,f+h,m+g,_+v).normalize(),n[3].setComponents(l-r,f-h,m-g,_-v).normalize(),n[4].setComponents(l-c,f-u,m-x,_-M).normalize(),e===kn)n[5].setComponents(l+c,f+u,m+x,_+M).normalize();else if(e===Fo)n[5].setComponents(c,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zt extends qe{constructor(t,e,n,i,o,r,c,l,a){super(t,e,n,i,o,r,c,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eh extends qe{constructor(t,e,n,i,o,r,c,l,a,h=Ki){if(h!==Ki&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Mi),n===void 0&&h===ss&&(n=is),super(null,i,o,r,c,l,h,n,a),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let c=0,l=o-1,a;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),a=n[i]-r,a<0)c=i+1;else if(a>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],f=n[i+1]-h,p=(r-h)/f;return(i+p)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),c=this.getPoint(o),l=e||(r.isVector2?new vt:new U);return l.copy(c).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,i=[],o=[],r=[],c=new U,l=new ge;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new U)}o[0]=new U,r[0]=new U;let a=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=a&&(a=h,n.set(1,0,0)),u<=a&&(a=u,n.set(0,1,0)),f<=a&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],c),r[0].crossVectors(i[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),c.crossVectors(i[p-1],i[p]),c.length()>Number.EPSILON){c.normalize();const g=Math.acos(ne(i[p-1].dot(i[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(c,g))}r[p].crossVectors(i[p],o[p])}if(e===!0){let p=Math.acos(ne(o[0].dot(o[t]),-1,1));p/=t,i[0].dot(c.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Za extends Pn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=c,this.aRotation=l}getPoint(t,e=new vt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const c=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(c),a=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=a-this.aY;l=f*h-p*u+this.aX,a=f*u+p*h+this.aY}return n.set(l,a)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xf extends Za{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function $a(){let s=0,t=0,e=0,n=0;function i(o,r,c,l){s=o,t=c,e=-3*o+3*r-2*c-l,n=2*o-2*r+c+l}return{initCatmullRom:function(o,r,c,l,a){i(r,c,a*(c-o),a*(l-r))},initNonuniformCatmullRom:function(o,r,c,l,a,h,u){let f=(r-o)/a-(c-o)/(a+h)+(c-r)/h,p=(c-r)/h-(l-r)/(h+u)+(l-c)/u;f*=h,p*=h,i(r,c,f,p)},calc:function(o){const r=o*o,c=r*o;return s+t*o+e*r+n*c}}}const go=new U,Rr=new $a,Pr=new $a,Ir=new $a;class Se extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let c=Math.floor(r),l=r-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let a,h;this.closed||c>0?a=i[(c-1)%o]:(go.subVectors(i[0],i[1]).add(i[0]),a=go);const u=i[c%o],f=i[(c+1)%o];if(this.closed||c+2<o?h=i[(c+2)%o]:(go.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=go),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(a.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rr.initNonuniformCatmullRom(a.x,u.x,f.x,h.x,g,x,m),Pr.initNonuniformCatmullRom(a.y,u.y,f.y,h.y,g,x,m),Ir.initNonuniformCatmullRom(a.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Rr.initCatmullRom(a.x,u.x,f.x,h.x,this.tension),Pr.initCatmullRom(a.y,u.y,f.y,h.y,this.tension),Ir.initCatmullRom(a.z,u.z,f.z,h.z,this.tension));return n.set(Rr.calc(l),Pr.calc(l),Ir.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gc(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,c=s*s,l=s*c;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*c+o*s+e}function _f(s,t){const e=1-s;return e*e*t}function vf(s,t){return 2*(1-s)*s*t}function Mf(s,t){return s*s*t}function Cs(s,t,e,n){return _f(s,t)+vf(s,e)+Mf(s,n)}function wf(s,t){const e=1-s;return e*e*e*t}function yf(s,t){const e=1-s;return 3*e*e*s*t}function Sf(s,t){return 3*(1-s)*s*s*t}function bf(s,t){return s*s*s*t}function Rs(s,t,e,n,i){return wf(s,t)+yf(s,e)+Sf(s,n)+bf(s,i)}class nh extends Pn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){const n=e,i=this.v0,o=this.v1,r=this.v2,c=this.v3;return n.set(Rs(t,i.x,o.x,r.x,c.x),Rs(t,i.y,o.y,r.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tf extends Pn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,o=this.v1,r=this.v2,c=this.v3;return n.set(Rs(t,i.x,o.x,r.x,c.x),Rs(t,i.y,o.y,r.y,c.y),Rs(t,i.z,o.z,r.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ih extends Pn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ef extends Pn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sh extends Pn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Cs(t,i.x,o.x,r.x),Cs(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Pn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Cs(t,i.x,o.x,r.x),Cs(t,i.y,o.y,r.y),Cs(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),c=o-r,l=i[r===0?r:r-1],a=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Gc(c,l.x,a.x,h.x,u.x),Gc(c,l.y,a.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new vt().fromArray(i))}return this}}var ko=Object.freeze({__proto__:null,ArcCurve:xf,CatmullRomCurve3:Se,CubicBezierCurve:nh,CubicBezierCurve3:Tf,EllipseCurve:Za,LineCurve:ih,LineCurve3:Ef,QuadraticBezierCurve:sh,QuadraticBezierCurve3:oh,SplineCurve:rh});class Af extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,c=this.curves[o],l=c.getLength(),a=l===0?0:1-r/l;return c.getPointAt(a,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],c=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(c);for(let a=0;a<l.length;a++){const h=l[a];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ko[i.type]().fromJSON(i))}return this}}class Ls extends Af{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ih(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new sh(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const c=new nh(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(o,r));return this.curves.push(c),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,c,l){const a=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+a,e+h,n,i,o,r,c,l),this}absellipse(t,e,n,i,o,r,c,l){const a=new Za(t,e,n,i,o,r,c,l);if(this.curves.length>0){const u=a.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(a);const h=a.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ls extends Le{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);const o=[],r=[],c=[],l=[],a=[],h=1/e,u=new U,f=new vt,p=new U,g=new U,x=new U;let m=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*i,_=Math.sin(M),b=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*b,r.push(u.x,u.y,u.z),f.x=v/e,f.y=E/(t.length-1),c.push(f.x,f.y);const C=l[3*E+0]*_,L=l[3*E+1],S=l[3*E+0]*b;a.push(C,L,S)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,b=_,E=_+t.length,C=_+t.length+1,L=_+1;o.push(b,E,L),o.push(C,L,E)}this.setIndex(o),this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(c,2)),this.setAttribute("normal",new ie(a,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.points,t.segments,t.phiStart,t.phiLength)}}class Tn extends ls{constructor(t=1,e=1,n=4,i=8){const o=new Ls;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Tn(t.radius,t.length,t.capSegments,t.radialSegments)}}class yi extends Le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],c=[],l=[],a=new U,h=new vt;r.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*i;a.x=t*Math.cos(p),a.y=t*Math.sin(p),r.push(a.x,a.y,a.z),c.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Mt extends Le{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:c,thetaLength:l};const a=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],f=[],p=[];let g=0;const x=[],m=n/2;let d=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(p,2));function v(){const _=new U,b=new U;let E=0;const C=(e-t)/n;for(let L=0;L<=o;L++){const S=[],w=L/o,R=w*(e-t)+t;for(let N=0;N<=i;N++){const F=N/i,H=F*l+c,Z=Math.sin(H),k=Math.cos(H);b.x=R*Z,b.y=-w*n+m,b.z=R*k,u.push(b.x,b.y,b.z),_.set(Z,C,k).normalize(),f.push(_.x,_.y,_.z),p.push(F,1-w),S.push(g++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<o;S++){const w=x[S][L],R=x[S+1][L],N=x[S+1][L+1],F=x[S][L+1];(t>0||S!==0)&&(h.push(w,R,F),E+=3),(e>0||S!==o-1)&&(h.push(R,N,F),E+=3)}a.addGroup(d,E,0),d+=E}function M(_){const b=g,E=new vt,C=new U;let L=0;const S=_===!0?t:e,w=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;const R=g;for(let N=0;N<=i;N++){const H=N/i*l+c,Z=Math.cos(H),k=Math.sin(H);C.x=S*k,C.y=m*w,C.z=S*Z,u.push(C.x,C.y,C.z),f.push(0,w,0),E.x=Z*.5+.5,E.y=k*.5*w+.5,p.push(E.x,E.y),g++}for(let N=0;N<i;N++){const F=b+N,H=R+N;_===!0?h.push(H,H+1,F):h.push(H+1,H,F),L+=3}a.addGroup(d,L,_===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Si extends Mt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,c=Math.PI*2){super(0,t,e,n,i,o,r,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:c}}static fromJSON(t){return new Si(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vs extends Le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];c(i),a(n),h(),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(o.slice(),3)),this.setAttribute("uv",new ie(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function c(v){const M=new U,_=new U,b=new U;for(let E=0;E<e.length;E+=3)p(e[E+0],M),p(e[E+1],_),p(e[E+2],b),l(M,_,b,v)}function l(v,M,_,b){const E=b+1,C=[];for(let L=0;L<=E;L++){C[L]=[];const S=v.clone().lerp(_,L/E),w=M.clone().lerp(_,L/E),R=E-L;for(let N=0;N<=R;N++)N===0&&L===E?C[L][N]=S:C[L][N]=S.clone().lerp(w,N/R)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){const w=Math.floor(S/2);S%2===0?(f(C[L][w+1]),f(C[L+1][w]),f(C[L][w])):(f(C[L][w+1]),f(C[L+1][w+1]),f(C[L+1][w]))}}function a(v){const M=new U;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new U;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=m(v)/2/Math.PI+.5,b=d(v)/Math.PI+.5;r.push(_,1-b)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],b=r[v+4],E=Math.max(M,_,b),C=Math.min(M,_,b);E>.9&&C<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),b<.2&&(r[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function p(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new U,M=new U,_=new U,b=new U,E=new vt,C=new vt,L=new vt;for(let S=0,w=0;S<o.length;S+=9,w+=6){v.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),E.set(r[w+0],r[w+1]),C.set(r[w+2],r[w+3]),L.set(r[w+4],r[w+5]),b.copy(v).add(M).add(_).divideScalar(3);const R=m(b);x(E,w+0,v,R),x(C,w+2,M,R),x(L,w+4,_,R)}}function x(v,M,_,b){b<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.vertices,t.indices,t.radius,t.details)}}class Zo extends Vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zo(t.radius,t.detail)}}class je extends Ls{constructor(t){super(t),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ls().fromJSON(i))}return this}}class Cf{static triangulate(t,e,n=2){const i=e&&e.length,o=i?e[0]*n:t.length;let r=ah(t,0,o,n,!0);const c=[];if(!r||r.next===r.prev)return c;let l,a,h,u,f,p,g;if(i&&(r=Df(t,e,r,n)),t.length>80*n){l=h=t[0],a=u=t[1];for(let x=n;x<o;x+=n)f=t[x],p=t[x+1],f<l&&(l=f),p<a&&(a=p),f>h&&(h=f),p>u&&(u=p);g=Math.max(h-l,u-a),g=g!==0?32767/g:0}return Ds(r,c,n,l,a,g,0),c}}function ah(s,t,e,n,i){let o,r;if(i===Wf(s,t,e,n)>0)for(o=t;o<e;o+=n)r=Hc(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=Hc(o,s[o],s[o+1],r);return r&&$o(r,r.next)&&(Ns(r),r=r.next),r}function bi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&($o(e,e.next)||be(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Of(s,n,i,o);let c=s,l,a;for(;s.prev!==s.next;){if(l=s.prev,a=s.next,o?Pf(s,n,i,o):Rf(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(a.i/e|0),Ns(s),s=a.next,c=a.next;continue}if(s=a,s===c){r?r===1?(s=If(bi(s),t,e),Ds(s,t,e,n,i,o,2)):r===2&&Lf(s,t,e,n,i,o):Ds(bi(s),t,e,n,i,o,1);break}}}function Rf(s){const t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,c=t.y,l=e.y,a=n.y,h=i<o?i<r?i:r:o<r?o:r,u=c<l?c<a?c:a:l<a?l:a,f=i>o?i>r?i:r:o>r?o:r,p=c>l?c>a?c:a:l>a?l:a;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Yi(i,c,o,l,r,a,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pf(s,t,e,n){const i=s.prev,o=s,r=s.next;if(be(i,o,r)>=0)return!1;const c=i.x,l=o.x,a=r.x,h=i.y,u=o.y,f=r.y,p=c<l?c<a?c:a:l<a?l:a,g=h<u?h<f?h:f:u<f?u:f,x=c>l?c>a?c:a:l>a?l:a,m=h>u?h>f?h:f:u>f?u:f,d=Ea(p,g,t,e,n),v=Ea(x,m,t,e,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=d&&_&&_.z<=v;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Yi(c,h,l,u,a,f,M.x,M.y)&&be(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&Yi(c,h,l,u,a,f,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Yi(c,h,l,u,a,f,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&Yi(c,h,l,u,a,f,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function If(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!$o(i,o)&&ch(i,n,n.next,o)&&Us(i,o)&&Us(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ns(n),Ns(n.next),n=s=o),n=n.next}while(n!==s);return bi(n)}function Lf(s,t,e,n,i,o){let r=s;do{let c=r.next.next;for(;c!==r.prev;){if(r.i!==c.i&&Gf(r,c)){let l=lh(r,c);r=bi(r,r.next),l=bi(l,l.next),Ds(r,t,e,n,i,o,0),Ds(l,t,e,n,i,o,0);return}c=c.next}r=r.next}while(r!==s)}function Df(s,t,e,n){const i=[];let o,r,c,l,a;for(o=0,r=t.length;o<r;o++)c=t[o]*n,l=o<r-1?t[o+1]*n:s.length,a=ah(s,c,l,n,!1),a===a.next&&(a.steiner=!0),i.push(Bf(a));for(i.sort(Uf),o=0;o<i.length;o++)e=Nf(i[o],e);return e}function Uf(s,t){return s.x-t.x}function Nf(s,t){const e=Ff(s,t);if(!e)return t;const n=lh(e,s);return bi(n,n.next),bi(e,e.next)}function Ff(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===o))return i}e=e.next}while(e!==t);if(!i)return null;const c=i,l=i.x,a=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=l&&o!==e.x&&Yi(r<a?o:n,r,l,a,r<a?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Us(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&zf(i,e)))&&(i=e,h=u)),e=e.next;while(e!==c);return i}function zf(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Of(s,t,e,n){let i=s;do i.z===0&&(i.z=Ea(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,kf(i)}function kf(s){let t,e,n,i,o,r,c,l,a=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,c=0,t=0;t<a&&(c++,n=n.nextZ,!!n);t++);for(l=a;c>0||l>0&&n;)c!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,c--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,a*=2}while(r>1);return s}function Ea(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Bf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Yi(s,t,e,n,i,o,r,c){return(i-r)*(t-c)>=(s-r)*(o-c)&&(s-r)*(n-c)>=(e-r)*(t-c)&&(e-r)*(o-c)>=(i-r)*(n-c)}function Gf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hf(s,t)&&(Us(s,t)&&Us(t,s)&&Vf(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||$o(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function $o(s,t){return s.x===t.x&&s.y===t.y}function ch(s,t,e,n){const i=_o(be(s,t,e)),o=_o(be(s,t,n)),r=_o(be(e,n,s)),c=_o(be(e,n,t));return!!(i!==o&&r!==c||i===0&&xo(s,e,t)||o===0&&xo(s,n,t)||r===0&&xo(e,s,n)||c===0&&xo(e,t,n))}function xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _o(s){return s>0?1:s<0?-1:0}function Hf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ch(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Us(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function Vf(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function lh(s,t){const e=new Aa(s.i,s.x,s.y),n=new Aa(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Hc(s,t,e,n){const i=new Aa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ns(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Aa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Wf(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class ti{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return ti.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Vc(t),Wc(n,t);let r=t.length;e.forEach(Vc);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Wc(n,e[l]);const c=Cf.triangulate(n,i);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}}function Vc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Wc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Xe extends Le{constructor(t=new je([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let c=0,l=t.length;c<l;c++){const a=t[c];r(a)}this.setAttribute("position",new ie(i,3)),this.setAttribute("uv",new ie(o,2)),this.computeVertexNormals();function r(c){const l=[],a=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Xf;let M,_=!1,b,E,C,L;d&&(M=d.getSpacedPoints(h),_=!0,f=!1,b=d.computeFrenetFrames(h,!1),E=new U,C=new U,L=new U),f||(m=0,p=0,g=0,x=0);const S=c.extractPoints(a);let w=S.shape;const R=S.holes;if(!ti.isClockWise(w)){w=w.reverse();for(let B=0,G=R.length;B<G;B++){const A=R[B];ti.isClockWise(A)&&(R[B]=A.reverse())}}const F=ti.triangulateShape(w,R),H=w;for(let B=0,G=R.length;B<G;B++){const A=R[B];w=w.concat(A)}function Z(B,G,A){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(G,A)}const k=w.length,K=F.length;function J(B,G,A){let xt,ct,_t;const $=B.x-G.x,pt=B.y-G.y,rt=A.x-B.x,P=A.y-B.y,T=$*$+pt*pt,Y=$*P-pt*rt;if(Math.abs(Y)>Number.EPSILON){const st=Math.sqrt(T),mt=Math.sqrt(rt*rt+P*P),ft=G.x-pt/st,At=G.y+$/st,Tt=A.x-P/mt,St=A.y+rt/mt,zt=((Tt-ft)*P-(St-At)*rt)/($*P-pt*rt);xt=ft+$*zt-B.x,ct=At+pt*zt-B.y;const bt=xt*xt+ct*ct;if(bt<=2)return new vt(xt,ct);_t=Math.sqrt(bt/2)}else{let st=!1;$>Number.EPSILON?rt>Number.EPSILON&&(st=!0):$<-Number.EPSILON?rt<-Number.EPSILON&&(st=!0):Math.sign(pt)===Math.sign(P)&&(st=!0),st?(xt=-pt,ct=$,_t=Math.sqrt(T)):(xt=$,ct=pt,_t=Math.sqrt(T/2))}return new vt(xt/_t,ct/_t)}const ht=[];for(let B=0,G=H.length,A=G-1,xt=B+1;B<G;B++,A++,xt++)A===G&&(A=0),xt===G&&(xt=0),ht[B]=J(H[B],H[A],H[xt]);const dt=[];let yt,it=ht.concat();for(let B=0,G=R.length;B<G;B++){const A=R[B];yt=[];for(let xt=0,ct=A.length,_t=ct-1,$=xt+1;xt<ct;xt++,_t++,$++)_t===ct&&(_t=0),$===ct&&($=0),yt[xt]=J(A[xt],A[_t],A[$]);dt.push(yt),it=it.concat(yt)}for(let B=0;B<m;B++){const G=B/m,A=p*Math.cos(G*Math.PI/2),xt=g*Math.sin(G*Math.PI/2)+x;for(let ct=0,_t=H.length;ct<_t;ct++){const $=Z(H[ct],ht[ct],xt);z($.x,$.y,-A)}for(let ct=0,_t=R.length;ct<_t;ct++){const $=R[ct];yt=dt[ct];for(let pt=0,rt=$.length;pt<rt;pt++){const P=Z($[pt],yt[pt],xt);z(P.x,P.y,-A)}}}const tt=g+x;for(let B=0;B<k;B++){const G=f?Z(w[B],it[B],tt):w[B];_?(C.copy(b.normals[0]).multiplyScalar(G.x),E.copy(b.binormals[0]).multiplyScalar(G.y),L.copy(M[0]).add(C).add(E),z(L.x,L.y,L.z)):z(G.x,G.y,0)}for(let B=1;B<=h;B++)for(let G=0;G<k;G++){const A=f?Z(w[G],it[G],tt):w[G];_?(C.copy(b.normals[B]).multiplyScalar(A.x),E.copy(b.binormals[B]).multiplyScalar(A.y),L.copy(M[B]).add(C).add(E),z(L.x,L.y,L.z)):z(A.x,A.y,u/h*B)}for(let B=m-1;B>=0;B--){const G=B/m,A=p*Math.cos(G*Math.PI/2),xt=g*Math.sin(G*Math.PI/2)+x;for(let ct=0,_t=H.length;ct<_t;ct++){const $=Z(H[ct],ht[ct],xt);z($.x,$.y,u+A)}for(let ct=0,_t=R.length;ct<_t;ct++){const $=R[ct];yt=dt[ct];for(let pt=0,rt=$.length;pt<rt;pt++){const P=Z($[pt],yt[pt],xt);_?z(P.x,P.y+M[h-1].y,M[h-1].x+A):z(P.x,P.y,u+A)}}}D(),W();function D(){const B=i.length/3;if(f){let G=0,A=k*G;for(let xt=0;xt<K;xt++){const ct=F[xt];X(ct[2]+A,ct[1]+A,ct[0]+A)}G=h+m*2,A=k*G;for(let xt=0;xt<K;xt++){const ct=F[xt];X(ct[0]+A,ct[1]+A,ct[2]+A)}}else{for(let G=0;G<K;G++){const A=F[G];X(A[2],A[1],A[0])}for(let G=0;G<K;G++){const A=F[G];X(A[0]+k*h,A[1]+k*h,A[2]+k*h)}}n.addGroup(B,i.length/3-B,0)}function W(){const B=i.length/3;let G=0;O(H,G),G+=H.length;for(let A=0,xt=R.length;A<xt;A++){const ct=R[A];O(ct,G),G+=ct.length}n.addGroup(B,i.length/3-B,1)}function O(B,G){let A=B.length;for(;--A>=0;){const xt=A;let ct=A-1;ct<0&&(ct=B.length-1);for(let _t=0,$=h+m*2;_t<$;_t++){const pt=k*_t,rt=k*(_t+1),P=G+xt+pt,T=G+ct+pt,Y=G+ct+rt,st=G+xt+rt;nt(P,T,Y,st)}}}function z(B,G,A){l.push(B),l.push(G),l.push(A)}function X(B,G,A){V(B),V(G),V(A);const xt=i.length/3,ct=v.generateTopUV(n,i,xt-3,xt-2,xt-1);ot(ct[0]),ot(ct[1]),ot(ct[2])}function nt(B,G,A,xt){V(B),V(G),V(xt),V(G),V(A),V(xt);const ct=i.length/3,_t=v.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);ot(_t[0]),ot(_t[1]),ot(_t[3]),ot(_t[1]),ot(_t[2]),ot(_t[3])}function V(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function ot(B){o.push(B.x),o.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yf(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const c=e[t.shapes[o]];n.push(c)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ko[i.type]().fromJSON(i)),new Xe(n,t.options)}}const Xf={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],c=t[n*3],l=t[n*3+1],a=t[i*3],h=t[i*3+1];return[new vt(o,r),new vt(c,l),new vt(a,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],c=t[e*3+1],l=t[e*3+2],a=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],x=t[o*3],m=t[o*3+1],d=t[o*3+2];return Math.abs(c-h)<Math.abs(r-a)?[new vt(r,1-l),new vt(a,1-u),new vt(f,1-g),new vt(x,1-d)]:[new vt(c,1-l),new vt(h,1-u),new vt(p,1-g),new vt(m,1-d)]}};function Yf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ko extends Vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ko(t.radius,t.detail)}}class Ka extends Vs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class Xt extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,c=Math.floor(n),l=Math.floor(i),a=c+1,h=l+1,u=t/c,f=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const v=d*f-r;for(let M=0;M<a;M++){const _=M*u-o;g.push(_,-v,0),x.push(0,0,1),m.push(M/c),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<c;v++){const M=v+a*d,_=v+a*(d+1),b=v+1+a*(d+1),E=v+1+a*d;p.push(M,_,E),p.push(_,b,E)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.widthSegments,t.heightSegments)}}class ji extends Le{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const c=[],l=[],a=[],h=[];let u=t;const f=(e-t)/i,p=new U,g=new vt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const d=o+m/n*r;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),a.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let d=0;d<n;d++){const v=d+m,M=v,_=v+n+1,b=v+n+2,E=v+1;c.push(M,_,E),c.push(_,b,E)}}this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Jo extends Le{constructor(t=new je([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],o=[],r=[];let c=0,l=0;if(Array.isArray(t)===!1)a(t);else for(let h=0;h<t.length;h++)a(t[h]),this.addGroup(c,l,h),c+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(i,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(r,2));function a(h){const u=i.length/3,f=h.extractPoints(e);let p=f.shape;const g=f.holes;ti.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const v=g[m];ti.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=ti.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const v=g[m];p=p.concat(v)}for(let m=0,d=p.length;m<d;m++){const v=p[m];i.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let m=0,d=x.length;m<d;m++){const v=x[m],M=v[0]+u,_=v[1]+u,b=v[2]+u;n.push(M,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return qf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,o=t.shapes.length;i<o;i++){const r=e[t.shapes[i]];n.push(r)}return new Jo(n,t.curveSegments)}}function qf(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Ge extends Le{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+c,Math.PI);let a=0;const h=[],u=new U,f=new U,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){const v=[],M=d/n;let _=0;d===0&&r===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const E=b/e;u.x=-t*Math.cos(i+E*o)*Math.sin(r+M*c),u.y=t*Math.cos(r+M*c),u.z=t*Math.sin(i+E*o)*Math.sin(r+M*c),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-M),v.push(a++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){const M=h[d][v+1],_=h[d][v],b=h[d+1][v],E=h[d+1][v+1];(d!==0||r>0)&&p.push(M,_,E),(d!==n-1||l<Math.PI)&&p.push(_,b,E)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ae extends Le{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],c=[],l=[],a=[],h=new U,u=new U,f=new U;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const x=g/i*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),a.push(g/i),a.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const x=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,v=(i+1)*p+g;r.push(x,m,v),r.push(m,d,v)}this.setIndex(r),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Me extends Le{constructor(t=new oh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const c=new U,l=new U,a=new vt;let h=new U;const u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(p,2));function x(){for(let M=0;M<e;M++)m(M);m(o===!1?e:0),v(),d()}function m(M){h=t.getPointAt(M/e,h);const _=r.normals[M],b=r.binormals[M];for(let E=0;E<=i;E++){const C=E/i*Math.PI*2,L=Math.sin(C),S=-Math.cos(C);l.x=S*_.x+L*b.x,l.y=S*_.y+L*b.y,l.z=S*_.z+L*b.z,l.normalize(),f.push(l.x,l.y,l.z),c.x=h.x+n*l.x,c.y=h.y+n*l.y,c.z=h.z+n*l.z,u.push(c.x,c.y,c.z)}}function d(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){const b=(i+1)*(M-1)+(_-1),E=(i+1)*M+(_-1),C=(i+1)*M+_,L=(i+1)*(M-1)+_;g.push(b,E,L),g.push(E,C,L)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)a.x=M/e,a.y=_/i,p.push(a.x,a.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Me(new ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class gt extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ye extends gt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Zf extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $f extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ja extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kf extends Ja{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Lr=new ge,Xc=new U,Yc=new U;class hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),Lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qc=new ge,ws=new U,Dr=new U;class Jf extends hh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(ws),Dr.copy(n.position),Dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dr),n.updateMatrixWorld(),i.makeTranslation(-ws.x,-ws.y,-ws.z),qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc)}}class Fs extends Ja{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dh extends jl{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,c=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=a*this.view.offsetX,r=o+a*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,c,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jf extends hh{constructor(){super(new dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zc extends Ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new jf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qf extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class tu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$c(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$c();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $c(){return performance.now()}function Kc(s,t,e,n){const i=eu(n);switch(e){case zl:return s*t;case kl:return s*t;case Bl:return s*t*2;case Ba:return s*t/i.components*i.byteLength;case Ga:return s*t/i.components*i.byteLength;case Gl:return s*t*2/i.components*i.byteLength;case Ha:return s*t*2/i.components*i.byteLength;case Ol:return s*t*3/i.components*i.byteLength;case Mn:return s*t*4/i.components*i.byteLength;case Va:return s*t*4/i.components*i.byteLength;case To:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ta:case na:return Math.max(s,16)*Math.max(t,8)/4;case Qr:case ea:return Math.max(s,8)*Math.max(t,8)/2;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ha:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Ma:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hl:case ya:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eu(s){switch(s){case Hn:case Ul:return{byteLength:1,components:1};case Ps:case Nl:case Bs:return{byteLength:2,components:1};case Oa:case ka:return{byteLength:2,components:4};case Mi:case za:case Cn:return{byteLength:4,components:1};case Fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fh(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function nu(s){const t=new WeakMap;function e(c,l){const a=c.array,h=c.usage,u=a.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,a,h),c.onUploadCallback();let p;if(a instanceof Float32Array)p=s.FLOAT;else if(a instanceof Uint16Array)c.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=s.SHORT;else if(a instanceof Uint32Array)p=s.UNSIGNED_INT;else if(a instanceof Int32Array)p=s.INT;else if(a instanceof Int8Array)p=s.BYTE;else if(a instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,a){const h=l.array,u=l.updateRanges;if(s.bindBuffer(a,c),u.length===0)s.bufferSubData(a,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];s.bufferSubData(a,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function r(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const a=t.get(c);if(a===void 0)t.set(c,e(c,l));else if(a.version<c.version){if(a.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,c,l),a.version=c.version}}return{get:i,remove:o,update:r}}var iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,su=`#ifdef USE_ALPHAHASH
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
#endif`,ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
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
#endif`,hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,du=`#ifdef USE_BATCHING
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
#endif`,fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gu=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Eu=`#define PI 3.141592653589793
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
} // validated`,Au=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Du="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wu=`#ifdef USE_GRADIENTMAP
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
}`,Xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zu=`uniform bool receiveShadow;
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
#endif`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,yp=`#define NORMAL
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:iu,alphahash_pars_fragment:su,alphamap_fragment:ou,alphamap_pars_fragment:ru,alphatest_fragment:au,alphatest_pars_fragment:cu,aomap_fragment:lu,aomap_pars_fragment:hu,batching_pars_vertex:du,batching_vertex:fu,begin_vertex:uu,beginnormal_vertex:pu,bsdfs:mu,iridescence_fragment:gu,bumpmap_pars_fragment:xu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:vu,clipping_planes_pars_vertex:Mu,clipping_planes_vertex:wu,color_fragment:yu,color_pars_fragment:Su,color_pars_vertex:bu,color_vertex:Tu,common:Eu,cube_uv_reflection_fragment:Au,defaultnormal_vertex:Cu,displacementmap_pars_vertex:Ru,displacementmap_vertex:Pu,emissivemap_fragment:Iu,emissivemap_pars_fragment:Lu,colorspace_fragment:Du,colorspace_pars_fragment:Uu,envmap_fragment:Nu,envmap_common_pars_fragment:Fu,envmap_pars_fragment:zu,envmap_pars_vertex:Ou,envmap_physical_pars_fragment:$u,envmap_vertex:ku,fog_vertex:Bu,fog_pars_vertex:Gu,fog_fragment:Hu,fog_pars_fragment:Vu,gradientmap_pars_fragment:Wu,lightmap_pars_fragment:Xu,lights_lambert_fragment:Yu,lights_lambert_pars_fragment:qu,lights_pars_begin:Zu,lights_toon_fragment:Ku,lights_toon_pars_fragment:Ju,lights_phong_fragment:ju,lights_phong_pars_fragment:Qu,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:c0,map_fragment:l0,map_pars_fragment:h0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:_0,morphtarget_vertex:v0,normal_fragment_begin:M0,normal_fragment_maps:w0,normal_pars_fragment:y0,normal_pars_vertex:S0,normal_vertex:b0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:k0,shadowmap_vertex:B0,shadowmask_pars_fragment:G0,skinbase_vertex:H0,skinning_pars_vertex:V0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:Y0,specularmap_pars_fragment:q0,tonemapping_fragment:Z0,tonemapping_pars_fragment:$0,transmission_fragment:K0,transmission_pars_fragment:J0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:op,cube_vert:rp,cube_frag:ap,depth_vert:cp,depth_frag:lp,distanceRGBA_vert:hp,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:up,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:xp,meshlambert_vert:_p,meshlambert_frag:vp,meshmatcap_vert:Mp,meshmatcap_frag:wp,meshnormal_vert:yp,meshnormal_frag:Sp,meshphong_vert:bp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Cp,meshtoon_frag:Rp,points_vert:Pp,points_frag:Ip,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},Pt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},bn={basic:{uniforms:Ke([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([Pt.points,Pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([Pt.common,Pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([Pt.sprite,Pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ke([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ke([Pt.lights,Pt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};bn.physical={uniforms:Ke([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const vo={r:0,b:0,g:0},hi=new wn,Fp=new ge;function zp(s,t,e,n,i,o,r){const c=new Kt(0);let l=o===!0?0:1,a,h,u=null,f=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const b=g(M);b===null?d(c,l):b&&b.isColor&&(d(b,1),_=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){const b=g(_);b&&(b.isCubeTexture||b.mapping===qo)?(h===void 0&&(h=new y(new et(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:rs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(_.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(hi)),h.material.toneMapped=ce.getTransfer(b.colorSpace)!==xe,(u!==b||f!==b.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(a===void 0&&(a=new y(new Xt(2,2),new ii({name:"BackgroundMaterial",uniforms:rs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=b,a.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,a.material.toneMapped=ce.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),a.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==s.toneMapping)&&(a.material.needsUpdate=!0,u=b,f=b.version,p=s.toneMapping),a.layers.enableAll(),M.unshift(a,a.geometry,a.material,0,0,null))}function d(M,_){M.getRGB(vo,Jl(s)),n.buffers.color.setClear(vo.r,vo.g,vo.b,_,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(M,_=1){c.set(M),l=_,d(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(c,l)},render:x,addToRenderList:m,dispose:v}}function Op(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let o=i,r=!1;function c(w,R,N,F,H){let Z=!1;const k=u(F,N,R);o!==k&&(o=k,a(o.object)),Z=p(w,F,N,H),Z&&g(w,F,N,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,_(w,R,N,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function a(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,N){const F=N.wireframe===!0;let H=n[w.id];H===void 0&&(H={},n[w.id]=H);let Z=H[R.id];Z===void 0&&(Z={},H[R.id]=Z);let k=Z[F];return k===void 0&&(k=f(l()),Z[F]=k),k}function f(w){const R=[],N=[],F=[];for(let H=0;H<e;H++)R[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:F,object:w,attributes:{},index:null}}function p(w,R,N,F){const H=o.attributes,Z=R.attributes;let k=0;const K=N.getAttributes();for(const J in K)if(K[J].location>=0){const dt=H[J];let yt=Z[J];if(yt===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;k++}return o.attributesNum!==k||o.index!==F}function g(w,R,N,F){const H={},Z=R.attributes;let k=0;const K=N.getAttributes();for(const J in K)if(K[J].location>=0){let dt=Z[J];dt===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor));const yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),H[J]=yt,k++}o.attributes=H,o.attributesNum=k,o.index=F}function x(){const w=o.newAttributes;for(let R=0,N=w.length;R<N;R++)w[R]=0}function m(w){d(w,0)}function d(w,R){const N=o.newAttributes,F=o.enabledAttributes,H=o.attributeDivisors;N[w]=1,F[w]===0&&(s.enableVertexAttribArray(w),F[w]=1),H[w]!==R&&(s.vertexAttribDivisor(w,R),H[w]=R)}function v(){const w=o.newAttributes,R=o.enabledAttributes;for(let N=0,F=R.length;N<F;N++)R[N]!==w[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function M(w,R,N,F,H,Z,k){k===!0?s.vertexAttribIPointer(w,R,N,H,Z):s.vertexAttribPointer(w,R,N,F,H,Z)}function _(w,R,N,F){x();const H=F.attributes,Z=N.getAttributes(),k=R.defaultAttributeValues;for(const K in Z){const J=Z[K];if(J.location>=0){let ht=H[K];if(ht===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),ht!==void 0){const dt=ht.normalized,yt=ht.itemSize,it=t.get(ht);if(it===void 0)continue;const tt=it.buffer,D=it.type,W=it.bytesPerElement,O=D===s.INT||D===s.UNSIGNED_INT||ht.gpuType===za;if(ht.isInterleavedBufferAttribute){const z=ht.data,X=z.stride,nt=ht.offset;if(z.isInstancedInterleavedBuffer){for(let V=0;V<J.locationSize;V++)d(J.location+V,z.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let V=0;V<J.locationSize;V++)m(J.location+V);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let V=0;V<J.locationSize;V++)M(J.location+V,yt/J.locationSize,D,dt,X*W,(nt+yt/J.locationSize*V)*W,O)}else{if(ht.isInstancedBufferAttribute){for(let z=0;z<J.locationSize;z++)d(J.location+z,ht.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let z=0;z<J.locationSize;z++)m(J.location+z);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let z=0;z<J.locationSize;z++)M(J.location+z,yt/J.locationSize,D,dt,yt*W,yt/J.locationSize*z*W,O)}}else if(k!==void 0){const dt=k[K];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(J.location,dt);break;case 3:s.vertexAttrib3fv(J.location,dt);break;case 4:s.vertexAttrib4fv(J.location,dt);break;default:s.vertexAttrib1fv(J.location,dt)}}}}v()}function b(){L();for(const w in n){const R=n[w];for(const N in R){const F=R[N];for(const H in F)h(F[H].object),delete F[H];delete R[N]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const N in R){const F=R[N];for(const H in F)h(F[H].object),delete F[H];delete R[N]}delete n[w.id]}function C(w){for(const R in n){const N=n[R];if(N[w.id]===void 0)continue;const F=N[w.id];for(const H in F)h(F[H].object),delete F[H];delete N[w.id]}}function L(){S(),r=!0,o!==i&&(o=i,a(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:L,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function kp(s,t,e){let n;function i(a){n=a}function o(a,h){s.drawArrays(n,a,h),e.update(h,n,1)}function r(a,h,u){u!==0&&(s.drawArraysInstanced(n,a,h,u),e.update(h,n,u))}function c(a,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(a,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<a.length;g++)r(a[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,a,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function Bp(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==Mn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(C){const L=C===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Hn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Cn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp";const h=l(a);h!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:c,precision:a,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:E}}function Gp(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new pi,c=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):a();else{const v=o?0:n,M=v*4;let _=d.clippingState||null;l.value=_,_=h(g,f,M,p);for(let b=0;b!==M;++b)_[b]=e[b];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function a(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const d=p+x*4,v=f.matrixWorldInverse;c.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,_=p;M!==x;++M,_+=4)r.copy(u[M]).applyMatrix4(v,c),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Hp(s){let t=new WeakMap;function e(r,c){return c===Uo?r.mapping=es:c===Jr&&(r.mapping=ns),r}function n(r){if(r&&r.isTexture){const c=r.mapping;if(c===Uo||c===Jr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const a=new lf(l.height);return a.fromEquirectangularTexture(s,r),t.set(r,a),r.addEventListener("dispose",i),e(a.texture,r.mapping)}else return null}}return r}function i(r){const c=r.target;c.removeEventListener("dispose",i);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const qi=4,Jc=[.125,.215,.35,.446,.526,.582],xi=20,Ur=new dh,jc=new Kt;let Nr=null,Fr=0,zr=0,Or=!1;const mi=(1+Math.sqrt(5))/2,Xi=1/mi,Qc=[new U(-mi,Xi,0),new U(mi,Xi,0),new U(-Xi,0,mi),new U(Xi,0,mi),new U(0,mi,-Xi),new U(0,mi,Xi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Vp=new U;class Ca{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:c=Vp}=o;Nr=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,c),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Fr,zr),this._renderer.xr.enabled=Or,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Bs,format:Mn,colorSpace:os,depthBuffer:!1},i=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(o)),this._blurMaterial=Xp(o,t,e)}return i}_compileMaterial(t){const e=new y(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,i,o){const l=new on(90,1,e,n),a=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(jc),u.toneMapping=Qn,u.autoClear=!1;const g=new le({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),x=new y(new et,g);let m=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(jc),m=!0);for(let v=0;v<6;v++){const M=v%3;M===0?(l.up.set(0,a[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[v],o.y,o.z)):M===1?(l.up.set(0,0,a[v]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[v],o.z)):(l.up.set(0,a[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[v]));const _=this._cubeSize;Mo(i,M*_,v>2?_:0,_,_),u.setRenderTarget(i),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===es||t.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new y(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;const l=this._cubeSize;Mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Qc[(i-o-1)%Qc.length];this._blur(t,o-1,o,r,c)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,c){const l=this._renderer,a=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new y(this._lodPlanes[i],a),f=a.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*xi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):xi;m>xi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const d=[];let v=0;for(let C=0;C<xi;++C){const L=C/x,S=Math.exp(-L*L/2);d.push(S),C===0?v+=S:C<m&&(v+=2*S)}for(let C=0;C<d.length;C++)d[C]=d[C]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=r==="latitudinal",c&&(f.poleAxis.value=c);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[i],b=3*_*(i>M-qi?i-M+qi:0),E=4*(this._cubeSize-_);Mo(e,b,E,3*_,2*_),l.setRenderTarget(e),l.render(u,Ur)}}function Wp(s){const t=[],e=[],n=[];let i=s;const o=s-qi+1+Jc.length;for(let r=0;r<o;r++){const c=Math.pow(2,i);e.push(c);let l=1/c;r>s-qi?l=Jc[r-s+qi-1]:r===0&&(l=0),n.push(l);const a=1/(c-2),h=-a,u=1+a,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),M=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let E=0;E<p;E++){const C=E%3*2/3-1,L=E>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(S,x*g*E),M.set(f,m*g*E);const w=[E,E,E,E,E,E];_.set(w,d*g*E)}const b=new Le;b.setAttribute("position",new fn(v,x)),b.setAttribute("uv",new fn(M,m)),b.setAttribute("faceIndex",new fn(_,d)),t.push(b),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(s,t,e){const n=new wi(s,t,e);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Xp(s,t,e){const n=new Float32Array(xi),i=new U(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ja(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function el(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function nl(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function Yp(s){let t=new WeakMap,e=null;function n(c){if(c&&c.isTexture){const l=c.mapping,a=l===Uo||l===Jr,h=l===es||l===ns;if(a||h){let u=t.get(c);const f=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return e===null&&(e=new Ca(s)),u=a?e.fromEquirectangular(c,u):e.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{const p=c.image;return a&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Ca(s)),u=a?e.fromEquirectangular(c):e.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",o),u.texture):null}}}return c}function i(c){let l=0;const a=6;for(let h=0;h<a;h++)c[h]!==void 0&&l++;return l===a}function o(c){const l=c.target;l.removeEventListener("dispose",o);const a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function qp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zp(s,t,e,n){const i={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete i[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function a(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const v=p.array;x=p.version;for(let M=0,_=v.length;M<_;M+=3){const b=v[M+0],E=v[M+1],C=v[M+2];f.push(b,E,E,C,C,b)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const b=M+0,E=M+1,C=M+2;f.push(b,E,E,C,C,b)}}else return;const m=new(Xl(f)?Kl:$l)(f,1);m.version=x;const d=o.get(u);d&&t.remove(d),o.set(u,m)}function h(u){const f=o.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&a(u)}else a(u);return o.get(u)}return{get:c,update:l,getWireframeAttribute:h}}function $p(s,t,e){let n;function i(f){n=f}let o,r;function c(f){o=f.type,r=f.bytesPerElement}function l(f,p){s.drawElements(n,p,o,f*r),e.update(p,n,1)}function a(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,o,f*r,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)a(f[d]/r,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];e.update(d,n,1)}}this.setMode=i,this.setIndex=c,this.render=l,this.renderInstances=a,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,c){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=c*(o/3);break;case s.LINES:e.lines+=c*(o/2);break;case s.LINE_STRIP:e.lines+=c*(o-1);break;case s.LINE_LOOP:e.lines+=c*o;break;case s.POINTS:e.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Jp(s,t,e){const n=new WeakMap,i=new ve;function o(r,c,l){const a=r.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(c);if(f===void 0||f.count!==u){let w=function(){L.dispose(),n.delete(c),c.removeEventListener("dispose",w)};var p=w;f!==void 0&&f.texture.dispose();const g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,m=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],M=c.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let b=c.attributes.position.count*_,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const C=new Float32Array(b*E*4*u),L=new Yl(C,b,E,u);L.type=Cn,L.needsUpdate=!0;const S=_*4;for(let R=0;R<u;R++){const N=d[R],F=v[R],H=M[R],Z=b*E*4*R;for(let k=0;k<N.count;k++){const K=k*S;g===!0&&(i.fromBufferAttribute(N,k),C[Z+K+0]=i.x,C[Z+K+1]=i.y,C[Z+K+2]=i.z,C[Z+K+3]=0),x===!0&&(i.fromBufferAttribute(F,k),C[Z+K+4]=i.x,C[Z+K+5]=i.y,C[Z+K+6]=i.z,C[Z+K+7]=0),m===!0&&(i.fromBufferAttribute(H,k),C[Z+K+8]=i.x,C[Z+K+9]=i.y,C[Z+K+10]=i.z,C[Z+K+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new vt(b,E)},n.set(c,f),c.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<a.length;m++)g+=a[m];const x=c.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",a)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function jp(s,t,e,n){let i=new WeakMap;function o(l){const a=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==a&&(t.update(u),i.set(u,a)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),i.get(l)!==a&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,a))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==a&&(f.update(),i.set(f,a))}return u}function r(){i=new WeakMap}function c(l){const a=l.target;a.removeEventListener("dispose",c),e.remove(a.instanceMatrix),a.instanceColor!==null&&e.remove(a.instanceColor)}return{update:o,dispose:r}}const uh=new qe,il=new eh(1,1),ph=new Yl,mh=new Wd,gh=new Ql,sl=[],ol=[],rl=new Float32Array(16),al=new Float32Array(9),cl=new Float32Array(4);function hs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=sl[i];if(o===void 0&&(o=new Float32Array(i),sl[i]=o),t!==0){n.toArray(o,0);for(let r=1,c=0;r!==t;++r)c+=e,s[r].toArray(o,c)}return o}function Fe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function jo(s,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;cl.set(n),s.uniformMatrix2fv(this.addr,!1,cl),ze(e,n)}}function sm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;al.set(n),s.uniformMatrix3fv(this.addr,!1,al),ze(e,n)}}function om(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;rl.set(n),s.uniformMatrix4fv(this.addr,!1,rl),ze(e,n)}}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function hm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(il.compareFunction=Wl,o=il):o=uh,e.setTexture2D(t||o,i)}function mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||mh,i)}function gm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||gh,i)}function xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ph,i)}function _m(s){switch(s){case 5126:return Qp;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return om;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return cm;case 35669:case 35673:return lm;case 5125:return hm;case 36294:return dm;case 36295:return fm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return xm}}function vm(s,t){s.uniform1fv(this.addr,t)}function Mm(s,t){const e=hs(t,this.size,2);s.uniform2fv(this.addr,e)}function wm(s,t){const e=hs(t,this.size,3);s.uniform3fv(this.addr,e)}function ym(s,t){const e=hs(t,this.size,4);s.uniform4fv(this.addr,e)}function Sm(s,t){const e=hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function bm(s,t){const e=hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Tm(s,t){const e=hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Em(s,t){s.uniform1iv(this.addr,t)}function Am(s,t){s.uniform2iv(this.addr,t)}function Cm(s,t){s.uniform3iv(this.addr,t)}function Rm(s,t){s.uniform4iv(this.addr,t)}function Pm(s,t){s.uniform1uiv(this.addr,t)}function Im(s,t){s.uniform2uiv(this.addr,t)}function Lm(s,t){s.uniform3uiv(this.addr,t)}function Dm(s,t){s.uniform4uiv(this.addr,t)}function Um(s,t,e){const n=this.cache,i=t.length,o=jo(e,i);Fe(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||uh,o[r])}function Nm(s,t,e){const n=this.cache,i=t.length,o=jo(e,i);Fe(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||mh,o[r])}function Fm(s,t,e){const n=this.cache,i=t.length,o=jo(e,i);Fe(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||gh,o[r])}function zm(s,t,e){const n=this.cache,i=t.length,o=jo(e,i);Fe(n,o)||(s.uniform1iv(this.addr,o),ze(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ph,o[r])}function Om(s){switch(s){case 5126:return vm;case 35664:return Mm;case 35665:return wm;case 35666:return ym;case 35674:return Sm;case 35675:return bm;case 35676:return Tm;case 5124:case 35670:return Em;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return zm}}class km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_m(e.type)}}class Bm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Om(e.type)}}class Gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const c=i[o];c.setValue(t,e[c.id],n)}}}const kr=/(\w+)(\])?(\[|\.)?/g;function ll(s,t){s.seq.push(t),s.map[t.id]=t}function Hm(s,t,e){const n=s.name,i=n.length;for(kr.lastIndex=0;;){const o=kr.exec(n),r=kr.lastIndex;let c=o[1];const l=o[2]==="]",a=o[3];if(l&&(c=c|0),a===void 0||a==="["&&r+2===i){ll(e,a===void 0?new km(c,s,t):new Bm(c,s,t));break}else{let u=e.map[c];u===void 0&&(u=new Gm(c),ll(e,u)),e=u}}}class Po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);Hm(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const c=e[o],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function hl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Vm=37297;let Wm=0;function Xm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const c=r+1;n.push(`${c===t?">":" "} ${c}: ${e[r]}`)}return n.join(`
`)}const dl=new Qt;function Ym(s){ce._getMatrix(dl,ce.workingColorSpace,s);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case No:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function fl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+Xm(s.getShaderSource(t),r)}else return i}function qm(s,t){const e=Ym(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zm(s,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="Cineon";break;case Ll:e="ACESFilmic";break;case rd:e="AgX";break;case ad:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wo=new U;function $m(){ce.getLuminanceCoefficients(wo);const s=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function Jm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let c=1;o.type===s.FLOAT_MAT2&&(c=2),o.type===s.FLOAT_MAT3&&(c=3),o.type===s.FLOAT_MAT4&&(c=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:c}}return e}function Ss(s){return s!==""}function ul(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(s){return s.replace(Qm,eg)}const tg=new Map;function eg(s,t){let e=te[t];if(e===void 0){const n=tg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(s){return s.replace(ng,ig)}function ig(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function gl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function sg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function og(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function ag(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Il:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function cg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lg(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,c=e.fragmentShader;const l=sg(e),a=og(e),h=rg(e),u=ag(e),f=cg(e),p=Km(e),g=Jm(o),x=i.createProgram();let m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ss).join(`
`),d.length>0&&(d+=`
`)):(m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),d=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?te.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),r=Ra(r),r=ul(r,e),r=pl(r,e),c=Ra(c),c=ul(c,e),c=pl(c,e),r=ml(r),c=ml(c),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=v+m+r,_=v+d+c,b=hl(i,i.VERTEX_SHADER,M),E=hl(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(R){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(b).trim(),H=i.getShaderInfoLog(E).trim();let Z=!0,k=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,E);else{const K=fl(i,b,"vertex"),J=fl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+K+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(k=!1);k&&(R.diagnostics={runnable:Z,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:d}})}i.deleteShader(b),i.deleteShader(E),L=new Po(i,x),S=jm(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,Vm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}let hg=0;class dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new fg(t),e.set(t,n)),n}}class fg{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}}function ug(s,t,e,n,i,o,r){const c=new ql,l=new dg,a=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return a.add(S),S===0?"uv":`uv${S}`}function m(S,w,R,N,F){const H=N.fog,Z=F.geometry,k=S.isMeshStandardMaterial?N.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),J=K&&K.mapping===qo?K.image.height:null,ht=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=dt!==void 0?dt.length:0;let it=0;Z.morphAttributes.position!==void 0&&(it=1),Z.morphAttributes.normal!==void 0&&(it=2),Z.morphAttributes.color!==void 0&&(it=3);let tt,D,W,O;if(ht){const ue=bn[ht];tt=ue.vertexShader,D=ue.fragmentShader}else tt=S.vertexShader,D=S.fragmentShader,l.update(S),W=l.getVertexShaderID(S),O=l.getFragmentShaderID(S);const z=s.getRenderTarget(),X=s.state.buffers.depth.getReversed(),nt=F.isInstancedMesh===!0,V=F.isBatchedMesh===!0,ot=!!S.map,B=!!S.matcap,G=!!K,A=!!S.aoMap,xt=!!S.lightMap,ct=!!S.bumpMap,_t=!!S.normalMap,$=!!S.displacementMap,pt=!!S.emissiveMap,rt=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,Y=S.clearcoat>0,st=S.dispersion>0,mt=S.iridescence>0,ft=S.sheen>0,At=S.transmission>0,Tt=T&&!!S.anisotropyMap,St=Y&&!!S.clearcoatMap,zt=Y&&!!S.clearcoatNormalMap,bt=Y&&!!S.clearcoatRoughnessMap,Ut=mt&&!!S.iridescenceMap,kt=mt&&!!S.iridescenceThicknessMap,Bt=ft&&!!S.sheenColorMap,Rt=ft&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Vt=!!S.specularColorMap,oe=!!S.specularIntensityMap,q=At&&!!S.transmissionMap,Ct=At&&!!S.thicknessMap,ut=!!S.gradientMap,wt=!!S.alphaMap,Dt=S.alphaTest>0,It=!!S.alphaHash,jt=!!S.extensions;let Te=Qn;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Te=s.toneMapping);const He={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:D,defines:S.defines,customVertexShaderID:W,customFragmentShaderID:O,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:V,batchingColor:V&&F._colorsTexture!==null,instancing:nt,instancingColor:nt&&F.instanceColor!==null,instancingMorph:nt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?s.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:os,alphaToCoverage:!!S.alphaToCoverage,map:ot,matcap:B,envMap:G,envMapMode:G&&K.mapping,envMapCubeUVHeight:J,aoMap:A,lightMap:xt,bumpMap:ct,normalMap:_t,displacementMap:f&&$,emissiveMap:pt,normalMapObjectSpace:_t&&S.normalMapType===dd,normalMapTangentSpace:_t&&S.normalMapType===Vl,metalnessMap:rt,roughnessMap:P,anisotropy:T,anisotropyMap:Tt,clearcoat:Y,clearcoatMap:St,clearcoatNormalMap:zt,clearcoatRoughnessMap:bt,dispersion:st,iridescence:mt,iridescenceMap:Ut,iridescenceThicknessMap:kt,sheen:ft,sheenColorMap:Bt,sheenRoughnessMap:Rt,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:oe,transmission:At,transmissionMap:q,thicknessMap:Ct,gradientMap:ut,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:Dt,alphaHash:It,combine:S.combine,mapUv:ot&&x(S.map.channel),aoMapUv:A&&x(S.aoMap.channel),lightMapUv:xt&&x(S.lightMap.channel),bumpMapUv:ct&&x(S.bumpMap.channel),normalMapUv:_t&&x(S.normalMap.channel),displacementMapUv:$&&x(S.displacementMap.channel),emissiveMapUv:pt&&x(S.emissiveMap.channel),metalnessMapUv:rt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:Tt&&x(S.anisotropyMap.channel),clearcoatMapUv:St&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:zt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(S.sheenRoughnessMap.channel),specularMapUv:Yt&&x(S.specularMap.channel),specularColorMapUv:Vt&&x(S.specularColorMap.channel),specularIntensityMapUv:oe&&x(S.specularIntensityMap.channel),transmissionMapUv:q&&x(S.transmissionMap.channel),thicknessMapUv:Ct&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(_t||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(ot||wt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:X,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:ot&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===xe,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===Ue,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&S.extensions.multiDraw===!0||V)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return He.vertexUv1s=a.has(1),He.vertexUv2s=a.has(2),He.vertexUv3s=a.has(3),a.clear(),He}function d(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)w.push(R),w.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(w,S),M(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function M(S,w){c.disableAll(),w.supportsVertexTextures&&c.enable(0),w.instancing&&c.enable(1),w.instancingColor&&c.enable(2),w.instancingMorph&&c.enable(3),w.matcap&&c.enable(4),w.envMap&&c.enable(5),w.normalMapObjectSpace&&c.enable(6),w.normalMapTangentSpace&&c.enable(7),w.clearcoat&&c.enable(8),w.iridescence&&c.enable(9),w.alphaTest&&c.enable(10),w.vertexColors&&c.enable(11),w.vertexAlphas&&c.enable(12),w.vertexUv1s&&c.enable(13),w.vertexUv2s&&c.enable(14),w.vertexUv3s&&c.enable(15),w.vertexTangents&&c.enable(16),w.anisotropy&&c.enable(17),w.alphaHash&&c.enable(18),w.batching&&c.enable(19),w.dispersion&&c.enable(20),w.batchingColor&&c.enable(21),S.push(c.mask),c.disableAll(),w.fog&&c.enable(0),w.useFog&&c.enable(1),w.flatShading&&c.enable(2),w.logarithmicDepthBuffer&&c.enable(3),w.reverseDepthBuffer&&c.enable(4),w.skinning&&c.enable(5),w.morphTargets&&c.enable(6),w.morphNormals&&c.enable(7),w.morphColors&&c.enable(8),w.premultipliedAlpha&&c.enable(9),w.shadowMapEnabled&&c.enable(10),w.doubleSided&&c.enable(11),w.flipSided&&c.enable(12),w.useDepthPacking&&c.enable(13),w.dithering&&c.enable(14),w.transmission&&c.enable(15),w.sheen&&c.enable(16),w.opaque&&c.enable(17),w.pointsUvs&&c.enable(18),w.decodeVideoTexture&&c.enable(19),w.decodeVideoTextureEmissive&&c.enable(20),w.alphaToCoverage&&c.enable(21),S.push(c.mask)}function _(S){const w=g[S.type];let R;if(w){const N=bn[w];R=of.clone(N.uniforms)}else R=S.uniforms;return R}function b(S,w){let R;for(let N=0,F=h.length;N<F;N++){const H=h[N];if(H.cacheKey===w){R=H,++R.usedTimes;break}}return R===void 0&&(R=new lg(s,w,S,o),h.push(R)),R}function E(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function pg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let c=s.get(r);return c===void 0&&(c={},s.set(r,c)),c}function n(r){s.delete(r)}function i(r,c,l){s.get(r)[c]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function xl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _l(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,f,p,g,x,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function c(u,f,p,g,x,m){const d=r(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):e.push(d)}function l(u,f,p,g,x,m){const d=r(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):e.unshift(d)}function a(u,f){e.length>1&&e.sort(u||mg),n.length>1&&n.sort(f||xl),i.length>1&&i.sort(f||xl)}function h(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:c,unshift:l,finish:h,sort:a}}function gg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new _l,s.set(n,[r])):i>=o.length?(r=new _l,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Kt};break;case"SpotLight":e={position:new U,direction:new U,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function _g(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let vg=0;function Mg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wg(s){const t=new xg,e=_g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new U);const i=new U,o=new ge,r=new ge;function c(a){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,M=0,_=0,b=0,E=0,C=0;a.sort(Mg);for(let S=0,w=a.length;S<w;S++){const R=a[S],N=R.color,F=R.intensity,H=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],F);C++}else if(R.isDirectionalLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,J=e.get(R);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=R.shadow.matrix,v++}n.directional[p]=k,p++}else if(R.isSpotLight){const k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(N).multiplyScalar(F),k.distance=H,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;const K=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,K.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=K.matrix,R.castShadow){const J=e.get(R);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=Z,_++}x++}else if(R.isRectAreaLight){const k=t.get(R);k.color.copy(N).multiplyScalar(F),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const K=R.shadow,J=e.get(R);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,J.shadowCameraNear=K.camera.near,J.shadowCameraFar=K.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=k,g++}else if(R.isHemisphereLight){const k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(F),k.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[d]=k,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==v||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=v,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=C,n.version=vg++)}function l(a,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,v=a.length;d<v;d++){const M=a[d];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:c,setupView:l,state:n}}function vl(s){const t=new wg(s),e=[],n=[];function i(h){a.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function c(){t.setup(e)}function l(h){t.setupView(e,h)}const a={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:a,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:r}}function yg(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let c;return r===void 0?(c=new vl(s),t.set(i,[c])):o>=r.length?(c=new vl(s),r.push(c)):c=r[o],c}function n(){t=new WeakMap}return{get:e,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Tg(s,t,e){let n=new qa;const i=new vt,o=new vt,r=new ve,c=new Zf({depthPacking:hd}),l=new $f,a={},h=e.maxTextureSize,u={[ni]:Ue,[Ue]:ni,[Pe]:Pe},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new y(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let d=this.type;this.render=function(E,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=d!==zn&&this.type===zn,H=d===zn&&this.type!==zn;for(let Z=0,k=E.length;Z<k;Z++){const K=E[Z],J=K.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);const ht=J.getFrameExtents();if(i.multiply(ht),o.copy(J.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/ht.x),i.x=o.x*ht.x,J.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/ht.y),i.y=o.y*ht.y,J.mapSize.y=o.y)),J.map===null||F===!0||H===!0){const yt=this.type!==zn?{minFilter:rn,magFilter:rn}:{};J.map!==null&&J.map.dispose(),J.map=new wi(i.x,i.y,yt),J.map.texture.name=K.name+".shadowMap",J.camera.updateProjectionMatrix()}s.setRenderTarget(J.map),s.clear();const dt=J.getViewportCount();for(let yt=0;yt<dt;yt++){const it=J.getViewport(yt);r.set(o.x*it.x,o.y*it.y,o.x*it.z,o.y*it.w),N.viewport(r),J.updateMatrices(K,yt),n=J.getFrustum(),_(C,L,J.camera,K,this.type)}J.isPointLightShadow!==!0&&this.type===zn&&v(J,L),J.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(S,w,R)};function v(E,C){const L=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new wi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,L,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,L,p,x,null)}function M(E,C,L,S){let w=null;const R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=L.isPointLight===!0?l:c,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=w.uuid,F=C.uuid;let H=a[N];H===void 0&&(H={},a[N]=H);let Z=H[F];Z===void 0&&(Z=w.clone(),H[F]=Z,C.addEventListener("dispose",b)),w=Z}if(w.visible=C.visible,w.wireframe=C.wireframe,S===zn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=s.properties.get(w);N.light=L}return w}function _(E,C,L,S,w){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const F=t.update(E),H=E.material;if(Array.isArray(H)){const Z=F.groups;for(let k=0,K=Z.length;k<K;k++){const J=Z[k],ht=H[J.materialIndex];if(ht&&ht.visible){const dt=M(E,ht,S,w);E.onBeforeShadow(s,E,C,L,F,dt,J),s.renderBufferDirect(L,null,F,dt,E,J),E.onAfterShadow(s,E,C,L,F,dt,J)}}}else if(H.visible){const Z=M(E,H,S,w);E.onBeforeShadow(s,E,C,L,F,Z,null),s.renderBufferDirect(L,null,F,Z,E,null),E.onAfterShadow(s,E,C,L,F,Z,null)}}const N=E.children;for(let F=0,H=N.length;F<H;F++)_(N[F],C,L,S,w)}function b(E){E.target.removeEventListener("dispose",b);for(const L in a){const S=a[L],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Eg={[Wr]:Xr,[Yr]:$r,[qr]:Kr,[ts]:Zr,[Xr]:Wr,[$r]:Yr,[Kr]:qr,[Zr]:ts};function Ag(s,t){function e(){let q=!1;const Ct=new ve;let ut=null;const wt=new ve(0,0,0,0);return{setMask:function(Dt){ut!==Dt&&!q&&(s.colorMask(Dt,Dt,Dt,Dt),ut=Dt)},setLocked:function(Dt){q=Dt},setClear:function(Dt,It,jt,Te,He){He===!0&&(Dt*=Te,It*=Te,jt*=Te),Ct.set(Dt,It,jt,Te),wt.equals(Ct)===!1&&(s.clearColor(Dt,It,jt,Te),wt.copy(Ct))},reset:function(){q=!1,ut=null,wt.set(-1,0,0,0)}}}function n(){let q=!1,Ct=!1,ut=null,wt=null,Dt=null;return{setReversed:function(It){if(Ct!==It){const jt=t.get("EXT_clip_control");Ct?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const Te=Dt;Dt=null,this.setClear(Te)}Ct=It},getReversed:function(){return Ct},setTest:function(It){It?z(s.DEPTH_TEST):X(s.DEPTH_TEST)},setMask:function(It){ut!==It&&!q&&(s.depthMask(It),ut=It)},setFunc:function(It){if(Ct&&(It=Eg[It]),wt!==It){switch(It){case Wr:s.depthFunc(s.NEVER);break;case Xr:s.depthFunc(s.ALWAYS);break;case Yr:s.depthFunc(s.LESS);break;case ts:s.depthFunc(s.LEQUAL);break;case qr:s.depthFunc(s.EQUAL);break;case Zr:s.depthFunc(s.GEQUAL);break;case $r:s.depthFunc(s.GREATER);break;case Kr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=It}},setLocked:function(It){q=It},setClear:function(It){Dt!==It&&(Ct&&(It=1-It),s.clearDepth(It),Dt=It)},reset:function(){q=!1,ut=null,wt=null,Dt=null,Ct=!1}}}function i(){let q=!1,Ct=null,ut=null,wt=null,Dt=null,It=null,jt=null,Te=null,He=null;return{setTest:function(ue){q||(ue?z(s.STENCIL_TEST):X(s.STENCIL_TEST))},setMask:function(ue){Ct!==ue&&!q&&(s.stencilMask(ue),Ct=ue)},setFunc:function(ue,un,In){(ut!==ue||wt!==un||Dt!==In)&&(s.stencilFunc(ue,un,In),ut=ue,wt=un,Dt=In)},setOp:function(ue,un,In){(It!==ue||jt!==un||Te!==In)&&(s.stencilOp(ue,un,In),It=ue,jt=un,Te=In)},setLocked:function(ue){q=ue},setClear:function(ue){He!==ue&&(s.clearStencil(ue),He=ue)},reset:function(){q=!1,Ct=null,ut=null,wt=null,Dt=null,It=null,jt=null,Te=null,He=null}}}const o=new e,r=new n,c=new i,l=new WeakMap,a=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,M=null,_=null,b=null,E=null,C=new Kt(0,0,0),L=0,S=!1,w=null,R=null,N=null,F=null,H=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=K>=1):J.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=K>=2);let ht=null,dt={};const yt=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),tt=new ve().fromArray(yt),D=new ve().fromArray(it);function W(q,Ct,ut,wt){const Dt=new Uint8Array(4),It=s.createTexture();s.bindTexture(q,It),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<ut;jt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Ct,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,Dt):s.texImage2D(Ct+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Dt);return It}const O={};O[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),O[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),O[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),c.setClear(0),z(s.DEPTH_TEST),r.setFunc(ts),ct(!1),_t(fc),z(s.CULL_FACE),A(jn);function z(q){h[q]!==!0&&(s.enable(q),h[q]=!0)}function X(q){h[q]!==!1&&(s.disable(q),h[q]=!1)}function nt(q,Ct){return u[q]!==Ct?(s.bindFramebuffer(q,Ct),u[q]=Ct,q===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ct),q===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ct),!0):!1}function V(q,Ct){let ut=p,wt=!1;if(q){ut=f.get(Ct),ut===void 0&&(ut=[],f.set(Ct,ut));const Dt=q.textures;if(ut.length!==Dt.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let It=0,jt=Dt.length;It<jt;It++)ut[It]=s.COLOR_ATTACHMENT0+It;ut.length=Dt.length,wt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,wt=!0);wt&&s.drawBuffers(ut)}function ot(q){return g!==q?(s.useProgram(q),g=q,!0):!1}const B={[gi]:s.FUNC_ADD,[zh]:s.FUNC_SUBTRACT,[Oh]:s.FUNC_REVERSE_SUBTRACT};B[kh]=s.MIN,B[Bh]=s.MAX;const G={[Gh]:s.ZERO,[Hh]:s.ONE,[Vh]:s.SRC_COLOR,[Hr]:s.SRC_ALPHA,[$h]:s.SRC_ALPHA_SATURATE,[qh]:s.DST_COLOR,[Xh]:s.DST_ALPHA,[Wh]:s.ONE_MINUS_SRC_COLOR,[Vr]:s.ONE_MINUS_SRC_ALPHA,[Zh]:s.ONE_MINUS_DST_COLOR,[Yh]:s.ONE_MINUS_DST_ALPHA,[Kh]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[Qh]:s.ONE_MINUS_CONSTANT_ALPHA};function A(q,Ct,ut,wt,Dt,It,jt,Te,He,ue){if(q===jn){x===!0&&(X(s.BLEND),x=!1);return}if(x===!1&&(z(s.BLEND),x=!0),q!==Fh){if(q!==m||ue!==S){if((d!==gi||_!==gi)&&(s.blendEquation(s.FUNC_ADD),d=gi,_=gi),ue)switch(q){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fe:s.blendFunc(s.ONE,s.ONE);break;case uc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case uc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,M=null,b=null,E=null,C.set(0,0,0),L=0,m=q,S=ue}return}Dt=Dt||Ct,It=It||ut,jt=jt||wt,(Ct!==d||Dt!==_)&&(s.blendEquationSeparate(B[Ct],B[Dt]),d=Ct,_=Dt),(ut!==v||wt!==M||It!==b||jt!==E)&&(s.blendFuncSeparate(G[ut],G[wt],G[It],G[jt]),v=ut,M=wt,b=It,E=jt),(Te.equals(C)===!1||He!==L)&&(s.blendColor(Te.r,Te.g,Te.b,He),C.copy(Te),L=He),m=q,S=!1}function xt(q,Ct){q.side===Pe?X(s.CULL_FACE):z(s.CULL_FACE);let ut=q.side===Ue;Ct&&(ut=!ut),ct(ut),q.blending===$i&&q.transparent===!1?A(jn):A(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);const wt=q.stencilWrite;c.setTest(wt),wt&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),pt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?z(s.SAMPLE_ALPHA_TO_COVERAGE):X(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(q){w!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),w=q)}function _t(q){q!==Uh?(z(s.CULL_FACE),q!==R&&(q===fc?s.cullFace(s.BACK):q===Nh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):X(s.CULL_FACE),R=q}function $(q){q!==N&&(k&&s.lineWidth(q),N=q)}function pt(q,Ct,ut){q?(z(s.POLYGON_OFFSET_FILL),(F!==Ct||H!==ut)&&(s.polygonOffset(Ct,ut),F=Ct,H=ut)):X(s.POLYGON_OFFSET_FILL)}function rt(q){q?z(s.SCISSOR_TEST):X(s.SCISSOR_TEST)}function P(q){q===void 0&&(q=s.TEXTURE0+Z-1),ht!==q&&(s.activeTexture(q),ht=q)}function T(q,Ct,ut){ut===void 0&&(ht===null?ut=s.TEXTURE0+Z-1:ut=ht);let wt=dt[ut];wt===void 0&&(wt={type:void 0,texture:void 0},dt[ut]=wt),(wt.type!==q||wt.texture!==Ct)&&(ht!==ut&&(s.activeTexture(ut),ht=ut),s.bindTexture(q,Ct||O[q]),wt.type=q,wt.texture=Ct)}function Y(){const q=dt[ht];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ft(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Bt(q){tt.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),tt.copy(q))}function Rt(q){D.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),D.copy(q))}function Yt(q,Ct){let ut=a.get(Ct);ut===void 0&&(ut=new WeakMap,a.set(Ct,ut));let wt=ut.get(q);wt===void 0&&(wt=s.getUniformBlockIndex(Ct,q.name),ut.set(q,wt))}function Vt(q,Ct){const wt=a.get(Ct).get(q);l.get(Ct)!==wt&&(s.uniformBlockBinding(Ct,wt,q.__bindingPointIndex),l.set(Ct,wt))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,dt={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,M=null,_=null,b=null,E=null,C=new Kt(0,0,0),L=0,S=!1,w=null,R=null,N=null,F=null,H=null,tt.set(0,0,s.canvas.width,s.canvas.height),D.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),c.reset()}return{buffers:{color:o,depth:r,stencil:c},enable:z,disable:X,bindFramebuffer:nt,drawBuffers:V,useProgram:ot,setBlending:A,setMaterial:xt,setFlipSided:ct,setCullFace:_t,setLineWidth:$,setPolygonOffset:pt,setScissorTest:rt,activeTexture:P,bindTexture:T,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:mt,texImage2D:Ut,texImage3D:kt,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:zt,texStorage3D:bt,texSubImage2D:ft,texSubImage3D:At,compressedTexSubImage2D:Tt,compressedTexSubImage3D:St,scissor:Bt,viewport:Rt,reset:oe}}function Cg(s,t,e,n,i,o,r){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new vt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return p?new OffscreenCanvas(P,T):zo("canvas")}function x(P,T,Y){let st=1;const mt=rt(P);if((mt.width>Y||mt.height>Y)&&(st=Y/Math.max(mt.width,mt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ft=Math.floor(st*mt.width),At=Math.floor(st*mt.height);u===void 0&&(u=g(ft,At));const Tt=T?g(ft,At):u;return Tt.width=ft,Tt.height=At,Tt.getContext("2d").drawImage(P,0,0,ft,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ft+"x"+At+")."),Tt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,T,Y,st,mt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ft=T;if(T===s.RED&&(Y===s.FLOAT&&(ft=s.R32F),Y===s.HALF_FLOAT&&(ft=s.R16F),Y===s.UNSIGNED_BYTE&&(ft=s.R8)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ft=s.R8UI),Y===s.UNSIGNED_SHORT&&(ft=s.R16UI),Y===s.UNSIGNED_INT&&(ft=s.R32UI),Y===s.BYTE&&(ft=s.R8I),Y===s.SHORT&&(ft=s.R16I),Y===s.INT&&(ft=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(ft=s.RG32F),Y===s.HALF_FLOAT&&(ft=s.RG16F),Y===s.UNSIGNED_BYTE&&(ft=s.RG8)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ft=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ft=s.RG16UI),Y===s.UNSIGNED_INT&&(ft=s.RG32UI),Y===s.BYTE&&(ft=s.RG8I),Y===s.SHORT&&(ft=s.RG16I),Y===s.INT&&(ft=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ft=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ft=s.RGB16UI),Y===s.UNSIGNED_INT&&(ft=s.RGB32UI),Y===s.BYTE&&(ft=s.RGB8I),Y===s.SHORT&&(ft=s.RGB16I),Y===s.INT&&(ft=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ft=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ft=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ft=s.RGBA32UI),Y===s.BYTE&&(ft=s.RGBA8I),Y===s.SHORT&&(ft=s.RGBA16I),Y===s.INT&&(ft=s.RGBA32I)),T===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ft=s.RGB9_E5),T===s.RGBA){const At=mt?No:ce.getTransfer(st);Y===s.FLOAT&&(ft=s.RGBA32F),Y===s.HALF_FLOAT&&(ft=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ft=At===xe?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ft=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ft=s.RGB5_A1)}return(ft===s.R16F||ft===s.R32F||ft===s.RG16F||ft===s.RG32F||ft===s.RGBA16F||ft===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(P,T){let Y;return P?T===null||T===Mi||T===is?Y=s.DEPTH24_STENCIL8:T===Cn?Y=s.DEPTH32F_STENCIL8:T===Ps&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===is?Y=s.DEPTH_COMPONENT24:T===Cn?Y=s.DEPTH_COMPONENT32F:T===Ps&&(Y=s.DEPTH_COMPONENT16),Y}function b(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){const T=P.target;T.removeEventListener("dispose",E),L(T),T.isVideoTexture&&h.delete(T)}function C(P){const T=P.target;T.removeEventListener("dispose",C),w(T)}function L(P){const T=n.get(P);if(T.__webglInit===void 0)return;const Y=P.source,st=f.get(Y);if(st){const mt=st[T.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S(P),Object.keys(st).length===0&&f.delete(Y)}n.remove(P)}function S(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const Y=P.source,st=f.get(Y);delete st[T.__cacheKey],r.memory.textures--}function w(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let mt=0;mt<T.__webglFramebuffer[st].length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[st][mt]);else s.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)s.deleteFramebuffer(T.__webglFramebuffer[st]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Y=P.textures;for(let st=0,mt=Y.length;st<mt;st++){const ft=n.get(Y[st]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),r.memory.textures--),n.remove(Y[st])}n.remove(P)}let R=0;function N(){R=0}function F(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function H(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Z(P,T){const Y=n.get(P);if(P.isVideoTexture&&$(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){const st=P.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(Y,P,T);return}}e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function k(P,T){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){D(Y,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function K(P,T){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){D(Y,P,T);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function J(P,T){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){W(Y,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}const ht={[se]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[jr]:s.MIRRORED_REPEAT},dt={[rn]:s.NEAREST,[cd]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[rr]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},yt={[fd]:s.NEVER,[_d]:s.ALWAYS,[ud]:s.LESS,[Wl]:s.LEQUAL,[pd]:s.EQUAL,[xd]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function it(P,T){if(T.type===Cn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===rr||T.magFilter===qs||T.magFilter===vi||T.minFilter===An||T.minFilter===rr||T.minFilter===qs||T.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ht[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ht[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ht[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,dt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==qs&&T.minFilter!==vi||T.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function tt(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));const st=T.source;let mt=f.get(st);mt===void 0&&(mt={},f.set(st,mt));const ft=H(T);if(ft!==P.__cacheKey){mt[ft]===void 0&&(mt[ft]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),mt[ft].usedTimes++;const At=mt[P.__cacheKey];At!==void 0&&(mt[P.__cacheKey].usedTimes--,At.usedTimes===0&&S(T)),P.__cacheKey=ft,P.__webglTexture=mt[ft].texture}return Y}function D(P,T,Y){let st=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=s.TEXTURE_3D);const mt=tt(P,T),ft=T.source;e.bindTexture(st,P.__webglTexture,s.TEXTURE0+Y);const At=n.get(ft);if(ft.version!==At.__version||mt===!0){e.activeTexture(s.TEXTURE0+Y);const Tt=ce.getPrimaries(ce.workingColorSpace),St=T.colorSpace===Jn?null:ce.getPrimaries(T.colorSpace),zt=T.colorSpace===Jn||Tt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let bt=x(T.image,!1,i.maxTextureSize);bt=pt(T,bt);const Ut=o.convert(T.format,T.colorSpace),kt=o.convert(T.type);let Bt=M(T.internalFormat,Ut,kt,T.colorSpace,T.isVideoTexture);it(st,T);let Rt;const Yt=T.mipmaps,Vt=T.isVideoTexture!==!0,oe=At.__version===void 0||mt===!0,q=ft.dataReady,Ct=b(T,bt);if(T.isDepthTexture)Bt=_(T.format===ss,T.type),oe&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Bt,bt.width,bt.height):e.texImage2D(s.TEXTURE_2D,0,Bt,bt.width,bt.height,0,Ut,kt,null));else if(T.isDataTexture)if(Yt.length>0){Vt&&oe&&e.texStorage2D(s.TEXTURE_2D,Ct,Bt,Yt[0].width,Yt[0].height);for(let ut=0,wt=Yt.length;ut<wt;ut++)Rt=Yt[ut],Vt?q&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Rt.width,Rt.height,Ut,kt,Rt.data):e.texImage2D(s.TEXTURE_2D,ut,Bt,Rt.width,Rt.height,0,Ut,kt,Rt.data);T.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(s.TEXTURE_2D,Ct,Bt,bt.width,bt.height),q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt.width,bt.height,Ut,kt,bt.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,bt.width,bt.height,0,Ut,kt,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Vt&&oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Bt,Yt[0].width,Yt[0].height,bt.depth);for(let ut=0,wt=Yt.length;ut<wt;ut++)if(Rt=Yt[ut],T.format!==Mn)if(Ut!==null)if(Vt){if(q)if(T.layerUpdates.size>0){const Dt=Kc(Rt.width,Rt.height,T.format,T.type);for(const It of T.layerUpdates){const jt=Rt.data.subarray(It*Dt/Rt.data.BYTES_PER_ELEMENT,(It+1)*Dt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,It,Rt.width,Rt.height,1,Ut,jt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,Rt.width,Rt.height,bt.depth,Ut,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,Bt,Rt.width,Rt.height,bt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?q&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,Rt.width,Rt.height,bt.depth,Ut,kt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,Bt,Rt.width,Rt.height,bt.depth,0,Ut,kt,Rt.data)}else{Vt&&oe&&e.texStorage2D(s.TEXTURE_2D,Ct,Bt,Yt[0].width,Yt[0].height);for(let ut=0,wt=Yt.length;ut<wt;ut++)Rt=Yt[ut],T.format!==Mn?Ut!==null?Vt?q&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,Rt.width,Rt.height,Ut,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,Bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?q&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Rt.width,Rt.height,Ut,kt,Rt.data):e.texImage2D(s.TEXTURE_2D,ut,Bt,Rt.width,Rt.height,0,Ut,kt,Rt.data)}else if(T.isDataArrayTexture)if(Vt){if(oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Bt,bt.width,bt.height,bt.depth),q)if(T.layerUpdates.size>0){const ut=Kc(bt.width,bt.height,T.format,T.type);for(const wt of T.layerUpdates){const Dt=bt.data.subarray(wt*ut/bt.data.BYTES_PER_ELEMENT,(wt+1)*ut/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,wt,bt.width,bt.height,1,Ut,kt,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Ut,kt,bt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,bt.width,bt.height,bt.depth,0,Ut,kt,bt.data);else if(T.isData3DTexture)Vt?(oe&&e.texStorage3D(s.TEXTURE_3D,Ct,Bt,bt.width,bt.height,bt.depth),q&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Ut,kt,bt.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,bt.width,bt.height,bt.depth,0,Ut,kt,bt.data);else if(T.isFramebufferTexture){if(oe)if(Vt)e.texStorage2D(s.TEXTURE_2D,Ct,Bt,bt.width,bt.height);else{let ut=bt.width,wt=bt.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Bt,ut,wt,0,Ut,kt,null),ut>>=1,wt>>=1}}else if(Yt.length>0){if(Vt&&oe){const ut=rt(Yt[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Bt,ut.width,ut.height)}for(let ut=0,wt=Yt.length;ut<wt;ut++)Rt=Yt[ut],Vt?q&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Ut,kt,Rt):e.texImage2D(s.TEXTURE_2D,ut,Bt,Ut,kt,Rt);T.generateMipmaps=!1}else if(Vt){if(oe){const ut=rt(bt);e.texStorage2D(s.TEXTURE_2D,Ct,Bt,ut.width,ut.height)}q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ut,kt,bt)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Ut,kt,bt);m(T)&&d(st),At.__version=ft.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function W(P,T,Y){if(T.image.length!==6)return;const st=tt(P,T),mt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Y);const ft=n.get(mt);if(mt.version!==ft.__version||st===!0){e.activeTexture(s.TEXTURE0+Y);const At=ce.getPrimaries(ce.workingColorSpace),Tt=T.colorSpace===Jn?null:ce.getPrimaries(T.colorSpace),St=T.colorSpace===Jn||At===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const zt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Ut=[];for(let wt=0;wt<6;wt++)!zt&&!bt?Ut[wt]=x(T.image[wt],!0,i.maxCubemapSize):Ut[wt]=bt?T.image[wt].image:T.image[wt],Ut[wt]=pt(T,Ut[wt]);const kt=Ut[0],Bt=o.convert(T.format,T.colorSpace),Rt=o.convert(T.type),Yt=M(T.internalFormat,Bt,Rt,T.colorSpace),Vt=T.isVideoTexture!==!0,oe=ft.__version===void 0||st===!0,q=mt.dataReady;let Ct=b(T,kt);it(s.TEXTURE_CUBE_MAP,T);let ut;if(zt){Vt&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Yt,kt.width,kt.height);for(let wt=0;wt<6;wt++){ut=Ut[wt].mipmaps;for(let Dt=0;Dt<ut.length;Dt++){const It=ut[Dt];T.format!==Mn?Bt!==null?Vt?q&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt,0,0,It.width,It.height,Bt,It.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt,Yt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt,0,0,It.width,It.height,Bt,Rt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt,Yt,It.width,It.height,0,Bt,Rt,It.data)}}}else{if(ut=T.mipmaps,Vt&&oe){ut.length>0&&Ct++;const wt=rt(Ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Yt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(bt){Vt?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Ut[wt].width,Ut[wt].height,Bt,Rt,Ut[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Yt,Ut[wt].width,Ut[wt].height,0,Bt,Rt,Ut[wt].data);for(let Dt=0;Dt<ut.length;Dt++){const jt=ut[Dt].image[wt].image;Vt?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt+1,0,0,jt.width,jt.height,Bt,Rt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt+1,Yt,jt.width,jt.height,0,Bt,Rt,jt.data)}}else{Vt?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Bt,Rt,Ut[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Yt,Bt,Rt,Ut[wt]);for(let Dt=0;Dt<ut.length;Dt++){const It=ut[Dt];Vt?q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt+1,0,0,Bt,Rt,It.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Dt+1,Yt,Bt,Rt,It.image[wt])}}}m(T)&&d(s.TEXTURE_CUBE_MAP),ft.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function O(P,T,Y,st,mt,ft){const At=o.convert(Y.format,Y.colorSpace),Tt=o.convert(Y.type),St=M(Y.internalFormat,At,Tt,Y.colorSpace),zt=n.get(T),bt=n.get(Y);if(bt.__renderTarget=T,!zt.__hasExternalTextures){const Ut=Math.max(1,T.width>>ft),kt=Math.max(1,T.height>>ft);mt===s.TEXTURE_3D||mt===s.TEXTURE_2D_ARRAY?e.texImage3D(mt,ft,St,Ut,kt,T.depth,0,At,Tt,null):e.texImage2D(mt,ft,St,Ut,kt,0,At,Tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),_t(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,mt,bt.__webglTexture,0,ct(T)):(mt===s.TEXTURE_2D||mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,mt,bt.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function z(P,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const st=T.depthTexture,mt=st&&st.isDepthTexture?st.type:null,ft=_(T.stencilBuffer,mt),At=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=ct(T);_t(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt,ft,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,ft,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ft,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,P)}else{const st=T.textures;for(let mt=0;mt<st.length;mt++){const ft=st[mt],At=o.convert(ft.format,ft.colorSpace),Tt=o.convert(ft.type),St=M(ft.internalFormat,At,Tt,ft.colorSpace),zt=ct(T);Y&&_t(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,St,T.width,T.height):_t(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt,St,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,St,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function X(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(T.depthTexture);st.__renderTarget=T,(!st.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);const mt=st.__webglTexture,ft=ct(T);if(T.depthTexture.format===Ki)_t(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0,ft):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,mt,0);else if(T.depthTexture.format===ss)_t(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0,ft):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function nt(P){const T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const st=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){const mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",mt)};st.addEventListener("dispose",mt),T.__depthDisposeCallback=mt}T.__boundDepthTexture=st}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");X(T.__webglFramebuffer,P)}else if(Y){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=s.createRenderbuffer(),z(T.__webglDepthbuffer[st],P,!1);else{const mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,ft)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),z(T.__webglDepthbuffer,P,!1);else{const st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function V(P,T,Y){const st=n.get(P);T!==void 0&&O(st.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&nt(P)}function ot(P){const T=P.texture,Y=n.get(P),st=n.get(T);P.addEventListener("dispose",C);const mt=P.textures,ft=P.isWebGLCubeRenderTarget===!0,At=mt.length>1;if(At||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=T.version,r.memory.textures++),ft){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let St=0;St<T.mipmaps.length;St++)Y.__webglFramebuffer[Tt][St]=s.createFramebuffer()}else Y.__webglFramebuffer[Tt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(At)for(let Tt=0,St=mt.length;Tt<St;Tt++){const zt=n.get(mt[Tt]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&_t(P)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<mt.length;Tt++){const St=mt[Tt];Y.__webglColorRenderbuffer[Tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);const zt=o.convert(St.format,St.colorSpace),bt=o.convert(St.type),Ut=M(St.internalFormat,zt,bt,St.colorSpace,P.isXRRenderTarget===!0),kt=ct(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,Ut,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),z(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),it(s.TEXTURE_CUBE_MAP,T);for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)O(Y.__webglFramebuffer[Tt][St],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,St);else O(Y.__webglFramebuffer[Tt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(T)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let Tt=0,St=mt.length;Tt<St;Tt++){const zt=mt[Tt],bt=n.get(zt);e.bindTexture(s.TEXTURE_2D,bt.__webglTexture),it(s.TEXTURE_2D,zt),O(Y.__webglFramebuffer,P,zt,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,0),m(zt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let Tt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Tt,st.__webglTexture),it(Tt,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)O(Y.__webglFramebuffer[St],P,T,s.COLOR_ATTACHMENT0,Tt,St);else O(Y.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Tt,0);m(T)&&d(Tt),e.unbindTexture()}P.depthBuffer&&nt(P)}function B(P){const T=P.textures;for(let Y=0,st=T.length;Y<st;Y++){const mt=T[Y];if(m(mt)){const ft=v(P),At=n.get(mt).__webglTexture;e.bindTexture(ft,At),d(ft),e.unbindTexture()}}}const G=[],A=[];function xt(P){if(P.samples>0){if(_t(P)===!1){const T=P.textures,Y=P.width,st=P.height;let mt=s.COLOR_BUFFER_BIT;const ft=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(P),Tt=T.length>1;if(Tt)for(let St=0;St<T.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<T.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=s.STENCIL_BUFFER_BIT)),Tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const zt=n.get(T[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,zt,0)}s.blitFramebuffer(0,0,Y,st,0,0,Y,st,mt,s.NEAREST),l===!0&&(G.length=0,A.length=0,G.push(s.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.resolveDepthBuffer===!1&&(G.push(ft),A.push(ft),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Tt)for(let St=0;St<T.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const zt=n.get(T[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(P){return Math.min(i.maxSamples,P.samples)}function _t(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $(P){const T=r.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function pt(P,T){const Y=P.colorSpace,st=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==os&&Y!==Jn&&(ce.getTransfer(Y)===xe?(st!==Mn||mt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(a.width=P.naturalWidth||P.width,a.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(a.width=P.displayWidth,a.height=P.displayHeight):(a.width=P.width,a.height=P.height),a}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=J,this.rebindTextures=V,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=O,this.useMultisampledRTT=_t}function Rg(s,t){function e(n,i=Jn){let o;const r=ce.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===Oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return s.BYTE;if(n===Nl)return s.SHORT;if(n===Ps)return s.UNSIGNED_SHORT;if(n===za)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===zl)return s.ALPHA;if(n===Ol)return s.RGB;if(n===Mn)return s.RGBA;if(n===kl)return s.LUMINANCE;if(n===Bl)return s.LUMINANCE_ALPHA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Ba)return s.RED;if(n===Ga)return s.RED_INTEGER;if(n===Gl)return s.RG;if(n===Ha)return s.RG_INTEGER;if(n===Va)return s.RGBA_INTEGER;if(n===To||n===Eo||n===Ao||n===Co)if(r===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===To)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===To)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qr||n===ta||n===ea||n===na)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Qr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===na)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===sa||n===oa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ia||n===sa)return r===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===oa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===ca||n===la||n===ha||n===da||n===fa||n===ua||n===pa||n===ma||n===ga||n===xa||n===_a||n===va)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ra)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Ma||n===wa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ro)return r===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===ya||n===Sa||n===ba)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ro)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new qe,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ii({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new y(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dg extends as{constructor(t,e){super();const n=this;let i=null,o=1,r=null,c="local-floor",l=1,a=null,h=null,u=null,f=null,p=null,g=null;const x=new Lg,m=e.getContextAttributes();let d=null,v=null;const M=[],_=[],b=new vt;let E=null;const C=new on;C.viewport=new ve;const L=new on;L.viewport=new ve;const S=[C,L],w=new Qf;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=M[D];return W===void 0&&(W=new Er,M[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=M[D];return W===void 0&&(W=new Er,M[D]=W),W.getGripSpace()},this.getHand=function(D){let W=M[D];return W===void 0&&(W=new Er,M[D]=W),W.getHandSpace()};function F(D){const W=_.indexOf(D.inputSource);if(W===-1)return;const O=M[W];O!==void 0&&(O.update(D.inputSource,D.frame,a||r),O.dispatchEvent({type:D.type,data:D.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let D=0;D<M.length;D++){const W=_[D];W!==null&&(_[D]=null,M[D].disconnect(W))}R=null,N=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,i=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||r},this.setReferenceSpace=function(D){a=D},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,z=null,X=null;m.depth&&(X=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=m.stencil?ss:Ki,z=m.stencil?is:Mi);const nt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:o};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(nt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new wi(f.textureWidth,f.textureHeight,{format:Mn,type:Hn,depthTexture:new eh(f.textureWidth,f.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(i,e,O),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new wi(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),a=null,r=await i.requestReferenceSpace(c),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(D){for(let W=0;W<D.removed.length;W++){const O=D.removed[W],z=_.indexOf(O);z>=0&&(_[z]=null,M[z].disconnect(O))}for(let W=0;W<D.added.length;W++){const O=D.added[W];let z=_.indexOf(O);if(z===-1){for(let nt=0;nt<M.length;nt++)if(nt>=_.length){_.push(O),z=nt;break}else if(_[nt]===null){_[nt]=O,z=nt;break}if(z===-1)break}const X=M[z];X&&X.connect(O)}}const k=new U,K=new U;function J(D,W,O){k.setFromMatrixPosition(W.matrixWorld),K.setFromMatrixPosition(O.matrixWorld);const z=k.distanceTo(K),X=W.projectionMatrix.elements,nt=O.projectionMatrix.elements,V=X[14]/(X[10]-1),ot=X[14]/(X[10]+1),B=(X[9]+1)/X[5],G=(X[9]-1)/X[5],A=(X[8]-1)/X[0],xt=(nt[8]+1)/nt[0],ct=V*A,_t=V*xt,$=z/(-A+xt),pt=$*-A;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(pt),D.translateZ($),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),X[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const rt=V+$,P=ot+$,T=ct-pt,Y=_t+(z-pt),st=B*ot/P*rt,mt=G*ot/P*rt;D.projectionMatrix.makePerspective(T,Y,st,mt,rt,P),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ht(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let W=D.near,O=D.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(O=x.depthFar)),w.near=L.near=C.near=W,w.far=L.far=C.far=O,(R!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,N=w.far),C.layers.mask=D.layers.mask|2,L.layers.mask=D.layers.mask|4,w.layers.mask=C.layers.mask|L.layers.mask;const z=D.parent,X=w.cameras;ht(w,z);for(let nt=0;nt<X.length;nt++)ht(X[nt],z);X.length===2?J(w,C,L):w.projectionMatrix.copy(C.projectionMatrix),dt(D,w,z)};function dt(D,W,O){O===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(O.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Is*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let yt=null;function it(D,W){if(h=W.getViewerPose(a||r),g=W,h!==null){const O=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let z=!1;O.length!==w.cameras.length&&(w.cameras.length=0,z=!0);for(let V=0;V<O.length;V++){const ot=O[V];let B=null;if(p!==null)B=p.getViewport(ot);else{const A=u.getViewSubImage(f,ot);B=A.viewport,V===0&&(t.setRenderTargetTextures(v,A.colorTexture,f.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(v))}let G=S[V];G===void 0&&(G=new on,G.layers.enable(V),G.viewport=new ve,S[V]=G),G.matrix.fromArray(ot.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(ot.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(B.x,B.y,B.width,B.height),V===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),z===!0&&w.cameras.push(G)}const X=i.enabledFeatures;if(X&&X.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const V=u.getDepthInformation(O[0]);V&&V.isValid&&V.texture&&x.init(t,V,i.renderState)}}for(let O=0;O<M.length;O++){const z=_[O],X=M[O];z!==null&&X!==void 0&&X.update(z,W,a||r)}yt&&yt(D,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const tt=new fh;tt.setAnimationLoop(it),this.setAnimationLoop=function(D){yt=D},this.dispose=function(){}}}const di=new wn,Ug=new ge;function Ng(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Jl(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,v,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),u(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d)):d.isMeshStandardMaterial?(o(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),x(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&c(m,d)):d.isPointsMaterial?l(m,d,v,M):d.isSpriteMaterial?a(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ue&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ue&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=t.get(d),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,di.copy(_),di.x*=-1,di.y*=-1,di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(di)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function c(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ue&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fg(s,t,e,n){let i={},o={},r=[];const c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function a(v,M){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(v,b);const E=t.render.frame;o[v.id]!==E&&(f(v),o[v.id]=E)}function h(v){const M=u();v.__bindingPointIndex=M;const _=s.createBuffer(),b=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<c;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=i[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,C=_.length;E<C;E++){const L=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,w=L.length;S<w;S++){const R=L[S];if(p(R,E,S,b)===!0){const N=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let Z=0;Z<F.length;Z++){const k=F[Z],K=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,N+H,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,M,_,b){const E=v.value,C=M+"_"+_;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{const L=b[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return b[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(v){const M=v.uniforms;let _=0;const b=16;for(let C=0,L=M.length;C<L;C++){const S=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,R=S.length;w<R;w++){const N=S[w],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Z=F.length;H<Z;H++){const k=F[H],K=x(k),J=_%b,ht=J%K.boundary,dt=J+ht;_+=ht,dt!==0&&b-dt<K.storage&&(_+=b-dt),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=K.storage}}}const E=_%b;return E>0&&(_+=b-E),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete o[M.id]}function d(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},o={}}return{bind:l,update:a,dispose:d}}class zg{constructor(t={}){const{canvas:e=Nd(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Qn,this.toneMappingExposure=1;const _=this;let b=!1,E=0,C=0,L=null,S=-1,w=null;const R=new ve,N=new ve;let F=null;const H=new Kt(0);let Z=0,k=e.width,K=e.height,J=1,ht=null,dt=null;const yt=new ve(0,0,k,K),it=new ve(0,0,k,K);let tt=!1;const D=new qa;let W=!1,O=!1;this.transmissionResolutionScale=1;const z=new ge,X=new ge,nt=new U,V=new ve,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function G(){return L===null?J:1}let A=n;function xt(I,j){return e.getContext(I,j)}try{const I={alpha:!0,depth:i,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",It,!1),A===null){const j="webgl2";if(A=xt(j,I),A===null)throw xt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ct,_t,$,pt,rt,P,T,Y,st,mt,ft,At,Tt,St,zt,bt,Ut,kt,Bt,Rt,Yt,Vt,oe,q;function Ct(){ct=new qp(A),ct.init(),Vt=new Rg(A,ct),_t=new Bp(A,ct,t,Vt),$=new Ag(A,ct),_t.reverseDepthBuffer&&f&&$.buffers.depth.setReversed(!0),pt=new Kp(A),rt=new pg,P=new Cg(A,ct,$,rt,_t,Vt,pt),T=new Hp(_),Y=new Yp(_),st=new nu(A),oe=new Op(A,st),mt=new Zp(A,st,pt,oe),ft=new jp(A,mt,st,pt),Bt=new Jp(A,_t,P),bt=new Gp(rt),At=new ug(_,T,Y,ct,_t,oe,bt),Tt=new Ng(_,rt),St=new gg,zt=new yg(ct),kt=new zp(_,T,Y,$,ft,p,l),Ut=new Tg(_,ft,_t),q=new Fg(A,pt,_t,$),Rt=new kp(A,ct,pt),Yt=new $p(A,ct,pt),pt.programs=At.programs,_.capabilities=_t,_.extensions=ct,_.properties=rt,_.renderLists=St,_.shadowMap=Ut,_.state=$,_.info=pt}Ct();const ut=new Dg(_,A);this.xr=ut,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const I=ct.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ct.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(k,K,!1))},this.getSize=function(I){return I.set(k,K)},this.setSize=function(I,j,at=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,K=j,e.width=Math.floor(I*J),e.height=Math.floor(j*J),at===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(k*J,K*J).floor()},this.setDrawingBufferSize=function(I,j,at){k=I,K=j,J=at,e.width=Math.floor(I*at),e.height=Math.floor(j*at),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(yt)},this.setViewport=function(I,j,at,lt){I.isVector4?yt.set(I.x,I.y,I.z,I.w):yt.set(I,j,at,lt),$.viewport(R.copy(yt).multiplyScalar(J).round())},this.getScissor=function(I){return I.copy(it)},this.setScissor=function(I,j,at,lt){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,j,at,lt),$.scissor(N.copy(it).multiplyScalar(J).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(I){$.setScissorTest(tt=I)},this.setOpaqueSort=function(I){ht=I},this.setTransparentSort=function(I){dt=I},this.getClearColor=function(I){return I.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,at=!0){let lt=0;if(I){let Q=!1;if(L!==null){const Et=L.texture.format;Q=Et===Va||Et===Ha||Et===Ga}if(Q){const Et=L.texture.type,Lt=Et===Hn||Et===Mi||Et===Ps||Et===is||Et===Oa||Et===ka,Nt=kt.getClearColor(),Ft=kt.getClearAlpha(),qt=Nt.r,$t=Nt.g,Gt=Nt.b;Lt?(g[0]=qt,g[1]=$t,g[2]=Gt,g[3]=Ft,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=qt,x[1]=$t,x[2]=Gt,x[3]=Ft,A.clearBufferiv(A.COLOR,0,x))}else lt|=A.COLOR_BUFFER_BIT}j&&(lt|=A.DEPTH_BUFFER_BIT),at&&(lt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),kt.dispose(),St.dispose(),zt.dispose(),rt.dispose(),T.dispose(),Y.dispose(),ft.dispose(),oe.dispose(),q.dispose(),At.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",oc),ut.removeEventListener("sessionend",rc),si.stop()};function wt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const I=pt.autoReset,j=Ut.enabled,at=Ut.autoUpdate,lt=Ut.needsUpdate,Q=Ut.type;Ct(),pt.autoReset=I,Ut.enabled=j,Ut.autoUpdate=at,Ut.needsUpdate=lt,Ut.type=Q}function It(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function jt(I){const j=I.target;j.removeEventListener("dispose",jt),Te(j)}function Te(I){He(I),rt.remove(I)}function He(I){const j=rt.get(I).programs;j!==void 0&&(j.forEach(function(at){At.releaseProgram(at)}),I.isShaderMaterial&&At.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,at,lt,Q,Et){j===null&&(j=ot);const Lt=Q.isMesh&&Q.matrixWorld.determinant()<0,Nt=Ch(I,j,at,lt,Q);$.setMaterial(lt,Lt);let Ft=at.index,qt=1;if(lt.wireframe===!0){if(Ft=mt.getWireframeAttribute(at),Ft===void 0)return;qt=2}const $t=at.drawRange,Gt=at.attributes.position;let re=$t.start*qt,he=($t.start+$t.count)*qt;Et!==null&&(re=Math.max(re,Et.start*qt),he=Math.min(he,(Et.start+Et.count)*qt)),Ft!==null?(re=Math.max(re,0),he=Math.min(he,Ft.count)):Gt!=null&&(re=Math.max(re,0),he=Math.min(he,Gt.count));const Ce=he-re;if(Ce<0||Ce===1/0)return;oe.setup(Q,lt,Nt,at,Ft);let Ee,ae=Rt;if(Ft!==null&&(Ee=st.get(Ft),ae=Yt,ae.setIndex(Ee)),Q.isMesh)lt.wireframe===!0?($.setLineWidth(lt.wireframeLinewidth*G()),ae.setMode(A.LINES)):ae.setMode(A.TRIANGLES);else if(Q.isLine){let Ht=lt.linewidth;Ht===void 0&&(Ht=1),$.setLineWidth(Ht*G()),Q.isLineSegments?ae.setMode(A.LINES):Q.isLineLoop?ae.setMode(A.LINE_LOOP):ae.setMode(A.LINE_STRIP)}else Q.isPoints?ae.setMode(A.POINTS):Q.isSprite&&ae.setMode(A.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ae.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Ht=Q._multiDrawStarts,ke=Q._multiDrawCounts,de=Q._multiDrawCount,pn=Ft?st.get(Ft).bytesPerElement:1,Ei=rt.get(lt).currentProgram.getUniforms();for(let tn=0;tn<de;tn++)Ei.setValue(A,"_gl_DrawID",tn),ae.render(Ht[tn]/pn,ke[tn])}else if(Q.isInstancedMesh)ae.renderInstances(re,Ce,Q.count);else if(at.isInstancedBufferGeometry){const Ht=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,ke=Math.min(at.instanceCount,Ht);ae.renderInstances(re,Ce,ke)}else ae.render(re,Ce)};function ue(I,j,at){I.transparent===!0&&I.side===Pe&&I.forceSinglePass===!1?(I.side=Ue,I.needsUpdate=!0,Ys(I,j,at),I.side=ni,I.needsUpdate=!0,Ys(I,j,at),I.side=Pe):Ys(I,j,at)}this.compile=function(I,j,at=null){at===null&&(at=I),d=zt.get(at),d.init(j),M.push(d),at.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),I!==at&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),d.setupLights();const lt=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Et=Q.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const Nt=Et[Lt];ue(Nt,at,Q),lt.add(Nt)}else ue(Et,at,Q),lt.add(Et)}),d=M.pop(),lt},this.compileAsync=function(I,j,at=null){const lt=this.compile(I,j,at);return new Promise(Q=>{function Et(){if(lt.forEach(function(Lt){rt.get(Lt).currentProgram.isReady()&&lt.delete(Lt)}),lt.size===0){Q(I);return}setTimeout(Et,10)}ct.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let un=null;function In(I){un&&un(I)}function oc(){si.stop()}function rc(){si.start()}const si=new fh;si.setAnimationLoop(In),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(I){un=I,ut.setAnimationLoop(I),I===null?si.stop():si.start()},ut.addEventListener("sessionstart",oc),ut.addEventListener("sessionend",rc),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(j),j=ut.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,j,L),d=zt.get(I,M.length),d.init(j),M.push(d),X.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D.setFromProjectionMatrix(X),O=this.localClippingEnabled,W=bt.init(this.clippingPlanes,O),m=St.get(I,v.length),m.init(),v.push(m),ut.enabled===!0&&ut.isPresenting===!0){const Et=_.xr.getDepthSensingMesh();Et!==null&&sr(Et,j,-1/0,_.sortObjects)}sr(I,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ht,dt),B=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,B&&kt.addToRenderList(m,I),this.info.render.frame++,W===!0&&bt.beginShadows();const at=d.state.shadowsArray;Ut.render(at,I,j),W===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=m.opaque,Q=m.transmissive;if(d.setupLights(),j.isArrayCamera){const Et=j.cameras;if(Q.length>0)for(let Lt=0,Nt=Et.length;Lt<Nt;Lt++){const Ft=Et[Lt];cc(lt,Q,I,Ft)}B&&kt.render(I);for(let Lt=0,Nt=Et.length;Lt<Nt;Lt++){const Ft=Et[Lt];ac(m,I,Ft,Ft.viewport)}}else Q.length>0&&cc(lt,Q,I,j),B&&kt.render(I),ac(m,I,j);L!==null&&C===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(_,I,j),oe.resetDefaultState(),S=-1,w=null,M.pop(),M.length>0?(d=M[M.length-1],W===!0&&bt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function sr(I,j,at,lt){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||D.intersectsSprite(I)){lt&&V.setFromMatrixPosition(I.matrixWorld).applyMatrix4(X);const Lt=ft.update(I),Nt=I.material;Nt.visible&&m.push(I,Lt,Nt,at,V.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||D.intersectsObject(I))){const Lt=ft.update(I),Nt=I.material;if(lt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),V.copy(I.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),V.copy(Lt.boundingSphere.center)),V.applyMatrix4(I.matrixWorld).applyMatrix4(X)),Array.isArray(Nt)){const Ft=Lt.groups;for(let qt=0,$t=Ft.length;qt<$t;qt++){const Gt=Ft[qt],re=Nt[Gt.materialIndex];re&&re.visible&&m.push(I,Lt,re,at,V.z,Gt)}}else Nt.visible&&m.push(I,Lt,Nt,at,V.z,null)}}const Et=I.children;for(let Lt=0,Nt=Et.length;Lt<Nt;Lt++)sr(Et[Lt],j,at,lt)}function ac(I,j,at,lt){const Q=I.opaque,Et=I.transmissive,Lt=I.transparent;d.setupLightsView(at),W===!0&&bt.setGlobalState(_.clippingPlanes,at),lt&&$.viewport(R.copy(lt)),Q.length>0&&Xs(Q,j,at),Et.length>0&&Xs(Et,j,at),Lt.length>0&&Xs(Lt,j,at),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function cc(I,j,at,lt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[lt.id]===void 0&&(d.state.transmissionRenderTarget[lt.id]=new wi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Bs:Hn,minFilter:vi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const Et=d.state.transmissionRenderTarget[lt.id],Lt=lt.viewport||R;Et.setSize(Lt.z*_.transmissionResolutionScale,Lt.w*_.transmissionResolutionScale);const Nt=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(H),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),B&&kt.render(at);const Ft=_.toneMapping;_.toneMapping=Qn;const qt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),d.setupLightsView(lt),W===!0&&bt.setGlobalState(_.clippingPlanes,lt),Xs(I,at,lt),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et),ct.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Gt=0,re=j.length;Gt<re;Gt++){const he=j[Gt],Ce=he.object,Ee=he.geometry,ae=he.material,Ht=he.group;if(ae.side===Pe&&Ce.layers.test(lt.layers)){const ke=ae.side;ae.side=Ue,ae.needsUpdate=!0,lc(Ce,at,lt,Ee,ae,Ht),ae.side=ke,ae.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et))}_.setRenderTarget(Nt),_.setClearColor(H,Z),qt!==void 0&&(lt.viewport=qt),_.toneMapping=Ft}function Xs(I,j,at){const lt=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,Et=I.length;Q<Et;Q++){const Lt=I[Q],Nt=Lt.object,Ft=Lt.geometry,qt=lt===null?Lt.material:lt,$t=Lt.group;Nt.layers.test(at.layers)&&lc(Nt,j,at,Ft,qt,$t)}}function lc(I,j,at,lt,Q,Et){I.onBeforeRender(_,j,at,lt,Q,Et),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(_,j,at,lt,I,Et),Q.transparent===!0&&Q.side===Pe&&Q.forceSinglePass===!1?(Q.side=Ue,Q.needsUpdate=!0,_.renderBufferDirect(at,j,lt,Q,I,Et),Q.side=ni,Q.needsUpdate=!0,_.renderBufferDirect(at,j,lt,Q,I,Et),Q.side=Pe):_.renderBufferDirect(at,j,lt,Q,I,Et),I.onAfterRender(_,j,at,lt,Q,Et)}function Ys(I,j,at){j.isScene!==!0&&(j=ot);const lt=rt.get(I),Q=d.state.lights,Et=d.state.shadowsArray,Lt=Q.state.version,Nt=At.getParameters(I,Q.state,Et,j,at),Ft=At.getProgramCacheKey(Nt);let qt=lt.programs;lt.environment=I.isMeshStandardMaterial?j.environment:null,lt.fog=j.fog,lt.envMap=(I.isMeshStandardMaterial?Y:T).get(I.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,qt===void 0&&(I.addEventListener("dispose",jt),qt=new Map,lt.programs=qt);let $t=qt.get(Ft);if($t!==void 0){if(lt.currentProgram===$t&&lt.lightsStateVersion===Lt)return dc(I,Nt),$t}else Nt.uniforms=At.getUniforms(I),I.onBeforeCompile(Nt,_),$t=At.acquireProgram(Nt,Ft),qt.set(Ft,$t),lt.uniforms=Nt.uniforms;const Gt=lt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=bt.uniform),dc(I,Nt),lt.needsLights=Ph(I),lt.lightsStateVersion=Lt,lt.needsLights&&(Gt.ambientLightColor.value=Q.state.ambient,Gt.lightProbe.value=Q.state.probe,Gt.directionalLights.value=Q.state.directional,Gt.directionalLightShadows.value=Q.state.directionalShadow,Gt.spotLights.value=Q.state.spot,Gt.spotLightShadows.value=Q.state.spotShadow,Gt.rectAreaLights.value=Q.state.rectArea,Gt.ltc_1.value=Q.state.rectAreaLTC1,Gt.ltc_2.value=Q.state.rectAreaLTC2,Gt.pointLights.value=Q.state.point,Gt.pointLightShadows.value=Q.state.pointShadow,Gt.hemisphereLights.value=Q.state.hemi,Gt.directionalShadowMap.value=Q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Gt.spotShadowMap.value=Q.state.spotShadowMap,Gt.spotLightMatrix.value=Q.state.spotLightMatrix,Gt.spotLightMap.value=Q.state.spotLightMap,Gt.pointShadowMap.value=Q.state.pointShadowMap,Gt.pointShadowMatrix.value=Q.state.pointShadowMatrix),lt.currentProgram=$t,lt.uniformsList=null,$t}function hc(I){if(I.uniformsList===null){const j=I.currentProgram.getUniforms();I.uniformsList=Po.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function dc(I,j){const at=rt.get(I);at.outputColorSpace=j.outputColorSpace,at.batching=j.batching,at.batchingColor=j.batchingColor,at.instancing=j.instancing,at.instancingColor=j.instancingColor,at.instancingMorph=j.instancingMorph,at.skinning=j.skinning,at.morphTargets=j.morphTargets,at.morphNormals=j.morphNormals,at.morphColors=j.morphColors,at.morphTargetsCount=j.morphTargetsCount,at.numClippingPlanes=j.numClippingPlanes,at.numIntersection=j.numClipIntersection,at.vertexAlphas=j.vertexAlphas,at.vertexTangents=j.vertexTangents,at.toneMapping=j.toneMapping}function Ch(I,j,at,lt,Q){j.isScene!==!0&&(j=ot),P.resetTextureUnits();const Et=j.fog,Lt=lt.isMeshStandardMaterial?j.environment:null,Nt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:os,Ft=(lt.isMeshStandardMaterial?Y:T).get(lt.envMap||Lt),qt=lt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,$t=!!at.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Gt=!!at.morphAttributes.position,re=!!at.morphAttributes.normal,he=!!at.morphAttributes.color;let Ce=Qn;lt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ce=_.toneMapping);const Ee=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ae=Ee!==void 0?Ee.length:0,Ht=rt.get(lt),ke=d.state.lights;if(W===!0&&(O===!0||I!==w)){const Ze=I===w&&lt.id===S;bt.setState(lt,I,Ze)}let de=!1;lt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==ke.state.version||Ht.outputColorSpace!==Nt||Q.isBatchedMesh&&Ht.batching===!1||!Q.isBatchedMesh&&Ht.batching===!0||Q.isBatchedMesh&&Ht.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ht.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ht.instancing===!1||!Q.isInstancedMesh&&Ht.instancing===!0||Q.isSkinnedMesh&&Ht.skinning===!1||!Q.isSkinnedMesh&&Ht.skinning===!0||Q.isInstancedMesh&&Ht.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ht.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ht.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ht.instancingMorph===!1&&Q.morphTexture!==null||Ht.envMap!==Ft||lt.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==bt.numPlanes||Ht.numIntersection!==bt.numIntersection)||Ht.vertexAlphas!==qt||Ht.vertexTangents!==$t||Ht.morphTargets!==Gt||Ht.morphNormals!==re||Ht.morphColors!==he||Ht.toneMapping!==Ce||Ht.morphTargetsCount!==ae)&&(de=!0):(de=!0,Ht.__version=lt.version);let pn=Ht.currentProgram;de===!0&&(pn=Ys(lt,j,Q));let Ei=!1,tn=!1,ds=!1;const ye=pn.getUniforms(),an=Ht.uniforms;if($.useProgram(pn.program)&&(Ei=!0,tn=!0,ds=!0),lt.id!==S&&(S=lt.id,tn=!0),Ei||w!==I){$.buffers.depth.getReversed()?(z.copy(I.projectionMatrix),zd(z),Od(z),ye.setValue(A,"projectionMatrix",z)):ye.setValue(A,"projectionMatrix",I.projectionMatrix),ye.setValue(A,"viewMatrix",I.matrixWorldInverse);const Qe=ye.map.cameraPosition;Qe!==void 0&&Qe.setValue(A,nt.setFromMatrixPosition(I.matrixWorld)),_t.logarithmicDepthBuffer&&ye.setValue(A,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ye.setValue(A,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,tn=!0,ds=!0)}if(Q.isSkinnedMesh){ye.setOptional(A,Q,"bindMatrix"),ye.setOptional(A,Q,"bindMatrixInverse");const Ze=Q.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ye.setValue(A,"boneTexture",Ze.boneTexture,P))}Q.isBatchedMesh&&(ye.setOptional(A,Q,"batchingTexture"),ye.setValue(A,"batchingTexture",Q._matricesTexture,P),ye.setOptional(A,Q,"batchingIdTexture"),ye.setValue(A,"batchingIdTexture",Q._indirectTexture,P),ye.setOptional(A,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ye.setValue(A,"batchingColorTexture",Q._colorsTexture,P));const cn=at.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Bt.update(Q,at,pn),(tn||Ht.receiveShadow!==Q.receiveShadow)&&(Ht.receiveShadow=Q.receiveShadow,ye.setValue(A,"receiveShadow",Q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(an.envMap.value=Ft,an.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&j.environment!==null&&(an.envMapIntensity.value=j.environmentIntensity),tn&&(ye.setValue(A,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Rh(an,ds),Et&&lt.fog===!0&&Tt.refreshFogUniforms(an,Et),Tt.refreshMaterialUniforms(an,lt,J,K,d.state.transmissionRenderTarget[I.id]),Po.upload(A,hc(Ht),an,P)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Po.upload(A,hc(Ht),an,P),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ye.setValue(A,"center",Q.center),ye.setValue(A,"modelViewMatrix",Q.modelViewMatrix),ye.setValue(A,"normalMatrix",Q.normalMatrix),ye.setValue(A,"modelMatrix",Q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Ze=lt.uniformsGroups;for(let Qe=0,or=Ze.length;Qe<or;Qe++){const oi=Ze[Qe];q.update(oi,pn),q.bind(oi,pn)}}return pn}function Rh(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Ph(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,j,at){rt.get(I.texture).__webglTexture=j,rt.get(I.depthTexture).__webglTexture=at;const lt=rt.get(I);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=at===void 0,lt.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,j){const at=rt.get(I);at.__webglFramebuffer=j,at.__useDefaultFramebuffer=j===void 0};const Ih=A.createFramebuffer();this.setRenderTarget=function(I,j=0,at=0){L=I,E=j,C=at;let lt=!0,Q=null,Et=!1,Lt=!1;if(I){const Ft=rt.get(I);if(Ft.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(A.FRAMEBUFFER,null),lt=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Ft.__hasExternalTextures)P.rebindTextures(I,rt.get(I.texture).__webglTexture,rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Gt=I.depthTexture;if(Ft.__boundDepthTexture!==Gt){if(Gt!==null&&rt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}const qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Lt=!0);const $t=rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($t[j])?Q=$t[j][at]:Q=$t[j],Et=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?Q=rt.get(I).__webglMultisampledFramebuffer:Array.isArray($t)?Q=$t[at]:Q=$t,R.copy(I.viewport),N.copy(I.scissor),F=I.scissorTest}else R.copy(yt).multiplyScalar(J).floor(),N.copy(it).multiplyScalar(J).floor(),F=tt;if(at!==0&&(Q=Ih),$.bindFramebuffer(A.FRAMEBUFFER,Q)&&lt&&$.drawBuffers(I,Q),$.viewport(R),$.scissor(N),$.setScissorTest(F),Et){const Ft=rt.get(I.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ft.__webglTexture,at)}else if(Lt){const Ft=rt.get(I.texture),qt=j;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ft.__webglTexture,at,qt)}else if(I!==null&&at!==0){const Ft=rt.get(I.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ft.__webglTexture,at)}S=-1},this.readRenderTargetPixels=function(I,j,at,lt,Q,Et,Lt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){$.bindFramebuffer(A.FRAMEBUFFER,Nt);try{const Ft=I.texture,qt=Ft.format,$t=Ft.type;if(!_t.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-lt&&at>=0&&at<=I.height-Q&&A.readPixels(j,at,lt,Q,Vt.convert(qt),Vt.convert($t),Et)}finally{const Ft=L!==null?rt.get(L).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,j,at,lt,Q,Et,Lt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){const Ft=I.texture,qt=Ft.format,$t=Ft.type;if(!_t.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=I.width-lt&&at>=0&&at<=I.height-Q){$.bindFramebuffer(A.FRAMEBUFFER,Nt);const Gt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Gt),A.bufferData(A.PIXEL_PACK_BUFFER,Et.byteLength,A.STREAM_READ),A.readPixels(j,at,lt,Q,Vt.convert(qt),Vt.convert($t),0);const re=L!==null?rt.get(L).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,re);const he=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Fd(A,he,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Gt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Et),A.deleteBuffer(Gt),A.deleteSync(he),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,j=null,at=0){I.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1]);const lt=Math.pow(2,-at),Q=Math.floor(I.image.width*lt),Et=Math.floor(I.image.height*lt),Lt=j!==null?j.x:0,Nt=j!==null?j.y:0;P.setTexture2D(I,0),A.copyTexSubImage2D(A.TEXTURE_2D,at,0,0,Lt,Nt,Q,Et),$.unbindTexture()};const Lh=A.createFramebuffer(),Dh=A.createFramebuffer();this.copyTextureToTexture=function(I,j,at=null,lt=null,Q=0,Et=null){I.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,I=arguments[1],j=arguments[2],Et=arguments[3]||0,at=null),Et===null&&(Q!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Q,Q=0):Et=0);let Lt,Nt,Ft,qt,$t,Gt,re,he,Ce;const Ee=I.isCompressedTexture?I.mipmaps[Et]:I.image;if(at!==null)Lt=at.max.x-at.min.x,Nt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,qt=at.min.x,$t=at.min.y,Gt=at.isBox3?at.min.z:0;else{const cn=Math.pow(2,-Q);Lt=Math.floor(Ee.width*cn),Nt=Math.floor(Ee.height*cn),I.isDataArrayTexture?Ft=Ee.depth:I.isData3DTexture?Ft=Math.floor(Ee.depth*cn):Ft=1,qt=0,$t=0,Gt=0}lt!==null?(re=lt.x,he=lt.y,Ce=lt.z):(re=0,he=0,Ce=0);const ae=Vt.convert(j.format),Ht=Vt.convert(j.type);let ke;j.isData3DTexture?(P.setTexture3D(j,0),ke=A.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(P.setTexture2DArray(j,0),ke=A.TEXTURE_2D_ARRAY):(P.setTexture2D(j,0),ke=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,j.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,j.unpackAlignment);const de=A.getParameter(A.UNPACK_ROW_LENGTH),pn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ei=A.getParameter(A.UNPACK_SKIP_PIXELS),tn=A.getParameter(A.UNPACK_SKIP_ROWS),ds=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ee.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ee.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,qt),A.pixelStorei(A.UNPACK_SKIP_ROWS,$t),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Gt);const ye=I.isDataArrayTexture||I.isData3DTexture,an=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){const cn=rt.get(I),Ze=rt.get(j),Qe=rt.get(cn.__renderTarget),or=rt.get(Ze.__renderTarget);$.bindFramebuffer(A.READ_FRAMEBUFFER,Qe.__webglFramebuffer),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,or.__webglFramebuffer);for(let oi=0;oi<Ft;oi++)ye&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,rt.get(I).__webglTexture,Q,Gt+oi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,rt.get(j).__webglTexture,Et,Ce+oi)),A.blitFramebuffer(qt,$t,Lt,Nt,re,he,Lt,Nt,A.DEPTH_BUFFER_BIT,A.NEAREST);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||rt.has(I)){const cn=rt.get(I),Ze=rt.get(j);$.bindFramebuffer(A.READ_FRAMEBUFFER,Lh),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,Dh);for(let Qe=0;Qe<Ft;Qe++)ye?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,cn.__webglTexture,Q,Gt+Qe):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,cn.__webglTexture,Q),an?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ze.__webglTexture,Et,Ce+Qe):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ze.__webglTexture,Et),Q!==0?A.blitFramebuffer(qt,$t,Lt,Nt,re,he,Lt,Nt,A.COLOR_BUFFER_BIT,A.NEAREST):an?A.copyTexSubImage3D(ke,Et,re,he,Ce+Qe,qt,$t,Lt,Nt):A.copyTexSubImage2D(ke,Et,re,he,qt,$t,Lt,Nt);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else an?I.isDataTexture||I.isData3DTexture?A.texSubImage3D(ke,Et,re,he,Ce,Lt,Nt,Ft,ae,Ht,Ee.data):j.isCompressedArrayTexture?A.compressedTexSubImage3D(ke,Et,re,he,Ce,Lt,Nt,Ft,ae,Ee.data):A.texSubImage3D(ke,Et,re,he,Ce,Lt,Nt,Ft,ae,Ht,Ee):I.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Et,re,he,Lt,Nt,ae,Ht,Ee.data):I.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Et,re,he,Ee.width,Ee.height,ae,Ee.data):A.texSubImage2D(A.TEXTURE_2D,Et,re,he,Lt,Nt,ae,Ht,Ee);A.pixelStorei(A.UNPACK_ROW_LENGTH,de),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ei),A.pixelStorei(A.UNPACK_SKIP_ROWS,tn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ds),Et===0&&j.generateMipmaps&&A.generateMipmap(ke),$.unbindTexture()},this.copyTextureToTexture3D=function(I,j,at=null,lt=null,Q=0){return I.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,lt=arguments[1]||null,I=arguments[2],j=arguments[3],Q=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,j,at,lt,Q)},this.initRenderTarget=function(I){rt.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),$.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,$.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Og=[["crimson_gt","Crimson GT","Balanced street coupe","Street",0,12717864,14476528,14228523,55807,"coupe","gt","metallic",null,!1,null],["cobalt_sprint","Cobalt Sprint","Nimble alley runner","Street",20,1789880,14213356,16760366,3902975,"coupe","lip","metallic",null,!1,null],["ash_drifter","Ash Drifter","Matte grey street tuner","Street",20,4936546,1711654,16722507,58879,"coupe","lip","matte",null,!1,null],["citrus_pulse","Citrus Pulse","High-vis yellow coupe","Street",25,15251732,2106412,1580068,16769126,"coupe","gt","metallic",1382432,!1,null],["mint_runner","Mint Runner","Fresh turquoise cruiser","Street",25,1353867,15265528,16728672,3735496,"roadster","lip","metallic",null,!1,null],["copper_fox","Copper Fox","Burnished copper GT","Street",35,12079906,14209216,16739115,16749634,"gt","none","metallic",null,!1,null],["plum_shadow","Plum Shadow","Deep violet midnight coupe","Street",35,5643130,13950192,14701311,11885823,"coupe","lip","metallic",null,!1,9187071],["ivory_cruiser","Ivory Cruiser","Clean pearl street coupe","Street",45,15001840,2764860,14228523,6478079,"gt","lip","pearl",1777707,!1,null],["forest_dash","Forest Dash","British racing green coupe","Street",45,1199404,13938774,13938774,4521881,"gt","none","metallic",null,!1,null],["midnight_viper","Midnight Viper","Razor-sharp cornering","Street",50,1197240,15122012,16758830,3902975,"coupe","lip","metallic",null,!1,2258943],["scarlet_flash","Scarlet Flash","Twin-stripe street racer","Street",50,14229046,15659768,16760366,16734774,"coupe","gt","metallic",15922682,!1,null],["graphite_edge","Graphite Edge","Stealth charcoal tuner","Street",60,2764859,12109016,58879,58879,"coupe","gt","matte",null,!0,55807],["tangerine_rush","Tangerine Rush","Punchy orange hatchback GT","Street",60,15885337,1843240,16760366,16747556,"coupe","gt","metallic",1316639,!1,null],["skyline_breeze","Skyline Breeze","Glacier blue street coupe","Street",60,2856406,15791356,16722507,6742271,"roadster","lip","metallic",null,!1,null],["burgundy_velvet","Burgundy Velvet","Wine-red grand tourer","Street",70,7016484,14206616,16726096,16732791,"gt","lip","metallic",null,!1,null],["olive_tactical","Olive Tactical","Matte military street spec","Street",70,4543027,1580058,16752412,12123981,"muscle","lip","matte",null,!0,null],["neon_lime_r","Neon Lime R","Electric green tuner","Street",80,7132692,1645860,7132692,8453944,"coupe","tall","metallic",1382431,!0,5635874],["rose_quartz","Rose Quartz","Metallic pink night drifter","Street",80,14039164,15397114,16737962,16735400,"roadster","gt","pearl",null,!1,16726938],["azure_blade","Azure Blade","Sharp blue track coupe","Sport",100,942792,15265528,58879,55807,"coupe","gt","metallic",15922940,!0,null],["obsidian_s","Obsidian S","Gloss black street outlaw","Sport",100,1053466,13161186,16719420,16722507,"coupe","gt","metallic",null,!1,16719420],["solar_flare","Solar Flare","Blazing yellow-gold coupe","Sport",100,15902228,1843242,16726096,16762941,"coupe","gt","metallic",1316640,!0,null],["sunset_stallion","Sunset Stallion","Widebody muscle powerhouse","Sport",120,15226900,2238e3,16734720,16747556,"muscle","tall","metallic",1448226,!1,null],["teal_vortex","Teal Vortex","Ocean-metallic sport GT","Sport",120,883330,14871285,65488,61652,"gt","gt","metallic",null,!0,58828],["ruby_gt_r","Ruby GT-R","Deep ruby aero coupe","Sport",120,10357538,15122012,16760366,16728160,"coupe","tall","metallic",null,!0,null],["silver_arrow","Silver Arrow","Brushed aluminum precision","Sport",140,12108496,2238516,16722507,7395583,"gt","lip","chrome",null,!0,null],["indigo_drift","Indigo Drift","Deep purple-blue canyon carver","Sport",140,2760588,14410996,5614335,6715391,"coupe","tall","metallic",6728447,!1,4482815],["desert_storm","Desert Storm","Matte sand desert runner","Sport",140,12098414,1842724,16739115,16758861,"muscle","lip","matte",1579552,!0,null],["frost_bite","Frost Bite","Icy white & cyan sport spec","Sport",160,14477560,1976376,58879,4517631,"coupe","gt","pearl",51455,!0,55807],["crimson_fang","Crimson Fang","Matte red aggressive coupe","Sport",160,11866660,1382432,16760366,16726843,"muscle","tall","matte",1185052,!0,null],["emerald_spark","Emerald Spark","Bright green turbo roadster","Sport",160,1481803,15659770,16760366,3735432,"roadster","gt","metallic",null,!1,2289254],["bronze_titan","Bronze Titan","Heavyweight metallic GT","Sport",180,8015398,14071932,16752412,16755268,"gt","lip","metallic",null,!0,null],["magenta_rush","Magenta Rush","Neon magenta street beast","Sport",180,12063854,1843242,16729258,16724923,"coupe","tall","metallic",null,!0,16720537],["steel_falcon","Steel Falcon","Gunmetal twin-turbo coupe","Sport",180,4608614,14542322,16726862,5623039,"gt","gt","metallic",14542322,!1,null],["cobalt_gt","Cobalt GT","Track-tuned sapphire coupe","Sport",200,804006,15791356,16722507,2267647,"coupe","tall","metallic",15791356,!0,1144831],["amber_wasp","Amber Wasp","Black-striped yellow stinger","Sport",200,15906565,1447967,15906565,16765517,"roadster","tall","metallic",1316380,!0,16759552],["midnight_jade","Midnight Jade","Dark teal stealth cruiser","Sport",200,739914,13161696,65450,58808,"gt","gt","metallic",null,!0,52394],["emerald_phantom","Emerald Phantom","Low-slung track hypercar","Muscle",225,752200,13358304,2162568,65450,"hyper","gt","metallic",null,!0,58743],["iron_bull","Iron Bull","Widebody gunmetal bruiser","Muscle",225,3291204,1316638,16726072,16739115,"muscle","lip","matte",14229552,!1,null],["inferno_v8","Inferno V8","Molten red-orange muscle car","Muscle",225,14234644,1711654,16760366,16734740,"muscle","gt","metallic",1316380,!0,null],["thunder_gt","Thunder GT","Electric blue widebody","Muscle",250,1331926,15265786,58879,3386111,"muscle","tall","metallic",15660287,!1,2263295],["black_panther","Black Panther","Matte black gold-rim muscle","Muscle",250,1119259,14463554,14463554,16760366,"muscle","lip","matte",14463554,!1,null],["venom_green","Venom Green","Toxic green widebody monster","Muscle",250,3586072,1448482,5635874,6750003,"muscle","tall","metallic",1185052,!0,3403281],["white_rhino","White Rhino","Glacier widebody charger","Muscle",275,15265526,1711654,16720440,5626111,"muscle","gt","pearl",1711656,!0,null],["copper_viper","Copper Viper","Metallic bronze widebody","Muscle",275,10242076,1711138,16746530,16747571,"muscle","tall","metallic",1579552,!0,null],["royal_amethyst","Royal Amethyst","Deep purple muscle king","Muscle",275,4920460,15122012,13133567,11158783,"muscle","gt","metallic",15122012,!1,8926207],["chrome_bandit","Chrome Bandit","Mirror-chrome getaway muscle","Muscle",300,13687530,1843242,16719420,8972543,"muscle","lip","chrome",null,!0,null],["hellfire_rs","Hellfire RS","Crimson twin-wing muscle","Muscle",300,12062240,1579810,16760366,16729344,"muscle","twin","metallic",1316380,!0,16720384],["glacial_wolf","Glacial Wolf","Silver-blue widebody GT","Muscle",300,8300246,15922940,2263295,6737151,"gt","gt","metallic",15922940,!0,null],["sunburst_v10","Sunburst V10","Bright golden-orange muscle","Muscle",325,15764500,1843240,16722507,16755234,"muscle","tall","metallic",1316380,!0,null],["shadow_reaper","Shadow Reaper","Stealth black crimson glow","Muscle",325,856086,2370102,16716083,16719420,"muscle","twin","matte",12062244,!0,16716083],["mint_fury","Mint Fury","Seafoam widebody track spec","Muscle",325,1885336,1580068,65484,2293691,"muscle","tall","metallic",1316896,!0,58794],["pearl_interceptor","Pearl Ghost","Stealth carbon aero racer","Muscle",350,15594234,1777707,16719420,10902783,"hyper","tall","pearl",null,!0,8934911],["crimson_baron","Crimson Baron","Wine-red chrome-rim muscle","Muscle",350,7998754,15265528,16724821,16729190,"gt","tall","metallic",15265528,!1,null],["cobalt_bruiser","Cobalt Bruiser","Heavy metallic blue muscle","Muscle",350,1063062,15122012,16760366,3381759,"muscle","twin","metallic",15122012,!0,1140479],["rosso_corsa","Rosso Corsa","Italian red mid-engine icon","Super",400,13898276,14542322,16760366,16729122,"hyper","gt","metallic",null,!0,null],["giallo_modena","Giallo Modena","Canary yellow exotic supercar","Super",400,16106516,1711654,16720435,16769109,"hyper","gt","metallic",null,!0,null],["nero_diablo","Nero Diablo","Pitch black Italian devil","Super",400,790293,14198834,16720435,16724753,"hyper","tall","metallic",null,!0,16720384],["cyan_mirage","Cyan Mirage","Electric cyan aerodynamic blade","Super",425,43222,15791612,61695,58879,"hyper","gt","metallic",null,!0,55807],["lime_huracan","Lime Huracan","Acid green wedge supercar","Super",425,7657748,1580068,7657748,8978210,"hyper","tall","metallic",null,!0,6749969],["papaya_spark","Papaya Spark","McLaren-inspired orange exotic","Super",425,16083476,1777706,16742178,16746530,"hyper","gt","metallic",1448482,!0,null],["violet_spectre","Violet Spectre","Ultraviolet supercar coupe","Super",450,6952136,15002874,13391359,12272895,"hyper","tall","metallic",null,!0,10040319],["arctic_falcon","Arctic Falcon","Matte white stealth exotic","Super",450,14871286,1448484,51455,4514047,"hyper","twin","matte",1448484,!0,51455],["cobalt_spyder","Cobalt Spyder","Open-top blue super-roadster","Super",450,1199830,15265786,16760366,2267647,"roadster","gt","metallic",15265786,!1,2263295],["gold_apex","24K Apex","Liquid gold getaway supercar","Super",500,14855976,1448226,16722507,16769126,"hyper","tall","metallic",null,!0,16762914],["ruby_valkyrie","Ruby Valkyrie","Deep candy-red twin-wing exotic","Super",500,10881058,14464072,16722507,16724821,"hyper","twin","metallic",14464072,!0,16716100],["emerald_cobra","Emerald Cobra","Chrome-green track exotic","Super",500,953428,1580068,2293640,2293657,"hyper","twin","chrome",null,!0,61047],["titanium_gt","Titanium GT","Liquid titanium grand supercar","Super",525,9345968,1777708,16726862,7395583,"gt","tall","chrome",1448482,!0,null],["sunset_spyder","Sunset Spyder","Pearl peach-orange roadster","Super",525,15889464,15922940,16760366,16749636,"roadster","gt","pearl",null,!1,16737826],["midnight_storm","Midnight Storm","Deep navy lightning supercar","Super",525,859996,55807,58879,55807,"hyper","twin","metallic",55807,!0,48127],["rose_gold_gt","Rose Gold GT","Metallic rose-gold exotic","Super",575,13927546,1842726,16737928,16751018,"hyper","gt","chrome",null,!0,16742280],["stealth_carbon","Stealth Carbon","Full matte-carbon track weapon","Super",575,1580068,2896962,16719420,16724804,"hyper","twin","matte",14228523,!0,16719420],["sapphire_crown","Sapphire Crown","Chrome-blue luxury supercar","Super",575,1599200,16054527,16760366,4500223,"hyper","tall","chrome",null,!0,2263295],["hyper_nova","Hyper Nova","Prototype Le Mans wedge","Hyper",600,14229046,15791356,16760366,16733474,"prototype","twin","metallic",15791356,!0,16724770],["cyber_volt","Cyber Volt","Neon cyan prototype racer","Hyper",600,795707,61695,61695,61695,"prototype","twin","metallic",61695,!0,58879],["acid_mantis","Acid Mantis","Radioactive green prototype","Hyper",600,5431316,1316896,6749986,7864115,"prototype","twin","metallic",1316896,!0,4521745],["solar_eclipse","Solar Eclipse","Matte black & solar orange","Hyper",650,1185052,16739092,16739092,16742178,"prototype","twin","matte",16739092,!0,16733440],["quicksilver_x","Quicksilver X","Mirror silver track prototype","Hyper",650,14477045,1712172,55807,8972543,"prototype","twin","chrome",1448484,!0,4508927],["crimson_zenith","Crimson Zenith","Chrome crimson hypercar","Hyper",650,13110824,1580068,16760366,16724804,"hyper","twin","chrome",null,!0,16716083],["plasma_violet","Plasma Violet","Electric purple prototype","Hyper",700,6165718,15265786,13915647,13387007,"prototype","twin","chrome",13915647,!0,11150079],["glacier_apex","Glacier Apex","Pearl ice track hypercar","Hyper",700,15791871,1581104,2263295,6745855,"prototype","twin","pearl",2263295,!0,3386111],["amber_phoenix","Amber Phoenix","Blazing bronze-gold prototype","Hyper",700,15235604,16769136,16755234,16759603,"prototype","twin","chrome",1580068,!0,16746496],["venom_eclipse","Venom Eclipse","Dark emerald carbon prototype","Hyper",750,543282,2293640,2293640,65450,"prototype","twin","metallic",2293640,!0,65416],["magenta_comet","Magenta Comet","Hot pink chrome hypercar","Hyper",750,14686336,16054527,16733627,16729258,"prototype","twin","chrome",null,!0,16720537],["cobalt_phantom","Cobalt Phantom","Deep blue twin-wing prototype","Hyper",750,799910,6737151,58879,2271999,"prototype","twin","chrome",6737151,!0,1149183],["golden_cobra","Golden Cobra","Matte gold & black prototype","Hyper",800,13934624,1316639,16720440,16765517,"prototype","twin","matte",1316639,!0,16759569],["blood_moon","Blood Moon","Deep dark crimson prototype","Hyper",800,7210516,16722507,16722507,16719420,"prototype","twin","metallic",16722507,!0,16711714],["titanium_wraith","Titanium Wraith","Stealth silver-grey prototype","Hyper",800,6714506,58879,58879,4517631,"prototype","twin","matte",58879,!0,55807],["neon_ronin","Neon Ronin","Midnight cyber-pink prototype","Hyper",850,1315366,16722565,61695,16724906,"prototype","twin","metallic",16722565,!0,16720520],["emerald_emperor","Emerald Emperor","Mirror jade gold-rim prototype","Hyper",850,829022,15122012,16760366,2293657,"prototype","twin","chrome",15122012,!0,65399],["white_lightning","White Lightning","Blinding pearl gold prototype","Hyper",850,16251647,15122012,16760366,16770168,"prototype","twin","pearl",15122012,!0,16768341],["astral_dragon","Astral Dragon","Cosmic violet-cyan legend","Legend",900,3871382,61695,61695,6744319,"prototype","twin","chrome",61695,!0,5583871],["inferno_king","Inferno King","Molten chrome-red legend","Legend",900,15080484,16760366,16739072,16737792,"prototype","twin","chrome",16760366,!0,16724736],["frost_monarch","Frost Monarch","Liquid diamond blue legend","Legend",900,9230591,16777215,58879,8975615,"prototype","twin","chrome",16777215,!0,4513279],["phantom_omega","Phantom Omega","Pitch matte-black cyan legend","Legend",950,526863,61695,61695,61695,"prototype","twin","matte",61695,!0,58879],["crimson_emperor","Crimson Emperor","Imperial ruby & gold legend","Legend",950,10225180,15910987,15910987,16729173,"prototype","twin","chrome",15910987,!0,16718387],["emerald_god","Emerald Deity","Radiant neon-jade legend","Legend",950,429132,4521898,4521898,3407769,"prototype","twin","chrome",4521898,!0,65416],["celestial_pearl","Celestial Pearl","Iridescent white & violet legend","Legend",975,16054271,11163135,11163135,13400063,"prototype","twin","pearl",11163135,!0,10044671],["solar_titan","Solar Titan","Sunfire chrome-orange legend","Legend",975,16742144,16770160,16770160,16755234,"prototype","twin","chrome",16770160,!0,16746496],["obsidian_eclipse","Obsidian Eclipse","Ultimate shadow-gold hypercar","Legend",1e3,724244,16765517,16720452,16765517,"prototype","twin","chrome",16765517,!0,16762914],["sovereign_apex","Sovereign 24K","Pinnacle pure-gold hypercar","Legend",1e3,16106536,16777215,16719420,16773256,"prototype","twin","chrome",16777215,!0,16766720]];function Br(s){return`#${s.toString(16).padStart(6,"0")}`}const zs=Og.map((s,t)=>{const[e,n,i,o,r,c,l,a,h,u,f,p,g,x,m]=s,d=Math.min(1,r/1e3),v=u==="muscle"?4:u==="prototype"?3:0,M=u==="roadster"||u==="hyper"?4:u==="prototype"?3:0,_=f==="twin"?3:0,b=Math.min(100,Math.round(54+d*44+v)),E=Math.min(100,Math.round(54+d*44+M)),C=Math.min(100,Math.round(54+d*44+_)),L=Br(c),S=Br(g||l);return{index:t+1,id:e,name:n,tagline:i,tier:o,price:r,paintHex:c,rimHex:l,caliperHex:a,flameHex:h,bodyStyle:u,spoilerStyle:f,finish:p,stripeHex:g,carbonRoof:x,underglowHex:m,swatch:`linear-gradient(135deg, ${L} 0%, ${L} 68%, ${S} 100%)`,stats:{speed:b,handling:E,nitro:C},perf:{speedMult:1+d*.34+v*.004,steerMult:1+d*.36+M*.005,nitroMult:1+d*.65+_*.01}}});function ys(s){return zs.find(t=>t.id===s)||zs[0]}function we(s){let t=s;return function(){let e=t+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kg(){const e=we(42099),n=document.createElement("canvas");n.width=1024,n.height=1024;const i=n.getContext("2d"),o=document.createElement("canvas");o.width=1024,o.height=1024;const r=o.getContext("2d"),c=document.createElement("canvas");c.width=1024,c.height=1024;const l=c.getContext("2d");i.fillStyle="#22262e",i.fillRect(0,0,1024,1024),r.fillStyle="#808080",r.fillRect(0,0,1024,1024),l.fillStyle="#b4b4b4",l.fillRect(0,0,1024,1024);for(let g=0;g<90;g++){const x=e()*1024,m=e()*1024,d=28+e()*95,v=60+e()*210,M=e()>.45,_=i.createRadialGradient(x,m,4,x,m,Math.max(d,v));if(_.addColorStop(0,M?"rgba(12, 14, 19, 0.32)":"rgba(54, 58, 68, 0.18)"),_.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=_,i.fillRect(x-d,m-v,d*2,v*2),M){const b=l.createRadialGradient(x,m,4,x,m,Math.max(d,v));b.addColorStop(0,"rgba(38, 38, 38, 0.65)"),b.addColorStop(1,"rgba(180, 180, 180, 0)"),l.fillStyle=b,l.fillRect(x-d,m-v,d*2,v*2)}}for(let g=0;g<65e3;g++){const x=Math.floor(e()*1024),m=Math.floor(e()*1024),d=24+Math.floor(e()*38),v=e()>.85?2:1;i.fillStyle=`rgb(${d}, ${d+2}, ${d+5})`,i.fillRect(x,m,v,v);const M=95+Math.floor(e()*70);r.fillStyle=`rgb(${M}, ${M}, ${M})`,r.fillRect(x,m,v,v)}i.strokeStyle="rgba(10, 11, 15, 0.72)",r.strokeStyle="rgba(30, 30, 30, 0.8)",l.strokeStyle="rgba(55, 55, 55, 0.85)";for(let g=0;g<7;g++){let x=70+e()*884,m=e()*1024;const d=12+Math.floor(e()*14);for(const[v,M]of[[i,2.2],[r,2.5],[l,3.5]]){v.lineWidth=M,v.beginPath();let _=x,b=m;v.moveTo(_,b);const E=we(1e3+g*97);for(let C=0;C<d;C++)_+=(E()-.5)*26,b+=14+E()*34,v.lineTo(_,b);v.stroke()}}const a=[1024*.17,1024*.39,1024*.61,1024*.83];for(const g of a)for(const x of[-44,44]){const m=i.createLinearGradient(g+x-28,0,g+x+28,0);m.addColorStop(0,"rgba(10,12,16,0)"),m.addColorStop(.5,"rgba(10,12,16,0.36)"),m.addColorStop(1,"rgba(10,12,16,0)"),i.fillStyle=m,i.fillRect(g+x-28,0,56,1024);const d=l.createLinearGradient(g+x-24,0,g+x+24,0);d.addColorStop(0,"rgba(90,90,90,0)"),d.addColorStop(.5,"rgba(65,65,65,0.45)"),d.addColorStop(1,"rgba(90,90,90,0)"),l.fillStyle=d,l.fillRect(g+x-24,0,48,1024)}i.fillStyle="#2d313b",i.fillRect(0,0,48,1024),i.fillRect(976,0,48,1024);for(let g=0;g<1024;g+=20)i.fillStyle="rgba(12, 14, 18, 0.55)",i.fillRect(10,g,22,8),i.fillRect(992,g,22,8),r.fillStyle="#383838",r.fillRect(10,g,22,8),r.fillRect(992,g,22,8);const h=(g,x,m,d,v)=>{i.fillStyle=v,i.fillRect(g,x,m,d),r.fillStyle="#a8a8a8",r.fillRect(g,x,m,d),l.fillStyle="#909090",l.fillRect(g,x,m,d)};h(52,0,10,1024,"rgba(232, 236, 242, 0.9)"),h(962,0,10,1024,"rgba(232, 236, 242, 0.9)"),h(1024/2-14,0,10,1024,"rgba(238, 178, 36, 0.92)"),h(1024/2+4,0,10,1024,"rgba(238, 178, 36, 0.92)");const u=Math.round(1024*.28),f=Math.round(1024*.72);for(let g=24;g<1024;g+=128)h(u-5,g,10,62,"rgba(228, 233, 242, 0.86)"),h(f-5,g,10,62,"rgba(228, 233, 242, 0.86)"),i.fillStyle="#fff9d6",i.fillRect(u-4,g+88,8,8),i.fillRect(f-4,g+88,8,8),r.fillStyle="#ffffff",r.fillRect(u-4,g+88,8,8),r.fillRect(f-4,g+88,8,8);for(let g=0;g<4200;g++){const x=Math.floor(e()*1024),m=Math.floor(e()*1024);i.fillStyle="rgba(28, 32, 40, 0.35)",i.fillRect(x,m,2,2)}const p=(g,x=!1)=>{const m=new Zt(g);return m.wrapS=se,m.wrapT=se,m.repeat.set(1,24),m.anisotropy=16,x&&(m.colorSpace=Ot),m};return{map:p(n,!0),bumpMap:p(o,!1),roughnessMap:p(c,!1)}}function Bg(){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),i=we(7712),o=n.createLinearGradient(0,0,0,512);o.addColorStop(0,"#091224"),o.addColorStop(.22,"#17294a"),o.addColorStop(.37,"#3b4f73"),o.addColorStop(.45,"#9d6b68"),o.addColorStop(.495,"#e8965c"),o.addColorStop(.52,"#ffbe78"),o.addColorStop(.555,"#59424d"),o.addColorStop(.68,"#1b1d26"),o.addColorStop(1,"#0d0f15"),n.fillStyle=o,n.fillRect(0,0,1024,512);const r=1024*.5,c=512*.485,l=n.createRadialGradient(r,c,4,r,c,210);l.addColorStop(0,"rgba(255, 248, 224, 1)"),l.addColorStop(.08,"rgba(255, 214, 146, 0.88)"),l.addColorStop(.28,"rgba(244, 134, 78, 0.42)"),l.addColorStop(.65,"rgba(166, 78, 92, 0.12)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,n.fillRect(0,0,1024,512);for(let h=0;h<160;h++){const u=i()*1024,f=512*(.14+i()*.34),p=45+i()*140,g=8+i()*26,x=Math.max(0,1-Math.abs(f-512*.47)/(512*.25)),m=n.createRadialGradient(u,f,g*.15,u,f,p*.65);if(m.addColorStop(0,`rgba(${62+Math.floor(x*110)}, ${54+Math.floor(x*58)}, ${78+Math.floor(x*18)}, ${.22+i()*.28})`),m.addColorStop(1,"rgba(30, 36, 54, 0)"),n.save(),n.scale(1,g/p),n.fillStyle=m,n.beginPath(),n.arc(u,f*(p/g),p*.65,0,Math.PI*2),n.fill(),n.restore(),x>.25){const d=n.createRadialGradient(u,f+g*.32,2,u,f+g*.32,p*.55);d.addColorStop(0,`rgba(255, 178, 108, ${.28*x})`),d.addColorStop(1,"rgba(255, 140, 80, 0)"),n.save(),n.scale(1,g*.55/p),n.fillStyle=d,n.beginPath(),n.arc(u,(f+g*.32)*(p/(g*.55)),p*.55,0,Math.PI*2),n.fill(),n.restore()}}n.fillStyle="#181c2b",n.beginPath(),n.moveTo(0,512*.53);for(let h=0;h<=1024;h+=8){const u=Math.sin(h*.018)*6+Math.sin(h*.047)*3.5+(i()-.5)*2;n.lineTo(h,512*.515-Math.abs(u))}n.lineTo(1024,512*.56),n.lineTo(0,512*.56),n.closePath(),n.fill();const a=new Zt(e);return a.mapping=Uo,a.colorSpace=Ot,a}function Ml(s="#f5b82e",t="#14161c"){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.fillStyle=t;const o=32;for(let l=-256;l<256*2;l+=o*2)i.beginPath(),i.moveTo(l,0),i.lineTo(l+o,0),i.lineTo(l+o-256,256),i.lineTo(l-256,256),i.closePath(),i.fill();const r=we(991);for(let l=0;l<1200;l++)i.fillStyle=r()>.5?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.06)",i.fillRect(r()*256,r()*256,3,3);const c=new Zt(n);return c.wrapS=se,c.wrapT=se,c.colorSpace=Ot,c}function Gn(s,t,e,n,i,o,r,c='"Segoe UI", Arial, sans-serif'){let l=r;for(s.font=`${o} ${l}px ${c}`;l>12&&s.measureText(t).width>i;)l-=2,s.font=`${o} ${l}px ${c}`;s.fillText(t,e,n)}function Gg(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const n=e.getContext("2d");n.fillStyle="#0c1018",n.fillRect(0,0,1024,1024);const i=Math.round(1024*.29),o=Math.round(1024*.4),r=[{y:Math.round(1024*.13),bh:Math.round(1024*.2),centerY:Math.round(1024*.225),sx:1,sy:-1},{y:Math.round(1024*.67),bh:Math.round(1024*.2),centerY:Math.round(1024*.775),sx:-1,sy:1}];for(const l of r)n.fillStyle="#eef2f9",n.fillRect(i,l.y,o,l.bh),n.save(),n.translate(i+o*.5,l.centerY),n.scale(l.sx,l.sy),n.fillStyle="#182b4d",n.fillRect(-1024*.38,30,1024*.76,15),n.fillStyle="#e0b13a",n.fillRect(-1024*.38,25,1024*.76,5),n.fillRect(-1024*.38,45,1024*.76,4),n.fillStyle="#e0b13a",n.beginPath(),n.arc(-114,-4,21,0,Math.PI*2),n.fill(),n.fillStyle="#101b30",n.font="900 16px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("911",-114,-3),n.fillStyle="#101b30",Gn(n,"POLICE",22,-4,240,"900",52),n.fillStyle="#47566e",Gn(n,"HIGHWAY INTERCEPTOR",6,62,300,"800",14),n.restore();n.fillStyle="#d8e0ec",n.fillRect(1024*.08,1024*.495,1024*.04,1024*.01);const c=new Zt(e);return c.colorSpace=Ot,c.anisotropy=8,c}function Hg(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d"),i=we(44921);n.clearRect(0,0,256,512);const o=n.createLinearGradient(0,512,0,0);o.addColorStop(0,"#5a5328"),o.addColorStop(.5,"#466828"),o.addColorStop(1,"#688a34"),n.fillStyle=o,n.beginPath(),n.moveTo(256*.5-6,512),n.lineTo(256*.5+6,512),n.lineTo(256*.5+1.5,16),n.lineTo(256*.5-1.5,16),n.closePath(),n.fill();const r=28;for(let l=0;l<r;l++){const a=l/(r-1),h=476-a*456,f=18+Math.sin(Math.pow(a,.72)*Math.PI*.94+.14)*(256*.45);for(const p of[-1,1]){const g=10+(1-a)*14+(i()-.5)*6,x=256*.5+p*f,m=h-g,d=256*.5+p*f*.52,v=h-g*.45-6,M=Math.floor(72+a*34+i()*24),_=Math.floor(32+a*24+i()*14),b=Math.floor(24+i()*12);n.fillStyle=`rgb(${_}, ${M}, ${b})`,n.beginPath(),n.moveTo(256*.5,h+3),n.quadraticCurveTo(d,v-4,x,m),n.quadraticCurveTo(d,v+5,256*.5,h-3),n.closePath(),n.fill(),n.strokeStyle=`rgba(170, 206, 86, ${.18+a*.16})`,n.lineWidth=1,n.beginPath(),n.moveTo(256*.5,h),n.quadraticCurveTo(d,v,x,m),n.stroke()}}const c=new Zt(e);return c.colorSpace=Ot,c.anisotropy=4,c}function xh(){const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d"),i=we(99103);n.fillStyle="#6c472a",n.fillRect(0,0,256,128);for(let r=0;r<128;r+=2){const c=Math.floor((i()-.5)*26);n.fillStyle=`rgb(${108+c}, ${71+Math.floor(c*.7)}, ${42+Math.floor(c*.5)})`,n.fillRect(0,r,256,2)}n.fillStyle="rgba(20, 12, 6, 0.55)";for(let r=32;r<128;r+=32)n.fillRect(0,r,256,2);const o=new Zt(e);return o.colorSpace=Ot,o}function Io(s="OUTLAW"){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#eef2f8",e.fillRect(0,0,256,128),e.strokeStyle="#1c3b7a",e.lineWidth=8,e.strokeRect(8,8,240,112),e.fillStyle="#c82032",e.font="bold 20px sans-serif",e.textAlign="center",e.fillText("CALIFORNIA",128,34),e.fillStyle="#13244a",e.font="900 54px monospace",e.fillText(s,128,88);const n=new Zt(t);return n.colorSpace=Ot,n}function Vg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=we(3133);e.fillStyle="#6c7078",e.fillRect(0,0,256,256);for(let o=0;o<6500;o++){const r=85+Math.floor(n()*44);e.fillStyle=`rgb(${r},${r},${r+2})`,e.fillRect(n()*256,n()*256,2,2)}e.fillStyle="rgba(25, 27, 32, 0.5)",e.fillRect(0,0,4,256),e.fillRect(128,0,3,256);const i=new Zt(t);return i.wrapS=se,i.wrapT=se,i.repeat.set(36,1),i.colorSpace=Ot,i}function Wg(){const e=we(8129),n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#232730",i.fillRect(0,0,512,512);for(let r=0;r<16e3;r++){const c=26+Math.floor(e()*30);i.fillStyle=`rgb(${c}, ${c+2}, ${c+5})`,i.fillRect(Math.floor(e()*512),Math.floor(e()*512),2,2)}i.fillStyle="rgba(238, 178, 36, 0.9)",i.fillRect(48,512/2-9,464,6),i.fillRect(48,512/2+3,464,6),i.fillStyle="rgba(232, 236, 242, 0.85)",i.fillRect(0,26,512,7),i.fillRect(0,479,512,7),i.fillStyle="rgba(238, 242, 248, 0.9)";for(let r=48;r<456;r+=44)i.fillRect(10,r,36,22);const o=new Zt(n);return o.colorSpace=Ot,o.anisotropy=8,o}function wl(s=1){const n=document.createElement("canvas");n.width=256,n.height=128;const i=n.getContext("2d");i.fillStyle="#f5b82e",i.fillRect(0,0,256,128),i.strokeStyle="#14161c",i.lineWidth=8,i.strokeRect(4,4,248,120),i.fillStyle="#14161c";for(const r of[72,160])i.beginPath(),s>0?(i.moveTo(r-28,22),i.lineTo(r+12,22),i.lineTo(r+42,64),i.lineTo(r+12,106),i.lineTo(r-28,106),i.lineTo(r+2,64)):(i.moveTo(r+28,22),i.lineTo(r-12,22),i.lineTo(r-42,64),i.lineTo(r-12,106),i.lineTo(r+28,106),i.lineTo(r-2,64)),i.closePath(),i.fill();const o=new Zt(n);return o.colorSpace=Ot,o}function Xg(){const t=we(4119),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#5c606a",n.fillRect(0,0,256,256);for(let o=0;o<9e3;o++){const r=76+Math.floor(t()*34);n.fillStyle=`rgb(${r}, ${r}, ${r+4})`,n.fillRect(t()*256,t()*256,2,2)}n.strokeStyle="rgba(24, 27, 34, 0.55)",n.lineWidth=3;for(let o=0;o<256;o+=64)n.beginPath(),n.moveTo(0,o),n.lineTo(256,o),n.stroke();n.beginPath(),n.moveTo(256/2,0),n.lineTo(256/2,256),n.stroke();const i=new Zt(e);return i.wrapS=se,i.wrapT=se,i.repeat.set(2,46),i.colorSpace=Ot,i}function Bo(s=!1){const n=document.createElement("canvas");n.width=128,n.height=256;const i=n.getContext("2d"),o=we(s?441:882);if(i.fillStyle=s?"#5a4a3c":"#3d2e22",i.fillRect(0,0,128,256),s)for(let c=0;c<256;c+=10)i.fillStyle="rgba(26, 20, 15, 0.55)",i.fillRect(0,c,128,3),i.fillStyle="rgba(135, 114, 92, 0.25)",i.fillRect(0,c+3,128,3);else for(let c=0;c<65;c++){const l=o()*128;i.fillStyle=o()>.5?"rgba(20, 14, 10, 0.5)":"rgba(92, 74, 56, 0.28)",i.fillRect(l,0,2+o()*4,256)}const r=new Zt(n);return r.wrapS=se,r.wrapT=se,r.repeat.set(1,s?4:2),r.colorSpace=Ot,r}function Yg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=we(6161);e.clearRect(0,0,256,256);for(let o=0;o<170;o++){const r=n()*Math.PI*2,c=Math.sqrt(n())*92,l=256/2+Math.cos(r)*c,a=256/2+Math.sin(r)*c,h=n()*Math.PI*2,u=10+n()*14,f=20+n()*24,p=n();e.fillStyle=p<.35?"#162d1c":p<.72?"#244528":p<.9?"#355c31":"#576b36",e.save(),e.translate(l,a),e.rotate(h),e.beginPath(),e.ellipse(0,0,u*.5,f*.5,0,0,Math.PI*2),e.fill(),e.restore()}const i=new Zt(t);return i.colorSpace=Ot,i}function qg(){const s=(e,n,i,o)=>{const l=document.createElement("canvas");l.width=256,l.height=512;const a=l.getContext("2d"),h=we(e);a.fillStyle="#1b222e",a.fillRect(0,0,256,512);const u=8,f=20,p=5,g=6,x=(256-p*(u+1))/u,m=(512-g*(f+1))/f;for(let v=0;v<f;v++){a.fillStyle="#252f3f",a.fillRect(0,v*(m+g),256,g);const M=h()>.32;for(let _=0;_<u;_++){if(M&&h()>.45){const E=h()>.25;a.fillStyle=E?`rgba(255, ${204+Math.floor(h()*38)}, 142, ${.55+h()*.4})`:`rgba(186, 224, 255, ${.45+h()*.35})`}else{const E=.7+(1-v/f)*.5;a.fillStyle=`rgb(${Math.floor(n*E)}, ${Math.floor(i*E)}, ${Math.floor(o*E)})`}a.fillRect(p+_*(x+p),g+v*(m+g),x,m)}}const d=new Zt(l);return d.colorSpace=Ot,d},t=(e,n)=>{const r=document.createElement("canvas");r.width=256,r.height=512;const c=r.getContext("2d"),l=we(e);c.fillStyle=n,c.fillRect(0,0,256,512);for(let m=0;m<4e3;m++)c.fillStyle=l()>.5?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.05)",c.fillRect(l()*256,l()*512,6,3);const a=5,h=14,u=14,f=12,p=(256-u*(a+1))/a,g=(512-f*(h+1))/h;for(let m=0;m<h;m++){m%2===0&&(c.fillStyle="rgba(205, 200, 192, 0.25)",c.fillRect(0,m*(g+f)-2,256,4));for(let d=0;d<a;d++){const v=u+d*(p+u),M=f+m*(g+f);c.fillStyle="#12151c",c.fillRect(v-2,M-2,p+4,g+4);const _=l()>.52;c.fillStyle=_?`rgba(255, ${198+Math.floor(l()*35)}, 125, ${.55+l()*.35})`:"#222b3a",c.fillRect(v,M,p,g),c.fillStyle="#8b8780",c.fillRect(v-3,M+g,p+6,3)}}c.fillStyle="#1d222c",c.fillRect(0,470,256,42);for(let m=0;m<3;m++)c.fillStyle="rgba(255, 224, 165, 0.72)",c.fillRect(14+m*82,478,64,28);const x=new Zt(r);return x.colorSpace=Ot,x};return[s(101,46,68,96),s(202,72,64,82),t(303,"#5c463c"),t(404,"#565961")]}function Lo(s=0){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=[{bg1:"#0e1b33",bg2:"#1f3d6e",accent:"#ffb703",l1:"PACIFIC MOTORS",l2:"TURBO GT • ZERO TO 60 IN 2.8s"},{bg1:"#2b121a",bg2:"#5c1d2e",accent:"#ff4d6d",l1:"METRO FM 98.7",l2:"LIVE TRAFFIC & PURSUIT ALERTS"},{bg1:"#102622",bg2:"#1d4d42",accent:"#52e5a8",l1:"APEX ENERGY",l2:"STAY SHARP ON THE INTERSTATE"}],i=n[s%n.length],o=e.createLinearGradient(0,0,512,256);o.addColorStop(0,i.bg1),o.addColorStop(1,i.bg2),e.fillStyle=o,e.fillRect(0,0,512,256),e.fillStyle="rgba(255,255,255,0.06)",e.beginPath(),e.moveTo(0,0),e.lineTo(260,0),e.lineTo(140,256),e.lineTo(0,256),e.closePath(),e.fill(),e.strokeStyle=i.accent,e.lineWidth=8,e.strokeRect(12,12,488,232),e.fillStyle="#ffffff",e.textAlign="center",e.textBaseline="middle",Gn(e,i.l1,256,102,430,"900",46),e.fillStyle=i.accent,Gn(e,i.l2,256,166,436,"800",24);const r=new Zt(t);return r.colorSpace=Ot,r}function Zg(){const t=we(8381),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const o=i.getContext("2d");n.fillStyle="#244524",n.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512);for(let c=0;c<512;c+=64)n.fillStyle=c/64%2===0?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",n.fillRect(c,0,64,512);for(let c=0;c<42e3;c++){const l=Math.floor(t()*512),a=Math.floor(t()*512),h=48+Math.floor(t()*48),u=Math.floor(h*(.52+t()*.16)),f=Math.floor(h*(.36+t()*.12));n.fillStyle=`rgb(${u}, ${h}, ${f})`,n.fillRect(l,a,2,3);const p=55+Math.floor(t()*145);o.fillStyle=`rgb(${p}, ${p}, ${p})`,o.fillRect(l,a,2,3)}const r=(c,l)=>{const a=new Zt(c);return a.wrapS=se,a.wrapT=se,a.repeat.set(3,3),l&&(a.colorSpace=Ot),a};return{map:r(e,!0),bumpMap:r(i,!1)}}function $g(){const t=we(9491),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,512,512),n.strokeStyle="#36261a",n.lineCap="round";for(let o=0;o<14;o++){const r=o/14*Math.PI*2+(t()-.5)*.3,c=110+t()*90;n.lineWidth=5,n.beginPath(),n.moveTo(256,256),n.quadraticCurveTo(256+Math.cos(r+.2)*c*.5,256+Math.sin(r+.2)*c*.5,256+Math.cos(r)*c,256+Math.sin(r)*c),n.stroke()}for(let o=0;o<420;o++){const r=t()*Math.PI*2,c=Math.pow(t(),.62)*208,l=256+Math.cos(r)*c,a=256+Math.sin(r)*c,h=r+(t()-.5)*1.6,u=14+t()*18,f=26+t()*26,p=c/208,g=t();let x;p<.45&&g<.6?x="#112516":g<.45?x="#1d3c21":g<.8?x="#2d572a":g<.94?x="#447032":x="#6b853a",n.save(),n.translate(l,a),n.rotate(h),n.fillStyle=x,n.beginPath(),n.moveTo(0,-f*.5),n.quadraticCurveTo(u*.65,0,0,f*.5),n.quadraticCurveTo(-u*.65,0,0,-f*.5),n.closePath(),n.fill(),n.strokeStyle="rgba(255, 255, 220, 0.12)",n.lineWidth=1,n.beginPath(),n.moveTo(0,-f*.4),n.lineTo(0,f*.4),n.stroke(),n.restore()}const i=new Zt(e);return i.colorSpace=Ot,i}function _h(){const t=we(4141),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#142d18",n.fillRect(0,0,256,256);for(let o=0;o<3200;o++){const r=t()*256,c=t()*256,l=38+Math.floor(t()*54);n.fillStyle=`rgb(${Math.floor(l*.45)}, ${l}, ${Math.floor(l*.38)})`,n.beginPath(),n.ellipse(r,c,4+t()*3,2.5+t()*2,t()*Math.PI,0,Math.PI*2),n.fill()}const i=new Zt(e);return i.wrapS=se,i.wrapT=se,i.repeat.set(6,1),i.colorSpace=Ot,i}function Kg(){const t=we(7878),e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n.clearRect(0,0,128,128);const i=n.createRadialGradient(64,64,4,64,64,58);i.addColorStop(0,"rgba(235, 252, 255, 0.92)"),i.addColorStop(.35,"rgba(170, 238, 255, 0.52)"),i.addColorStop(.7,"rgba(110, 215, 250, 0.16)"),i.addColorStop(1,"rgba(80, 195, 240, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128);for(let r=0;r<24;r++){const c=t()*Math.PI*2,l=t()*44;n.fillStyle=`rgba(255, 255, 255, ${.35+t()*.5})`,n.beginPath(),n.arc(64+Math.cos(c)*l,64+Math.sin(c)*l,1.4+t()*1.8,0,Math.PI*2),n.fill()}const o=new Zt(e);return o.colorSpace=Ot,o}function Jg(){const e=we(5151),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#dde3ec",i.fillRect(0,0,256,256),i.strokeStyle="rgba(120, 132, 148, 0.35)",i.lineWidth=2;for(let r=0;r<256;r+=32)i.beginPath(),i.moveTo(r,0),i.lineTo(r,256),i.stroke();for(let r=0;r<7;r++){const c=18+r*34;i.fillStyle="#1e3044",i.fillRect(10,c,236,17);for(let l=0;l<8;l++){const a=14+l*29,h=e()>.34;i.fillStyle=h?e()>.35?"rgba(230, 246, 255, 0.85)":"rgba(255, 234, 192, 0.78)":"rgba(42, 74, 108, 0.85)",i.fillRect(a,c+2,23,13)}}const o=new Zt(n);return o.colorSpace=Ot,o}function jg(){const e=we(6262),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#d6cfc2",i.fillRect(0,0,256,256),i.strokeStyle="rgba(84, 76, 66, 0.25)",i.lineWidth=1.5;for(let r=0;r<256;r+=20){i.beginPath(),i.moveTo(0,r),i.lineTo(256,r),i.stroke();const c=r/20%2===0?0:20;for(let l=c;l<256;l+=40)i.beginPath(),i.moveTo(l,r),i.lineTo(l,r+20),i.stroke()}for(let r=0;r<3;r++){const c=24+r*78;for(let l=0;l<4;l++){const a=20+l*58;i.fillStyle="#5c554c",i.fillRect(a-3,c+12,34,46),i.beginPath(),i.arc(a+14,c+14,17,Math.PI,0),i.fill();const h=e()>.22;i.fillStyle=h?"#ffd98c":"#2a3648",i.fillRect(a,c+14,28,42),i.beginPath(),i.arc(a+14,c+14,14,Math.PI,0),i.fill(),i.strokeStyle="#3b352e",i.lineWidth=2,i.beginPath(),i.moveTo(a+14,c),i.lineTo(a+14,c+56),i.moveTo(a,c+34),i.lineTo(a+28,c+34),i.stroke()}}const o=new Zt(n);return o.colorSpace=Ot,o}function Qg(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");for(let n=0;n<256;n+=32)t.fillStyle=n/32%2===0?"#a81c2e":"#f2ece1",t.fillRect(n,0,32,128);const e=new Zt(s);return e.colorSpace=Ot,e}function Zi(s="#ffffff",t="rgba(255,255,255,0)"){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d"),o=i.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);o.addColorStop(0,s),o.addColorStop(.32,s),o.addColorStop(1,t),i.fillStyle=o,i.fillRect(0,0,128,128);const r=new Zt(n);return r.colorSpace=Ot,r}function vh(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);return n.addColorStop(0,"rgba(0, 0, 0, 0.82)"),n.addColorStop(.55,"rgba(0, 0, 0, 0.52)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Zt(t)}function tx(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");t.fillStyle="#f5b82e",t.fillRect(0,0,256,128),t.strokeStyle="#111318",t.lineWidth=10,t.strokeRect(8,8,240,112),t.fillStyle="#111318",t.textAlign="center",t.textBaseline="middle",Gn(t,"LOW SIGNAL",128,46,208,"900",30,"Arial, sans-serif"),Gn(t,`5' 2"`,128,92,208,"900",36,"Arial, sans-serif");const e=new Zt(s);return e.colorSpace=Ot,e}function ex(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=we(5051);e.clearRect(0,0,256,256);for(let o=0;o<26;o++){const r=n()*Math.PI*2,c=Math.sqrt(n())*56,l=256*.5+Math.cos(r)*c,a=256*.5+Math.sin(r)*c,h=34+n()*44,u=e.createRadialGradient(l,a,4,l,a,h),f=195+Math.floor(n()*60);u.addColorStop(0,`rgba(${f}, ${f}, ${f}, 0.24)`),u.addColorStop(.55,`rgba(${f-25}, ${f-25}, ${f-20}, 0.12)`),u.addColorStop(1,"rgba(120, 120, 120, 0)"),e.fillStyle=u,e.beginPath(),e.arc(l,a,h,0,Math.PI*2),e.fill()}const i=new Zt(t);return i.colorSpace=Ot,i}function nx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=we(9909);e.clearRect(0,0,256,256);const i=e.createRadialGradient(128,128,6,128,128,118);i.addColorStop(0,"rgba(255, 255, 240, 1)"),i.addColorStop(.22,"rgba(255, 224, 120, 0.96)"),i.addColorStop(.48,"rgba(255, 118, 22, 0.78)"),i.addColorStop(.75,"rgba(198, 32, 8, 0.32)"),i.addColorStop(1,"rgba(80, 10, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,256,256);for(let r=0;r<18;r++){const c=n()*Math.PI*2,l=16+n()*48,a=128+Math.cos(c)*l,h=128+Math.sin(c)*l,u=24+n()*34,f=e.createRadialGradient(a,h,2,a,h,u);f.addColorStop(0,"rgba(255, 240, 175, 0.52)"),f.addColorStop(.5,"rgba(255, 110, 16, 0.30)"),f.addColorStop(1,"rgba(180, 20, 0, 0)"),e.fillStyle=f,e.beginPath(),e.arc(a,h,u,0,Math.PI*2),e.fill()}const o=new Zt(t);return o.colorSpace=Ot,o}function ix(){const e=document.createElement("canvas");e.width=128,e.height=32;const n=e.getContext("2d");n.clearRect(0,0,128,32);const i=n.createLinearGradient(0,16,128,16);i.addColorStop(0,"rgba(255, 70, 0, 0)"),i.addColorStop(.35,"rgba(255, 145, 20, 0.7)"),i.addColorStop(.78,"rgba(255, 238, 170, 1)"),i.addColorStop(.92,"rgba(255, 255, 255, 1)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=i,n.beginPath(),n.ellipse(128*.56,32*.5,128*.44,32*.24,0,0,Math.PI*2),n.fill();const o=n.createRadialGradient(128*.84,32*.5,1,128*.84,32*.5,12);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,210,100,0)"),n.fillStyle=o,n.fillRect(0,0,128,32);const r=new Zt(e);return r.colorSpace=Ot,r}function sx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256);const n=e.createRadialGradient(128,128,72,128,128,124);n.addColorStop(0,"rgba(255, 180, 90, 0)"),n.addColorStop(.45,"rgba(255, 145, 50, 0.15)"),n.addColorStop(.74,"rgba(255, 224, 150, 0.85)"),n.addColorStop(.86,"rgba(255, 120, 30, 0.45)"),n.addColorStop(1,"rgba(255, 60, 0, 0)"),e.fillStyle=n,e.fillRect(0,0,256,256);const i=new Zt(t);return i.colorSpace=Ot,i}function ox(){const s=document.createElement("canvas");s.width=512,s.height=192;const t=s.getContext("2d");t.fillStyle="#090c14",t.fillRect(0,0,512,192);for(const[n,i]of[[130,"RPM x1000"],[382,"MPH"]]){t.strokeStyle="#3c4d6e",t.lineWidth=6,t.beginPath(),t.arc(n,102,70,Math.PI*.78,Math.PI*2.22),t.stroke(),t.strokeStyle="#ff2a4b",t.lineWidth=7,t.beginPath(),t.arc(n,102,70,Math.PI*1.9,Math.PI*2.22),t.stroke();for(let o=0;o<=10;o++){const r=Math.PI*.78+o/10*Math.PI*1.44;t.strokeStyle=o>=8?"#ff4455":"#dce8ff",t.lineWidth=3,t.beginPath(),t.moveTo(n+Math.cos(r)*56,102+Math.sin(r)*56),t.lineTo(n+Math.cos(r)*68,102+Math.sin(r)*68),t.stroke()}t.fillStyle="#8fa6cc",t.font="bold 16px sans-serif",t.textAlign="center",t.fillText(i,n,152)}t.fillStyle="#111b2e",t.fillRect(216,48,80,96),t.strokeStyle="#00d2ff",t.lineWidth=2,t.strokeRect(216,48,80,96),t.fillStyle="#00e5ff",t.font="900 22px monospace",t.textAlign="center",t.fillText("SPORT",256,86),t.fillStyle="#ff3850",t.font="900 18px monospace",t.fillText("CHASE",256,122);const e=new Zt(s);return e.colorSpace=Ot,e}function rx(s,t="",e="#101828",n="#ffcf48",i="#ffffff"){const o=document.createElement("canvas");o.width=512,o.height=160;const r=o.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,160),r.strokeStyle=n,r.lineWidth=8,r.strokeRect(10,10,492,140),r.textAlign="center",r.textBaseline="middle",r.fillStyle=i,t?(Gn(r,s,256,62,444,"900",50),r.fillStyle=n,Gn(r,t,256,118,444,"800",28)):Gn(r,s,256,82,444,"900",58);const c=new Zt(o);return c.colorSpace=Ot,c}function ax(){const s=document.createElement("canvas");s.width=1024,s.height=96;const t=s.getContext("2d");t.fillStyle="#080e1a",t.fillRect(0,0,1024,96),t.fillStyle="#142642",t.fillRect(0,0,1024,6),t.fillRect(0,90,1024,6),t.font="900 36px monospace",t.textBaseline="middle";const e=[["METRO +4.8%","#24ff88"],["GOLD $2,840","#ffd24d"],["APEX +9.2%","#24ff88"],["BANK +3.1%","#44ccff"],["DOW +214","#24ff88"]];let n=22;for(const[o,r]of e)t.fillStyle=r,t.fillText(o,n,48),n+=t.measureText(o).width+36;const i=new Zt(s);return i.wrapS=se,i.colorSpace=Ot,i}function Mh(s="#d8d2c6"){const e=we(6041),n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256);for(let r=0;r<6e3;r++)i.fillStyle=e()>.5?"rgba(255,255,255,0.08)":"rgba(60,55,48,0.08)",i.fillRect(e()*256,e()*256,2,2);i.strokeStyle="rgba(72, 66, 58, 0.24)",i.lineWidth=2;for(let r=0;r<256;r+=64)i.beginPath(),i.moveTo(0,r),i.lineTo(256,r),i.stroke();for(let r=0;r<6;r++){i.strokeStyle="rgba(120, 112, 102, 0.16)",i.lineWidth=1.5,i.beginPath();let c=e()*256,l=0;i.moveTo(c,l);for(let a=0;a<8;a++)c+=(e()-.5)*34,l+=32,i.lineTo(c,l);i.stroke()}const o=new Zt(n);return o.wrapS=se,o.wrapT=se,o.colorSpace=Ot,o}function cx(){const t=we(2277),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#7c7872",n.fillRect(0,0,256,256);const i=32;for(let r=0;r<256;r+=i)for(let c=0;c<256;c+=i){const l=112+Math.floor(t()*26);n.fillStyle=`rgb(${l+6}, ${l+2}, ${l-4})`,n.fillRect(c+2,r+2,i-4,i-4)}const o=new Zt(e);return o.wrapS=se,o.wrapT=se,o.repeat.set(10,10),o.colorSpace=Ot,o}function lx(){const t=we(9182),e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createRadialGradient(128,128,12,128,128,128);i.addColorStop(0,"#3be8ff"),i.addColorStop(.55,"#1396c4"),i.addColorStop(1,"#094f75"),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle="rgba(205, 252, 255, 0.28)",n.lineWidth=2;for(let r=18;r<120;r+=16)n.beginPath(),n.arc(128,128,r,0,Math.PI*2),n.stroke();for(let r=0;r<220;r++)n.fillStyle=`rgba(220, 255, 255, ${.15+t()*.35})`,n.fillRect(t()*256,t()*256,3+t()*5,2);const o=new Zt(e);return o.wrapS=se,o.wrapT=se,o.colorSpace=Ot,o}function hx(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#323842",e.fillRect(0,0,256,256),e.strokeStyle="#ffcb38",e.lineWidth=14,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font="900 132px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("H",128,134);const n=new Zt(t);return n.colorSpace=Ot,n}function yo(s,t="",e="#0c1018",n="#ffd24d",i="#ffd24d"){const c=document.createElement("canvas");c.width=512,c.height=192;const l=c.getContext("2d");l.fillStyle=e,l.fillRect(0,0,512,192),l.fillStyle=i,l.fillRect(0,0,512,10),l.fillRect(0,182,512,10),l.fillStyle=n,l.textAlign="center",l.textBaseline="middle",l.font='900 96px "Arial Black", "Segoe UI", sans-serif',l.fillText(s,512*.5,t?192*.44:192*.52),t&&(l.fillStyle="#dbe7ff",l.font='800 24px "Segoe UI", sans-serif',l.fillText(t,512*.5,192*.8));const a=new Zt(c);return a.colorSpace=Ot,a.anisotropy=4,a}function dx(){const t=we(61209),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d"),i=document.createElement("canvas");i.width=512,i.height=512;const o=i.getContext("2d");n.fillStyle="#47513b",n.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512);for(let a=0;a<45;a++){const h=t()*512,u=t()*512,f=24+t()*80,p=n.createRadialGradient(h,u,4,h,u,f);p.addColorStop(0,t()>.5?"rgba(34, 38, 28, 0.25)":"rgba(98, 96, 72, 0.18)"),p.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=p,n.fillRect(h-f,u-f,f*2,f*2)}for(let a=0;a<9e3;a++){const h=Math.floor(t()*512),u=Math.floor(t()*512),f=Math.floor((t()-.5)*26);n.fillStyle=`rgb(${71+f}, ${81+f}, ${59+f})`,n.fillRect(h,u,2,2);const p=128+f*2;o.fillStyle=`rgb(${p}, ${p}, ${p})`,o.fillRect(h,u,2,2)}const r=128;n.strokeStyle="rgba(20, 24, 16, 0.72)",n.lineWidth=3,o.strokeStyle="#303030",o.lineWidth=4;for(let a=0;a<=512;a+=r)n.beginPath(),n.moveTo(a,0),n.lineTo(a,512),n.moveTo(0,a),n.lineTo(512,a),n.stroke(),o.beginPath(),o.moveTo(a,0),o.lineTo(a,512),o.moveTo(0,a),o.lineTo(512,a),o.stroke();for(let a=0;a<512;a+=r)for(let h=0;h<512;h+=r)for(let u=16;u<r;u+=24)for(const[f,p]of[[h+u,a+10],[h+u,a+r-10],[h+10,a+u],[h+r-10,a+u]])n.fillStyle="#2c3324",n.beginPath(),n.arc(f,p,3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(170, 180, 148, 0.45)",n.beginPath(),n.arc(f-1,p-1,1.5,0,Math.PI*2),n.fill(),o.fillStyle="#e8e8e8",o.beginPath(),o.arc(f,p,3,0,Math.PI*2),o.fill();const c=new Zt(e);c.wrapS=se,c.wrapT=se,c.colorSpace=Ot,c.anisotropy=4;const l=new Zt(i);return l.wrapS=se,l.wrapT=se,l.anisotropy=4,{map:c,bumpMap:l}}function fx(){const e=document.createElement("canvas");e.width=128,e.height=256;const n=e.getContext("2d");n.fillStyle="#181a1e",n.fillRect(0,0,128,256);for(let o=0;o<256;o+=32)n.fillStyle="#2d3138",n.fillRect(6,o+4,48,22),n.fillRect(74,o+4,48,22),n.fillStyle="#474c56",n.fillRect(0,o+26,128,4),n.fillStyle="#5c626e",n.fillRect(58,o+8,12,16);const i=new Zt(e);return i.wrapS=se,i.wrapT=se,i.repeat.set(1,5),i.colorSpace=Ot,i}function ux(){const t=we(83421),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.fillStyle="#141e33",n.fillRect(0,0,512,512);for(let o=0;o<6500;o++){const r=Math.floor((t()-.5)*18);n.fillStyle=`rgb(${20+r}, ${30+r}, ${51+r})`,n.fillRect(Math.floor(t()*512),Math.floor(t()*512),2,2)}n.strokeStyle="rgba(6, 10, 18, 0.8)",n.lineWidth=3;for(let o=0;o<=512;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,512),n.moveTo(0,o),n.lineTo(512,o),n.stroke();for(let o=0;o<512;o+=128)for(let r=0;r<512;r+=128)for(let c=18;c<128;c+=28)n.fillStyle="#2d3b59",n.fillRect(r+c,o+8,4,4),n.fillRect(r+c,o+116,4,4);const i=new Zt(e);return i.wrapS=se,i.wrapT=se,i.colorSpace=Ot,i}function px(){const t=we(55109),e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.fillStyle="#192130",n.fillRect(0,0,512,512);for(let o=0;o<512;o+=2){const r=Math.floor((t()-.5)*14);n.fillStyle=`rgb(${25+r}, ${33+r}, ${48+r})`,n.fillRect(0,o,512,2)}n.strokeStyle="rgba(8, 12, 20, 0.72)",n.lineWidth=2;for(let o=64;o<512;o+=64)n.beginPath(),n.moveTo(o,0),n.lineTo(o,512),n.stroke();for(let o=64;o<512;o+=64)n.beginPath(),n.moveTo(0,o),n.lineTo(512,o),n.stroke();n.fillStyle="#eef3fa",n.fillRect(0,512*.44,512,26),n.fillStyle="#e8b638",n.fillRect(0,512*.44+26,512,9);const i=new Zt(e);return i.wrapS=se,i.wrapT=se,i.colorSpace=Ot,i}const Jt={};function yn(){return Jt.initialized||(Jt.initialized=!0,Jt.hazardTex=Ml("#f5b82e","#14161c"),Jt.orangeHazardTex=Ml("#ff5e00","#f0f3f9"),Jt.policeLiveryTex=Gg(),Jt.plateTex=Io("OUTLAW"),Jt.copPlateTex=Io("911-PD"),Jt.fbiPlateTex=Io("US-GOV"),Jt.fbiDecalTex=yo("FBI","FEDERAL PURSUIT UNIT","#0c0f16","#ffd24d","#d9a520"),Jt.swatDecalTex=yo("SWAT","SPECIAL WEAPONS & TACTICS","#10182b","#ffffff","#2288ff"),Jt.armyDecalTex=yo("★ U.S. ARMY","ARMORED DIVISION 07","#3a4530","#e8e4c8","#b8b088"),Jt.airDecalTex=yo("AIR-1","METRO POLICE AVIATION","#141c2b","#ffffff","#e8b638"),Jt.tankArmorMaps=dx(),Jt.tankTrackTex=fx(),Jt.swatArmorTex=ux(),Jt.heliSkinTex=px(),Jt.lowSignTex=tx(),Jt.clusterTex=ox(),Jt.shadowTex=vh(),Jt.palmBarkTex=Bo(!0),Jt.oakBarkTex=Bo(!1),Jt.foliageTex=Yg(),Jt.billboardTexs=[Lo(0),Lo(1),Lo(2)],Jt.crossStreetTex=Wg(),Jt.chevronRightTex=wl(1),Jt.chevronLeftTex=wl(-1),Jt.redGlowTex=Zi("rgba(255,34,62,1)","rgba(255,34,62,0)"),Jt.blueGlowTex=Zi("rgba(32,144,255,1)","rgba(32,144,255,0)"),Jt.whiteGlowTex=Zi("rgba(255,248,232,1)","rgba(255,248,232,0)"),Jt.amberGlowTex=Zi("rgba(255,186,62,1)","rgba(255,186,62,0)"),Jt.tireMat=new gt({color:1382172,roughness:.86,metalness:.08}),Jt.rimMat=new gt({color:14476528,roughness:.14,metalness:.95}),Jt.rotorMat=new gt({color:9147298,roughness:.34,metalness:.86}),Jt.caliperMat=new gt({color:14228523,roughness:.28,metalness:.42}),Jt.carbonMat=new gt({color:1580069,roughness:.32,metalness:.45}),Jt.chromeMat=new gt({color:15660284,roughness:.07,metalness:.98}),Jt.steelMat=new gt({color:6121336,roughness:.4,metalness:.78}),Jt.darkMetalMat=new gt({color:1843500,roughness:.42,metalness:.72}),Jt.glassMat=new Ye({color:660258,roughness:.04,metalness:.12,clearcoat:1,clearcoatRoughness:.03,reflectivity:1,transparent:!0,opacity:.88}),Jt.interiorWindshieldMat=new Ye({color:10405096,roughness:.04,metalness:.05,clearcoat:1,transparent:!0,opacity:.08,depthWrite:!1})),Jt}function En(s,t,e=.84){const n=yn(),i=new y(new Xt(s,t),new le({map:n.shadowTex,transparent:!0,opacity:e,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.y=.025,i}function me(s,t,e){const n=_e.clamp((e-s)/(t-s),0,1);return n*n*(3-2*n)}function vn(s,t,e){const n=(s-t)/e;return Math.exp(-.5*n*n)}function Qo({length:s=4.6,uSegs:t=48,vSegs:e=36,profileFn:n}){const i=[],o=[],r=[];for(let a=0;a<=t;a++){const h=a/t,u=-s*.5+h*s,f=n(h);let p=1,g=1;if(a===0||a===t)p=.01,g=.01;else if(h<.032){const _=h/.032;p=.78+.22*Math.sin(_*Math.PI*.5),g=.76+.24*Math.sin(_*Math.PI*.5)}else if(h>.968){const _=(1-h)/.032;p=.8+.2*Math.sin(_*Math.PI*.5),g=.78+.22*Math.sin(_*Math.PI*.5)}const x=(f.bottomY+f.topY)*.5,m=(f.topY-f.bottomY)*.5*g,d=f.halfW*p,v=(f.crown||.04)*g,M=f.tumble||.11;for(let _=0;_<=e;_++){const b=_/e,E=b*Math.PI*2,C=Math.sin(E),L=-Math.cos(E);let S=Math.sign(C)*Math.pow(Math.abs(C),.36),w=Math.sign(L)*Math.pow(Math.abs(L),.42);L>0?S*=1-M*Math.pow(L,2.2):S*=1-.08*Math.pow(-L,2.5);const R=L>0?v*Math.pow(L,2)*(1-S*S*.8):0,N=(f.doorSculpt||0)*Math.exp(-Math.pow(L+.05,2)*12)*Math.abs(C),F=S*(d-N),H=x+w*m+R;i.push(F,H,u),o.push(h,b)}}const c=e+1;for(let a=0;a<t;a++)for(let h=0;h<e;h++){const u=a*c+h,f=(a+1)*c+h,p=(a+1)*c+(h+1),g=a*c+(h+1);r.push(u,g,f),r.push(f,g,p)}const l=new Le;return l.setAttribute("position",new ie(i,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(r),l.computeVertexNormals(),l}function dn(s,t,e,n,i=0){const o=-s*.5+e*s,r=t(e);let c=1,l=1;if(e<=0||e>=1)c=.01,l=.01;else if(e<.032){const E=e/.032;c=.78+.22*Math.sin(E*Math.PI*.5),l=.76+.24*Math.sin(E*Math.PI*.5)}else if(e>.968){const E=(1-e)/.032;c=.8+.2*Math.sin(E*Math.PI*.5),l=.78+.22*Math.sin(E*Math.PI*.5)}const a=(r.bottomY+r.topY)*.5,h=(r.topY-r.bottomY)*.5*l,u=r.halfW*c,f=(r.crown||.04)*l,p=r.tumble||.11,g=Math.sin(n),x=-Math.cos(n);let m=Math.sign(g)*Math.pow(Math.abs(g),.36),d=Math.sign(x)*Math.pow(Math.abs(x),.42);x>0?m*=1-p*Math.pow(x,2.2):m*=1-.08*Math.pow(-x,2.5);const v=x>0?f*Math.pow(x,2)*(1-m*m*.8):0,M=(r.doorSculpt||0)*Math.exp(-Math.pow(x+.05,2)*12)*Math.abs(g),_=m*(u-M-i),b=a+d*Math.max(.02,h-i*.5)+v;return new U(_,b,o)}function tr({zStart:s=-1.02,zEnd:t=1.62,uSegs:e=28,vSegs:n=24,baseYFn:i,peakYFn:o,halfWFn:r,roofUStart:c=.28,roofUEnd:l=.72}){const a=(f,p,g,x,m=0,d=1,v=e,M=n)=>{const _=[],b=[],E=[];for(let S=0;S<=v;S++){const w=S/v,R=_e.lerp(f,p,w),N=_e.lerp(s,t,R),F=Math.sin(R*Math.PI),H=i(R),Z=o(R),k=r(R)*d;for(let K=0;K<=M;K++){const J=K/M,dt=_e.lerp(g,x,J)*Math.PI,yt=Math.cos(dt),it=Math.sin(dt),tt=Math.sign(yt)*Math.pow(Math.abs(yt),.44),D=Math.pow(it,.36),W=tt*k*(1-.14*D),O=H+D*(Z-H)+m*(.4+.6*it)*Math.max(.25,F);_.push(W,O,N),b.push(w,J)}}const C=M+1;for(let S=0;S<v;S++)for(let w=0;w<M;w++){const R=S*C+w,N=(S+1)*C+w,F=(S+1)*C+(w+1),H=S*C+(w+1);E.push(R,H,N),E.push(N,H,F)}const L=new Le;return L.setAttribute("position",new ie(_,3)),L.setAttribute("uv",new ie(b,2)),L.setIndex(E),L.computeVertexNormals(),L},h=a(0,1,0,1,0,1,e,n),u=a(c,l,.22,.78,.018,.99,16,16);return{glassGeo:h,roofGeo:u}}function er(s=.36,t=.29,e=!0,n=null,i=null){const o=yn(),r=n||o.rimMat,c=i||o.caliperMat,l=new Wt,a=t*.5,h=s*.66,u=[new vt(h,-a*.84),new vt(s*.84,-a*1.02),new vt(s*.96,-a*.96),new vt(s,-a*.74),new vt(s*1.01,0),new vt(s,a*.74),new vt(s*.96,a*.96),new vt(s*.84,a*1.02),new vt(h,a*.84)],f=new ls(u,28);f.rotateZ(Math.PI/2);const p=new y(f,o.tireMat);p.castShadow=!0,l.add(p);const g=new y(new Ae(h,.022,10,24),r);g.rotation.y=Math.PI/2,g.position.x=e?-a*.78:a*.78,l.add(g);const x=new y(new Mt(h*.96,h*.96,t*.86,20),o.darkMetalMat);x.rotation.z=Math.PI/2,l.add(x);const m=new y(new Mt(s*.48,s*.48,.04,18),o.rotorMat);m.rotation.z=Math.PI/2,m.position.x=e?-.02:.02,l.add(m);const d=new y(new Ae(s*.42,.045,8,12,Math.PI*.42),c);d.rotation.y=Math.PI/2,d.rotation.x=.5,d.position.x=e?-.04:.04,l.add(d);const v=e?-a*.72:a*.72;for(let _=0;_<5;_++){const b=_/5*Math.PI*2,E=new y(new Mt(.018,.024,h*1.88,8),r);E.position.x=v,E.rotation.x=b,l.add(E)}const M=new y(new Ge(.075,12,10),o.chromeMat);return M.scale.set(.45,1,1),M.position.x=v,l.add(M),l}function nr(s,t){const e=yn(),n=new Wt,i=new y(new et(.14,.06,.16),e.carbonMat);i.position.set(-s*.03,-.02,0),n.add(i);const o=new Se([new U(-s*.08,-.03,0),new U(s*.03,.01,.01),new U(s*.13,.055,.02)]),r=new y(new Me(o,8,.024,8,!1),e.carbonMat);n.add(r);const c=new y(new Ge(.105,16,12),t);c.scale.set(1.25,.65,.92),c.position.set(s*.15,.06,.02),n.add(c);const l=new y(new yi(.066,14),new gt({color:13689591,metalness:1,roughness:.05}));return l.scale.set(1.32,.7,1),l.position.set(s*.15,.06,.112),n.add(l),n}function Qa(s,t,e){const n=new y(new Ae(s,t,10,22,Math.PI),e);return n.rotation.y=Math.PI/2,n}function Pa(s=null,t=null){const e=yn(),n=new Wt,i=s?s.paintHex:12717864,o=s?s.rimHex:14476528,r=s?s.caliperHex:14228523,c=s?s.flameHex:55807,l=s?s.spoilerStyle:"gt",a=s?s.bodyStyle:"coupe",h=s&&s.finish||"metallic",u=s&&s.stripeHex||null,f=s?!!s.carbonRoof:!1,p=s&&s.underglowHex||null;let g=.14,x=.82,m=1,d=.04;h==="matte"?(g=.62,x=.25,m=.08,d=.55):h==="chrome"?(g=.06,x=.98,m=1,d=.02):h==="pearl"&&(g=.16,x=.38,m=1,d=.03);const v=new Ye({color:i,roughness:g,metalness:x,clearcoat:m,clearcoatRoughness:d,reflectivity:1}),M=new gt({color:o,roughness:.16,metalness:.92}),_=new gt({color:r,roughness:.28,metalness:.42});if(n.add(En(2.85,5.25,.88)),p!==null){const $=new y(new Xt(3.2,5.4),new le({map:e.whiteGlowTex,color:p,transparent:!0,opacity:.34,blending:fe,depthWrite:!1}));$.rotation.x=-Math.PI/2,$.position.y=.032,n.add($)}const b=a==="muscle"?.06:a==="prototype"?.07:a==="hyper"?.04:0,E=a==="prototype"?-.1:a==="hyper"||a==="roadster"?-.06:a==="muscle"?.04:0,C=a==="prototype"?4.76:a==="hyper"||a==="gt"?4.64:4.56,L=C*.5,S=L-2.28,w=C*.29,R=1.01+b,N=1.04+b*1.55,F=$=>{const pt=me(0,a==="prototype"?.14:.11,$),rt=1-.08*me(.88,1,$),P=(.055+b*.55)*vn($,.21,.08),T=(.085+b*1.1)*vn($,.79,.1),Y=(a==="prototype"?-.065:-.035)*vn($,.5,.12),st=(.85+b*.45+.14*pt+P+T+Y)*rt,mt=.22+.05*me(.84,1,$),ft=(a==="prototype"?.28:a==="hyper"?.32:.38)*me(0,.24,$),At=(a==="prototype"?.06:.035)*vn($,.21,.08),Tt=.075*me(.56,.86,$)-.04*me(.92,1,$),St=(a==="prototype"?.4:a==="hyper"?.44:.48)+ft+At+Tt;return{bottomY:mt,topY:St,halfW:st,crown:.035,tumble:.12,doorSculpt:(a==="prototype"?.055:.035)*vn($,.5,.14)}},H=Qo({length:C,uSegs:44,vSegs:32,profileFn:F}),Z=new y(H,v);Z.castShadow=!0,Z.receiveShadow=!0,n.add(Z);for(const[$,pt]of[[-(R+.02),-w],[R+.02,-w],[-(N+.02),w],[N+.02,w]]){const rt=Qa(.41,.045,v);rt.position.set($,.38,pt),n.add(rt)}const k=new Se([new U(-(.92+b),.02,.35),new U(-(.66+b*.5),.01,.04),new U(0,0,-.07),new U(.66+b*.5,.01,.04),new U(.92+b,.02,.35)]),K=new y(new Me(k,24,.055,10,!1),e.carbonMat);K.scale.set(1,.52,1),K.position.set(0,.22,-(L-.04)),n.add(K);const J=new Se([new U(-.62,.36,-(L-.1)),new U(0,.36,-L),new U(.62,.36,-(L-.1))]),ht=new y(new Me(J,18,.085,8,!1),e.darkMetalMat);n.add(ht);const dt=new Se([new U(-(.84+b),.3,L-.13),new U(0,.3,L-.01),new U(.84+b,.3,L-.13)]),yt=new y(new Me(dt,18,.09,8,!1),e.carbonMat);n.add(yt);const it=new y(new et(.49,.25,.04),e.darkMetalMat);it.position.set(0,.53,L+.015),n.add(it);const tt=t?Io(t):e.plateTex,D=new y(new Xt(.45,.21),new gt({map:tt,roughness:.35,emissive:2501688}));if(D.position.set(0,.53,L+.038),n.add(D),l==="lip"){const $=new Se([new U(-.84,0,.06),new U(0,.04,-.02),new U(.84,0,.06)]),pt=new y(new Me($,18,.055,8,!1),e.carbonMat);pt.position.set(0,.9,2.04+S),n.add(pt)}else if(l!=="none"){const $=l==="tall"||l==="twin"?1.24:1.11,pt=(l==="tall"||l==="twin"?1.08:.96)+b,rt=new Se([new U(-pt,-.05,.04),new U(-pt*.54,0,.01),new U(0,.02,-.02),new U(pt*.54,0,.01),new U(pt,-.05,.04)]),P=new Me(rt,22,.075,8,!1);P.scale(1,.3,1.95);const T=new y(P,e.carbonMat);if(T.position.set(0,$,2+S),T.castShadow=!0,n.add(T),l==="twin"){const Y=T.clone();Y.scale.set(.92,.85,.72),Y.position.set(0,$+.14,2.06+S),n.add(Y)}for(const Y of[-.52,.52]){const st=new Se([new U(Y,.85,1.88+S),new U(Y,(.85+$)*.5,1.94+S),new U(Y,$-.01,2+S)]),mt=new y(new Me(st,10,.028,8,!1),e.darkMetalMat);n.add(mt)}}if(u!==null){const $=new gt({color:u,roughness:.25,metalness:.35});for(const pt of[-.19,.19]){const rt=new y(new et(.11,.018,1.45),$);rt.position.set(pt,a==="prototype"?.78:.85,-1.35),rt.rotation.x=.14,n.add(rt)}}if(a==="prototype"){const $=new y(new et(.05,.3,1.25),e.carbonMat);$.position.set(0,1.06,1.22),$.rotation.x=-.16,n.add($)}for(const $ of[-1,1]){const pt=nr($,v),rt=$>0?Math.PI*.68:Math.PI*1.32,P=dn(C,F,.39,rt,.03);pt.position.copy(P),n.add(pt)}const W=new Wt,{glassGeo:O,roofGeo:z}=tr({zStart:-1.04,zEnd:1.66,baseYFn:$=>.84+.05*me(.5,1,$),peakYFn:$=>{const pt=me(0,.34,$),rt=1-me(.58,1,$);return .84+(.53+E)*pt*rt+.05*Math.sin($*Math.PI)},halfWFn:$=>.78*Math.pow(Math.sin($*Math.PI),.35)+.06,roofUStart:.27,roofUEnd:.68}),X=new y(O,e.glassMat);X.castShadow=!0,W.add(X);const nt=new y(z,f?e.carbonMat:v);nt.castShadow=!0,W.add(nt),n.add(W);const V=new gt({color:16777215,emissive:16774364,emissiveIntensity:5.5});for(const $ of[-1,1]){const pt=dn(C,F,.032,$>0?Math.PI*.84:Math.PI*1.16,.015),rt=dn(C,F,.055,$>0?Math.PI*.72:Math.PI*1.28,.012),P=dn(C,F,.105,$>0?Math.PI*.64:Math.PI*1.36,.012),T=new Se([pt,rt,P]),Y=new y(new Me(T,14,.058,8,!1),e.darkMetalMat);Y.position.y-=.012,Y.position.z+=.018,n.add(Y);const st=new y(new Me(T,14,.038,8,!1),V);n.add(st)}const ot=new gt({color:16718130,emissive:16717358,emissiveIntensity:4}),B=new Se([new U(-(.86+b),.72,L-.22),new U(-(.56+b*.6),.75,L-.04),new U(0,.76,L+.01),new U(.56+b*.6,.75,L-.04),new U(.86+b,.72,L-.22)]),G=new y(new Me(B,24,.036,8,!1),ot);n.add(G);const A=[],xt=new le({color:c,transparent:!0,opacity:.86,blending:fe,depthWrite:!1}),ct=new le({color:16777215,transparent:!0,opacity:.95,blending:fe,depthWrite:!1});for(const $ of[-.58,-.42,.42,.58]){const pt=new y(new Mt(.052,.052,.22,14),e.chromeMat);pt.rotation.x=Math.PI/2,pt.position.set($,.3,L),n.add(pt)}for(const $ of[-.5,.5]){const pt=new Wt;pt.position.set($,.3,L+.1);const rt=new y(new Si(.15,1.55,12),xt);rt.rotation.x=Math.PI/2,rt.position.z=.75,pt.add(rt);const P=new y(new Si(.075,.95,10),ct);P.rotation.x=Math.PI/2,P.position.z=.45,pt.add(P),pt.visible=!1,n.add(pt),A.push(pt)}const _t=[];for(const[$,pt,rt,P]of[[-R,.36,-w,!0],[R,.36,-w,!1],[-N,.36,w,!0],[N,.36,w,!1]]){const T=er(.36,.29,P,M,_);T.position.set($,pt,rt),n.add(T),_t.push(T)}return n.userData={wheels:_t,nitroFlames:A,tailMat:ot},n}function yl(s=!0){const t=yn(),e=new Wt,n=new Ye({map:t.policeLiveryTex,roughness:.15,metalness:.55,clearcoat:1,clearcoatRoughness:.04,reflectivity:1}),i=new Ye({color:15725562,roughness:.16,metalness:.28,clearcoat:1,clearcoatRoughness:.05}),o=new Ye({color:790552,roughness:.14,metalness:.72,clearcoat:1,clearcoatRoughness:.04});e.add(En(2.95,5.45,.88));const r=4.72,c=k=>{const K=me(0,.1,k),J=1-.06*me(.89,1,k),ht=.04*vn(k,.21,.08),dt=.055*vn(k,.79,.09),yt=(.87+.13*K+ht+dt)*J,it=.25+.04*me(.86,1,k),tt=.34*me(0,.2,k),D=.05*me(.4,.86,k)-.035*me(.93,1,k),W=.56+tt+D;return{bottomY:it,topY:W,halfW:yt,crown:.032,tumble:.09,doorSculpt:.02*vn(k,.5,.16)}},l=Qo({length:r,uSegs:52,vSegs:40,profileFn:c}),a=new y(l,n);a.castShadow=!0,a.receiveShadow=!0,e.add(a);for(const[k,K]of[[-1.01,-1.4],[1.01,-1.4],[-1.02,1.4],[1.02,1.4]]){const J=Qa(.41,.042,o);J.position.set(k,.38,K),e.add(J)}const{glassGeo:h,roofGeo:u}=tr({zStart:-1.12,zEnd:1.54,baseYFn:()=>.9,peakYFn:k=>{const K=me(0,.28,k),J=1-me(.68,1,k);return .9+.54*K*J+.04*Math.sin(k*Math.PI)},halfWFn:k=>.82*Math.pow(Math.sin(k*Math.PI),.3)+.06,roofUStart:.24,roofUEnd:.74}),f=new y(h,t.glassMat);f.castShadow=!0,e.add(f);const p=new y(u,i);p.castShadow=!0,e.add(p);for(const k of[-1,1]){const K=nr(k,o),J=k>0?Math.PI*.68:Math.PI*1.32,ht=dn(r,c,.39,J,.03);K.position.copy(ht),e.add(K)}const g=new Se([new U(-.74,.68,-2.38),new U(0,.7,-2.48),new U(.74,.68,-2.38)]);e.add(new y(new Me(g,16,.042,10,!1),t.darkMetalMat));const x=new Se([new U(-.74,.44,-2.38),new U(0,.44,-2.48),new U(.74,.44,-2.38)]);e.add(new y(new Me(x,16,.042,10,!1),t.darkMetalMat));for(const k of[-.5,.5]){const K=new Se([new U(k,.32,-2.38),new U(k,.56,-2.46),new U(k,.8,-2.36)]);e.add(new y(new Me(K,10,.046,10,!1),t.darkMetalMat))}const m=new Se([new U(-.62,.56,-2.3),new U(0,.56,-2.38),new U(.62,.56,-2.3)]);e.add(new y(new Me(m,16,.095,8,!1),t.darkMetalMat));const d=new gt({color:16777215,emissive:15135743,emissiveIntensity:4.8});for(const k of[-1,1]){const K=dn(r,c,.028,k>0?Math.PI*.8:Math.PI*1.2,.014),J=dn(r,c,.05,k>0?Math.PI*.68:Math.PI*1.32,.012),ht=dn(r,c,.092,k>0?Math.PI*.6:Math.PI*1.4,.012),dt=new Se([K,J,ht]),yt=new y(new Me(dt,12,.062,8,!1),t.darkMetalMat);yt.position.y-=.01,yt.position.z+=.016,e.add(yt),e.add(new y(new Me(dt,12,.042,8,!1),d))}const v=new y(new Xt(.45,.21),new gt({map:t.copPlateTex,roughness:.4}));v.position.set(0,.55,2.38),e.add(v);const M=new Se([new U(-.82,.74,2.18),new U(0,.76,2.35),new U(.82,.74,2.18)]);e.add(new y(new Me(M,20,.042,8,!1),new gt({color:16718384,emissive:13373472,emissiveIntensity:2.5})));const _=new gt({color:16719420,emissive:16716083,emissiveIntensity:6}),b=new gt({color:2001151,emissive:1144831,emissiveIntensity:6}),E=new y(new Tn(.06,1.06,6,12),t.darkMetalMat);E.rotation.z=Math.PI/2,E.scale.set(.65,1,1.5),E.position.set(0,1.48,-.02),e.add(E);const C=new y(new Tn(.065,.42,8,12),_);C.rotation.z=Math.PI/2,C.scale.set(.85,1,1.35),C.position.set(-.32,1.53,-.02),e.add(C);const L=new y(new Tn(.065,.42,8,12),b);L.rotation.z=Math.PI/2,L.scale.set(.85,1,1.35),L.position.set(.32,1.53,-.02),e.add(L);const S=new y(new Tn(.03,.14,4,8),_);S.rotation.z=Math.PI/2,S.position.set(-.24,.69,-2.5),e.add(S);const w=new y(new Tn(.03,.14,4,8),b);w.rotation.z=Math.PI/2,w.position.set(.24,.69,-2.5),e.add(w);const R=new De(new Ie({map:t.redGlowTex,transparent:!0,blending:fe,depthWrite:!1}));R.scale.set(3.8,3.8,1),R.position.set(-.34,1.62,-.02),e.add(R);const N=new De(new Ie({map:t.blueGlowTex,transparent:!0,blending:fe,depthWrite:!1}));N.scale.set(3.8,3.8,1),N.position.set(.34,1.62,-.02),e.add(N);let F=null,H=null;s&&(F=new Fs(16718650,24,30,1.35),F.position.set(-.6,2.05,-.2),e.add(F),H=new Fs(1804031,24,30,1.35),H.position.set(.6,2.05,-.2),e.add(H));const Z=[];for(const[k,K,J,ht]of[[-.98,.36,-1.4,!0],[.98,.36,-1.4,!1],[-.99,.36,1.4,!0],[.99,.36,1.4,!1]]){const dt=er(.36,.29,ht);dt.position.set(k,K,J),e.add(dt),Z.push(dt)}return e.userData={wheels:Z,redBeaconMat:_,blueBeaconMat:b,redGlow:R,blueGlow:N,redLight:F,blueLight:H},e}function mx(s){const t=yn(),e=new Wt;let n=1.05,i=.82,o="an Obstacle";const r=[];if(s==="cone"){o="Traffic Cones",n=1.05,i=.72;const c=new Ye({color:16731648,roughness:.38,clearcoat:.4,emissive:2492672}),l=new gt({color:16251647,emissive:7042440,roughness:.2,metalness:.3}),a=new gt({color:1513501,roughness:.92}),h=[[-.68,.14],[.02,-.18],[.68,.12]];for(const[u,f]of h){const p=new Wt;p.add(En(.9,.9,.65));const g=new y(new Mt(.32,.36,.08,8),a);g.position.y=.04,p.add(g);const x=new y(new Mt(.048,.23,.92,16),c);x.position.y=.54,x.castShadow=!0,p.add(x);const m=new y(new Mt(.105,.145,.17,16),l);m.position.y=.68,p.add(m);const d=new y(new Mt(.165,.195,.12,16),l);d.position.y=.38,p.add(d),p.position.set(u,0,f),p.rotation.y=Math.random()*Math.PI,e.add(p)}}else if(s==="trash"){o="Roadside Trash",n=1.15,i=.86,e.add(En(2.7,2.2,.72));const c=new Ye({color:1185053,roughness:.34,metalness:.12,clearcoat:.65,clearcoatRoughness:.35}),l=new gt({color:8095124,roughness:.36,metalness:.85}),a=new gt({color:10910024,roughness:.92}),h=new gt({color:13940354,roughness:.55}),u=new gt({color:8018232,roughness:.92}),f=new Wt,p=new y(new Mt(.37,.31,.98,18),l);p.castShadow=!0,f.add(p);for(const M of[-.26,0,.26]){const _=new y(new Ae(.35,.02,8,18),l);_.rotation.x=Math.PI/2,_.position.y=M,f.add(_)}f.rotation.z=Math.PI/2-.1,f.rotation.y=.42,f.position.set(-.56,.36,.04),e.add(f);const g=new y(new Mt(.38,.38,.06,18),l);g.position.set(-.98,.04,.46),g.rotation.x=.14,e.add(g);for(const[M,_,b,E]of[[.12,.38,-.08,.44],[.64,.33,.2,.38],[.24,.72,.14,.3]]){const C=new y(new Ko(E,1),c);C.scale.set(1.18,.85,1.05),C.position.set(M,_,b),C.rotation.set(Math.random(),Math.random(),Math.random()),C.castShadow=!0,e.add(C);const L=new y(new Si(.11,.18,7),c);L.position.set(M,_+E*.78,b),L.rotation.x=Math.PI,e.add(L)}const x=new y(new et(.68,.46,.56),a);x.position.set(.76,.23,-.34),x.rotation.y=-.38,x.castShadow=!0,e.add(x);const m=new y(new et(.7,.02,.12),h);m.position.set(.76,.465,-.34),m.rotation.y=-.38,e.add(m);const d=new y(new et(1.1,.06,.16),u);d.position.set(-.08,.04,.54),d.rotation.y=.25,e.add(d);const v=new gt({color:14475496,roughness:.9});for(let M=0;M<3;M++){const _=new y(new Xt(.28,.22),v);_.rotation.x=-Math.PI/2,_.rotation.z=Math.random()*Math.PI,_.position.set((Math.random()-.5)*1.6,.03,.35+Math.random()*.45),e.add(_)}}else if(s==="low_stoplight"){o="a Low Stoplight",n=1.28,i=.76,e.add(En(3,1.5,.65));const c=new gt({map:t.hazardTex,roughness:.48}),l=new gt({color:1382430,roughness:.45,metalness:.45}),a=new gt({color:14657052,roughness:.4,metalness:.25});for(const C of[-1.24,1.24]){const L=new y(new et(.46,.38,.46),c);L.position.set(C,.19,0),e.add(L);const S=new y(new Mt(.095,.115,2.38,12),t.steelMat);S.position.set(C,1.2,0),S.castShadow=!0,e.add(S)}const h=new y(new et(2.74,.22,.22),c);h.position.set(0,1.84,0),h.rotation.z=-.045,h.castShadow=!0,e.add(h);const u=new y(new et(.76,.38,.05),new gt({map:t.lowSignTex,roughness:.35}));u.position.set(.76,1.62,.15),u.rotation.z=-.05,e.add(u);const f=new Wt;f.position.set(-.14,1.26,.08),f.rotation.z=.04;const p=new y(new et(.64,1.28,.06),l);p.position.z=-.14,f.add(p);const g=new y(new et(.5,1.14,.34),a);f.add(g);const x=new y(new et(.44,1.08,.38),l);f.add(x);const m=new gt({color:16720435,emissive:16715810,emissiveIntensity:6}),d=new gt({color:4862730,emissive:16752640,emissiveIntensity:.35}),v=new gt({color:667162,emissive:65382,emissiveIntensity:.12}),M=new yi(.135,16),_=new Mt(.15,.15,.24,12,1,!0,-Math.PI*.5,Math.PI);for(const[C,L]of[[.32,m],[0,d],[-.32,v]]){const S=new y(M,L);S.position.set(0,C,.2),f.add(S);const w=new y(_,l);w.rotation.x=Math.PI/2,w.position.set(0,C+.01,.28),f.add(w)}const b=new De(new Ie({map:t.redGlowTex,transparent:!0,blending:fe,depthWrite:!1}));b.scale.set(2.4,2.4,1),b.position.set(0,.32,.35),f.add(b),e.add(f);const E=new y(new Xt(3.2,3.2),new le({map:t.redGlowTex,transparent:!0,opacity:.28,blending:fe,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.set(-.14,.03,.6),e.add(E),r.push({mat:m,sprite:b,kind:"red"})}else if(s==="barricade"){o="a Roadwork Barricade",n=1.24,i=.68,e.add(En(2.8,1.4,.68));const c=new gt({map:t.orangeHazardTex,roughness:.42}),l=new gt({color:10193515,roughness:.95}),a=new y(new et(2.42,.34,.1),c);a.position.set(0,.9,0),a.castShadow=!0,e.add(a);const h=new y(new et(2.42,.24,.1),c);h.position.set(0,.46,0),e.add(h);for(const u of[-.96,.96]){const f=new y(new et(.09,1.12,.09),t.steelMat);f.position.set(u,.54,-.22),f.rotation.x=.22,e.add(f);const p=new y(new et(.09,1.12,.09),t.steelMat);p.position.set(u,.54,.22),p.rotation.x=-.22,e.add(p);const g=new y(new Zo(.24,1),l);g.scale.set(1.3,.52,.9),g.position.set(u,.11,0),e.add(g);const x=new gt({color:16758784,emissive:16754176,emissiveIntensity:5}),m=new y(new Mt(.11,.11,.18,12),x);m.position.set(u,1.16,0),e.add(m);const d=new De(new Ie({map:t.amberGlowTex,transparent:!0,blending:fe,depthWrite:!1}));d.scale.set(1.75,1.75,1),d.position.set(u,1.18,.1),e.add(d),r.push({mat:x,sprite:d,kind:"amber"})}}else{o="Construction Barrels",n=1.08,i=.74;const c=new Ye({color:16733440,roughness:.36,clearcoat:.45}),l=new gt({color:16054271,emissive:5594218,roughness:.22}),a=new gt({color:1382172,roughness:.92});for(const[h,u]of[[-.56,.1],[.56,-.1]]){const f=new Wt;f.add(En(1.15,1.15,.68));const p=new y(new Ae(.38,.09,10,18),a);p.rotation.x=Math.PI/2,p.position.y=.08,f.add(p);const g=new y(new Mt(.31,.35,1.04,16),c);g.position.y=.56,g.castShadow=!0,f.add(g);const x=new y(new Mt(.328,.335,.16,16),l);x.position.y=.78,f.add(x);const m=new y(new Mt(.34,.348,.16,16),l);m.position.y=.44,f.add(m),f.position.set(h,0,u),e.add(f)}}return e.userData={type:s,label:o,halfWidth:n,halfDepth:i,flashParts:r,nearMissed:!1,hit:!1,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0},e}function gx(){const s=yn();s.coinBodyGeo||(s.coinBodyGeo=new Mt(.46,.46,.11,18),s.coinBodyGeo.rotateX(Math.PI/2),s.coinRimGeo=new Ae(.44,.055,8,18),s.coinEmblemGeo=new Ka(.16,0),s.coinEmblemGeo.scale(.85,1.15,.45),s.coinGoldMat=new Ye({color:16762916,emissive:7029760,emissiveIntensity:.45,roughness:.14,metalness:.94,clearcoat:1,clearcoatRoughness:.06}),s.coinRimMat=new gt({color:16770168,emissive:5584384,roughness:.18,metalness:.96}));const t=new Wt,e=new y(s.coinBodyGeo,s.coinGoldMat);t.add(e);const n=new y(s.coinRimGeo,s.coinRimMat);t.add(n);const i=new y(s.coinEmblemGeo,s.coinRimMat);return t.add(i),t}function xx(){const s=yn(),t=new Wt,e=new gt({map:s.tankArmorMaps.map,bumpMap:s.tankArmorMaps.bumpMap,bumpScale:.06,roughness:.72,metalness:.34}),n=new gt({color:2896934,bumpMap:s.tankArmorMaps.bumpMap,bumpScale:.04,roughness:.76,metalness:.42}),i=s.tankTrackTex.clone();i.needsUpdate=!0;const o=new gt({map:i,roughness:.9,metalness:.28}),r=new gt({map:s.armyDecalTex,roughness:.55}),c=new gt({color:16773320,emissive:16767112,emissiveIntensity:5}),l=new gt({color:2293674,emissive:1106056,emissiveIntensity:3.5}),a=new gt({color:16719405,emissive:16715810,emissiveIntensity:3.2});t.add(En(4.2,6.9,.92));const h=new je;h.moveTo(-2.85,.72),h.lineTo(-3.12,.98),h.lineTo(-1.85,1.38),h.lineTo(2.45,1.4),h.lineTo(2.92,1.16),h.lineTo(2.75,.54),h.lineTo(-2.42,.5),h.closePath();const u=new Xe(h,{depth:2.32,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2});u.translate(0,0,-1.16),u.rotateY(-Math.PI/2);const f=new y(u,e);f.castShadow=!0,f.receiveShadow=!0,t.add(f);const p=new y(new et(1.96,.42,.16),s.darkMetalMat);p.position.set(0,.94,2.84),t.add(p);for(const H of[-1.05,1.05]){const Z=new y(new et(.22,.12,.08),a);Z.position.set(H,1.18,2.86),t.add(Z);const k=new y(new Ae(.11,.032,6,12),s.steelMat);k.position.set(H*.85,.86,-3.12),t.add(k)}const g=[];for(const H of[-1,1]){const Z=H*1.44,k=new je;k.moveTo(-2.72,.68),k.lineTo(-2.22,.06),k.lineTo(2.26,.06),k.lineTo(2.74,.66),k.lineTo(2.42,1.02),k.lineTo(-2.42,1.02),k.closePath();const K=new Xe(k,{depth:.66,bevelEnabled:!1});K.translate(0,0,-.33),K.rotateY(-Math.PI/2);const J=new y(K,o);J.position.x=Z,J.castShadow=!0,t.add(J);for(const D of[-2.48,2.48]){const W=new y(new Mt(.36,.36,.7,14),n);W.rotation.z=Math.PI/2,W.position.set(Z,.64,D),t.add(W),g.push(W)}for(let D=0;D<7;D++){const W=-2.02+D*.67,O=new y(new Mt(.3,.3,.72,14),n);O.rotation.z=Math.PI/2,O.position.set(Z,.34,W),t.add(O);const z=new y(new Mt(.12,.12,.75,10),e);z.rotation.z=Math.PI/2,z.position.set(Z,.34,W),t.add(z),g.push(O)}const ht=new y(new et(.16,.6,5.55),e);ht.position.set(H*1.79,.86,0),ht.castShadow=!0,t.add(ht);for(let D=0;D<6;D++){const W=new y(new et(.1,.44,.72),n);W.position.set(H*1.88,.86,-2.05+D*.82),t.add(W)}const dt=new y(new et(.74,.1,.95),e);dt.position.set(Z,1.12,-2.62),dt.rotation.x=.22,t.add(dt);const yt=new y(new et(.26,.2,.22),n);yt.position.set(H*1.24,1.24,-2.68),t.add(yt);const it=new y(new et(.18,.11,.04),c);it.position.set(H*1.24,1.24,-2.8),t.add(it);const tt=new y(new Xt(1.75,.42),r);tt.rotation.y=H>0?Math.PI/2:-Math.PI/2,tt.position.set(H*1.94,.88,0),t.add(tt)}const x=new Wt;x.position.set(0,1.4,-.18);const m=new je;m.moveTo(-.78,-1.68),m.lineTo(.78,-1.68),m.lineTo(1.36,-.62),m.lineTo(1.24,2.08),m.lineTo(-1.24,2.08),m.lineTo(-1.36,-.62),m.closePath();const d=new Xe(m,{depth:.76,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});d.rotateX(Math.PI/2),d.translate(0,.78,0);const v=new y(d,e);v.castShadow=!0,x.add(v);const M=new y(new et(2.15,.36,.65),n);M.position.set(0,.56,2.38),x.add(M);for(const H of[-.98,.98]){const Z=new y(new Mt(.012,.024,2.25,6),s.darkMetalMat);Z.position.set(H,1.85,1.85),Z.rotation.x=.16,x.add(Z)}for(const H of[-1,1]){const Z=new Wt;Z.position.set(H*1.32,.52,-.82),Z.rotation.set(-.42,H*-.45,0);for(let k=0;k<4;k++){const K=new y(new Mt(.042,.042,.34,8),n);K.rotation.x=Math.PI/2,K.position.set((k-1.5)*.095,0,0),Z.add(K)}x.add(Z)}const _=new y(new Mt(.42,.48,.24,14),n);_.position.set(.56,.94,.28),x.add(_);const b=new y(new et(.14,.16,.52),s.darkMetalMat);b.position.set(.56,1.24,.08),x.add(b);const E=new y(new Mt(.022,.028,.95,8),s.darkMetalMat);E.rotation.x=Math.PI/2,E.position.set(.56,1.26,-.62),x.add(E);const C=new y(new Mt(.22,.24,.32,12),n);C.position.set(-.58,.98,-.48),x.add(C);const L=new y(new et(.2,.14,.04),l);L.position.set(-.58,1,-.7),x.add(L);const S=new y(new et(.76,.52,.62),n);S.position.set(0,.42,-1.78),x.add(S);const w=new y(new Mt(.105,.125,1.85,16),e);w.rotation.x=Math.PI/2,w.position.set(0,.44,-2.85),w.castShadow=!0,x.add(w);const R=new y(new Mt(.165,.165,.78,16),n);R.rotation.x=Math.PI/2,R.position.set(0,.44,-3.72),x.add(R);const N=new y(new Mt(.078,.098,2.35,16),n);N.rotation.x=Math.PI/2,N.position.set(0,.44,-5.05),N.castShadow=!0,x.add(N);const F=new y(new Mt(.096,.092,.18,14),s.steelMat);return F.rotation.x=Math.PI/2,F.position.set(0,.44,-6.22),x.add(F),t.add(x),t.userData={wheels:g,turret:x,trackTex:i},t}function _x(){const s=yn(),t=new Wt,e=new Ye({map:s.heliSkinTex,roughness:.26,metalness:.68,clearcoat:.85,clearcoatRoughness:.12}),n=new gt({color:1120034,roughness:.42,metalness:.65}),i=new gt({map:s.airDecalTex,roughness:.35}),o=6.8,r=k=>{const K=me(0,.24,k),J=1-.62*me(.62,1,k),ht=(.36+1.02*K)*J,dt=-1.05+.55*(1-K)+.82*me(.62,1,k),yt=.22+.96*me(.06,.34,k)-.38*me(.68,1,k);return{bottomY:dt,topY:yt,halfW:ht,crown:.14,tumble:.18,doorSculpt:0}},c=new y(Qo({length:o,uSegs:36,vSegs:28,profileFn:r}),e);c.castShadow=!0,t.add(c);const l=new y(tr({zStart:-2.92,zEnd:-.35,baseYFn:k=>-.18+.14*k,peakYFn:k=>.32+.86*me(0,.68,k),halfWFn:k=>.74+.56*me(0,.55,k),roofUStart:.72,roofUEnd:.98}).glassGeo,s.glassMat);t.add(l);for(const k of[-1,1]){const K=new y(new et(.08,.68,1.65),s.glassMat);K.position.set(k*1.32,.36,.45),t.add(K);const J=new y(new Xt(1.75,.42),i);J.rotation.y=k>0?Math.PI/2:-Math.PI/2,J.position.set(k*1.35,-.32,.55),t.add(J);const ht=new y(new Mt(.36,.42,2.55,14),n);ht.rotation.x=Math.PI/2,ht.position.set(k*.52,1.32,.55),t.add(ht);const dt=new y(new Ae(.34,.045,8,16),s.chromeMat);dt.position.set(k*.52,1.32,-.72),t.add(dt);const yt=new y(new Mt(.24,.3,.52,12),s.steelMat);yt.rotation.x=Math.PI/2,yt.position.set(k*.52,1.32,2.02),t.add(yt);const it=new y(new Mt(.065,.065,4.95,10),s.steelMat);it.rotation.x=Math.PI/2,it.position.set(k*1.56,-1.78,-.15),t.add(it);const tt=new y(new Mt(.065,.065,.68,8),s.steelMat);tt.position.set(k*1.56,-1.62,-2.85),tt.rotation.x=1.05,t.add(tt);for(const D of[-1.25,1.05]){const W=new y(new Mt(.048,.048,1.25,8),s.steelMat);W.position.set(k*1.24,-1.24,D),W.rotation.z=k*.46,t.add(W)}}const a=new y(new Mt(.22,.56,6.2,14),e);a.rotation.x=Math.PI/2,a.position.set(0,.42,5.85),t.add(a);const h=new y(new et(2.85,.1,.62),n);h.position.set(0,.46,7.15),t.add(h);for(const k of[-1.42,1.42]){const K=new y(new et(.08,.68,.56),e);K.position.set(k,.52,7.15),t.add(K)}const u=new y(new et(.18,2.25,1.38),e);u.position.set(0,1.18,8.85),u.rotation.x=.28,t.add(u);const f=new y(new Ae(.68,.14,10,20),n);f.rotation.y=Math.PI/2,f.position.set(.02,.92,8.85),t.add(f);const p=new Wt;p.position.set(.08,.92,8.85);const g=new gt({color:1777704,roughness:.38,metalness:.65});for(let k=0;k<4;k++){const K=new y(new et(.05,1.18,.14),g);K.rotation.x=k/4*Math.PI*2,p.add(K)}t.add(p);const x=new Wt;x.position.set(0,2.18,.2);const m=new y(new Mt(.13,.22,.78,12),s.steelMat);m.position.y=-.32,x.add(m);const d=new y(new Mt(.38,.44,.24,14),n);x.add(d);const v=new gt({color:16764728,emissive:4469248,roughness:.4});for(let k=0;k<4;k++){const K=new Wt;K.rotation.y=k/4*Math.PI*2;const J=new y(new et(.34,.042,6.2),g);J.position.z=3.25,K.add(J);const ht=new y(new et(.35,.046,.55),v);ht.position.z=6.08,K.add(ht),x.add(K)}const M=new y(new ji(.8,6.35,32),new le({color:10203855,transparent:!0,opacity:.16,side:Pe,depthWrite:!1}));M.rotation.x=-Math.PI/2,x.add(M),t.add(x);const _=new y(new Ge(.34,14,12),n);_.position.set(-.42,-1.02,-2.55),t.add(_);const b=new y(new yi(.14,12),new gt({color:1321016,metalness:.95,roughness:.05}));b.position.set(-.42,-1.04,-2.9),b.rotation.y=Math.PI,t.add(b);const E=new gt({color:16719420,emissive:16716083,emissiveIntensity:6}),C=new gt({color:2001151,emissive:1144831,emissiveIntensity:6}),L=new De(new Ie({map:s.redGlowTex,transparent:!0,blending:fe,depthWrite:!1}));L.scale.set(4.8,4.8,1),L.position.set(-1.42,-.55,-.3),t.add(L);const S=new De(new Ie({map:s.blueGlowTex,transparent:!0,blending:fe,depthWrite:!1}));S.scale.set(4.8,4.8,1),S.position.set(1.42,-.55,-.3),t.add(S);const w=new Wt;w.position.set(.45,-1.05,-2.35);const R=new y(new Mt(.24,.28,.45,12),n);R.rotation.x=Math.PI/2,w.add(R);const N=new y(new Ge(.22,10,10),new le({color:16777215}));N.position.z=.22,w.add(N);const F=new Si(4.4,28,20,1,!0);F.translate(0,-14,0),F.rotateX(Math.PI/2);const H=new y(F,new le({color:15136255,transparent:!0,opacity:.16,side:Pe,blending:fe,depthWrite:!1}));w.add(H),t.add(w);const Z=new y(new Xt(11.5,11.5),new le({map:s.whiteGlowTex,color:14742783,transparent:!0,opacity:.38,blending:fe,depthWrite:!1}));return Z.rotation.x=-Math.PI/2,Z.position.y=.045,Z.visible=!1,t.userData={mainRotor:x,tailRotor:p,searchHub:w,groundSpot:Z,redBeaconMat:E,blueBeaconMat:C,redGlow:L,blueGlow:S},t}function vx(){const s=yn(),t=new Wt,e=new Ye({color:724500,roughness:.36,metalness:.56,clearcoat:.48,clearcoatRoughness:.22}),n=new gt({color:1777707,roughness:.45,metalness:.65}),i=new gt({map:s.fbiDecalTex,roughness:.32,metalness:.38});t.add(En(3.2,5.8,.9));const o=5.08,r=S=>{const w=me(0,.09,S),R=1-.04*me(.92,1,S),N=.05*vn(S,.2,.08),F=.055*vn(S,.78,.09),H=(.94+.11*w+N+F)*R,Z=.34,K=.78+.34*me(0,.16,S);return{bottomY:Z,topY:K,halfW:H,crown:.025,tumble:.06,doorSculpt:.018*vn(S,.5,.16)}},c=new y(Qo({length:o,uSegs:46,vSegs:34,profileFn:r}),e);c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(const[S,w]of[[-1.06,-1.52],[1.06,-1.52],[-1.07,1.48],[1.07,1.48]]){const R=Qa(.47,.048,n);R.position.set(S,.44,w),t.add(R)}for(const S of[-1,1]){const w=new y(new et(.14,.07,2.25),n);w.position.set(S*1.06,.32,0),t.add(w)}const{glassGeo:l,roofGeo:a}=tr({zStart:-1.05,zEnd:2.34,baseYFn:()=>1.08,peakYFn:S=>{const w=me(0,.22,S),R=1-me(.86,1,S);return 1.08+.76*w*R+.03*Math.sin(S*Math.PI)},halfWFn:S=>.93*Math.pow(Math.sin(S*Math.PI),.22)+.05,roofUStart:.18,roofUEnd:.9});t.add(new y(l,s.glassMat));const h=new y(a,e);h.castShadow=!0,t.add(h);for(const S of[-.66,.66]){const w=new y(new et(.06,.07,2.25),s.darkMetalMat);w.position.set(S,1.88,.75),t.add(w)}for(const[S,w,R]of[[0,1.45,.95],[-.38,1.78,.72]]){const N=new y(new Mt(.01,.018,R,6),s.steelMat);N.position.set(S,1.85+R*.5,w),t.add(N)}const u=new gt({color:16777215,emissive:15398143,emissiveIntensity:5.2});for(const S of[-1,1]){const w=nr(S,e);w.position.copy(dn(o,r,.36,S>0?Math.PI*.68:Math.PI*1.32,.03)),t.add(w);const R=new Se([dn(o,r,.028,S>0?Math.PI*.8:Math.PI*1.2,.012),dn(o,r,.052,S>0?Math.PI*.68:Math.PI*1.32,.01),dn(o,r,.09,S>0?Math.PI*.6:Math.PI*1.4,.01)]),N=new y(new Me(R,10,.062,8,!1),s.darkMetalMat);N.position.z+=.016,t.add(N),t.add(new y(new Me(R,10,.042,8,!1),u));const F=new y(new Xt(1.55,.48),i);F.rotation.y=S>0?Math.PI/2:-Math.PI/2,F.position.set(S*1.045,.84,.12),t.add(F)}for(let S=0;S<4;S++){const w=new y(new et(1.26,.045,.08),s.darkMetalMat);w.position.set(0,.66+S*.09,-2.53),t.add(w)}for(const S of[.58,.92]){const w=new y(new Mt(.042,.042,1.56,10),s.darkMetalMat);w.rotation.z=Math.PI/2,w.position.set(0,S,-2.65),t.add(w)}for(const S of[-.48,.48]){const w=new y(new et(.09,.66,.18),s.darkMetalMat);w.position.set(S,.74,-2.62),t.add(w)}const f=new y(new Xt(1.12,.34),i);f.position.set(0,.96,2.55),t.add(f);const p=new y(new Xt(.45,.21),new gt({map:s.fbiPlateTex,roughness:.4}));p.position.set(0,.64,2.55),t.add(p);const g=new y(new et(1.76,.12,.08),new gt({color:16718130,emissive:16717358,emissiveIntensity:3.8}));g.position.set(0,1.18,2.52),t.add(g);for(const S of[-.66,-.52,.52,.66]){const w=new y(new Mt(.045,.045,.2,10),s.chromeMat);w.rotation.x=Math.PI/2,w.position.set(S,.36,2.52),t.add(w)}const x=new gt({color:16719420,emissive:16716083,emissiveIntensity:6.5}),m=new gt({color:2001151,emissive:1144831,emissiveIntensity:6.5}),d=new y(new et(.46,.07,.1),x);d.position.set(-.34,1.72,-.58),t.add(d);const v=new y(new et(.46,.07,.1),m);v.position.set(.34,1.72,-.58),t.add(v);const M=new y(new et(.24,.08,.08),x);M.position.set(-.28,.88,-2.69),t.add(M);const _=new y(new et(.24,.08,.08),m);_.position.set(.28,.88,-2.69),t.add(_);const b=new De(new Ie({map:s.redGlowTex,transparent:!0,blending:fe,depthWrite:!1}));b.scale.set(3.6,3.6,1),b.position.set(-.36,1.82,-.62),t.add(b);const E=new De(new Ie({map:s.blueGlowTex,transparent:!0,blending:fe,depthWrite:!1}));E.scale.set(3.6,3.6,1),E.position.set(.36,1.82,-.62),t.add(E);const C=new gt({color:2238258,roughness:.22,metalness:.88}),L=[];for(const[S,w,R]of[[-1.05,-1.52,!0],[1.05,-1.52,!1],[-1.06,1.48,!0],[1.06,1.48,!1]]){const N=er(.42,.32,R,C,s.caliperMat);N.position.set(S,.42,w),t.add(N),L.push(N)}return t.userData={wheels:L,redBeaconMat:x,blueBeaconMat:m,redGlow:b,blueGlow:E},t}function Mx(){const s=yn(),t=new Wt,e=new gt({map:s.swatArmorTex,roughness:.56,metalness:.46}),n=new gt({color:1712171,roughness:.48,metalness:.72}),i=new gt({map:s.swatDecalTex,roughness:.38}),o=new gt({color:16777215,emissive:15135743,emissiveIntensity:5.2}),r=new gt({color:16719408,emissive:16716840,emissiveIntensity:3.6});t.add(En(3.5,6.4,.92));const c=new je;c.moveTo(-2.98,.58),c.lineTo(-3.04,1.18),c.lineTo(-1.72,1.48),c.lineTo(-1.26,2.34),c.lineTo(2.74,2.34),c.lineTo(2.86,.58),c.closePath();const l=new Xe(c,{depth:2.32,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2});l.translate(0,0,-1.16),l.rotateY(-Math.PI/2);const a=new y(l,e);a.castShadow=!0,a.receiveShadow=!0,t.add(a);const h=new y(new et(2.08,.62,.14),n);h.position.set(0,1.92,-1.52),h.rotation.x=-.49,t.add(h);const u=new y(new et(1.94,.48,.16),s.glassMat);u.position.set(0,1.92,-1.53),u.rotation.x=-.49,t.add(u);const f=new y(new et(.1,.52,.18),n);f.position.set(0,1.92,-1.54),f.rotation.x=-.49,t.add(f);const p=new y(new et(2.56,.48,.42),n);p.position.set(0,.72,-3.14),t.add(p);for(let w=0;w<4;w++){const R=new y(new et(1.25,.05,.08),n);R.position.set(0,.92+w*.09,-3.09),t.add(R)}for(const w of[-.9,.9]){const R=new y(new et(.36,.22,.08),n);R.position.set(w,1.06,-3.08),t.add(R);const N=new y(new et(.28,.14,.04),o);N.position.set(w,1.06,-3.13),t.add(N);const F=new y(new et(.24,.36,.08),r);F.position.set(w,1.12,2.92),t.add(F)}for(const w of[-1,1]){const R=new y(new Xt(2.15,.68),i);R.rotation.y=w>0?Math.PI/2:-Math.PI/2,R.position.set(w*1.23,1.24,.72),t.add(R);for(const H of[-.65,.45,1.55]){const Z=new y(new et(.08,.36,.62),s.glassMat);Z.position.set(w*1.21,1.92,H),t.add(Z);const k=new y(new Mt(.06,.06,.08,8),n);k.rotation.z=Math.PI/2,k.position.set(w*1.23,1.62,H),t.add(k)}const N=new y(new et(.22,.08,2.65),n);N.position.set(w*1.32,.56,.25),t.add(N);const F=nr(w,n);F.position.set(w*1.2,1.65,-1.15),t.add(F)}const g=new y(new Xt(1.45,.46),i);g.position.set(0,1.75,2.93),t.add(g);const x=new y(new Mt(.56,.62,.22,16),n);x.position.set(0,2.48,.45),t.add(x);const m=new y(new et(.82,.48,.09),e);m.position.set(0,2.74,-.08),m.rotation.x=-.22,t.add(m);const d=new gt({color:16719420,emissive:16716083,emissiveIntensity:6.5}),v=new gt({color:2001151,emissive:1144831,emissiveIntensity:6.5}),M=new y(new et(1.75,.12,.26),n);M.position.set(0,2.44,-1.06),t.add(M);const _=new y(new et(.68,.14,.28),d);_.position.set(-.48,2.46,-1.06),t.add(_);const b=new y(new et(.68,.14,.28),v);b.position.set(.48,2.46,-1.06),t.add(b);const E=new De(new Ie({map:s.redGlowTex,transparent:!0,blending:fe,depthWrite:!1}));E.scale.set(4,4,1),E.position.set(-.5,2.58,-1.06),t.add(E);const C=new De(new Ie({map:s.blueGlowTex,transparent:!0,blending:fe,depthWrite:!1}));C.scale.set(4,4,1),C.position.set(.5,2.58,-1.06),t.add(C);const L=new gt({color:2501944,roughness:.32,metalness:.82}),S=[];for(const[w,R,N]of[[-1.24,-1.86,!0],[1.24,-1.86,!1],[-1.24,1.56,!0],[1.24,1.56,!1]]){const F=er(.48,.36,N,L,s.caliperMat);F.position.set(w,.48,R),t.add(F),S.push(F)}return t.userData={wheels:S,redBeaconMat:d,blueBeaconMat:v,redGlow:E,blueGlow:C},t}function So(s){let t=s;return function(){let e=t+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wx(){const s=(d,v,M,_=1,b=1)=>{const E=document.createElement("canvas");E.width=d,E.height=v,M(E.getContext("2d"),d,v);const C=new Zt(E);return C.colorSpace=Ot,C.anisotropy=4,(_!==1||b!==1)&&(C.wrapS=se,C.wrapT=se,C.repeat.set(_,b)),C},t=s(512,512,(d,v,M)=>{const _=So(101);d.fillStyle="#6e492b",d.fillRect(0,0,v,M);const b=64,E=16;for(let C=0;C<M;C+=E){const L=C/E%2*(b*.5);for(let S=-b;S<v+b;S+=b){const w=Math.floor((_()-.5)*26);d.fillStyle=`rgb(${112+w}, ${74+Math.floor(w*.72)}, ${44+Math.floor(w*.52)})`,d.fillRect(S+L+1,C+1,b-2,E-2),d.fillStyle="rgba(32, 18, 8, 0.16)",d.fillRect(S+L+2,C+5,b-4,1)}}},4,4),e=s(512,512,(d,v,M)=>{const _=So(202);d.fillStyle="#e7e1d6",d.fillRect(0,0,v,M);const b=128;for(let E=0;E<M;E+=b)for(let C=0;C<v;C+=b){const L=222+Math.floor(_()*18);d.fillStyle=`rgb(${L+4}, ${L}, ${L-8})`,d.fillRect(C+2,E+2,b-4,b-4),d.strokeStyle="rgba(130, 120, 108, 0.20)",d.lineWidth=1.6;for(let S=0;S<3;S++){d.beginPath();let w=C+_()*b,R=E+2;d.moveTo(w,R);for(let N=0;N<5;N++)w+=(_()-.5)*26,R+=b/5,d.lineTo(w,R);d.stroke()}}},4,4),n=s(256,256,(d,v,M)=>{const _=So(303);d.fillStyle="#29354a",d.fillRect(0,0,v,M);for(let b=0;b<4500;b++){const E=Math.floor((_()-.5)*22);d.fillStyle=`rgb(${41+E}, ${53+E}, ${74+E})`,d.fillRect(Math.floor(_()*v),Math.floor(_()*M),2,1)}d.strokeStyle="rgba(12, 18, 28, 0.45)",d.lineWidth=2,d.strokeRect(1,1,126,126),d.strokeRect(129,129,126,126)},5,5),i=s(512,512,(d,v,M)=>{const _=So(404);d.fillStyle="#6e1020",d.fillRect(0,0,v,M);for(let b=0;b<4500;b++){const E=Math.floor((_()-.5)*20);d.fillStyle=`rgb(${110+E}, ${16+Math.max(0,E)}, ${32+Math.max(0,E)})`,d.fillRect(Math.floor(_()*v),Math.floor(_()*M),2,2)}d.strokeStyle="#d8a93e",d.lineWidth=10,d.strokeRect(20,20,v-40,M-40),d.lineWidth=3,d.strokeRect(38,38,v-76,M-76);for(let b=96;b<M-64;b+=108)for(let E=96;E<v-64;E+=108)d.strokeStyle="rgba(226, 184, 78, 0.55)",d.beginPath(),d.moveTo(E,b-34),d.lineTo(E+34,b),d.lineTo(E,b+34),d.lineTo(E-34,b),d.closePath(),d.stroke()},2,2),o=s(256,256,(d,v,M)=>{d.fillStyle="#ccd7e2",d.fillRect(0,0,v,M);for(let _=0;_<M;_+=64)for(let b=0;b<v;b+=64)d.fillStyle=(b+_)/64%2===0?"#ecf3f9":"#e3edf5",d.fillRect(b+2,_+2,60,60)},6,6),r=(d,v,M)=>s(512,512,(_,b,E)=>{_.fillStyle=d,_.fillRect(0,0,b,E*.68),_.fillStyle=v,_.fillRect(0,E*.68,b,E*.32),_.strokeStyle="rgba(0,0,0,0.22)",_.lineWidth=4;for(let C=16;C<b;C+=128)_.strokeRect(C,E*.73,96,E*.2);_.fillStyle=M,_.fillRect(0,E*.665,b,12),_.fillRect(0,0,b,14),_.fillRect(0,E-18,b,18)},3,1),c=r("#e5dfd2","#523622","#382416"),l=r("#dce4ef","#bcc7d6","#8d9bae"),a=r("#1e2636","#141924","#2de2ff"),h=s(512,512,(d,v,M)=>{d.fillStyle="#ddd4c4",d.fillRect(0,0,v,M*.64),d.strokeStyle="rgba(90, 82, 72, 0.35)",d.lineWidth=2;for(let _=0;_<M*.64;_+=24){const b=_/24%2*32;for(let E=-64;E<v+64;E+=64)d.strokeRect(E+b,_,64,24)}d.fillStyle="#4e311d",d.fillRect(0,M*.64,v,M*.36),d.fillStyle="#2e1b0e",d.fillRect(0,M*.63,v,10)},3,1),u=s(512,512,(d,v,M)=>{d.fillStyle="#6f7987",d.fillRect(0,0,v,M);const _=64,b=42;for(let E=8;E<M-8;E+=b)for(let C=8;C<v-8;C+=_)d.fillStyle="#9aa4b2",d.fillRect(C+2,E+2,_-6,b-6),d.strokeStyle="#38404d",d.lineWidth=2,d.strokeRect(C+2,E+2,_-6,b-6),d.fillStyle="#d4a63a",d.fillRect(C+10,E+8,18,8),d.fillStyle="#181c22",d.beginPath(),d.arc(C+_-16,E+b*.5,3,0,Math.PI*2),d.arc(C+_-26,E+b*.5,3,0,Math.PI*2),d.fill()},2,1),f=s(256,128,(d,v,M)=>{d.fillStyle="#3b7344",d.fillRect(0,0,v,M),d.fillStyle="#b9d4b2",d.fillRect(10,10,v-20,M-20),d.strokeStyle="#254f2d",d.lineWidth=5,d.strokeRect(14,14,v-28,M-28),d.fillStyle="#2d5734",d.beginPath(),d.ellipse(v*.5,M*.5,34,42,0,0,Math.PI*2),d.fill(),d.fillStyle="#254f2d",d.font="bold 28px Georgia, serif",d.fillText("100",22,42),d.fillText("100",v-76,M-22),d.fillStyle="#e5bd49",d.fillRect(v*.5-20,0,40,M),d.fillStyle="#2c2208",d.font="900 16px sans-serif",d.textAlign="center",d.fillText("$10K",v*.5,M*.56)}),p=s(128,128,d=>{d.fillStyle="#6f4222",d.beginPath(),d.arc(64,64,62,0,Math.PI*2),d.fill(),d.fillStyle="#f5e7d0",d.beginPath(),d.moveTo(64,92),d.bezierCurveTo(22,62,28,28,64,48),d.bezierCurveTo(100,28,106,62,64,92),d.fill()}),g=s(256,512,(d,v,M)=>{d.fillStyle="#12161e",d.fillRect(0,0,v,M);for(let _=12;_<M-12;_+=28){d.fillStyle="#1e2532",d.fillRect(10,_,v-20,22),d.fillStyle="#090c11";for(let b=20;b<168;b+=12)d.fillRect(b,_+6,7,10);d.fillStyle=_%56===12?"#2de2ff":"#24ff88",d.fillRect(184,_+8,14,6),d.fillStyle="#ffbe2e",d.fillRect(206,_+8,8,6),d.fillStyle="#38e8ff",d.fillRect(222,_+8,12,6)}}),x=s(512,256,(d,v,M)=>{d.fillStyle="#9c734b",d.fillRect(0,0,v,M),d.strokeStyle="#3e2918",d.lineWidth=14,d.strokeRect(7,7,v-14,M-14);const _=[[85,76],[210,68],[345,84],[430,145],[270,182],[125,178]];d.strokeStyle="#e02438",d.lineWidth=3;for(let b=0;b<_.length;b++){const E=_[b],C=_[(b+1)%_.length];d.beginPath(),d.moveTo(E[0],E[1]),d.lineTo(C[0],C[1]),d.stroke()}for(const[b,E]of _)d.fillStyle="#f2efe9",d.fillRect(b-28,E-22,56,46),d.fillStyle="#253042",d.fillRect(b-22,E-16,44,28),d.fillStyle="#ff243c",d.beginPath(),d.arc(b,E-18,4,0,Math.PI*2),d.fill()}),m=d=>s(512,256,(v,M,_)=>{if(d==="code"){v.fillStyle="#0c1320",v.fillRect(0,0,M,_),v.fillStyle="#152034",v.fillRect(0,0,92,_),v.fillRect(0,0,M,26);const b=["#38e8ff","#5cff9d","#ffbe44","#c09bff","#ff6e8a"];for(let E=42;E<_-16;E+=16)v.fillStyle=b[(E/16|0)%b.length],v.fillRect(112+E*5%44,E,70+E*37%240,7)}else if(d==="stocks"){v.fillStyle="#07111a",v.fillRect(0,0,M,_),v.strokeStyle="#182b3e",v.lineWidth=1;for(let b=32;b<_;b+=32)v.beginPath(),v.moveTo(0,b),v.lineTo(M,b),v.stroke();for(let b=24;b<M-20;b+=22){const E=b*13%3!==0,C=56+b*29%110,L=22+b*17%48;v.fillStyle=E?"#24ff88":"#ff3a5c",v.fillRect(b,C,12,L),v.fillRect(b+5,C-12,2,L+24)}v.fillStyle="#24ff88",v.font="900 26px monospace",v.fillText("METRO IDX  +7.42% ▲",18,34)}else if(d==="ecg"){v.fillStyle="#051210",v.fillRect(0,0,M,_),v.strokeStyle="#22ff88",v.lineWidth=4,v.beginPath();for(let b=0;b<=M;b+=128)v.moveTo(b,120),v.lineTo(b+42,120),v.lineTo(b+54,42),v.lineTo(b+68,168),v.lineTo(b+82,120),v.lineTo(b+128,120);v.stroke(),v.fillStyle="#22ff88",v.font="900 32px monospace",v.fillText("HR 72 BPM   SpO2 99%",20,38)}else if(d==="menu")v.fillStyle="#181c1a",v.fillRect(0,0,M,_),v.strokeStyle="#d4a65e",v.lineWidth=8,v.strokeRect(8,8,M-16,_-16),v.fillStyle="#ffd988",v.font="900 38px Georgia, serif",v.textAlign="center",v.fillText("24H METRO COFFEE ROASTERS",M*.5,56),v.fillStyle="#f2ece1",v.font="bold 26px sans-serif",v.fillText("DOUBLE ESPRESSO $3.50  •  OAT LATTE $5.50",M*.5,114),v.fillText("CARAMEL MACCHIATO $5.75  •  COLD BREW $4.50",M*.5,162),v.fillText("FRESH CROISSANTS, GLAZED DONUTS & CAKES",M*.5,212);else if(d==="dispatch"){v.fillStyle="#071426",v.fillRect(0,0,M,_),v.strokeStyle="#1b5091",v.lineWidth=2;for(let b=40;b<M;b+=64)v.beginPath(),v.moveTo(b,16),v.lineTo(b,_-16),v.stroke();for(let b=36;b<_;b+=44)v.beginPath(),v.moveTo(16,b),v.lineTo(M-16,b),v.stroke();v.fillStyle="#ff2a4b",v.beginPath(),v.arc(M*.5,_*.54,14,0,Math.PI*2),v.fill(),v.fillStyle="#38e8ff",v.font="900 26px monospace",v.fillText("METRO PD DISPATCH • ALL UNITS PURSUIT",22,34)}});return{oakFloor:t,marbleTile:e,officeCarpet:n,hotelCarpet:i,clinicalTile:o,wallBank:c,wallOffice:l,wallDarkLab:a,wallCafe:h,depositBoxes:u,cashTex:f,latteArt:p,serverFace:g,evidenceBoard:x,screenCode:m("code"),screenStocks:m("stocks"),screenEcg:m("ecg"),screenMenu:m("menu"),screenDispatch:m("dispatch")}}function yx(s,t=[]){const e=new Wt;e.visible=!1;const n=wx(),i=xh(),o=Mh("#e6e0d4"),r=_h(),c=Zi("rgba(255,204,112,1)","rgba(255,180,70,0)"),l=(it,tt,D=.36,W={})=>new gt({map:it,emissiveMap:it,emissive:tt,emissiveIntensity:D,...W}),a={wallBank:l(n.wallBank,16773332,.38,{roughness:.78,side:Ue}),wallOffice:l(n.wallOffice,15266559,.38,{roughness:.75,side:Ue}),wallDarkLab:l(n.wallDarkLab,9226495,.34,{roughness:.62,metalness:.25,side:Ue}),wallCafe:l(n.wallCafe,16768938,.4,{roughness:.72,side:Ue}),partWarm:l(n.wallBank,16773332,.34,{roughness:.78}),partOffice:l(n.wallOffice,15266559,.34,{roughness:.75}),partDark:l(n.wallDarkLab,9226495,.3,{roughness:.65}),floorMarble:l(n.marbleTile,16773852,.3,{roughness:.24,metalness:.14}),floorOak:l(n.oakFloor,16770238,.3,{roughness:.62}),floorCarpet:l(n.officeCarpet,14215423,.3,{roughness:.94}),floorHotel:l(n.hotelCarpet,16765624,.34,{roughness:.92}),floorTile:l(n.clinicalTile,15268095,.34,{roughness:.3}),floorSteel:new gt({color:3884116,emissive:1185310,roughness:.36,metalness:.68}),woodDesk:l(i,16768952,.22,{roughness:.56}),darkWood:l(i,9068610,.18,{color:7491642,roughness:.48}),bentwood:l(i,11040336,.2,{color:8739386,roughness:.5,side:Pe}),marbleTrim:l(o,16773340,.24,{roughness:.26,metalness:.1}),whiteDesk:new gt({color:15857146,emissive:2501684,roughness:.32}),darkMetal:new gt({color:1712171,roughness:.34,metalness:.8}),steel:new gt({color:11713737,emissive:1580066,roughness:.22,metalness:.88}),vaultSteel:new gt({color:5397870,emissive:1316896,roughness:.28,metalness:.84}),depositWall:l(n.depositBoxes,14477045,.28,{roughness:.34,metalness:.72}),gold:new gt({color:16764216,emissive:8016384,emissiveIntensity:.45,roughness:.14,metalness:.94}),brass:new gt({color:14264380,emissive:4534280,roughness:.24,metalness:.88}),cash:l(n.cashTex,14218704,.28,{roughness:.72}),glass:new gt({color:12903679,transparent:!0,opacity:.3,roughness:.08}),chairBlue:new gt({color:2313352,emissive:727600,roughness:.74,side:Pe}),chairLeather:new gt({color:4533021,emissive:1313542,roughness:.42,side:Pe}),velvetRed:new gt({color:9312300,emissive:2491915,roughness:.84}),velvetTeal:new gt({color:1992821,emissive:532002,roughness:.84}),sheetWhite:new gt({color:16120060,emissive:2764856,roughness:.84}),blanketBlue:new gt({color:4360391,emissive:1057848,roughness:.86}),duvetCream:new gt({color:15261648,emissive:2761756,roughness:.88}),porcelain:new gt({color:16447474,emissive:2499616,roughness:.16}),latteArt:l(n.latteArt,16770238,.26,{roughness:.35}),roundFoliage:l(r,7055464,.22,{roughness:.82}),leafBlade:new gt({color:2911803,emissive:664080,roughness:.72,side:Pe}),serverFace:new gt({map:n.serverFace,emissiveMap:n.serverFace,emissive:16777215,emissiveIntensity:.8,roughness:.35}),evidenceMat:l(n.evidenceBoard,16771792,.32,{roughness:.82}),ceilingLight:new le({color:16774624}),cyanGlow:new le({color:3007231}),screenCode:new le({map:n.screenCode}),screenStocks:new le({map:n.screenStocks}),screenEcg:new le({map:n.screenEcg}),screenMenu:new le({map:n.screenMenu}),screenDispatch:new le({map:n.screenDispatch})},h=(it,tt,D)=>{const W=new je,O=it*.5,z=tt*.5;return W.moveTo(-O+D,-z),W.lineTo(O-D,-z),W.quadraticCurveTo(O,-z,O,-z+D),W.lineTo(O,z-D),W.quadraticCurveTo(O,z,O-D,z),W.lineTo(-O+D,z),W.quadraticCurveTo(-O,z,-O,z-D),W.lineTo(-O,-z+D),W.quadraticCurveTo(-O,-z,-O+D,-z),W},u=(it,tt,D)=>{const W=it*.5,O=new je;O.moveTo(-W,0),O.lineTo(-W,tt),O.quadraticCurveTo(0,D,W,tt),O.lineTo(W,0),O.closePath();const z=new Xe(O,{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});return z.translate(0,0,-.06),z},f=new je;f.moveTo(-.24,0),f.lineTo(.24,0),f.lineTo(.16,.19),f.lineTo(-.16,.19),f.closePath();const p=new Xe(f,{depth:.78,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:2});p.translate(0,0,-.39);const g=new je;g.moveTo(0,0),g.bezierCurveTo(-.07,.22,.08,.46,.02,.72),g.lineTo(.09,.72),g.bezierCurveTo(.15,.46,0,.22,.07,0),g.closePath();const x=new Xe(g,{depth:.52,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelSegments:2});x.translate(0,0,-.26),x.rotateY(-Math.PI/2);const m=[new vt(0,0),new vt(.24,0),new vt(.32,.22),new vt(.37,.48),new vt(.34,.62),new vt(.31,.62)],d=new ls(m,18),v=new Xt(.26,.62,2,4);v.translate(0,.31,0);const M=v.attributes.position;for(let it=0;it<M.count;it++){const tt=M.getX(it),D=M.getY(it),W=D/.62;M.setX(it,tt*Math.sin(W*Math.PI)),M.setZ(it,Math.sin(W*Math.PI)*.16-W*W*.22)}v.computeVertexNormals();const _={hospMatt:(()=>{const it=new Xe(h(1.54,2.9,.22),{depth:.2,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});return it.rotateX(Math.PI/2),it})(),hospBlanket:(()=>{const it=new Xe(h(1.62,1.82,.22),{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2});return it.rotateX(Math.PI/2),it})(),hospHB:u(1.64,.56,.92),hospFB:u(1.64,.34,.56),aptMatt:(()=>{const it=new Xe(h(2.14,2.74,.24),{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});return it.rotateX(Math.PI/2),it})(),aptBlanket:(()=>{const it=new Xe(h(2.24,1.76,.24),{depth:.22,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});return it.rotateX(Math.PI/2),it})(),aptHB:u(2.28,.72,1.12),bedRail:new Me(new Se([new U(0,.56,-.82),new U(0,1.04,-.76),new U(0,1.04,.58),new U(0,.56,.64)]),12,.024,6,!1),officeArmL:new Me(new Se([new U(.08,.49,.04),new U(-.02,.52,.04),new U(-.02,.73,.04),new U(-.02,.74,-.22)]),10,.024,6,!1),officeArmR:new Me(new Se([new U(-.08,.49,.04),new U(.02,.52,.04),new U(.02,.73,.04),new U(.02,.74,-.22)]),10,.024,6,!1),officeSpine:new Me(new Se([new U(0,.48,0),new U(0,.48,.26),new U(0,.74,.3)]),8,.028,6,!1),pillow:new Ge(.34,12,10),roundPlantSphere:new Ge(.46,14,12),cafeLeg:new Mt(.022,.03,.46,8),cafeStretcher:new Ae(.22,.014,6,14),cafeSeat:new Mt(.3,.29,.075,16),cafeSeatRim:new Ae(.285,.036,6,16),cafeBack:new Mt(.3,.3,.34,16,1,!0,-Math.PI*.42,Math.PI*.84),cafeBackLip:new Ae(.3,.025,6,16,Math.PI*.84),cafeSpindle:new Mt(.016,.018,.28,6),casterWheel:new Mt(.036,.036,.035,8),casterSpoke:new Mt(.02,.026,.35,6),officeSeat:new Mt(.32,.31,.085,16),officeWaterfall:new Tn(.044,.42,6,8),officeHeadrest:new Tn(.062,.26,6,10),sofaFoot:new Ge(.095,8,8),sofaSeatCush:new Tn(.22,.88,6,12),sofaBackRail:new Mt(.15,.15,4.06,12),sofaArmRoll:new Mt(.2,.2,1.54,14),mugSaucer:new Mt(.17,.12,.025,12),mugCup:new Mt(.1,.08,.19,12),mugHandle:new Ae(.058,.015,6,10,Math.PI),mugFoam:new yi(.09,10),cashBill:new et(.42,.13,.22),doorKnob:new Ge(.06,8,8)},b=(it,tt)=>{const D=new Wt;return D.userData.cx=it,D.userData.cz=tt,e.add(D),D},E=(it,tt,D,W)=>{const O=it*.5,z=tt*.5,X=new je;if(X.moveTo(-O,-z),X.lineTo(O,-z),X.lineTo(O,z),X.lineTo(-O,z),X.closePath(),D){const B=D.x,G=W?D.z:-D.z,A=Math.max(-O+.35,B-D.w*.5),xt=Math.min(O-.35,B+D.w*.5),ct=Math.max(-z+.35,G-D.d*.5),_t=Math.min(z-.35,G+D.d*.5);if(xt>A+.5&&_t>ct+.5){const $=new Ls;$.moveTo(A,ct),$.lineTo(A,_t),$.lineTo(xt,_t),$.lineTo(xt,ct),$.closePath(),X.holes.push($)}}const nt=new Jo(X),V=nt.attributes.position,ot=nt.attributes.uv;for(let B=0;B<V.count;B++)ot.setXY(B,(V.getX(B)+O)/it,(V.getY(B)+z)/tt);return ot.needsUpdate=!0,nt},C=(it,tt,D=1.45)=>({x:it,z:tt-.78,w:D*2.28,d:6.75}),L=(it,tt,D=a.steel)=>{const W=tt.w*.5,O=tt.d*.5,z=.96,X=.5,nt=new Mt(.028,.028,z+.02,6),V=(ot,B,G,A,xt)=>{const ct=G-ot,_t=A-B,$=Math.hypot(ct,_t),pt=Math.atan2(ct,_t),rt=(ot+G)*.5,P=(B+A)*.5,T=new y(new Mt(.032,.032,$+.06,8),D);T.rotation.x=Math.PI/2,T.rotation.z=-pt,T.position.set(rt,z,P),it.add(T);const Y=new y(new Mt(.02,.02,$+.04,6),D);Y.rotation.x=Math.PI/2,Y.rotation.z=-pt,Y.position.set(rt,X,P),it.add(Y);for(let st=0;st<=xt;st++){const mt=st/xt,ft=new y(nt,D);ft.position.set(ot+ct*mt,z*.5,B+_t*mt),it.add(ft)}};V(tt.x-W,tt.z-O,tt.x+W,tt.z-O,3),V(tt.x-W,tt.z-O,tt.x-W,tt.z+O,4),V(tt.x+W,tt.z-O,tt.x+W,tt.z+O,4),V(tt.x-W,tt.z+O,tt.x,tt.z+O,2)},S=(it,tt,D,W,O,z,X,nt,V,ot=null)=>{const B=new Wt;B.position.set(tt,D,W);const G=ot&&ot.floor||null,A=ot&&ot.ceiling||null;if(!G&&!A){const _t=new y(new et(O,z,X),nt);_t.position.y=z*.5,B.add(_t);const $=new y(new Xt(O-.1,X-.1),V);$.rotation.x=-Math.PI/2,$.position.y=.05,B.add($)}else{const _t=nt===a.wallOffice?a.partOffice:nt===a.wallDarkLab?a.partDark:a.partWarm,$=new Xt(O,z),pt=new Xt(X,z),rt=new y($,_t);rt.position.set(0,z*.5,-X*.5),B.add(rt);const P=new y($,_t);P.rotation.y=Math.PI,P.position.set(0,z*.5,X*.5),B.add(P);const T=new y(pt,_t);T.rotation.y=Math.PI/2,T.position.set(-O*.5,z*.5,0),B.add(T);const Y=new y(pt,_t);Y.rotation.y=-Math.PI/2,Y.position.set(O*.5,z*.5,0),B.add(Y);const st=new y(E(O-.08,X-.08,G,!1),V);st.rotation.x=-Math.PI/2,st.position.y=.05,B.add(st);const mt=new y(E(O-.08,X-.08,A,!0),a.whiteDesk);mt.rotation.x=Math.PI/2,mt.position.y=z,B.add(mt),G&&L(B,G,ot.railMat||a.steel)}const xt=Math.max(1,Math.floor(O/10.5)),ct=Math.max(1,Math.floor(X/10.5));for(let _t=0;_t<xt;_t++)for(let $=0;$<ct;$++){const pt=((_t+.5)/xt-.5)*(O-4.5),rt=(($+.5)/ct-.5)*(X-4.5);if(A&&Math.abs(pt-A.x)<A.w*.65&&Math.abs(rt-A.z)<A.d*.65)continue;const P=new y(new et(3.2,.08,1.35),a.ceilingLight);P.position.set(pt,z-.14,rt),B.add(P)}return it.add(B),B},w=(it,tt,D,W,O,z=0,X=a.partOffice,nt=0)=>{const V=new Wt;V.position.set(tt,0,D),V.rotation.y=z;const ot=2.2,B=2.85,G=.24,A=Math.max(.4,W*.5+nt-ot*.5),xt=Math.max(.4,W-A-ot),ct=new y(new et(A,O,G),X);ct.position.set(-W*.5+A*.5,O*.5,0),V.add(ct);const _t=new y(new et(xt,O,G),X);_t.position.set(W*.5-xt*.5,O*.5,0),V.add(_t);const $=Math.max(.3,O-B),pt=new y(new et(ot,$,G),X);pt.position.set(nt,B+$*.5,0),V.add(pt);for(const Y of[nt-ot*.5,nt+ot*.5]){const st=new y(new et(.12,B,G+.08),a.darkWood);st.position.set(Y,B*.5,0),V.add(st)}const rt=new y(new et(ot+.18,.14,G+.08),a.darkWood);rt.position.set(nt,B,0),V.add(rt);const P=new Wt;P.position.set(nt-ot*.5+.06,.05,0),P.rotation.y=-.95;const T=new y(new et(ot-.14,B-.1,.08),a.woodDesk);T.position.set((ot-.14)*.5,(B-.1)*.5,0),P.add(T);for(const Y of[-.08,.08]){const st=new y(_.doorKnob,a.brass);st.position.set(ot-.34,1.22,Y),P.add(st)}return V.add(P),it.add(V),V},R=(it,tt,D,W,O=0,z=a.woodDesk,X=a.steel,nt=1.48)=>{const V=new Wt;V.position.set(tt,0,D),V.rotation.y=O;const ot=(B,G,A,xt,ct,_t)=>{const $=A-G,pt=ct-xt,rt=Math.abs(pt),P=$/_t,T=rt/_t,Y=Math.hypot($,rt),st=Math.atan2($,rt),mt=Math.sign(pt)||-1,ft=new et(nt,P+.08,T+.06);for(let Rt=0;Rt<_t;Rt++){const Yt=(Rt+.5)/_t,Vt=G+(Rt+.5)*P,oe=xt+Yt*pt,q=new y(ft,z);q.position.set(B,Vt,oe),V.add(q)}const At=.94,Tt=new et(.1,.22,Math.max(.5,Y-.14)),St=new Mt(.032,.032,Y+.06,8);St.rotateX(Math.PI/2);const zt=new Mt(.02,.02,Y+.02,6);zt.rotateX(Math.PI/2);const bt=new Mt(.022,.022,At+.04,6),Ut=(G+A)*.5,kt=(xt+ct)*.5,Bt=mt<0?st:-st;for(const Rt of[-1,1]){const Yt=B+Rt*(nt*.5+.02),Vt=new y(Tt,a.darkMetal);Vt.position.set(Yt,Ut-.03,kt),Vt.rotation.x=Bt,V.add(Vt);const oe=new y(St,X);oe.position.set(Yt,Ut+At,kt),oe.rotation.x=Bt,V.add(oe);const q=new y(zt,X);q.position.set(Yt,Ut+At*.52,kt),q.rotation.x=Bt,V.add(q);for(let Ct=0;Ct<=5;Ct++){const ut=Ct/5,wt=G+ut*$+At*.5,Dt=xt+ut*pt,It=new y(bt,X);It.position.set(Yt,wt,Dt),V.add(It)}}};if(W<=5)ot(0,.05,W,2.4,-2.4,9);else{const B=.05+(W-.05)*.5,G=2.45,A=nt*.54,xt=A+nt*.5+.02,ct=Math.max(.02,A-nt*.5-.02);ot(-A,.05,B,G,-G,9);const _t=xt*2+.08,$=1.55,pt=-G-$+.06,rt=new y(new et(_t,.22,$),z);rt.position.set(0,B-.08,-G-$*.5),V.add(rt);const P=.94,T=new Mt(.026,.026,P+.04,6),Y=(st,mt,ft,At,Tt)=>{const St=ft-st,zt=At-mt,bt=Math.hypot(St,zt),Ut=Math.atan2(St,zt),kt=(st+ft)*.5,Bt=(mt+At)*.5,Rt=new y(new Mt(.032,.032,bt+.06,8),X);Rt.rotation.x=Math.PI/2,Rt.rotation.z=-Ut,Rt.position.set(kt,B+P,Bt),V.add(Rt);const Yt=new y(new Mt(.02,.02,bt+.04,6),X);Yt.rotation.x=Math.PI/2,Yt.rotation.z=-Ut,Yt.position.set(kt,B+P*.52,Bt),V.add(Yt);for(let Vt=0;Vt<=Tt;Vt++){const oe=Vt/Tt,q=new y(T,X);q.position.set(st+St*oe,B+P*.5,mt+zt*oe),V.add(q)}};Y(-xt,-G,-xt,pt,2),Y(-xt,pt,xt,pt,3),Y(xt,pt,xt,-G,2),ct>.025&&Y(-ct,-G,ct,-G,1),ot(A,B,W,-G,G,9)}return it.add(V),V},N=(it,tt,D,W=1)=>{const O=new Wt;O.position.set(tt,.05,D);const z=new y(d,a.porcelain);O.add(z);const X=new y(new yi(.32,14),a.chairLeather);X.rotation.x=-Math.PI/2,X.position.y=.58,O.add(X);const nt=new y(new Mt(.04,.065,.65,8),a.darkWood);nt.position.y=.85,O.add(nt);const V=new y(_.roundPlantSphere,a.roundFoliage);V.position.y=1.32,O.add(V);const ot=new y(_.roundPlantSphere,a.roundFoliage);ot.scale.setScalar(.68),ot.position.set(0,1.66,0),O.add(ot);for(let B=0;B<8;B++){const G=B/8*Math.PI*2,A=new y(v,a.leafBlade);A.position.set(Math.sin(G)*.24,1.08,Math.cos(G)*.24),A.rotation.y=G,A.rotation.x=.72,O.add(A)}O.scale.setScalar(W),it.add(O)},F=(it,tt,D,W,O=0)=>{const z=new Wt;z.position.set(tt,D,W),z.rotation.y=O;const X=new y(_.mugSaucer,a.porcelain);X.position.y=.012,z.add(X);const nt=new y(_.mugCup,a.porcelain);nt.position.y=.115,z.add(nt);const V=new y(_.mugHandle,a.porcelain);V.rotation.z=-Math.PI/2,V.position.set(.09,.12,0),z.add(V);const ot=new y(_.mugFoam,a.latteArt);ot.rotation.x=-Math.PI/2,ot.position.y=.212,z.add(ot),it.add(z)},H=(it,tt,D,W,O=2.6)=>{const z=new y(new Mt(.014,.014,O,6),a.darkMetal);z.position.set(tt,D-O*.5,W),it.add(z);const X=new y(new Si(.35,.24,14,1,!0),a.brass);X.position.set(tt,D-O,W),it.add(X);const nt=new y(new Ge(.1,8,8),a.ceilingLight);nt.position.set(tt,D-O-.11,W),it.add(nt);const V=new De(new Ie({map:c,transparent:!0,opacity:.52,blending:fe,depthWrite:!1}));V.scale.set(1.5,1.5,1),V.position.set(tt,D-O-.11,W),it.add(V)},Z=(it,tt,D,W=0)=>{const O=new Wt;O.position.set(tt,0,D),O.rotation.y=W;for(const[B,G]of[[-.21,-.21],[.21,-.21],[-.21,.21],[.21,.21]]){const A=new y(_.cafeLeg,a.darkWood);A.position.set(B,.28,G),A.rotation.z=B>0?.07:-.07,A.rotation.x=G>0?-.07:.07,O.add(A)}const z=new y(_.cafeStretcher,a.brass);z.rotation.x=Math.PI/2,z.position.y=.2,O.add(z);const X=new y(_.cafeSeat,a.chairLeather);X.position.y=.5,O.add(X);const nt=new y(_.cafeSeatRim,a.chairLeather);nt.rotation.x=Math.PI/2,nt.position.y=.5,O.add(nt);const V=new y(_.cafeBack,a.bentwood);V.position.y=.78,O.add(V);const ot=new y(_.cafeBackLip,a.darkWood);ot.rotation.x=Math.PI/2,ot.rotation.z=Math.PI*.08,ot.position.y=.95,O.add(ot);for(const B of[-.95,0,.95]){const G=new y(_.cafeSpindle,a.darkWood);G.position.set(Math.sin(B)*.29,.62,Math.cos(B)*.29),O.add(G)}return it.add(O),O},k=(it,tt,D,W=0,O=a.chairBlue)=>{const z=new Wt;z.position.set(tt,0,D),z.rotation.y=W;const X=new y(new Mt(.042,.052,.42,8),a.steel);X.position.y=.3,z.add(X);for(let ct=0;ct<5;ct++){const _t=ct/5*Math.PI*2,$=new y(_.casterSpoke,a.darkMetal);$.rotation.z=Math.PI/2,$.rotation.y=_t,$.position.set(Math.cos(_t)*.17,.11,Math.sin(_t)*.17),z.add($);const pt=new y(_.casterWheel,a.darkMetal);pt.rotation.x=Math.PI/2,pt.position.set(Math.cos(_t)*.33,.086,Math.sin(_t)*.33),z.add(pt)}z.add(new y(_.officeSpine,a.darkMetal));const nt=new y(_.officeSeat,O);nt.scale.set(1.06,1,.96),nt.position.y=.53,z.add(nt);const V=new y(_.officeWaterfall,O);V.rotation.z=Math.PI/2,V.position.set(0,.52,-.27),z.add(V);const ot=new y(x,O);ot.position.set(0,.52,.27),z.add(ot);const B=new y(new Mt(.024,.024,.16,6),a.darkMetal);B.position.set(0,1.25,.27),z.add(B);const G=new y(_.officeHeadrest,O);G.rotation.z=Math.PI/2,G.position.set(0,1.33,.27),z.add(G);const A=new y(_.officeArmL,a.darkMetal);A.position.x=-.32,z.add(A);const xt=new y(_.officeArmR,a.darkMetal);return xt.position.x=.32,z.add(xt),it.add(z),z},K=(it,tt,D,W=0,O=a.velvetRed)=>{const z=new Wt;z.position.set(tt,0,D),z.rotation.y=W;for(const[ot,B]of[[-1.78,-.6],[1.78,-.6],[-1.78,.6],[1.78,.6]]){const G=new y(_.sofaFoot,a.brass);G.position.set(ot,.14,B),z.add(G)}const X=new y(new et(3.88,.26,1.48),O);X.position.set(0,.28,0),z.add(X);const nt=new y(new et(4.06,.84,.3),O);nt.position.set(0,.62,.6),z.add(nt);const V=new y(_.sofaBackRail,O);V.rotation.z=Math.PI/2,V.position.set(0,1.04,.6),z.add(V);for(const ot of[-1.18,0,1.18]){const B=new y(_.sofaSeatCush,O);B.rotation.z=Math.PI/2,B.scale.set(.74,.94,2.2),B.position.set(ot,.46,-.06),z.add(B)}for(const ot of[-1.88,1.88]){const B=new y(new et(.3,.6,1.54),O);B.position.set(ot,.46,-.1),z.add(B);const G=new y(_.sofaArmRoll,O);G.rotation.x=Math.PI/2,G.position.set(ot,.76,-.1),z.add(G);const A=new y(_.pillow,a.duvetCream);A.scale.set(.55,.86,.82),A.position.set(ot*.78,.72,.3),A.rotation.z=ot>0?.32:-.32,z.add(A)}return it.add(z),z},J=(it,tt,D,W=0,O=!0)=>{const z=new Wt;z.position.set(tt,0,D),z.rotation.y=W;const X=O?1.62:2.24,nt=O?3.04:2.86,V=O?a.steel:a.darkWood,ot=O?a.whiteDesk:a.velvetTeal,B=O?a.blanketBlue:a.duvetCream;for(const[$,pt]of[[-X*.44,-nt*.44],[X*.44,-nt*.44],[-X*.44,nt*.44],[X*.44,nt*.44]]){const rt=new y(new Mt(.055,.055,.54,8),V);rt.position.set($,.32,pt),z.add(rt)}const G=new y(new et(X,.16,nt),V);G.position.y=.56,z.add(G);const A=new y(O?_.hospHB:_.aptHB,ot);if(A.position.set(0,.5,-nt*.5),z.add(A),O){const $=new y(_.hospFB,ot);$.position.set(0,.5,nt*.5),z.add($);for(const pt of[-X*.49,X*.49]){const rt=new y(_.bedRail,a.steel);rt.position.x=pt,z.add(rt)}}const xt=new y(O?_.hospMatt:_.aptMatt,a.sheetWhite);xt.position.set(0,O?.89:.94,0),z.add(xt);const ct=new y(O?_.hospBlanket:_.aptBlanket,B);ct.position.set(0,O?.92:.97,nt*.19),z.add(ct);const _t=O?[0]:[-.52,.52];for(const $ of _t){const pt=new y(_.pillow,a.sheetWhite);pt.scale.set(O?1.48:1.18,.36,.84),pt.position.set($,O?.97:1.03,-nt*.32),pt.rotation.x=.14,z.add(pt)}return it.add(z),z},ht=(it,tt,D,W=0,O=a.screenCode,z=a.woodDesk)=>{const X=new Wt;X.position.set(tt,0,D),X.rotation.y=W;const nt=new y(new et(2.55,.09,1.22),z);nt.position.y=.86,X.add(nt);const V=new y(new et(.58,.8,1.06),z);V.position.set(-.92,.45,0),X.add(V);const ot=new y(new et(.08,.82,1.04),a.darkMetal);ot.position.set(1.16,.46,0),X.add(ot);for(const G of[-.48,.48]){const A=new y(new et(.07,.26,.07),a.steel);A.position.set(G,1.03,-.28),X.add(A);const xt=new y(new et(.88,.5,.04),a.darkMetal);xt.position.set(G,1.3,-.26),xt.rotation.y=G<0?.14:-.14,X.add(xt);const ct=new y(new Xt(.82,.44),O);ct.position.set(0,0,.024),xt.add(ct)}const B=new y(new et(.52,.028,.18),a.whiteDesk);return B.position.set(-.04,.92,.18),X.add(B),F(X,.95,.905,.18,.6),k(X,0,.94,0,a.chairBlue),it.add(X),X},dt=(it,tt,D,W,O=4)=>{const z=new Wt;z.position.set(tt,D,W);for(let X=0;X<O;X++){const nt=O-X;for(let V=0;V<nt;V++){const ot=new y(p,a.gold);ot.position.set((V-(nt-1)*.5)*.52,X*.205,0),z.add(ot)}}it.add(z)},yt=(it,tt,D,W,O=4,z=3,X=4)=>{const nt=new Wt;nt.position.set(tt,D,W);for(let V=0;V<X;V++)for(let ot=0;ot<O;ot++)for(let B=0;B<z;B++){const G=new y(_.cashBill,a.cash);G.position.set((B-(z-1)*.5)*.45,V*.138+.065,(ot-(O-1)*.5)*.25),nt.add(G)}it.add(nt)};{const it=b(-96,-100),tt=C(-14.6,-5.8,1.45),D=S(it,-96,1.85,-100,34.4,8.2,24.4,a.wallBank,a.floorMarble,{ceiling:tt});for(const St of[-14.5,-5,4.5,14.5]){const zt=new y(new Mt(.52,.58,8,12),a.marbleTrim);zt.position.set(St,4,11.4),D.add(zt)}const W=new y(new et(19.5,1.35,1.45),a.darkWood);W.position.set(-5.5,.68,4.5),D.add(W);const O=new y(new et(19.9,.15,1.75),a.marbleTrim);O.position.set(-5.5,1.4,4.5),D.add(O);const z=new y(new et(19.2,1.65,.07),a.glass);z.position.set(-5.5,2.26,4.82),D.add(z);for(let St=0;St<4;St++)ht(D,-12.5+St*4.6,2.1,0,a.screenStocks,a.darkWood);for(const St of[-11,-7,-3,1]){const zt=new y(new Mt(.05,.15,1.08,8),a.brass);zt.position.set(St,.54,8.2),D.add(zt)}const X=new y(new Mt(.036,.036,12.2,8),a.velvetRed);X.rotation.z=Math.PI/2,X.position.set(-5,.92,8.2),D.add(X),N(D,-15,9.5,1.2),N(D,2.8,9.5,1.2),R(D,-14.6,-5.8,8.55,0,a.marbleTrim,a.brass,1.45);const nt=new y(new et(11.6,6.4,.8),a.depositWall);nt.position.set(10.2,3.2,-11.4),D.add(nt);const V=new y(new et(.8,6.4,11.2),a.depositWall);V.position.set(4.6,3.2,-6),D.add(V);const ot=new y(new et(.8,6.4,11.2),a.depositWall);ot.position.set(15.8,3.2,-6),D.add(ot);const B=new y(new et(12.2,.65,11.6),a.vaultSteel);B.position.set(10.2,6.5,-6),D.add(B);const G=new y(new Xt(11.2,11),a.floorSteel);G.rotation.x=-Math.PI/2,G.position.set(10.2,.1,-6),D.add(G);const A=new je;A.moveTo(-6,.05),A.lineTo(6,.05),A.lineTo(6,6.5),A.lineTo(-6,6.5),A.closePath();const xt=new Ls;xt.absarc(0,3.05,2.66,0,Math.PI*2,!0),A.holes.push(xt);const ct=new Xe(A,{depth:.8,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2,curveSegments:28});ct.translate(0,0,-.4);const _t=new y(ct,a.vaultSteel);_t.position.set(10.2,0,-.45),D.add(_t);const $=new y(new Ae(2.7,.2,10,28),a.steel);$.position.set(10.2,3.05,-.02),D.add($);const pt=new y(new Mt(.16,.16,3.2,10),a.steel);pt.position.set(7.48,3.05,.06),D.add(pt);for(const St of[1.85,4.25]){const zt=new y(new et(.45,.34,.36),a.vaultSteel);zt.position.set(7.42,St,-.02),D.add(zt)}const rt=new Wt;rt.position.set(7.48,3.05,.06),rt.rotation.y=-1.35;const P=new y(new Mt(2.62,2.62,.72,24),a.steel);P.rotation.x=Math.PI/2,P.position.set(2.62,0,0),rt.add(P);const T=new y(new Ae(2.62,.2,10,24),a.vaultSteel);T.position.set(2.62,0,.36),rt.add(T);for(let St=0;St<8;St++){const zt=St/8*Math.PI*2,bt=new y(new Mt(.11,.11,.55,8),a.steel);bt.rotation.z=zt-Math.PI/2,bt.position.set(2.62+Math.cos(zt)*2.72,Math.sin(zt)*2.72,0),rt.add(bt)}const Y=new y(new Ae(.78,.08,8,18),a.brass);Y.position.set(2.62,0,.46),rt.add(Y);for(let St=0;St<4;St++){const zt=new y(new Mt(.045,.045,1.56,6),a.brass);zt.rotation.z=St/4*Math.PI,zt.position.set(2.62,0,.46),rt.add(zt)}D.add(rt);const st=new y(new et(4.4,1,2.2),a.vaultSteel);st.position.set(8.2,.55,-7.8),D.add(st),dt(D,7.2,1.06,-7.8,5),dt(D,9.2,1.06,-7.8,4);const mt=new y(new et(3.4,.18,2.2),a.woodDesk);mt.position.set(9.8,.19,-4.4),D.add(mt),dt(D,9.8,.28,-4.4,5);const ft=new y(new et(3.8,1,2.2),a.vaultSteel);ft.position.set(13.2,.55,-7.8),D.add(ft),yt(D,12.3,1.06,-7.8,4,3,5),yt(D,14.1,1.06,-7.8,4,3,4);const At=new y(new et(2.6,.18,2),a.woodDesk);At.position.set(13.4,.19,-4.2),D.add(At),yt(D,13.4,.28,-4.2,4,4,5);const Tt=S(it,-96,10.4,-100,34.4,7.2,24.4,a.wallBank,a.floorOak,{floor:tt,railMat:a.brass});w(Tt,0,0,24.4,7.2,Math.PI/2,a.partWarm,2),ht(Tt,-8.5,-4,0,a.screenStocks,a.darkWood),ht(Tt,-8.5,4,Math.PI,a.screenStocks,a.darkWood),K(Tt,9,4.5,0,a.velvetRed),ht(Tt,9,-5.5,0,a.screenStocks,a.darkWood),N(Tt,14.5,-9.2,1.2)}{const it=b(84,24),tt=S(it,84,.12,24,18.8,8.6,18.8,a.wallCafe,a.floorOak),D=new y(new et(13.2,1.25,1.68),a.darkWood);D.position.set(0,.64,-5.8),tt.add(D);const W=new y(new et(13.5,.14,1.92),a.marbleTrim);W.position.set(0,1.32,-5.8),tt.add(W);const O=new y(new Mt(.035,.035,13,8),a.brass);O.rotation.z=Math.PI/2,O.position.set(0,.22,-4.85),tt.add(O);const z=new y(new et(2.2,.94,.88),a.steel);z.position.set(-2.8,1.86,-5.92),tt.add(z);const X=new y(new Mt(.24,.2,.72,10),a.darkMetal);X.position.set(-4.5,1.74,-5.9),tt.add(X);for(const G of[-3.4,-2.8,-2.2]){F(tt,G,1.4,-5.42,.3);const A=new y(new Mt(.025,.025,.34,6),a.darkMetal);A.rotation.x=Math.PI/2,A.position.set(G,1.78,-5.36),tt.add(A)}const nt=new y(new et(3.8,1.15,1.32),a.glass);nt.position.set(2.5,1.96,-5.75),tt.add(nt);const V=[16746680,13929026,6041624,16769638,9167499],ot=new Ae(.145,.062,8,14);for(let G=0;G<10;G++){const A=new y(ot,new gt({color:V[G%V.length],roughness:.3}));A.rotation.x=Math.PI/2,A.position.set(1+G%5*.72,1.54+Math.floor(G/5)*.46,-5.75),tt.add(A)}const B=new y(new Xt(7.8,3.6),a.screenMenu);B.position.set(0,4.7,-9.18),tt.add(B);for(const G of[-4,0,4])H(tt,G,8.6,-5.6,3.2);for(const[G,A]of[[-5.2,.5],[0,.5],[5.2,.5],[-5.2,5.2],[0,5.2],[5.2,5.2]]){const xt=new y(new Mt(1.08,1.08,.08,18),a.woodDesk);xt.position.set(G,.88,A),tt.add(xt);const ct=new y(new Mt(.08,.16,.84,8),a.darkMetal);ct.position.set(G,.46,A),tt.add(ct),F(tt,G-.36,.92,A-.12,.4),F(tt,G+.36,.92,A+.14,2.5),Z(tt,G-1.46,A,-Math.PI/2),Z(tt,G+1.46,A,Math.PI/2)}N(tt,-7.8,-7.6,1.1),N(tt,7.8,-7.6,1.1),N(tt,-7.8,7.6,1)}{const it=b(0,-104),tt=C(9.4,-4.5,1.4),D=S(it,-20,.12,-104,24.4,7.8,26.4,a.wallOffice,a.floorMarble,{ceiling:tt}),W=new y(new et(9,1.25,1.6),a.darkWood);W.position.set(-2,.68,-6.5),D.add(W),K(D,-5.5,6.2,0,a.velvetTeal),K(D,5.5,6.2,0,a.velvetTeal),N(D,-10.2,-10.2,1.2),R(D,9.4,-4.5,8,0,a.marbleTrim,a.steel,1.4);for(let O=1;O<=3;O++){const z=.12+O*8,X=O===3,nt=S(it,-20,z,-104,24.4,7.8,26.4,a.wallOffice,a.floorCarpet,{floor:tt,ceiling:X?null:tt,railMat:a.steel});w(nt,0,2.2,24.4,7.8,0,a.partOffice,-3.5),ht(nt,-6.8,-6.2,0,a.screenCode,a.whiteDesk),ht(nt,1.2,-6.2,0,a.screenStocks,a.whiteDesk),ht(nt,-6.8,7.5,Math.PI,a.screenCode,a.woodDesk),K(nt,4.8,8.2,0,O%2===0?a.velvetRed:a.velvetTeal),N(nt,-10.4,10.6,1.15),X||R(nt,9.4,-4.5,8,0,a.woodDesk,a.steel,1.4)}for(let O=0;O<=3;O++){const z=.12+O*8,X=O===3,nt=S(it,22,z,-104,24.4,7.8,26.4,O===3?a.wallBank:a.wallOffice,a.floorOak,{floor:O>0?tt:null,ceiling:X?null:tt,railMat:O===3?a.brass:a.steel});if(X||R(nt,9.4,-4.5,8,0,a.woodDesk,a.steel,1.4),O<3)w(nt,0,2.2,24.4,7.8,0,a.partOffice,-3),ht(nt,-6.2,-6,0,a.screenStocks,a.whiteDesk),ht(nt,1.5,-6,0,a.screenCode,a.whiteDesk),K(nt,-2.5,7.5,0,a.velvetTeal);else{const V=new y(new et(10.8,.16,4.2),a.darkWood);V.position.set(-2.4,.92,3.2),nt.add(V);const ot=new y(new et(7.2,.88,1.6),a.darkMetal);ot.position.set(-2.4,.48,3.2),nt.add(ot);for(let G=0;G<5;G++)k(nt,-6.4+G*2,.4,Math.PI,a.chairLeather),k(nt,-6.4+G*2,6,0,a.chairLeather),F(nt,-6.4+G*2,1,G%2===0?1.8:4.6,G);const B=new y(new Xt(9.5,4.4),a.screenStocks);B.position.set(-2.4,4.1,-12.9),nt.add(B),N(nt,-10.2,-10.4,1.2)}}}{const it=b(-94,-8),tt=C(-11.4,6.5,1.4);for(let D=0;D<4;D++){const W=4.4+D*8,O=D===3,z=S(it,-94,W,-8,28.4,7.8,28.4,D===0?a.wallDarkLab:a.wallBank,D===0?a.floorCarpet:a.floorOak,{floor:D>0?tt:null,ceiling:O?null:tt,railMat:a.brass});if(O||R(z,-11.4,6.5,8,0,a.darkWood,a.brass,1.4),D===0){for(let V=0;V<3;V++)ht(z,-7.8+V*8.2,-7.2,0,a.screenStocks,a.darkMetal);ht(z,1.2,3,0,a.screenStocks,a.darkMetal),ht(z,9.2,3,0,a.screenStocks,a.darkMetal);const X=new y(new Xt(18,5),a.screenStocks);X.position.set(0,4.6,-13.9),z.add(X);const nt=new y(new et(2.8,1.1,2.8),a.marbleTrim);nt.position.set(4.5,.55,10.6),z.add(nt),dt(z,4.5,1.12,10.6,4)}else w(z,0,0,28.4,7.8,Math.PI/2,a.partWarm,-4.5),ht(z,-6.2,-6,0,a.screenStocks,a.darkWood),ht(z,7.5,-5.5,0,a.screenStocks,a.darkWood),K(z,7.5,6.5,0,a.velvetRed),N(z,12,-11.5,1.15)}}{const it=b(92,-94),tt=C(-13.4,6.4,1.4),D=S(it,92,4.4,-94,32.4,7.8,26.4,a.wallOffice,a.floorTile,{ceiling:tt});for(let X=0;X<3;X++)ht(D,-5.5+X*5.2,4.8,Math.PI,a.screenDispatch,a.woodDesk);const W=new y(new Xt(14.5,4.8),a.screenDispatch);W.position.set(-4,4.3,-12.9),D.add(W);const O=new y(new Xt(7.2,3.6),a.evidenceMat);O.rotation.y=Math.PI/2,O.position.set(-15.9,4.2,-4.2),D.add(O);const z=new y(new et(.35,5.2,11.2),a.vaultSteel);z.position.set(9.5,2.6,-4.5),D.add(z);for(let X=0;X<18;X++){const nt=new y(new Mt(.052,.052,5.2,6),a.steel);nt.position.set(9.5+X%9*.72,2.6,X<9?1.1:-4.5),D.add(nt)}for(const X of[-1.8,-7.2]){const nt=new y(new et(2.4,.55,.92),a.steel);nt.position.set(14.2,.3,X),D.add(nt)}R(D,-13.4,6.4,8,0,a.vaultSteel,a.steel,1.4);for(let X=1;X<=2;X++){const nt=X===2,V=S(it,92,4.4+X*8,-94,32.4,7.8,26.4,a.wallOffice,a.floorCarpet,{floor:tt,ceiling:nt?null:tt,railMat:a.steel});nt||R(V,-13.4,6.4,8,0,a.vaultSteel,a.steel,1.4),w(V,0,0,26.4,7.8,Math.PI/2,a.partOffice,-3.5),ht(V,-6.5,-5.5,0,a.screenDispatch,a.darkWood),ht(V,8.5,-5,0,a.screenDispatch,a.whiteDesk),K(V,8.5,6.2,0,a.velvetTeal),N(V,13.8,-10.5,1.15)}}{const it=b(116,-10),tt=C(13.2,7.5,1.4),D=S(it,116,4.4,-10,32.4,7.8,30.4,a.wallDarkLab,a.floorSteel,{ceiling:tt});for(let X=0;X<8;X++){const nt=-12.2+X*3.5,V=new y(new et(1.65,4.6,1.85),a.darkMetal);V.position.set(nt,2.35,-11.2),D.add(V);const ot=new y(new Xt(1.52,4.35),a.serverFace);ot.position.set(nt,2.35,-10.25),D.add(ot)}for(let X=0;X<3;X++)ht(D,-9+X*8.2,-2,0,a.screenCode,a.whiteDesk);ht(D,-8.5,6.5,0,a.screenCode,a.whiteDesk);const W=new y(new Mt(2.3,2.6,1,18),a.darkMetal);W.position.set(0,.55,11.2),D.add(W);const O=new y(new Ae(2.2,.06,8,22),a.cyanGlow);O.rotation.x=Math.PI/2,O.position.set(0,1.06,11.2),D.add(O);const z=new y(new Ko(1.3,1),new le({color:3007231,wireframe:!0}));z.position.set(0,2.55,11.2),D.add(z),R(D,13.2,7.5,8,0,a.vaultSteel,a.steel,1.4);for(let X=1;X<=3;X++){const nt=X===3,V=S(it,116,4.4+X*8,-10,32.4,7.8,30.4,a.wallDarkLab,a.floorCarpet,{floor:tt,ceiling:nt?null:tt,railMat:a.steel});nt||R(V,13.2,7.5,8,0,a.vaultSteel,a.steel,1.4),w(V,0,-1.5,32.4,7.8,0,a.partDark,-4),ht(V,-8.5,-8.2,0,a.screenCode,a.whiteDesk),ht(V,6.5,-8.2,0,a.screenCode,a.whiteDesk),K(V,-7,8.2,0,a.velvetTeal),ht(V,3,7.2,Math.PI,a.screenStocks,a.whiteDesk),N(V,-13.5,11.8,1.2)}}{const it=b(-94,94),tt=C(-11.2,-7.2,1.45),D=S(it,-94,.15,94,28.4,7.8,26.4,a.wallBank,a.floorHotel,{ceiling:tt}),W=new y(new et(11.8,1.35,1.85),a.darkWood);W.position.set(0,.68,8.8),D.add(W);const O=new y(new et(12.1,.16,2),a.marbleTrim);O.position.set(0,1.4,8.8),D.add(O);for(const V of[-6.5,6.5]){K(D,V,-1.2,0,a.velvetRed);const ot=new y(new Mt(1.25,1.25,.09,18),a.marbleTrim);ot.scale.set(1.2,1,.68),ot.position.set(V,.52,-3.8),D.add(ot);const B=new y(new Mt(.26,.36,.46,10),a.brass);B.position.set(V,.28,-3.8),D.add(B),F(D,V,.57,-3.8,.5)}const z=new y(new Mt(.07,.07,2.4,8),a.brass);z.position.set(0,6.6,1),D.add(z);for(const[V,ot,B]of[[2.6,5.2,8],[1.6,4.5,6]]){const G=new y(new Ae(V,.11,8,20),a.brass);G.rotation.x=Math.PI/2,G.position.set(0,ot,1),D.add(G);for(let A=0;A<B;A++){const xt=A/B*Math.PI*2,ct=new De(new Ie({map:c,transparent:!0,opacity:.62,blending:fe,depthWrite:!1}));ct.scale.set(1.15,1.15,1),ct.position.set(Math.cos(xt)*V,ot+.22,1+Math.sin(xt)*V),D.add(ct)}}N(D,-11.5,9.5,1.25),N(D,11.5,9.5,1.25),R(D,-11.2,-7.2,8,0,a.velvetRed,a.brass,1.45);for(let V=1;V<=3;V++){const ot=V===3,B=S(it,-94,.15+V*8,94,28.4,7.8,26.4,a.wallBank,a.floorOak,{floor:tt,ceiling:ot?null:tt,railMat:a.brass});ot||R(B,-11.2,-7.2,8,0,a.velvetRed,a.brass,1.45),w(B,1.2,0,26.4,7.8,Math.PI/2,a.partWarm,5.5),w(B,7.6,0,12.8,7.8,0,a.partWarm,0),J(B,-4.5,-7.2,0,!1),K(B,-5.2,7.5,0,a.velvetRed),J(B,7.8,-7.2,0,!1),K(B,7.8,7.5,0,a.velvetTeal),N(B,11.8,-10.5,1.1)}const X=b(-128,124),nt=S(X,-128,.15,124,34.4,11.8,28.4,a.wallOffice,a.floorMarble);for(const[V,ot]of[[-9,-6],[9,-6],[-9,6],[9,6]]){const B=new y(new et(5.4,1.4,3.4),a.marbleTrim);B.position.set(V,.75,ot),nt.add(B);const G=new y(new et(4.9,.95,2.8),a.glass);G.position.set(V,1.92,ot),nt.add(G)}N(nt,0,0,1.45),N(nt,-4.8,0,1.25),N(nt,4.8,0,1.25)}{const it=b(20,116),tt=C(-12.4,-6.5,1.4),D=S(it,20,.15,116,30.4,7.8,24.4,a.wallOffice,a.floorTile,{ceiling:tt}),W=new y(new et(8.6,1.25,2.2),a.whiteDesk);W.position.set(2,.65,-7.8),D.add(W),ht(D,.1,-6.2,Math.PI,a.screenEcg,a.whiteDesk),ht(D,3.9,-6.2,Math.PI,a.screenEcg,a.whiteDesk);for(const[V,ot]of[[-9.5,3.5],[-2.5,3.5],[4.5,3.5],[10.8,3.5],[-4.5,8.8],[6.5,8.8]]){J(D,V,ot,0,!0);const B=new y(new Mt(.025,.04,2.2,6),a.steel);B.position.set(V-1.15,1.15,ot-1),D.add(B);const G=new y(new Mt(.04,.06,1.6,6),a.steel);G.position.set(V+1.22,.85,ot-.9),D.add(G);const A=new y(new et(.74,.52,.26),a.whiteDesk);A.position.set(V+1.22,1.72,ot-.9),D.add(A);const xt=new y(new Xt(.64,.42),a.screenEcg);xt.position.set(V+1.22,1.72,ot-.76),D.add(xt)}R(D,-12.4,-6.5,8,0,a.whiteDesk,a.steel,1.4);for(let V=1;V<=2;V++){const ot=V===2,B=S(it,20,.15+V*8,116,30.4,7.8,24.4,a.wallOffice,a.floorTile,{floor:tt,ceiling:ot?null:tt,railMat:a.steel});ot||R(B,-12.4,-6.5,8,0,a.whiteDesk,a.steel,1.4),w(B,0,1.8,30.4,7.8,0,a.partOffice,4.5),J(B,-2.5,-6.8,0,!0),J(B,8.5,-6.8,0,!0),J(B,-7.5,7.5,Math.PI,!0),J(B,7.5,7.5,Math.PI,!0)}const O=b(-20,96),z=S(O,-20,.15,96,32.4,10.5,24.4,a.wallBank,a.floorMarble),X=new y(new et(15.5,1.15,3.4),a.darkWood);X.position.set(0,.6,8.2),z.add(X);const nt=new y(new et(1.25,1.38,1),a.darkWood);nt.position.set(0,.72,3.2),z.add(nt);for(let V=0;V<5;V++){const ot=new y(new et(16.4,.88,.92),a.woodDesk);ot.position.set(0,.48,-1.2-V*2.1),z.add(ot)}N(z,-12.5,8.5,1.3),N(z,12.5,8.5,1.3)}{const it=b(92,94),tt=["7KTR-492","4XLP-219","9BZV-604","2NQR-775","8WJM-130","6HDS-948","3PKV-517","5GCT-821","1VFR-362","4YBN-905","7MZX-284","9CWD-613"],D=92,W=94;let O=0;const z=(X,nt,V,ot)=>{const B=new y(new et(2.6,.18,2),a.vaultSteel);B.position.set(D+18.2-.1,nt-.05,W+V),X.add(B);const G=D+18.2-.1,A=W+V,xt=new Mt(.026,.026,.96,6),ct=($,pt,rt,P,T)=>{const Y=rt-$,st=P-pt,mt=Math.hypot(Y,st),ft=Math.atan2(Y,st);for(const[At,Tt]of[[.94,.032],[.48,.02]]){const St=new y(new Mt(Tt,Tt,mt+.05,8),a.steel);St.rotation.x=Math.PI/2,St.rotation.z=-ft,St.position.set(($+rt)*.5,nt+At,(pt+P)*.5),X.add(St)}for(let At=0;At<=T;At++){const Tt=At/T,St=new y(xt,a.steel);St.position.set($+Y*Tt,nt+.48,pt+st*Tt),X.add(St)}};ct(G+1.24,A-.94,G+1.24,A+.94,2);const _t=ot?A-.94:A+.94;ct(G-1.24,_t,G+1.24,_t,2)};for(let X=0;X<4;X++){const nt=X*3.6+.72;for(let V=0;V<3;V++){const ot=zs[(O*9+3)%zs.length],B=Pa(ot,tt[O%tt.length]);B.position.set(D-7.8+V*7.8,nt,W+(X%2===0?-7:7)),B.rotation.y=X%2===0?0:Math.PI,it.add(B),O++}if(X<3){const V=new Wt;V.position.set(D+18.2,nt,W),R(V,0,0,3.6,X%2===0?0:Math.PI,a.vaultSteel,a.steel,1.65),it.add(V),X===0&&z(it,nt,3.45,!1),z(it,nt+3.6,X%2===0?-3.45:3.45,X%2===0)}}}{const it=[[-96,-100],[-20,-104],[22,-104],[-94,-8],[92,-94],[116,-10],[84,24],[-94,94],[-128,124],[20,116],[-20,96]];let tt=0;for(const D of t){if(it.some(([xt,ct])=>Math.hypot(D.x-xt,D.z-ct)<5))continue;const W=b(D.x,D.z),O=Math.max(13,D.w-1.4),z=Math.max(13,D.d-1.4),X=7.8,nt=D.isOuter?.15:4.35,V=Math.max(8,D.h-nt),ot=Math.max(1,Math.min(3,Math.floor(V/8))),B=O*.5-2.3,G=-z*.5+4.8,A=ot>1?C(B,G,1.12):null;for(let xt=0;xt<ot;xt++){const ct=xt===ot-1,_t=(tt+xt)%3,$=_t===0?a.wallOffice:a.wallBank,pt=_t===0?a.floorCarpet:a.floorOak,rt=S(W,D.x,nt+xt*8,D.z,O,X,z,$,pt,A?{floor:xt>0?A:null,ceiling:ct?null:A,railMat:a.steel}:null);if(w(rt,0,2.4,O,X,0,_t===0?a.partOffice:a.partWarm,-1.5),!ct&&ot>1&&R(rt,B,G,8,0,a.woodDesk,a.steel,1.12),_t===0)ht(rt,-4,-3.5,0,a.screenCode,a.whiteDesk),ht(rt,-4.2,5.6,Math.PI,a.screenStocks,a.woodDesk),N(rt,-O*.38,-z*.36,1.05);else if(_t===1)J(rt,-3.2,-z*.28,0,!1),K(rt,-2,5.6,0,a.velvetTeal),N(rt,-O*.38,z*.34,1.05);else{K(rt,-2,5.6,0,a.velvetRed);const P=new y(new Mt(1.05,1.05,.08,16),a.woodDesk);P.position.set(-3.2,.86,-3.4),rt.add(P);const T=new y(new Mt(.08,.14,.82,8),a.darkMetal);T.position.set(-3.2,.45,-3.4),rt.add(T),F(rt,-3.2,.9,-3.4,.5),Z(rt,-4.6,-3.4,-Math.PI/2),Z(rt,-1.8,-3.4,Math.PI/2)}}tt++}}return s.add(e),e}const Go=108,bo=14.8,Sx=8.4,bs=0,Ts=3,Je=[-162,-54,54,162];function $n(s){return(s-1.5)*Go}function bx(s){return _e.clamp(Math.round(s/Go+1.5),bs,Ts)}const Tx=[{bx:0,bz:0,label:"FOUNTAIN",color:"#2de2ff",isFountain:!0},{bx:-108,bz:-108,label:"NAT BANK",color:"#ffd24d"},{bx:0,bz:-108,label:"OFFICES",color:"#78b8ff"},{bx:108,bz:-108,label:"POLICE HQ",color:"#ff4d6d"},{bx:-108,bz:0,label:"METRO BANK",color:"#ffd24d"},{bx:108,bz:0,label:"TECH HUB",color:"#44ffd2"},{bx:-108,bz:108,label:"HOTEL",color:"#ff8fab"},{bx:0,bz:108,label:"HOSPITAL",color:"#ff595e"},{bx:108,bz:108,label:"WORK LOFTS",color:"#c4b5fd"}];class Ex{constructor(t){this.scene=t,this._dummy=new Ne,this.stockTickerTex=null,this.fountainWaterTex=null,this.fountainClock=0,this.extraInteriorBuildings=[],this._initMaterials(),this._buildRoadNetwork(),this._buildCentralFountainPlaza(),this._buildLandmarkDistricts(),this._buildOuterSkylineBackdrop(),this.interiors=null}setInteriorsVisible(t){t&&!this.interiors&&(this.interiors=yx(this.scene,this.extraInteriorBuildings)),this.interiors&&(this.interiors.visible=!!t)}updateInteriors(t,e){if(!this.interiors||!this.interiors.visible)return;const n=18225;for(const i of this.interiors.children){const o=i.userData.cx??i.position.x,r=i.userData.cz??i.position.z,c=o-t,l=r-e;i.visible=c*c+l*l<=n}}_initMaterials(){this.roadMaps=kg();for(const n of[this.roadMaps.map,this.roadMaps.bumpMap,this.roadMaps.roughnessMap])n.repeat.set(1,6.2);this.roadMat=new gt({map:this.roadMaps.map,bumpMap:this.roadMaps.bumpMap,bumpScale:.08,roughnessMap:this.roadMaps.roughnessMap,roughness:.92,metalness:.14}),this.interMat=new gt({map:this._createIntersectionTexture(),roughness:.68,metalness:.12}),this.sidewalkTex=Xg(),this.sidewalkTex.repeat.set(6,6),this.sidewalkMat=new gt({map:this.sidewalkTex,roughness:.86,metalness:.05}),this.concreteTex=Vg(),this.concreteTex.repeat.set(8,1),this.concreteMat=new gt({map:this.concreteTex,roughness:.88,metalness:.05}),this.marbleTex=Mh("#ded8cc"),this.marbleMat=new gt({map:this.marbleTex,bumpMap:this.marbleTex,bumpScale:.06,roughness:.38,metalness:.08}),this.darkMarbleMat=new gt({color:3422016,roughness:.3,metalness:.25}),this.civicStoneTex=jg(),this.civicStoneMat=new gt({map:this.civicStoneTex,bumpMap:this.marbleTex,bumpScale:.05,roughness:.52,metalness:.06}),this.hospitalTex=Jg(),this.hospitalMat=new gt({map:this.hospitalTex,roughness:.32,metalness:.22}),this.cafeAwningMat=new gt({map:Qg(),roughness:.72}),this.plazaStoneTex=cx(),this.plazaStoneMat=new gt({map:this.plazaStoneTex,bumpMap:this.plazaStoneTex,bumpScale:.06,roughness:.76,metalness:.06});const t=Zg();this.grassMat=new gt({map:t.map,bumpMap:t.bumpMap,bumpScale:.14,roughness:.94}),this.hedgeMat=new gt({map:_h(),roughness:.9}),this.oakBarkMat=new gt({map:Bo(!1),roughness:.95,metalness:.02}),this.palmBarkMat=new gt({map:Bo(!0),roughness:.92,metalness:.02}),this.leafCanopyMat=new gt({map:$g(),alphaTest:.36,roughness:.82,side:Pe}),this.palmFrondMat=new gt({map:Hg(),alphaTest:.34,roughness:.72,side:Pe}),this.woodMat=new gt({map:xh(),roughness:.78}),this.bronzeMat=new Ye({color:10385980,roughness:.26,metalness:.88,clearcoat:.6}),this.shadowPlaneMat=new le({map:vh(),transparent:!0,opacity:.55,depthWrite:!1}),this.waterMistTex=Kg(),this.goldMat=new Ye({color:15120446,roughness:.18,metalness:.92,clearcoat:.8}),this.steelMat=new gt({color:5660786,roughness:.36,metalness:.8}),this.darkMat=new gt({color:1448482,roughness:.45,metalness:.5}),this.whiteMat=new gt({color:15397112,roughness:.45,metalness:.12}),this.glassMat=new Ye({color:1717588,roughness:.06,metalness:.68,clearcoat:1,reflectivity:1}),this.warmWindowMat=new gt({color:16770216,emissive:16758868,emissiveIntensity:.9,roughness:.2}),this.bulbMat=new le({color:16770224}),this.greenLampMat=new le({color:2293640}),this.redLampMat=new le({color:16720435}),this.cyanAccentMat=new le({color:58879}),this.palmFrondGeo=new Xt(2.15,4.3,3,6),this.palmFrondGeo.translate(0,2.15,0);const e=this.palmFrondGeo.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),r=e.getY(n)/4.3;e.setZ(n,Math.sin(r*Math.PI*.85)*.96-r*r*1.48-Math.abs(i)*.14)}this.palmFrondGeo.computeVertexNormals(),this.leafCardGeo=new Xt(1,1),this.amberGlowTex=Zi("rgba(255,186,62,1)","rgba(255,186,62,0)"),this.poolMat=new le({map:this.amberGlowTex,transparent:!0,opacity:.14,blending:fe,depthWrite:!1}),this.facadeTexs=qg(),this.facadeMats=this.facadeTexs.map((n,i)=>new gt({map:n,roughness:i<2?.18:.72,metalness:i<2?.74:.1}))}_createIntersectionTexture(){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");n.fillStyle="#22262e",n.fillRect(0,0,512,512);let i=1337;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let c=0;c<12e3;c++){const l=26+Math.floor(o()*32);n.fillStyle=`rgb(${l}, ${l+2}, ${l+5})`,n.fillRect(Math.floor(o()*512),Math.floor(o()*512),2,2)}n.fillStyle="rgba(232, 237, 245, 0.88)";for(let c=68;c<444;c+=40)n.fillRect(c,14,20,42),n.fillRect(c,456,20,42),n.fillRect(14,c,42,20),n.fillRect(456,c,42,20);n.fillStyle="rgba(240, 244, 250, 0.72)",n.fillRect(62,62,388,5),n.fillRect(62,445,388,5),n.fillRect(62,62,5,388),n.fillRect(445,62,5,388);const r=new Zt(e);return r.colorSpace=Ot,r.anisotropy=4,r}_addSign(t,e,n,i,o,r,c,l,a=0,h="#101828",u="#ffcf48",f="#ffffff"){const p=rx(e,n,h,u,f),g=new gt({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:.42,roughness:.3}),x=new y(new et(i+.35,o+.35,.25),this.darkMat);x.position.set(r,c,l),x.rotation.y=a,t.add(x);const m=new y(new Xt(i,o),g);return m.position.set(0,0,.14),x.add(m),x}_buildRoadNetwork(){const t=new y(new Xt(900,900),new gt({color:1909033,roughness:.94}));t.rotation.x=-Math.PI/2,t.position.y=-.05,t.receiveShadow=!0,this.scene.add(t);const e=Go-bo,n=new Xt(bo,e);n.rotateX(-Math.PI/2);const i=new Xt(bo+.4,bo+.4);i.rotateX(-Math.PI/2);const o=Go-Sx*2-2,r=new je;r.moveTo(-.34,0),r.lineTo(.34,0),r.lineTo(.24,.34),r.lineTo(.14,.94),r.lineTo(-.14,.94),r.lineTo(-.24,.34),r.closePath();const c=new Xe(r,{depth:o,bevelEnabled:!1});c.translate(0,0,-o*.5);const l=new Mt(.1,.15,8,6),a=new et(2.6,.12,.14),h=new et(.54,.08,.24),u=new Xt(8.2,10.5);u.rotateX(-Math.PI/2);const f=new et(.42,1,.36),p=new et(.2,.2,.4),g=(w,R,N,F=!1)=>{const H=new Bc(w,R,N);return H.count=0,H.frustumCulled=!1,H.receiveShadow=F,this.scene.add(H),H},x=g(n,this.roadMat,24,!0),m=g(i,this.interMat,16,!0),d=g(c,this.concreteMat,64,!1),v=g(l,this.steelMat,140,!1),M=g(a,this.steelMat,140,!1),_=g(h,this.bulbMat,120,!1),b=g(u,this.poolMat,120,!1),E=g(f,this.darkMat,32,!1),C=g(p,this.greenLampMat,32,!1),L=(w,R,N,F,H=0,Z=0,k=0,K=1,J=1,ht=1)=>{w.count>=w.instanceMatrix.count||(this._dummy.position.set(R,N,F),this._dummy.rotation.set(H,Z,k),this._dummy.scale.set(K,J,ht),this._dummy.updateMatrix(),w.setMatrixAt(w.count++,this._dummy.matrix))};for(let w=0;w<=3;w++)for(let R=0;R<=3;R++){const N=Je[w],F=Je[R];L(m,N,.01,F);for(const[H,Z]of[[-8.3,-8.3],[8.3,8.3]])L(v,N+H,3.1,F+Z,0,0,0,1,.78,1),L(M,N+H-Math.sign(H)*1.4,5.9,F+Z),L(E,N+H-Math.sign(H)*2.5,5.5,F+Z),L(C,N+H-Math.sign(H)*2.5,5.25,F+Z)}for(let w=0;w<=3;w++){const R=Je[w];for(let N=0;N<3;N++){const F=(Je[N]+Je[N+1])*.5;L(x,R,0,F);for(const H of[-1,1]){L(d,R+H*7.72,0,F);for(const Z of[-26,26])L(v,R+H*8.45,4,F+Z),L(M,R+H*7.15,7.95,F+Z),L(_,R+H*5.95,7.86,F+Z),L(b,R+H*5.6,.025,F+Z)}}}for(let w=0;w<=3;w++){const R=Je[w];for(let N=0;N<3;N++){const F=(Je[N]+Je[N+1])*.5;L(x,F,0,R,0,Math.PI*.5,0);for(const H of[-1,1]){L(d,F,0,R+H*7.72,0,Math.PI*.5,0);for(const Z of[-26,26])L(v,F+Z,4,R+H*8.45),L(M,F+Z,7.95,R+H*7.15,0,Math.PI*.5,0),L(_,F+Z,7.86,R+H*5.95,0,Math.PI*.5,0),L(b,F+Z,.025,R+H*5.6)}}}const S=new et(15.6,1,.8);for(let w=0;w<=3;w++){const R=Je[w];for(const N of[-170.5,170.5]){const F=new y(S,this.concreteMat);F.position.set(R,.5,N),this.scene.add(F)}for(const N of[-170.5,170.5]){const F=new y(S,this.concreteMat);F.rotation.y=Math.PI*.5,F.position.set(N,.5,R),this.scene.add(F)}}for(const w of[x,m,d,v,M,_,b,E,C])w.instanceMatrix.needsUpdate=!0}_createHyperOakTree(t=1){const e=new Wt,n=new y(new Xt(5.6,5.6),this.shadowPlaneMat);n.rotation.x=-Math.PI/2,n.position.y=.03,e.add(n);const i=new y(new Mt(.18,.38,4.4,9),this.oakBarkMat);i.position.y=2.2,e.add(i);const o=[[-.85,4.1,.35,.52,.32],[.88,4.2,-.35,-.5,-.34],[.15,4.5,.82,.14,-.52],[-.25,4.4,-.8,-.18,.48]];for(const[c,l,a,h,u]of o){const f=new y(new Mt(.07,.14,2.3,6),this.oakBarkMat);f.position.set(c*.55,l-.55,a*.55),f.rotation.set(u,0,h),e.add(f)}const r=[[0,5.7,0,4.8],[-1.6,4.9,.65,3.6],[1.6,5,-.55,3.7],[.3,5.1,1.5,3.4],[-.35,5.15,-1.45,3.4],[.1,6.9,.1,3.3]];for(const[c,l,a,h]of r)for(let u=0;u<3;u++){const f=new y(this.leafCardGeo,this.leafCanopyMat);f.scale.set(h,h,1),f.position.set(c,l,a),f.rotation.set((u-1)*.32,u/3*Math.PI+c*.4,(u-1)*.2),e.add(f)}return e.scale.setScalar(t),e}_createHyperPalmTree(t=10.5){const e=new Wt,n=.75,i=new Se([new U(0,0,0),new U(n*.35,t*.42,.2),new U(n,t,.35)]),o=new y(new Me(i,10,.22,7,!1),this.palmBarkMat);e.add(o);const r=new Wt;r.position.set(n,t,.35);for(let c=0;c<10;c++){const l=new y(this.palmFrondGeo,this.palmFrondMat);l.rotation.y=c/10*Math.PI*2,l.rotation.x=.56+c%3*.22,r.add(l)}return e.add(r),e}_createParkBench(){const t=new Wt,e=new y(new et(2.2,.08,.56),this.woodMat);e.position.set(0,.52,0),t.add(e);const n=new y(new et(2.2,.42,.07),this.woodMat);n.position.set(0,.8,-.26),n.rotation.x=-.18,t.add(n);for(const i of[-.95,.95]){const o=new y(new et(.1,.52,.58),this.darkMat);o.position.set(i,.26,0),t.add(o)}return t}_buildCentralFountainPlaza(){const t=new Wt;t.position.set(0,.04,0);const e=new y(new Xt(93.2,93.2),this.plazaStoneMat);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,t.add(e);const n=new gt({color:3883084,bumpMap:this.plazaStoneTex,bumpScale:.05,roughness:.72,metalness:.08}),i=new y(new ji(22,29.6,56),n);i.rotation.x=-Math.PI/2,i.position.y=.025,i.receiveShadow=!0,t.add(i);const o=new y(new ji(21.6,22.05,56),this.marbleMat);o.rotation.x=-Math.PI/2,o.position.y=.032,t.add(o);const r=new y(new ji(29.55,30.05,56),this.marbleMat);r.rotation.x=-Math.PI/2,r.position.y=.032,t.add(r);for(const[N,F]of[[-34.2,-34.2],[34.2,-34.2],[-34.2,34.2],[34.2,34.2]]){const H=new y(new et(21.2,.34,21.2),this.marbleMat);H.position.set(N,.14,F),t.add(H);const Z=new y(new et(19.8,.36,19.8),this.grassMat);Z.position.set(N,.18,F),Z.receiveShadow=!0,t.add(Z);const k=N>0?-9.6:9.6,K=F>0?-9.6:9.6,J=new y(new et(.92,.82,16),this.hedgeMat);J.position.set(N+k,.72,F),t.add(J);const ht=new y(new et(16,.82,.92),this.hedgeMat);ht.position.set(N,.72,F+K),t.add(ht);for(const[yt,it,tt]of[[-4.8,-4.6,1.12],[4.8,4.6,1.02],[-4.6,4.8,.94]]){const D=this._createHyperOakTree(tt);D.position.set(N+yt,.36,F+it),t.add(D)}const dt=this._createHyperPalmTree(11);dt.position.set(N+(N>0?7.2:-7.2),.36,F+(F>0?7.2:-7.2)),dt.rotation.y=Math.atan2(N,F),t.add(dt)}const c=new y(new Mt(18.8,19.6,.46,32),this.marbleMat);c.position.y=.23,t.add(c);const l=new y(new Ae(17.6,.98,12,32),this.marbleMat);l.rotation.x=Math.PI/2,l.position.y=1.08,t.add(l);const a=new y(new Mt(18,18.5,1.04,32),this.marbleMat);a.position.y=.56,t.add(a),this.fountainWaterTex=lx();const h=new Ye({map:this.fountainWaterTex,color:3925247,emissive:743544,emissiveIntensity:.65,roughness:.06,metalness:.16,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.92}),u=new y(new Mt(17.2,17.2,.2,32),h);u.position.y=1.16,t.add(u);const f=new le({color:13629695,transparent:!0,opacity:.36,side:Pe,blending:fe,depthWrite:!1}),p=new y(new Mt(2.6,3.6,3.2,16),this.marbleMat);p.position.y=2.6,t.add(p);const g=new y(new Mt(8.2,3.2,1.2,24),this.marbleMat);g.position.y=4.4,t.add(g);const x=new y(new Mt(7.7,7.7,.15,24),h);x.position.y=4.98,t.add(x);const m=new y(new Mt(8.15,8.65,3.8,24,1,!0),f);m.position.y=3.05,t.add(m);const d=new y(new Mt(1.5,2.1,3,14),this.marbleMat);d.position.y=6.2,t.add(d);const v=new y(new Mt(4.4,1.8,.95,20),this.marbleMat);v.position.y=7.9,t.add(v);const M=new y(new Mt(4,4,.15,20),h);M.position.y=8.36,t.add(M);const _=new y(new Mt(4.35,4.75,3.3,20,1,!0),f);_.position.y=6.65,t.add(_);const b=new y(new Mt(.65,1.15,2.5,14),this.marbleMat);b.position.y=9.45,t.add(b);const E=[new vt(0,0),new vt(.85,.12),new vt(.55,.42),new vt(1.05,1.05),new vt(.92,1.62),new vt(.38,2.05),new vt(.52,2.38),new vt(.14,2.85),new vt(0,3.15)],C=new y(new ls(E,18),this.bronzeMat);C.position.y=10.6,t.add(C);const L=new le({color:14220031,transparent:!0,opacity:.56,blending:fe,depthWrite:!1}),S=new le({map:this.waterMistTex,transparent:!0,opacity:.52,blending:fe,depthWrite:!1});for(let N=0;N<16;N++){const F=N/16*Math.PI*2,H=Math.cos(F),Z=Math.sin(F),k=new Se([new U(H*14.5,1.25,Z*14.5),new U(H*10.2,6.5,Z*10.2),new U(H*5.8,4.9,Z*5.8)]);t.add(new y(new Me(k,14,.13,6,!1),L));const K=new y(new Xt(2.6,2.6),S);K.rotation.x=-Math.PI/2,K.position.set(H*14.5,1.28,Z*14.5),t.add(K)}const w=new Fs(3728639,44,52,1.4);w.position.set(0,6.8,0),t.add(w),this.fountainMistSprites=[];const R=44;for(let N=0;N<R;N++){const F=N<18,H=new Ie({map:this.waterMistTex,transparent:!0,opacity:.65,blending:fe,depthWrite:!1}),Z=new De(H);t.add(Z),this.fountainMistSprites.push({sprite:Z,isCenter:F,angle:N/(F?18:26)*Math.PI*2+Math.random()*.4,phase:Math.random(),speed:F?.58+Math.random()*.32:.44+Math.random()*.28})}for(let N=0;N<8;N++){const F=N/8*Math.PI*2+Math.PI/8,H=Math.cos(F)*21,Z=Math.sin(F)*21,k=new y(new Mt(.1,.16,4.6,8),this.darkMat);k.position.set(H,2.3,Z),t.add(k);const K=new y(new Ge(.36,8,8),this.bulbMat);K.position.set(H,4.75,Z),t.add(K);const J=new De(new Ie({map:this.amberGlowTex,transparent:!0,opacity:.65,blending:fe,depthWrite:!1}));J.scale.set(2.8,2.8,1),J.position.set(H,4.75,Z),t.add(J);const ht=F+Math.PI/8,dt=this._createParkBench();dt.position.set(Math.cos(ht)*20.6,0,Math.sin(ht)*20.6),dt.rotation.y=Math.atan2(-Math.cos(ht),-Math.sin(ht)),t.add(dt)}this.scene.add(t)}_addExteriorDoor(t,e,n,i,o=0,r=4.2,c=3.3,l=null){const a=l||this.steelMat,h=new Wt;h.position.set(e,n,i),h.rotation.y=o;const u=new y(new et(r+.5,c+.35,.36),a);u.position.y=c*.5,h.add(u);const f=new y(new Xt(r,c-.15),this.warmWindowMat);f.position.set(0,c*.5,.2),h.add(f);const p=new y(new et(.1,c-.1,.1),this.darkMat);p.position.set(0,c*.5,.21),h.add(p);for(const x of[-.26,.26]){const m=new y(new et(.06,.72,.12),this.goldMat);m.position.set(x,c*.46,.24),h.add(m)}const g=new y(new et(r+1.1,.22,1.35),a);return g.position.set(0,c+.18,.65),h.add(g),t.add(h),h}_buildLandmarkDistricts(){const t=(i,o)=>{const r=new Wt;r.position.set(i,.04,o);const c=new y(new Xt(93.2,93.2),this.sidewalkMat);return c.rotation.x=-Math.PI/2,c.receiveShadow=!0,r.add(c),this.scene.add(r),r},e=(i,o,r,c=!1,l=!1)=>{const a=new et(i,o,r),h=a.getIndex().array,u=[];for(let f=0;f<6;f++){if(f===2&&c||f===3&&l)continue;const p=f*6;for(let g=0;g<6;g++)u.push(h[p+g])}return a.setIndex(u),a.clearGroups(),a},n=(i,o,r,c,l,a,h=0,u=!0)=>{this.extraInteriorBuildings.push({x:i.position.x+o,z:i.position.z+r,w:c,d:a,h:l,isOuter:!1});const f=h<2,p=Math.min(4.2,l*.2),g=c*1.04,x=a*1.04,m=new y(e(g,p,x,!0,!1),this.darkMarbleMat);m.position.set(o,p*.5,r),i.add(m);const d=Math.max(.25,(g-c)*.5+.06),v=Math.max(.25,(x-a)*.5+.06);for(const w of[-1,1]){const R=new y(new et(g,.14,v),this.darkMarbleMat);R.position.set(o,p-.07,r+w*(x*.5-v*.5)),i.add(R)}for(const w of[-1,1]){const R=new y(new et(d,.14,a),this.darkMarbleMat);R.position.set(o+w*(g*.5-d*.5),p-.07,r),i.add(R)}const M=Math.abs(r)>=Math.abs(o)?r>=0?"s":"n":o>=0?"e":"w",_=c*.52,b=a*.52;M==="s"?this._addExteriorDoor(i,o,0,r+b+.08,0,4.4,Math.min(3.3,p-.35)):M==="n"?this._addExteriorDoor(i,o,0,r-b-.08,Math.PI,4.4,Math.min(3.3,p-.35)):M==="e"?this._addExteriorDoor(i,o+_+.08,0,r,Math.PI/2,4.4,Math.min(3.3,p-.35)):this._addExteriorDoor(i,o-_-.08,0,r,-Math.PI/2,4.4,Math.min(3.3,p-.35));const E=new y(e(c,l-p,a,!1,!0),this.facadeMats[h]);E.position.set(o,p+(l-p)*.5,r),i.add(E);const C=new y(new et(c*1.05,.6,a*1.05),f?this.steelMat:this.marbleMat);C.position.set(o,l+.2,r),i.add(C);let L=l+.5;if(u&&l>24){const R=new y(new et(c*.72,6.5,a*.72),this.facadeMats[h]);R.position.set(o,L+3.25,r),i.add(R),L+=6.5}const S=new y(new et(c*.38,2.2,a*.38),this.darkMat);return S.position.set(o,L+1.1,r),i.add(S),L};{const i=t(-108,-108),o=new y(new et(44,1.8,36),this.marbleMat);o.position.set(12,.9,12),i.add(o);const r=new y(new et(36,17,26),this.civicStoneMat);r.position.set(12,10.3,8),i.add(r),this._addExteriorDoor(i,12,1.8,21.05,0,5.2,5.6,this.bronzeMat);for(let g=0;g<6;g++){const x=-3+g*6,m=new y(new Mt(.75,.88,15.5,12),this.marbleMat);m.position.set(x,9.6,26.2),i.add(m);const d=new y(new et(2.1,.9,2.1),this.marbleMat);d.position.set(x,17.5,26.2),i.add(d)}const c=new y(new et(38,2.4,31),this.marbleMat);c.position.set(12,19.2,13),i.add(c);const l=new je;l.moveTo(-19.4,0),l.lineTo(19.4,0),l.lineTo(0,6.4),l.closePath();const a=new Xe(l,{depth:3.8,bevelEnabled:!0,bevelThickness:.28,bevelSize:.24,bevelSegments:2}),h=new y(a,this.marbleMat);h.position.set(12,20.4,24.4),i.add(h);const u=new je;u.moveTo(-15.5,.55),u.lineTo(15.5,.55),u.lineTo(0,5.1),u.closePath();const f=new y(new Jo(u),this.darkMarbleMat);f.position.set(12,20.4,28.52),i.add(f);const p=new y(new Ge(8.5,18,12,0,Math.PI*2,0,Math.PI*.5),this.goldMat);p.position.set(12,20.3,8),i.add(p),this._addSign(i,"FIRST NATIONAL BANK","FEDERAL RESERVE VAULT",18,4.4,12,20,29,0,"#102418","#ffd24d"),this._addSign(i,"FIRST NATIONAL BANK","EST. 1924",16,4,31.4,16.5,12,Math.PI/2,"#102418","#ffd24d"),n(i,-24,-18,26,34,28,0),n(i,-24,20,22,20,22,2,!1);for(const[g,x]of[[36,34],[-10,36]]){const m=new y(new et(3.4,.65,3.4),this.marbleMat);m.position.set(g,.32,x),i.add(m);const d=this._createHyperOakTree(.92);d.position.set(g,.62,x),i.add(d)}}{const i=t(0,-108),o=n(i,-20,4,26,46,28,0,!0);n(i,22,4,26,38,28,1,!0);const r=new y(new et(16,4.2,6.5),this.glassMat);r.position.set(1,22,4),i.add(r);const c=new y(new et(16.04,.45,7),this.cyanAccentMat);c.position.set(1,19.9,4),i.add(c);const l=new y(new Xt(14,14),new gt({map:hx(),roughness:.7}));l.rotation.x=-Math.PI/2,l.position.set(-20,o+2.3,4),i.add(l),this._addSign(i,"APEX CORP","CORPORATE WORK TOWERS",18,4.6,1,26.5,8.2,0,"#0a182e","#00e5ff"),this._addSign(i,"WORLD TRADE OFFICES","EXECUTIVE CENTER",16,4,22,16,18.6,0,"#0e1726","#ffd24d"),n(i,0,-28,52,26,20,3,!1)}{const i=t(108,-108);n(i,-16,14,34,28,28,0,!0),this._addSign(i,"METRO POLICE HQ","HIGHWAY PATROL PRECINCT 01",18,4.8,-16,16.5,28.6,0,"#0c1c3b","#3b9eff"),this._addSign(i,"POLICE HQ","DISPATCH CENTER",15,4.2,-33.6,16.5,14,-Math.PI/2,"#0c1c3b","#ff3b5c");const o=new y(new Mt(.18,.85,22,6),this.steelMat);o.position.set(-16,44,14),i.add(o);const r=new y(new Ge(.65,8,8),this.redLampMat);r.position.set(-16,55.2,14),i.add(r),n(i,22,-16,28,34,32,3,!0),n(i,-18,-24,26,22,20,2,!1)}{const i=t(-108,0);n(i,14,-8,30,50,30,1,!0),this.stockTickerTex=ax();const o=new le({map:this.stockTickerTex}),r=new y(new Xt(31.6,3),o);r.rotation.y=Math.PI/2,r.position.set(29.8,7.2,-8),i.add(r);const c=new y(new Xt(31.6,3),o);c.position.set(14,7.2,7.8),i.add(c),this._addSign(i,"METRO BANK","GLOBAL INVESTMENT TOWER",18,4.8,29.8,17,-8,Math.PI/2,"#0b101d","#ffd24d"),this._addSign(i,"STOCK EXCHANGE","WALL PLAZA",15,3.8,14,15,7.8,0,"#0b101d","#24ff88"),n(i,-22,18,28,24,28,2,!1),n(i,-22,-22,26,32,26,0,!0),n(i,18,26,24,18,22,3,!1)}{const i=t(108,0);n(i,8,-10,34,42,32,0,!0);for(const a of[12,24,36]){for(const h of[-1,1]){const u=new y(new et(34.6,.45,.32),this.cyanAccentMat);u.position.set(8,a,-10+h*16.16),i.add(u)}for(const h of[-1,1]){const u=new y(new et(.32,.45,32.6),this.cyanAccentMat);u.position.set(8+h*17.16,a,-10),i.add(u)}}this._addSign(i,"TECH HUB","INNOVATION WORK CAMPUS",18,4.6,-9.4,18,-10,-Math.PI/2,"#081b26","#00e5ff");const o=new y(new et(20,9.5,20),this.facadeMats[2]);o.position.set(-24,4.75,24),i.add(o);const r=new y(new et(21.4,.45,3.6),this.cafeAwningMat);r.position.set(-24,4.3,34.8),r.rotation.x=.28,i.add(r);const c=new y(new Xt(16,3.2),this.warmWindowMat);c.position.set(-24,2.2,34.08),i.add(c),this._addExteriorDoor(i,-24,0,34.18,0,3.4,3,this.woodMat),this._addExteriorDoor(i,-34.15,0,24,-Math.PI/2,3.4,3,this.woodMat),this._addSign(i,"24H COFFEE","METRO BISTRO",12,3.2,-34.3,7.2,24,-Math.PI/2,"#2b1610","#ffcf70");const l=this._createHyperPalmTree(9.5);l.position.set(-37,0,37),i.add(l),n(i,16,26,26,28,24,1,!0),n(i,-24,-24,22,22,22,3,!1)}{const i=t(-108,108);n(i,14,-14,30,44,28,2,!0);const o=new y(new et(16,1.4,6),new gt({color:9048100,roughness:.35}));o.position.set(14,5.2,-30.5),i.add(o),this._addSign(i,"GRAND HOTEL","★★★★★ LUXURY SUITES",16,4.4,14,14,-28.6,Math.PI,"#380914","#ffd24d"),this._addSign(i,"GRAND HOTEL","DOWNTOWN",15,4,29.6,16,-14,Math.PI/2,"#380914","#ffd24d");const r=new y(new et(36,13,30),this.facadeMats[3]);r.position.set(-20,6.5,16),i.add(r),this._addExteriorDoor(i,-20,0,.9,Math.PI,6.2,3.8,this.steelMat);const c=new y(new Ge(12,18,10,0,Math.PI*2,0,Math.PI*.5),this.glassMat);c.position.set(-20,13,16),i.add(c),this._addSign(i,"CITY GALLERIA","SHOPPING & DINING",16,3.8,-20,11,.5,Math.PI,"#122238","#ff8fab");for(const[l,a]of[[32,-35],[-4,-35]]){const h=this._createHyperPalmTree(10.5);h.position.set(l,0,a),i.add(h)}}{const i=t(0,108),o=new y(new et(32,24,26),this.hospitalMat);o.position.set(20,12,8),i.add(o),this._addExteriorDoor(i,20,0,-5.12,Math.PI,5.6,3.5,this.steelMat);const r=new y(new et(14,.6,7),this.steelMat);r.position.set(20,4.6,-8.5),i.add(r);for(const p of[14,26]){const g=new y(new Mt(.22,.22,4.6,8),this.steelMat);g.position.set(p,2.3,-11.5),i.add(g)}const c=new y(new et(6.5,2,.5),this.redLampMat);c.position.set(20,19,-5.2),i.add(c);const l=new y(new et(2,6.5,.5),this.redLampMat);l.position.set(20,19,-5.2),i.add(l),this._addSign(i,"METRO HOSPITAL","24H EMERGENCY CENTER",16,4,20,11.5,-5.3,Math.PI,"#ffffff","#e61c2e","#101828");const a=new y(new et(34,16,26),this.civicStoneMat);a.position.set(-20,8,-12),i.add(a),this._addExteriorDoor(i,-20,0,-25.12,Math.PI,5.2,4.4,this.bronzeMat);for(let p=0;p<4;p++){const g=new y(new Mt(.65,.78,14,10),this.marbleMat);g.position.set(-29+p*6,7,-26.2),i.add(g)}const h=new y(new Ge(9.5,18,12,0,Math.PI*2,0,Math.PI*.5),this.marbleMat);h.position.set(-20,16,-12),i.add(h);const u=new y(new Mt(1.6,1.8,3.2,10),this.warmWindowMat);u.position.set(-20,25.5,-12),i.add(u);const f=new y(new Mt(.15,.55,5.5,8),this.goldMat);f.position.set(-20,29.8,-12),i.add(f),this._addSign(i,"CITY HALL","CIVIC PLAZA SOUTH",16,4,-20,13.5,-26.8,Math.PI,"#182232","#ffd24d"),n(i,-18,24,26,22,20,3,!1);for(const[p,g]of[[-38,-34],[4,-34],[36,-34]]){const x=new y(new et(3.2,.6,3.2),this.marbleMat);x.position.set(p,.3,g),i.add(x);const m=this._createHyperOakTree(.88);m.position.set(p,.58,g),i.add(m)}}{const i=t(108,108),o=34,r=28;for(let a=0;a<5;a++){const h=new y(new et(o,.7,r),this.concreteMat);h.position.set(-16,a*3.6+.35,-14),i.add(h);const u=new y(new et(o,1.15,.45),this.concreteMat);u.position.set(-16,a*3.6+1,-14-r*.5+.25),i.add(u);const f=new y(new et(.45,1.15,r),this.concreteMat);if(f.position.set(-16-o*.5+.25,a*3.6+1,-14),i.add(f),a<4){const p=new y(new et(24,.22,1.2),this.bulbMat);p.position.set(-16,a*3.6+3.2,-24),i.add(p)}}for(const a of[-32,-16,0])for(const h of[-27,-1]){const u=new y(new et(1.1,16,1.1),this.concreteMat);u.position.set(a,8,h),i.add(u)}this._addSign(i,"P  PARKING","PUBLIC GARAGE • OPEN",15,4,-33.4,12.5,-14,-Math.PI/2,"#0c3b8a","#ffffff"),n(i,22,-10,26,30,32,2,!0),n(i,14,26,34,24,22,0,!1),n(i,-22,24,24,20,24,3,!1);const c=Lo(0),l=new y(new Xt(14,7),new gt({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.45}));l.position.set(22,36,-26.2),l.rotation.y=Math.PI,i.add(l)}}_buildOuterSkylineBackdrop(){const t=new et(1,1,1),e=[];for(let i=-310;i<=310;i+=36)for(const o of[-210,-265,210,265])e.push([i,o]);for(let i=-175;i<=175;i+=36)for(const o of[-210,-265,210,265])e.push([o,i]);const n=this.facadeMats.map(i=>{const o=new Bc(t,i,e.length);return o.count=0,o.frustumCulled=!1,this.scene.add(o),o});e.forEach(([i,o],r)=>{const c=r%n.length,l=22+r*37%12,a=22+r*53%12,h=26+r*71%44;this._dummy.position.set(i,h*.5,o),this._dummy.rotation.set(0,0,0),this._dummy.scale.set(l,h,a),this._dummy.updateMatrix(),n[c].setMatrixAt(n[c].count++,this._dummy.matrix),(Math.abs(o)===210&&Math.abs(i)<=215||Math.abs(i)===210&&Math.abs(o)<=180)&&(this.extraInteriorBuildings.push({x:i,z:o,w:l,d:a,h,isOuter:!0}),o===-210?this._addExteriorDoor(this.scene,i,.04,o+a*.5+.06,0,4.2,3.3):o===210?this._addExteriorDoor(this.scene,i,.04,o-a*.5-.06,Math.PI,4.2,3.3):i===-210?this._addExteriorDoor(this.scene,i+l*.5+.06,.04,o,Math.PI/2,4.2,3.3):i===210&&this._addExteriorDoor(this.scene,i-l*.5-.06,.04,o,-Math.PI/2,4.2,3.3))});for(const i of n)i.instanceMatrix.needsUpdate=!0}update(t){if(this.fountainClock+=t,this.fountainWaterTex&&(this.fountainWaterTex.rotation=this.fountainClock*.18,this.fountainWaterTex.center.set(.5,.5)),this.stockTickerTex&&(this.stockTickerTex.offset.x+=t*.16),this.fountainMistSprites)for(let e=0;e<this.fountainMistSprites.length;e++){const n=this.fountainMistSprites[e];n.phase=(n.phase+t*n.speed)%1;const i=n.phase,o=Math.cos(n.angle),r=Math.sin(n.angle);if(n.isCenter){const c=.25+i*3.6,l=11.4+Math.sin(i*Math.PI)*7.6-i*3.2;n.sprite.position.set(o*c,l,r*c);const a=1.4+Math.sin(i*Math.PI)*2.4;n.sprite.scale.set(a,a,1),n.sprite.material.opacity=Math.sin(i*Math.PI)*.68}else{const c=_e.lerp(14.5,5.6,i),l=1.35+Math.sin(i*Math.PI)*6+i*3.5;n.sprite.position.set(o*c,l,r*c);const a=1.1+Math.sin(i*Math.PI)*1.9;n.sprite.scale.set(a,a,1),n.sprite.material.opacity=Math.sin(i*Math.PI)*.58}}}}class Ax{constructor(){this.ctx=null,this.enabled=!0,this.running=!1,this.masterGain=null,this.engineOsc1=null,this.engineOsc2=null,this.engineGain=null,this.sirenOsc=null,this.sirenGain=null,this.sirenPhase=0,this.screechGain=null,this.nitroGain=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?.42:0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=55,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="triangle",this.engineOsc2.frequency.value=110,this.engineOsc1.connect(e),this.engineOsc2.connect(e),e.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc1.start(),this.engineOsc2.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=680;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1050,n.Q.value=2.2,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(n),n.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start();const i=this.ctx.sampleRate*2,o=this.ctx.createBuffer(1,i,this.ctx.sampleRate),r=o.getChannelData(0);for(let u=0;u<i;u++)r[u]=Math.random()*2-1;const c=this.ctx.createBufferSource();c.buffer=o,c.loop=!0;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=1850,l.Q.value=8,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,c.connect(l),l.connect(this.screechGain),this.screechGain.connect(this.masterGain),c.start();const a=this.ctx.createBufferSource();a.buffer=o,a.loop=!0;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=460,h.Q.value=1.4,this.nitroGain=this.ctx.createGain(),this.nitroGain.gain.value=0,a.connect(h),h.connect(this.nitroGain),this.nitroGain.connect(this.masterGain),a.start()}setEnabled(t){this.enabled=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?.42:0,this.ctx.currentTime,.05)}update(t,{active:e,speedRatio:n,copCloseness:i,steerIntensity:o,nitroActive:r,busted:c}){if(!this.ctx||!this.enabled)return;const l=this.ctx.currentTime;if(!e&&!c){this.engineGain.gain.setTargetAtTime(0,l,.1),this.sirenGain.gain.setTargetAtTime(0,l,.1),this.screechGain.gain.setTargetAtTime(0,l,.08),this.nitroGain.gain.setTargetAtTime(0,l,.08);return}const a=c?38:48+n*95+(r?28:0);this.engineOsc1.frequency.setTargetAtTime(a,l,.05),this.engineOsc2.frequency.setTargetAtTime(a*1.98,l,.05),this.engineGain.gain.setTargetAtTime(c?.04:.16+n*.1,l,.08);const h=c?5.2:1.7+i*2.4;this.sirenPhase+=t*h;const f=640+(.5+.5*Math.sin(this.sirenPhase*Math.PI))*520;this.sirenOsc.frequency.setTargetAtTime(f,l,.02);const p=c?.13:.045+i*.11;this.sirenGain.gain.setTargetAtTime(p,l,.06);const g=!c&&o>.65?(o-.65)*.18:0;this.screechGain.gain.setTargetAtTime(g,l,.04),this.nitroGain.gain.setTargetAtTime(!c&&r?.22:0,l,.05)}playCoin(t=0){if(!this.ctx||!this.enabled)return;const e=this.ctx.currentTime,n=880+Math.min(t,6)*75;for(const[i,o,r,c]of[[1,0,.14,.16],[1.5,.055,.18,.14]]){const l=this.ctx.createOscillator(),a=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(n*i,e+o),a.gain.setValueAtTime(.001,e+o),a.gain.linearRampToValueAtTime(c,e+o+.012),a.gain.exponentialRampToValueAtTime(.001,e+o+r),l.connect(a),a.connect(this.masterGain),l.start(e+o),l.stop(e+o+r+.02)}}playNearMiss(t=1){if(!this.ctx||!this.enabled)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine";const o=460+Math.min(t,8)*65;n.frequency.setValueAtTime(o,e),n.frequency.exponentialRampToValueAtTime(o*1.65,e+.14),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.18,e+.02),i.gain.exponentialRampToValueAtTime(.001,e+.22),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+.24)}playCrashAndBusted(){if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*1.15),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let u=0;u<e;u++)i[u]=(Math.random()*2-1)*Math.exp(-u/(e*.34));const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1800,t),r.frequency.exponentialRampToValueAtTime(110,t+.95);const c=this.ctx.createGain();c.gain.setValueAtTime(.95,t),c.gain.exponentialRampToValueAtTime(.008,t+1.1),o.connect(r),r.connect(c),c.connect(this.masterGain),o.start(t);const l=this.ctx.createOscillator(),a=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(145,t),l.frequency.exponentialRampToValueAtTime(24,t+.65),a.gain.setValueAtTime(.85,t),a.gain.exponentialRampToValueAtTime(.001,t+.7),l.connect(a),a.connect(this.masterGain),l.start(t),l.stop(t+.72),[196,233.08,293.66].forEach(u=>{const f=this.ctx.createOscillator(),p=this.ctx.createGain();f.type="sawtooth",f.frequency.setValueAtTime(u,t+.45),f.frequency.linearRampToValueAtTime(u*.96,t+1.25);const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=720,p.gain.setValueAtTime(.001,t+.45),p.gain.linearRampToValueAtTime(.11,t+.52),p.gain.exponentialRampToValueAtTime(.001,t+1.3),f.connect(g),g.connect(p),p.connect(this.masterGain),f.start(t+.45),f.stop(t+1.35)})}}class Cx{constructor(t){this.scene=t,this.particles=[],this.lights=[],this.smokeTex=ex(),this.fireTex=nx(),this.sparkTex=ix(),this.shockTex=sx(),this.sparkGeo=new Xt(1,.14),this.debrisGeo=new Zo(.11,0),this.shockGeo=new Xt(1,1),this.wreckFireTimer=0,this.wreckSmokeTimer=0,this.wreckSparkTimer=0,this.maxParticles=140,this._vel=new U,this._toCam=new U,this._side=new U,this._up=new U,this._mat=new ge,this.flashLight=new Fs(16747563,0,52,1.35),this.flashLight.position.set(0,2.2,0),this.scene.add(this.flashLight),this.flashIntensity=0,this.fireLight=new Fs(16733457,0,18,1.6),this.fireLight.position.set(0,1.2,0),this.scene.add(this.fireLight),this.fireLightTarget=0}clear(){for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material&&t.mesh.material.dispose();this.particles=[],this.flashIntensity=0,this.flashLight.intensity=0,this.fireLightTarget=0,this.fireLight.intensity=0}spawnExplosion(t,e,n,i=35){this.flashLight.position.set(t,e+1.5,n),this.flashIntensity=175,this.flashLight.intensity=175;const o=new le({map:this.shockTex,transparent:!0,opacity:.95,blending:fe,depthWrite:!1,side:Pe}),r=new y(this.shockGeo,o);r.rotation.x=-Math.PI/2,r.position.set(t,.06,n),r.scale.set(1.2,1.2,1),this.scene.add(r),this.particles.push({mesh:r,kind:"shockwave",age:0,maxLife:.42,vx:0,vy:0,vz:0,startScale:1.2,endScale:15.5});for(let c=0;c<16;c++){const l=new Ie({map:this.fireTex,color:new Kt(16774614),transparent:!0,opacity:.95,blending:fe,depthWrite:!1,rotation:Math.random()*Math.PI*2}),a=new De(l),h=c<6?.55:1.55;a.position.set(t+(Math.random()-.5)*h,e+.35+Math.random()*.9,n+(Math.random()-.5)*h);const u=c<6?1.8+Math.random()*1:1.1+Math.random()*1.4;a.scale.set(u,u,1),this.scene.add(a);const f=Math.random()*Math.PI*2,p=(c<6?1.2:3.2)+Math.random()*6.5;this.particles.push({mesh:a,kind:"fireball",age:0,maxLife:.45+Math.random()*.58,vx:Math.cos(f)*p,vy:2.8+Math.random()*6.8,vz:Math.sin(f)*p-i*.14,drag:2.8,spin:(Math.random()-.5)*3.2,startScale:u,endScale:u*(2.6+Math.random()*1.4)})}for(let c=0;c<20;c++){const l=c<12,a=new Ie({map:this.smokeTex,color:new Kt(l?7028520:2500912),transparent:!0,opacity:0,depthWrite:!1,rotation:Math.random()*Math.PI*2}),h=new De(a);h.position.set(t+(Math.random()-.5)*1.8,e+.3+Math.random()*1.1,n+(Math.random()-.5)*1.8);const u=1.4+Math.random()*1.2;h.scale.set(u,u,1),this.scene.add(h);const f=Math.random()*Math.PI*2,p=2+Math.random()*5.8;this.particles.push({mesh:h,kind:"expSmoke",backlit:l,age:0,maxLife:1.55+Math.random()*1.5,vx:Math.cos(f)*p,vy:2.6+Math.random()*5.2,vz:Math.sin(f)*p-i*.08,drag:1.85,spin:(Math.random()-.5)*1.5,startScale:u,endScale:u*(3.6+Math.random()*2),peakOpacity:l?.58:.72})}this.spawnSparks(t,e+.45,n,65,{speedMin:9,speedMax:28,upMin:4,upMax:15,biasZ:-i*.22,lifeMin:.45,lifeMax:1.2});for(let c=0;c<12;c++){const l=Math.random()>.3,a=new gt({color:l?1711396:12063016,roughness:.45,metalness:.65}),h=new y(this.debrisGeo,a);h.scale.set(.6+Math.random()*1.4,.35+Math.random()*.7,.7+Math.random()*1.6),h.position.set(t+(Math.random()-.5)*1.2,e+.4+Math.random()*.7,n+(Math.random()-.5)*1),this.scene.add(h);const u=Math.random()*Math.PI*2,f=5+Math.random()*14;this.particles.push({mesh:h,kind:"debris",age:0,maxLife:1.4+Math.random()*1.1,vx:Math.cos(u)*f,vy:5+Math.random()*10,vz:Math.sin(u)*f-i*.16,rx:(Math.random()-.5)*18,ry:(Math.random()-.5)*18,rz:(Math.random()-.5)*18})}}spawnSparks(t,e,n,i=20,o={}){const{speedMin:r=6,speedMax:c=18,upMin:l=2,upMax:a=9,biasX:h=0,biasZ:u=8,lifeMin:f=.25,lifeMax:p=.75}=o;for(let g=0;g<i&&!(this.particles.length>=this.maxParticles);g++){const x=new le({map:this.sparkTex,color:new Kt(16777215),transparent:!0,opacity:1,blending:fe,depthWrite:!1,side:Pe}),m=new y(this.sparkGeo,x);m.position.set(t+(Math.random()-.5)*.5,e+Math.random()*.35,n+(Math.random()-.5)*.5),this.scene.add(m);const d=Math.random()*Math.PI*2,v=r+Math.random()*(c-r),M=Math.cos(d)*v+h,_=l+Math.random()*(a-l),b=Math.sin(d)*v+u;this.particles.push({mesh:m,kind:"spark",age:0,maxLife:f+Math.random()*(p-f),vx:M,vy:_,vz:b,lengthScale:.045+Math.random()*.04})}}spawnRailScrape(t,e,n,i,o=0,r=-1,c=1,l=0){this.spawnSparks(t,e,n,7,{speedMin:2,speedMax:6,upMin:1.5,upMax:5.5,biasX:c*(3.5+Math.random()*3)-o*i*.42,biasZ:l*(3.5+Math.random()*3)-r*i*.42,lifeMin:.16,lifeMax:.42}),this.fireLight.position.set(t+c*.5,e+.3,n+l*.5),this.fireLightTarget=Math.max(this.fireLightTarget,14)}spawnTireSmoke(t,e,n){const i=new Ie({map:this.smokeTex,color:new Kt(13818084),transparent:!0,opacity:.28,depthWrite:!1,rotation:Math.random()*Math.PI*2}),o=new De(i);o.position.set(t+(Math.random()-.5)*.2,.24,e);const r=.55+Math.random()*.25;o.scale.set(r,r,1),this.scene.add(o),this.particles.push({mesh:o,kind:"tireSmoke",age:0,maxLife:.52+Math.random()*.24,vx:(Math.random()-.5)*1.4,vy:.65+Math.random()*.55,vz:n*.28,spin:(Math.random()-.5)*2.4,startScale:r,endScale:r*3.4,peakOpacity:.3})}emitWreckFire(t,e,n){if(this.fireLight.position.set(t,1.35,e),this.fireLightTarget=16+Math.sin(performance.now()*.025)*5+Math.random()*4,this.wreckFireTimer-=n,this.wreckFireTimer<=0){this.wreckFireTimer=.045;const i=new Ie({map:this.fireTex,color:new Kt(16758861),transparent:!0,opacity:.85,blending:fe,depthWrite:!1,rotation:Math.random()*Math.PI*2}),o=new De(i);o.position.set(t+(Math.random()-.5)*.9,.72,e+(Math.random()-.5)*.9);const r=.7+Math.random()*.65;o.scale.set(r,r,1),this.scene.add(o),this.particles.push({mesh:o,kind:"fireball",age:0,maxLife:.35+Math.random()*.3,vx:(Math.random()-.5)*1.2,vy:2.2+Math.random()*2.2,vz:(Math.random()-.5)*1.2,drag:1.5,spin:(Math.random()-.5)*3,startScale:r,endScale:r*1.9})}if(this.wreckSmokeTimer-=n,this.wreckSmokeTimer<=0){this.wreckSmokeTimer=.075;const i=new Ie({map:this.smokeTex,color:new Kt(2237740),transparent:!0,opacity:0,depthWrite:!1,rotation:Math.random()*Math.PI*2}),o=new De(i);o.position.set(t+(Math.random()-.5)*.8,1.05,e+(Math.random()-.5)*.8);const r=1.1+Math.random()*.6;o.scale.set(r,r,1),this.scene.add(o),this.particles.push({mesh:o,kind:"expSmoke",backlit:!1,age:0,maxLife:1.6+Math.random()*.9,vx:(Math.random()-.5)*1.1+.4,vy:2.4+Math.random()*1.6,vz:(Math.random()-.5)*1.1,drag:.6,spin:(Math.random()-.5)*1.2,startScale:r,endScale:r*3.8,peakOpacity:.58})}this.wreckSparkTimer-=n,this.wreckSparkTimer<=0&&(this.wreckSparkTimer=.14+Math.random()*.16,this.spawnSparks(t,.85,e,4,{speedMin:1.5,speedMax:4.5,upMin:3.5,upMax:7.5,biasZ:0,lifeMin:.35,lifeMax:.75}))}update(t,e){if(this.flashIntensity>.1){this.flashIntensity*=Math.exp(-t*4.8);const l=.85+Math.random()*.3;this.flashLight.intensity=this.flashIntensity*l}else this.flashLight.intensity=0;this.fireLight.intensity+=(this.fireLightTarget-this.fireLight.intensity)*Math.min(1,t*16),this.fireLightTarget*=Math.exp(-t*12);const n=this._vel,i=this._toCam,o=this._side,r=this._up,c=this._mat;for(let l=this.particles.length-1;l>=0;l--){const a=this.particles[l];a.age+=t;const h=a.age/a.maxLife;if(h>=1){this.scene.remove(a.mesh),a.mesh.material&&a.mesh.material.dispose(),this.particles.splice(l,1);continue}if(a.kind==="shockwave"){const u=1-Math.pow(1-h,3),f=_e.lerp(a.startScale,a.endScale,u);a.mesh.scale.set(f,f,1),a.mesh.material.opacity=(1-h)*(1-h)*.92}else if(a.kind==="fireball"){const u=Math.exp(-a.drag*t);a.vx*=u,a.vy=a.vy*u+2.2*t,a.vz*=u,a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t;const f=_e.lerp(a.startScale,a.endScale,Math.pow(h,.55));if(a.mesh.scale.set(f,f,1),a.mesh.material.rotation+=a.spin*t,h<.25)a.mesh.material.color.setRGB(1,.96-h*.6,.85-h*2.4);else{const p=(h-.25)/.75;a.mesh.material.color.setRGB(1-p*.3,Math.max(.08,.8-p*.72),Math.max(.02,.25-p*.23))}a.mesh.material.opacity=h<.12?h/.12:Math.pow(1-h,1.35)*.92}else if(a.kind==="expSmoke"){const u=Math.exp(-a.drag*t);a.vx*=u,a.vy=a.vy*u+1.4*t,a.vz*=u,a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t;const f=_e.lerp(a.startScale,a.endScale,Math.pow(h,.65));if(a.mesh.scale.set(f,f,1),a.mesh.material.rotation+=a.spin*t,a.backlit){const x=Math.min(1,h*2.2);a.mesh.material.color.setRGB(_e.lerp(.55,.14,x),_e.lerp(.28,.15,x),_e.lerp(.14,.18,x))}const p=Math.min(1,h/.14),g=Math.pow(1-h,1.4);a.mesh.material.opacity=a.peakOpacity*p*g}else if(a.kind==="tireSmoke"){a.vx*=Math.exp(-2*t),a.vz*=Math.exp(-2.4*t),a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t;const u=_e.lerp(a.startScale,a.endScale,Math.pow(h,.7));a.mesh.scale.set(u,u,1),a.mesh.material.rotation+=a.spin*t,a.mesh.material.opacity=a.peakOpacity*(1-h)*(1-h)}else if(a.kind==="spark"){a.vy-=26*t,a.vx*=Math.exp(-.9*t),a.vz*=Math.exp(-.9*t),a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t,a.mesh.position.y<.04&&(a.mesh.position.y=.04,a.vy=Math.abs(a.vy)*.46,a.vx*=.78,a.vz*=.78),n.set(a.vx,a.vy,a.vz);const u=n.length(),f=Math.max(.24,Math.min(2.1,u*a.lengthScale));u>.05&&e&&(n.divideScalar(u),i.subVectors(e.position,a.mesh.position).normalize(),o.crossVectors(i,n),o.lengthSq()>1e-4&&(o.normalize(),r.crossVectors(n,o).normalize(),c.makeBasis(n,o,r),a.mesh.quaternion.setFromRotationMatrix(c))),a.mesh.scale.set(f,.75+(1-h)*.55,1),a.mesh.material.color.setRGB(1,Math.max(.22,1-h*.85),Math.max(.04,.82-h*1.4)),a.mesh.material.opacity=Math.pow(1-h,.65)}else a.kind==="debris"&&(a.vy-=28*t,a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t,a.mesh.rotation.x+=a.rx*t,a.mesh.rotation.y+=a.ry*t,a.mesh.rotation.z+=a.rz*t,a.mesh.position.y<.06&&(a.mesh.position.y=.06,a.vy=Math.abs(a.vy)*.38,a.vx*=.72,a.vz*=.72,a.rx*=.65,a.ry*=.65))}}}const Kn=[-4.65,-1.55,1.55,4.65],fi=6.1,Sl=["cone","trash","low_stoplight","barricade","barrel"],Rx=[.26,.24,.27,.13,.1],sn=[{fx:0,fz:-1,rx:1,rz:0,yaw:0,axis:"ns"},{fx:1,fz:0,rx:0,rz:1,yaw:-Math.PI*.5,axis:"ew"},{fx:0,fz:1,rx:-1,rz:0,yaw:-Math.PI,axis:"ns"},{fx:-1,fz:0,rx:0,rz:-1,yaw:Math.PI*.5,axis:"ew"}];function Px(){const s=Math.random();let t=0;for(let e=0;e<Sl.length;e++)if(t+=Rx[e],s<=t)return Sl[e];return"cone"}function Sn(s,t){let e=(t-s)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}class Ix{constructor(t,e={}){this.canvas=t,this.callbacks=e,this.sound=new Ax,this.state="title",this.keys={left:!1,right:!1,up:!1,down:!1,nitro:!1},this.baseSpeed=35,this.speed=35,this.distance=0,this.score=0,this.bestScore=0,this.totalCoins=0,this.ownedCars=["crimson_gt"],this.selectedCarId="crimson_gt",this._loadProgress(),this.runCoins=0,this.coinStreak=0,this.coinStreakTimer=0,this.topSpeedMph=0,this.hudAccum=0,this.nitro=100,this.nitroActive=!1,this.headingIdx=0,this.roadGridIdx=2,this.laneX=Kn[1],this.worldX=$n(2)+this.laneX,this.worldZ=42,this.laneVX=0,this.carYaw=0,this.playerRoll=0,this.playerPitch=0,this.playerSpinVel=0,this.cameraYaw=0,this.queuedTurn=0,this.turning=null,this.lastTurnInterKey="",this.copDistance=16,this.wantedLevel=1,this.sirenClock=0,this.playerTrail=[],this.lastTrailX=0,this.lastTrailZ=0,this.bustTimer=0,this.bustedReason="",this.shakeIntensity=0,this.crashOnFire=!1,this.obstacles=[],this.coins=[],this.smokeTimer=0,this.scrapeTimer=0,this.spawnDistAccum=0,this.coinSpawnAccum=0,this.garageOpen=!1,this.garageLoopDist=28,this.spectateActive=!1,this.spectateHudAccum=0,this.spectate={x:0,y:22,z:56,yaw:0,pitch:-.32,speed:44,keys:{forward:!1,back:!1,left:!1,right:!1,up:!1,down:!1,fast:!1,lookLeft:!1,lookRight:!1,lookUp:!1,lookDown:!1}},this._initRenderer(),this._initScene(),this.fx=new Cx(this.scene),this.city=new Ex(this.scene),this._initVehicles(),this.clock=new tu,this._boundResize=()=>this._onResize(),window.addEventListener("resize",this._boundResize),this._loop=()=>{this._animId=requestAnimationFrame(this._loop);const n=Math.min(this.clock.getDelta(),.05);this._update(n),this._render()},this._loop()}_initRenderer(){this.renderer=new zg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pl,this.renderer.toneMapping=Ll,this.renderer.toneMappingExposure=1.15}_initScene(){this.scene=new df;const t=Bg(),e=new Ca(this.renderer);e.compileEquirectangularShader();const n=e.fromEquirectangular(t);this.scene.environment=n.texture,this.scene.environmentIntensity=1.35,e.dispose(),this.skyDome=new y(new Ge(280,32,24),new le({map:t,side:Ue,fog:!1})),this.skyDome.rotation.y=Math.PI/2,this.scene.add(this.skyDome),this.scene.fog=new Ya(3551040,.0086),this.camera=new on(62,window.innerWidth/window.innerHeight,.1,300),this.hemiLight=new Kf(10139880,3877930,1.12),this.scene.add(this.hemiLight),this.sunLight=new Zc(16758132,2.35),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=120,this.sunLight.shadow.camera.left=-16,this.sunLight.shadow.camera.right=16,this.sunLight.shadow.camera.top=16,this.sunLight.shadow.camera.bottom=-16,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.03,this.sunLight.shadow.radius=2.5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.rimLight=new Zc(8168150,.72),this.rimLight.position.set(18,16,32),this.scene.add(this.rimLight)}_loadProgress(){try{this.bestScore=Number(localStorage.getItem("highway_pursuit_best")||0),this.totalCoins=Math.max(0,Number(localStorage.getItem("highway_pursuit_coins")||0));const t=JSON.parse(localStorage.getItem("highway_pursuit_owned")||'["crimson_gt"]');Array.isArray(t)&&t.length>0&&(this.ownedCars=Array.from(new Set(["crimson_gt",...t])));const e=localStorage.getItem("highway_pursuit_car")||"crimson_gt";this.ownedCars.includes(e)&&(this.selectedCarId=e)}catch{}}_saveProgress(){try{localStorage.setItem("highway_pursuit_best",String(this.bestScore)),localStorage.setItem("highway_pursuit_coins",String(this.totalCoins)),localStorage.setItem("highway_pursuit_owned",JSON.stringify(this.ownedCars)),localStorage.setItem("highway_pursuit_car",this.selectedCarId)}catch{}}getGarageState(){return{coins:this.totalCoins,ownedCars:[...this.ownedCars],selectedCarId:this.selectedCarId,catalog:zs}}setGarageOpen(t){if(this.garageOpen=t,t){this.spectateActive&&this.setSpectateMode(!1),this.fx.clear(),this.crashOnFire=!1;for(const o of this.obstacles)this.scene.remove(o);this.obstacles=[];for(const o of this.coins)this.scene.remove(o);this.coins=[],this.garageLoopDist=28,this.headingIdx=0,this.roadGridIdx=2,this.laneX=0,this.playerRoll=0,this.playerPitch=0,this.playerSpinVel=0;const e=this._sampleFountainRoadLoop(this.garageLoopDist,0);this.worldX=e.x,this.worldZ=e.z,this.carYaw=e.yaw,this.cameraYaw=e.yaw,this._swapPlayerCarMesh(this.selectedCarId),this.playerCar.position.set(e.x,0,e.z),this.playerCar.rotation.set(0,e.yaw,e.roll),this.copLead.visible=!0,this.copWing.visible=!0,this._hideEscalationUnits();const n=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,-2),i=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,2);this.copLead.position.set(n.x,0,n.z),this.copLead.rotation.set(0,n.yaw,n.roll),this.copWing.position.set(i.x,0,i.z),this.copWing.rotation.set(0,i.yaw,i.roll)}else this.copLead.visible=!0,this.copWing.visible=!0,this._swapPlayerCarMesh(this.selectedCarId)}setSpectateMode(t){this.spectateActive=t;for(const e of Object.keys(this.spectate.keys))this.spectate.keys[e]=!1;if(t){this.fx.clear(),this.crashOnFire=!1;for(const e of this.obstacles)this.scene.remove(e);this.obstacles=[];for(const e of this.coins)this.scene.remove(e);this.coins=[],this.state="title",this.wantedLevel=1,this.turning=null,this.queuedTurn=0,this.playerCar&&(this.playerCar.visible=!1),this.copLead&&(this.copLead.visible=!1),this.copWing&&(this.copWing.visible=!1),this._hideEscalationUnits(),this.city&&(this.city.setInteriorsVisible(!0),this.city.updateInteriors(0,56)),this.renderer.shadowMap.autoUpdate=!1,this.spectate.x=0,this.spectate.y=22,this.spectate.z=56,this.spectate.yaw=0,this.spectate.pitch=-.32,this.camera.far=950,this.camera.fov=68,this.camera.updateProjectionMatrix(),this.scene.fog.density=.0022,this.sound.update(.016,{active:!1,speedRatio:0,copCloseness:0,steerIntensity:0,nitroActive:!1,busted:!1}),this.callbacks.onSirenFlash&&this.callbacks.onSirenFlash(!1,0)}else this.city&&this.city.setInteriorsVisible(!1),this.renderer.shadowMap.autoUpdate=!0,this.camera.far=300,this.camera.fov=66,this.camera.updateProjectionMatrix(),this.scene.fog.density=.0086,this.headingIdx=0,this.roadGridIdx=2,this.laneX=Kn[1],this.worldX=$n(2)+this.laneX,this.worldZ=42,this.carYaw=0,this.cameraYaw=0,this.playerCar&&(this.playerCar.visible=!0,this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,0,0)),this.copLead&&(this.copLead.visible=!0,this.copLead.position.set(this.worldX-2.3,0,this.worldZ+5.6),this.copLead.rotation.set(0,0,0)),this.copWing&&(this.copWing.visible=!0,this.copWing.position.set(this.worldX+2.3,0,this.worldZ+5.6),this.copWing.rotation.set(0,0,0))}setSpectateKey(t,e){t in this.spectate.keys&&(this.spectate.keys[t]=e)}rotateSpectateCamera(t,e){this.spectateActive&&(this.spectate.yaw+=t,this.spectate.pitch=_e.clamp(this.spectate.pitch+e,-1.52,1.52))}adjustSpectateSpeed(t){this.spectate.speed=_e.clamp(this.spectate.speed+t,8,180)}teleportSpectate(t,e,n,i=0,o=-.35){this.spectate.x=t,this.spectate.y=e,this.spectate.z=n,this.spectate.yaw=i,this.spectate.pitch=o}previewCar(t){this._swapPlayerCarMesh(t)}buyOrEquipCar(t){const e=ys(t);return e?this.ownedCars.includes(e.id)?(this.selectedCarId=e.id,this._swapPlayerCarMesh(e.id),this._saveProgress(),this.sound.init(),this.sound.playCoin(3),{ok:!0,action:"equipped",state:this.getGarageState()}):this.totalCoins<e.price?{ok:!1,reason:"Not enough coins",state:this.getGarageState()}:(this.totalCoins-=e.price,this.ownedCars.push(e.id),this.selectedCarId=e.id,this._swapPlayerCarMesh(e.id),this._saveProgress(),this.sound.init(),this.sound.playCoin(6),{ok:!0,action:"bought",state:this.getGarageState()}):{ok:!1}}_swapPlayerCarMesh(t){const e=ys(t),n=this.playerCar?this.playerCar.position.clone():new U(this.worldX,0,this.worldZ),i=this.playerCar?this.playerCar.rotation.clone():new wn(0,this.carYaw,0);this.playerCar&&this.scene.remove(this.playerCar),this.playerCar=Pa(e),this.playerCar.position.copy(n),this.playerCar.rotation.copy(i),this.scene.add(this.playerCar)}_initVehicles(){this.playerCar=Pa(ys(this.selectedCarId)),this.playerCar.position.set(this.worldX,0,this.worldZ),this.scene.add(this.playerCar),this.copLead=yl(!0),this.copLead.position.set(this.worldX-2.3,0,this.worldZ+5.6),this.scene.add(this.copLead),this.copWing=yl(!1),this.copWing.position.set(this.worldX+2.3,0,this.worldZ+5.6),this.scene.add(this.copWing),this.tankUnit=xx(),this.tankUnit.visible=!1,this.scene.add(this.tankUnit),this.heliUnit=_x(),this.heliUnit.visible=!1,this.scene.add(this.heliUnit),this.heliSpot=this.heliUnit.userData.groundSpot,this.scene.add(this.heliSpot),this.fbiUnit=vx(),this.fbiUnit.visible=!1,this.scene.add(this.fbiUnit),this.swatUnit=Mx(),this.swatUnit.visible=!1,this.scene.add(this.swatUnit)}_hideEscalationUnits(){this.tankUnit&&(this.tankUnit.visible=!1),this.heliUnit&&(this.heliUnit.visible=!1),this.heliSpot&&(this.heliSpot.visible=!1),this.fbiUnit&&(this.fbiUnit.visible=!1),this.swatUnit&&(this.swatUnit.visible=!1)}setInput(t,e){t in this.keys&&(this.keys[t]=e)}queueTurn(t){this.state!=="playing"||this.turning||(this.queuedTurn=this.queuedTurn===t?0:t)}toggleSound(){this.sound.init();const t=!this.sound.enabled;return this.sound.setEnabled(t),t}startGame(){this.sound.init(),this.garageOpen=!1,this._swapPlayerCarMesh(this.selectedCarId);for(const e of this.obstacles)this.scene.remove(e);this.obstacles=[];for(const e of this.coins)this.scene.remove(e);this.coins=[],this.fx.clear(),this.crashOnFire=!1;const t=ys(this.selectedCarId).perf;this.state="playing",this.baseSpeed=35*t.speedMult,this.speed=this.baseSpeed,this.distance=0,this.score=0,this.runCoins=0,this.coinStreak=0,this.coinStreakTimer=0,this.topSpeedMph=0,this.hudAccum=0,this.nitro=100,this.nitroActive=!1,this.headingIdx=0,this.roadGridIdx=2,this.laneX=Kn[1],this.laneVX=0,this.worldX=$n(2)+this.laneX,this.worldZ=44,this.carYaw=0,this.cameraYaw=0,this.playerRoll=0,this.playerPitch=0,this.playerSpinVel=0,this.queuedTurn=0,this.turning=null,this.lastTurnInterKey="",this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,0,0),this.copDistance=17,this.wantedLevel=1,this._hideEscalationUnits(),this.copLead.visible=!0,this.copWing.visible=!0,this.copLead.position.set(this.worldX-2.3,0,this.worldZ+5.8),this.copLead.rotation.set(0,0,0),this.copWing.position.set(this.worldX+2.3,0,this.worldZ+5.8),this.copWing.rotation.set(0,0,0),this.playerTrail=[];for(let e=24;e>=0;e-=2)this.playerTrail.push({x:this.worldX,z:this.worldZ+e,yaw:0});this.lastTrailX=this.worldX,this.lastTrailZ=this.worldZ,this.bustTimer=0,this.bustedReason="",this.shakeIntensity=0,this.spawnDistAccum=0,this.coinSpawnAccum=0,this._spawnCoinRowAhead(26,4),this._spawnObstacleAhead(58,1,"cone"),this._spawnObstacleAhead(132,1,"low_stoplight"),this._spawnCoinRowAhead(116,4),this._spawnObstacleAhead(172,1,"trash"),this.callbacks.onStateChange&&this.callbacks.onStateChange("playing")}_isInsideMap(t,e){return t>=-166&&t<=166&&e>=-166&&e<=166}_isNearAnyIntersection(t){for(let e=0;e<Je.length;e++)if(Math.abs(t-Je[e])<16.5)return!0;return!1}_spawnCoinRowAhead(t=110,e=4){const n=sn[this.headingIdx],i=$n(this.roadGridIdx),o=n.axis==="ns"?i:this.worldX,r=n.axis==="ew"?i:this.worldZ,c=[0,1,2,3];for(let a=c.length-1;a>0;a--){const h=Math.floor(Math.random()*(a+1));[c[a],c[h]]=[c[h],c[a]]}let l=Kn[c[0]];for(const a of c){const h=Kn[a],u=o+n.fx*(t+8)+n.rx*h,f=r+n.fz*(t+8)+n.rz*h;if(!this.obstacles.some(g=>{const x=g.position.x-u,m=g.position.z-f;return x*x+m*m<256})){l=h;break}}for(let a=0;a<e;a++){const h=t+a*5.2,u=o+n.fx*h+n.rx*l,f=r+n.fz*h+n.rz*l;if(!this._isInsideMap(u,f)||this.obstacles.some(x=>{const m=x.position.x-u,d=x.position.z-f;return m*m+d*d<2.8*2.8}))continue;const g=gx();g.position.set(u,.85,f),g.rotation.y=a*.4,g.userData={headingIdx:this.headingIdx,phase:a*.65},this.scene.add(g),this.coins.push(g)}}_spawnObstacleAhead(t=128,e=null,n=null){const i=sn[this.headingIdx],o=$n(this.roadGridIdx),r=i.axis==="ns"?o:this.worldX,c=i.axis==="ew"?o:this.worldZ,l=r+i.fx*t,a=c+i.fz*t;if(!this._isInsideMap(l,a))return;const h=i.axis==="ns"?a:l;if(this._isNearAnyIntersection(h))return;const u=Math.min(1,this.distance/2600);let f=e;if(f===null){const x=Math.random();u<.25?f=x<.65?1:2:u<.65?f=x<.3?1:x<.84?2:3:f=x<.2?1:x<.68?2:3}const p=[0,1,2,3];for(let x=p.length-1;x>0;x--){const m=Math.floor(Math.random()*(x+1));[p[x],p[m]]=[p[m],p[x]]}const g=p.slice(0,Math.min(f,3));for(let x=0;x<g.length;x++){const m=Kn[g[x]],d=n&&x===0?n:Px(),v=mx(d),M=x===0?0:(Math.random()-.5)*3.2;v.position.set(l+i.rx*m+i.fx*M,0,a+i.rz*m+i.fz*M),v.rotation.y=i.yaw,v.userData.headingIdx=this.headingIdx,this.scene.add(v),this.obstacles.push(v)}}_triggerBust(t,e=null){if(this.state!=="playing")return;this.state="busting",this.bustTimer=0,this.bustedReason=t,this.shakeIntensity=e?1.15:.65,this.nitroActive=!1,this.turning=null,this.queuedTurn=0,this.playerSpinVel=(Math.random()>.5?1:-1)*4.2,this.sound.playCrashAndBusted();const n=sn[this.headingIdx];if(e){this.crashOnFire=!0;const i=(this.worldX+e.position.x)*.5,o=(this.worldZ+e.position.z)*.5;this.fx.spawnExplosion(i,.55,o,this.speed),e.userData.hit=!0;const r=Math.random()>.5?1:-1;e.userData.vx=n.fx*(18+Math.random()*10)+n.rx*r*(7+Math.random()*6),e.userData.vy=11+Math.random()*6,e.userData.vz=n.fz*(18+Math.random()*10)+n.rz*r*(7+Math.random()*6),e.userData.rx=(Math.random()-.5)*16,e.userData.ry=(Math.random()-.5)*16,e.userData.rz=(Math.random()-.5)*16}else this.crashOnFire=!1,this.fx.spawnSparks(this.worldX,.7,this.worldZ,42,{speedMin:5,speedMax:14,upMin:2,upMax:7,biasZ:0})}_resolveCarCollisions(t=!0){const e=[{mesh:this.copLead,r:1.18,half:1.15},{mesh:this.copWing,r:1.18,half:1.15}];this.tankUnit&&this.tankUnit.visible&&e.push({mesh:this.tankUnit,r:1.58,half:1.65}),this.fbiUnit&&this.fbiUnit.visible&&e.push({mesh:this.fbiUnit,r:1.22,half:1.32}),this.swatUnit&&this.swatUnit.visible&&e.push({mesh:this.swatUnit,r:1.3,half:1.48});const n=(i,o=1.22,r=1.15)=>{const c=-Math.sin(i.rotation.y),l=-Math.cos(i.rotation.y);return[{x:i.position.x+c*r,z:i.position.z+l*r,r:o},{x:i.position.x-c*r,z:i.position.z-l*r,r:o}]};for(let i=0;i<4;i++){const o=n(this.playerCar,1.2,1.15);for(const r of e){const c=n(r.mesh,r.r,r.half);for(const l of o)for(const a of c){const h=a.x-l.x,u=a.z-l.z,f=h*h+u*u,p=l.r+a.r;if(f<p*p){const g=Math.sqrt(f)||.001,x=p-g+.05;r.mesh.position.x+=h/g*x,r.mesh.position.z+=u/g*x}}}for(let r=0;r<e.length;r++)for(let c=r+1;c<e.length;c++){const l=e[r],a=e[c],h=n(l.mesh,l.r,l.half),u=n(a.mesh,a.r,a.half);for(const f of h)for(const p of u){const g=p.x-f.x,x=p.z-f.z,m=g*g+x*x,d=f.r+p.r+.14;if(m<d*d){const v=Math.sqrt(m)||.001,M=(d-v)*.55;l.mesh.position.x-=g/v*M,l.mesh.position.z-=x/v*M,a.mesh.position.x+=g/v*M,a.mesh.position.z+=x/v*M}}}if(t){const r=sn[this.headingIdx],c=$n(this.roadGridIdx);for(const l of e){const a=l.mesh,h=r.axis==="ns"?a.position.z:a.position.x;if(!this._isNearAnyIntersection(h)){const f=fi-(l.r-1.15);r.axis==="ns"?a.position.x=_e.clamp(a.position.x,c-f,c+f):a.position.z=_e.clamp(a.position.z,c-f,c+f)}}}}}_update(t){if(this.sirenClock+=t,this._updatePoliceLights(),this.spectateActive){this._updateSpectate(t),this.city.update(t),this.city.updateInteriors(this.spectate.x,this.spectate.z),this.skyDome.position.set(this.spectate.x,0,this.spectate.z),this.sunLight.position.set(this.spectate.x-18,26,this.spectate.z-65),this.sunLight.target.position.set(this.spectate.x,0,this.spectate.z),this.fx.update(t,this.camera);return}this.garageOpen||this.state==="title"?this._updateGarageShowcase(t):this.state==="playing"?this._updatePlaying(t):this.state==="busting"?this._updateBusting(t):this.state==="gameover"&&this._updateGameOver(t),this.city.update(t),this.skyDome.position.set(this.worldX,0,this.worldZ),this.sunLight.position.set(this.worldX-18,26,this.worldZ-65),this.sunLight.target.position.set(this.worldX,0,this.worldZ),this._updateCamera(t),this.fx.update(t,this.camera)}_updateSpectate(t){const e=this.spectate,n=e.keys,i=1.9;n.lookLeft&&(e.yaw+=i*t),n.lookRight&&(e.yaw-=i*t),n.lookUp&&(e.pitch=_e.clamp(e.pitch+i*.85*t,-1.52,1.52)),n.lookDown&&(e.pitch=_e.clamp(e.pitch-i*.85*t,-1.52,1.52));const o=Math.cos(e.pitch),r=Math.sin(e.pitch),c=Math.sin(e.yaw),l=Math.cos(e.yaw),a=-c*o,h=r,u=-l*o,f=l,p=-c,g=(n.forward?1:0)-(n.back?1:0),x=(n.right?1:0)-(n.left?1:0),m=(n.up?1:0)-(n.down?1:0);let d=a*g+f*x,v=h*g+m,M=u*g+p*x;const _=Math.hypot(d,v,M);if(_>.001){const b=e.speed*(n.fast?2.6:1);d=d/_*b,v=v/_*b,M=M/_*b,e.x=_e.clamp(e.x+d*t,-340,340),e.y=_e.clamp(e.y+v*t,.55,260),e.z=_e.clamp(e.z+M*t,-340,340)}this.camera.position.set(e.x,e.y,e.z),this.camera.lookAt(e.x+a*20,e.y+h*20,e.z+u*20),this.callbacks.onSpectateUpdate&&(this.spectateHudAccum+=t,this.spectateHudAccum>=.065&&(this.spectateHudAccum=0,this.callbacks.onSpectateUpdate({x:Math.round(e.x),y:Math.round(e.y),z:Math.round(e.z),speed:Math.round(e.speed*(n.fast?2.6:1)),mapState:{x:e.x,z:e.z,yaw:e.yaw,cop1X:null,cop1Z:null,cop2X:null,cop2Z:null}})))}_sampleFountainRoadLoop(t,e=0){const c=Math.PI*.5*6.5,l=95+c,a=l*4,h=(t%a+a)%a,u=Math.floor(h/l),f=h-u*l;let p=0,g=0,x=0,m=0;if(f<=95)u===0?(p=54,g=47.5-f,x=0):u===1?(p=47.5-f,g=-54,x=Math.PI*.5):u===2?(p=-54,g=-47.5+f,x=Math.PI):(p=-47.5+f,g=54,x=Math.PI*1.5);else{const M=(f-95)/c*(Math.PI*.5);m=-.045*Math.sin(M*2),u===0?(p=47.5+6.5*Math.cos(M),g=-47.5-6.5*Math.sin(M),x=M):u===1?(p=-47.5-6.5*Math.sin(M),g=-47.5-6.5*Math.cos(M),x=Math.PI*.5+M):u===2?(p=-47.5-6.5*Math.cos(M),g=47.5+6.5*Math.sin(M),x=Math.PI+M):(p=47.5+6.5*Math.sin(M),g=47.5+6.5*Math.cos(M),x=Math.PI*1.5+M)}const d=Math.cos(x),v=-Math.sin(x);return{x:p+d*e,z:g+v*e,yaw:x,roll:m}}_updateGarageShowcase(t){this.garageLoopDist+=19*t;const n=this._sampleFountainRoadLoop(this.garageLoopDist,0);this.worldX=n.x,this.worldZ=n.z,this.carYaw=n.yaw,this.playerCar.position.set(n.x,0,n.z),this.playerCar.rotation.set(0,n.yaw,n.roll);const i=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,-2),o=this._sampleFountainRoadLoop(this.garageLoopDist-7.8,2);this.copLead.position.set(i.x,0,i.z),this.copLead.rotation.set(0,i.yaw,i.roll),this.copWing.position.set(o.x,0,o.z),this.copWing.rotation.set(0,o.yaw,o.roll),this._spinWheels(this.playerCar,19,t),this._spinWheels(this.copLead,19,t),this._spinWheels(this.copWing,19,t),this.sound.update(t,{active:!1,speedRatio:0,copCloseness:0,steerIntensity:0,nitroActive:!1,busted:!1})}_updateTitlePreview(t){this.worldZ-=22*t,this.worldZ<-130&&(this.worldZ=130),this.laneX=Math.sin(this.sirenClock*.55)*2.5,this.worldX=$n(2)+this.laneX,this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,Math.cos(this.sirenClock*.55)*-.05,Math.cos(this.sirenClock*.55)*-.035),this.copLead.position.set(this.worldX-2.2,0,this.worldZ+5.6),this.copLead.rotation.set(0,0,0),this.copWing.position.set(this.worldX+2.2,0,this.worldZ+5.6),this.copWing.rotation.set(0,0,0),this._spinWheels(this.playerCar,22,t),this._spinWheels(this.copLead,22,t),this._spinWheels(this.copWing,22,t),this.sound.update(t,{active:!1,speedRatio:0,copCloseness:0,steerIntensity:0,nitroActive:!1,busted:!1})}_updatePlaying(t){if(this.turning){this._updateIntersectionTurn(t);return}const e=sn[this.headingIdx],n=ys(this.selectedCarId).perf,i=Math.min(1,this.distance/3200);this.baseSpeed=(35+i*29)*n.speedMult;const o=this.keys.nitro&&this.nitro>4;this.nitroActive=o;let r=this.baseSpeed;this.nitroActive?(r*=1.38,this.nitro=Math.max(0,this.nitro-36/n.nitroMult*t)):(this.nitro=Math.min(100,this.nitro+8.5*n.nitroMult*t),this.keys.up&&(r+=6.5*n.speedMult),this.keys.down&&(r=Math.max(16,r-18))),this.speed+=(r-this.speed)*Math.min(1,t*5.5),this.playerCar.userData.tailMat.emissiveIntensity=this.keys.down?8.5:3.4;for(const dt of this.playerCar.userData.nitroFlames)dt.visible=this.nitroActive,this.nitroActive&&dt.scale.set(1,1,.8+Math.random()*.55);const c=(this.keys.right?1:0)-(this.keys.left?1:0),l=(15+i*3.5)*n.steerMult,a=c*l,h=c!==0?15.5:12;this.laneVX+=(a-this.laneVX)*Math.min(1,t*h),this.laneX+=this.laneVX*t;const u=this.speed*t;this.worldX+=e.fx*u,this.worldZ+=e.fz*u;const f=e.axis==="ns"?this.worldZ:this.worldX,p=e.axis==="ns"?e.fz:e.fx;let g=p>0?Ts:bs,x=999;for(let dt=bs;dt<=Ts;dt++){const yt=(Je[dt]-f)*p;yt>=-6&&yt<x&&(x=yt,g=dt)}const m=e.axis==="ns"?this.roadGridIdx:g,d=e.axis==="ew"?this.roadGridIdx:g,v=Je[m],M=Je[d],_=`${m},${d}`;x<=-5&&(this.queuedTurn=0);let b=!1;const E=Math.abs(x)<9;this.laneX<-fi?(this.laneX=-fi,this.laneVX=Math.max(0,this.laneVX),b=!E):this.laneX>fi&&(this.laneX=fi,this.laneVX=Math.min(0,this.laneVX),b=!E);const C=$n(this.roadGridIdx);e.axis==="ns"?this.worldX=C+e.rx*this.laneX:this.worldZ=C+e.rz*this.laneX;const L=dt=>{const yt=sn[dt],it=m+yt.fx,tt=d+yt.fz;return it>=bs&&it<=Ts&&tt>=bs&&tt<=Ts},S=L(this.headingIdx),w=(this.headingIdx+3)%4,R=(this.headingIdx+1)%4,N=L(w),F=L(R);if(_!==this.lastTurnInterKey&&x<=7.8&&x>=-5.5){let dt=this.queuedTurn;if(dt===0&&(this.keys.left&&this.laneX<-2.2?dt=-1:this.keys.right&&this.laneX>2.2&&(dt=1)),dt===-1&&!N&&(dt=0),dt===1&&!F&&(dt=0),dt===0&&!S&&(N&&F?dt=this.keys.left?-1:this.keys.right?1:this.laneX<0?-1:1:N?dt=-1:F&&(dt=1)),dt!==0){this._beginIntersectionTurn(dt,v,M,_);return}}if(this.scrapeTimer-=t,b&&(this.speed=Math.max(20,this.speed-22*t),this.copDistance=Math.max(1.5,this.copDistance-6*t),this.shakeIntensity=Math.max(this.shakeIntensity,.16),this.scrapeTimer<=0)){const dt=this.laneX<0?-7.2:7.2,yt=this.laneX<0?1:-1,it=e.axis==="ns"?C+e.rx*dt:this.worldX,tt=e.axis==="ew"?C+e.rz*dt:this.worldZ;this.fx.spawnRailScrape(it,.52,tt,this.speed,e.fx,e.fz,e.rx*yt,e.rz*yt),this.scrapeTimer=.032}const H=this.laneVX/l;this.playerRoll+=(-H*.07-this.playerRoll)*Math.min(1,t*10),this.carYaw=e.yaw-H*.1;const Z=this.nitroActive?.028:this.keys.down?-.032:0;this.playerPitch+=(Z-this.playerPitch)*Math.min(1,t*7);const k=Math.sin(this.sirenClock*36)*.008*(this.speed/45);if(this.playerCar.position.set(this.worldX,k,this.worldZ),this.playerCar.rotation.set(this.playerPitch,this.carYaw,this.playerRoll),this._recordTrail(),this.smokeTimer-=t,(Math.abs(H)>.68||this.keys.down)&&this.smokeTimer<=0){const dt=this.worldX-e.fx*1.48,yt=this.worldZ-e.fz*1.48;this.fx.spawnTireSmoke(dt-e.rx*.88,yt-e.rz*.88,this.speed),this.fx.spawnTireSmoke(dt+e.rx*.88,yt+e.rz*.88,this.speed),this.smokeTimer=.04}this._spinWheels(this.playerCar,this.speed,t),this.distance+=u,this.score+=u*2.5*(this.nitroActive?1.5:1);const K=Math.round(this.speed*2.24);if(K>this.topSpeedMph&&(this.topSpeedMph=K),this.nitroActive)this.copDistance=Math.min(28,this.copDistance+6.5*t);else if(this.keys.down)this.copDistance=Math.max(0,this.copDistance-11*t);else{const dt=Math.max(6.5,16-i*5.5);this.copDistance+=(dt-this.copDistance)*t*.45}if(this.copDistance<=.25){this._triggerBust("You slowed down too much and the cops boxed you in!");return}this._updatePursuingCops(t);const J=Math.max(30,44-i*11);if(this.spawnDistAccum+=u,this.spawnDistAccum>=J&&(this.spawnDistAccum=0,this._spawnObstacleAhead(142)),this.coinSpawnAccum+=u,this.coinSpawnAccum>=52&&(this.coinSpawnAccum=0,this._spawnCoinRowAhead(126,3+Math.floor(Math.random()*3))),this._updateCoins(t,e),this._updateObstaclesAndCollisions(t,e))return;const ht=_e.clamp(1-this.copDistance/28,0,1);this.sound.update(t,{active:!0,speedRatio:_e.clamp((this.speed-20)/65,0,1),copCloseness:ht,steerIntensity:Math.abs(H),nitroActive:this.nitroActive,busted:!1}),this._emitHudUpdate(K,ht,t)}_beginIntersectionTurn(t,e,n,i){this.lastTurnInterKey=i,this.queuedTurn=0;const o=sn[this.headingIdx],r=(this.headingIdx+t+4)%4,c=sn[r],l=bx(c.axis==="ns"?e:n),a=t>0?Kn[2]:Kn[1],h=8.4,u=e+c.fx*h+c.rx*a,f=n+c.fz*h+c.rz*a,p=e+c.rx*(a*.25),g=n+c.rz*(a*.25),x=o.yaw,m=x-t*Math.PI*.5;this.turning={dir:t,progress:0,duration:Math.max(.42,Math.min(.68,22/Math.max(this.speed,28))),startX:this.worldX,startZ:this.worldZ,ctrlX:p,ctrlZ:g,endX:u,endZ:f,startYaw:x,endYaw:m,newHeadingIdx:r,newRoadGridIdx:l,targetLaneX:a},this.score+=500,this.nitro=Math.min(100,this.nitro+28),this.copDistance=Math.min(28,this.copDistance+7)}_updateIntersectionTurn(t){const e=this.turning;e.progress=Math.min(1,e.progress+t/e.duration);const n=e.progress,i=1-n;this.worldX=i*i*e.startX+2*i*n*e.ctrlX+n*n*e.endX,this.worldZ=i*i*e.startZ+2*i*n*e.ctrlZ+n*n*e.endZ;const o=2*i*(e.ctrlX-e.startX)+2*n*(e.endX-e.ctrlX),r=2*i*(e.ctrlZ-e.startZ)+2*n*(e.endZ-e.ctrlZ),c=Math.atan2(-o,-r),l=-e.dir*Math.sin(n*Math.PI)*.26;if(this.carYaw=c+l,this.playerRoll=e.dir*Math.sin(n*Math.PI)*.11,this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(.015,this.carYaw,this.playerRoll),this._recordTrail(),this._spinWheels(this.playerCar,this.speed,t),this.smokeTimer-=t,this.smokeTimer<=0){const u=-Math.sin(this.carYaw),f=-Math.cos(this.carYaw),p=Math.cos(this.carYaw),g=-Math.sin(this.carYaw),x=this.worldX-u*1.45,m=this.worldZ-f*1.45;this.fx.spawnTireSmoke(x-p*.82,m-g*.82,this.speed*.45),this.fx.spawnTireSmoke(x+p*.82,m+g*.82,this.speed*.45),this.smokeTimer=.025}this.distance+=this.speed*t,this._updatePursuingCops(t);const a=Math.round(this.speed*2.24),h=_e.clamp(1-this.copDistance/28,0,1);this.sound.update(t,{active:!0,speedRatio:_e.clamp((this.speed-20)/65,0,1),copCloseness:h,steerIntensity:.96,nitroActive:this.nitroActive,busted:!1}),this._emitHudUpdate(a,h,t),n>=1&&(this.headingIdx=e.newHeadingIdx,this.roadGridIdx=e.newRoadGridIdx,this.laneX=e.targetLaneX,this.laneVX=0,this.carYaw=sn[this.headingIdx].yaw,this.turning=null,this.spawnDistAccum=0,this.coinSpawnAccum=0,this._spawnObstacleAhead(72,1),this._spawnCoinRowAhead(46,4),this._spawnObstacleAhead(136,2))}_updateCoins(t,e){this.coinStreakTimer>0&&(this.coinStreakTimer-=t,this.coinStreakTimer<=0&&(this.coinStreak=0));for(let n=this.coins.length-1;n>=0;n--){const i=this.coins[n];i.rotation.y+=t*3.4,i.position.y=.85+Math.sin(this.sirenClock*4.2+i.userData.phase)*.14;const o=i.position.x-this.worldX,r=i.position.z-this.worldZ;if(o*o+r*r>44100){this.scene.remove(i),this.coins.splice(n,1);continue}const l=o*e.fx+r*e.fz;if(Math.abs(o*e.rx+r*e.rz)<1.65&&Math.abs(l)<2.35){this.runCoins+=1,this.totalCoins+=1,this.score+=50,this.nitro=Math.min(100,this.nitro+5),this.coinStreak+=1,this.coinStreakTimer=1.6,this.sound.playCoin(this.coinStreak),this._saveProgress(),this.fx.spawnSparks(i.position.x,.9,i.position.z,7,{speedMin:3,speedMax:8,upMin:2,upMax:6,biasZ:0,lifeMin:.18,lifeMax:.36}),this.scene.remove(i),this.coins.splice(n,1),this.hudAccum=1;continue}l<-28&&i.userData.headingIdx===this.headingIdx&&(this.scene.remove(i),this.coins.splice(n,1))}}_recordTrail(){const t=this.worldX-this.lastTrailX,e=this.worldZ-this.lastTrailZ;t*t+e*e>=3.2&&(this.playerTrail.push({x:this.worldX,z:this.worldZ,yaw:this.carYaw}),this.lastTrailX=this.worldX,this.lastTrailZ=this.worldZ,this.playerTrail.length>60&&this.playerTrail.shift())}_sampleTrailBack(t){if(this.playerTrail.length===0){const o=sn[this.headingIdx];return{x:this.worldX-o.fx*t,z:this.worldZ-o.fz*t,yaw:o.yaw}}let e=0,n=this.worldX,i=this.worldZ;for(let o=this.playerTrail.length-1;o>=0;o--){const r=this.playerTrail[o],c=Math.hypot(n-r.x,i-r.z);if(e+c>=t&&c>.001){const l=(t-e)/c;return{x:n+(r.x-n)*l,z:i+(r.z-i)*l,yaw:r.yaw}}e+=c,n=r.x,i=r.z}return this.playerTrail[0]}_updatePursuingCops(t){const e=this.wantedLevel;let n=1;this.distance>=5e3?n=5:this.distance>=3400?n=4:this.distance>=2e3?n=3:this.distance>=900&&(n=2),this.wantedLevel=Math.max(e,n);const i=_e.clamp(this.copDistance/28,0,1),o=4.6+i*1.3,r=this._sampleTrailBack(o),c=Math.cos(r.yaw),l=-Math.sin(r.yaw),a=Math.sin(this.sirenClock*1.2)*.36,h=r.x+c*(-2.35+a),u=r.z+l*(-2.35+a),f=r.x+c*(2.35+a),p=r.z+l*(2.35+a),g=Math.min(1,t*6),x=Math.min(1,t*7.2);if(this.copLead.position.x+=(h-this.copLead.position.x)*g,this.copLead.position.z+=(u-this.copLead.position.z)*g,this.copLead.rotation.y+=Sn(this.copLead.rotation.y,r.yaw)*x,this.copWing.position.x+=(f-this.copWing.position.x)*g,this.copWing.position.z+=(p-this.copWing.position.z)*g,this.copWing.rotation.y+=Sn(this.copWing.rotation.y,r.yaw)*x,this._spinWheels(this.copLead,this.speed,t),this._spinWheels(this.copWing,this.speed,t),this.wantedLevel>=2){const m=this._sampleTrailBack(9.1+i*1.3),d=Math.cos(m.yaw),v=-Math.sin(m.yaw),M=Math.sin(this.sirenClock*.7)*.35,_=m.x+d*M,b=m.z+v*M;if(!this.tankUnit.visible){const w=this._sampleTrailBack(22);this.tankUnit.position.set(w.x,0,w.z),this.tankUnit.rotation.set(0,w.yaw,0),this.tankUnit.visible=!0}this.tankUnit.position.x+=(_-this.tankUnit.position.x)*Math.min(1,t*4.2),this.tankUnit.position.z+=(b-this.tankUnit.position.z)*Math.min(1,t*4.2),this.tankUnit.rotation.y+=Sn(this.tankUnit.rotation.y,m.yaw)*Math.min(1,t*5);const E=this.worldX-this.tankUnit.position.x,C=this.worldZ-this.tankUnit.position.z,L=Math.atan2(-E,-C),S=Sn(this.tankUnit.rotation.y,L);this.tankUnit.userData.turret.rotation.y+=(S-this.tankUnit.userData.turret.rotation.y)*Math.min(1,t*4.2),this.tankUnit.userData.trackTex&&(this.tankUnit.userData.trackTex.offset.y-=this.speed*t*.45),this._spinWheels(this.tankUnit,this.speed*.85,t)}if(this.wantedLevel>=3){const m=sn[this.headingIdx],d=Math.sin(this.sirenClock*.55)*5.6,v=this.worldX+m.fx*24+m.rx*d,M=this.worldZ+m.fz*24+m.rz*d,_=11.8+Math.sin(this.sirenClock*1.05)*1.1;this.heliUnit.visible||(this.heliUnit.position.set(v-m.fx*34,26,M-m.fz*34),this.heliUnit.rotation.set(0,this.carYaw,0),this.heliUnit.visible=!0,this.heliSpot.visible=!0),this.heliUnit.position.x+=(v-this.heliUnit.position.x)*Math.min(1,t*3.4),this.heliUnit.position.y+=(_-this.heliUnit.position.y)*Math.min(1,t*2.8),this.heliUnit.position.z+=(M-this.heliUnit.position.z)*Math.min(1,t*3.4);const b=this.carYaw+Math.cos(this.sirenClock*.55)*.35;this.heliUnit.rotation.y+=Sn(this.heliUnit.rotation.y,b)*Math.min(1,t*3.6),this.heliUnit.rotation.x=-.14,this.heliUnit.rotation.z=-Math.cos(this.sirenClock*.55)*.18,this.heliUnit.userData.mainRotor.rotation.y+=t*36,this.heliUnit.userData.tailRotor.rotation.x+=t*52;const E=this.worldX+Math.sin(this.sirenClock*1.8)*1,C=this.worldZ+Math.cos(this.sirenClock*1.4)*1;this.heliSpot.position.set(E,.045,C),this.heliUnit.userData.searchHub.lookAt(E,.25,C)}if(this.wantedLevel>=4){const m=this._sampleTrailBack(8.6+i*1.2),d=Math.cos(m.yaw),v=-Math.sin(m.yaw),M=m.x+d*(-4.25+Math.sin(this.sirenClock*1.5)*.22),_=m.z+v*(-4.25+Math.sin(this.sirenClock*1.5)*.22);if(!this.fbiUnit.visible){const b=this._sampleTrailBack(24);this.fbiUnit.position.set(b.x,0,b.z),this.fbiUnit.rotation.set(0,b.yaw,0),this.fbiUnit.visible=!0}this.fbiUnit.position.x+=(M-this.fbiUnit.position.x)*Math.min(1,t*5.4),this.fbiUnit.position.z+=(_-this.fbiUnit.position.z)*Math.min(1,t*5.4),this.fbiUnit.rotation.y+=Sn(this.fbiUnit.rotation.y,m.yaw)*x,this._spinWheels(this.fbiUnit,this.speed,t)}if(this.wantedLevel>=5){const m=this._sampleTrailBack(8.9+i*1.2),d=Math.cos(m.yaw),v=-Math.sin(m.yaw),M=m.x+d*(4.25-Math.sin(this.sirenClock*1.3)*.22),_=m.z+v*(4.25-Math.sin(this.sirenClock*1.3)*.22);if(!this.swatUnit.visible){const b=this._sampleTrailBack(26);this.swatUnit.position.set(b.x,0,b.z),this.swatUnit.rotation.set(0,b.yaw,0),this.swatUnit.visible=!0}this.swatUnit.position.x+=(M-this.swatUnit.position.x)*Math.min(1,t*4.8),this.swatUnit.position.z+=(_-this.swatUnit.position.z)*Math.min(1,t*4.8),this.swatUnit.rotation.y+=Sn(this.swatUnit.rotation.y,m.yaw)*Math.min(1,t*5.8),this._spinWheels(this.swatUnit,this.speed,t)}this._resolveCarCollisions(!this.turning)}_updateObstaclesAndCollisions(t,e){for(let o=this.obstacles.length-1;o>=0;o--){const r=this.obstacles[o];for(const g of r.userData.flashParts){const x=g.kind==="red"?.55+.45*Math.sin(this.sirenClock*11+o):.5+.5*Math.sin(this.sirenClock*8+o);g.mat.emissiveIntensity=1.8+x*4.8,g.sprite.material.opacity=.35+x*.65}const c=r.position.x-this.worldX,l=r.position.z-this.worldZ;if(c*c+l*l>48400){this.scene.remove(r),this.obstacles.splice(o,1);continue}const h=c*e.fx+l*e.fz,u=Math.abs(c*e.rx+l*e.rz),f=.88+r.userData.halfWidth,p=1.98+r.userData.halfDepth;if(u<f&&Math.abs(h)<p)return this._triggerBust(`You hit ${r.userData.label} and the cops caught you!`,r),!0;h<-32&&r.userData.headingIdx===this.headingIdx&&(this.scene.remove(r),this.obstacles.splice(o,1))}return!1}_updateBusting(t){this.bustTimer+=t;const e=sn[this.headingIdx];if(this.speed=Math.max(0,this.speed-38*t),this.worldX+=e.fx*this.speed*t,this.worldZ+=e.fz*this.speed*t,this._spinWheels(this.playerCar,this.speed,t),this.carYaw+=this.playerSpinVel*t,this.playerSpinVel*=Math.max(0,1-t*2.4),this.playerCar.position.set(this.worldX,0,this.worldZ),this.playerCar.rotation.set(0,this.carYaw,0),this.heliUnit&&this.heliUnit.visible&&(this.heliUnit.userData.mainRotor.rotation.y+=t*32,this.heliUnit.userData.tailRotor.rotation.x+=t*44,this.heliUnit.userData.searchHub.lookAt(this.worldX,.5,this.worldZ),this.heliSpot.position.set(this.worldX,.045,this.worldZ)),this.crashOnFire){const x=-Math.sin(this.carYaw),m=-Math.cos(this.carYaw);this.fx.emitWreckFire(this.worldX+x*1.45,this.worldZ+m*1.45,t)}for(const x of this.obstacles)x.userData.hit&&(x.position.x+=x.userData.vx*t,x.position.y+=x.userData.vy*t,x.position.z+=x.userData.vz*t,x.userData.vy-=26*t,x.rotation.x+=x.userData.rx*t,x.rotation.y+=x.userData.ry*t,x.rotation.z+=x.userData.rz*t,x.position.y<0&&(x.position.y=0,x.userData.vy*=-.35));const n=this.laneX- -fi,i=fi-this.laneX;let o,r,c,l,a,h;n>=3.4&&i>=3.4?(o=-3.45,r=2.6,c=-.32,l=3.45,a=2.6,h=.32):i>=n?(o=3.55,r=1.8,c=.32,l=1.2,a=6.6,h=-.18):(o=-3.55,r=1.8,c=-.32,l=-1.2,a=6.6,h=.18);const u=this.worldX-e.fx*r+e.rx*o,f=this.worldZ-e.fz*r+e.rz*o,p=this.worldX-e.fx*a+e.rx*l,g=this.worldZ-e.fz*a+e.rz*l;if(this.copLead.position.x+=(u-this.copLead.position.x)*Math.min(1,t*3.4),this.copLead.position.z+=(f-this.copLead.position.z)*Math.min(1,t*3.4),this.copLead.rotation.y+=Sn(this.copLead.rotation.y,e.yaw+c)*Math.min(1,t*3.5),this.copWing.position.x+=(p-this.copWing.position.x)*Math.min(1,t*3.1),this.copWing.position.z+=(g-this.copWing.position.z)*Math.min(1,t*3.1),this.copWing.rotation.y+=Sn(this.copWing.rotation.y,e.yaw+h)*Math.min(1,t*3.2),this._resolveCarCollisions(!0),this._spinWheels(this.copLead,this.speed+5,t),this._spinWheels(this.copWing,this.speed+5,t),this.copDistance=Math.max(0,this.copDistance-16*t),this.shakeIntensity=Math.max(0,this.shakeIntensity-.7*t),this.sound.update(t,{active:!0,speedRatio:this.speed/60,copCloseness:1,steerIntensity:0,nitroActive:!1,busted:!0}),this._emitHudUpdate(Math.round(this.speed*2.24),1,t),this.bustTimer>=1.55){this.state="gameover";const x=Math.floor(this.score),m=x>this.bestScore;m&&(this.bestScore=x),this._saveProgress(),this.callbacks.onGameOver&&this.callbacks.onGameOver({reason:this.bustedReason,score:x,bestScore:this.bestScore,isNewBest:m,distanceKm:(this.distance/1e3).toFixed(2),topSpeedMph:this.topSpeedMph,runCoins:this.runCoins,totalCoins:this.totalCoins})}}_updateGameOver(t){if(this.heliUnit&&this.heliUnit.visible&&(this.heliUnit.userData.mainRotor.rotation.y+=t*32,this.heliUnit.userData.tailRotor.rotation.x+=t*44,this.heliUnit.userData.searchHub.lookAt(this.worldX,.5,this.worldZ),this.heliSpot.position.set(this.worldX,.045,this.worldZ)),this.crashOnFire){const e=-Math.sin(this.carYaw),n=-Math.cos(this.carYaw);this.fx.emitWreckFire(this.worldX+e*1.45,this.worldZ+n*1.45,t)}this.sound.update(t,{active:!1,speedRatio:0,copCloseness:1,steerIntensity:0,nitroActive:!1,busted:!0})}_updatePoliceLights(){const t=Math.sin(this.sirenClock*16)>0,e=t?1:.08,n=t?.08:1;for(const o of[this.copLead,this.copWing,this.heliUnit,this.fbiUnit,this.swatUnit]){if(!o||!o.userData.redBeaconMat)continue;const r=o.userData;r.redBeaconMat.emissiveIntensity=t?7.5:.5,r.blueBeaconMat.emissiveIntensity=t?.5:7.5,r.redGlow.material.opacity=t?.95:.14,r.blueGlow.material.opacity=t?.14:.95,r.redLight&&r.blueLight&&(r.redLight.intensity=e*26,r.blueLight.intensity=n*26)}const i=this.spectateActive?0:this.state==="playing"?_e.clamp(1-this.copDistance/28,0,1):this.state==="busting"||this.state==="gameover"?1:.25;this.callbacks.onSirenFlash&&this.callbacks.onSirenFlash(t,i)}_spinWheels(t,e,n){const i=e*n*2.6;for(const o of t.userData.wheels)o.rotation.x-=i}_updateCamera(t){this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.2);const e=(Math.random()-.5)*this.shakeIntensity,n=(Math.random()-.5)*this.shakeIntensity,i=this.nitroActive?75:66;if(this.camera.fov+=(i-this.camera.fov)*Math.min(1,t*6),this.camera.updateProjectionMatrix(),this.garageOpen||this.state==="title"){const f=this.carYaw+this.sirenClock*.42;this.camera.position.set(this.worldX+Math.sin(f)*6.6,2.25,this.worldZ+Math.cos(f)*6.6),this.camera.lookAt(this.worldX,.85,this.worldZ);return}if(this.state==="busting"||this.state==="gameover"){const f=this.cameraYaw+Math.min(.65,this.bustTimer*.45),p=this.worldX+Math.sin(f)*11.2+e,g=this.worldZ+Math.cos(f)*11.2;this.camera.position.lerp(new U(p,4.3+n,g),Math.min(1,t*4.5)),this.camera.lookAt(this.worldX,.95,this.worldZ);return}const o=this.turning?this.carYaw:sn[this.headingIdx].yaw,r=this.turning?8.5:7;this.cameraYaw+=Sn(this.cameraYaw,o)*Math.min(1,t*r);const c=-Math.sin(this.cameraYaw),l=-Math.cos(this.cameraYaw),a=this.nitroActive?18.6:17.8,h=this.worldX-c*a+e,u=this.worldZ-l*a;this.camera.position.x+=(h-this.camera.position.x)*Math.min(1,t*11),this.camera.position.y+=(5.45-this.camera.position.y)*Math.min(1,t*6)+n,this.camera.position.z+=(u-this.camera.position.z)*Math.min(1,t*11),this.camera.lookAt(this.worldX+c*9.5,1.35,this.worldZ+l*9.5)}_emitHudUpdate(t,e,n=.016){this.callbacks.onHudUpdate&&(this.hudAccum+=n,!(this.hudAccum<.065)&&(this.hudAccum=0,this.callbacks.onHudUpdate({score:Math.floor(this.score),bestScore:Math.max(this.bestScore,Math.floor(this.score)),distanceKm:(this.distance/1e3).toFixed(2),coins:this.totalCoins,runCoins:this.runCoins,speedMph:t,nitro:Math.round(this.nitro),copDistance:Math.max(0,Math.round(this.copDistance)),copCloseness:e,wantedLevel:this.wantedLevel,mapState:{x:this.worldX,z:this.worldZ,yaw:this.carYaw,cop1X:this.copLead.position.x,cop1Z:this.copLead.position.z,cop2X:this.copWing.position.x,cop2Z:this.copWing.position.z,tank:this.tankUnit&&this.tankUnit.visible?{x:this.tankUnit.position.x,z:this.tankUnit.position.z}:null,heli:this.heliUnit&&this.heliUnit.visible?{x:this.heliUnit.position.x,z:this.heliUnit.position.z}:null,fbi:this.fbiUnit&&this.fbiUnit.visible?{x:this.fbiUnit.position.x,z:this.fbiUnit.position.z}:null,swat:this.swatUnit&&this.swatUnit.visible?{x:this.swatUnit.position.x,z:this.swatUnit.position.z}:null}})))}_render(){this.renderer.render(this.scene,this.camera)}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}}const tc=document.getElementById("game-canvas"),Ws=document.getElementById("start-screen"),Os=document.getElementById("gameover-screen"),ei=document.getElementById("garage-screen"),ec=document.getElementById("hud"),Gr=document.getElementById("siren-vignette"),Lx=document.getElementById("hud-score"),Dx=document.getElementById("hud-distance"),wh=document.getElementById("hud-coins"),Ux=document.getElementById("hud-speed"),Nx=document.getElementById("hud-nitro-pct"),Fx=document.getElementById("hud-nitro-fill"),zx=document.getElementById("hud-cop-bar"),Ox=document.getElementById("hud-cop-marker"),kx=document.getElementById("hud-cop-distance"),Bx=document.getElementById("hud-chase-status"),bl=document.getElementById("hud-wanted-stars"),Gx=document.getElementById("hud-best"),Do=document.getElementById("btn-sound"),Ia=document.getElementById("minimap-canvas"),Hx=Ia?Ia.getContext("2d"):null,nc=document.getElementById("spectate-hud"),Vx=document.getElementById("spec-coords"),Wx=document.getElementById("spec-speed"),La=document.getElementById("spec-minimap-canvas"),Xx=La?La.getContext("2d"):null;function Tl(s,t=Ia,e=Hx){if(!e||!s)return;const n=e,i=t.width,o=14,r=360,c=p=>o+(p+180)/r*(i-o*2);n.fillStyle="#0c111d",n.fillRect(0,0,i,i);const l=90/r*(i-o*2);for(const p of Tx){const g=c(p.bx),x=c(p.bz);n.fillStyle=p.isFountain?"rgba(20, 68, 72, 0.92)":"rgba(28, 36, 54, 0.92)",n.fillRect(g-l*.5,x-l*.5,l,l),p.isFountain?(n.fillStyle="#2de2ff",n.beginPath(),n.arc(g,x,8.5,0,Math.PI*2),n.fill(),n.strokeStyle="#d8f8ff",n.lineWidth=1.6,n.stroke()):(n.fillStyle=p.color,n.font="bold 7px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(p.label,g,x))}n.strokeStyle="#525f7a",n.lineWidth=4.5;const a=c(-162),h=c(162);for(const p of Je){const g=c(p);n.beginPath(),n.moveTo(g,a),n.lineTo(g,h),n.stroke(),n.beginPath(),n.moveTo(a,g),n.lineTo(h,g),n.stroke()}for(const[p,g,x]of[[s.cop1X,s.cop1Z,"#ff2a4b"],[s.cop2X,s.cop2Z,"#2288ff"]])p==null||g==null||(n.fillStyle=x,n.beginPath(),n.arc(c(p),c(g),3.6,0,Math.PI*2),n.fill());if(s.tank&&(n.fillStyle="#89b050",n.fillRect(c(s.tank.x)-4,c(s.tank.z)-4,8,8)),s.fbi&&(n.fillStyle="#111622",n.strokeStyle="#ffd24d",n.lineWidth=1.6,n.beginPath(),n.arc(c(s.fbi.x),c(s.fbi.z),4,0,Math.PI*2),n.fill(),n.stroke()),s.swat&&(n.fillStyle="#3b82f6",n.strokeStyle="#ffffff",n.lineWidth=1.2,n.fillRect(c(s.swat.x)-4,c(s.swat.z)-4,8,8),n.strokeRect(c(s.swat.x)-4,c(s.swat.z)-4,8,8)),s.heli){const p=c(s.heli.x),g=c(s.heli.z);n.strokeStyle="#2de2ff",n.lineWidth=1.8,n.beginPath(),n.moveTo(p-5,g),n.lineTo(p+5,g),n.moveTo(p,g-5),n.lineTo(p,g+5),n.stroke()}const u=c(s.x),f=c(s.z);n.save(),n.translate(u,f),n.rotate(-s.yaw),n.fillStyle="#ffbe2e",n.beginPath(),n.moveTo(0,-6.5),n.lineTo(4.5,5),n.lineTo(0,2.5),n.lineTo(-4.5,5),n.closePath(),n.fill(),n.restore()}const yh=document.getElementById("title-coins"),Yx=document.getElementById("gameover-reason"),qx=document.getElementById("go-score"),Zx=document.getElementById("go-distance"),$x=document.getElementById("go-coins"),Sh=document.getElementById("go-total-coins"),Kx=document.getElementById("go-topspeed"),El=document.getElementById("go-new-best"),Jx=document.getElementById("garage-coins"),jx=document.getElementById("garage-owned-count"),Al=document.getElementById("garage-filters"),Ho=document.getElementById("garage-cards"),Qx=document.getElementById("garage-car-meta"),t2=document.getElementById("garage-car-name"),e2=document.getElementById("garage-car-tagline"),n2=document.getElementById("g-stat-speed"),i2=document.getElementById("g-stat-handling"),s2=document.getElementById("g-stat-nitro"),On=document.getElementById("btn-garage-action"),o2=document.getElementById("btn-garage-prev"),r2=document.getElementById("btn-garage-next");let Cl=null,bh="title",Be=null,Qi="All";const ee=new Ix(tc,{onStateChange(s){s==="playing"&&(Ws.classList.add("hidden"),Os.classList.add("hidden"),ei.classList.add("hidden"),nc.classList.add("hidden"),ec.classList.remove("hidden"))},onSpectateUpdate(s){Vx.textContent=`X: ${s.x} • Y: ${s.y} • Z: ${s.z}`,Wx.textContent=`SPEED: ${s.speed} m/s`,Tl(s.mapState,La,Xx)},onHudUpdate(s){Lx.textContent=s.score.toLocaleString(),Dx.textContent=`${s.distanceKm} km`,wh.textContent=`🪙 ${s.coins.toLocaleString()}`,Ux.textContent=String(s.speedMph),Nx.textContent=`${s.nitro}%`,Fx.style.width=`${s.nitro}%`,Gx.textContent=`BEST: ${s.bestScore.toLocaleString()}`;const t=Math.max(8,Math.min(96,Math.round(s.copCloseness*96)));zx.style.width=`${t}%`,Ox.style.left=`${t}%`,kx.textContent=s.copDistance>0?`COPS: ${s.copDistance}m BEHIND`:"COPS RIGHT ON YOU!";const e=s.wantedLevel||1;bl&&(bl.textContent="★".repeat(e)+"☆".repeat(5-e));const n=["POLICE IN PURSUIT","TANK DEPLOYED!","CHOPPER OVERHEAD!","FBI JOINED CHASE!","MAX HEAT • SWAT CONVOY!"];Bx.textContent=s.copCloseness>.78?"WARNING: CLOSING IN!":n[e-1]||"POLICE IN PURSUIT",Tl(s.mapState)},onSirenFlash(s,t){const e=t<.15?0:s?1:2;if(e===Cl)return;if(Cl=e,e===0){Gr.style.opacity="0";return}const n=Math.min(.4,t*.34).toFixed(2),i=s?`rgba(255, 32, 68, ${n})`:`rgba(34, 136, 255, ${n})`;Gr.style.opacity="1",Gr.style.boxShadow=`inset 0 0 110px 16px ${i}`},onGameOver(s){Yx.textContent=s.reason,qx.textContent=s.score.toLocaleString(),Zx.textContent=`${s.distanceKm} km`,$x.textContent=`+🪙 ${s.runCoins}`,Sh.textContent=`🪙 ${s.totalCoins.toLocaleString()}`,yh.textContent=`🪙 ${s.totalCoins.toLocaleString()}`,Kx.textContent=`${s.topSpeedMph} MPH`,s.isNewBest?El.classList.remove("hidden"):El.classList.add("hidden"),Os.classList.remove("hidden")}});function ic(){const s=ee.getGarageState();yh.textContent=`🪙 ${s.coins.toLocaleString()}`,Sh.textContent=`🪙 ${s.coins.toLocaleString()}`,Jx.textContent=s.coins.toLocaleString(),wh.textContent=`🪙 ${s.coins.toLocaleString()}`}function Da(s){return Qi==="All"?s.catalog:Qi==="Owned"?s.catalog.filter(t=>s.ownedCars.includes(t.id)):s.catalog.filter(t=>t.tier===Qi)}function ks(s=!1){const t=ee.getGarageState();ic(),jx.textContent=`${t.ownedCars.length} / ${t.catalog.length} OWNED`;const e=["All","Owned","Street","Sport","Muscle","Super","Hyper","Legend"];Al.innerHTML="";for(const a of e){const h=document.createElement("button");h.className=`filter-pill${a===Qi?" active":""}`;const u=a==="All"?t.catalog.length:a==="Owned"?t.ownedCars.length:t.catalog.filter(f=>f.tier===a).length;h.textContent=`${a} (${u})`,h.addEventListener("click",()=>{Qi=a;const f=Da(ee.getGarageState());f.length>0&&!f.some(p=>p.id===Be)&&(Be=f[0].id,ee.previewCar(Be)),ks(!0)}),Al.appendChild(h)}const n=Da(t);(!Be||!t.catalog.some(a=>a.id===Be))&&(Be=t.selectedCarId);const i=t.catalog.find(a=>a.id===Be)||t.catalog[0],o=t.ownedCars.includes(i.id),r=t.selectedCarId===i.id,c=t.coins>=i.price;Qx.textContent=`#${i.index} / ${t.catalog.length} • ${i.tier.toUpperCase()} • ${i.finish.toUpperCase()}`,t2.textContent=i.name,e2.textContent=i.tagline,n2.style.width=`${i.stats.speed}%`,i2.style.width=`${i.stats.handling}%`,s2.style.width=`${i.stats.nitro}%`,r?(On.textContent="✓ EQUIPPED",On.disabled=!0):o?(On.textContent="EQUIP CAR",On.disabled=!1):c?(On.textContent=`BUY — 🪙 ${i.price}`,On.disabled=!1):(On.textContent=`NEED 🪙 ${i.price}`,On.disabled=!0),Ho.innerHTML="";let l=null;for(const a of n){const h=t.ownedCars.includes(a.id),u=t.selectedCarId===a.id,f=document.createElement("button");f.className=`car-card${a.id===Be?" active":""}`,f.innerHTML=`
      <div class="car-card-top">
        <span>#${a.index}</span>
        <span>${a.tier.toUpperCase()}</span>
      </div>
      <div class="car-swatch" style="background: ${a.swatch}"></div>
      <div class="car-card-name">${a.name}</div>
      <div class="car-card-status${h?" owned":""}">
        ${u?"✓ EQUIPPED":h?"OWNED":`🪙 ${a.price}`}
      </div>
    `,f.addEventListener("click",()=>{Be=a.id,ee.previewCar(a.id),ks(!1)}),a.id===Be&&(l=f),Ho.appendChild(f)}s&&l&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function Vo(s){const t=ee.getGarageState(),e=Da(t);if(e.length===0)return;const n=e.findIndex(o=>o.id===Be),i=((n<0?0:n)+s+e.length)%e.length;Be=e[i].id,ee.previewCar(Be),ks(!0)}function Th(s){bh=s;const t=ee.getGarageState();Qi="All",Be=t.selectedCarId,ee.setGarageOpen(!0),ee.previewCar(Be),Ws.classList.add("hidden"),Os.classList.add("hidden"),ec.classList.add("hidden"),ei.classList.remove("hidden"),ks(!0)}function Eh(){ee.setGarageOpen(!1),ei.classList.add("hidden"),ic(),bh==="gameover"?Os.classList.remove("hidden"):Ws.classList.remove("hidden")}function ir(s){ei.classList.contains("hidden")||(ee.setGarageOpen(!1),ei.classList.add("hidden")),Ws.classList.add("hidden"),Os.classList.add("hidden"),ec.classList.add("hidden"),nc.classList.remove("hidden"),document.body.classList.add("spectating"),ee.setSpectateMode(!0)}function Ah(){ee.spectateActive&&(ee.setSpectateMode(!1),nc.classList.add("hidden"),document.body.classList.remove("spectating","dragging"),Ws.classList.remove("hidden"))}ic();document.getElementById("btn-start").addEventListener("click",()=>{ee.startGame()});document.getElementById("btn-restart").addEventListener("click",()=>{ee.startGame()});document.getElementById("btn-open-garage").addEventListener("click",()=>{Th("title")});document.getElementById("btn-go-garage").addEventListener("click",()=>{Th("gameover")});document.getElementById("btn-close-garage").addEventListener("click",()=>{Eh()});document.getElementById("btn-title-spectate").addEventListener("click",()=>{ir()});document.getElementById("btn-hud-spectate").addEventListener("click",()=>{ir()});document.getElementById("btn-go-spectate").addEventListener("click",()=>{ir()});document.getElementById("btn-exit-spectate").addEventListener("click",()=>{Ah()});let Wo=!1,Ua=0,Na=0;tc.addEventListener("mousedown",s=>{ee.spectateActive&&(Wo=!0,Ua=s.clientX,Na=s.clientY,document.body.classList.add("dragging"))});window.addEventListener("mousemove",s=>{if(!Wo||!ee.spectateActive)return;const t=s.clientX-Ua,e=s.clientY-Na;Ua=s.clientX,Na=s.clientY,ee.rotateSpectateCamera(-t*.0042,-e*.0036)});window.addEventListener("mouseup",()=>{Wo&&(Wo=!1,document.body.classList.remove("dragging"))});tc.addEventListener("wheel",s=>{ee.spectateActive&&(s.preventDefault(),ee.adjustSpectateSpeed(s.deltaY<0?8:-8))},{passive:!1});On.addEventListener("click",()=>{if(!Be)return;ee.buyOrEquipCar(Be).ok&&ks(!1)});o2.addEventListener("click",()=>Vo(-1));r2.addEventListener("click",()=>Vo(1));Ho.addEventListener("wheel",s=>{Math.abs(s.deltaY)>Math.abs(s.deltaX)&&(s.preventDefault(),Ho.scrollLeft+=s.deltaY*1.6)},{passive:!1});Do.addEventListener("click",()=>{const s=ee.toggleSound();Do.textContent=s?"🔊":"🔇",Do.blur()});const Xo={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"nitro",ShiftLeft:"nitro",ShiftRight:"nitro"},Yo={KeyW:"forward",KeyS:"back",KeyA:"left",KeyD:"right",Space:"up",KeyE:"up",KeyQ:"down",KeyC:"down",ControlLeft:"down",ControlRight:"down",ShiftLeft:"fast",ShiftRight:"fast",ArrowLeft:"lookLeft",ArrowRight:"lookRight",ArrowUp:"lookUp",ArrowDown:"lookDown"};window.addEventListener("keydown",s=>{if(ee.spectateActive){if(s.code==="Escape"||s.code==="KeyF"&&!s.repeat){s.preventDefault(),Ah();return}s.code in Yo&&(s.preventDefault(),ee.setSpectateKey(Yo[s.code],!0));return}if(!ei.classList.contains("hidden")){s.code==="Escape"?Eh():s.code==="ArrowLeft"||s.code==="KeyA"?(s.preventDefault(),Vo(-1)):(s.code==="ArrowRight"||s.code==="KeyD")&&(s.preventDefault(),Vo(1));return}if(s.code==="KeyF"&&!s.repeat){s.preventDefault(),ee.state==="playing"||ee.state,ir();return}if(s.code in Xo&&(s.preventDefault(),ee.setInput(Xo[s.code],!0)),s.code==="KeyQ"&&!s.repeat)ee.queueTurn(-1);else if(s.code==="KeyE"&&!s.repeat)ee.queueTurn(1);else if(s.code==="KeyM"&&!s.repeat){const e=ee.toggleSound();Do.textContent=e?"🔊":"🔇"}else((s.code==="Enter"||s.code==="Space")&&ee.state==="title"&&ei.classList.contains("hidden")||(s.code==="KeyR"||s.code==="Enter")&&ee.state==="gameover"&&ei.classList.contains("hidden"))&&(s.preventDefault(),ee.startGame())});window.addEventListener("keyup",s=>{s.code in Yo&&ee.setSpectateKey(Yo[s.code],!1),s.code in Xo&&ee.setInput(Xo[s.code],!1)});function sc(s,t){const e=document.getElementById(s);if(!e)return;const n=o=>{o.preventDefault(),ee.setInput(t,!0)},i=o=>{o.preventDefault(),ee.setInput(t,!1)};e.addEventListener("touchstart",n,{passive:!1}),e.addEventListener("touchend",i,{passive:!1}),e.addEventListener("touchcancel",i,{passive:!1}),e.addEventListener("mousedown",n),e.addEventListener("mouseup",i),e.addEventListener("mouseleave",i)}sc("touch-left-btn","left");sc("touch-right-btn","right");sc("touch-nitro-btn","nitro");
