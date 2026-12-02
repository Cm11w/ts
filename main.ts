FS=process.getBuiltinModule('node:fs');
({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);
E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');[DIV,VAL,REF,NAM,NA,NUM,CIR]=E
isE=v=>E.includes(v);T=e=>{throw e};EP=-2209161600000;RE=/^\s*(\d+)\s*(%?)\s*$/
C=(v,m)=>{if(isE(v))T(v);if(m)return typeof v=='string'?v:v==null?'':v===!!v?v?'TRUE':'FALSE':v==0?'0':+v.toPrecision(15)+'';if(typeof v=='string'){x=v.match(RE);return x?x[1]/(x[2]?100:1):T(VAL)}return+v||0}
b=v=>v==null?false:v===+v?!!v:v===!!v?v:v=='TRUE'
K=(a,o,b2)=>{a??=0;b2??=0;x=a===+a?0:1;y=b2===+b2?0:1;c=x-y||(x?(a=a.toLowerCase())<(b2=b2.toLowerCase())?-1:a>b2?1:0:a<b2?-1:a>b2?1:0);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
B=(o,a,b2)=>{x=C(a,0);y=C(b2,0);z=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y==0?T(DIV):x/y:x==0?y==0?T(NUM):y<0?T(DIV):0:x<0&&y%1?T(NUM):x**y;return isFinite(z)?z:NUM}
PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
oe=t=>!PR[t]&&t!='('&&t!=','
tr=(ts,refs)=>{
let d=0,best=-1,bl=99;
for(let i=ts.length;i--;){const t=ts[i];if(t==')')d++;else if(t=='(')d--;else if(!d&&i&&PR[t]<bl&&oe(ts[i-1])){bl=PR[t];best=i}}
if(best>0){const o=ts[best],l=tr(ts.slice(0,best),refs),r=tr(ts.slice(best+1),refs);return o=='&'?`C(${l},1)+C(${r},1)`:bl==1?`K(${l},'${o}',${r})`:`B('${o}',${l},${r})`}
if(ts.at(-1)=='%')return`C(${tr(ts.slice(0,-1),refs)},0)/100`;
if(ts[0]=='-')return`-C(${tr(ts.slice(1),refs)},0)`;
const t=ts[0];
if(t=='(')return tr(ts.slice(1,-1),refs);
if(t[0]=='"'||t==+t)return t;
if(/\d/.test(t)){const q=t.split(':'),co=s=>[s.charCodeAt()-64,+s.slice(1)],r=[...co(q[0]),...co(q[1]||q[0])];refs.push(r);return q[1]?'['+r+']':`V(${r[0]},${r[1]})`}
if(ts[1]!='(')return t=='TRUE';
const A=[];let st=2;for(let i=2;i<ts.length-1;i++){const u=ts[i];if(u=='(')d++;else if(u==')')d--;else if(u==','&&!d){A.push(tr(ts.slice(st,i),refs));st=i+1}}
A.push(tr(ts.slice(st,-1),refs));
return t=='IF'?`(b(${A[0]})?${A[1]}:${A[2]})`:`CL('${t}',[${A}])`}
p=(s,refs)=>tr(s.replaceAll('$','').match(/"[^"]*"|[A-Z]\d+(?::[A-Z]\d+)?|[A-Z]+|\d+(\.\d+)?|<>|<=|>=|./g),refs)
fmt=v=>isE(v)?v:v===!!v?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':v+''
FN='SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' ')
V=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(x[8])return CIR;if(x[4]==null){try{x[4]=x[5]()}catch(e){x[4]=isE(e)?e:VAL}x[4]??=0}return x[4]}
each=(A,f)=>{for(const a of A)if(Array.isArray(a)){for(let r=a[1];r<=a[3];r++)for(let c=a[0];c<=a[2];c++)f(V(c,r),1)}else f(a,0)}
L=(v,q,t)=>{let f=-1,k=0;for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++,k++){const w=V(c,r),o=K(w,'=',v)?0:K(w,'<',v)?-1:1;if(!t&&o==0)return k;if(t?o<=0:o==0)f=k;else if(t)return f}return f}
dt=(A,k)=>{if(k<0)return A[0]<1900?T(NUM):(Date.UTC(A[0],A[1]-1,A[2])-EP)/864e5;d=new Date(EP+A[0]*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
FA=[,,,,A=>{n=0;each(A,(v,r)=>{if(r)n+=typeof v=='number';else try{C(v,0),n++}catch{}});return n},,
A=>{const q=A[1],c=A[2];if(c>q[2])T(REF);const k=L(A[0],[1,1,1,q[3]],A[3]==false?0:1);if(k<0)T(NA);return V(c,1+k)},
A=>{const q=A[0],r=A[1];if(r<1)T(VAL);if(r>q[3]-q[1]+1)T(REF);return V(q[0]+(A[2]??1)-1,q[1]+r-1)},
A=>{const k=L(A[0],A[1],A.length>2?0:1);if(k<0)T(NA);return k+1},
A=>{s='';each(A,v=>s+=C(v,1));return s},
A=>C(A[0],1).slice(0,A[1]??1),A=>C(A[0],1).slice(-(A[1]??1)),A=>C(A[0],1).length]
CL=(n,A)=>{const i=FN.indexOf(n);if(i<0)T(NAM);if(i>12)return dt(A,i-14);if(i<4){o=[];each(A,(v,r)=>{if(r){if(isE(v))T(v);typeof v=='number'&&o.push(v)}else o.push(C(v,0))});if(i>1)return(i==2?Math.min:Math.max)(...o);const s=o.reduce((s,x)=>s+x,0);return i?s/o.length:s}return FA[i](A)}
solve=text=>{at=[];fs=[];
for(const m of text.matchAll(/^([A-Z])(\d\d?)\t(.*)$/gm)){const c=m[1].charCodeAt()-64,r=+m[2],ct=m[3],cell=[c,r,m[1]+m[2],ct[0]=='=',,,[]];
if(cell[3]){fs.push(cell);try{cell[5]=Function('return '+p(ct.slice(1),cell[6]))}catch{cell[5]=()=>VAL}}else cell[4]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:+ct==ct?+ct:ct;
at[r*32+c]=cell}
fs.forEach((f,i)=>{st=[f];f[9]=i;while(st.length){w=st.pop();for(q of w[6])for(g of fs)if(g[0]>=q[0]&&g[0]<=q[2]&&g[1]>=q[1]&&g[1]<=q[3]){if(g==f){f[8]=1;st.length=0;break}if(g[9]!=i){g[9]=i;st.push(g)}}}});
return fs.map(x=>x[2]+'\t'+fmt(V(x[0],x[1]))+'\n').join('')}
for(id of FS.readdirSync(I)){FS.mkdirSync(O+'/'+id,{recursive:true});FS.writeFileSync(O+'/'+id+'/values.txt',solve(FS.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
