/* Ältere TV-Browser: fehlende Funktionen nachrüsten */
(function(){
var d=function(o,n,f){if(!o[n])Object.defineProperty(o,n,{value:f,writable:true,configurable:true,enumerable:false})};
if(typeof globalThis==='undefined')window.globalThis=window;
var at=function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]};d(Array.prototype,'at',at);d(String.prototype,'at',at);
d(Array.prototype,'flat',function(n){n=n===undefined?1:n;return this.reduce(function(a,b){return a.concat(Array.isArray(b)&&n>0?(n>1?b.flat(n-1):b):[b])},[])});
d(Array.prototype,'flatMap',function(f,t){return this.map(f,t).flat()});
d(Array.prototype,'includes',function(x){return this.indexOf(x)>=0});
d(Array.prototype,'findLast',function(f){for(var i=this.length-1;i>=0;i--)if(f(this[i],i,this))return this[i]});
d(String.prototype,'replaceAll',function(a,b){return a instanceof RegExp?this.replace(a,b):this.split(a).join(typeof b==='function'?b(a):b)});
d(String.prototype,'matchAll',function(r){var o=[],m,q=new RegExp(r.source,r.flags.indexOf('g')<0?r.flags+'g':r.flags);while((m=q.exec(this))){o.push(m);if(m[0]==='')q.lastIndex++}return o});
var pad=function(s,n,c,v){s=String(s);c=c===undefined?' ':String(c);var p='';while(p.length<n-s.length)p+=c;p=p.slice(0,Math.max(0,n-s.length));return v?p+s:s+p};
d(String.prototype,'padStart',function(n,c){return pad(this,n,c,1)});d(String.prototype,'padEnd',function(n,c){return pad(this,n,c,0)});
d(Object,'entries',function(o){return Object.keys(o).map(function(k){return [k,o[k]]})});d(Object,'values',function(o){return Object.keys(o).map(function(k){return o[k]})});
d(Object,'fromEntries',function(l){var o={};Array.from(l).forEach(function(e){o[e[0]]=e[1]});return o});
if(window.NodeList&&!NodeList.prototype.forEach)NodeList.prototype.forEach=Array.prototype.forEach;
[Element.prototype,Document.prototype,DocumentFragment.prototype].forEach(function(P){d(P,'append',function(){for(var i=0;i<arguments.length;i++)this.appendChild(typeof arguments[i]==='object'?arguments[i]:document.createTextNode(arguments[i]))})});
d(Element.prototype,'toggleAttribute',function(n,f){var on=f===undefined?!this.hasAttribute(n):f;on?this.setAttribute(n,''):this.removeAttribute(n);return on});
d(Element.prototype,'replaceChildren',function(){this.textContent='';this.append.apply(this,arguments)});
if(window.Promise&&!Promise.prototype.finally)d(Promise.prototype,'finally',function(f){return this.then(function(v){return Promise.resolve(f()).then(function(){return v})},function(e){return Promise.resolve(f()).then(function(){throw e})})});
if(!window.AudioContext&&window.webkitAudioContext)window.AudioContext=window.webkitAudioContext;
/* Ohne Pointer-Ereignisse (Chrome unter 55): aus Maus-Ereignissen nachbauen */
if(!window.PointerEvent){[['mousedown','pointerdown'],['mousemove','pointermove'],['mouseup','pointerup']].forEach(function(m){document.addEventListener(m[0],function(e){var v=document.createEvent('MouseEvents');v.initMouseEvent(m[1],true,true,window,0,e.screenX,e.screenY,e.clientX,e.clientY,false,false,false,false,0,null);v.pointerId=1;v.pointerType='mouse';e.target.dispatchEvent(v);var p=e.target;while(p){var h=p['on'+m[1]];if(typeof h==='function')h.call(p,v);p=p.parentNode}},true)});
Element.prototype.setPointerCapture=function(){}}
})();
