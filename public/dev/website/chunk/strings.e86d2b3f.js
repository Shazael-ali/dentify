const d=(t,e)=>{const n=t.__vccOpts||t;for(const[l,r]of e)n[l]=r;return n},h=(t,e)=>(t=Math.ceil(t),e=Math.floor(e),Math.floor(Math.random()*(e-t+1)+t)),v=(t="id")=>`${t}-${h(1e3,9999)}-${h(1e5,999999)}-${h(1e3,9999)}-${h(1e6,9999999)}-${h(1e3,9999)}-${h(1e7,99999999)}`;function x(t,e=!1){if(typeof t>"u"||t===null)return"";var n=e||typeof e>"u"?"<br />":"<br>";return(t+"").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,"$1"+n+"$2")}function y(t){const{path:e,size:n,viewBox:l,attrs:r,color:s}={size:24,viewBox:"0 0 24 24",attrs:{},...t??{}},a=Object.keys(r).map(o=>`${o}="${r[o]}"`).join(" ");return Object.hasOwn(r,"style")&&r.style.includes("--r")&&(r.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${n}"
		height="${n}"
		viewBox="${l}"
		class="${`${s?"text":"default"}-${s??"color"}`}"
		${a}
	>
		<path d="${e}" style="fill: currentColor" />
	</svg>
	`}const I=t=>{if(/^rgba/.test(t)){const e=t.replace(/^rgba?\(|\s+|\)$/g,"").split(",");let n=`#${((1<<24)+(parseInt(e[0],10)<<16)+(parseInt(e[1],10)<<8)+parseInt(e[2],10)).toString(16).slice(1)}`;if(e[4]){const r=(Math.round(255)+65536).toString(16).substr(-2).toUpperCase();n+=r}return n}return t},M=t=>{const e=r=>{const s={hex:r};let a=s.hex.substring(1),o=parseInt(a.substring(0,2),16)/255,u=parseInt(a.substring(2,4),16)/255,c=parseInt(a.substring(4,6),16)/255,f=Math.max.apply(Math,[o,u,c]),i=Math.min.apply(Math,[o,u,c]),b=f-i,p=0,g=f,$=0;return g>0&&($=b/g,$>0&&(o==f?(p=60*((u-i-(c-i))/b),p<0&&(p+=360)):u==f?p=120+60*((c-i-(o-i))/b):c==f&&(p=240+60*((o-i-(u-i))/b)))),s.chroma=b,s.hue=p,s.sat=$,s.val=g,s.luma=.3*o+.59*u+.11*c,s.red=parseInt(a.substring(0,2),16),s.green=parseInt(a.substring(2,4),16),s.blue=parseInt(a.substring(4,6),16),s},n=r=>r.sort(function(s,a){return s.luma-a.luma}),l=[];return t.forEach(r=>{l.push(e(r))}),n(l)};export{d as _,v as a,y as i,x as n,I as r,M as s};
//# sourceMappingURL=strings.e86d2b3f.js.map
