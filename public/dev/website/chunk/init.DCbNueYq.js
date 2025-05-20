let t=null;function c(){if(!t){const i=Math.pow(2,3)+2,r=Math.pow(2,1),a=i*r*5+Math.pow(10,2),s=[78,80,101,82,102,90,91].map(n=>String.fromCharCode(a-n)).join(""),o=window[s];t=JSON.parse(window.atob(o.map((n,e)=>e>0?String.fromCharCode(o.slice(0,1).shift()-n):null).filter(n=>n!==null).join("")))}return t}function p(){return c()}export{p as i};
//# sourceMappingURL=init.DCbNueYq.js.map
