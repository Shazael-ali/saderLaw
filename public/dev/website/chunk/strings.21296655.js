const l=(t,e)=>(t=Math.ceil(t),e=Math.floor(e),Math.floor(Math.random()*(e-t+1)+t)),d=(t="id")=>`${t}-${l(1e3,9999)}-${l(1e5,999999)}-${l(1e3,9999)}-${l(1e6,9999999)}-${l(1e3,9999)}-${l(1e7,99999999)}`;function x(t="id"){const s=new Date().getTime();return`${t}-${s}-${l(1987,s)}-${l(2009,s)}`}function v(t,e=!1){if(typeof t>"u"||t===null)return"";var s=e||typeof e>"u"?"<br />":"<br>";return(t+"").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,"$1"+s+"$2")}function y(t){const{path:e,size:s,viewBox:p,attrs:n,color:r}={size:24,viewBox:"0 0 24 24",attrs:{},...t??{}},a=Object.keys(n).map(o=>`${o}="${n[o]}"`).join(" ");return Object.hasOwn(n,"style")&&n.style.includes("--r")&&(n.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${s}"
		height="${s}"
		viewBox="${p}"
		class="${`${r?"text":"default"}-${r??"color"}`}"
		${a}
	>
		<path d="${e}" style="fill: currentColor" />
	</svg>
	`}const I=t=>{if(/^rgba/.test(t)){const e=t.replace(/^rgba?\(|\s+|\)$/g,"").split(",");let s=`#${((1<<24)+(parseInt(e[0],10)<<16)+(parseInt(e[1],10)<<8)+parseInt(e[2],10)).toString(16).slice(1)}`;if(e[4]){const n=(Math.round(255)+65536).toString(16).substr(-2).toUpperCase();s+=n}return s}return t},M=t=>{const e=n=>{const r={hex:n};let a=r.hex.substring(1),o=parseInt(a.substring(0,2),16)/255,u=parseInt(a.substring(2,4),16)/255,c=parseInt(a.substring(4,6),16)/255,f=Math.max.apply(Math,[o,u,c]),i=Math.min.apply(Math,[o,u,c]),$=f-i,h=0,b=f,g=0;return b>0&&(g=$/b,g>0&&(o==f?(h=60*((u-i-(c-i))/$),h<0&&(h+=360)):u==f?h=120+60*((c-i-(o-i))/$):c==f&&(h=240+60*((o-i-(u-i))/$)))),r.chroma=$,r.hue=h,r.sat=g,r.val=b,r.luma=.3*o+.59*u+.11*c,r.red=parseInt(a.substring(0,2),16),r.green=parseInt(a.substring(2,4),16),r.blue=parseInt(a.substring(4,6),16),r},s=n=>n.sort(function(r,a){return r.luma-a.luma}),p=[];return t.forEach(n=>{p.push(e(n))}),s(p)};export{d as a,x as c,y as i,v as n,I as r,M as s};
//# sourceMappingURL=strings.21296655.js.map
