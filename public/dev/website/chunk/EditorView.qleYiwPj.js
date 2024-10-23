var h=r=>{throw TypeError(r)};var m=(r,e,t)=>e.has(r)||h("Cannot "+t);var _=(r,e,t)=>(m(r,e,"read from private field"),t?t.call(r):e.get(r)),g=(r,e,t)=>e.has(r)?h("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(r):e.set(r,t),$=(r,e,t,a)=>(m(r,e,"write to private field"),a?a.call(r,t):e.set(r,t),t);import{u as x}from"./m3cc5601133966516.Bput2oPY.js";import{a as S,i as w,n as v}from"./strings.BS2nv7ol.js";import{m as T,a as M}from"./m4b0a411a2715d124.BOR5gQ69.js";import{r as z,u as y}from"./mf3266369c559e50d.BaN13sSS.js";import{d as P,i as V,b as E,j as B,k as q,l as C}from"./m61ceae0cdb8e6df7.CCPAZ3jL.js";import{_ as L}from"./_plugin-vue_export-helper.DlAUqK2U.js";var c;class i{constructor(e){g(this,c);this.block=e,$(this,c,S("block"))}get id(){return`${_(this,c)}-${this.block.id}`}get classes(){return[]}}c=new WeakMap;class H extends i{render(){const{text:e,level:t,alignment:a}=this.block.data;return`
            <h${t} style="text-align: ${a};">${e}</h${t}>
        `}}const A=Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"}));class I extends i{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const N=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"}));class D extends i{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:a}=this.block.data,l=[];return e==="true"&&l.push("image-border"),t==="true"&&l.push("image-stretched"),a==="true"&&l.push("image-bg"),l}}const F=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));class G extends i{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const J=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));class K extends i{render(){var l,s,o;const{withHeadings:e,content:t}=this.block.data;let a="";return e==="true"&&(a=`
                <thead>
                    <tr>
                        ${((s=(l=t==null?void 0:t[0])==null?void 0:l.map(n=>`<th>${n}</th>`))==null?void 0:s.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${a}
                    <tbody>
                        ${((o=t==null?void 0:t.map(n=>{var u;return`
                            <tr>${((u=n==null?void 0:n.map(d=>`<td>${d}</td>`))==null?void 0:u.join(""))??""}</tr>
                        `}))==null?void 0:o.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"}));class R extends i{render(){const{service:e,source:t,embed:a,width:l=700,height:s=400,caption:o}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${s}px; flex-direction: column; overflow: hidden;">
                <iframe src="${a}" width="${l}" height="${s}" style="--width:${l}px;--height:${s}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${o?`<div class="caption">${o}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const U=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));class W extends i{render(){return""}}const X=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));class Y extends i{render(){const{text:e,caption:t,alignment:a}=this.block.data;return`
            <div class="text" style="text-align:${a}">${e}</div>
            <div class="caption">${t}</div>
        `}}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));class ee extends i{render(){const{items:e,style:t}=this.block.data;return O(t==="ordered"?"ol":"ul",e)}}function O(r,e){return`
            <${r}>
                ${e.map(({content:t,items:a=[]})=>`<li><div>${t}</div>${O(r,a)}</li>`).join("")}
            </${r}>
        `}const te=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));class re extends i{render(){const{items:e,style:t}=this.block.data,a=t==="ordered"?"ol":"ul";return`
            <${a}>
                ${e.map(({text:l,checked:s})=>`<li class="${s?"checked":""}">${w({path:s?T:M})}&nbsp;${l}</li>`).join("")}
            </${a}>
        `}}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));class le extends i{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const se=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class oe extends i{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));class ne extends i{render(){const{link:e,meta:{image:{url:t},title:a,description:l,keywords:s,site_name:o}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${a}</h4>
                    <p class="description">${l}</p>
                    <div class="keywords">${s}</div>
                    <div class="site">${o}</div>
                </div>
            </a>
        `}}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));class ce extends i{render(){const{name:e,bio:t,image:a}=this.block.data;return`
            <div class="card">
                <img src="${a.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${v(e)}</h5>
                    <p class="card-text">${v(t)}</p>
                </div>
            </div>
        `}}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})),j=Object.freeze(Object.defineProperty({__proto__:null,Author:ue,alert:se,checklist:ae,delimiter:X,embed:U,header:A,image:F,linkTool:de,list:te,paragraph:N,quote:Z,raw:J,table:Q,warning:ie},Symbol.toStringTag,{value:"Module"})),b={"call-out":r=>`<div class="tunes tunes-call-out">${r}</div>`,citation:r=>`<div class="tunes tunes-citation">${r}</div>`,details:r=>`<div class="tunes tunes-details">${r}</div>`},be=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),fe=Object.freeze(Object.defineProperty({__proto__:null,textVariant:be},Symbol.toStringTag,{value:"Module"}));function pe(r,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(fe,"textVariant")){const a=(b==null?void 0:b[(t=e.tunes)==null?void 0:t.textVariant])??null;if(a)return a(r)}return r}function he(r){var t,a;const e=[];return(a=(t=r==null?void 0:r.blocks)==null?void 0:t.forEach)==null||a.call(t,l=>{if(Object.hasOwn(j,l.type)){const s=j[l.type].default,o=new s(l);e.push(`
                <div id="${o.id}" class="block block-${l.type} ${o.classes.join(" ")}">
                    ${pe(o.render(),l)}
                </div>
            `)}}),e.join("")??""}const me=P({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(r,{expose:e}){e(),x(u=>({"127b79cf":y(a),"0f1ab155":y(l)}));const t=z(null),a=r.rtl?"rtl":"ltr",l=r.rtl?"right !important":"left",s=V(()=>he(r.content)),o=()=>{var d,f;(((f=(d=t.value)==null?void 0:d.querySelectorAll)==null?void 0:f.call(d,".block-embed"))??[]).forEach(k=>{const p=k.querySelector("iframe");p&&p.addEventListener("load",ve=>{})})};E(()=>{o()});const n={container:t,direction:a,align:l,html:s,adjustEmbedIframes:o};return Object.defineProperty(n,"__isScriptSetup",{enumerable:!1,value:!0}),n}}),_e={class:"editor-view-wrapper"},ge=["innerHTML"];function $e(r,e,t,a,l,s){return B(),q("div",_e,[C("div",{ref:"container",innerHTML:a.html,class:"editor-view"},null,8,ge)])}const Te=L(me,[["render",$e],["__file","EditorView.vue"]]);export{Te as E};
//# sourceMappingURL=EditorView.qleYiwPj.js.map
