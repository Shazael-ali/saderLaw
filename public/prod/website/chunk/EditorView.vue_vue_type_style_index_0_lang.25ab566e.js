var v=(t,e,r)=>{if(!e.has(t))throw TypeError("Cannot "+r)};var y=(t,e,r)=>(v(t,e,"read from private field"),r?r.call(t):e.get(t)),j=(t,e,r)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,r)},x=(t,e,r,a)=>(v(t,e,"write to private field"),a?a.call(t,r):e.set(t,r),r);import{u as M}from"./mf9abf691f893f8d3.81c4b557.js";import{m as T,a as z}from"./m4b0a411a2715d124.59c4217e.js";import{d as P,f as B,o as I,h as V,i as C,j as E}from"./m65f5fa544a1740a1.67467161.js";import{r as q,u as O}from"./m6da39757f54588d4.9f03e74e.js";const p=(t,e)=>(t=Math.ceil(t),e=Math.floor(e),Math.floor(Math.random()*(e-t+1)+t)),H=(t="id")=>`${t}-${p(1e3,9999)}-${p(1e5,999999)}-${p(1e3,9999)}-${p(1e6,9999999)}-${p(1e3,9999)}-${p(1e7,99999999)}`;function k(t,e=!1){if(typeof t>"u"||t===null)return"";var r=e||typeof e>"u"?"<br />":"<br>";return(t+"").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,"$1"+r+"$2")}function L(t){const{path:e,size:r,viewBox:a,attrs:s,color:l}={size:24,viewBox:"0 0 24 24",attrs:{},...t??{}},o=Object.keys(s).map(n=>`${n}="${s[n]}"`).join(" ");return Object.hasOwn(s,"style")&&s.style.includes("--r")&&(s.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${r}"
		height="${r}"
		viewBox="${a}"
		class="${`${l?"text":"default"}-${l??"color"}`}"
		${o}
	>
		<path d="${e}" style="fill: currentColor" />
	</svg>
	`}const ke=t=>{if(/^rgba/.test(t)){const e=t.replace(/^rgba?\(|\s+|\)$/g,"").split(",");let r=`#${((1<<24)+(parseInt(e[0],10)<<16)+(parseInt(e[1],10)<<8)+parseInt(e[2],10)).toString(16).slice(1)}`;if(e[4]){const s=(Math.round(255)+65536).toString(16).substr(-2).toUpperCase();r+=s}return r}return t},Se=t=>{const e=s=>{const l={hex:s};let o=l.hex.substring(1),n=parseInt(o.substring(0,2),16)/255,c=parseInt(o.substring(2,4),16)/255,d=parseInt(o.substring(4,6),16)/255,u=Math.max.apply(Math,[n,c,d]),b=Math.min.apply(Math,[n,c,d]),h=u-b,f=0,m=u,_=0;return m>0&&(_=h/m,_>0&&(n==u?(f=60*((c-b-(d-b))/h),f<0&&(f+=360)):c==u?f=120+60*((d-b-(n-b))/h):d==u&&(f=240+60*((n-b-(c-b))/h)))),l.chroma=h,l.hue=f,l.sat=_,l.val=m,l.luma=.3*n+.59*c+.11*d,l.red=parseInt(o.substring(0,2),16),l.green=parseInt(o.substring(2,4),16),l.blue=parseInt(o.substring(4,6),16),l},r=s=>s.sort(function(l,o){return l.luma-o.luma}),a=[];return t.forEach(s=>{a.push(e(s))}),r(a)};var g;class i{constructor(e){j(this,g,void 0);this.block=e,x(this,g,H("block"))}get id(){return`${y(this,g)}-${this.block.id}`}get classes(){return[]}}g=new WeakMap;class A extends i{render(){const{text:e,level:r,alignment:a}=this.block.data;return`
            <h${r} style="text-align: ${a};">${e}</h${r}>
        `}}const N=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));class U extends i{render(){const{text:e,alignment:r}=this.block.data;return`
            <p style="text-align: ${r};">${e}</p>
        `}}const D=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));class F extends i{render(){const{file:e,caption:r}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${r||e.url}" style="max-width: 100%;" >
                ${r&&`<figcaption>${r}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:r,withBackground:a}=this.block.data,s=[];return e==="true"&&s.push("image-border"),r==="true"&&s.push("image-stretched"),a==="true"&&s.push("image-bg"),s}}const G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class J extends i{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const K=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));class Q extends i{render(){var s,l,o;const{withHeadings:e,content:r}=this.block.data;let a="";return e==="true"&&(a=`
                <thead>
                    <tr>
                        ${((l=(s=r==null?void 0:r[0])==null?void 0:s.map(n=>`<th>${n}</th>`))==null?void 0:l.join(""))??""}
                    </tr>
                </thead>
            `,r.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${a}
                    <tbody>
                        ${((o=r==null?void 0:r.map(n=>{var c;return`
                            <tr>${((c=n==null?void 0:n.map(d=>`<td>${d}</td>`))==null?void 0:c.join(""))??""}</tr>
                        `}))==null?void 0:o.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const R=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"}));class W extends i{render(){const{service:e,source:r,embed:a,width:s=700,height:l=400,caption:o}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${l}px; flex-direction: column; overflow: hidden;">
                <iframe src="${a}" width="${s}" height="${l}" style="--width:${s}px;--height:${l}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${r}"></iframe>
                ${o?`<div class="caption">${o}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const X=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));class Y extends i{render(){return""}}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));class ee extends i{render(){const{text:e,caption:r,alignment:a}=this.block.data;return`
            <div class="text" style="text-align:${a}">${e}</div>
            <div class="caption">${r}</div>
        `}}const te=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));class re extends i{render(){const{items:e,style:r}=this.block.data;return w(r==="ordered"?"ol":"ul",e)}}function w(t,e){return`
            <${t}>
                ${e.map(({content:r,items:a=[]})=>`<li><div>${r}</div>${w(t,a)}</li>`).join("")}
            </${t}>
        `}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));class se extends i{render(){const{items:e,style:r}=this.block.data,a=r==="ordered"?"ol":"ul";return`
            <${a}>
                ${e.map(({text:s,checked:l})=>`<li class="${l?"checked":""}">${L({path:l?T:z})}&nbsp;${s}</li>`).join("")}
            </${a}>
        `}}const le=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"}));class oe extends i{render(){const{type:e,message:r}=this.block.data;return`
            <div class="alert alert-${e}">${r}</div>
        `}}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));class ie extends i{render(){const{title:e,message:r}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${r}</p>
            </div>
        `}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"}));class de extends i{render(){const{link:e,meta:{image:{url:r},title:a,description:s,keywords:l,site_name:o}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${r});"></div>
                <div class="info">
                    <h4 class="title">${a}</h4>
                    <p class="description">${s}</p>
                    <div class="keywords">${l}</div>
                    <div class="site">${o}</div>
                </div>
            </a>
        `}}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));class be extends i{render(){const{name:e,bio:r,image:a}=this.block.data;return`
            <div class="card">
                <img src="${a.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${k(e)}</h5>
                    <p class="card-text">${k(r)}</p>
                </div>
            </div>
        `}}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})),S=Object.freeze(Object.defineProperty({__proto__:null,Author:fe,alert:ne,checklist:le,delimiter:Z,embed:X,header:N,image:G,linkTool:ue,list:ae,paragraph:D,quote:te,raw:K,table:R,warning:ce},Symbol.toStringTag,{value:"Module"})),$={"call-out":t=>`<div class="tunes tunes-call-out">${t}</div>`,citation:t=>`<div class="tunes tunes-citation">${t}</div>`,details:t=>`<div class="tunes tunes-details">${t}</div>`},pe=Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})),he=Object.freeze(Object.defineProperty({__proto__:null,textVariant:pe},Symbol.toStringTag,{value:"Module"}));function ge(t,e){var r;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(he,"textVariant")){const a=($==null?void 0:$[(r=e.tunes)==null?void 0:r.textVariant])??null;if(a)return a(t)}return t}function $e(t){var r,a;const e=[];return(a=(r=t==null?void 0:t.blocks)==null?void 0:r.forEach)==null||a.call(r,s=>{if(Object.hasOwn(S,s.type)){const l=S[s.type].default,o=new l(s);e.push(`
                <div id="${o.id}" class="block block-${s.type} ${o.classes.join(" ")}">
                    ${ge(o.render(),s)}
                </div>
            `)}}),e.join("")??""}const me={class:"editor-view-wrapper"},_e=["innerHTML"],we=P({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(t){M(o=>({"127b79cf":O(r),"0f1ab155":O(a)}));const e=q(null),r=t.rtl?"rtl":"ltr",a=t.rtl?"right !important":"left",s=B(()=>$e(t.content)),l=()=>{var n,c;(((c=(n=e.value)==null?void 0:n.querySelectorAll)==null?void 0:c.call(n,".block-embed"))??[]).forEach(d=>{const u=d.querySelector("iframe");u&&u.addEventListener("load",b=>{})})};return I(()=>{l()}),(o,n)=>(V(),C("div",me,[E("div",{ref_key:"container",ref:e,innerHTML:s.value,class:"editor-view"},null,8,_e)]))}});export{we as _,ke as r,Se as s};
