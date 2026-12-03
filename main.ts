import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const eV='#VALUE!',eD='#DIV/0!',eR='#REF!',eN='#NAME?',eA='#N/A',eU='#NUM!',eC='#CIRC!';
const E=c=>[c],isE=Array.isArray,fl=Math.floor;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const ts=[];let m;TOK.lastIndex=0;
while(m=TOK.exec(src))ts.push(m);
let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(at);
return p===q?['r',p[0],p[1]]:['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]];}
if(t[4]){const w=t[4].toUpperCase(),a=[];
if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['l',E(eN)];
for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
const x=cmp();i++;return x;};
const un=()=>(op('-')||op('+')?['u',ts[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',0,a];return a};
let cmp=pc;for(const o of['^','*/','+-','&'])cmp=bin(cmp,o);cmp=bin(cmp,'=,<>,<,>,<=,>='.split(','));
return cmp();}
function wb(text){const M=new Map();
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]==='=')x.a=parse(s.slice(1));
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x);}
const Fm=[...M.values()].filter(x=>x.a);
const w=n=>{const k=n[0];
if(k==='r')S.push(n);else if(k==='g')G.push(n[1]);
else if(k==='b'){w(n[2]);w(n[3]);}else if(k==='u'||k==='p')w(n[2]);
else if(k==='f')n[2].forEach(w);};
for(const f of Fm){var S=[],G=[];w(f.a);const d=[];
for(const[,c,r]of S){const x=M.get(r*32+c);if(x&&x.a)d.push(x);}
for(const q of G)for(const y of Fm)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])d.push(y);
f.d=d;}
const circ=[];
for(const f of Fm){const seen=[f],st=[...f.d];
while(st.length){const u=st.pop();if(u===f){circ.push(f);break;}
if(!seen.includes(u)){seen.push(u);st.push(...u.d);}}}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;
if(typeof v=='boolean')return+v;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(eV);};
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(isE(v))return v;
if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+Number(v.toPrecision(15));};
const B=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;
if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??E(eV);};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=rk(a),y=rk(b);if(x!==y)return(x>y)-(x<y);
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m);}
return(a>b)-(a<b);};
const fin=x=>isFinite(x)?x:E(eU);
const R=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const U=a=>{const o=[];for(const n of a){const q=R(n);
if(q){for(const v of C(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}
else{const v=N(ev(n));if(isE(v))return v;o.push(v);}}return o;};
const W=v=>isE(v)?v:Math.trunc(v);
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);
if(!t){if(!o)return k;continue;}if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const F={
SUM:a=>{const x=U(a);return x[0]?.[0]=='#'?x:fin(x.reduce((s,y)=>s+y,0));},
AVERAGE:a=>{const x=U(a);if(x[0]?.[0]=='#')return x;if(!x.length)return E(eD);
return fin(x.reduce((s,y)=>s+y,0)/x.length);},
MIN:a=>{const x=U(a);if(x[0]?.[0]=='#')return x;return x.length?x.reduce((m,y)=>y<m?y:m):0;},
MAX:a=>{const x=U(a);if(x[0]?.[0]=='#')return x;return x.length?x.reduce((m,y)=>y>m?y:m):0;},
COUNT:a=>{let n=0;for(const x of a){const q=R(x);
if(q){for(const v of C(q))if(typeof v=='number')n++;continue;}
const v=ev(x);if(typeof v=='number')n++;
else if(typeof v=='boolean'||(typeof v=='string'&&!isE(N(v))))n++;}return n;},
IF:a=>{if(a.length<2||a.length>3)return E(eV);const c=B(ev(a[0]));
if(isE(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(eV);const v=ev(a[0]);
if(isE(v))return v;if(v===null)return E(eA);const q=R(a[1]);if(!q)return E(eV);
const col=W(N(ev(a[2])));if(isE(col))return col;
const ap=a[3]?B(ev(a[3])):true;if(isE(ap))return ap;
if(col<1)return E(eV);if(col>q[2]-q[0]+1)return E(eR);
q[2]=q[0];const k=K(v,C(q),ap?1:0);
if(k<0)return E(eA);return val(q[0]+col-1,q[1]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return E(eV);const q=R(a[0]);if(!q)return E(eV);
let r=W(N(ev(a[1])));if(isE(r))return r;let c=1;
if(a[2]){c=W(N(ev(a[2])));if(isE(c))return c;}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}
if(r<1||c<1)return E(eV);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(eR);
return val(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return E(eV);const v=ev(a[0]);
if(isE(v))return v;if(v===null)return E(eA);const q=R(a[1]);if(!q)return E(eV);
let t=1;if(a[2]){t=W(N(ev(a[2])));if(isE(t))return t;t=Math.sign(t);}
if(q[1]!==q[3]&&q[0]!==q[2])return E(eA);
const k=K(v,C(q),t);return k<0?E(eA):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);
for(const v of q?C(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!==1)return E(eV);const t=T(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(a.length!==3)return E(eV);
const y=W(N(ev(a[0])));if(isE(y))return y;
const m=W(N(ev(a[1])));if(isE(m))return m;
const d=W(N(ev(a[2])));if(isE(d))return d;
if(y<1900||y>9999)return E(eU);
const mo=y*12+m-1,yy=fl(mo/12),s=(Date.UTC(yy,mo-yy*12,1)+2209161600000)/864e5+d-1;
return s>=61&&s<=2958465?s:E(eU);},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(a.length<1||a.length>2)return E(eV);
const t=T(ev(a[0]));if(isE(t))return t;
const n=a[1]?W(N(ev(a[1]))):1;if(isE(n))return n;
if(n<0)return E(eV);return l?t.slice(0,n):n===0?'':t.slice(-n);}
function part(a,k){if(a.length!==1)return E(eV);let n=N(ev(a[0]));
if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return E(eU);
const d=new Date(n*864e5-2209161600000);
return k?k===1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear();}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return val(n[1],n[2]);
if(k==='g')return E(eV);
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x||0;}
if(k==='p'){const x=N(ev(n[2]));return isE(x)?x:x/100;}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):E(eN);}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t;}
if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const c=ord(a,b);
return o==='='?!c:o==='<>'?!!c:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if('+-*'.includes(o))return fin(o==='+'?x+y:o==='-'?x-y:x*y);
if(o==='/')return y===0?E(eD):fin(x/y);
if(x===0&&y===0)return E(eU);if(x===0&&y<0)return E(eD);
const p=x**y;return p!==p?E(eU):fin(p);}
function val(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;
if(circ.includes(x))return E(eC);
if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0;}return x.v;}
const fmt=v=>typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):isE(v)?v[0]:''+v;
return Fm.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('');}
for(const id of d(I).sort()){k(O+'/'+id,{recursive:true});
w(O+'/'+id+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')));}
