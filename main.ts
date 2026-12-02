import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const fl=Math.floor,M=Math,T='TRUE',F='FALSE',cc=s=>s.charCodeAt(0)-64,e=v=>v&&v.e!==undefined,N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const VD={e:'#DIV/0!'},VV={e:'#VALUE!'},VR={e:'#REF!'},VN={e:'#NAME?'},VA={e:'#N/A'},VU={e:'#NUM!'},VC={e:'#CIRC!'};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=(v,m)=>N(v)?v:v==null?0:e(v)?v:B(v)?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:VV;
const TS=v=>S(v)?v:v==null?'':e(v)?v:B(v)?v?T:F:''+(+v.toPrecision(15));
const TB=v=>B(v)?v:e(v)?v:v==null?false:N(v)?v!==0:(v=v.toUpperCase())==T?true:v==F?false:VV;
const fin=x=>isFinite(x)?x:VU;
const ord=(a,b)=>{if(a==null)a=N(b)?0:S(b)?'':false;if(b==null)b=N(a)?0:S(a)?'':false;const ra=N(a)?0:S(a)?1:2,rb=N(b)?0:S(b)?1:2;if(ra!=rb)return ra<rb?-1:1;if(ra==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}return a<b?-1:a>b?1:0;};
const parse=s=>{const t=[];let q,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(q=TOK.exec(s)))t.push(q);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,r=p]=x[3].replaceAll('$','').split(':').map(s=>[cc(s),+s.slice(1)]);return['g',{c1:M.min(p[0],r[0]),r1:M.min(p[1],r[1]),c2:M.max(p[0],r[0]),r2:M.max(p[1],r[1])},p===r];}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w==T?['l',true]:w==F?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
const y=cmp();i++;return y;};
const un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'=|<>|<|>|<=|>=');
return cmp();}
const days=(y,M,d)=>{y-=M<=2?1:0;const q=y/400|0,o=y-q*400;return q*146097+o*365+(o/4|0)-(o/100|0)+((153*(M+(M>2?-3:9))+2)/5|0)+d-1-719468;};
const civil=z=>{z+=719468;const q=z/146097|0,d=z-q*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=(5*y+2)/153|0,M=p+(p<10?3:-9);return[o+q*400+(M<=2?1:0),M,y-fl((153*p+2)/5)+1];};
const workbook=t=>{
const C=new Map,L=[];
for(const line of t.split('\n')){
if(!line)continue;
const i=line.indexOf('\t'),ref=line.slice(0,i),s=line.slice(i+1),c=cc(ref),r=+ref.slice(1),x={};
if(s[0]=='='){x.a=parse(s.slice(1));L.push(ref);}
else x.v=s[0]=="'"?s.slice(1):s==T?true:s==F?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);}
const V=new Set();
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;if(V.has(x))return VC;V.add(x);try{x.v=ev(x.a)??0;}finally{V.delete(x);}return x.v;};
const rt=n=>n[0]=='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o;};
const J=x=>{if(e(x))throw x;return x;};
const R=(a,i,j)=>a.length<i||a.length>j;
const ns=a=>{const o=[];for(const n of a){const q=rt(n);if(q){for(const v of co(q)){J(v);if(N(v))o.push(v);}}else o.push(J(TN(ev(n))));}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||typeof x!=typeof v)continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const W=v=>M.trunc(J(TN(v)));
const sd=(a,l)=>{if(R(a,1,2))return VV;const t=J(TS(ev(a[0])));const n=a.length==2?W(ev(a[1])):1;if(n<0)return VV;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(R(a,1,1))return VV;let n=J(TN(ev(a[0])));n=n|0;if(n<61||n>2958465)return VU;return civil(n-25569)[k];};
const ag=(a,f)=>f(ns(a));
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):VD),
MIN:a=>ag(a,x=>x.length?M.min(...x):0),
MAX:a=>ag(a,x=>x.length?M.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q){for(const v of co(q))if(N(v))n++;continue;}const v=ev(x);if(N(v))n++;else if(B(v)||S(v)&&!e(TN(v)))n++;}return n;},
IF:a=>{if(R(a,2,3))return VV;const c=J(TB(ev(a[0])));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(R(a,3,4))return VV;const v=J(ev(a[0]));if(v==null)return VA;const q=rt(a[1]);if(!q)return VV;const c=W(ev(a[2]));const ap=a.length==4?J(TB(ev(a[3]))):true;if(c<1)return VV;if(c>q.c2-q.c1+1)return VR;const k=lk(v,co({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);return k<0?VA:get(q.c1+c-1,q.r1+k);},
INDEX:a=>{if(R(a,2,3))return VV;const q=rt(a[0]);if(!q)return VV;let r=W(ev(a[1]));let c=1;if(a.length==3)c=W(ev(a[2]));else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return VV;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return VR;return get(q.c1+c-1,q.r1+r-1);},
MATCH:a=>{if(R(a,2,3))return VV;const v=J(ev(a[0]));if(v==null)return VA;const q=rt(a[1]);if(!q)return VV;let t=a.length==3?M.sign(W(ev(a[2]))):1;if(q.r1!=q.r2&&q.c1!=q.c2)return VA;const k=lk(v,co(q),t);return k<0?VA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rt(x);for(const v of q?co(q):[ev(x)])s+=J(TS(v));}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(R(a,1,1))return VV;return J(TS(ev(a[0]))).length;},
DATE:a=>{if(R(a,3,3))return VV;const p=[];for(const x of a)p.push(W(ev(x)));const[y,mo,d]=p;if(y<1900||y>9999)return VU;const t=y*12+mo-1,yy=t/12|0,s=days(yy,t-yy*12+1,1)+d-1+25569;return s<61||s>2958465?VU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(op,a,b)=>{if(op=='&'){const s=J(TS(a)),t=J(TS(b));return s+t;}if('=<>'.includes(op[0])){J(a);J(b);const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=J(TN(a)),y=J(TN(b));if(op=='/')return y==0?VD:fin(x/y);if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);if(x==0)return y<0?VD:y?0:VU;const p=M.pow(x,y);return p!=p?VU:fin(p);};
const ev=n=>{try{const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?get(n[1].c1,n[1].r1):VV;if(k=='m')return VN;if(k=='n'){if(n[1]=='+')return ev(n[2]);const x=J(TN(ev(n[2])));return -x||0;}if(k=='p'){const x=J(TN(ev(n[1])));return x/100;}if(k=='f'){const f=FN[n[1]];return f?f(n[2]):VN;}return bn(n[1],ev(n[2]),ev(n[3]));}catch(x){return x;}};
return L.map(ref=>{const c=cc(ref),v=get(c,+ref.slice(1));return ref+'\t'+(e(v)?v.e:S(v)?JSON.stringify(v):B(v)?v?T:F:v==null?'0':String(v))+'\n';}).join('');}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
