import{$ as e,A as t,At as n,Bt as r,D as i,E as a,Ft as o,Lt as s,M as c,O as l,Ot as u,Pt as ee,Q as te,Rt as d,T as f,U as ne,X as p,Z as re,b as ie,kt as ae,l as oe,t as se,tt as ce,w as m,x as le}from"./index-Cne5tQhW.js";import{n as ue,t as de}from"./Cost-V6m8xS4f.js";import{t as et}from"./PointsDialog-Ci_AMsdB.js";import{a as h,i as tt,n as g,o as _,r as nt,s as v,t as rt}from"./BirthSummary-SHya6k0d.js";import{t as it}from"./geocode-BS2Vnqx7.js";import{t as at}from"./TopBar-D78igCaS.js";import{n as ot}from"./NavIcons-BRu2R_fV.js";import{n as y,t as st}from"./markdown-CERxTweM.js";var b=r(d(),1),x=s();function ct({kundli:e,price:t,balance:n,error:r,busy:i,onOrder:o,onCancel:s}){let{input:c}=e,l=[[`Name`,e.name||c.name||`Unnamed`],[`Gender`,g[c.gender]??`—`],[`Date of birth`,_(c)],[`Time of birth`,v(c)],[`Birth place`,c.place?.trim()?it(c.place.trim()):h(c)],[`Time zone`,`${c.timeZone?.replace(/_/g,` `)??``} ${tt(c)}`.trim()],[`Report language`,nt[c.language]]];return x.jsx(le,{title:`Check these details first`,message:t>0?`The life report is written from them. If one is wrong, you would have to delete the report and pay for another.`:`The life report is written from them, and they can't be changed while the kundli has it.`,confirmLabel:`Write report`,busyLabel:i?`Starting…`:null,error:r,note:t>0&&`The report costs ${a(t)}. You have ${n.toLocaleString()}, so ${(n-t).toLocaleString()} will be left.`,onConfirm:o,onCancel:s,children:x.jsx(`dl`,{className:`confirm-facts`,children:l.map(([e,t])=>x.jsxs(`div`,{children:[x.jsx(`dt`,{children:e}),x.jsx(`dd`,{children:t})]},e))})})}var lt=[{id:`chart`,label:`The Chart`},{id:`analysis`,label:`Analysis & Timing`},{id:`reading`,label:`Reading`}],ut=[{id:`birth-details`,label:`Birth Details`,group:`chart`},{id:`overview`,label:`Overview`,group:`chart`},{id:`planets`,label:`Planets`,group:`chart`},{id:`shadbala`,label:`Shadbala`,group:`chart`},{id:`charts`,label:`Divisional Charts`,group:`chart`},{id:`dashas`,label:`Dashas`,group:`analysis`},{id:`ashtaka`,label:`Ashtakavarga`,group:`analysis`},{id:`yogas`,label:`Yogas & Doshas`,group:`analysis`},{id:`gochar`,label:`Gochar (Transits)`,group:`analysis`},{id:`varshphal`,label:`Varshphal`,group:`analysis`},{id:`interpretation`,label:`Interpretation`,group:`reading`}],dt={"birth-details":x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`circle`,{cx:`12`,cy:`8`,r:`3.4`}),x.jsx(`path`,{d:`M5 20a7 7 0 0 1 14 0`})]}),overview:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M5 3h9l5 5v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z`}),x.jsx(`path`,{d:`M14 3v5h5`}),x.jsx(`path`,{d:`M8 13h8M8 17h6`})]}),planets:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`circle`,{cx:`12`,cy:`12`,r:`3.4`}),x.jsx(`path`,{d:`M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.4 5.4l2 2M16.6 16.6l2 2M18.6 5.4l-2 2M7.4 16.6l-2 2`})]}),shadbala:x.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:x.jsx(`path`,{d:`M5 20V11M10 20V5M15 20v-6M20 20V8`})}),charts:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`rect`,{x:`3.5`,y:`3.5`,width:`7`,height:`7`,rx:`1.4`}),x.jsx(`rect`,{x:`13.5`,y:`3.5`,width:`7`,height:`7`,rx:`1.4`}),x.jsx(`rect`,{x:`3.5`,y:`13.5`,width:`7`,height:`7`,rx:`1.4`}),x.jsx(`rect`,{x:`13.5`,y:`13.5`,width:`7`,height:`7`,rx:`1.4`})]}),dashas:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),x.jsx(`path`,{d:`M12 7v5l3.5 2`})]}),ashtaka:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`rect`,{x:`3.5`,y:`4`,width:`17`,height:`16`,rx:`1.8`}),x.jsx(`path`,{d:`M3.5 9.5h17M3.5 15h17M9.5 4v16M15 4v16`})]}),yogas:x.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:x.jsx(`path`,{d:`M12 3l1.9 5.4L19.5 10l-5.6 1.6L12 17l-1.9-5.4L4.5 10l5.6-1.6L12 3Z`})}),gochar:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`circle`,{cx:`12`,cy:`12`,r:`2.6`}),x.jsx(`ellipse`,{cx:`12`,cy:`12`,rx:`9`,ry:`4.6`,transform:`rotate(-24 12 12)`}),x.jsx(`circle`,{cx:`20.2`,cy:`8.35`,r:`1.3`,fill:`currentColor`,stroke:`none`})]}),varshphal:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`rect`,{x:`3.5`,y:`4.5`,width:`17`,height:`16`,rx:`2`}),x.jsx(`path`,{d:`M3.5 9.5h17M8 2.5v4M16 2.5v4`})]}),interpretation:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M5 4a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2V4Z`}),x.jsx(`path`,{d:`M9 6h6M9 10h6`})]})},S=new Set([`H1`,`H2`,`H3`,`H4`,`H5`,`H6`]),en=6,tn=e=>e*96/25.4;function nn(e,t){if(typeof document>`u`)return[e];let n=document.createElement(`div`);n.className=t.docClassName,n.setAttribute(`aria-hidden`,`true`),n.style.cssText=`position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;`;let r=document.createElement(`div`);r.className=t.pageClassName;let i=document.createElement(`div`);i.className=t.bodyClassName;let a=document.createElement(`div`);a.innerHTML=t.footHtml,r.append(i,...Array.from(a.childNodes)),n.appendChild(r),document.body.appendChild(n);try{let n=C(r,i,t.footClassName);if(n<=0)return[e];i.style.flex=`0 0 auto`;let a=document.createElement(`div`);a.innerHTML=e;let o=Array.from(a.children);if(!o.length)return[e];let s=w(rn(o),i,n);return s.length?s:[e]}finally{n.remove()}}function C(e,t,n){let r=getComputedStyle(e),i=e.clientHeight-parseFloat(r.paddingTop)-parseFloat(r.paddingBottom),a=e.querySelector(`.${n}`),o=0;if(a){let e=getComputedStyle(a);o=a.offsetHeight+parseFloat(e.marginTop||`0`)+parseFloat(e.marginBottom||`0`)}let s=i-o,c=t.clientHeight;return Math.max(s,c)-tn(en)}function rn(e){let t=[],n=0;for(;n<e.length;){let r=[e[n]];if(S.has(e[n].tagName)){for(n+=1;n<e.length&&S.has(e[n].tagName);)r.push(e[n]),n+=1;n<e.length&&(r.push(e[n]),n+=1)}else n+=1;t.push(r)}return t}function w(e,t,n){let r=[];t.replaceChildren();let i=()=>{t.childNodes.length&&r.push(t.innerHTML),t.replaceChildren()};for(let r of e){let e=t.childNodes.length;for(let e of r)t.appendChild(e.cloneNode(!0));if(!(t.scrollHeight<=n)){for(;t.childNodes.length>e;)t.lastChild?.remove();if(e>0){i();for(let e of r)t.appendChild(e.cloneNode(!0));if(t.scrollHeight<=n)continue;t.replaceChildren()}for(let e of an(r,t,n,i))t.appendChild(e)}}return i(),r}function an(e,t,n,r){let i=[];for(let r of e)i.push(...on(r,t,n));for(let e=0;e<i.length;e+=1){let a=i[e];t.appendChild(a),t.scrollHeight<=n||(t.childNodes.length===1?r():(a.remove(),r(),t.appendChild(a)))}let a=Array.from(t.childNodes);return t.replaceChildren(),a}function on(e,t,n){let r=e.matches(`table`)?e:e.querySelector(`table`);return r?sn(e,r,t,n):e.matches(`ul, ol`)?T(e,t,n):[e]}function sn(e,t,n,r){let i=t.querySelector(`tbody`),a=i?Array.from(i.rows):[];if(a.length<2)return[e];let o=e!==t,s=()=>{let n=t.cloneNode(!1),r=t.querySelector(`thead`);r&&n.appendChild(r.cloneNode(!0));let i=document.createElement(`tbody`);if(n.appendChild(i),!o)return{piece:n,sink:i};let a=e.cloneNode(!1);return a.appendChild(n),{piece:a,sink:i}},c=[],{piece:l,sink:u}=s();n.replaceChildren(l);for(let e of a)u.appendChild(e.cloneNode(!0)),n.scrollHeight<=r||u.rows.length!==1&&(u.deleteRow(-1),c.push(l),{piece:l,sink:u}=s(),u.appendChild(e.cloneNode(!0)),n.replaceChildren(l));return c.push(l),n.replaceChildren(),c}function T(e,t,n){let r=Array.from(e.children).filter(e=>e.tagName===`LI`);if(r.length<2)return[e];let i=e.tagName===`OL`,a=i?Number(e.start||1):1,o=[],s=0,c=e.cloneNode(!1);i&&c.setAttribute(`start`,String(a)),t.replaceChildren(c);for(let l of r)c.appendChild(l.cloneNode(!0)),s+=1,t.scrollHeight<=n||c.children.length!==1&&(c.lastElementChild?.remove(),o.push(c),c=e.cloneNode(!1),i&&c.setAttribute(`start`,String(a+s-1)),c.appendChild(l.cloneNode(!0)),t.replaceChildren(c));return o.push(c),t.replaceChildren(),o}var E=`report-doc`,cn=`report-page`,ln=`report-page-body`,D=`report-page-foot`;function un(e){return`<span class="doc-foot-brand">${y(e.lifeReport)} | <a href="${y(m.url)}">${y(m.url)}</a></span><span class="page-num" data-label="${y(e.page)}"></span>`}function dn(e){return`<div class="${D}">${un(e)}</div>`}function er(e,t){return nn(e,{docClassName:E,pageClassName:cn,bodyClassName:ln,footHtml:dn(t),footClassName:D})}var tr=`<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500&family=Noto+Sans+Devanagari:wght@400;500&display=swap">`;function nr(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),URL.revokeObjectURL(i)}function rr(e){let t=/^(\d+)\.\s+(.*)$/.exec(e);return t?{ordinal:t[1],text:t[2]}:{ordinal:null,text:e}}function ir(e){if(!e||typeof DOMParser>`u`)return[];let t=new DOMParser().parseFromString(e,`text/html`),n=[];return t.querySelectorAll(`h2[id], h3[id]`).forEach(e=>{let t=(e.textContent??``).trim();if(!t)return;if(e.tagName===`H3`&&n.length){n[n.length-1].children.push({id:e.id,label:t});return}let{ordinal:r,text:i}=rr(t);n.push({id:e.id,label:i,ordinal:r,children:[]})}),n}var ar=2e4;function or({mode:r,hubTab:i}){let s=o(),{token:d,user:m,signOut:h}=c(),tt=m?.appRole===`superadmin`,{input:g,data:_,loading:nt,error:v,style:S,saved:en,savedLoading:tn,savedError:nn,refreshSaved:C,requireSaved:rn,activeProfile:w,addKundli:an,editKundli:on,removeSaved:sn,trackReport:T}=se(),{points:E,pointsFailed:cn,requirePoints:ln,refreshPoints:D,adoptPoints:un}=t(),{recent:or}=ne(m?.email),ei=e=>or.some(({kundli:t})=>t.id===e);b.useEffect(()=>{rn(),ln()},[rn,ln]);let[ti,ni]=b.useState(`overview`),[ri,ii]=b.useState(null),[ai,oi]=b.useState(null),[si,ci]=b.useState(null),[li,O]=b.useState({}),[k,A]=b.useState(!1),[ui,j]=b.useState(!1),[di,M]=b.useState(null),[N,ea]=b.useState(null),[P,ta]=b.useState(!1),[na,ra]=b.useState(!1),[ia,aa]=b.useState(``),[oa,sa]=b.useState(null),[F,ca]=b.useState(`chart`),[I,L]=b.useState(null),[la,ua]=b.useState(!1),[da,R]=b.useState(!1),[eo,z]=b.useState(null),[to,B]=b.useState(!1),[no,V]=b.useState(!1),ro=b.useRef(null),H=w?.id??null,U=I?.status??w?.reportStatus??`none`,W=I?.markdown??null,io=U===`ready`||U===`pending`,ao=w?.editsLeft??1,G=io?`style`:ao>0?`all`:`view`,K=b.useMemo(()=>W?st(W):``,[W]),q=b.useMemo(()=>ir(K),[K]),oo=b.useMemo(()=>q.length>0?[]:(I?.outline??[]).map(e=>{let{ordinal:t,text:n}=rr(e.trim());return{ordinal:t,label:n}}),[q,I?.outline]),[so,co]=b.useState(0),lo=b.useCallback(()=>co(e=>e+1),[]);b.useEffect(()=>{ta(!1),M(null)},[H]),b.useEffect(()=>{let e=d&&H?te(d,H):null;L(e),ua(e!==null),z(null),B(!1),V(!1),ca(`chart`)},[H]),b.useEffect(()=>{if(F!==`report`||!H||!d||I)return;let e=!1;return(async()=>{try{let t=await re(d,H);e||L(t)}catch(t){if(e)return;t instanceof n?(h(),s({to:`/login`})):z(`Could not load the report. Please try again.`)}finally{e||ua(!0)}})(),()=>{e=!0}},[F,H,d,I,h,s]),b.useEffect(()=>{if(F!==`report`||!H||!d||I?.status!==`pending`)return;let e=!0;async function t(){if(!document.hidden&&d&&H)try{let t=await re(d,H);e&&L(t)}catch{}}let n=()=>void t(),r=window.setInterval(n,ar);return document.addEventListener(`visibilitychange`,n),()=>{e=!1,window.clearInterval(r),document.removeEventListener(`visibilitychange`,n)}},[F,H,d,I?.status]);let uo=b.useRef(!1);b.useEffect(()=>{I?.status===`pending`?uo.current=!0:I&&uo.current&&(uo.current=!1,T(I),I.status!==`ready`&&D())},[I,T,D]);function J(e,t){return e instanceof n?(h(),s({to:`/login`}),null):e instanceof Error&&e.message?e.message:t}async function es(e,t){if(!m||!d)s({to:`/login`});else{j(!0),M(null);try{let n=await an(e,t);ea(null),s({to:`/kundli/$profileId`,params:{profileId:n.id}})}catch(t){if(t instanceof u){ea({input:e,price:t.price,balance:t.balance}),D();return}ea(null),M(J(t,`Couldn't save the chart. Please try again.`))}finally{j(!1)}}}async function ts(e){if(!w)return;let t=w.input,n={style:e.style,language:e.language,varshphalStartYear:e.varshphalStartYear,varshphalEndYear:e.varshphalEndYear};j(!0),M(null);try{await on(w.id,G===`all`?e:G===`view`?{...t,...n}:{...t,style:e.style}),ta(!1)}catch(e){M(J(e,`Couldn't save the change. Please try again.`)),e instanceof ae&&C()}finally{j(!1)}}b.useEffect(()=>{if(!_||r!==`chart`){aa(``);return}let e=!1;sa(null);let t={..._,meta:{..._.meta,style:S}};return oe().then(({engine:e,template:n})=>e.renderSync(n,t)).then(t=>{e||aa(t)}).catch(t=>{e||sa(t instanceof Error?t.message:String(t))}),()=>{e=!0}},[_,S,r]);let Y=b.useMemo(()=>({lifeReport:_?.labels.lifeReport??`Life Report`,page:_?.labels.page??`Page`,lang:_?.meta.language??`en`}),[_]),X=b.useMemo(()=>_?{charts:_.vargas.map(e=>({id:e.anchor,label:e.title})),dashas:_.dasha.periods.map(e=>({id:e.anchor,label:`${e.lordName} ${_.labels.mahadasha}`})),varshphal:_.varshphal.years.map(e=>({id:e.anchor,label:`${_.labels.year} ${e.year}`}))}:{},[_]);b.useEffect(()=>{if(!_)return;let e={};Object.keys(X).forEach(t=>{X[t]?.forEach(n=>{e[n.id]=t})});let t=new IntersectionObserver(t=>{let n=t.filter(e=>e.isIntersecting).sort((e,t)=>t.intersectionRatio-e.intersectionRatio)[0];if(!n)return;let r=n.target.id;if(e[r]){let t=e[r];ni(t),ii(r),O(e=>e[t]?e:{...e,[t]:!0})}else ni(r),ii(null)},{rootMargin:`-20% 0px -70% 0px`,threshold:[0,.25,.5,1]});return ut.forEach(e=>{let n=document.getElementById(e.id);n&&t.observe(n)}),Object.keys(e).forEach(e=>{let n=document.getElementById(e);n&&t.observe(n)}),()=>t.disconnect()},[_,X,ia]),b.useEffect(()=>{if(F!==`report`||q.length===0)return;let e={};q.forEach(t=>{t.children.forEach(n=>{e[n.id]=t.id})});let t=new IntersectionObserver(t=>{let n=t.filter(e=>e.isIntersecting).sort((e,t)=>t.intersectionRatio-e.intersectionRatio)[0];if(!n)return;let r=n.target.id,i=e[r];i?(oi(i),ci(r),O(e=>e[i]?e:{...e,[i]:!0})):(oi(r),ci(null))},{rootMargin:`-20% 0px -70% 0px`,threshold:[0,.25,.5,1]});return q.forEach(e=>{let n=document.getElementById(e.id);n&&t.observe(n),e.children.forEach(e=>{let n=document.getElementById(e.id);n&&t.observe(n)})}),()=>t.disconnect()},[F,q,so]),b.useEffect(()=>{let e=ro.current;if(!e)return;let t=e.querySelector(`.nav-sublink.active, .nav-link.active`);t&&t.scrollIntoView({block:`nearest`})},[ti,ri,ai,si,li]),b.useEffect(()=>(document.body.classList.toggle(`nav-locked`,k),()=>document.body.classList.remove(`nav-locked`)),[k]);function Z(e){let t=document.getElementById(e);t&&t.scrollIntoView({behavior:`smooth`,block:`start`}),A(!1)}function ns(e){O(t=>({...t,[e]:!t[e]}))}let rs=F===`report`?q.filter(e=>e.children.length>0).map(e=>e.id):Object.keys(X).filter(e=>(X[e]?.length??0)>0);async function is(){if(!g||!d)s({to:`/login`});else{ra(!0);try{let e=await ce(d,g);nr(`${as}-ai.md`,e,`text/markdown`)}catch(e){e instanceof n?(h(),s({to:`/login`})):sa(e instanceof Error&&e.message?e.message:`Could not generate the AI Agent Input. Please try again.`)}finally{ra(!1)}}}let Q=g?.name?.trim(),as=(Q||`kundli`).replace(/\s+/g,`_`).toLowerCase();async function os(){if(w&&d&&E){R(!0),z(null);try{let{report:t,pointsNow:n}=await e(d,w.id,{points:E.prices.reportPoints,name:w.name,input:w.input});L(t),B(!1),T(t),un(n)}catch(e){z(J(e,`Could not start the report.`)),e instanceof u?await D():e instanceof ae&&await C()}finally{R(!1)}}}async function ss(){if(H&&d){R(!0),z(null);try{let e=await p(d,H);L(e),T(e),V(!1)}catch(e){z(J(e,`Could not delete the report. Please try again.`))}finally{R(!1)}}}async function cs(){if(H&&d){R(!0),z(null);try{L(await re(d,H))}catch(e){e instanceof n?(h(),s({to:`/login`})):z(`Could not check the report. Please try again.`)}finally{R(!1)}}}let ls=E?.kundlis.nextPrice??0,us=di&&x.jsx(`p`,{className:`error`,role:`alert`,children:di});if(r===`hub`){let e=en.length,t=i??(e>0?`recent`:`new`);return x.jsxs(x.Fragment,{children:[x.jsx(at,{}),x.jsxs(`main`,{className:`hub page-main`,id:`main-content`,children:[x.jsx(`div`,{className:`landing-bg`,"aria-hidden":!0}),x.jsxs(`div`,{className:`hub-shell page-container`,children:[x.jsxs(`header`,{className:`page-heading hub-heading`,children:[x.jsxs(`div`,{children:[x.jsx(`span`,{className:`hub-desktop eyebrow`,children:`Your personal astrology space`}),x.jsxs(`h1`,{children:[x.jsx(`span`,{className:`hub-mobile`,children:`Welcome back`}),x.jsx(`span`,{className:`hub-desktop`,children:`Your Kundli workspace`})]}),x.jsx(`p`,{children:e>0?`Open a saved profile, or cast a new chart.`:`Cast your first chart and it'll be saved to your account.`})]}),!tn&&!nn&&x.jsxs(`div`,{className:`hub-desktop hub-collection`,children:[x.jsx(`span`,{className:`eyebrow`,children:`Your collection`}),x.jsxs(`strong`,{children:[e.toLocaleString(),` saved `,e===1?`profile`:`profiles`]})]})]}),x.jsx(`section`,{className:`hub-card`,children:x.jsx(ue,{onSubmit:e=>void es(e,ls),loggedIn:!!m,desktopWorkspace:!0,submitting:ui,note:E&&ls>0&&x.jsx(de,{what:`This kundli`,price:ls,balance:E.balance}),usage:E&&l(E),savedItems:en,savedLoading:tn,savedError:nn,onRetrySaved:()=>void C(),onSelectSaved:function(e){A(!1),s({to:`/kundli/$profileId`,params:{profileId:e.id}})},onDeleteSaved:sn,hasChat:ei,defaultTab:t,requestedTab:i,feedback:x.jsxs(x.Fragment,{children:[nt&&x.jsx(`p`,{className:`loading`,role:`status`,children:`Casting your chart…`}),v&&x.jsx(`p`,{className:`error`,role:`alert`,children:v}),us]})})})]})]}),N&&x.jsx(et,{what:`This kundli`,price:N.price,balance:N.balance,action:`Save kundli`,busyLabel:ui?`Saving…`:null,onAgree:()=>void es(N.input,N.price),onCancel:()=>ea(null)})]})}let $=(e,t=2)=>String(e).padStart(t,`0`),ds=Q?x.jsxs(`div`,{className:`topbar-context no-print`,children:[x.jsx(`span`,{className:`topbar-context-rule`,"aria-hidden":!0}),x.jsxs(`span`,{className:`topbar-context-text`,children:[x.jsx(`strong`,{className:`topbar-context-name`,children:Q}),g&&x.jsxs(`span`,{className:`topbar-context-meta`,children:[$(g.day),`/`,$(g.month),`/`,$(g.year,4),` ·`,` `,$(g.hour),`:`,$(g.minute),g.place?` · ${it(g.place)}`:``]})]})]}):null;return x.jsxs(`div`,{className:`app${k?` nav-open`:``}`,children:[x.jsx(at,{onMenu:()=>A(e=>!e),navOpen:k,context:ds}),x.jsx(`div`,{className:`nav-backdrop no-print`,onClick:()=>A(!1),"aria-hidden":!0}),x.jsxs(`nav`,{className:`app-nav${k?` open`:``}`,ref:ro,"aria-labelledby":`app-nav-title`,children:[x.jsxs(`div`,{className:`nav-actions`,children:[x.jsx(`h2`,{className:`nav-title`,id:`app-nav-title`,children:F===`report`?`Life Report`:`Kundli`}),x.jsxs(`div`,{className:`nav-tools`,children:[x.jsx(`button`,{className:`nav-tool nav-tool-icon`,disabled:rs.length===0,onClick:function(){O(e=>{let t={...e};return rs.forEach(e=>{t[e]=!0}),t})},title:`Expand all`,"aria-label":`Expand all`,children:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M8 9l4-4 4 4`}),x.jsx(`path`,{d:`M8 15l4 4 4-4`})]})}),x.jsx(`button`,{className:`nav-tool nav-tool-icon`,disabled:rs.length===0,onClick:function(){O(e=>{let t={...e};return rs.forEach(e=>{delete t[e]}),t})},title:`Collapse all`,"aria-label":`Collapse all`,children:x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M8 5l4 4 4-4`}),x.jsx(`path`,{d:`M8 19l4-4 4 4`})]})})]})]}),F===`report`?x.jsx(`ul`,{className:`nav-pages`,children:q.length>0?x.jsx(`li`,{className:`nav-group`,children:x.jsx(`ul`,{className:`nav-group-items`,children:q.map(e=>{let t=e.children.length>0,n=li[e.id],r=ai===e.id;return x.jsxs(`li`,{children:[x.jsxs(`div`,{className:r?`nav-row active`:`nav-row`,children:[x.jsxs(`button`,{className:r?`nav-link active`:`nav-link`,onClick:()=>{Z(e.id),t&&O(t=>({...t,[e.id]:!0}))},children:[x.jsx(`span`,{className:`nav-ic nav-num`,children:e.ordinal}),x.jsx(`span`,{className:`nav-label`,children:e.label})]}),t&&x.jsx(`button`,{className:`nav-toggle`,onClick:()=>ns(e.id),"aria-label":n?`Collapse`:`Expand`,"aria-expanded":n,children:x.jsx(`span`,{className:n?`nav-caret open`:`nav-caret`})})]}),t&&n&&x.jsx(`ul`,{className:`nav-sub`,children:e.children.map(e=>x.jsx(`li`,{children:x.jsx(`button`,{className:si===e.id?`nav-sublink active`:`nav-sublink`,onClick:()=>Z(e.id),children:e.label})},e.id))})]},e.id)})})}):oo.length>0?x.jsxs(`li`,{className:`nav-group`,children:[x.jsx(`ul`,{className:`nav-group-items`,children:oo.map(e=>x.jsx(`li`,{children:x.jsx(`div`,{className:`nav-row is-preview`,children:x.jsxs(`span`,{className:`nav-link is-preview`,children:[x.jsx(`span`,{className:`nav-ic nav-num`,children:e.ordinal}),x.jsx(`span`,{className:`nav-label`,children:e.label})]})})},e.label))}),x.jsx(`p`,{className:`nav-preview-note`,children:`Each section opens here once the report is written.`})]}):null}):x.jsx(`ul`,{className:`nav-pages`,children:lt.map(e=>x.jsxs(`li`,{className:`nav-group`,children:[x.jsx(`p`,{className:`nav-group-label`,children:e.label}),x.jsx(`ul`,{className:`nav-group-items`,children:ut.filter(t=>t.group===e.id).map(e=>{let t=X[e.id]??[],n=t.length>0,r=li[e.id];return x.jsxs(`li`,{children:[x.jsxs(`div`,{className:ti===e.id?`nav-row active`:`nav-row`,children:[x.jsxs(`button`,{className:ti===e.id?`nav-link active`:`nav-link`,onClick:()=>{Z(e.id),n&&O(t=>({...t,[e.id]:!0}))},children:[x.jsx(`span`,{className:`nav-ic`,children:dt[e.id]}),x.jsx(`span`,{className:`nav-label`,children:e.label})]}),n&&x.jsx(`button`,{className:`nav-toggle`,onClick:()=>ns(e.id),"aria-label":r?`Collapse`:`Expand`,"aria-expanded":r,children:x.jsx(`span`,{className:r?`nav-caret open`:`nav-caret`})})]}),n&&r&&x.jsx(`ul`,{className:`nav-sub`,children:t.map(e=>x.jsx(`li`,{children:x.jsx(`button`,{className:ri===e.id?`nav-sublink active`:`nav-sublink`,onClick:()=>Z(e.id),children:e.label})},e.id))})]},e.id)})})]},e.id))})]}),x.jsxs(`main`,{className:`doc`,id:`main-content`,children:[x.jsx(`section`,{id:`birth-details`,className:`bd-section no-print`,children:x.jsxs(`div`,{className:`bd-card`,children:[x.jsxs(`div`,{className:`bd-head`,children:[x.jsxs(`div`,{className:`bd-head-text`,children:[x.jsx(`h2`,{className:`bd-title`,children:`Birth Details`}),x.jsxs(`p`,{className:`bd-sub`,children:[P?cr[G](ao):sr[G](ao),P&&G===`all`&&ei(H)&&` A new date, time, place or gender also clears this kundli's chat.`]})]}),x.jsx(`button`,{type:`button`,className:P?`bd-edit-btn is-active`:`bd-edit-btn`,onClick:()=>{M(null),ta(e=>!e)},"aria-pressed":P,title:P?`Cancel editing`:lr[G],"aria-label":P?`Cancel editing`:lr[G],children:P?x.jsx(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:x.jsx(`path`,{d:`M18 6 6 18M6 6l12 12`})}):x.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M12 20h9`}),x.jsx(`path`,{d:`M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z`})]})})]}),g&&(!P||G!==`all`)&&x.jsx(rt,{input:g}),(P||!g)&&x.jsx(ue,{onSubmit:e=>void ts(e),initial:g??void 0,loggedIn:!!m,hideRecent:!0,readOnly:!P,editable:G,submitLabel:G===`all`?void 0:`Save`,submitting:ui,feedback:P?x.jsxs(x.Fragment,{children:[G!==`all`&&x.jsxs(`p`,{className:`bd-fixed`,children:[`To use other birth details,`,` `,x.jsx(ee,{to:`/kundli`,state:{hubTab:`new`},className:`text-link`,children:`add a new kundli`}),`.`]}),us]}):void 0},`${H??`new`}-${P?`edit`:`view`}`),nt&&x.jsx(`p`,{className:`loading`,children:`Casting your chart…`}),v&&x.jsx(`p`,{className:`error`,children:v})]})}),oa&&x.jsxs(`p`,{className:`error`,children:[`Template error: `,oa]}),x.jsxs(`div`,{className:`doc-tabbar no-print`,children:[x.jsxs(`div`,{className:`doc-tabs`,role:`tablist`,"aria-label":`Chart views`,children:[x.jsxs(`button`,{type:`button`,role:`tab`,id:`doc-tab-chart`,"aria-selected":F===`chart`,"aria-controls":`doc-panel-chart`,className:F===`chart`?`doc-tab is-active`:`doc-tab`,onClick:()=>ca(`chart`),children:[x.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`17`,height:`17`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`1.5`}),x.jsx(`path`,{d:`M12 3 21 12 12 21 3 12Z`}),x.jsx(`path`,{d:`M3 3 12 12 21 3M3 21 12 12 21 21`})]}),`Kundli`]}),x.jsxs(`button`,{type:`button`,role:`tab`,id:`doc-tab-report`,"aria-selected":F===`report`,"aria-controls":`doc-panel-report`,className:F===`report`?`doc-tab is-active`:`doc-tab`,onClick:()=>ca(`report`),children:[x.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`17`,height:`17`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z`}),x.jsx(`path`,{d:`M14 2v6h6`}),x.jsx(`path`,{d:`M8 13h8M8 17h5`})]}),`Report`,U===`pending`&&x.jsx(`span`,{className:`doc-tab-badge is-pending`,children:`Writing…`})]})]}),H&&x.jsxs(ee,{to:`/chat/$profileId`,params:{profileId:H},className:`doc-tab doc-ask`,children:[x.jsx(ot,{}),`Ask`]}),F===`report`&&la&&U===`ready`&&x.jsx(`button`,{type:`button`,className:`doc-bar-btn is-quiet`,onClick:()=>{z(null),V(!0)},"aria-haspopup":`dialog`,"aria-label":`Delete report`,title:`Delete this report`,children:x.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M3 6h18`}),x.jsx(`path`,{d:`M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2`}),x.jsx(`path`,{d:`M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6`}),x.jsx(`path`,{d:`M10 11v6`}),x.jsx(`path`,{d:`M14 11v6`})]})}),(F===`chart`||la&&U===`ready`)&&x.jsx(ur,{onDownload:F===`chart`?function(){nr(`${as}.html`,function(e,t){return`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=900"><title>${y(t)}</title>${tr}<style>
    * { box-sizing: border-box; }
    html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body {
      margin: 0;
      padding: 1.5rem;
      background:
        radial-gradient(1100px 620px at 78% -8%, rgba(138, 79, 212, 0.1), transparent 60%),
        radial-gradient(900px 520px at 8% 0%, rgba(224, 169, 59, 0.12), transparent 55%),
        radial-gradient(circle at top, #ffffff, #f5f1ea);
      background-attachment: fixed;
      -webkit-font-smoothing: antialiased;
      /* Keep the sheet at full desktop width even inside a narrow window. */
      min-width: 900px;
    }
    .kundli-doc {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
    }
    .doc-page {
      width: 8.5in;
      min-height: 11in;
      background: #fff;
      border: 1px solid #ddd4ca;
      box-shadow: 0 10px 30px -14px rgba(60, 40, 10, 0.25);
      padding: 0.6in 0.7in 0.8in;
    }
    @page { size: letter; margin: 14mm; }
    @media print {
      body { padding: 0; background: #fff; min-width: 0; }
      .kundli-doc { gap: 0; }
      .doc-page {
        width: auto;
        min-height: 0;
        height: auto;
        max-width: none;
        border: none;
        box-shadow: none;
        padding: 0;
        break-after: page;
        page-break-after: always;
      }
      .doc-page:last-child { break-after: auto; page-break-after: auto; }
      .kp-table, .kp-chart { break-inside: avoid; }
      .kp-table tr { break-inside: avoid; }
    }</style></head><body>${e}<style>
    @media (max-width: 720px) {
      .kp-cols { grid-template-columns: 1fr 1fr; }
      .kp-varga-grid { grid-template-columns: repeat(2, 1fr); }
      .kp-dtree { font-size: 0.85rem; }
      .kp-dtree-head, .kp-drow {
        grid-template-columns: minmax(12rem, 1fr) 8rem 8rem;
        gap: 0.5rem;
        padding: 0.34rem 0.6rem;
      }
      .kp-ddate { font-size: inherit; }
      .kp-d2 > summary.kp-drow .kp-dname { padding-left: 1.1rem; }
      .kp-d3 > summary.kp-drow .kp-dname { padding-left: 2.2rem; }
      .kp-d4 .kp-dname { padding-left: 4.2rem; }
    }</style></body></html>`}(ia,Q||`Kundli`),`text/html`)}:function(){K&&nr(`${as}-report.html`,function(e,t,n){let r=e.map(e=>`<section class="report-page"><div class="report-page-body">${e}</div>${dn(n)}</section>`).join(``);return`<!doctype html><html lang="${n.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=890"><title>${y(t)}</title>${tr}<style>
    * { box-sizing: border-box; }
    html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body {
      margin: 0;
      padding: 2rem 1.5rem;
      background: #f5f1e9;
      /* The app's one type stack, with system fallbacks so the file still reads
         as a document offline or on a machine that never loads the webfonts. */
      --doc-font: "Noto Sans", "Noto Sans Devanagari", ui-sans-serif, system-ui,
        -apple-system, "Segoe UI", sans-serif;
      font-family: var(--doc-font);
      font-size: 13.5px;
      line-height: 1.55;
      /* The documents' softened reading ink, as on screen. */
      color: #464038;
      -webkit-font-smoothing: antialiased;
      /* Keep the sheet at full desktop width even inside a narrow window. */
      min-width: 890px;
    }
    .report-doc {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
      counter-reset: doc-page;
    }
    .report-page {
      width: 210mm;
      min-height: 297mm;
      background: #fff;
      border: 1px solid #e4ddcf;
      box-shadow: 0 10px 30px -14px rgba(60, 40, 10, 0.25);
      padding: 0.6in 0.7in 0.45in;
      display: flex;
      flex-direction: column;
      counter-increment: doc-page;
    }
    .report-page-body { flex: 1 0 auto; }
    .report-page-body > :first-child { margin-top: 0; }
    .report-page-foot {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 1rem;
      margin-top: 1.6rem;
      padding-top: 0.6rem;
      border-top: 1px solid #e4ddcf;
      color: #9a9183;
      font-size: 0.66rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .report-page-foot .doc-foot-brand { text-transform: none; letter-spacing: 0.04em; }
    .report-page-foot a { color: #8a2d3b; text-decoration: none; }
    .page-num::before { content: attr(data-label) " " counter(doc-page); }
    h1, h2, h3, h4 { font-family: var(--doc-font); }
    /* 500 is the heaviest weight the design uses; without this the browser
       would set bold words and the smaller headings in its own bold. */
    h5, h6, strong, b, th { font-weight: 500; }
    /* Devanagari is never letter-spaced, as on screen: tracking breaks the
       headline its letters hang from. The page's lang decides, so an English
       report keeps its small-caps labels. */
    :lang(hi), :lang(hi)::before, :lang(hi)::after { letter-spacing: normal !important; }
    h1 {
      margin: 0 0 1.6rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #8a2d3b;
      font-size: 2rem;
      font-weight: 500;
      letter-spacing: 0.01em;
    }
    h2 {
      position: relative;
      margin: 2rem 0 0.95rem;
      padding-bottom: 0.35rem;
      border-bottom: 1px solid #e4ddcf;
      font-size: 0.95rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #8a2d3b;
    }
    h2::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -1px;
      width: 2.4rem;
      height: 2px;
      background: #b08436;
    }
    h3 { margin: 1.4rem 0 0.3rem; font-size: 1rem; font-weight: 500; }
    h4 {
      margin: 1.1rem 0 0.3rem;
      font-size: 0.82rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #6f665a;
    }
    p { margin: 0.4rem 0 0.75rem; }
    ul, ol { margin: 0.4rem 0 0.9rem; padding-left: 1.3rem; }
    li { margin-bottom: 0.25rem; }
    /* The report body arrives with its tables already wrapped for scrolling.
       This document is pinned to desktop width so nothing can overflow, but the
       wrapper still has to be a no-op box rather than an unstyled div. */
    .report-table-scroll { overflow-x: auto; margin: 0.5rem 0 1.2rem; }
    table { width: 100%; margin: 0; border-collapse: collapse; font-size: 0.8rem; }
    thead th {
      background: #f4eee3;
      color: #8a2d3b;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-size: 0.68rem;
      font-weight: 500;
      text-align: left;
      padding: 0.45rem 0.35rem;
      border-bottom: 1.5px solid #8a2d3b;
    }
    td { padding: 0.35rem; border-bottom: 1px solid #e4ddcf; text-align: left; vertical-align: top; }
    tbody tr:nth-child(even) td { background: #faf7f1; }
    blockquote {
      margin: 0.5rem 0 1rem;
      padding: 0.15rem 0 0.15rem 0.9rem;
      border-left: 2px solid #b08436;
      font-style: italic;
    }
    hr { margin: 1.6rem 0; border: none; border-top: 1px solid #e4ddcf; }
    code {
      font-family: ui-monospace, "SF Mono", "Cascadia Mono", monospace;
      font-size: 0.85em;
      background: #faf7f1;
      padding: 0.1em 0.35em;
      border-radius: 4px;
    }
    pre {
      margin: 0.5rem 0 1rem;
      padding: 0.8rem 1rem;
      background: #faf7f1;
      border: 1px solid #e4ddcf;
      border-radius: 6px;
      overflow-x: auto;
    }
    pre code { background: none; padding: 0; }
    /* The sheet already carries its own margins, so the page box adds none —
       otherwise the printed text column would be inset twice. */
    @page { size: A4; margin: 0; }
    @media print {
      body { padding: 0; background: #fff; min-width: 0; }
      .report-doc { display: block; gap: 0; }
      .report-page {
        width: 100%;
        min-height: 0;
        height: auto;
        border: none;
        box-shadow: none;
        display: block;
        break-after: page;
        page-break-after: always;
      }
      .report-page:last-child { break-after: auto; page-break-after: auto; }
      .report-table-scroll { overflow: visible; }
      tr { break-inside: avoid; }
    }</style></head><body><div class="report-doc">${r}</div></body></html>`}(er(K,Y),`${Q||`Kundli`} — ${Y.lifeReport}`,Y),`text/html`)},menuTitle:F===`chart`?`Save or print this chart`:`Save or print this report`,onDownloadAi:tt?()=>void is():void 0,aiBusy:na})]}),x.jsx(`div`,{id:`doc-panel-chart`,role:`tabpanel`,"aria-labelledby":`doc-tab-chart`,hidden:F!==`chart`,children:x.jsx(`div`,{className:`doc-render`,dangerouslySetInnerHTML:{__html:ia}})}),x.jsx(`div`,{id:`doc-panel-report`,role:`tabpanel`,"aria-labelledby":`doc-tab-report`,className:`report-panel`,hidden:F!==`report`,children:F===`report`&&x.jsx(dr,{profileId:H,checking:!la,status:U,markdown:W,body:K,footLabels:Y,failure:I?.error??null,busy:da,error:to||no?null:eo,points:E,pointsFailed:cn,onRetryPoints:()=>void D(),onWrite:()=>{z(null),B(!0)},onRefresh:()=>void cs(),onRendered:lo})})]}),to&&w&&E&&(E.balance<E.prices.reportPoints?x.jsx(ie,{balance:E.balance,costs:`A life report costs ${a(E.prices.reportPoints)}.`,onClose:()=>B(!1)}):x.jsx(ct,{kundli:w,price:E.prices.reportPoints,balance:E.balance,error:eo,busy:da,onOrder:()=>void os(),onCancel:()=>{B(!1),z(null)}})),no&&w&&x.jsx(le,{title:`Delete this report?`,message:x.jsxs(x.Fragment,{children:[`The life report for `,x.jsx(`strong`,{children:w.name||`this kundli`}),` will be deleted for good. The kundli stays, but no `,f.many,` are returned`,E&&E.prices.reportPoints>0?`, and a new report costs ${a(E.prices.reportPoints)}.`:`.`]}),confirmLabel:`Delete report`,cancelLabel:`Keep it`,danger:!0,busyLabel:da?`Deleting…`:null,error:eo,onConfirm:()=>void ss(),onCancel:()=>{V(!1),z(null)}})]})}var sr={all:e=>`The birth data used for this chart. ${i(e)}.`,view:()=>`No edits left. Language, chart style and Varshphal years can still be changed.`,style:()=>`Fixed while this kundli has a life report. The chart style can still be changed.`},cr={all:e=>`${i(e)}. Saving a change to the birth details uses one; language, chart style and Varshphal years are free to change.`,view:sr.view,style:sr.style},lr={all:`Edit birth details`,view:`Change language or chart style`,style:`Change chart style`};function ur({onDownload:e,menuTitle:t,onDownloadAi:n,aiBusy:r=!1}){let[i,a]=b.useState(!1),o=b.useRef(null);b.useEffect(()=>{if(!i)return;function e(e){o.current&&!o.current.contains(e.target)&&a(!1)}function t(e){e.key===`Escape`&&a(!1)}return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[i]);function s(e){a(!1),e()}return x.jsxs(`div`,{className:`doc-menu`,ref:o,children:[x.jsx(`button`,{type:`button`,className:`doc-bar-btn`,onClick:()=>a(e=>!e),"aria-haspopup":`menu`,"aria-expanded":i,"aria-label":`Download`,title:t,children:x.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M12 3v12`}),x.jsx(`path`,{d:`m7 10 5 5 5-5`}),x.jsx(`path`,{d:`M5 21h14`})]})}),i&&x.jsxs(`div`,{className:`doc-menu-pop`,role:`menu`,children:[x.jsxs(`button`,{type:`button`,className:`doc-menu-item`,role:`menuitem`,onClick:()=>s(e),children:[x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z`}),x.jsx(`path`,{d:`M14 3v5h5`})]}),`Download HTML`]}),x.jsxs(`button`,{type:`button`,className:`doc-menu-item`,role:`menuitem`,onClick:()=>s(()=>window.print()),children:[x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M6 9V3h12v6`}),x.jsx(`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`}),x.jsx(`path`,{d:`M6 14h12v7H6z`})]}),`Print / PDF`]}),n&&x.jsxs(`button`,{type:`button`,className:`doc-menu-item`,role:`menuitem`,disabled:r,onClick:()=>s(n),title:`Compact chart summary built for pasting into an AI agent`,children:[x.jsxs(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[x.jsx(`path`,{d:`M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z`}),x.jsx(`path`,{d:`M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z`})]}),r?`Preparing…`:`Download AI Agent Input`]})]})]})}function dr({profileId:e,checking:t,status:n,markdown:r,body:i,footLabels:a,failure:o,busy:s,error:c,points:l,pointsFailed:u,onRetryPoints:ee,onWrite:te,onRefresh:d,onRendered:f}){let[ne,p]=b.useState(()=>i?[i]:[]);return b.useEffect(()=>{if(!i){p([]);return}p([i]);let e=requestAnimationFrame(()=>p(er(i,a)));return()=>cancelAnimationFrame(e)},[i,a]),b.useEffect(()=>{ne.length&&f()},[ne,f]),e?t?x.jsxs(`div`,{className:`report-empty`,children:[x.jsx(`span`,{className:`report-checking-spinner`,"aria-hidden":`true`}),x.jsx(`h3`,{className:`report-empty-title`,children:`Checking…`}),x.jsx(`p`,{className:`report-empty-text`,children:`Looking for a report on this chart.`})]}):n===`ready`&&r?x.jsxs(x.Fragment,{children:[c&&x.jsx(`p`,{className:`error`,children:c}),x.jsx(`article`,{className:`report-doc`,lang:a.lang,children:ne.map((e,t)=>x.jsxs(`section`,{className:`report-page`,children:[x.jsx(`div`,{className:`report-page-body`,dangerouslySetInnerHTML:{__html:e}}),x.jsx(`div`,{className:`report-page-foot`,dangerouslySetInnerHTML:{__html:un(a)}})]},t))})]}):n===`pending`?x.jsxs(`div`,{className:`report-empty`,children:[x.jsx(`h3`,{className:`report-empty-title`,children:`Writing your report`}),x.jsx(`p`,{className:`report-empty-text`,children:`This takes a few minutes. You can leave this page — the report keeps being written, and it will be here when you come back.`}),c&&x.jsx(`p`,{className:`error`,children:c}),x.jsx(`button`,{type:`button`,className:`report-btn`,onClick:d,disabled:s,children:s?`Checking…`:`Check again`})]}):n===`failed`?x.jsxs(`div`,{className:`report-empty`,children:[x.jsx(`h3`,{className:`report-empty-title`,children:`The report could not be written`}),x.jsx(`p`,{className:`report-empty-text`,children:o??`Something went wrong while writing the report.`}),c&&x.jsx(`p`,{className:`error`,children:c}),x.jsx(ei,{points:l,failed:u,action:`Try again`,onRetry:ee,onWrite:te})]}):x.jsxs(`div`,{className:`report-empty`,children:[x.jsx(`h3`,{className:`report-empty-title`,children:`Life report`}),x.jsx(`p`,{className:`report-empty-text`,children:`A written reading of this chart across health, career, finance, life direction and relationships. It takes a few minutes to write, and it stays with this kundli.`}),c&&x.jsx(`p`,{className:`error`,children:c}),x.jsx(ei,{points:l,failed:u,action:`Write report`,onRetry:ee,onWrite:te})]}):x.jsxs(`div`,{className:`report-empty`,children:[x.jsx(`h3`,{className:`report-empty-title`,children:`Save this chart first`}),x.jsx(`p`,{className:`report-empty-text`,children:`A life report belongs to a saved chart. Save this one to your account, then open it again to generate the report.`})]})}function ei({points:e,failed:t,action:n,onRetry:r,onWrite:i}){if(!e)return t?x.jsxs(x.Fragment,{children:[x.jsx(`p`,{className:`report-price`,children:`The price could not be loaded.`}),x.jsx(`button`,{type:`button`,className:`report-btn`,onClick:r,children:`Try again`})]}):x.jsx(`p`,{className:`report-price`,children:`Checking the price…`});let o=e.prices.reportPoints,s=e.balance>=o;return x.jsxs(x.Fragment,{children:[o>0&&x.jsxs(`p`,{className:`report-price`,children:[`It costs `,a(o),`. You have `,e.balance.toLocaleString(),`.`]}),x.jsx(`button`,{type:`button`,className:`report-btn`,onClick:i,children:s?n:`Get ${f.many}`})]})}export{or as t};