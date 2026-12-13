const $=s=>document.querySelector(s), key='physics0625-v1'
let s=JSON.parse(localStorage.getItem(key)||'null')||{mn:false,done:{},scores:{},errors:{},history:[]}
let page=0,topic=0,id=null,review=null,result=null
const save=()=>localStorage.setItem(key,JSON.stringify(s))
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const tr=x=>{let [a,b]=x.split('|');return a+(s.mn&&b?'<span lang=mn class=mn>'+b+'</span>':'')}
const btn=(label,action,cls='',disabled=false)=>'<button class="'+cls+'" onclick="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
const list=t=>rows.map((r,i)=>i).filter(i=>rows[i].t===t)
const num=n=>String(n).padStart(2,'0')
const names=['Formulas|Томьёо','Lessons|Хичээл','Practice|Дасгал','Exams|Шалгалт','Review|Давтлага']
const icons=['M4 4h16M4 10h16M4 16h6M14 14l6 6m0-6-6 6','M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14','M4 16L16 4l4 4L8 20H4zM14 6l4 4','M9 4H4v17h16V4h-5M9 2h6v5H9zM8 14l3 3 5-6','M4 10a8 8 0 1 1 1 7M4 4v6h6M12 8v5l3 2']
const hero=(label,title,desc)=>`<div class=hero><svg viewBox="0 0 340 190" fill=none><defs><pattern id=g width=22 height=22 patternUnits=userSpaceOnUse><path d="M22 0H0V22" stroke="#a1e5d9" opacity=".17"/></pattern><radialGradient id=ball cx=".32" cy=".26" r=".74"><stop stop-color="#ffebae"/><stop offset="1" stop-color="#ed9146"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><g transform="translate(170 95) rotate(-23)" stroke="#85e9d8"><ellipse rx="145" ry="55"/><ellipse rx="104" ry="85" opacity=".4"/><ellipse rx="135" ry="44" transform="rotate(60)" stroke-dasharray="4 5"/><circle r="33" fill="url(#ball)" stroke="none"/><circle cx="115" cy="-33" r="9" fill="#90f3db"/><circle cx="-105" cy="38" r="6" fill="#fff"/></g></svg><div><span class=tag>${label}</span><h1>${tr(title)}</h1><p>${tr(desc)}</p></div></div>`
function go(p,i=null){openReason=false;if(p===0)sheet=true;page=p;id=i;review=result=null;if(i!==null)topic=rows[i].t;render();scrollTo(0,0)}
function render(){
let n=Object.keys(s.done).length
$('nav').innerHTML=names.map((v,i)=>btn('<svg width=21 height=21 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.7 stroke-linejoin=round stroke-linecap=round><path d="'+icons[i]+'"/></svg>'+tr(v),'go('+i+')',i===page?'active':'')).join('')
$('footer').innerHTML=tr('Course progress|Хичээлийн явц')+'<progress max="'+rows.length+'" value="'+n+'"></progress>'+n+' / '+rows.length
$('header').innerHTML='<span>Physics &nbsp; / &nbsp; '+n+' of '+rows.length+' lessons</span>'+btn((s.mn?'✓ ':'')+'МН · Монгол тайлбар','s.mn=!s.mn;save();render()',s.mn?'on':'')
$('article').innerHTML=page===4?errors():page===3&&result?report():page===3&&s.test?paper():page===3?exams():page===1&&id!==null?lesson():browse()
tick()
}
function browse(){
let items=list(topic),p=page
if(!p&&sheet)return summarySheet()
return (p?'':btn(tr('← All formulas|← Бүх томьёо'),'go(0)','link'))+hero('0625 &nbsp; / &nbsp; EXTENDED &nbsp; • &nbsp; 2026–2028',['Formula sheets|Томьёоны хураамж','Theory lessons|Онолын хичээл','Topic practice|Сэдвийн дасгал'][p],['Choose a topic, then open a worked example.|Бүлгээ сонгоод бодолттой жишээг нээнэ үү.','Study the idea, work through an example and test yourself.|Онолоо уншиж, жишээ бодоод өөрийгөө шалгаарай.','Score 80% to unlock the next stage.|80% авбал дараагийн шат нээгдэнэ.'][p])+
'<div class=tabs>'+topics.map((v,i)=>btn(tr(v),'topic='+i+';render()',i===topic?'on':'')).join('')+'</div><div class=bar><h2>'+num(topic+1)+' &nbsp; '+tr(topics[topic])+'</h2>'+(p===0?btn('Print / PDF','print()'):'')+'</div>'+
(p===2?stages(): '<div class=grid>'+items.map((i,j)=>{let r=rows[i];return '<section class=card><div class=bar><span class=tag>'+num(topic+1)+' . '+num(j+1)+'</span><small>'+(s.done[i]?'✓ Complete':'')+'</small></div><h3>'+tr(r.title)+'</h3>'+(p?'<p>'+tr(r.idea)+'</p>':'<div class=formula>'+r.f+'</div><p class=muted>'+tr(r.symbols)+'</p>')+btn(tr(p?'Open lesson →|Хичээл нээх →':'Worked example →|Жишээ бодлого →'),'go(1,'+i+')','link')+'</section>'}).join('')+'</div>')
}
function lesson(){
let r=rows[id],q=make(id,1,12)
return btn('← '+tr(topics[topic]),'go(1)','link')+'<section class=card><h1>'+tr(r.title)+'</h1><div class=formula>'+r.f+'</div><p class=muted>'+tr(r.symbols)+'</p><p>'+tr(r.idea)+'</p>'+explainLesson(id)+'<h3>'+tr('Worked example|Бодолттой жишээ')+'</h3>'+promptText(q)+'<div class=good>'+solution(q)+'</div><h3>'+tr('Check yourself|Өөрийгөө шалга')+'</h3>'+tr(r.q)+'<details><summary>'+tr('Show answer|Хариу харах')+'</summary>'+tr(r.options[0])+'</details></section><div class=bar>'+btn(tr('Practise topic|Бүлгийн дасгал'),'go(2)')+btn(tr('Complete & continue →|Дуусгаад үргэлжлүүлэх →'),'s.done[id]=true;save();go('+(id+1===rows.length?'2':'1,'+(id+1))+')','on')+'</div>'
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const fmt=v=>+v.toFixed(5)
function make(i,k,x=8+Math.floor(Math.random()*8)*4){

let r=rows[i],v=Function('x','return '+r.calc)(x)
if(k===2&&r.calc==='1.5')return {...make(i,1,x),custom:true,k,answer:fmt(x/150)}
return {i,k,x,v,answer:k===0?0:k===1?fmt(v):x,order:shuffle([0,1,2])}
}
function promptText(q){
if(q.problem)return tr(q.problem.replaceAll('@',q.x))
let r=rows[q.i]
if(!q.k)return tr(r.q)
if(q.custom)return tr('Light enters glass from air. n = 1.5 and sin i = '+q.x+'/100. Find sin r.|Агаараас шил рүү тусахад n = 1.5, sin i = '+q.x+'/100 бол sin r-г ол.')
let missing=q.k===2
return (missing?tr('Use the given result to solve for □ only.|Өгсөн үр дүнгээс зөвхөн □ тоог ол.'):'')+tr(r.problem.replaceAll('@',missing?'□':q.x))+(missing?'<div class=good>'+tr('Reverse problem. The result is '+fmt(q.v)+' '+r.unit+'. Find the missing number □.|Урвуу бодлого. Үр дүн '+fmt(q.v)+' '+r.unit+' бол □ тоог ол.')+'</div>':'')
}
function solution(q){
if(q.problem)return tr(q.why)+'<br><b>'+q.work.replaceAll('@',q.x)+' ≈ '+q.answer+' '+q.unit+'</b>'
let r=rows[q.i]
return (!q.k?'<b>'+tr(r.options[0])+'</b>':q.custom?'sin r = ('+q.x+'/100) ÷ 1.5 ≈ '+q.answer:'<b>'+r.f+'</b><br>'+r.work.replaceAll('@',q.x)+' ≈ '+fmt(q.v)+' '+r.unit+(q.k===2?' &nbsp; → &nbsp; □ = '+q.x:''))+((page===1)?'':'<p>'+tr(r.idea)+'</p>')
}
const stagesNames=['Knowledge|Мэдлэг','Application|Хэрэглээ','Analysis · reverse problems|Шинжилгээ · урвуу бодлого']
function stages(){
let due=Object.values(s.errors).some(e=>rows[e.q.i].t===topic&&e.due<=Date.now())
if(s.test)return btn(tr('Resume current test|Сорилоо үргэлжлүүлэх'),'go(3)','on')
return (due?btn(tr('Review due mistakes first →|Эхлээд алдаагаа давтана уу →'),'go(4)','on'):'')+stagesNames.map((v,k)=>'<section class="card bar"><b>'+ (k+1)+' · '+tr(v)+'</b><span>'+(s.scores[topic+'-'+k]??0)+'%</span>'+btn(tr('Start|Эхлэх'),'start('+k+')','on',due||k>0&&!(s.scores[topic+'-'+(k-1)]>=80))+'</section>').join('')
}
function exams(){return hero('EXAM ROOM','Timed practice|Хугацаатай сорил','Original short tests. Results are for practice only.|Бэлтгэлд зориулсан албан бус богино сорил.')+'<div class=grid>'+['Mixed · 21 questions · 30 min|Холимог · 21 асуулт · 30 мин','Theory · 14 calculations · 25 min|Онол · 14 тооцоо · 25 мин','Practical · 6 questions · 12 min|Туршилт · 6 асуулт · 12 мин'].map((a,i)=>'<div class=card><h3>'+tr(a)+'</h3>'+btn(tr('Start test →|Сорил эхлэх →'),'start('+(i+3)+')','on')+'</div>').join('')+'</div>'+catalogue()+'<section class=card><h2>'+tr('Extended exam guide|Шалгалтын заавар')+'</h2>'+tr('Paper 2 • 40 multiple-choice questions, 45 min (30%). Eliminate choices with incorrect units.|2-р шалгалт • 40 сонгох асуулт, 45 мин (30%). Нэгж нь тохирохгүй сонголтыг хас.')+'<p>'+tr('Paper 4 • Theory, 80 marks, 75 min (50%). Write the equation, substitute in consistent units and round only at the end.|4-р шалгалт • Онол, 80 оноо, 75 мин (50%). Томьёогоо бичиж нэгжийг ижил системд шилжүүлэн орлуулж, эцэст нь тоймло.')+'</p>'+tr('Choose Paper 5 practical, 75 min, or Paper 6 alternative to practical, 60 min. Each carries 40 marks (20%). Explain what you vary, measure and keep constant.|5-р шалгалт буюу 75 минутын туршилт эсвэл 6-р шалгалт буюу 60 минутын туршилтын бичгийн хувилбарыг сонгоно. Тус бүр 40 оноо (20%). Юуг өөрчилж, хэмжиж, тогтмол байлгахаа тайлбарла.')+'<p><a href="https://www.cambridgeinternational.org/Images/697209-2026-2028-syllabus.pdf">Cambridge 0625 syllabus ↗</a></p></section>'+s.history.map(h=>'<p>'+h+'</p>').join('')}
function start(k){
let qs=k>=6?pack(k-6):k<3?shuffle(list(topic)).map(i=>make(i,k)):shuffle(topics.flatMap((_,t)=>k===5?t===6?list(t).flatMap(i=>[make(i,0),make(i,1)]):[]:shuffle(list(t)).slice(0,k===3?3:2).map((i,j)=>make(i,k===3?j:j+1))))
s.test={qs,k,topic,mock:k>=3,a:{},end:k>=3?Date.now()+([30,25,12][k-3]??15)*60000:null};save();go(3)
}
function field(q,j,a){
let r=rows[q.i]
return '<section class=card><div class=tag>Q '+num(j+1)+'</div><h3>'+promptText(q)+'</h3>'+(q.k?'<input aria-label="Answer" type=number step=any inputmode=decimal value="'+esc(a)+'" oninput="answer('+j+',this.value)"> '+(q.k===1?(q.unit??r.unit):'□'):q.order.map((o,i)=>btn('ABC'[i]+' &nbsp; '+tr(r.options[o]),'answer('+j+','+o+');render()','choice '+(a===o?'on':''))).join(''))+'</section>'
}
function answer(j,v){if(page===4){review.a=v;return}s.test.a[j]=v;save()}
function paper(){
let t=s.test
return '<div class="clock bar"><b>'+tr(t.mock?'Exam practice|Шалгалтын сорил':stagesNames[t.k])+' · '+t.qs.length+'</b><span id=time></span></div><p>'+tr('Enter numbers only, to at least 3 significant figures where needed. Each item earns one mark. Blank answers score zero.|Зөвхөн тоо оруулна. Шаардлагатай бол дор хаяж 3 утгат цифрээр тоймло. Асуулт бүр нэг оноо. Хоосон хариулт тэг оноо.')+'</p>'+t.qs.map((q,j)=>field(q,j,t.a[j])).join('')+btn(tr('Submit & see solutions|Дуусгаж бодолт харах'),'finish()','on')
}
function tick(){
let end=s.test?.end
if(!end)return
let left=Math.ceil((end-Date.now())/1000)
if(left<=0){finish();return}
if($('#time'))$('#time').textContent=Math.floor(left/60)+':'+num(left%60)
}
function correct(q,a){return q.k?a!=null&&String(a).trim()!==''&&(Number(a)===q.answer||Number(a)===+q.answer.toPrecision(3)||Math.abs(Number(a)-q.answer)<Math.abs(q.answer)*0.0005):q.answer===a}
function finish(){
let t=s.test;if(!t)return
let count=0
t.qs.forEach((q,j)=>{if(correct(q,t.a[j]))count++;else{let k=q.extra!=null?'extra-'+q.extra:q.i+'-'+q.k;s.errors[k]={q,due:Date.now(),streak:0,note:s.errors[k]?.note||''}}})
t.score=Math.round(100*count/t.qs.length)
let key=t.topic+'-'+t.k
if(t.k>=6){s.best??={};s.best[t.k-6]=Math.max(s.best[t.k-6]||0,t.score)}
if(!t.mock)s.scores[key]=Math.max(s.scores[key]||0,t.score)
t.summary=new Date().toLocaleDateString()+' · '+(t.k>=6?'Set '+num(t.k-5):t.mock?['Mixed','Theory','Practical'][t.k-3]:topics[t.topic].split('|')[0]+' / '+(t.k+1))+' · '+count+' / '+t.qs.length+' · '+t.score+'%'
s.history.unshift(t.summary);s.history=s.history.slice(0,30);s.test=null;save();result=t;topic=t.topic;page=3;review=null;render();scrollTo(0,0)
}
function report(){
let t=result
return '<h2>'+t.summary+'</h2><div class=tabs>'+btn(tr('Review errors|Алдаагаа давтах'),'go(4)','on')+btn(tr('Continue|Үргэлжлүүлэх'),'go('+(t.mock?3:2)+')')+'</div>'+t.qs.map((q,j)=>{let a=t.a[j],ok=correct(q,a);return '<section class=card><h3>'+(j+1)+'. '+promptText(q)+'</h3><div class='+(ok?'good':'bad')+'>'+(ok?'✓ ':'✗ ')+tr('Your answer|Таны хариу')+' · '+(a==null||a===''?'—':q.k?esc(a):tr(rows[q.i].options[a]))+'</div>'+solution(q)+'</section>'}).join('')
}
function errors(){
let html='<h2>'+tr('Mistake notebook|Алдааны дэвтэр')+'</h2><p>'+tr('Correct the mistake now, then revisit it after 1, 3 and 7 days. Four consecutive correct answers retire the question.|Алдаагаа одоо засаад 1, 3, 7 хоногийн зайтай давтана. Дараалан дөрөв зөв хариулбал жагсаалтаас хасна.')+'</p>'
if(review){
let e=s.errors[review.key]
return html+(review.feedback?'<section class=card>'+review.feedback+solution(review.q)+'</section>'+btn(tr('Back to list|Жагсаалт руу буцах'),'go(4)'):field(e.q,0,review.a)+btn(tr('Check|Шалгах'),'check()','on'))
}
return html+(Object.entries(s.errors).map(([k,e])=>'<section class=card><h3>'+tr(rows[e.q.i].title)+' · '+e.streak+'/4</h3><p>'+tr(stagesNames[e.q.k])+'</p><label>'+tr('Why did I miss it? My rule for next time|Алдсан шалтгаан, дараа баримтлах дүрэм')+'<textarea oninput="s.errors[\''+k+'\'].note=this.value;save()">'+esc(e.note)+'</textarea></label>'+(e.due<=Date.now()?btn(tr('Retry|Дахин бодох'),"review={key:'"+k+"'};render();scrollTo(0,0)",'on'):new Date(e.due).toLocaleString())+'</section>').join('')||'<section class=card>'+tr('No mistakes to review.|Давтах алдаа алга.')+'</section>')
}
function check(){
let e=s.errors[review.key],ok=correct(e.q,review.a)
review.q=e.q;review.feedback=ok?'<h3>✓ '+tr('Correct|Зөв')+'</h3>':'<h3>✗ '+tr('Try again|Дахин оролдоорой')+'</h3>'
e.streak=ok?e.streak+1:0
if(e.streak===4)delete s.errors[review.key]
else {e.due=Date.now()+[0,1,3,7][e.streak]*86400000;if(ok)e.q=e.q.extra!=null?extra(e.q.extra,10+Math.floor(Math.random()*20)):make(e.q.i,e.q.k)}
save();render()
}
render();setInterval(tick,1000)
if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')




