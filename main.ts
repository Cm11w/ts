import{readFileSync as rf,readdirSync as rd,mkdirSync as mk,writeFileSync as wf}from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env,ES='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),th=e=>{throw e},fin=x=>isFinite(x)?x:th(5),C=w=>w.charCodeAt(0)-64;
const N=v=>typeof v!='string'?v===null?0:+v:(x=>!v.trim()||x!=x?th(1):v.includes('%')?x/100:x)(+v.replace('%','')),T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),B=v=>typeof v!='string'?!!v:v=='TRUE'?true:v=='FALSE'?false:th(1),RK=v=>typeof v=='number'?0:typeof v=='string'?1:2,DF=[0,'',false],CS=(a,b)=>(a=a.toLowerCase?.()??a,b=b.toLowerCase?.()??b,(a>b)-(a<b));
let cells,ST;
const V=(c,r)=>{const k=r*32+c,e=cells[k];if(!e||!e.fn)return e?e.v:null;if(!e.d){ST.includes(k)&&th(6);ST.push(k);try{e.x=e.fn()}catch(z){e.e=z<7?z:1}ST.pop();e.d=1}return e.e!=null?th(e.e):e.x},RG=g=>g.r||(g.length?g:null),EV=g=>g.call?g():th(1),J=n=>N(EV(n))|0,W=g=>g[2]-g[0]+1,H=g=>g[3]-g[1]+1;
const FN='SUMAVERAGEMINMAXCOUNTCONCATIFLEFTRIGHTLENDATEYEARMONTHDAYVLOOKUPINDEXMATCH',cf=(nm,a)=>{
 const i=FN.indexOf(nm),[x,y,z,w]=a;i<0&&th(3);
 if(i<27){let s=0,n=0,mn=1/0,mx=-1/0,t='';const up=v=>{s+=v;n++;v<mn&&(mn=v);v>mx&&(mx=v)};for(const g of a){const r=RG(g);if(r){ST.some(k=>k%32>=r[0]&&k%32<=r[2]&&k/32>=r[1]&&k/32<r[3]+1)&&th(6);for(let q=0,w2=W(r);q<w2*H(r);q++)try{const v=V(r[0]+q%w2,r[1]+(q/w2|0));i==21?t+=T(v):typeof v=='number'&&up(v)}catch(e){if(i!=16)throw e}}else try{i==21?t+=T(EV(g)):i==16?((v=>v!==null&&(typeof v!='string'||(N(v),1))&&n++)(EV(g))):up(N(EV(g)))}catch(e){if(i!=16)throw e}}return i==21?t:i==0?fin(s):i==3?n?fin(s)/n:th(0):i==16?n:n?(i==10?mn:mx):0}
 if(i<41){if(i==27)return B(EV(x))?EV(y):EV(z);const s=T(EV(x)),n=y?J(y):1;return i==38?s.length:i==29?s.slice(0,n):s.slice(-n||s.length)}
 if(i<57){if(i==41){const s=Date.UTC(J(x),J(y)-1,J(z))/864e5+25569;return s<61||s>2958465?th(5):s}const d=new Date((J(x)-25569)*864e5);return i==45?d.getUTCFullYear():i==49?d.getUTCMonth()+1:d.getUTCDate()}
 if(i==64){const g=RG(x)||th(1),r=J(y),c=z?J(z):1;return r<1?th(1):r>H(g)||c>W(g)?th(2):V(g[0]+c-1,g[1]+r-1)}
 const v=EV(x),g=RG(y);v===null&&th(4);g||th(1);
 const tp=i==69?z?J(z):1:w?B(EV(w))?1:0:1,w2=i==69?W(g):1;let b=-1;
 for(let q=0;q<w2*H(g);q++){let u;try{u=V(g[0]+q%w2,g[1]+(q/w2|0))}catch(e){continue}if(typeof u!=typeof v)continue;const cm=CS(u,v);if(!tp&&!cm){b=q;break}if(tp){if(cm*tp<=0)b=q;else break}}
 b<0&&th(4);return i==69?b+1:J(z)>W(g)?th(2):V(g[0]+J(z)-1,g[1]+b);
};
let t,p;
const PR={'=':10,'<>':11,'<':12,'>':13,'<=':14,'>=':15,'&':20,'+':30,'-':30,'*':40,'/':40,'^':50},ex=min=>{let l=un();for(let o,pr;(pr=PR[o=t[p]]||0)>=min;){p++;const r=ex(pr+1),ll=l,oo=o;l=PR[oo]<20?()=>{let a=EV(ll),b=EV(r);a===null&&(a=DF[RK(b)]);b===null&&(b=DF[RK(a)]);const c=RK(a)-RK(b)||CS(a,b);return!!((211050>>((PR[oo]%10)*3+Math.sign(c)+1))&1)}:oo=='&'?()=>T(EV(ll))+T(EV(r)):()=>{const x=N(EV(ll)),y=N(EV(r));return fin(oo=='+'?x+y:oo=='-'?x-y:oo=='*'?x*y:oo=='/'?y?x/y:th(0):!x&&!y?th(5):!x&&y<0?th(0):x**y)}}return l},un=()=>{
 if(t[p]=='-'){p++;const g=un();return()=>-N(EV(g))}if(t[p]=='+')return p++,un();
 const k=t[p++];let f;
 if(k[0]=='"')f=()=>k.slice(1,-1);else if(+k==+k)f=()=>+k;else if(k=='('){f=ex(1);p++}
 else{const w=k.replace(/\$/g,'');if(t[p]=='('){const a=[];for(p++;t[p]!=')';){a.push(ex(1));t[p]==','&&p++}p++;f=()=>cf(w,a)}else{const r1=+w.slice(1);if(r1>0){const c1=C(w);f=()=>V(c1,r1);f.r=[c1,r1,c1,r1];if(t[p]==':'){p++;const w2=t[p++].replace(/\$/g,'');f=[c1,r1,C(w2),+w2.slice(1)]}}else f=w=='TRUE'?()=>true:w=='FALSE'?()=>false:()=>th(3)}}
 for(;t[p]=='%';){const g=f;f=()=>N(EV(g))/100;p++}
 return f;
};
for(const id of rd(IN)){const d=IN+'/'+id,e2=OUT+'/'+id;let tx;try{tx=rf(d+'/workbook.txt','utf8')}catch(e){continue}
 cells=[];ST=[];const F=[];
 for(const ln of tx.trim().split('\n')){const[ref,ct]=ln.split('\t'),k=(+ref.slice(1))*32+C(ref);cells[k]=ct[0]=='='?(F.push(k),{fn:(t=ct.slice(1).match(/"[^"]*"|[\d.]+|\$?[A-Z]+\$?\d*|<=|>=|<>|./g),p=0,ex(1)),ref}):{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:isNaN(ct)?ct:+ct}}
 let o='';
 for(const k of F){let s;try{const v=V(k%32,k/32|0);s=v===null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v}catch(e){s=ES[e]}o+=cells[k].ref+'\t'+s+'\n'}
 mk(e2,{recursive:true});wf(e2+'/values.txt',o)}
