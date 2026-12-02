import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',U=e.MAKEFUN_OUTPUT_DIR??'/output';
const f=c=>({e:['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][c]}),er=v=>v&&v.e;
let m,GT,RS;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:er(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))===null?f(1):m[2]?+m[1]/100:+m[1];
const nT=n=>String(Number(n.toPrecision(15)));
const S=v=>typeof v=='string'?v:v===null?'':er(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nT(v);
const B=v=>er(v)?v:typeof v=='string'?(m=v.toUpperCase())==='TRUE'?true:m==='FALSE'?false:f(1):!!v;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=y=>typeof y=='number'?0:typeof y=='string'?'':false;
const D=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const r=R(a),q=R(b);if(r!==q)return r-q;if(r===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a-b};
const fin=x=>isFinite(x)?x:f(5);
const E=Date.UTC(1899,11,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P=src=>{
 const ts=[];let i=0;RS=[];
 TOK.lastIndex=0;
 while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
 const op=v=>ts[i]?.[5]===v;
 const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=[6,ts[i++][5],a,nx()];return a};
 const prim=()=>{
  const t=ts[i++];
  if(t[1]||t[2])return[0,t[1]?+t[1]:t[2].slice(1,-1)];
  if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];RS.push(r);return[1,r,p===q]}
  if(t[4]){
   const w=t[4],args=[];
   if(!op('('))return w==='TRUE'?[0,true]:w==='FALSE'?[0,false]:[2,w];
   for(i++;!op(')');op(',')&&i++)args.push(cmp());
   i++;
   return[5,w,args];
  }
  const e=cmp();i++;return e;
 };
 const un=()=>(op('-')||op('+')?[3,ts[i++][5],un()]:prim());
 const pct=()=>{let a=un();for(;op('%');i++)a=[4,a];return a};
 const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'<><=>=');
 return cmp();
};
const Q=n=>n[0]===1?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(GT(c,r));return o};
const V=(a,fn)=>{for(const x of a){const q=Q(x);for(const v of q!==null?A(q):[ev(x)]){const r=fn(v,+!q);if(r!==undefined)return r}}};
const M=a=>{const o=[];const r=V(a,(v,w)=>{if(w)v=N(v);if(er(v))return v;if(typeof v=='number')o.push(v)});return r??o};
const L=(v,l,t)=>{let d=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||er(x)||R(x)!==R(v))continue;const o=D(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)d=k;else break}return d};
const W=v=>er(v)?v:Math.trunc(v);
const Z=a=>W(N(ev(a)));
const C=(a,l,h)=>a.length>=l&&a.length<=h;
const sm=x=>x.reduce((s,y)=>s+y,0);
const Ag=(a,g)=>{const x=M(a);return er(x)?x:g(x)};
const lk=(a,l,h)=>{if(!C(a,l,h))return f(1);const v=ev(a[0]);if(er(v))return v;if(v===null)return f(4);const q=Q(a[1]);return q===null?f(1):[v,q]};
function side(a,l){
 if(!C(a,1,2))return f(1);
 const t=S(ev(a[0]));if(er(t))return t;
 const n=a[1]?Z(a[1]):1;if(er(n))return n;
 if(n<0)return f(1);
 return l?t.slice(0,n):n===0?'':t.slice(-n);
}
function part(a,k){
 if(!C(a,1,1))return f(1);
 let n=N(ev(a[0]));if(er(n))return n;
 if((n=Math.floor(n))<61||n>2958465)return f(5);
 const d=new Date(E+n*864e5);
 return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const F={
 SUM:a=>Ag(a,x=>fin(sm(x))),
 AVERAGE:a=>Ag(a,x=>x.length?fin(sm(x)/x.length):f(0)),
 MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),
 MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),
 COUNT:a=>{let n=0;V(a,(v,w)=>{if(w?v!==null&&!er(N(v)):typeof v=='number')n++});return n},
 IF:a=>{if(!C(a,2,3))return f(1);const c=B(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
 VLOOKUP:a=>{
  const r=lk(a,3,4);if(er(r))return r;
  const[v,q]=r;
  const c=Z(a[2]);if(er(c))return c;
  const p=a[3]?B(ev(a[3])):true;if(er(p))return p;
  if(c<1)return f(1);
  if(c>q[2]-q[0]+1)return f(2);
  const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);
  if(k<0)return f(4);
  return GT(q[0]+c-1,q[1]+k);
 },
 INDEX:a=>{
  if(!C(a,2,3))return f(1);
  const q=Q(a[0]);if(q===null)return f(1);
  let r=Z(a[1]);if(er(r))return r;
  let c=1;
  if(a[2]){c=Z(a[2]);if(er(c))return c}
  else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
  if(r<1||c<1)return f(1);
  if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return f(2);
  return GT(q[0]+c-1,q[1]+r-1);
 },
 MATCH:a=>{
  const r=lk(a,2,3);if(er(r))return r;
  const[v,q]=r;
  let t=1;
  if(a[2]){t=Z(a[2]);if(er(t))return t;t=Math.sign(t)}
  if(q[1]!==q[3]&&q[0]!==q[2])return f(4);
  const k=L(v,A(q),t);
  return k<0?f(4):k+1;
 },
 CONCAT:a=>{let s='';const r=V(a,v=>{const t=S(v);if(er(t))return t;s+=t});return r??s},
 LEFT:a=>side(a,1),
 RIGHT:a=>side(a,0),
 LEN:a=>{if(!C(a,1,1))return f(1);const t=S(ev(a[0]));return er(t)?t:t.length},
 DATE:a=>{
  if(!C(a,3,3))return f(1);
  const p=a.map(Z),e=p.find(er);
  if(e)return e;
  const[y,m,d]=p;
  if(y<1900||y>9999)return f(5);
  const s=(Date.UTC(y,m-1,d)-E)/864e5;
  if(!(s>=61&&s<=2958465))return f(5);
  return s;
 },
 YEAR:a=>part(a,0),
 MONTH:a=>part(a,1),
 DAY:a=>part(a,2),
};
function Y(o,a,b){
 if(o==='&'){const s=S(a);if(er(s))return s;const t=S(b);return er(t)?t:s+t}
 if('<><=>='.includes(o)){
  if(er(a))return a;if(er(b))return b;
  const d=D(a,b);
  return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];
 }
 const x=N(a);if(er(x))return x;
 const y=N(b);if(er(y))return y;
 if(o==='/')return y===0?f(0):fin(x/y);
 if(x===0&&o==='^')return y===0?f(5):y<0?f(0):0;
 return fin({'+':x+y,'-':x-y,'*':x*y,'^':x**y}[o]);
}
const ev=n=>{
 const[k,a,b,c]=n;
 if(k===0)return a;
 if(k===1)return b?GT(a[0],a[1]):f(1);
 if(k===2)return f(3);
 if(k===3){if(a==='+')return ev(b);const x=N(ev(b));return er(x)?x:-x}
 if(k===4){const x=N(ev(a));return er(x)?x:x/100}
 if(k===5)return F[a]?F[a](b):f(3);
 return Y(a,ev(b),ev(c));
};
const wb=text=>{
 const cells=[],ord=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t');
  const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
  if(s[0]==='='){x.a=P(s.slice(1));x.q=RS;x.f=1;ord.push([ref,c,r])}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s!==''&&+s==s?+s:s;
  cells[r*32+c]=x;
 }
 GT=(c,r)=>{
  const x=cells[r*32+c];
  if(!x)return null;
  if(!x.f)return x.v;
  if(x.b)return f(6);
  if(x.q.some(q=>x.c>=q[0]&&x.c<=q[2]&&x.r>=q[1]&&x.r<=q[3]))return f(6);
  if(x.v===undefined){x.b=1;x.v=ev(x.a)??0;x.b=0}
  return x.v;
 };
 const fmt=v=>er(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
 return ord.map(([ref,c,r])=>ref+'\t'+fmt(GT(c,r))+'\n').join('');
};
for(const id of readdirSync(I).sort()){
 mkdirSync(U+'/'+id,{recursive:true});
 writeFileSync(U+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
