import{w as e}from"./index-Cne5tQhW.js";var t=class{constructor(e,t,n,r,i){this.kind=e,this.input=t,this.begin=n,this.end=r,this.file=i}getText(){return this.input.slice(this.begin,this.end)}getPosition(){let[e,t]=[1,1];for(let n=0;n<this.begin;n++)this.input[n]===`
`?(e++,t=1):t++;return[e,t]}size(){return this.end-this.begin}},n=class{liquidMethodMissing(e,t){}},r=[0,0,0,0,0,0,0,0,0,20,4,4,4,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,2,8,0,0,0,0,8,0,0,0,64,0,65,0,0,33,33,33,33,33,33,33,33,33,33,0,0,2,2,2,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],i=1,a=4,o=8,s=16,c=32,l=64,u=Uint8Array.from(r);function d(e){return e>=128?r[e]:u[e]}function f(e){let t=e.charCodeAt(0);return t>=128?!r[t]:!!(u[t]&i)}r[160]=r[5760]=r[6158]=r[8192]=r[8193]=r[8194]=r[8195]=r[8196]=r[8197]=r[8198]=r[8199]=r[8200]=r[8201]=r[8202]=r[8232]=r[8233]=r[8239]=r[8287]=r[12288]=a,r[8220]=r[8221]=128;function p(e,t,n){for(;t<n&&d(e.charCodeAt(t))&c;)t++;return t}function m(e,t=0,n=e.length){let r=t<n&&d(e.charCodeAt(t))&l?t+1:t,i=p(e,r,n);return i>r?i:t}function ee(e,t=0,n=e.length){let r=m(e,t,n);return r===t||r>=n||e[r]!==`.`||r+1<n&&e[r+1]===`.`?r:p(e,r+1,n)}var te=Object.prototype.toString,ne=String.prototype.toLowerCase,re=Object.hasOwnProperty;function h(e){return typeof e==`string`}function g(e){return typeof e==`function`}function _(e){return e&&g(e.then)}function v(e){return typeof e==`object`&&!!e&&g(e.next)&&g(e.throw)&&g(e.return)}function y(e){return e=S(e),h(e)?e:w(e)?``:T(e)?e.map(e=>y(e)).join(``):String(e)}function b(e,t,n){let r=t;for(let t=0;t<n&&r<e.length;t++)r+=e.codePointAt(r)>65535?2:1;return r}function ie(e){let t=0;for(let n=0;n<e.length;n=b(e,n,1))t++;return t}function ae(e,t,n){if(t<0&&(t=e.length+t),!n||re.call(e,t))return e[t]}function oe(e){var t;return e=S(e),T(e)?e:h(e)&&e.length>0?[e]:(t=e,tt(t)&&Symbol.iterator in t?Array.from(e):tt(e)?Object.keys(e).map(t=>[t,e[t]]):[])}function x(e){return e=S(e),w(e)?[]:T(e)?e:[e]}function S(e){return e instanceof n&&g(e.valueOf)?e.valueOf():e}function se(e){return typeof(e=S(e))==`string`&&(e=e.trim(),ee(e)!==e.length&&(e=e.slice(0,m(e)))),+e||0}function C(e){return typeof e==`number`}function ce(e){return e&&g(e.toLiquid)?ce(e.toLiquid()):e}function w(e){return e==null}function le(e){return e===void 0}function T(e){return te.call(e)===`[object Array]`}function ue(e){return e&&C(e.length)}function de(e){if(re.call(e,`size`)||e.size!==void 0)return e.size;if(h(e))return ie(e);if(T(e))return e.length;if(typeof e==`object`)return Object.keys(e).length}function et(e,t){e||={};for(let n in e)if(re.call(e,n)&&t(e[n],n,e)===!1)break;return e}function tt(e){let t=typeof e;return e!==null&&(t===`object`||t===`function`)}function nt(e,t,n=1){let r=[];for(let i=e;i<t;i+=n)r.push(i);return r}function E(e,t,n=` `){return it(e,t,n,(e,t)=>t+e)}function rt(e,t,n=` `){return it(e,t,n,(e,t)=>e+t)}function it(e,t,n,r){e=String(e);let i=t-e.length;return i<=0?e:r(e,n.repeat(i))}function at(e){return e}function ot(e,t){return e.length>t?e.slice(0,t-3)+`...`:e}function st(e,t){return w(e)&&w(t)?0:w(e)?1:w(t)||e<t?-1:+(e>t)}function ct(e,t){return w(e)&&w(t)?0:w(e)?1:w(t)||(e=ne.call(e),t=ne.call(t),e<t)?-1:+(e>t)}function lt(e){return function(...t){return e.call(this,...t.map(S))}}function D(e){return function(...t){return e.call(this,...t.map(se))}}function*ut(e){let t=new Set;for(let n of e){let e=JSON.stringify(n);t.has(e)||(t.add(e),yield n)}}var dt=`__liquidClass__`,O=class extends Error{constructor(e,t){super(typeof e==`string`?e:e.message),this.context=``,typeof e!=`string`&&Object.defineProperty(this,"originalError",{value:e,enumerable:!1}),Object.defineProperty(this,"token",{value:t,enumerable:!1}),Object.defineProperty(this,dt,{value:`LiquidError`,enumerable:!1})}update(){Object.defineProperty(this,"context",{value:cn(this.token),enumerable:!1}),this.message=ln(this.message,this.token),this.stack=this.message+`
`+this.context+`
`+this.stack,this.originalError&&(this.stack+=`
From `+this.originalError.stack)}static is(e){return e?.[dt]===`LiquidError`}},en=class extends O{constructor(e,t){super(e,t),this.name=`TokenizationError`,super.update()}},tn=class extends O{constructor(e,t){super(e,t),this.name=`ParseError`,this.message=e.message,super.update()}},nn=class extends O{constructor(e,t){super(e,t.token),this.name=`RenderError`,this.message=e.message,super.update()}static is(e){return e.name===`RenderError`}},rn=class extends O{constructor(e){super(e[0],e[0].token),this.errors=e,this.name=`LiquidErrors`;let t=e.length>1?`s`:``;this.message=`${e.length} error${t} found`,super.update()}static is(e){return e.name===`LiquidErrors`}},an=class extends O{constructor(e,t){super(e,t),this.name=`UndefinedVariableError`,this.message=e.message,super.update()}},on=class extends Error{constructor(e){super(`undefined variable: ${e}`),this.name=`InternalUndefinedVariableError`,this.variableName=e}},sn=class extends Error{constructor(e){super(e),this.name=`AssertionError`,this.message=e+``}};function cn(e){let[t,n]=e.getPosition(),r=e.input.split(`
`),i=Math.max(t-2,1),a=Math.min(t+3,r.length);return nt(i,a+1).map(e=>{let i=`${e===t?`>> `:`   `}${E(String(e),String(a).length)}| `,o=e===t?`
`+E(`^`,n+i.length):``;return i+=r[e-1],i+=o}).join(`
`)}function ln(e,t){t.file&&(e+=`, file:${t.file}`);let[n,r]=t.getPosition();return e+=`, line:${n}, col:${r}`}function k(e,t){if(!e)throw new sn(typeof t==`function`?t():t||`expect ${e} to be true`)}function un(e,t=`unexpected ${JSON.stringify(e)}`){k(!e,t)}var dn=class e extends n{*equals(t){return t instanceof e?!1:(t=yield S(t),h(t)||T(t)?t.length===0:tt(t)?Object.keys(t).length===0:!1)}gt(){return!1}geq(){return!1}lt(){return!1}leq(){return!1}valueOf(){return``}static is(t){return t instanceof e}},er=class extends n{*equals(e){return e instanceof dn?yield e.equals(this):w(yield S(e))}gt(){return!1}geq(){return!1}lt(){return!1}leq(){return!1}valueOf(){return null}},tr=class e extends dn{*equals(e){return e===!1||w(yield S(e))?!0:h(e)?/^\s*$/.test(e):yield super.equals(e)}static is(t){return t instanceof e}},nr=class extends n{constructor(e,t,n,r=null){super(),this.i=0,this.length=e,this.name=`${n}-${t}`,this.parentloop=r}next(){this.i++}index0(){return this.i}index(){return this.i+1}first(){return this.i===0}last(){return this.i===this.length-1}rindex(){return this.length-this.i}rindex0(){return this.length-this.i-1}valueOf(){return JSON.stringify(this)}},rr=class{constructor(){this.buffer=``}write(e){this.buffer+=y(e)}},ir=class{constructor(){throw this.buffer=``,this.stream=null,Error(`streaming not supported in browser`)}},ar=class{constructor(){this.buffer=``}write(e){e=S(e),this.buffer=typeof e!=`string`&&this.buffer===``?e:y(this.buffer)+y(e)}},or=class extends n{constructor(e=()=>``){super(),this.superBlockRender=e}*super(){let e=new rr;return yield this.superBlockRender(e),e.buffer}};function A(e){return e&&g(e.equals)&&g(e.gt)&&g(e.geq)&&g(e.lt)&&g(e.leq)}var sr=new er,cr={true:!0,false:!1,nil:sr,null:sr,empty:new dn,blank:new tr},lr=new WeakMap;function ur(e){let t=lr.get(e);if(t)return t;let n={};for(let[t,r]of Object.entries(e)){let e=n;for(let n=0;n<t.length;n++){let r=t[n];e[r]=e[r]||{},n===t.length-1&&f(t[n])&&(e[r].needBoundary=!0),e=e[r]}e.data=r,e.end=!0}return lr.set(e,n),n}var dr=function(){return(dr=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function j(e,t,n,r){return new(n||=Promise)(function(i,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){e.done?i(e.value):function(e){return e instanceof n?e:new n(function(t){t(e)})}(e.value).then(o,s)}c((r=r.apply(e,t||[])).next())})}function ei(e,t){let n=t||e;return(t,...r)=>t?n(...r):e(...r)}function M(e){return j(this,void 0,void 0,function*(){if(!v(e))return e;let t,n=!1,r=`next`;do{let i=e[r](t);n=!!i.done,t=i.value,r=`next`;try{v(t)&&(t=M(t)),_(t)&&(t=yield t)}catch(e){r=`throw`,t=e}}while(!n);return t})}function N(e){if(!v(e))return e;let t,n=!1,r=`next`;do{let i=e[r](t);if(n=!!i.done,t=i.value,r=`next`,v(t))try{t=N(t)}catch(e){r=`throw`,t=e}}while(!n);return t}var ti=/%([-_0^#:]+)?(\d+)?([EO])?(.)/;function ni(e){return[31,function(e){let t=e.getFullYear();return!!(!(t&3)&&(t%100||t%400==0&&t))}(e)?29:28,31,30,31,30,31,31,30,31,30,31]}function ri(e){let t=0;for(let n=0;n<e.getMonth();++n)t+=ni(e)[n];return t+e.getDate()}function ii(e,t){let n=(e.getDay()-t+7)%7;return String(Math.floor((ri(e)-1-n+7)/7))}function ai(e){let t=e=>((e+Math.floor(e/4)-Math.floor(e/100)+Math.floor(e/400))%7+7)%7;return t(e)===4||t(e-1)===3?53:52}function oi(e){let t=e.getFullYear(),n=Math.floor((ri(e)-(e.getDay()||7)+10)/7);return n<1?(--t,n=ai(t)):n>ai(t)&&(t+=1,n=1),{year:t,week:n}}function si(e){let t=e.getDate();if([11,12,13].includes(t))return`th`;switch(t%10){case 1:return`st`;case 2:return`nd`;case 3:return`rd`;default:return`th`}}var ci={C:2,d:2,e:2,g:2,G:4,H:2,I:2,j:3,k:2,l:2,L:3,m:2,M:2,S:2,U:2,V:2,W:2,y:2,Y:4},li=new Set(`aAbBceklpPDFrRT`),ui={D:`%m/%d/%y`,F:`%Y-%m-%d`,r:`%I:%M:%S %p`,R:`%H:%M`,T:`%H:%M:%S`};function di(e,t){let n=Math.abs(e.getTimezoneOffset()),r=Math.floor(n/60),i=n%60;return(e.getTimezoneOffset()>0?`-`:`+`)+E(r,2,`0`)+(t.flags[`:`]?`:`:``)+E(i,2,`0`)}var ea={a:e=>e.getShortWeekdayName(),A:e=>e.getLongWeekdayName(),b:e=>e.getShortMonthName(),B:e=>e.getLongMonthName(),c:e=>e.toLocaleString(),C:e=>function(e){return Math.floor(e.getFullYear()/100)}(e),d:e=>e.getDate(),e:e=>e.getDate(),g:e=>(oi(e).year%100+100)%100,G:e=>oi(e).year,H:e=>e.getHours(),I:e=>String(e.getHours()%12||12),j:e=>ri(e),k:e=>e.getHours(),l:e=>String(e.getHours()%12||12),L:e=>e.getMilliseconds(),m:e=>e.getMonth()+1,M:e=>e.getMinutes(),N:(e,t)=>{var n;let r=Number(t.width)||9,i=E(String(e.getMilliseconds()),3,`0`).slice(0,r);return(n=t.memoryLimit)==null||n.use(r-i.length),rt(i,r,`0`)},p:e=>e.getHours()<12?`AM`:`PM`,P:e=>e.getHours()<12?`am`:`pm`,q:e=>si(e),s:e=>Math.floor(e.dateValue()/1e3),S:e=>e.getSeconds(),u:e=>e.getDay()||7,U:e=>ii(e,0),V:e=>oi(e).week,w:e=>e.getDay(),W:e=>ii(e,1),x:e=>e.toLocaleDateString(),X:e=>e.toLocaleTimeString(),y:e=>(e.getFullYear()%100+100)%100,Y:e=>e.getFullYear(),z:di,Z:(e,t)=>e.getTimeZoneName()||di(e,t),t:()=>`	`,n:()=>`
`,"%":()=>`%`};ea.h=ea.b;for(let[e,t]of Object.entries(ui))ea[e]=(e,n)=>P(e,t,n.memoryLimit);function P(e,t,n){let r=``,i=t,a;for(;a=ti.exec(i);)r+=i.slice(0,a.index),i=i.slice(a.index+a[0].length),r+=ta(e,a,n);return r+i}function ta(e,t,n){var r;let[i,a=``,o,s,c]=t,l=ea[c];if(!l)return i;let u={};for(let e of a)u[e]=!0;let d=String(l(e,{flags:u,width:o,modifier:s,memoryLimit:n})),f=li.has(c)?` `:`0`,p=Number(o)||ci[c]||0;return u[`^`]?d=d.toUpperCase():u[`#`]&&(d=(r=d,[...r].some(e=>e>=`a`&&e<=`z`)?r.toUpperCase():r.toLowerCase())),u._?f=` `:u[0]&&(f=`0`),u[`-`]&&(p=0),n?.use(Number(p)-d.length),f===`0`&&d[0]===`-`?`-`+E(d.slice(1),p-1,f):E(d,p,f)}function na(){return typeof Intl<`u`?Intl.DateTimeFormat:void 0}var ra=6e4,ia=/([zZ]|([+-])(\d{2}):?(\d{2}))$/,aa=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],oa=aa.map(e=>e.slice(0,3)),sa=[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],ca=sa.map(e=>e.slice(0,3)),la=100,ua=new Map,da=100,eo=new Map;function to(e,t){let n=na();if(!n||isNaN(e.getTime()))return e.toLocaleString(`en-US`,{timeZone:t});let r=ua.get(t);return r||(r=new n(`en-US`,{timeZone:t,year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`,second:`numeric`}),ua.size>=la&&ua.clear(),ua.set(t,r)),r.format(e)}var F=class e{constructor(t,n,r){this.locale=n,this.DateTimeFormat=na(),this.date=new Date(t),this.timezoneFixed=r!==void 0,r===void 0&&(r=this.date.getTimezoneOffset()),this.timezoneOffset=h(r)?e.getTimezoneOffset(r,this.date):r,this.timezoneName=h(r)?r:``}get displayDate(){let e=(this.date.getTimezoneOffset()-this.timezoneOffset)*ra,t=this.date.getTime()+e;return new Date(this.date.getTime()+(new Date(t).getTimezoneOffset()-this.timezoneOffset)*ra)}getTime(){return this.displayDate.getTime()}dateValue(){return this.date.getTime()}getMilliseconds(){return this.displayDate.getMilliseconds()}getSeconds(){return this.displayDate.getSeconds()}getMinutes(){return this.displayDate.getMinutes()}getHours(){return this.displayDate.getHours()}getDay(){return this.displayDate.getDay()}getDate(){return this.displayDate.getDate()}getMonth(){return this.displayDate.getMonth()}getFullYear(){return this.displayDate.getFullYear()}toLocaleString(e,t){return t?.timeZone?this.date.toLocaleString(e,t):this.displayDate.toLocaleString(e,t)}toLocaleTimeString(e){return this.displayDate.toLocaleTimeString(e)}toLocaleDateString(e){return this.displayDate.toLocaleDateString(e)}getTimezoneOffset(){return this.timezoneOffset}getTimeZoneName(){if(this.timezoneFixed)return this.timezoneName;if(this.DateTimeFormat)return this.DateTimeFormat().resolvedOptions().timeZone}getLongMonthName(){return this.format({month:`long`})??aa[this.getMonth()]}getShortMonthName(){return this.format({month:`short`})??oa[this.getMonth()]}getLongWeekdayName(){return this.format({weekday:`long`})??sa[this.displayDate.getDay()]}getShortWeekdayName(){return this.format({weekday:`short`})??ca[this.displayDate.getDay()]}valid(){return!isNaN(this.getTime())}format(e){if(!this.DateTimeFormat)return;let t=`${this.locale}|${JSON.stringify(e)}`,n=eo.get(t);return n||(n=this.DateTimeFormat(this.locale,e),eo.size>=da&&eo.clear(),eo.set(t,n)),n.format(this.displayDate)}static createDateFixedToTimezone(t,n){let r=t.match(ia);if(r&&r[1]===`Z`)return new e(+new Date(t),n,0);if(r&&r[2]&&r[3]&&r[4]){let[,,i,a,o]=r,s=(i===`+`?-1:1)*(parseInt(a,10)*60+parseInt(o,10));return new e(+new Date(t),n,s)}return new e(t,n)}static getTimezoneOffset(e,t){let n=to(t,e),r=to(t,`UTC`),i=new Date(n);return(+new Date(r)-i)/6e4}},no={now:()=>Date.now()};function ro(){return typeof global==`object`&&global.performance||typeof window==`object`&&window.performance||no}var io=class{constructor(e,t){this.base=0,this.message=`${e} limit exceeded`,this.limit=t}use(e){+e>0&&(k(this.base+ +e<=this.limit,this.message),this.base+=+e)}check(e){+e>0&&k(+e<=this.limit,this.message)}},ao=class extends io{check(e){this.limit!==1/0&&super.check(e??ro().now())}},oo=class extends t{constructor(e,[t,n],i,o,s,c,l,u){super(e,i,o,s,u),this.trimLeft=!1,this.trimRight=!1;let d=i[t]===`-`,f=i[n-1]===`-`,p=d?t+1:t,m=f?n-1:n;for(;p<m&&r[i.charCodeAt(p)]&a;)p++;for(;m>p&&r[i.charCodeAt(m-1)]&a;)m--;this.contentRange=[p,m],this.trimLeft=d||c,this.trimRight=f||l}get content(){return this.input.slice(this.contentRange[0],this.contentRange[1])}},so=class extends oo{constructor(e,t,n,r,i){let{trimTagLeft:a,trimTagRight:o,tagDelimiterLeft:s,tagDelimiterRight:c}=r,[l,u]=[t+s.length,n-c.length];super(J.Tag,[l,u],e,t,n,a,o,i),this.tokenizer=new B(e,r.operators,i,this.contentRange,r.groupedExpressions),this.name=this.tokenizer.readTagName(),this.tokenizer.assert(this.name,`illegal tag syntax, tag name expected`),this.tokenizer.skipBlank(),this.args=this.tokenizer.input.slice(this.tokenizer.p,this.contentRange[1])}},co=class extends oo{constructor(e,t,n,r,i){let{trimOutputLeft:a,trimOutputRight:o,outputDelimiterLeft:s,outputDelimiterRight:c}=r,l=[t+s.length,n-c.length];super(J.Output,l,e,t,n,a,o,i)}},lo=class extends t{constructor(e,t,n,r){super(J.HTML,e,t,n,r),this.input=e,this.begin=t,this.end=n,this.file=r,this.trimLeft=0,this.trimRight=0}getContent(){return this.input.slice(this.begin+this.trimLeft,this.end-this.trimRight)}},uo=class extends t{constructor(e,t,n,r){super(J.Number,e,t,n,r),this.input=e,this.begin=t,this.end=n,this.file=r,this.content=Number(this.getText())}},es=class extends t{constructor(e,t,n,r){super(J.Word,e,t,n,r),this.input=e,this.begin=t,this.end=n,this.file=r,this.content=this.getText()}},ts=class extends t{constructor(e,t,n,r){super(J.Literal,e,t,n,r),this.input=e,this.begin=t,this.end=n,this.file=r,this.literal=this.getText(),this.content=cr[this.literal]}},ns={"==":2,"!=":2,">":2,"<":2,">=":2,"<=":2,contains:2,not:1,and:0,or:0},rs={"==":0,"!=":0,">":0,"<":0,">=":0,"<=":0,contains:0,not:1,and:0,or:0},is=class extends t{constructor(e,t,n,r){super(J.Operator,e,t,n,r),this.input=e,this.begin=t,this.end=n,this.file=r,this.operator=this.getText()}getPrecedence(){return this.operator in ns?ns[this.operator]:1}},as=class extends t{constructor(e,t,r,i,a,o){super(J.PropertyAccess,r,i,a,o),this.variable=e,this.props=t,!e&&t.every(e=>`content`in e&&!(e.content instanceof n))&&(this.literalPath=t.map(e=>e.content))}},os=class extends t{constructor(e,t,n,r,i,a){super(J.Filter,n,r,i,a),this.name=e,this.args=t}},ss=class extends t{constructor(e,t,n,r,i,a){super(J.Hash,e,t,n,a),this.input=e,this.begin=t,this.end=n,this.name=r,this.value=i,this.file=a}},cs=/[\da-fA-F]/,ls=/[0-7]/,us={b:`\b`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`};function ds(e){let t=e.charCodeAt(0);return t>=97?t-87:t>=65?t-55:t-48}function ec(e){let t=``;for(let n=1;n<e.length-1;n++)if(e[n]!==`\\`)t+=e[n];else if(us[e[n+1]]!==void 0)t+=us[e[++n]];else if(e[n+1]===`u`){let r=0,i=n+2;for(;i<=n+5&&cs.test(e[i]);)r=r*16+ds(e[i++]);n=i-1,t+=String.fromCharCode(r)}else if(!ls.test(e[n+1]))t+=e[++n];else{let r=n+1,i=0;for(;r<=n+3&&ls.test(e[r]);)i=i*8+ds(e[r++]);n=r-1,t+=String.fromCharCode(i)}return t}var tc=class extends t{constructor(e,t,n,r){super(J.Quoted,e,t,n,r),this.input=e,this.begin=t,this.end=n,this.file=r,this.content=ec(this.getText())}},nc=class extends t{constructor(e,t,n,r,i,a){super(J.Range,e,t,n,a),this.input=e,this.begin=t,this.end=n,this.lhs=r,this.rhs=i,this.file=a}},rc=class extends oo{constructor(e,t,n,r,i){super(J.Tag,[t,n],e,t,n,!1,!1,i),this.tokenizer=new B(e,r.operators,i,this.contentRange,r.groupedExpressions),this.name=this.tokenizer.readTagName(),this.tokenizer.assert(this.name,`illegal liquid tag syntax`),this.tokenizer.skipBlank()}get args(){return this.tokenizer.input.slice(this.tokenizer.p,this.contentRange[1])}},ic=class extends t{constructor(e,t,n,r,i,a){super(J.FilteredValue,n,r,i,a),this.initial=e,this.filters=t,this.input=n,this.begin=r,this.end=i,this.file=a}},ac=class{renderTemplatesToNodeStream(e,t){let n=new ir;return Promise.resolve().then(()=>M(this.renderTemplates(e,t,n))).then(()=>n.end(),e=>n.error(e)),n.stream}*renderTemplates(e,t,n){n||=t.opts.keepOutputType?new ar:new rr,t.renderLimit.check();let r=[];for(let i of e){t.renderLimit.check();try{let e=yield i.render(t,n);if(e&&n.write(e),t.breakCalled||t.continueCalled)break}catch(e){let n=O.is(e)?e:new nn(e,i);if(t.opts.catchAllErrors)r.push(n);else throw n}}if(r.length)throw new rn(r);return n.buffer}};function oc(e){return T(e)}var sc=class{constructor(e,t,n){this.token=e,this.name=e.name,this.handler=g(t)?t:g(t?.handler)?t.handler:at,this.raw=!g(t)&&!!t?.raw,this.args=e.args,this.liquid=n}render(e,t){let n=[e];for(let e=0;e<this.args.length;e++){let r=this.evalArg(e,t);if(_(r)||v(r))return this.resume(r,n,e,t);this.pushArg(n,e,r)}return this.handler.apply({context:t,token:this.token,liquid:this.liquid},n)}*resume(e,t,n,r){this.pushArg(t,n,yield e);for(let e=n+1;e<this.args.length;e++)this.pushArg(t,e,yield this.evalArg(e,r));return yield this.handler.apply({context:r,token:this.token,liquid:this.liquid},t)}evalArg(e,t){let n=this.args[e];return I(oc(n)?n[1]:n,t)}pushArg(e,t,n){let r=this.args[t];e.push(oc(r)?[r[0],n]:n)}},cc=class{constructor(e){this.postfix=[...il(e)]}evaluate(e,t){if(k(e,`unable to evaluate: context not defined`),this.postfix.length===1)return I(this.postfix[0],e,t);let n=[];for(let r=0;r<this.postfix.length;r++){let i=this.step(this.postfix[r],n,e,t);if(_(i)||v(i))return this.resume(i,n,r+1,e,t);n.push(i)}return n[0]}*resume(e,t,n,r,i){t.push(yield e);for(let e=n;e<this.postfix.length;e++)t.push(yield this.step(this.postfix[e],t,r,i));return t[0]}step(e,t,n,r){if(!lf(e))return I(e,n,r);let i=t.pop();if(rs[e.operator]===1)return n.opts.operators[e.operator](i,n);let a=t.pop();return n.opts.operators[e.operator](a,i,n)}valid(){return!!this.postfix.length}};function I(e,t,n=!1){if(e){if(`content`in e)return e.content;if(np(e))return dc(e,t,n);if(ip(e))return rl(e,t);if(ap(e))return lc(e,t,n)}}function*lc(e,t,n){k(t.liquid,`FilteredValueToken evaluation requires liquid instance in context`),n||=t.opts.lenientIf&&e.filters.length>0&&e.filters[0].name==="default";let r=yield e.initial.evaluate(t,n);for(let n of e.filters){let e=t.liquid.filters[n.name];k(e||!t.liquid.options.strictFilters,()=>`undefined filter: ${n.name}`),r=yield new sc(n,e,t.liquid).render(r,t)}return r}function*uc(e,t,n=!1){return yield S(yield I(e,t,n))}function dc(e,t,n){if(!e.literalPath)return el(e,t,n);try{let r=t._get(e.literalPath);return v(r)?tl(r,e,n):r}catch(t){return nl(t,e,n)}}function*el(e,t,r){let i=[];for(let r of e.props)`content`in r&&!(r.content instanceof n)?i.push(r.content):i.push(yield*uc(r,t,!1));try{if(e.variable){let n=yield I(e.variable,t,r);return yield t._getFromScope(n,i)}return yield t._get(i)}catch(t){return nl(t,e,r)}}function*tl(e,t,n){try{return yield e}catch(e){return nl(e,t,n)}}function nl(e,t,n){if(n&&e.name===`InternalUndefinedVariableError`)return null;throw new an(e,t)}function*rl(e,t){let n=Math.trunc(yield uc(e.lhs,t)),r=Math.trunc(yield uc(e.rhs,t));return k(!(Math.abs(n)>2**53-1||Math.abs(r)>2**53-1),`range bounds exceed Number.MAX_SAFE_INTEGER`),t.memoryLimit.use(r-n+1),nt(n,r+1)}function*il(e){let t=[];for(let n of e)if(lf(n)){for(;t.length&&t[t.length-1].getPrecedence()>n.getPrecedence();)yield t.pop();t.push(n)}else yield n;for(;t.length;)yield t.pop()}function L(e,t){return!al(e,t)}function al(e,t){return e=S(e),t.opts.jsTruthy?!e:e===!1||e==null}var ol={"==":function*(e,t){return yield R(e,t)},"!=":function*(e,t){return!(yield R(e,t))},">":function*(e,t){return A(e)?yield e.gt(t):A(t)?yield t.lt(e):(yield S(e))>(yield S(t))},"<":function*(e,t){return A(e)?yield e.lt(t):A(t)?yield t.gt(e):(yield S(e))<(yield S(t))},">=":function*(e,t){return A(e)?yield e.geq(t):A(t)?yield t.leq(e):(yield S(e))>=(yield S(t))},"<=":function*(e,t){return A(e)?yield e.leq(t):A(t)?yield t.geq(e):(yield S(e))<=(yield S(t))},contains:function*(e,t){return e=yield S(e),T(e)?yield cl(e,t):g(e?.indexOf)?e.indexOf(yield S(t))>-1:!1},not:function*(e,t){return al(yield S(e),t)},and:function*(e,t,n){return L(yield S(e),n)&&L(yield S(t),n)},or:function*(e,t,n){return L(yield S(e),n)||L(yield S(t),n)}};function*R(e,t){return A(e)?yield e.equals(t):A(t)?yield t.equals(e):(e=yield S(e),t=yield S(t),T(e)?T(t)&&(yield sl(e,t)):e===t)}function*sl(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!(yield R(e[n],t[n])))return!1;return!0}function*cl(e,t){for(let n of e)if(yield R(n,t))return!0;return!1}var ll=class{constructor(e,t,n,r){this.key=e,this.value=t,this.next=n,this.prev=r}},ul=class{constructor(e,t=0){this.limit=e,this.size=t,this.cache={},this.head=new ll(`HEAD`,null,null,null),this.tail=new ll(`TAIL`,null,null,null),this.head.next=this.tail,this.tail.prev=this.head}write(e,t){if(this.cache[e])this.cache[e].value=t;else{let n=new ll(e,t,this.head.next,this.head);this.head.next.prev=n,this.head.next=n,this.cache[e]=n,this.size++,this.ensureLimit()}}read(e){if(!this.cache[e])return;let{value:t}=this.cache[e];return this.remove(e),this.write(e,t),t}remove(e){let t=this.cache[e];t.prev.next=t.next,t.next.prev=t.prev,delete this.cache[e],this.size--}clear(){this.head.next=this.tail,this.tail.prev=this.head,this.size=0,this.cache={}}ensureLimit(){this.size>this.limit&&this.remove(this.tail.prev.key)}};function dl(e,t){let n=document.createElement(`base`);n.href=e;let r=document.getElementsByTagName(`head`)[0];r.insertBefore(n,r.firstChild);let i=document.createElement(`a`);i.href=t;let a=i.href;return r.removeChild(n),a}var eu=Object.freeze({__proto__:null,resolve:function(e,t,n){var r;return e.length&&(r=e)[r.length-1]!==`/`&&(e+=`/`),dl(e,t).replace(/^(\w+:\/\/[^/]+)(\/[^?]+)/,(e,t,r)=>{let i=r.split(`/`).pop();return/\.\w+$/.test(i)?e:t+r+n})},readFile:function(e){return j(this,void 0,void 0,function*(){return new Promise((t,n)=>{let r=new XMLHttpRequest;r.onload=()=>{r.status>=200&&r.status<300?t(r.responseText):n(Error(r.statusText))},r.onerror=()=>{n(Error(`An error occurred whilst receiving the response.`))},r.open(`GET`,e),r.send()})})},readFileSync:function(e){let t=new XMLHttpRequest;if(t.open(`GET`,e,!1),t.send(),t.status<200||t.status>=300)throw Error(t.statusText);return t.responseText},exists:function(e){return j(this,void 0,void 0,function*(){return!0})},existsSync:function(e){return!0},dirname:function(e){return dl(e,`.`)},sep:`/`});function tu(e,t){typeof t==`string`?e.use(t.length):t===null||typeof t==`number`||typeof t==`boolean`?e.use(JSON.stringify(t).length):Array.isArray(t)?e.use(t.length+1):typeof t==`object`&&e.use(2)}function nu(e,t=0){let n=this.context.memoryLimit;return JSON.stringify(e,(e,t)=>(tu(n,t),t),t)}var ru={default:function(e,t,...n){return e=S(e),T(e)||h(e)?e.length?e:t:e===!1&&new Map(n).get(`allow_false`)?!1:al(e,this.context)?t:e},raw:{raw:!0,handler:at},jsonify:nu,to_integer:function(e){return Number(e)},json:nu,inspect:function(e,t=0){let n=this.context.memoryLimit,r=[];return JSON.stringify(e,function(e,t){if(typeof t!=`object`||!t)return tu(n,t),t;for(;r.length>0&&r[r.length-1]!==this;)r.pop();return r.includes(t)?(n.use(10),`[Circular]`):(r.push(t),tu(n,t),t)},t)}},iu={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&#34;`,"'":`&#39;`};function au(e){return e=y(e),this.context.memoryLimit.use(e.length),e.replace(/&|<|>|"|'/g,e=>iu[e])}var ou=Object.freeze({__proto__:null,escape:au,xml_escape:function(e){return au.call(this,e)},escape_once:function(e){return e=y(e),this.context.memoryLimit.use(e.length),e.replace(/&(?!(?:[a-zA-Z]+|#\d+);)|<|>|"|'/g,e=>iu[e])},newline_to_br:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),t.replace(/\r?\n/gm,`<br />
`)},strip_html:function(e){let t=y(e);this.context.memoryLimit.use(t.length);let n=new Map([[`<script`,`<\/script>`],[`<style`,`</style>`],[`<!--`,`-->`],[`<`,`>`]]),r=``,i=0;for(;i<t.length;){let e=t.indexOf(`<`,i);if(e<0)return r+t.slice(i);r+=t.slice(i,e);for(let[r,a]of n){if(!t.startsWith(r,e))continue;let o=t.indexOf(a,e+r.length);if(o>=0){i=o+a.length;break}n.delete(r)}if(i<=e)return r+t.slice(e)}return r}}),su=class{constructor(e){this.mapping=e,this.sep=`/`}exists(e){return j(this,void 0,void 0,function*(){return this.existsSync(e)})}existsSync(e){return!w(this.mapping[e])}readFile(e){return j(this,void 0,void 0,function*(){return this.readFileSync(e)})}readFileSync(e){let t=this.mapping[e];if(w(t))throw Error(`ENOENT: ${e}`);return t}dirname(e){let t=e.split(this.sep);return t.pop(),t.join(this.sep)}resolve(e,t,n){if(t+=n,e===`.`)return t;let r=e.split(/\/+/);for(let e of t.split(this.sep))e===`.`||e===``||(e===`..`?(r.length>1||r[0]!==``)&&r.pop():r.push(e));return r.join(this.sep)}},z={root:[`.`],layouts:[`.`],partials:[`.`],relativeReference:!0,jekyllInclude:!1,keyValueSeparator:`:`,cache:void 0,extname:``,fs:eu,dynamicPartials:!0,jsTruthy:!1,dateFormat:`%A, %B %-e, %Y at %-l:%M %P %z`,locale:``,trimTagRight:!1,trimTagLeft:!1,trimOutputRight:!1,trimOutputLeft:!1,greedy:!0,tagDelimiterLeft:`{%`,tagDelimiterRight:`%}`,outputDelimiterLeft:`{{`,outputDelimiterRight:`}}`,preserveTimezones:!1,strictFilters:!1,strictVariables:!1,ownPropertyOnly:!0,lenientIf:!1,globals:{},keepOutputType:!1,operators:ol,groupedExpressions:!1,memoryLimit:1/0,parseLimit:1/0,renderLimit:1/0};function cu(e){var t;if(e.hasOwnProperty(`root`)&&(e.hasOwnProperty(`partials`)||(e.partials=e.root),e.hasOwnProperty(`layouts`)||(e.layouts=e.root)),e.hasOwnProperty(`cache`)){let t;t=typeof e.cache==`number`?e.cache>0?new ul(e.cache):void 0:typeof e.cache==`object`?e.cache:e.cache?new ul(1024):void 0,e.cache=t}return(e=Object.assign(Object.assign(Object.assign({},z),e.jekyllInclude?{dynamicPartials:!1}:{}),e)).fs.dirname&&e.fs.sep||!e.relativeReference||(console.warn("[LiquidJS] `fs.dirname` and `fs.sep` are required for relativeReference, set relativeReference to `false` to suppress this warning"),e.relativeReference=!1),e.root=lu(e.root),e.partials=lu(e.partials),e.layouts=lu(e.layouts),e.outputEscape=e.outputEscape&&((t=e.outputEscape)===`escape`?au:t===`json`?ru.json:(k(g(t),"`outputEscape` need to be of type string or function"),t)),e.locale||(e.locale=na()?.().resolvedOptions().locale??`en-US`),e.templates&&(e.fs=new su(e.templates),e.relativeReference=!0,e.root=e.partials=e.layouts=`.`),e}function lu(e){let t=[];return T(e)&&(t=e),h(e)&&(t=[e]),t}function uu(e,t){let n=!1;for(let r=0;r<e.length;r++){let i=e[r];cf(i)&&(!n&&i.trimLeft&&du(e[r-1],t.greedy),Y(i)&&(i.name===`raw`?n=!0:i.name===`endraw`&&(n=!1)),!n&&i.trimRight&&ed(e[r+1],t.greedy))}}function du(e,t){if(!e||!uf(e))return;let n=t?a:s;for(;r[e.input.charCodeAt(e.end-1-e.trimRight)]&n;)e.trimRight++}function ed(e,t){if(!e||!uf(e))return;let n=t?a:s;for(;r[e.input.charCodeAt(e.begin+e.trimLeft)]&n;)e.trimLeft++;e.input.charAt(e.begin+e.trimLeft)===`
`&&e.trimLeft++}var B=class{constructor(e,t=z.operators,n,r,i=!1){this.input=e,this.file=n,this.rawBeginAt=-1,this.p=r?r[0]:0,this.N=r?r[1]:e.length,this.opTrie=ur(t),this.literalTrie=ur(cr),this.groupedExpressions=i}readExpression(){return new cc(this.readExpressionTokens())}*readExpressionTokens(){for(;this.p<this.N;){let e=this.readOperator();if(e){yield e;continue}let t=this.readValue();if(t)yield t;else return}}readOperator(){this.skipBlank();let e=this.matchTrie(this.opTrie);if(e!==-1)return new is(this.input,this.p,this.p=e,this.file)}matchTrie(e){let t=e,n=this.p,r;for(;t[this.input[n]]&&n<this.N;)(t=t[this.input[n++]]).end&&(r=t);return!r||r.needBoundary&&f(this.peek(n-this.p))?-1:n}readFilteredValue(){let e=this.p,t=this.readExpression();return this.assert(t.valid(),`invalid value expression: ${this.snapshot()}`),new ic(t,this.readFilters(),this.input,e,this.p,this.file)}readFilters(){let e=[];for(;;){let t=this.readFilter();if(!t)return e;e.push(t)}}readFilter(){if(this.skipBlank(),this.end()||this.peek()===`)`||this.peek()===`,`)return null;this.assert(this.read()===`|`,`expected "|" before filter`);let e=this.readIdentifier();if(!e.size())return this.assert(this.end(),`expected filter name`),null;let t=[];if(this.skipBlank(),this.peek()===`:`)do{++this.p;let e=this.readFilterArg();e&&t.push(e),this.skipBlank(),this.assert(this.end()||this.peek()===`,`||this.peek()===`|`||this.peek()===`)`,()=>`unexpected character ${this.snapshot()}`)}while(this.peek()===`,`);else if(!(this.peek()===`|`||this.peek()===`)`||this.peek()===`,`||this.end()))throw this.error(`expected ":" after filter name`);return new os(e.getText(),t,this.input,e.begin,this.p,this.file)}readFilterArg(){let e=this.readValue();if(!e)return;if(this.skipBlank(),this.peek()!==`:`)return e;++this.p;let t=this.readValue();return[e.getText(),t]}readTopLevelTokens(e=z){let t=[];for(;this.p<this.N;){let n=this.readTopLevelToken(e);t.push(n)}return uu(t,e),t}readTopLevelToken(e){let{tagDelimiterLeft:t,outputDelimiterLeft:n}=e;return this.rawBeginAt>-1?this.readEndrawOrRawContent(e):this.match(t)?this.readTagToken(e):this.match(n)?this.readOutputToken(e):this.readHTMLToken([t,n])}readHTMLToken(e){let t=this.p;for(;this.p<this.N&&!e.some(e=>this.match(e));)++this.p;return new lo(this.input,t,this.p,this.file)}readTagToken(e){let{file:t,input:n}=this,r=this.p;if(this.readToDelimiter(e.tagDelimiterRight)===-1)throw this.error(`tag ${this.snapshot(r)} not closed`,r);let i=new so(n,r,this.p,e,t);return i.name===`raw`&&(this.rawBeginAt=r),i}readToDelimiter(e,t=!1){for(this.skipBlank();this.p<this.N;)if(t&&this.peekType()&o)this.readQuoted();else if(++this.p,this.rmatch(e))return this.p;return-1}readOutputToken(e=z){let{file:t,input:n}=this,{outputDelimiterRight:r}=e,i=this.p;if(this.readToDelimiter(r,!0)===-1)throw this.error(`output ${this.snapshot(i)} not closed`,i);return new co(n,i,this.p,e,t)}readEndrawOrRawContent(e){let{tagDelimiterLeft:t,tagDelimiterRight:n}=e,r=this.p,i=this.readTo(t)-t.length;for(;this.p<this.N;)if(this.peek()===`-`&&this.p++,this.readIdentifier().getText().replace(/-$/,``)!==`endraw`)i=this.readTo(t)-t.length;else for(;this.p<=this.N;){if(this.rmatch(n)){let t=this.p;return r===i?(this.rawBeginAt=-1,new so(this.input,r,t,e,this.file)):(this.p=i,new lo(this.input,r,i,this.file))}if(this.rmatch(t))break;this.p++}throw this.error(`raw ${this.snapshot(this.rawBeginAt)} not closed`,r)}readLiquidTagTokens(e=z){let t=[];for(;this.p<this.N;){let n=this.readLiquidTagToken(e);n&&t.push(n)}return t}readLiquidTagToken(e){if(this.skipBlank(),this.end())return;let t=this.p;this.readToDelimiter(`
`);let n=this.p;return new rc(this.input,t,n,e,this.file)}error(e,t=this.p){return new en(e,new es(this.input,t,this.N,this.file))}assert(e,t,n){if(!e)throw this.error(typeof t==`function`?t():t,n)}snapshot(e=this.p){return JSON.stringify(ot(this.input.slice(e,this.N),32))}readWord(){return this.readIdentifier()}readIdentifier(){this.skipBlank();let e=this.p;for(;!this.end()&&f(this.peek());)++this.p;return new es(this.input,e,this.p,this.file)}readNonEmptyIdentifier(){let e=this.readIdentifier();return e.size()?e:void 0}readTagName(){return this.skipBlank(),this.input[this.p]===`#`?this.input.slice(this.p,++this.p):this.readIdentifier().getText()}readHashes(e){let t=[];for(;;){let n=this.readHash(e);if(!n)return t;t.push(n)}}readHash(e){this.skipBlank(),this.peek()===`,`&&++this.p;let t=this.p,n=this.readNonEmptyIdentifier(),r;if(!n)return;this.skipBlank();let i=h(e)?e:e?`=`:`:`;return this.peek()===i&&(++this.p,r=this.readValue()),new ss(this.input,t,this.p,n,r,this.file)}remaining(){return this.input.slice(this.p,this.N)}advance(e=1){this.p+=e}end(){return this.p>=this.N}read(){return this.input[this.p++]}readTo(e){for(;this.p<this.N;)if(++this.p,this.rmatch(e))return this.p;return-1}readValue(){this.skipBlank();let e=this.p,t=this.readLiteral()||this.readQuoted()||this.readNumber();!t&&this.peek()===`(`&&(t=this.readGroupOrRange());let n=this.readProperties(!t);return n.length?new as(t,n,this.input,e,this.p):t}readScopeValue(){this.skipBlank();let e=this.p,t=this.readProperties();if(t.length)return new as(void 0,t,this.input,e,this.p)}readProperties(e=!0){let t=[];for(;;)if(this.peek()===`[`){this.p++;let e=this.readValue()||new es(this.input,this.p,this.p,this.file);this.assert(this.readTo(`]`)!==-1,`[ not closed`),t.push(e)}else{if(e&&!t.length){let e=this.readNonEmptyIdentifier();if(e){t.push(e);continue}}if(this.peek()===`.`&&this.peek(1)!==`.`){this.p++;let e=this.readNonEmptyIdentifier();if(!e)break;t.push(e)}else break}return t}readNumber(){this.skipBlank();let e=ee(this.input,this.p,this.N)-this.p;if(e&&(this.peek(e)!==`.`||this.peek(e+1)===`.`)&&!f(this.peek(e))){let t=new uo(this.input,this.p,this.p+e,this.file);return this.advance(e),t}}readLiteral(){this.skipBlank();let e=this.matchTrie(this.literalTrie);if(e===-1)return;let t=new ts(this.input,this.p,e,this.file);return this.p=e,t}readGroupOrRange(){this.skipBlank();let e=this.p;if(this.peek()!==`(`)return;++this.p;let t=this.readValueOrThrow();if(this.skipBlank(),this.peek()===`.`&&this.peek(1)===`.`){this.p+=2;let n=this.readValueOrThrow();return this.skipBlank(),this.assert(this.read()===`)`,`invalid range syntax`),new nc(this.input,e,this.p,t,n,this.file)}if(this.groupedExpressions){let n=new cc([t,...this.readExpressionTokens()]);this.assert(n.valid(),()=>`invalid value expression: ${this.snapshot()}`);let r=this.readFilters();return this.skipBlank(),this.assert(this.read()===`)`,`unbalanced parentheses`),new ic(n,r,this.input,e,this.p,this.file)}throw this.error(`invalid range syntax`)}readValueOrThrow(){let e=this.readValue();return this.assert(e,()=>`unexpected token ${this.snapshot()}, value expected`),e}readQuoted(){this.skipBlank();let e=this.p;if(!(this.peekType()&o))return;++this.p;let t=!1;for(;this.p<this.N&&(++this.p,this.input[this.p-1]!==this.input[e]||t);)t?t=!1:this.input[this.p-1]===`\\`&&(t=!0);return new tc(this.input,e,this.p,this.file)}*readFileNameTemplate(e){let{outputDelimiterLeft:t}=e,n=[`,`,` `,`\r`,`
`,`	`,t],r=new Set(n);for(;this.p<this.N&&!r.has(this.peek());)yield this.match(t)?this.readOutputToken(e):this.readHTMLToken(n)}match(e){for(let t=0;t<e.length;t++)if(e[t]!==this.input[this.p+t])return!1;return!0}rmatch(e){for(let t=0;t<e.length;t++)if(e[e.length-1-t]!==this.input[this.p-1-t])return!1;return!0}peekType(e=0){return this.p+e>=this.N?0:d(this.input.charCodeAt(this.p+e))}peek(e=0){return this.p+e>=this.N?``:this.input[this.p+e]}skipBlank(){for(;this.peekType()&a;)++this.p}},td=class{constructor(e,t){this.handlers={},this.stopRequested=!1,this.tokens=e,this.parseToken=t}on(e,t){return this.handlers[e]=t,this}trigger(e,t){let n=this.handlers[e];return n?(n.call(this,t),!0):!1}start(){this.trigger(`start`);let e;for(;!this.stopRequested&&(e=this.tokens.shift());){if(this.trigger(`token`,e)||Y(e)&&this.trigger(`tag:${e.name}`,e))continue;let t=this.parseToken(e,this.tokens);this.trigger(`template`,t)}return this.stopRequested||this.trigger(`end`),this}stop(){return this.stopRequested=!0,this}},nd=class{constructor(e){this.token=e}},V=class extends nd{constructor(e,t,n){super(e),this.name=e.name,this.liquid=n,this.tokenizer=e.tokenizer}},H=class{constructor(e,t){this.hash={};let n=e instanceof B?e:new B(e,{});for(let e of n.readHashes(t))this.hash[e.name.content]=e.value}*render(e){let t={};for(let n of Object.keys(this.hash))t[n]=this.hash[n]===void 0?!0:yield I(this.hash[n],e);return t}};function rd(e){return class extends V{constructor(t,n,r){super(t,n,r),g(e.parse)&&e.parse.call(this,t,n)}*render(t,n){let r=yield new H(this.token.args,t.opts.keyValueSeparator).render(t);return yield e.render.call(this,t,n,r)}}}var U=class{constructor(e,t){this.filters=[];let n=typeof e==`string`?new B(e,t.options.operators,void 0,void 0,t.options.groupedExpressions).readFilteredValue():e;this.initial=n.initial,this.filters=n.filters.map(e=>new sc(e,this.getFilter(t,e.name),t))}value(e,t){t||=e.opts.lenientIf&&this.filters.length>0&&this.filters[0].name==="default";let n=this.initial.evaluate(e,t);for(let t=0;t<this.filters.length;t++){if(_(n)||v(n))return this.resume(n,t,e);n=this.filters[t].render(n,e)}return n}*resume(e,t,n){let r=yield e;for(let e=t;e<this.filters.length;e++)r=yield this.filters[e].render(r,n);return r}getFilter(e,t){let n=e.filters[t];return k(n||!e.options.strictFilters,()=>`undefined filter: ${t}`),n}},id=class extends nd{constructor(e,t){super(e);let n=new B(e.input,t.options.operators,e.file,e.contentRange,t.options.groupedExpressions);this.value=new U(n.readFilteredValue(),t);let r=this.value.filters,i=t.options.outputEscape;if(!r[r.length-1]?.raw&&i){let e=new os(toString.call(i),[],``,0,0);r.push(new sc(e,i,t))}}*render(e,t){let n=this.value.value(e,!1);(_(n)||v(n))&&(n=yield n),n=S(n),_(n)&&(n=yield n),t.write(n)}*arguments(){yield this.value}},ad=class extends nd{constructor(e){super(e),this.str=e.getContent()}*render(e,t){t.write(this.str)}},od=class e{constructor(e,t){this.segments=e,this.location=t}toString(){return af(this.segments,!0)}toArray(){function*t(...n){for(let r of n)r instanceof e?yield Array.from(t(...r.segments)):yield r}return Array.from(t(...this.segments))}},sd=class{constructor(){this.map=new Map}get(e){let t=af([e.segments[0]]);return this.map.has(t)||this.map.set(t,[]),this.map.get(t)}has(e){return this.map.has(af([e.segments[0]]))}push(e){this.get(e).push(e)}asObject(){return Object.fromEntries(this.map)}},cd={partials:!0};function*ld(e,t,n){let r=new sd,i=new sd,a=new sd,o=new ud(new Set),s=new Set;function c(e,t){r.push(e);let n=t.alias(e);if(n!==void 0){let e=n.segments[0];h(e)&&!o.has(e)&&i.push(n)}else{let n=e.segments[0];h(n)&&!t.has(n)&&i.push(e)}for(let n of e.segments)n instanceof od&&c(n,t)}function*l(e,r){if(e.arguments)for(let t of e.arguments())for(let e of dd(t))c(e,r);if(e.localScope)for(let t of e.localScope()){r.add(t.content),r.deleteAlias(t.content);let[e,n]=t.getPosition();a.push(new od([t.content],{row:e,col:n,file:t.file}))}if(e.children){if(e.partialScope){let i=e.partialScope();if(i===void 0){for(let i of yield e.children(t,n))yield l(i,r);return}if(s.has(i.name))return;let a=new Set,o=i.isolated?new ud(a):r.push(a);for(let e of i.scope)if(h(e))a.add(e);else{let[t,n]=e;a.add(t);let r=Array.from(dd(n));r.length&&o.setAlias(t,r[0].segments)}for(let r of yield e.children(t,n))yield l(r,o),s.add(i.name);o.pop()}else{e.blockScope&&r.push(new Set(e.blockScope()));for(let i of yield e.children(t,n))yield l(i,r);e.blockScope&&r.pop()}}}for(let t of e)yield l(t,o);return{variables:r.asObject(),globals:i.asObject(),locals:a.asObject()}}function W(e,t={}){return M(ld(e,Object.assign(Object.assign({},cd),t).partials,!1))}function G(e,t={}){return N(ld(e,Object.assign(Object.assign({},cd),t).partials,!0))}var ud=class{constructor(e){this.stack=[{names:e,aliases:new Map}]}has(e){for(let t of this.stack)if(t.names.has(e))return!0;return!1}push(e){return this.stack.push({names:e,aliases:new Map}),this}pop(){return this.stack.pop()?.names}add(e){this.stack[0].names.add(e)}alias(e){let t=e.segments[0];if(!h(t))return;let n=this.getAlias(t);if(n!==void 0)return new od([...n,...e.segments.slice(1)],e.location)}setAlias(e,t){this.stack[this.stack.length-1].aliases.set(e,t)}deleteAlias(e){this.stack[this.stack.length-1].aliases.delete(e)}getAlias(e){for(let t of this.stack){if(t.aliases.has(e))return t.aliases.get(e);if(t.names.has(e))return}}};function*dd(e){X(e)?yield*K(e):e instanceof U&&(yield*ef(e))}function*ef(e){for(let t of e.initial.postfix)X(t)&&(yield*K(t));for(let t of e.filters)for(let e of t.args)oc(e)&&e[1]?yield*K(e[1]):X(e)&&(yield*K(e))}function*K(e){ip(e)?(yield*K(e.lhs),yield*K(e.rhs)):ap(e)?yield*tf(e):np(e)&&(yield nf(e))}function*tf(e){if(ap(e)){for(let t of e.initial.postfix)X(t)&&(yield*K(t));for(let t of e.filters)for(let e of t.args)oc(e)&&e[1]?yield*K(e[1]):X(e)&&(yield*K(e))}}function nf(e){let t=[],n=e.file,r=e.props[0];n||=r.file,ep(r)||tp(r)||rp(r)?t.push(r.content):np(r)&&t.push(...nf(r).segments);for(let r of e.props.slice(1))n||=r.file,ep(r)||tp(r)||rp(r)?t.push(r.content):np(r)&&t.push(nf(r));let[i,a]=e.getPosition();return new od(t,{row:i,col:a,file:n})}var rf=/^[\u0080-\uFFFFa-zA-Z_][\u0080-\uFFFFa-zA-Z0-9_-]*$/;function af(e,t=!1){let n=[],r=e[0];h(r)&&(!t||r.match(rf)?n.push(`${r}`):n.push(`['${r}']`));for(let t of e.slice(1))t instanceof od?n.push(`[${af(t.segments)}]`):h(t)?t.match(rf)?n.push(`.${t}`):n.push(`['${t}']`):n.push(`[${t}]`);return n.join(``)}var of;{let e=of||={};e.Partials=`partials`,e.Layouts=`layouts`,e.Root=`root`}var sf=class{constructor(e){if(this.options=e,e.relativeReference){let t=e.fs.sep;k(t,"`fs.sep` is required for relative reference");let n=[`.`+t,`..`+t,`./`,`../`];this.shouldLoadRelative=e=>n.some(t=>e.startsWith(t))}else this.shouldLoadRelative=e=>!1;let t=e.fs;this.contains=ei(t.contains?.bind(t)||(()=>j(this,void 0,void 0,function*(){return!0})),t.containsSync?.bind(t)||(()=>!0)),this.exists=ei(t.exists?.bind(t)||(()=>j(this,void 0,void 0,function*(){return!1})),t.existsSync?.bind(t))}*lookup(e,t,n,r){let i=this.options[t];for(let t of this.candidates(e,i,r)){let e=!1;for(let r of i)if(yield this.contains(!!n,r,t)){e=!0;break}if(e&&(yield this.exists(!!n,t)))return t}throw this.lookupError(e,i)}*candidates(e,t,n){let{fs:r,extname:i}=this.options;this.shouldLoadRelative(e)&&n&&(yield r.resolve(this.dirname(n),e,i));for(let n of t)yield r.resolve(n,e,i);if(r.fallback!==void 0){let t=r.fallback(e);t!==void 0&&(yield t)}}dirname(e){let t=this.options.fs;return k(t.dirname,"`fs.dirname` is required for relative reference"),t.dirname(e)}lookupError(e,t){let n=Error(`ENOENT`);return n.message=`ENOENT: Failed to lookup "${e}" in "${t}"`,n.code=`ENOENT`,n}},q=class{constructor(e){this.liquid=e,this.cache=this.liquid.options.cache,this.fs=this.liquid.options.fs,this.parseFile=this.cache?this._parseFileCached:this._parseFile,this.loader=new sf(this.liquid.options),this.parseLimit=new io(`parse length`,e.options.parseLimit),this.readFile=ei(this.fs.readFile?.bind(this.fs)||(()=>j(this,void 0,void 0,function*(){throw Error(`readFile not implemented`)})),this.fs.readFileSync?.bind(this.fs))}parse(e,t){e=String(e),this.parseLimit.use(e.length);let n=new B(e,this.liquid.options.operators,t,void 0,this.liquid.options.groupedExpressions).readTopLevelTokens(this.liquid.options);return this.parseTokens(n)}parseTokens(e){let t,n=[],r=[];for(;t=e.shift();)try{n.push(this.parseToken(t,e))}catch(e){if(this.liquid.options.catchAllErrors)r.push(e);else throw e}if(r.length)throw new rn(r);return n}parseToken(e,t){try{if(Y(e)){let n=this.liquid.tags[e.name];return k(n,`tag "${e.name}" not found`),new n(e,t,this.liquid,this)}return df(e)?new id(e,this.liquid):new ad(e)}catch(t){throw O.is(t)?t:new tn(t,e)}}parseStream(e){return new td(e,(e,t)=>this.parseToken(e,t))}*_parseFileCached(e,t,n=of.Root,r){let i=this.cache,a=this.loader.shouldLoadRelative(e)?r+`,`+e:n+`:`+e,o=yield i.read(a);if(o&&!(t&&_(o)))return o;let s=this._parseFile(e,t,n,r),c=t?yield s:M(s);i.write(a,c);try{let e=yield c;return i.write(a,e),e}catch(e){throw i.remove(a),e}}*_parseFile(e,t,n=of.Root,r){let i=yield this.loader.lookup(e,n,t,r);return this.parse(yield this.readFile(!!t,i),i)}},J;{let e=J||={};e[e.Number=1]=`Number`,e[e.Literal=2]=`Literal`,e[e.Tag=4]=`Tag`,e[e.Output=8]=`Output`,e[e.HTML=16]=`HTML`,e[e.Filter=32]=`Filter`,e[e.Hash=64]=`Hash`,e[e.PropertyAccess=128]=`PropertyAccess`,e[e.Word=256]=`Word`,e[e.Range=512]=`Range`,e[e.Quoted=1024]=`Quoted`,e[e.Operator=2048]=`Operator`,e[e.FilteredValue=4096]=`FilteredValue`,e[e.GroupedExpression=8192]=`GroupedExpression`,e[e.Delimited=12]=`Delimited`}function cf(e){return!!(Z(e)&J.Delimited)}function lf(e){return Z(e)===J.Operator}function uf(e){return Z(e)===J.HTML}function df(e){return Z(e)===J.Output}function Y(e){return Z(e)===J.Tag}function ep(e){return Z(e)===J.Quoted}function tp(e){return Z(e)===J.Number}function np(e){return Z(e)===J.PropertyAccess}function rp(e){return Z(e)===J.Word}function ip(e){return Z(e)===J.Range}function ap(e){return Z(e)===J.FilteredValue}function X(e){return(Z(e)&5763)>0}function Z(e){return e?e.kind:-1}function Q(e){let t=Object.create(null);return e&&Object.assign(t,e),t}var op=class e{constructor(e={},t=z,n={},{memoryLimit:r,renderLimit:i,liquid:a}={}){this.scopes=[Q()],this.registers={},this.breakCalled=!1,this.continueCalled=!1,this.sync=!!n.sync,this.opts=t,this.globals=n.globals??t.globals,this.environments=tt(e)?e:Object(e),this.strictVariables=n.strictVariables??this.opts.strictVariables,this.ownPropertyOnly=n.ownPropertyOnly??t.ownPropertyOnly,this.memoryLimit=r??new io(`memory alloc`,n.memoryLimit??t.memoryLimit),this.renderLimit=i??new ao(`template render`,ro().now()+(n.renderLimit??t.renderLimit)),this.liquid=a}getRegister(e,t=void 0){return this.registers[e]=this.registers[e]||t}setRegister(e,t){return this.registers[e]=t}saveRegister(...e){return e.map(e=>[e,this.getRegister(e)])}restoreRegister(e){return e.forEach(([e,t])=>this.setRegister(e,t))}getAll(){return[this.globals,this.environments,...this.scopes].reduce((e,t)=>dr(e,t),{})}get(e){return this.getSync(e)}getSync(e){return N(this._get(e))}_get(e){let t=this.findScope(e[0]);return this._getFromScope(t,e)}getFromScope(e,t){return N(this._getFromScope(e,t))}_getFromScope(e,t,n=this.strictVariables){return h(t)&&(t=t.split(`.`)),this.readPath(e,t,n,0)}readPath(e,t,n,r){for(let i=r;i<t.length;i++){if(e=this.readProperty(e,t[i]),_(e)||v(e))return this.resumeFromScope(e,t,n,i);this.assertDefined(e,t,n,i)}return e}*resumeFromScope(e,t,n,r){let i=yield e;return this.assertDefined(i,t,n,r),yield this.readPath(i,t,n,r+1)}assertDefined(e,t,n,r){if(n&&le(e))throw new on(t.slice(0,r+1).join(`.`))}push(e){return this.scopes.push(e)}pop(){return this.scopes.pop()}bottom(){return this.scopes[0]}spawn(t={}){return new e(t,this.opts,{sync:this.sync,globals:this.globals,strictVariables:this.strictVariables,ownPropertyOnly:this.ownPropertyOnly},{renderLimit:this.renderLimit,memoryLimit:this.memoryLimit,liquid:this.liquid})}findScope(e){for(let t=this.scopes.length-1;t>=0;t--){let n=this.scopes[t];if(e in n)return n}return e in this.environments?this.environments:this.globals}readProperty(e,t){if(e=ce(e),t=S(t),w(e))return e;if(T(e)&&C(t))return ae(e,t,this.ownPropertyOnly);let r=sp(e,t,this.ownPropertyOnly);return r===void 0&&e instanceof n?e.liquidMethodMissing(t,this):g(r)?r.call(e):t===`size`?de(e):t===`first`?cp(e,this.ownPropertyOnly):t===`last`?lp(e,this.ownPropertyOnly):r}};function sp(e,t,r){if(!r||re.call(e,t)||e instanceof n)return e[t]}function cp(e,t){return T(e)?ae(e,0,t):sp(e,`first`,t)}function lp(e,t){return T(e)?ae(e,-1,t):sp(e,`last`,t)}var $;{let e=$||={};e[e.OUTPUT=0]=`OUTPUT`,e[e.STORE=1]=`STORE`}var up=D(Math.abs),dp=D(Math.max),em=D(Math.min),tm=D(Math.ceil),nm=D((e,t,n=!1)=>n?Math.floor(e/t):e/t),rm=D(Math.floor),im=D((e,t)=>e-t),am=D((e,t)=>e+t),om=D((e,t)=>(e%t+t)%t),sm=D((e,t)=>e*t);function cm(e,t){let[n,r=`0`]=String(e).split(`e`);return Number(`${n}e${Number(r)+t}`)}var lm=Object.freeze({__proto__:null,abs:up,at_least:dp,at_most:em,ceil:tm,divided_by:nm,floor:rm,minus:im,plus:am,modulo:om,times:sm,round:function(e,t=0){e=se(e),t=Math.trunc(se(t));let n=cm(Math.abs(e),t);if(!(n<=2**53-1))return e;let r=cm(Math.round(n),-t);return e<0?-r:r}}),um=/(?:%[0-9A-Fa-f]{2})+/g,dm=e=>y(e).replace(/\+/g,` `).replace(um,decodeURIComponent),eh=e=>encodeURIComponent(y(e)).replace(/%20/g,`+`),th=e=>encodeURIComponent(y(e)).replace(/%20/g,`+`).replace(/[!'()*]/g,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase()),nh=e=>encodeURI(y(e)).replace(/%5B/g,`[`).replace(/%5D/g,`]`),rh=/[^\p{M}\p{L}\p{Nd}]+/gu,ih={raw:/\s+/g,default:rh,pretty:/[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@]+/gu,ascii:/[^A-Za-z0-9]+/g,latin:rh,none:null};function ah(e){return e.replace(/[àáâãäå]/g,`a`).replace(/[æ]/g,`ae`).replace(/[ç]/g,`c`).replace(/[èéêë]/g,`e`).replace(/[ìíîï]/g,`i`).replace(/[ð]/g,`d`).replace(/[ñ]/g,`n`).replace(/[òóôõöø]/g,`o`).replace(/[ùúûü]/g,`u`).replace(/[ýÿ]/g,`y`).replace(/[ß]/g,`ss`).replace(/[œ]/g,`oe`).replace(/[þ]/g,`th`).replace(/[ẞ]/g,`SS`).replace(/[Œ]/g,`OE`).replace(/[Þ]/g,`TH`)}var oh=Object.freeze({__proto__:null,url_decode:dm,url_encode:eh,cgi_escape:th,uri_escape:nh,slugify:function(e,t=`default`,n=!1){e=y(e);let r=ih[t];return r&&(t===`latin`&&(e=ah(e)),e=e.replace(r,`-`).replace(/^-|-$/g,``)),n?e:e.toLowerCase()}}),sh=lt(function(e,t){let n=x(e),r=w(t)?` `:y(t),i=r.length*Math.max(n.length-1,0);for(let e=0;e<n.length;e++)i+=String(n[e]).length;return this.context.memoryLimit.use(i),Array.prototype.join.call(n,r)}),ch=lt(function(e){return ue(e)?ae(e,-1,this.context.ownPropertyOnly):``}),lh=lt(function(e){return ue(e)?ae(e,0,this.context.ownPropertyOnly):``}),uh=lt(function(e){let t=x(e);return this.context.memoryLimit.use(t.length),[...t].reverse()});function*dh(e,t,n){let r=[],i=x(e);this.context.memoryLimit.use(i.length);for(let e of i)r.push([e,t?yield this.context._getFromScope(e,y(t).split(`.`),!1):e]);return r.sort((e,t)=>n(e[1],t[1])).map(e=>e[0])}function eg(e,t=[]){let n=x(e),r=x(t);return this.context.memoryLimit.use(n.length+r.length),Array.prototype.concat.call(n,r)}function*tg(e,t){return this.context.opts.jekyllWhere?dn.is(t)?yield R(e,t):T(e)?yield cl(e,t):yield R(e,t):t===void 0?L(e,this.context):yield R(e,t)}function*ng(e,t,n,r){t=x(t),this.context.memoryLimit.use(t.length);let i=new B(y(n)).readScopeValue(),a=[];for(let n of t){let t=yield I(i,this.context.spawn(n));(yield tg.call(this,t,r))===e&&a.push(n)}return a}function*rg(e,t,n,r){let i=[],a=new U(y(r),this.liquid),o=x(t);this.context.memoryLimit.use(o.length);for(let t of o){this.context.push({[n]:t});let r=yield a.value(this.context);this.context.pop(),L(r,this.context)===e&&i.push(t)}return i}function*ig(e,t,n){let r=new B(y(t)).readScopeValue(),i=x(e);for(let e=0;e<i.length;e++){let t=yield I(r,this.context.spawn(i[e]));if(yield tg.call(this,t,n))return[e,i[e]]}}function*ag(e,t,n){let r=new U(y(n),this.liquid),i=x(e);for(let e=0;e<i.length;e++){this.context.push({[t]:i[e]});let n=yield r.value(this.context);if(this.context.pop(),L(n,this.context))return[e,i[e]]}}var og=Object.freeze({__proto__:null,join:sh,last:ch,first:lh,reverse:uh,sort:function*(e,t){return yield*dh.call(this,e,t,st)},sort_natural:function*(e,t){return yield*dh.call(this,e,t,ct)},size:e=>{let t=w(e)?0:de(e);return C(t)?t:0},map:function*(e,t){let n=[],r=x(e);this.context.memoryLimit.use(r.length);for(let e of r)n.push(yield this.context._getFromScope(e,y(t),!1));return n},sum:function*(e,t){let n=0,r=x(e);for(let e of r){let r=Number(t?yield this.context._getFromScope(e,y(t),!1):e);n+=Number.isNaN(r)?0:r}return n},compact:function*(e,t){let n=x(e);if(this.context.memoryLimit.use(n.length),t=S(t),w(t))return Array.prototype.filter.call(n,e=>!w(S(e)));let r=[];for(let e of n)w(S(yield this.context._getFromScope(e,y(t),!1)))||r.push(e);return r},concat:eg,push:function(e,t){return eg.call(this,e,[t])},unshift:function(e,t){let n=x(e);this.context.memoryLimit.use(n.length);let r=[...n];return r.unshift(t),r},pop:function(e){let t=x(e);this.context.memoryLimit.use(t.length);let n=[...t];return n.pop(),n},shift:function(e){let t=x(e);this.context.memoryLimit.use(t.length);let n=[...t];return n.shift(),n},slice:function(e,t,n=1){if(e=S(e),w(e))return[];if(T(e)||(e=y(e)),(t=t<0?(T(e)?e.length:ie(e))+t:t)<0||n<0)return T(e)?[]:``;if(this.context.memoryLimit.use(n),T(e))return Array.prototype.slice.call(e,t,t+n);let r=b(e,0,t);return e.slice(r,b(e,r,n))},where:function*(e,t,n){return yield*ng.call(this,!0,e,t,n)},reject:function*(e,t,n){return yield*ng.call(this,!1,e,t,n)},where_exp:function*(e,t,n){return yield*rg.call(this,!0,e,t,n)},reject_exp:function*(e,t,n){return yield*rg.call(this,!1,e,t,n)},group_by:function*(e,t){let n=new Map;e=oe(e);let r=new B(y(t)).readScopeValue();this.context.memoryLimit.use(e.length);for(let t of e){let e=yield I(r,this.context.spawn(t));n.has(e)||n.set(e,[]),n.get(e).push(t)}return[...n.entries()].map(([e,t])=>({name:e,items:t}))},group_by_exp:function*(e,t,n){let r=new Map,i=new U(y(n),this.liquid);e=oe(e),this.context.memoryLimit.use(e.length);for(let n of e){this.context.push({[t]:n});let e=yield i.value(this.context);this.context.pop(),r.has(e)||r.set(e,[]),r.get(e).push(n)}return[...r.entries()].map(([e,t])=>({name:e,items:t}))},has:function*(e,t,n){return!!(yield*ig.call(this,e,t,n))},has_exp:function*(e,t,n){return!!(yield*ag.call(this,e,t,n))},find_index:function*(e,t,n){let r=yield*ig.call(this,e,t,n);return r?r[0]:void 0},find_index_exp:function*(e,t,n){let r=yield*ag.call(this,e,t,n);return r?r[0]:void 0},find:function*(e,t,n){let r=yield*ig.call(this,e,t,n);return r?r[1]:void 0},find_exp:function*(e,t,n){let r=yield*ag.call(this,e,t,n);return r?r[1]:void 0},uniq:function*(e,t){if(e=x(e),this.context.memoryLimit.use(e.length),t=S(t),w(t))return[...new Set(e)];let n=new Set,r=[];for(let i of e){let e=S(yield this.context._getFromScope(i,y(t),!1))??null;n.has(e)||(n.add(e),r.push(i))}return r},sample:function(e,t=1){if(e=S(e),w(e))return[];T(e)||(e=y(e)),this.context.memoryLimit.use(e.length);let n=[...e].sort(()=>Math.random()-.5);return t===1?n[0]:n.slice(0,t)}});function sg(e,t,n){let r=(e?.length??0)+(n?.length??0);this.context.memoryLimit.use(r);let i=lg(e,this.context.opts,n);return i?(t=S(t),t=w(t)?this.context.opts.dateFormat:y(t),this.context.memoryLimit.use(t.length),P(i,t,this.context.memoryLimit)):e}function cg(e,t,n,r){let i=lg(e,this.context.opts);if(!i)return e;let a=this.context.memoryLimit;if(n===`ordinal`){let e=i.getDate();return r===`US`?P(i,`${t} ${e}%q, %Y`,a):P(i,`${e}%q ${t} %Y`,a)}return P(i,`%d ${t} %Y`,a)}function lg(e,t,n,r=t.locale){let i,a=n??t.timezoneOffset;if(e=S(e),!w(e))return(i=e===`now`||e===`today`?new F(Date.now(),r,a):C(e)?new F(e*1e3,r,a):h(e)?/^\d+$/.test(e)?new F(e*1e3,r,a):t.preserveTimezones&&n===void 0?F.createDateFixedToTimezone(e,r):new F(e,r,a):new F(e,r,a)).valid()?i:void 0}var ug=Object.freeze({__proto__:null,date:sg,date_to_xmlschema:function(e){return sg.call(this,e,`%Y-%m-%dT%H:%M:%S%:z`)},date_to_rfc822:function(e){let t=lg(e,this.context.opts,void 0,`en-US`);return t?P(t,`%a, %d %b %Y %H:%M:%S %z`,this.context.memoryLimit):e},date_to_string:function(e,t,n){return cg.call(this,e,`%b`,t,n)},date_to_long_string:function(e,t,n){return cg.call(this,e,`%B`,t,n)}}),dg=/[\u4E00-\u9FFF\uF900-\uFAFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF]/gu,e_=/[^\u4E00-\u9FFF\uF900-\uFAFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF\s]+/gu;function t_(e,t){let n=0;for(let r of e){if(!t.has(r))break;n+=r.length}return n}function n_(e,t,n=0){let r=e.length;for(;r>n;){let i=r-n>=2&&e.codePointAt(r-2)>65535?2:1;if(!t.has(e.slice(r-i,r)))break;r-=i}return r}var r_=Object.freeze({__proto__:null,append:function(e,t){k(arguments.length===2,`append expect 2 arguments`);let n=y(e),r=y(t);return this.context.memoryLimit.use(n.length+r.length),n+r},prepend:function(e,t){k(arguments.length===2,`prepend expect 2 arguments`);let n=y(e),r=y(t);return this.context.memoryLimit.use(n.length+r.length),r+n},lstrip:function(e,t){let n=y(e);return this.context.memoryLimit.use(n.length),t?(t=y(t),this.context.memoryLimit.use(t.length),n.slice(t_(n,new Set(t)))):n.trimStart()},downcase:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),t.toLowerCase()},upcase:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),y(t).toUpperCase()},remove:function(e,t){let n=y(e);return t=y(t),this.context.memoryLimit.use(n.length+t.length),n.split(t).join(``)},remove_first:function(e,t){let n=y(e);return t=y(t),this.context.memoryLimit.use(n.length+t.length),n.replace(t,``)},remove_last:function(e,t){let n=y(e),r=y(t);this.context.memoryLimit.use(n.length+r.length);let i=n.lastIndexOf(r);return i===-1?n:n.substring(0,i)+n.substring(i+r.length)},rstrip:function(e,t){return e=y(e),this.context.memoryLimit.use(e.length),t?(t=y(t),this.context.memoryLimit.use(t.length),e.slice(0,n_(e,new Set(t)))):e.trimEnd()},split:function(e,t){let n=y(e);this.context.memoryLimit.use(n.length);let r=y(t);if(r===` `){let e=n.replace(/^[ \t\n\v\f\r]+|[ \t\n\v\f\r]+$/g,``);return e===``?[]:e.split(/[ \t\n\v\f\r]+/)}let i=r===``?Array.from(n):n.split(r);for(;i.length&&i[i.length-1]===``;)i.pop();return i},strip:function(e,t){let n=y(e);if(this.context.memoryLimit.use(n.length),t){let e=new Set(y(t));this.context.memoryLimit.use(e.size);let r=t_(n,e);return n.slice(r,n_(n,e,r))}return n.trim()},strip_newlines:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),t.replace(/\r?\n/gm,``)},squish:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),t.replace(/\s+/g,` `).trim()},capitalize:function(e){e=y(e),this.context.memoryLimit.use(e.length);let t=b(e,0,1);return e.slice(0,t).toUpperCase()+e.slice(t).toLowerCase()},replace:function(e,t,n){let r=y(e);t=y(t),n=y(n);let i=t===``?[``,...r,``]:r.split(t),a=r.length+(i.length-1)*(n.length-t.length);return this.context.memoryLimit.use(a),i.join(n)},replace_first:function(e,t,n){let r=y(e);return t=y(t),n=y(n),this.context.memoryLimit.use(r.length+t.length+n.length),r.replace(t,()=>n)},replace_last:function(e,t,n){let r=y(e),i=y(t),a=y(n);this.context.memoryLimit.use(r.length+i.length+a.length);let o=r.lastIndexOf(i);return o===-1?r:r.substring(0,o)+a+r.substring(o+i.length)},truncate:function(e,t=50,n=`...`){let r=y(e);return n=y(n),this.context.memoryLimit.use(r.length+n.length),r.length<=t||b(r,0,t)>=r.length?e:r.slice(0,b(r,0,Math.max(t-ie(n),0)))+n},truncatewords:function(e,t=15,n=`...`){let r=y(e);n=y(n),this.context.memoryLimit.use(r.length+n.length),t<=0&&(t=1);let i=Math.floor(t),a=/\S+/g,o=[],s;for(;o.length<i&&(s=a.exec(r));)o.push(s[0]);return o.length<i||a.lastIndex>=r.length?r:o.join(` `)+n},normalize_whitespace:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),t.replace(/\s+/g,` `)},number_of_words:function(e,t){let n=y(e);if(this.context.memoryLimit.use(n.length),!(e=n.trim()))return 0;switch(t){case`cjk`:return(e.match(dg)||[]).length+(e.match(e_)||[]).length;case`auto`:return dg.test(e)?e.match(dg).length+(e.match(e_)||[]).length:e.split(/\s+/).length;default:return e.split(/\s+/).length}},array_to_sentence_string:function(e,t=`and`){let n=x(e);t=y(t);let r=t.length+n.length*2;for(let e=0;e<n.length;e++)r+=y(n[e]).length;switch(this.context.memoryLimit.use(r),n.length){case 0:return``;case 1:return n[0];case 2:return`${n[0]} ${t} ${n[1]}`;default:return`${n.slice(0,-1).join(`, `)}, ${t} ${n[n.length-1]}`}}});function i_(e){let t=new TextEncoder().encode(e),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}var a_=Object.freeze({__proto__:null,base64_encode:function(e){if(typeof Buffer<`u`&&Buffer.isBuffer(e))return this.context.memoryLimit.use(e.byteLength),e.toString(`base64`);let t=y(e);return this.context.memoryLimit.use(t.length),i_(t)},base64_decode:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),k(function(e){return(e=e.replace(/[\t\n\f\r ]/g,``)).length%4==0&&(e=e.replace(/==?$/,``)),e.length%4!=1&&/^[A-Za-z0-9+/]*$/.test(e)}(t),`invalid base64 provided to base64_decode`),function(e){return new TextDecoder().decode(Uint8Array.from(atob(e),e=>e.charCodeAt(0)))}(t)}});function o_(e){let t=new Uint8Array(e),n=``;for(let e=0;e<t.length;e++)n+=t[e].toString(16).padStart(2,`0`);return n}var s_=Object.freeze({__proto__:null,sha256:function(e){let t=y(e);return this.context.memoryLimit.use(t.length),function(e){return j(this,void 0,void 0,function*(){let t=new TextEncoder().encode(e);return o_(yield crypto.subtle.digest(`SHA-256`,t))})}(t)},hmac_sha256:function(e,t){let n=y(e),r=y(t);return this.context.memoryLimit.use(n.length+r.length),function(e,t){return j(this,void 0,void 0,function*(){let n=new TextEncoder,r=yield crypto.subtle.importKey(`raw`,n.encode(t),{name:`HMAC`,hash:`SHA-256`},!1,[`sign`]);return o_(yield crypto.subtle.sign(`HMAC`,r,n.encode(e)))})}(n,r)}}),c_=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},ou),lm),oh),og),ug),r_),a_),s_),ru),l_=class extends V{constructor(e,t,n){super(e,t,n),this.identifier=this.tokenizer.readIdentifier(),this.key=this.identifier.content,this.tokenizer.assert(this.key,`expected variable name`),this.tokenizer.skipBlank(),this.tokenizer.assert(this.tokenizer.peek()===`=`,`expected "="`),this.tokenizer.advance(),this.value=new U(this.tokenizer.readFilteredValue(),this.liquid)}*render(e){e.bottom()[this.key]=yield this.value.value(e,this.liquid.options.lenientIf)}*arguments(){yield this.value}*localScope(){yield this.identifier}},u_=[`offset`,`limit`,`reversed`],d_=class extends V{constructor(e,t,n,r){super(e,t,n);let i=this.tokenizer.readIdentifier(),a=this.tokenizer.readIdentifier(),o=this.tokenizer.readValue();if(!i.size()||a.content!==`in`||!o)throw Error(`illegal tag: ${e.getText()}`);this.variable=i.content,this.collection=o,this.hash=new H(this.tokenizer,n.options.keyValueSeparator),this.templates=[],this.elseTemplates=[];let s,c=r.parseStream(t).on(`start`,()=>s=this.templates).on(`tag:else`,e=>{un(e.args),s=this.elseTemplates}).on(`tag:endfor`,e=>{un(e.args),c.stop()}).on(`template`,e=>s.push(e)).on(`end`,()=>{throw Error(`tag ${e.getText()} not closed`)});c.start()}*render(e,t){let n=this.liquid.renderer,r=oe(yield I(this.collection,e)),i=`continue-`+this.variable+`-`+this.collection.getText();e.push(Q({continue:e.getRegister(i,0)}));let a=yield*this.hash.render(e);if(e.pop(),r=(this.liquid.options.orderedFilterParameters?Object.keys(a).filter(e=>u_.includes(e)):u_.filter(e=>a[e]!==void 0)).reduce((e,t)=>t===`offset`?t1(e,a.offset):t===`limit`?n1(e,a.limit,a.offset):e1(e),r),e.setRegister(i,(a.offset||0)+r.length),!r.length){yield n.renderTemplates(this.elseTemplates,e,t);return}let o=e.getRegister(`forloops`,[]),s=new nr(r.length,this.collection.getText(),this.variable,o[o.length-1]),c=Q({forloop:s});e.push(c),o.push(s);try{for(let i of r){if(c[this.variable]=i,e.continueCalled=e.breakCalled=!1,yield n.renderTemplates(this.templates,e,t),e.breakCalled)break;c.forloop.next()}}finally{e.continueCalled=e.breakCalled=!1,o.pop(),e.pop()}}*children(){let e=this.templates.slice();return this.elseTemplates&&e.push(...this.elseTemplates),e}*arguments(){yield this.collection;for(let e of Object.values(this.hash.hash))X(e)&&(yield e)}blockScope(){return[this.variable,`forloop`]}};function e1(e){return[...e].reverse()}function t1(e,t){return e.slice(Math.max(t,0))}function n1(e,t,n){return t===void 0?e:e.slice(0,Math.max(Number(t)+Math.min(Number(n)||0,0),0))}var r1=class extends V{constructor(e,t,n,r){for(super(e,t,n),this.templates=[],this.identifier=this.readVariable(),this.variable=this.identifier.content;t.length;){let e=t.shift();if(Y(e)&&e.name===`endcapture`)return;this.templates.push(r.parseToken(e,t))}throw Error(`tag ${e.getText()} not closed`)}readVariable(){let e=this.tokenizer.readIdentifier();if(e.content||(e=this.tokenizer.readQuoted()))return e;throw this.tokenizer.error(`invalid capture name`)}*render(e){let t=yield this.liquid.renderer.renderTemplates(this.templates,e);e.bottom()[this.variable]=t}*children(){return this.templates}*localScope(){yield this.identifier}},i1=class extends V{constructor(e,t,n,r){super(e,t,n),this.branches=[],this.elseTemplates=[],this.value=new U(this.tokenizer.readFilteredValue(),this.liquid),this.elseTemplates=[];let i=[],a=0,o=r.parseStream(t).on(`tag:when`,e=>{if(a>0)return;i=[];let t=[];for(;!e.tokenizer.end();)t.push(e.tokenizer.readValueOrThrow()),e.tokenizer.skipBlank(),e.tokenizer.peek()===`,`?e.tokenizer.readTo(`,`):e.tokenizer.readTo(`or`);this.branches.push({values:t,templates:i})}).on(`tag:else`,()=>{a++,i=this.elseTemplates}).on(`tag:endcase`,()=>o.stop()).on(`template`,e=>{(i!==this.elseTemplates||a===1)&&i.push(e)}).on(`end`,()=>{throw Error(`tag ${e.getText()} not closed`)});o.start()}*render(e,t){let n=this.liquid.renderer,r=yield S(yield this.value.value(e,e.opts.lenientIf)),i=!1;for(let a of this.branches)for(let o of a.values)if(yield R(r,yield I(o,e,e.opts.lenientIf))){yield n.renderTemplates(a.templates,e,t),i=!0;break}i||(yield n.renderTemplates(this.elseTemplates,e,t))}*arguments(){yield this.value,yield*this.branches.flatMap(e=>e.values)}*children(){let e=this.branches.flatMap(e=>e.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}},a1=class extends V{constructor(e,t,n){super(e,t,n);let r=1;for(;t.length;){let e=t.shift();if(Y(e)){if(e.name===`comment`)r++;else if(e.name===`endcomment`&&--r===0)return}}throw Error(`tag ${e.getText()} not closed`)}render(){}},o1=class extends V{constructor(e,t,n,r){super(e,t,n);let i=this.tokenizer;for(this.file=s1(i,this.liquid,r),this.currentFile=e.file;!i.end();){i.skipBlank();let e=i.p,t=i.readIdentifier();if((t.content===`with`||t.content===`for`)&&(i.skipBlank(),i.peek()!==`:`)){let e=i.readValue();if(e){let n=i.p,r=i.readIdentifier(),a;r.content===`as`?a=i.readIdentifier():i.p=n;let o={value:e,alias:a&&a.content};t.content===`with`?this.with=o:this.forBinding=o,i.skipBlank(),i.peek()===`,`&&i.advance();continue}}i.p=e;break}this.hash=new H(i,n.options.keyValueSeparator)}*render(e,t){let{liquid:n,hash:r}=this,i=yield l1(this.file,e,n);k(i,()=>`illegal file path "${i}"`);let a=e.spawn(),o=a.bottom();if(dr(o,yield*r.render(e)),this.with){let{value:t,alias:n}=this.with;o[n||i]=yield I(t,e)}if(this.forBinding){let{value:r,alias:s}=this.forBinding,c=oe(yield I(r,e));o.forloop=new nr(c.length,r.getText(),s);for(let e of c){o[s]=e;let r=yield n._parsePartialFile(i,a.sync,this.currentFile);yield n.renderer.renderTemplates(r,a,t),o.forloop.next()}}else{let e=yield n._parsePartialFile(i,a.sync,this.currentFile);yield n.renderer.renderTemplates(e,a,t)}}*children(e,t){return e&&h(this.file)?yield this.liquid._parsePartialFile(this.file,t,this.currentFile):[]}partialScope(){if(h(this.file)){let e=Object.keys(this.hash.hash);if(this.with){let{value:t,alias:n}=this.with;h(n)?e.push([n,t]):h(this.file)&&e.push([this.file,t])}if(this.forBinding){let{value:t,alias:n}=this.forBinding;h(n)?e.push([n,t]):h(this.file)&&e.push([this.file,t])}return{name:this.file,isolated:!0,scope:e}}}*arguments(){for(let e of Object.values(this.hash.hash))X(e)&&(yield e);if(this.with){let{value:e}=this.with;X(e)&&(yield e)}if(this.forBinding){let{value:e}=this.forBinding;X(e)&&(yield e)}}};function s1(e,t,n){if(t.options.dynamicPartials){let t=e.readValue();return e.assert(t,`illegal file path`),t.getText()===`none`?void 0:ep(t)?c1(n.parse(t.content)):t}let r=[...e.readFileNameTemplate(t.options)],i=c1(n.parseTokens(r));return i===`none`?void 0:i}function c1(e){return e.length===1&&uf(e[0].token)?e[0].token.getContent():e}function*l1(e,t,n){return typeof e==`string`?e:Array.isArray(e)?n.renderer.renderTemplates(e,t):yield I(e,t)}var u1=class extends V{constructor(e,t,n,r){super(e,t,n);let{tokenizer:i}=e;this.file=s1(i,this.liquid,r),this.currentFile=e.file;let a=i.p;i.readIdentifier().content===`with`?(i.skipBlank(),i.peek()===`:`?i.p=a:this.withVar=i.readValue()):i.p=a,this.hash=new H(i,n.options.jekyllInclude||n.options.keyValueSeparator)}*render(e,t){let{liquid:n,hash:r,withVar:i}=this,{renderer:a}=n,o=yield l1(this.file,e,n);k(o,()=>`illegal file path "${o}"`);let s=e.saveRegister(`blocks`,`blockMode`);e.setRegister(`blocks`,{}),e.setRegister(`blockMode`,$.OUTPUT);let c=Q(yield r.render(e));i&&(c[o]=yield I(i,e));let l=yield n._parsePartialFile(o,e.sync,this.currentFile);e.push(e.opts.jekyllInclude?Q({include:c}):c),yield a.renderTemplates(l,e,t),e.pop(),e.restoreRegister(s)}*children(e,t){return e&&h(this.file)?yield this.liquid._parsePartialFile(this.file,t,this.currentFile):[]}partialScope(){if(h(this.file)){let e;return this.liquid.options.jekyllInclude?e=[`include`]:(e=Object.keys(this.hash.hash),this.withVar&&e.push([this.file,this.withVar])),{name:this.file,isolated:!1,scope:e}}}*arguments(){yield*Object.values(this.hash.hash).filter(X),X(this.file)&&(yield this.file),X(this.withVar)&&(yield this.withVar)}},d1=class extends V{constructor(e,t,n){super(e,t,n),this.identifier=this.tokenizer.readIdentifier(),this.variable=this.identifier.content}render(e,t){let n=e.environments;C(n[this.variable])||(n[this.variable]=0),t.write(y(--n[this.variable]))}*localScope(){yield this.identifier}},e0=class extends V{constructor(e,t,n){super(e,t,n),this.candidates=[];let r=this.tokenizer.p,i=this.tokenizer.readValue();for(this.tokenizer.skipBlank(),i&&(this.tokenizer.peek()===`:`?(this.group=i,this.tokenizer.advance()):this.tokenizer.p=r);!this.tokenizer.end();){let e=this.tokenizer.readFilteredValue();this.candidates.push(e),this.tokenizer.readTo(`,`)}this.tokenizer.assert(this.candidates.length,()=>`empty candidates: "${e.getText()}"`)}*render(e,t){let n=yield I(this.group,e),r=this.group?`cycle:group:${n}`:`cycle:args:`+this.candidates.map(e=>e.getText()).join(`,`),i=e.getRegister(`cycle`,{}),a=i[r];a===void 0&&(a=i[r]=0);let o=this.candidates[a];if(a+=1,i[r]=a<this.candidates.length?a:0,!o)return;let s=new U(o,this.liquid),c=yield S(yield s.value(e,!1)),l=this.liquid.options.outputEscape;return l&&!s.filters[s.filters.length-1]?.raw&&(c=yield l.call({context:e,token:this.token,liquid:this.liquid},c)),c}*arguments(){yield*this.candidates,this.group&&(yield this.group)}},t0=class extends V{constructor(e,t,n,r){super(e,t,n),this.branches=[];let i=[];r.parseStream(t).on(`start`,()=>this.branches.push({value:new U(e.tokenizer.readFilteredValue(),this.liquid),templates:i=[]})).on(`tag:elsif`,e=>{k(!this.elseTemplates,`unexpected elsif after else`),this.branches.push({value:new U(e.tokenizer.readFilteredValue(),this.liquid),templates:i=[]})}).on(`tag:else`,e=>{un(e.args),k(!this.elseTemplates,`duplicated else`),i=this.elseTemplates=[]}).on(`tag:endif`,function(e){un(e.args),this.stop()}).on(`template`,e=>i.push(e)).on(`end`,()=>{throw Error(`tag ${e.getText()} not closed`)}).start()}*render(e,t){let n=this.liquid.renderer;for(let{value:r,templates:i}of this.branches)if(L(yield S(yield r.value(e,e.opts.lenientIf)),e)){yield n.renderTemplates(i,e,t);return}yield n.renderTemplates(this.elseTemplates||[],e,t)}*children(){let e=this.branches.flatMap(e=>e.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}arguments(){return this.branches.map(e=>e.value)}},n0=class extends V{constructor(e,t,n){super(e,t,n),this.identifier=this.tokenizer.readIdentifier(),this.variable=this.identifier.content}render(e,t){let n=e.environments;C(n[this.variable])||(n[this.variable]=0);let r=n[this.variable];n[this.variable]++,t.write(y(r))}*localScope(){yield this.identifier}},r0=class extends V{constructor(e,t,n,r){super(e,t,n),this.file=s1(this.tokenizer,this.liquid,r),this.currentFile=e.file,this.args=new H(this.tokenizer,n.options.keyValueSeparator),this.templates=r.parseTokens(t)}*render(e,t){let{liquid:n,args:r,file:i}=this,{renderer:a}=n;if(i===void 0){e.setRegister(`blockMode`,$.OUTPUT),yield a.renderTemplates(this.templates,e,t);return}let o=yield l1(this.file,e,n);k(o,()=>`illegal file path "${o}"`);let s=yield n._parseLayoutFile(o,e.sync,this.currentFile);e.setRegister(`blockMode`,$.STORE);let c=yield a.renderTemplates(this.templates,e),l=e.getRegister(`blocks`,{});l[``]===void 0&&(l[``]=(e,t)=>t.write(c)),e.setRegister(`blockMode`,$.OUTPUT),e.push(Q(yield r.render(e))),yield a.renderTemplates(s,e,t),e.pop()}*children(e){let t=this.templates.slice();return e&&h(this.file)&&t.push(...yield this.liquid._parsePartialFile(this.file,!0,this.currentFile)),t}*arguments(){for(let e of Object.values(this.args.hash))X(e)&&(yield e);X(this.file)&&(yield this.file)}partialScope(){if(h(this.file))return{name:this.file,isolated:!1,scope:Object.keys(this.args.hash)}}},i0=class extends V{constructor(e,t,n,r){super(e,t,n),this.templates=[];let i=/\w+/.exec(e.args);for(this.block=i?i[0]:``;t.length;){let e=t.shift();if(Y(e)&&e.name===`endblock`)return;let n=r.parseToken(e,t);this.templates.push(n)}throw Error(`tag ${e.getText()} not closed`)}*render(e,t){let n=this.getBlockRender(e);e.getRegister(`blockMode`)===$.STORE?e.getRegister(`blocks`,{})[this.block]=n:yield n(new or,t)}getBlockRender(e){let t=this,{liquid:n,templates:r}=this,i=e.getRegister(`blocks`,{})[this.block],a=function*(i,a){let o=e.getRegister(`blockStack`,[]);if(o.includes(t))throw Error(`block tag cannot be nested`);o.push(t),e.push(Q({block:i})),yield n.renderer.renderTemplates(r,e,a),e.pop(),o.pop()};return i?(e,t)=>i(new or(t=>a(e,t)),t):a}*children(){return this.templates}blockScope(){return[`block`]}},a0=class extends V{constructor(e,t,n){for(super(e,t,n),this.tokens=[];t.length;){let e=t.shift();if(Y(e)&&e.name===`endraw`)return;this.tokens.push(e)}throw Error(`tag ${e.getText()} not closed`)}render(){return this.tokens.map(e=>e.getText()).join(``)}},o0=class extends nr{constructor(e,t,n,r){super(e,n,r),this.length=e,this.cols=t}row(){return Math.floor(this.i/this.cols)+1}col0(){return this.i%this.cols}col(){return this.col0()+1}col_first(){return this.col0()===0}col_last(){return this.col()===this.cols}},s0={assign:l_,for:d_,capture:r1,case:i1,comment:a1,include:u1,render:o1,decrement:d1,increment:n0,cycle:e0,if:t0,layout:r0,block:i0,raw:a0,tablerow:class extends V{constructor(e,t,n,r){super(e,t,n);let i=this.tokenizer.readIdentifier();this.tokenizer.skipBlank();let a=this.tokenizer.readIdentifier(),o=this.tokenizer.readValue();if(a.content!==`in`||!o)throw Error(`illegal tag: ${e.getText()}`);this.variable=i.content,this.collection=o,this.args=new H(this.tokenizer,n.options.keyValueSeparator),this.templates=[];let s,c=r.parseStream(t).on(`start`,()=>s=this.templates).on(`tag:endtablerow`,()=>c.stop()).on(`template`,e=>s.push(e)).on(`end`,()=>{throw Error(`tag ${e.getText()} not closed`)});c.start()}*render(e,t){let n=oe(yield I(this.collection,e)),r=yield this.args.render(e),i=r.offset||0,a=r.limit===void 0?n.length:Math.max(i+r.limit,0);n=n.slice(Math.max(i,0),a);let o=r.cols||n.length,s=this.liquid.renderer,c=new o0(n.length,o,this.collection.getText(),this.variable),l=Q({tablerowloop:c});e.push(l);try{for(let r=0;r<n.length&&(l[this.variable]=n[r],c.col0()===0&&(c.row()!==1&&t.write(`</tr>`),t.write(`<tr class="row${c.row()}">`)),t.write(`<td class="col${c.col()}">`),e.continueCalled=e.breakCalled=!1,yield s.renderTemplates(this.templates,e,t),t.write(`</td>`),!e.breakCalled);r++,c.next());n.length&&t.write(`</tr>`)}finally{e.continueCalled=e.breakCalled=!1,e.pop()}}*children(){return this.templates}*arguments(){yield this.collection;for(let e of Object.values(this.args.hash))X(e)&&(yield e)}blockScope(){return[this.variable,`tablerowloop`]}},unless:class extends V{constructor(e,t,n,r){super(e,t,n),this.branches=[],this.elseTemplates=[];let i=[],a=0;r.parseStream(t).on(`start`,()=>this.branches.push({value:new U(e.tokenizer.readFilteredValue(),this.liquid),test:al,templates:i=[]})).on(`tag:elsif`,e=>{a>0?i=[]:this.branches.push({value:new U(e.tokenizer.readFilteredValue(),this.liquid),test:L,templates:i=[]})}).on(`tag:else`,()=>{a++,i=this.elseTemplates}).on(`tag:endunless`,function(){this.stop()}).on(`template`,e=>{(i!==this.elseTemplates||a===1)&&i.push(e)}).on(`end`,()=>{throw Error(`tag ${e.getText()} not closed`)}).start()}*render(e,t){let n=this.liquid.renderer;for(let{value:r,test:i,templates:a}of this.branches)if(i(yield S(yield r.value(e,e.opts.lenientIf)),e)){yield n.renderTemplates(a,e,t);return}yield n.renderTemplates(this.elseTemplates,e,t)}*children(){let e=this.branches.flatMap(e=>e.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}arguments(){return this.branches.map(e=>e.value)}},break:class extends V{render(e,t){e.breakCalled=!0}},continue:class extends V{render(e,t){e.continueCalled=!0}},echo:class extends V{constructor(e,t,n){super(e,t,n),this.tokenizer.skipBlank(),this.tokenizer.end()||(this.value=new U(this.tokenizer.readFilteredValue(),this.liquid))}*render(e,t){if(!this.value)return;let n=yield S(yield this.value.value(e,!1)),r=this.liquid.options.outputEscape;r&&!this.value.filters[this.value.filters.length-1]?.raw&&(n=yield r.call({context:e,token:this.token,liquid:this.liquid},n)),t.write(n)}*arguments(){this.value&&(yield this.value)}},liquid:class extends V{constructor(e,t,n,r){super(e,t,n);let i=this.tokenizer.readLiquidTagTokens(this.liquid.options);this.templates=r.parseTokens(i)}*render(e,t){yield this.liquid.renderer.renderTemplates(this.templates,e,t)}*children(){return this.templates}},"#":class extends V{constructor(e,t,n){if(super(e,t,n),e.args.search(/\n\s*[^#\s]/g)!==-1)throw Error(`every line of an inline comment must start with a '#' character`)}render(){}}},c0=class e{constructor(e={}){this.renderer=new ac,this.filters=Object.create(null),this.tags=Object.create(null),this.options=cu(e),this.parser=new q(this),et(s0,(e,t)=>this.registerTag(t,e)),et(c_,(e,t)=>this.registerFilter(t,e))}parse(e,t){return new q(this).parse(e,t)}_render(e,t,n){let r=t instanceof op?t:new op(t,this.options,n,{liquid:this});return this.renderer.renderTemplates(e,r)}render(e,t,n){return j(this,void 0,void 0,function*(){return M(this._render(e,t,Object.assign(Object.assign({},n),{sync:!1})))})}renderSync(e,t,n){return N(this._render(e,t,Object.assign(Object.assign({},n),{sync:!0})))}renderToNodeStream(e,t,n={}){let r=new op(t,this.options,n,{liquid:this});return this.renderer.renderTemplatesToNodeStream(e,r)}_parseAndRender(e,t,n){let r=this.parse(e);return this._render(r,t,n)}parseAndRender(e,t,n){return j(this,void 0,void 0,function*(){return M(this._parseAndRender(e,t,Object.assign(Object.assign({},n),{sync:!1})))})}parseAndRenderSync(e,t,n){return N(this._parseAndRender(e,t,Object.assign(Object.assign({},n),{sync:!0})))}_parsePartialFile(e,t,n){return new q(this).parseFile(e,t,of.Partials,n)}_parseLayoutFile(e,t,n){return new q(this).parseFile(e,t,of.Layouts,n)}_parseFile(e,t,n,r){return new q(this).parseFile(e,t,n,r)}parseFile(e,t){return j(this,void 0,void 0,function*(){return M(new q(this).parseFile(e,!1,t))})}parseFileSync(e,t){return N(new q(this).parseFile(e,!0,t))}*_renderFile(e,t,n){let r=yield this._parseFile(e,n.sync,n.lookupType);return yield this._render(r,t,n)}renderFile(e,t,n){return j(this,void 0,void 0,function*(){return M(this._renderFile(e,t,Object.assign(Object.assign({},n),{sync:!1})))})}renderFileSync(e,t,n){return N(this._renderFile(e,t,Object.assign(Object.assign({},n),{sync:!0})))}renderFileToNodeStream(e,t,n){return j(this,void 0,void 0,function*(){let r=yield this.parseFile(e);return this.renderToNodeStream(r,t,n)})}_evalValue(e,t){let n=new U(e,this),r=t instanceof op?t:new op(t,this.options,{},{liquid:this});return n.value(r)}evalValue(e,t){return j(this,void 0,void 0,function*(){return M(this._evalValue(e,t))})}evalValueSync(e,t){return N(this._evalValue(e,t))}registerFilter(e,t){this.filters[e]=t}unregisterFilter(e){delete this.filters[e]}registerTag(e,t){this.tags[e]=g(t)?t:rd(t)}plugin(t){return t.call(this,e)}express(){let e=this,t=!0;return function(n,r,i){if(t){t=!1;let n=lu(this.root);e.options.root.unshift(...n),e.options.layouts.unshift(...n),e.options.partials.unshift(...n)}e.renderFile(n,r).then(e=>i(null,e),i)}}analyze(e,t={}){return j(this,void 0,void 0,function*(){return W(e,t)})}analyzeSync(e,t={}){return G(e,t)}parseAndAnalyze(e,t,n={}){return j(this,void 0,void 0,function*(){return W(this.parse(e,t),n)})}parseAndAnalyzeSync(e,t,n={}){return G(this.parse(e,t),n)}variables(e,t={}){return j(this,void 0,void 0,function*(){let n=yield W(h(e)?this.parse(e):e,t);return Object.keys(n.variables)})}variablesSync(e,t={}){let n=G(h(e)?this.parse(e):e,t);return Object.keys(n.variables)}fullVariables(e,t={}){return j(this,void 0,void 0,function*(){let n=yield W(h(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(n.variables).flatMap(e=>e.map(e=>String(e)))))})}fullVariablesSync(e,t={}){let n=G(h(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(n.variables).flatMap(e=>e.map(e=>String(e)))))}variableSegments(e,t={}){return j(this,void 0,void 0,function*(){let n=yield W(h(e)?this.parse(e):e,t);return Array.from(ut(Object.values(n.variables).flatMap(e=>e.map(e=>e.toArray()))))})}variableSegmentsSync(e,t={}){let n=G(h(e)?this.parse(e):e,t);return Array.from(ut(Object.values(n.variables).flatMap(e=>e.map(e=>e.toArray()))))}globalVariables(e,t={}){return j(this,void 0,void 0,function*(){let n=yield W(h(e)?this.parse(e):e,t);return Object.keys(n.globals)})}globalVariablesSync(e,t={}){let n=G(h(e)?this.parse(e):e,t);return Object.keys(n.globals)}globalFullVariables(e,t={}){return j(this,void 0,void 0,function*(){let n=yield W(h(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(n.globals).flatMap(e=>e.map(e=>String(e)))))})}globalFullVariablesSync(e,t={}){let n=G(h(e)?this.parse(e):e,t);return Array.from(new Set(Object.values(n.globals).flatMap(e=>e.map(e=>String(e)))))}globalVariableSegments(e,t={}){return j(this,void 0,void 0,function*(){let n=yield W(h(e)?this.parse(e):e,t);return Array.from(ut(Object.values(n.globals).flatMap(e=>e.map(e=>e.toArray()))))})}globalVariableSegmentsSync(e,t={}){let n=G(h(e)?this.parse(e):e,t);return Array.from(ut(Object.values(n.globals).flatMap(e=>e.map(e=>e.toArray()))))}},l0={chart:`{%- comment -%}
  Chart geometry (North / South / East Indian styles), owned entirely by the template.

  The backend sends values only: cells[] with { sign, signShort, house, isLagna,
  planets[] { short, degree, retrograde } }. Everything below - the frame, the cell
  polygons, where each label sits and how big it is - is decided here.

  Parameters:
    cells  - 12 chart cells (index order is sign 0-11)
    style  - "north" | "south" | "east"
    uid    - unique token per chart on the page (clip-path ids must not collide)

  Geometry model, one table per style, all indexed 0-11 and kept in step:
    keys    - lookup key per slot (house 1-12 for North, sign 0-11 otherwise)
    polys   - cell outline, also used as the clip region (nothing can escape a cell)
    boxes   - "x,y,w,h" label box, inscribed inside the cell polygon
    labels  - "x,y,anchor,font" for the sign abbreviation (anchor: m=middle, s=start)

  The label box is the key to correctness: it is chosen to sit strictly inside its
  cell (including the diagonal edges of triangular cells), so planet rows can never
  spill into a neighbouring house. Row height and font size shrink to fit the box
  when a house is crowded, and the clip path is the final backstop.
{%- endcomment -%}

{%- assign keys = "0,1,2,3,4,5,6,7,8,9,10,11" | split: "," -%}

{%- if style == "south" -%}
  {%- assign viewBox = "0 0 360 360" -%}
  {%- assign polys = "90,0 180,0 180,90 90,90|180,0 270,0 270,90 180,90|270,0 360,0 360,90 270,90|270,90 360,90 360,180 270,180|270,180 360,180 360,270 270,270|270,270 360,270 360,360 270,360|180,270 270,270 270,360 180,360|90,270 180,270 180,360 90,360|0,270 90,270 90,360 0,360|0,180 90,180 90,270 0,270|0,90 90,90 90,180 0,180|0,0 90,0 90,90 0,90" | split: "|" -%}
  {%- assign boxes = "94,18,82,68|184,18,82,68|274,18,82,68|274,108,82,68|274,198,82,68|274,288,82,68|184,288,82,68|94,288,82,68|4,288,82,68|4,198,82,68|4,108,82,68|4,18,82,68" | split: "|" -%}
  {%- assign labels = "95,13,s,11|185,13,s,11|275,13,s,11|275,103,s,11|275,193,s,11|275,283,s,11|185,283,s,11|95,283,s,11|5,283,s,11|5,193,s,11|5,103,s,11|5,13,s,11" | split: "|" -%}
{%- elsif style == "east" -%}
  {%- assign viewBox = "0 0 360 360" -%}
  {%- assign polys = "0,0 120,0 120,120|120,0 240,0 240,120 120,120|240,0 360,0 240,120|360,0 360,120 240,120|240,120 360,120 360,240 240,240|360,240 360,360 240,240|240,240 360,360 240,360|120,240 240,240 240,360 120,360|120,240 120,360 0,360|0,240 120,240 0,360|0,120 120,120 120,240 0,240|0,0 120,120 0,120" | split: "|" -%}
  {%- assign boxes = "62,8,54,50|126,24,108,84|246,8,50,50|304,62,52,52|246,144,108,84|304,246,52,52|246,300,52,52|126,264,108,84|62,302,52,52|6,246,52,50|6,144,108,84|6,62,52,50" | split: "|" -%}
  {%- assign labels = "30,18,m,10|128,16,s,11|318,22,m,10|330,52,m,10|248,136,s,11|342,326,m,10|262,290,m,10|128,256,s,11|100,292,m,10|22,320,m,10|8,136,s,11|26,48,m,10" | split: "|" -%}
{%- else -%}
  {%- comment -%} North: slots are houses 1-12, so keys are house numbers. {%- endcomment -%}
  {%- assign viewBox = "-12 -12 384 384" -%}
  {%- assign keys = "1,2,3,4,5,6,7,8,9,10,11,12" | split: "," -%}
  {%- assign polys = "180,0 270,90 180,180 90,90|0,0 180,0 90,90|0,0 90,90 0,180|0,180 90,90 180,180 90,270|0,180 90,270 0,360|0,360 90,270 180,360|90,270 180,180 270,270 180,360|180,360 270,270 360,360|270,270 360,180 360,360|180,180 270,90 360,180 270,270|270,90 360,0 360,180|180,0 360,0 270,90" | split: "|" -%}
  {%- assign boxes = "132,54,96,76|60,28,60,30|28,60,30,60|42,144,96,76|28,240,30,60|60,302,60,30|132,234,96,76|240,302,60,30|302,240,30,60|222,144,96,76|302,60,30,60|240,28,60,30" | split: "|" -%}
  {%- assign labels = "180,46,m,13|90,22,m,13|26,52,m,13|90,136,m,13|26,232,m,13|90,296,m,13|180,226,m,13|270,296,m,13|334,232,m,13|270,136,m,13|334,52,m,13|270,22,m,13" | split: "|" -%}
{%- endif -%}
<svg viewBox="{{ viewBox }}" class="chart-svg" xmlns="http://www.w3.org/2000/svg">
<defs>
{%- for k in keys -%}
<clipPath id="cc-{{ uid }}-{{ forloop.index0 }}"><polygon points="{{ polys[forloop.index0] }}" /></clipPath>
{%- endfor -%}
</defs>
<rect x="0" y="0" width="360" height="360" class="chart-frame" />
{%- if style == "north" -%}
<line x1="0" y1="0" x2="360" y2="360" class="chart-line" />
<line x1="360" y1="0" x2="0" y2="360" class="chart-line" />
<polygon points="180,0 360,180 180,360 0,180" class="chart-line" fill="none" />
{%- endif -%}
{%- for k in keys -%}
  {%- assign idx = forloop.index0 -%}
  {%- assign key = k | plus: 0 -%}
  {%- if style == "north" -%}
    {%- assign cell = cells | where: "house", key | first -%}
  {%- else -%}
    {%- assign cell = cells | where: "sign", key | first -%}
  {%- endif -%}
  {%- assign box = boxes[idx] | split: "," -%}
  {%- assign bx = box[0] | plus: 0 -%}
  {%- assign by = box[1] | plus: 0 -%}
  {%- assign bw = box[2] | plus: 0 -%}
  {%- assign bh = box[3] | plus: 0 -%}
  {%- assign lab = labels[idx] | split: "," -%}
  {%- assign lx = lab[0] | plus: 0 -%}
  {%- assign ly = lab[1] | plus: 0 -%}
  {%- assign lfs = lab[3] | plus: 0 -%}
  {%- assign lanchor = "middle" -%}
  {%- if lab[2] == "s" -%}{%- assign lanchor = "start" -%}{%- endif -%}
  {%- unless style == "north" -%}
<polygon points="{{ polys[idx] }}" class="grid-cell{% if cell.isLagna %} lagna{% endif %}" />
    {%- if style == "south" and cell.isLagna -%}
      {%- assign mx = bx | minus: 4 -%}
      {%- assign my = by | minus: 18 -%}
<line x1="{{ mx }}" y1="{{ my }}" x2="{{ mx | plus: 41 }}" y2="{{ my }}" class="lagna-mark" />
    {%- endif -%}
  {%- endunless -%}
<g clip-path="url(#cc-{{ uid }}-{{ idx }})">
<text x="{{ lx }}" y="{{ ly }}" class="house-sign" style="font-size:{{ lfs }}px;text-anchor:{{ lanchor }}">{{ cell.signShort }}</text>
  {%- assign n = cell.planets | size -%}
  {%- if n > 0 -%}
    {%- comment -%} Two columns only when the box is wide enough for two labels. {%- endcomment -%}
    {%- assign cols = 1 -%}
    {%- if n > 1 and bw >= 50 -%}{%- assign cols = 2 -%}{%- endif -%}
    {%- comment -%} LiquidJS divided_by is float division, so integers need floor/ceil. {%- endcomment -%}
    {%- assign rows = n | divided_by: cols | ceil -%}
    {%- assign colW = bw | divided_by: cols -%}
    {%- assign halfCol = colW | divided_by: 2 -%}
    {%- comment -%} Fit rows to the box, then size the font to the row and column. {%- endcomment -%}
    {%- assign rowH = bh | divided_by: rows | at_most: 16 -%}
    {%- assign fsCol = colW | times: 10 | divided_by: 26 -%}
    {%- assign fs = rowH | minus: 2 | at_most: fsCol | at_most: 13 | at_least: 6 -%}
    {%- assign dfs = fs | times: 6 | divided_by: 10 | at_least: 5 -%}
    {%- assign ddy = fs | divided_by: 4 -%}
    {%- comment -%}
      Devanagari puts its vowel marks and the shirorekha above the letter, so the space a
      Latin superscript rises into is already occupied. The degree sits on the baseline
      instead, which is also how Indian charts print it.
    {%- endcomment -%}
    {%- if lang == 'hi' -%}{%- assign ddy = 0 -%}{%- endif -%}
    {%- assign offY = rows | times: rowH | times: -1 | plus: bh | divided_by: 2 | at_least: 0 -%}
    {%- for p in cell.planets -%}
      {%- assign i = forloop.index0 -%}
      {%- assign r = i | divided_by: cols | floor -%}
      {%- assign c = i | modulo: cols -%}
      {%- comment -%} Centre a short final row instead of left-aligning it. {%- endcomment -%}
      {%- assign rowCount = r | times: cols | times: -1 | plus: n | at_most: cols -%}
      {%- assign shift = cols | minus: rowCount | times: colW | divided_by: 2 -%}
      {%- assign px = c | times: colW | plus: bx | plus: halfCol | plus: shift -%}
      {%- assign py = r | times: rowH | plus: by | plus: offY | plus: fs -%}
<text x="{{ px }}" y="{{ py }}" class="planet{% if p.retrograde %} retro{% endif %}" style="font-size:{{ fs }}px;text-anchor:middle">{{ p.short }}<tspan class="planet-deg" dx="1" dy="-{{ ddy }}" style="font-size:{{ dfs }}px">{{ p.degree }}</tspan></text>
    {%- endfor -%}
  {%- endif -%}
</g>
{%- endfor -%}
</svg>
`},u0=new c0({cache:!0,relativeReference:!1,outputEscape:`escape`,globals:{site:e},fs:{exists:e=>Promise.resolve(e in l0),existsSync:e=>e in l0,readFile:e=>Promise.resolve(l0[e]??``),readFileSync:e=>l0[e]??``,resolve:(e,t)=>t}}),d0=u0.parse(`{%- comment -%}
  Full kundli document template (LiquidJS).
  Data shape: see KundliJson in src/astro/kundliJson.ts. This template is fully
  self-contained: all presentation (including the embedded <style> block below)
  lives here, so the same template + a KundliJson object renders an identical
  document anywhere — no external stylesheet required. All astrology logic is
  pre-computed in the JSON; charts are drawn here from plain values by the
  chart.liquid partial, keeping this file the single source of presentation.
  Section ids (overview, planets, shadbala, charts, dashas, ashtaka, yogas,
  gochar, varshphal, interpretation) match the sidebar navigation anchors.
{%- endcomment -%}
<div class="kundli-doc" lang="{{ meta.language }}">
  <style>
    .kundli-doc {
      /* Reading text is a softened warm ink rather than near-black, and the life
         report uses the same value so the two documents read at the same weight.
         Grey (--muted, --faint) is kept for small uppercase labels, page footers and
         the coordinates line — never for the reading text itself. */
      --ink: #464038;
      --muted: #6f665a;
      --faint: #9a9183;
      --accent: #8a2d3b;
      --gold: #b08436;
      --hair: #e4ddcf;
      --tint: #faf7f1;
      --head: #f4eee3;
      color: var(--ink);
      /* The app's one type stack, used for every element of both documents: Noto
         Sans for Latin, Noto Sans Devanagari for Hindi, then the platform's UI face
         when the webfonts are unavailable — an exported file opened offline. */
      --doc-font: "Noto Sans", "Noto Sans Devanagari", ui-sans-serif, system-ui,
        -apple-system, "Segoe UI", sans-serif;
      font-family: var(--doc-font);
      font-size: 13.5px;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    .kundli-doc * { box-sizing: border-box; }
    .kundli-doc section { margin: 0 0 2rem; }
    /* 500 is the heaviest weight the design uses, and bold words and table
       heads take it rather than the browser's own bold. The app's stylesheet
       sets this on screen; the downloaded file carries only this block, so it
       is said again here. */
    .kundli-doc :is(strong, b, th) { font-weight: 500; }

    /* Headings */
    .kundli-doc h1, .kundli-doc h2, .kundli-doc h3, .kundli-doc h4 {
      font-family: var(--doc-font);
    }
    .kundli-doc h1 { font-size: 2rem; font-weight: 500; letter-spacing: 0.01em; margin: 0; }
    .kundli-doc h2 {
      position: relative;
      font-size: 0.95rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--accent);
      margin: 0 0 0.95rem;
      padding-bottom: 0.35rem;
      border-bottom: 1px solid var(--hair);
    }
    .kundli-doc h2::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -1px;
      width: 2.4rem;
      height: 2px;
      background: var(--gold);
    }
    .kundli-doc h3 { font-size: 1rem; font-weight: 500; margin: 1rem 0 0.3rem; }
    .kundli-doc h4 {
      font-size: 0.82rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--muted);
      margin: 0.9rem 0 0.3rem;
    }
    .kundli-doc p { margin: 0.4rem 0; }

    /* Devanagari is never letter-spaced: tracking breaks the continuous headline
       its letters hang from, so the small-caps headings and labels below would
       read as spaced-out letters in Hindi. !important because every tracked rule
       is more specific than this one. */
    .kundli-doc:lang(hi),
    .kundli-doc:lang(hi) *,
    .kundli-doc:lang(hi) *::before,
    .kundli-doc:lang(hi) *::after {
      letter-spacing: normal !important;
    }

    /* Masthead */
    .kp-head { margin-bottom: 1.6rem; padding-bottom: 1rem; border-bottom: 2px solid var(--accent); }
    .kp-eyebrow {
      margin: 0 0 0.5rem;
      font-size: 0.95rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.3em;
      color: var(--gold);
    }
    .kp-sub { margin: 0.25rem 0; }
    .kp-meta { margin: 0.2rem 0; color: var(--faint); font-size: 0.78rem; letter-spacing: 0.02em; }
    .kp-asc { margin: 0.6rem 0 0; font-size: 0.95rem; }
    .kp-asc strong { color: var(--accent); }
    .kp-disclaimer { font-size: 0.8rem; font-style: italic; }

    /* Charts */
    .kp-charts { display: flex; flex-wrap: wrap; gap: 1.75rem; }
    .kp-charts .kp-chart { flex: 1 1 300px; max-width: 420px; }
    .kp-chart { margin: 0; }
    .kp-chart figcaption {
      margin-bottom: 0.5rem;
      font-size: 0.72rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
      text-align: center;
    }
    .kp-varga-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem 1.1rem;
    }
    .kp-varga-desc { margin: 0.35rem 0 0; font-size: 0.72rem; text-align: center; }

    /* SVG chart internals (markup is generated by the chart.liquid partial;
       per-cell font sizes are set inline there so labels fit their house). */
    .kundli-doc .chart-svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
    .kundli-doc .chart-frame { fill: #fff; stroke: var(--accent); stroke-width: 1.5; }
    .kundli-doc .chart-line { stroke: #cabda3; stroke-width: 1; fill: none; }
    .kundli-doc .grid-cell { fill: #fff; stroke: #cabda3; stroke-width: 1; }
    .kundli-doc .grid-cell.lagna { fill: rgba(138, 45, 59, 0.06); }
    .kundli-doc .lagna-mark { stroke: var(--accent); stroke-width: 2; }
    .kundli-doc .house-sign {
      fill: var(--accent);
      font-size: 13px;
      font-weight: 500;
      font-family: var(--doc-font);
    }
    .kundli-doc .planet {
      fill: var(--ink);
      font-size: 13px;
      font-weight: 500;
      text-anchor: middle;
      font-family: var(--doc-font);
    }
    .kundli-doc .planet.retro { fill: var(--accent); font-style: italic; }
    .kundli-doc .planet-deg { font-size: 8px; font-weight: 400; fill: var(--muted); }

    /* Tables */
    .kp-scroll { overflow-x: auto; }
    .kp-table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
    .kp-table thead th {
      background: var(--head);
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-size: 0.68rem;
      font-weight: 500;
      text-align: left;
      padding: 0.45rem 0.35rem;
      border-bottom: 1.5px solid var(--accent);
    }
    .kp-table td { padding: 0.35rem 0.35rem; border-bottom: 1px solid var(--hair); }
    .kp-table tbody tr:nth-child(even) td { background: var(--tint); }
    .kp-table .kp-active td { background: rgba(138, 45, 59, 0.09); font-weight: 500; }
    /* Values that read as a single token should never break across lines. */
    .kp-nowrap { white-space: nowrap; }
    /* "Direct" is the unremarkable default and stays plain text; the notable
       states are badged so they can be picked out while scanning the column. */
    .kp-state-retro,
    .kp-state-combust {
      display: inline-block;
      padding: 0.05rem 0.4rem;
      border-radius: 999px;
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.03em;
      white-space: nowrap;
    }
    .kp-state-retro { background: rgba(138, 45, 59, 0.1); color: var(--accent); }
    .kp-state-combust { background: rgba(191, 138, 26, 0.16); color: #8a6100; }
    .kp-av thead th, .kp-av td { text-align: center; padding: 0.35rem 0.4rem; }
    .kp-av thead th:first-child, .kp-av thead th:nth-child(2),
    .kp-av td:first-child, .kp-av td:nth-child(2) { text-align: left; }
    .kp-asc-row td { background: rgba(138, 45, 59, 0.09); font-weight: 500; }
    .kp-maha td { background: var(--head); font-weight: 500; }
    .kp-antar .kp-tree { padding-left: 1.5rem; position: relative; color: var(--muted); }
    .kp-antar .kp-tree::before { content: "\\2514"; position: absolute; left: 0.6rem; color: var(--faint); }

    /* Collapsible 4-level dasha tree (Maha > Antar > Pratyantar > Sukshma) */
    .kp-dtree { font-size: 0.85rem; border-top: 1.5px solid var(--accent); }
    .kp-dtree-head, .kp-drow {
      display: grid;
      grid-template-columns: minmax(12rem, 1fr) 8rem 8rem;
      gap: 0.5rem;
      padding: 0.34rem 0.6rem;
      align-items: baseline;
    }
    .kp-dtree-head { font-weight: 500; border-bottom: 1.5px solid var(--accent); }
    .kp-drow { border-bottom: 1px solid var(--hair); }
    .kp-dtree summary.kp-drow { cursor: pointer; list-style: none; }
    .kp-dtree summary.kp-drow::-webkit-details-marker { display: none; }
    .kp-dtree summary.kp-drow .kp-dname::before {
      content: "\\25B8"; display: inline-block; width: 0.9em; color: var(--faint);
    }
    .kp-dtree details[open] > summary.kp-drow .kp-dname::before { content: "\\25BE"; }
    .kp-d1 > summary.kp-drow { background: var(--head); font-weight: 500; }
    .kp-d2 > summary.kp-drow .kp-dname { padding-left: 1.1rem; }
    .kp-d3 > summary.kp-drow .kp-dname { padding-left: 2.2rem; }
    .kp-d4 .kp-dname { padding-left: 4.2rem; }
    .kp-drow.kp-dactive { background: rgba(138, 45, 59, 0.09); font-weight: 500; }
    .kp-ddate { white-space: nowrap; }

    /* Lists */
    .kp-list { list-style: none; padding: 0; margin: 0.5rem 0; max-width: 430px; }
    .kp-list li {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.6rem;
      padding: 0.32rem 0;
      border-bottom: 1px dotted var(--hair);
    }
    .kp-list li strong { text-align: right; }
    .kp-bullets { margin: 0.4rem 0; padding-left: 1.1rem; font-size: 0.85rem; }
    .kp-bullets li { margin-bottom: 0.5rem; }
    .kp-bullets li strong { color: var(--accent); }
    .kp-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1.75rem; }
    .kp-current { margin: 0 0 0.6rem; font-weight: 500; color: var(--accent); }
    .kp-varsha { padding-top: 1.1rem; margin-top: 1.1rem; border-top: 1px solid var(--hair); }
    .kp-good { color: #2f7a47; font-weight: 500; }
    .kp-bad { color: var(--accent); font-weight: 500; }
    .kp-scope {
      display: inline-block;
      margin-left: 0.15rem;
      padding: 0.02rem 0.4rem;
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.02em;
      color: var(--gold);
      background: var(--head);
      border: 1px solid var(--hair);
      border-radius: 999px;
      vertical-align: middle;
      white-space: nowrap;
    }
    .kp-acts { margin-top: 0.35rem; display: flex; flex-wrap: wrap; gap: 0.22rem 0.3rem; align-items: baseline; }
    .kp-acts-label { font-size: 0.7rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); }
    .kp-act { font-size: 0.72rem; padding: 0.03rem 0.4rem; border-radius: 4px; background: var(--head); border: 1px solid var(--hair); color: var(--ink); white-space: nowrap; }
    .kp-act-antar { font-size: 0.68rem; background: transparent; }

    /* Gochar tables. Where the table has less than about 640px — a phone, or a narrow
       tablet — each graha becomes a card instead of a row that must be scrolled
       sideways. This is a container query rather than a media query because it should
       answer to the width the table actually gets: paper and the exported file always
       lay the sheet out at full width, so they keep the table with nothing having to
       undo the cards. The few labels a card needs come from data-label, so they are
       already in the document's language. Cell order mirrors the header. */
    .kp-gochar-wrap { container-type: inline-size; }
    @container (max-width: 640px) {
      .kp-gochar-pos, .kp-gochar-signs {
        display: block;
        border-top: 1.5px solid var(--accent);
      }
      .kp-gochar-pos thead, .kp-gochar-signs thead { display: none; }
      /* The body is the grid and every card a subgrid of it, so a column lines up from
         card to card. Without subgrid each card keeps the same tracks on its own. */
      .kp-gochar-pos tbody, .kp-gochar-signs tbody {
        display: grid;
        column-gap: 0.75rem;
      }
      .kp-gochar-pos tr, .kp-gochar-signs tr {
        display: grid;
        grid-column: 1 / -1;
        padding: 0.55rem 0.45rem;
        border-bottom: 1px solid var(--hair);
      }
      .kp-gochar-pos tbody tr:nth-child(even),
      .kp-gochar-signs tbody tr:nth-child(even) { background: var(--tint); }
      .kp-gochar-pos td, .kp-gochar-signs td,
      .kp-gochar-pos tbody tr:nth-child(even) td,
      .kp-gochar-signs tbody tr:nth-child(even) td {
        padding: 0.12rem 0;
        border: 0;
        background: none;
      }
      .kp-gochar-pos td:first-child, .kp-gochar-signs td:first-child { font-weight: 500; }
      .kp-gochar-wrap td[data-label]::before {
        content: attr(data-label);
        margin-right: 0.35rem;
        font-size: 0.64rem;
        font-weight: 500;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--muted);
      }
      /* A house number or a bindu count is meaningless without its label, and a third
         of a phone is too narrow to keep both on one line, so the positions card sets
         the label above the number, like a stat. */
      .kp-gochar-pos td[data-label] { padding-top: 0.35rem; }
      .kp-gochar-pos td[data-label]::before { display: block; margin: 0; }

      .kp-gochar-pos tbody { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; }
      .kp-gochar-pos tr {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
        grid-template-columns: subgrid;
        grid-template-areas:
          "planet planet result"
          "sign   degree state"
          "nak    nak    nak"
          "lagna  moon   bindus";
      }
      .kp-gochar-pos td:nth-child(1) { grid-area: planet; }
      .kp-gochar-pos td:nth-child(2) { grid-area: sign; }
      .kp-gochar-pos td:nth-child(3) { grid-area: degree; }
      .kp-gochar-pos td:nth-child(4) { grid-area: nak; }
      .kp-gochar-pos td:nth-child(5) { grid-area: state; text-align: right; }
      .kp-gochar-pos td:nth-child(6) { grid-area: lagna; }
      .kp-gochar-pos td:nth-child(7) { grid-area: moon; }
      .kp-gochar-pos td:nth-child(8) { grid-area: bindus; text-align: right; }
      .kp-gochar-pos td:nth-child(9) { grid-area: result; text-align: right; }

      .kp-gochar-signs tbody { grid-template-columns: minmax(0, 1fr) auto auto; }
      .kp-gochar-signs tr {
        grid-template-columns: minmax(0, 1fr) auto auto;
        grid-template-columns: subgrid;
        grid-template-areas:
          "planet  sign    next"
          "entered entered entered"
          "leaves  leaves  leaves";
      }
      .kp-gochar-signs td:nth-child(1) { grid-area: planet; }
      .kp-gochar-signs td:nth-child(2) { grid-area: sign; }
      .kp-gochar-signs td:nth-child(3) { grid-area: entered; }
      .kp-gochar-signs td:nth-child(4) { grid-area: leaves; }
      .kp-gochar-signs td:nth-child(5) { grid-area: next; }
      .kp-gochar-signs td:nth-child(5)::before {
        content: "\\2192";
        margin-right: 0.35rem;
        color: var(--faint);
      }
    }

    /* Footer & page marks */
    .kp-foot {
      margin-top: 1.5rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--hair);
      color: var(--faint);
      font-size: 0.72rem;
      text-align: center;
      letter-spacing: 0.04em;
    }
    .doc-page-no {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 1rem;
      margin-top: 1.6rem;
      padding-top: 0.6rem;
      border-top: 1px solid var(--hair);
      color: var(--faint);
      font-size: 0.66rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    .doc-foot-brand {
      text-transform: none;
      letter-spacing: 0.04em;
    }
    .doc-foot-brand a {
      color: var(--accent);
      text-decoration: none;
    }
    .doc-foot-brand a:hover { text-decoration: underline; }
    /* Continuation label on split pages */
    .kp-cont {
      margin: 0 0 1.4rem;
      font-size: 0.75rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--muted);
    }

    @media (max-width: 720px) {
      .kp-cols { grid-template-columns: 1fr; }
      .kp-varga-grid { grid-template-columns: 1fr; }
      /* The 4-level dasha tree is too wide for a phone: the fixed 12rem name
         column pushed the grid past the scroll box, so indented period names
         were clipped and row highlights stopped short. Let the name column
         shrink and wrap, and tighten the indents instead. */
      .kp-dtree { font-size: 0.78rem; }
      .kp-dtree-head, .kp-drow {
        grid-template-columns: minmax(0, 1fr) 5.6rem 5.6rem;
        gap: 0.35rem;
        padding: 0.34rem 0.4rem;
      }
      .kp-ddate { font-size: 0.72rem; }
      .kp-d2 > summary.kp-drow .kp-dname { padding-left: 0.7rem; }
      .kp-d3 > summary.kp-drow .kp-dname { padding-left: 1.4rem; }
      .kp-d4 .kp-dname { padding-left: 2.9rem; }
    }

    /* Print always uses the full desktop layout regardless of viewport width. */
    @media print {
      .kp-cols { grid-template-columns: 1fr 1fr; }
      .kp-varga-grid { grid-template-columns: repeat(2, 1fr); }
      .kp-dtree { font-size: 0.85rem; }
      .kp-dtree-head, .kp-drow {
        grid-template-columns: minmax(12rem, 1fr) 8rem 8rem;
        gap: 0.5rem;
        padding: 0.34rem 0.6rem;
      }
      .kp-d2 > summary.kp-drow .kp-dname { padding-left: 1.1rem; }
      .kp-d3 > summary.kp-drow .kp-dname { padding-left: 2.2rem; }
      .kp-d4 .kp-dname { padding-left: 4.2rem; }
    }
  </style>

  <!-- Repeating print footer via <tfoot>: Chrome renders a table-footer-group at
       the bottom of EVERY printed page (space reserved automatically, no overlap).
       This is the only reliable cross-page footer technique in Chrome, which does
       NOT support @page margin boxes. On screen the table parts use display:contents
       so the sections lay out exactly as before; the tfoot is hidden on screen. -->
  <table class="kp-doc-table">
    <tfoot class="kp-doc-tfoot">
      <tr>
        <td>
          <div class="kp-running-foot">
            <span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span>
          </div>
        </td>
      </tr>
    </tfoot>
    <tbody>
      <tr>
        <td>

  <section id="overview" class="doc-page">
    <header class="kp-head">
      <p class="kp-eyebrow">{{ labels.eyebrow }}</p>
      <h1>{{ meta.name }}</h1>
      <p class="kp-sub">{% if meta.gender and meta.gender != "—" %}{{ meta.gender }} · {% endif %}{{ meta.date }} · {{ meta.time }}{% if meta.place and meta.place != "—" %} · {{ meta.place }}{% endif %}</p>
      <p class="kp-meta">
        {{ labels.lat }} {{ meta.latitude }}, {{ labels.lon }} {{ meta.longitude }} · {{ meta.timeZone }}
        · {{ labels.ayanamsa }} {{ meta.ayanamsa }}
      </p>
      <p class="kp-asc">
        <strong>{{ labels.lagna }}</strong> {{ ascendant.sign }} {{ ascendant.degree }}
        · {{ ascendant.nakshatra }} ({{ labels.pada }} {{ ascendant.pada }})
        <br>
        <strong>{{ labels.rashiMoonSign }}</strong> {{ interpretation.moonSign }}
        · {{ interpretation.moonNak }} ({{ labels.pada }} {{ interpretation.moonPada }})
      </p>
    </header>

    <div class="kp-charts">
      <figure class="kp-chart">
        <figcaption>{{ overview.rashi.title }}</figcaption>
        {% render 'chart', cells: overview.rashi.cells, style: meta.style, lang: meta.language, uid: 'd1' %}
      </figure>
      <figure class="kp-chart">
        <figcaption>{{ overview.navamsa.title }}</figcaption>
        {% render 'chart', cells: overview.navamsa.cells, style: meta.style, lang: meta.language, uid: 'd9' %}
      </figure>
    </div>

    <h2>{{ labels.panchangHeading }}</h2>
    <ul class="kp-list kp-panchang">
      <li><span>{{ labels.vara }}</span><strong>{{ panchang.vara }}</strong></li>
      <li><span>{{ labels.tithi }}</span><strong>{{ panchang.paksha }} {{ panchang.tithi }}</strong></li>
      <li><span>{{ labels.nakshatra }}</span><strong>{{ panchang.nakshatra }}</strong></li>
      <li><span>{{ labels.yoga }}</span><strong>{{ panchang.yoga }}</strong></li>
      <li><span>{{ labels.karana }}</span><strong>{{ panchang.karana }}</strong></li>
      <li><span>{{ labels.sunrise }}</span><strong>{{ panchang.sunrise }}</strong></li>
      <li><span>{{ labels.sunset }}</span><strong>{{ panchang.sunset }}</strong></li>
      <li><span>{{ labels.lunarPhase }}</span><strong>{{ panchang.moonPhase }}</strong></li>
    </ul>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="planets" class="doc-page">
    <h2>{{ labels.planetsHeading }}</h2>
    <div class="kp-scroll">
      <table class="kp-table">
        <thead>
          <tr>
            <th>{{ labels.colPlanet }}</th><th>{{ labels.colSign }}</th><th>{{ labels.colDegree }}</th><th>{{ labels.colHouse }}</th>
            <th>{{ labels.colNakshatra }}</th><th>{{ labels.colPada }}</th><th>{{ labels.colSignLord }}</th><th>{{ labels.colNakLord }}</th>
            <th>{{ labels.colDignity }}</th><th>{{ labels.colState }}</th>
          </tr>
        </thead>
        <tbody>
          {%- for p in planets -%}
            <tr>
              <td class="kp-nowrap">{{ p.glyph }} {{ p.name }}</td>
              <td>{{ p.sign }}</td>
              <td class="kp-nowrap">{{ p.degree }}</td>
              <td>{{ p.house }}</td>
              <td>{{ p.nakshatra }}</td>
              <td>{{ p.pada }}</td>
              <td>{{ p.signLordName }}</td>
              <td>{{ p.nakLordName }}</td>
              <td class="kp-nowrap">{{ p.dignity }}</td>
              <td><span class="kp-state-{{ p.state | downcase }}">{{ p.state }}</span></td>
            </tr>
          {%- endfor -%}
        </tbody>
      </table>
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="shadbala" class="doc-page">
    <h2>{{ labels.shadbalaHeading }}</h2>
    <p class="kp-sub">{{ labels.shadbalaOrderLabel }} {{ shadbala.order }}</p>
    <div class="kp-scroll">
      <table class="kp-table">
        <thead>
          <tr>
            <th>{{ labels.colRank }}</th><th>{{ labels.colPlanet }}</th>
            {%- for c in shadbala.components -%}<th>{{ c.label }}</th>{%- endfor -%}
            <th>{{ labels.colTotal }}</th><th>{{ labels.colRequired }}</th><th>{{ labels.colRatio }}</th><th>{{ labels.colStrength }}</th>
          </tr>
        </thead>
        <tbody>
          {%- for r in shadbala.rows -%}
            <tr>
              <td>{{ r.rank }}</td>
              <td>{{ r.glyph }} {{ r.name }}</td>
              <td>{{ r.sthana }}</td>
              <td>{{ r.dig }}</td>
              <td>{{ r.kala }}</td>
              <td>{{ r.cheshta }}</td>
              <td>{{ r.naisargika }}</td>
              <td>{{ r.drik }}</td>
              <td><strong>{{ r.total }}</strong></td>
              <td>{{ r.required }}</td>
              <td>{{ r.ratio }}</td>
              <td><span class="kp-{{ r.strengthTone }}">{{ r.strengthLabel }}</span></td>
            </tr>
          {%- endfor -%}
        </tbody>
      </table>
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="charts" class="doc-page">
    <h2>{{ labels.chartsHeading }}</h2>
    <p class="kp-sub">{{ labels.chartsIntro }}</p>
    <div class="kp-varga-grid">
      {%- for v in vargas -%}
        <figure class="kp-chart" id="{{ v.anchor }}">
          <figcaption>{{ v.title }}</figcaption>
          {% render 'chart', cells: v.cells, style: meta.style, lang: meta.language, uid: v.id %}
          <p class="kp-varga-desc">{{ v.description }}</p>
        </figure>
      {%- endfor -%}
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="dashas" class="doc-page">
    <h2>{{ labels.dashaHeading }}</h2>
    <p class="kp-current">{{ labels.dashaRunningLabel }} {{ dasha.current }}</p>
    <p class="kp-sub">
      {{ labels.dashaIntro }}
    </p>
    <div class="kp-scroll">
      <div class="kp-dtree">
        <div class="kp-dtree-head"><span>{{ labels.colPeriod }}</span><span>{{ labels.colStart }}</span><span>{{ labels.colEnd }}</span></div>
        {%- for d in dasha.periods -%}
          <details class="kp-dnode kp-d1" id="{{ d.anchor }}"{% if d.active %} open{% endif %}>
            <summary class="kp-drow{% if d.active %} kp-dactive{% endif %}">
              <span class="kp-dname">{{ d.glyph }} {{ d.lordName }} {{ labels.mahadasha }}</span>
              <span class="kp-ddate">{{ d.start }}</span>
              <span class="kp-ddate">{{ d.end }}</span>
            </summary>
            {%- for a in d.antars -%}
              <details class="kp-dnode kp-d2"{% if a.active %} open{% endif %}>
                <summary class="kp-drow{% if a.active %} kp-dactive{% endif %}">
                  <span class="kp-dname">{{ a.lordName }} {{ labels.antardasha }}</span>
                  <span class="kp-ddate">{{ a.start }}</span>
                  <span class="kp-ddate">{{ a.end }}</span>
                </summary>
                {%- for p in a.prats -%}
                  <details class="kp-dnode kp-d3"{% if p.active %} open{% endif %}>
                    <summary class="kp-drow{% if p.active %} kp-dactive{% endif %}">
                      <span class="kp-dname">{{ p.lordName }} {{ labels.pratyantardasha }}</span>
                      <span class="kp-ddate">{{ p.start }}</span>
                      <span class="kp-ddate">{{ p.end }}</span>
                    </summary>
                    {%- for s in p.sukshmas -%}
                      <div class="kp-drow kp-d4{% if s.active %} kp-dactive{% endif %}">
                        <span class="kp-dname">{{ s.lordName }} {{ labels.sukshma }}</span>
                        <span class="kp-ddate">{{ s.start }}</span>
                        <span class="kp-ddate">{{ s.end }}</span>
                      </div>
                    {%- endfor -%}
                  </details>
                {%- endfor -%}
              </details>
            {%- endfor -%}
          </details>
        {%- endfor -%}
      </div>
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="ashtaka" class="doc-page">
    <h2>{{ labels.ashtakavargaHeading }}</h2>
    <p class="kp-sub">
      {{ labels.ashtakavargaIntro }} {{ labels.ashtakavargaTotalLabel }} {{ ashtakavarga.total }} {{ labels.ashtakavargaClassical }}
    </p>
    <div class="kp-scroll">
      <table class="kp-table kp-av">
        <thead>
          <tr>
            <th>{{ labels.colSign }}</th><th>{{ labels.colHouse }}</th>
            {%- for h in ashtakavarga.heads -%}<th>{{ h }}</th>{%- endfor -%}
            <th>{{ labels.colSav }}</th>
          </tr>
        </thead>
        <tbody>
          {%- for r in ashtakavarga.rows -%}
            <tr class="{% if r.isAsc %}kp-asc-row{% endif %}">
              <td>{{ r.signShort }} {{ r.sign }}</td>
              <td>{{ r.house }}</td>
              {%- for v in r.bav -%}<td>{{ v }}</td>{%- endfor -%}
              <td class="{% if r.savTone != "" %}kp-{{ r.savTone }}{% endif %}"><strong>{{ r.sav }}</strong></td>
            </tr>
          {%- endfor -%}
        </tbody>
      </table>
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="yogas" class="doc-page">
    <h2>{{ labels.yogasHeading }}</h2>
    <div class="kp-cols">
      <div>
        <h3>{{ labels.yogas }}</h3>
        {%- if yogas.size == 0 -%}
          <p class="kp-sub">{{ labels.noYogas }}</p>
        {%- else -%}
          <ul class="kp-bullets">
            {%- for y in yogas -%}
              <li>
                <strong>{{ y.name }}</strong> — {{ y.description }}{%- if y.scope %} <span class="kp-scope">{{ y.scope }}</span>{%- endif -%}
                {%- if y.activations.size > 0 -%}
                  <div class="kp-acts">
                    <span class="kp-acts-label">{{ labels.dashaActivation }}</span>
                    {%- for a in y.activations -%}
                      <span class="kp-act{% unless a.maha %} kp-act-antar{% endunless %}">{{ a.label }} · {{ a.window }}</span>
                    {%- endfor -%}
                  </div>
                {%- endif -%}
              </li>
            {%- endfor -%}
          </ul>
        {%- endif -%}
      </div>
      <div>
        <h3>{{ labels.doshas }}</h3>
        <ul class="kp-bullets">
          {%- for d in doshas -%}
            <li>
              <strong>{{ d.name }}</strong> —
              <span class="kp-{{ d.statusTone }}">{{ d.statusLabel }}</span>
              {%- if d.scope %} <span class="kp-scope">{{ d.scope }}</span>{%- endif -%}
              <br />{{ d.detail }}
              {%- if d.activations.size > 0 -%}
                <div class="kp-acts">
                  <span class="kp-acts-label">{{ labels.dashaActivation }}</span>
                  {%- for a in d.activations -%}
                    <span class="kp-act{% unless a.maha %} kp-act-antar{% endunless %}">{{ a.label }} · {{ a.window }}</span>
                  {%- endfor -%}
                </div>
              {%- endif -%}
            </li>
          {%- endfor -%}
        </ul>
      </div>
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="gochar" class="doc-page">
    <h2>{{ labels.gocharHeading }}</h2>
    <p class="kp-current">{{ labels.gocharAsOfLabel }} {{ gochar.at }}</p>
    <p class="kp-sub">{{ labels.gocharIntro }}</p>
    <div class="kp-charts">
      <figure class="kp-chart">
        <figcaption>{{ gochar.fromLagna.title }}</figcaption>
        {% render 'chart', cells: gochar.fromLagna.cells, style: meta.style, lang: meta.language, uid: 'gochar-lagna' %}
      </figure>
      <figure class="kp-chart">
        <figcaption>{{ gochar.fromMoon.title }}</figcaption>
        {% render 'chart', cells: gochar.fromMoon.cells, style: meta.style, lang: meta.language, uid: 'gochar-moon' %}
      </figure>
    </div>

    <h3>{{ labels.gocharPositionsHeading }}</h3>
    <div class="kp-scroll kp-gochar-wrap">
      <table class="kp-table kp-gochar-pos">
        <thead>
          <tr>
            <th>{{ labels.colPlanet }}</th><th>{{ labels.colSign }}</th><th>{{ labels.colDegree }}</th>
            <th>{{ labels.colNakshatra }}</th><th>{{ labels.colState }}</th>
            <th>{{ labels.colFromLagna }}</th><th>{{ labels.colFromMoon }}</th>
            <th>{{ labels.colBindus }}</th><th>{{ labels.colResult }}</th>
          </tr>
        </thead>
        <tbody>
          {%- for r in gochar.rows -%}
            <tr>
              <td class="kp-nowrap">{{ r.glyph }} {{ r.name }}</td>
              <td>{{ r.sign }}</td>
              <td class="kp-nowrap">{{ r.degree }}</td>
              <td>{{ r.nakshatra }} ({{ labels.pada }} {{ r.pada }})</td>
              <td><span class="kp-state-{{ r.stateTone }}">{{ r.state }}</span></td>
              <td data-label="{{ labels.colFromLagna }}">{{ r.houseFromLagna }}</td>
              <td data-label="{{ labels.colFromMoon }}">{{ r.houseFromMoon }}</td>
              <td data-label="{{ labels.colBindus }}"{% if r.binduTone != "" %} class="kp-{{ r.binduTone }}"{% endif %}>{{ r.bindus }}</td>
              <td><span class="kp-{{ r.resultTone }}">{{ r.result }}</span></td>
            </tr>
          {%- endfor -%}
        </tbody>
      </table>
    </div>

    <h3>{{ labels.gocharSignsHeading }}</h3>
    <div class="kp-scroll kp-gochar-wrap">
      <table class="kp-table kp-gochar-signs">
        <thead>
          <tr>
            <th>{{ labels.colPlanet }}</th><th>{{ labels.colSign }}</th>
            <th>{{ labels.colEntered }}</th><th>{{ labels.colLeaves }}</th><th>{{ labels.colNextSign }}</th>
          </tr>
        </thead>
        <tbody>
          {%- for r in gochar.rows -%}
            <tr>
              <td class="kp-nowrap">{{ r.glyph }} {{ r.name }}</td>
              <td>{{ r.sign }}</td>
              <td data-label="{{ labels.colEntered }}">{{ r.entered }}</td>
              <td data-label="{{ labels.colLeaves }}">{{ r.leaves }}</td>
              <td>{{ r.nextSign }}</td>
            </tr>
          {%- endfor -%}
        </tbody>
      </table>
    </div>
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="varshphal" class="doc-page">
    <h2>{{ labels.varshphalHeading }}</h2>
    <p class="kp-sub">
      {{ labels.varshphalIntro }} ({{ varshphal.range }}).
    </p>
    {%- for y in varshphal.years -%}
      <div class="kp-varsha" id="{{ y.anchor }}">
        <h3>{{ y.year }} · {{ labels.age }} {{ y.age }}</h3>
        <p class="kp-sub"><strong>{{ labels.varshaPravesh }}</strong> {{ y.pravesh }}</p>
        <ul class="kp-list kp-varsha-key">
          <li><span>{{ labels.varshaLagna }}</span><strong>{{ y.lagna }}</strong></li>
          <li><span>{{ labels.muntha }}</span><strong>{{ y.muntha }}</strong></li>
          <li><span>{{ labels.yearLord }}</span><strong>{{ y.yearLordName }}</strong></li>
        </ul>
        <figure class="kp-chart">
          <figcaption>{{ y.chart.title }}</figcaption>
          {% render 'chart', cells: y.chart.cells, style: meta.style, lang: meta.language, uid: y.anchor %}
        </figure>
        <h4>{{ labels.muddaHeading }}</h4>
        <div class="kp-scroll">
          <table class="kp-table">
            <thead><tr><th>{{ labels.colLord }}</th><th>{{ labels.colStart }}</th><th>{{ labels.colEnd }}</th></tr></thead>
            <tbody>
              {%- for d in y.mudda -%}
                <tr><td>{{ d.glyph }} {{ d.lordName }}</td><td>{{ d.start }}</td><td>{{ d.end }}</td></tr>
              {%- endfor -%}
            </tbody>
          </table>
        </div>
      </div>
    {%- endfor -%}
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

  <section id="interpretation" class="doc-page">
    <h2>{{ labels.interpretationHeading }}</h2>
    <p class="kp-disclaimer">
      {{ labels.interpretationDisclaimer }}
    </p>
    <h3>{{ labels.interpLagnaHeading }} {{ interpretation.lagnaSign }}</h3>
    <p>{{ interpretation.lagnaText }} {{ labels.interpLagnaOutro }}</p>

    <h3>{{ labels.interpMoonHeading }} {{ interpretation.moonSign }}</h3>
    <p>
      {{ labels.interpMoonLead }} {{ interpretation.moonSign }} {{ labels.interpMoonNatureSuffix }} {{ interpretation.moonText }}
      {{ labels.interpBirthStar }} <strong>{{ interpretation.moonNak }}</strong>, {{ labels.pada }} {{ interpretation.moonPada }}.
    </p>

    <h3>{{ labels.interpSunHeading }} {{ interpretation.sunSign }}</h3>
    <p>{{ interpretation.sunText }} {{ labels.interpSunOutro }}</p>

    <h3>{{ labels.interpPlanetsHeading }}</h3>
    <ul class="kp-bullets">
      {%- for p in interpretation.planets -%}
        <li><strong>{{ p.name }}</strong> {{ p.rest }}</li>
      {%- endfor -%}
    </ul>

    {%- if interpretation.current -%}
      <h3>{{ labels.interpCurrentHeading }}</h3>
      <p>
        {{ labels.currentPre }} <strong>{{ interpretation.current.mahaName }}</strong> {{ labels.mahadasha }}.
        {{ interpretation.current.mahaText }} {{ labels.currentMid }}
        (<strong>{{ interpretation.current.antarName }}</strong> {{ labels.antardasha }}) {{ labels.currentPost }}
        {{ interpretation.current.antarText }}
      </p>
    {%- endif -%}
    <span class="doc-page-no"><span class="doc-foot-brand">{{ labels.brand }} | <a href="{{ site.url }}">{{ site.url }}</a></span><span class="page-num" data-label="{{ labels.page }}"></span></span>
  </section>

        </td>
      </tr>
    </tbody>
  </table>
</div>
`);export{u0 as engine,d0 as template};