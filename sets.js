// Each challenge includes its own worked calculation and bilingual reasoning.
const extras=`0~Travel|Аялал~A bus travels 2 km in @ minutes including stops. Average speed?|Автобус зогсолтоо оруулаад @ минутад 2 км явсан. Дундаж хурдыг ол.~km/h~2 × 60 / @~120/x~Convert minutes to hours.|Минутыг цагт шилжүүл.
1~Graphs|График~A car accelerates uniformly from rest to @ m/s in 6 s. Distance?|Машин тайван байснаа жигд хурдсаж 6 секундэд @ м/с хүрэв. Замыг ол.~m~6 × @ / 2~3*x~Use the triangular area under the speed graph.|Хурдны графикийн доорх гурвалжны талбайг ол.
2~Materials|Материал~A block of density 2.7 g/cm³ has volume @ cm³. Mass?|2.7 г/см³ нягттай биетийн эзлэхүүн @ см³. Массыг ол.~g~2.7 × @~2.7*x~Multiply density by volume.|Нягтыг эзлэхүүнээр үржүүл.
4~Balance|Тэнцвэр~A @ N load acts 30 cm left of a pivot. What downward force 20 cm right balances it on a weightless beam?|Жингүй хөшүүргийн тулгуураас зүүн тийш 30 см зайд @ Н ачаа байна. Баруун тийш 20 см зайд доош ямар хүч өгвөл тэнцэх вэ?~N~@ × 30 / 20~1.5*x~Equate opposite moments.|Эсрэг чиглэлийн моментуудыг тэнцүүл.
5~Collisions|Мөргөлдөөн~A 0.2 kg ball stops from @ m/s in 0.05 s. Mean net force magnitude?|0.2 кг бөмбөг @ м/с хурднаас 0.05 секундэд зогсов. Нийлбэр хүчний дундаж хэмжээг ол.~N~0.2 × @ / 0.05~4*x~Divide the change in momentum by time.|Импульсийн өөрчлөлтийн хэмжээг хугацаанд хуваа.
6~Lifting|Өргөлт~Lift 5 kg through @ m with g = 9.8 N/kg. Gain in potential energy?|5 кг ачааг @ м өргөв. g = 9.8 Н/кг бол потенциал энергийн өсөлтийг ол.~J~5 × 9.8 × @~49*x~Multiply weight by vertical rise.|Хүндийн хүчийг босоо шилжилтээр үржүүл.
8~Diving|Усанд шумбах~At @ m depth in water of density 1000 kg/m³, find pressure above atmospheric. Use g = 10 N/kg.|1000 кг/м³ нягттай усанд @ м гүнд атмосферийн даралтаас илүү гарах даралтыг ол. g = 10 Н/кг.~kPa~1000 × 10 × @ / 1000~10*x~Convert pascals to kilopascals.|Паскалийг килопаскальд шилжүүл.
11~Heating|Халаалт~A 500 W heater runs for @ s. All energy heats 0.5 kg of water, c = 4200 J/(kg °C). Temperature rise?|500 Вт халаагуур @ секунд ажиллав. Бүх энерги 0.5 кг усанд очно. c = 4200 Ж/(кг °C). Температур хэдээр өсөх вэ?~°C~500 × @ / (0.5 × 4200)~500*x/2100~Equate Pt and mcΔT.|Pt ба mcΔT-г тэнцүүл.
10~Compression|Шахалт~A sealed gas at 100 kPa occupies @ L. At constant temperature pressure rises to 250 kPa. Final volume?|Битүү хий 100 кПа даралтад @ л эзэлнэ. Температур тогтмол, даралт 250 кПа боллоо. Эзлэхүүнийг ол.~L~100 × @ / 250~0.4*x~Keep the pressure–volume product constant.|Даралт ба эзлэхүүний үржвэр тогтмол.
14~Ripples|Усны долгион~@ crests pass per second. Six consecutive crests span 2 m from first to last. Wave speed?|Секундэд @ оргил өнгөрнө. Дараалсан зургаан оргилын эхнийхээс сүүлийнх хүртэл 2 м. Хурдыг ол.~m/s~@ × 2 / 5~0.4*x~Six crests span five wavelengths.|Зургаан оргилын хооронд таван долгионы урт бий.
15~Sonar|Сонар~A pulse returns after @ ms at 1500 m/s. Water depth?|1500 м/с хурдтай дохио @ миллисекундэд буцаж ирэв. Усны гүнийг ол.~m~1500 × @ / 2000~0.75*x~Convert milliseconds and halve the round trip.|Миллисекундыг секунд болгож нийт замыг хоёрт хуваа.
16~Mirrors|Толь~A ray makes @° with a flat mirror surface. Reflection angle from normal?|Цацраг хавтгай толины гадаргуутай @° үүсгэнэ. Нормалиас хэмжсэн ойлтын өнцгийг ол.~°~90 − @~90-x~Incidence and reflection are measured from the normal.|Тусгал ба ойлтын өнцгийг нормалиас хэмжинэ.
19~Batteries|Зай~A battery transfers @ C through 6 V. Energy transferred?|6 В хүчдэлд @ Кл цэнэг шилжихэд дамжсан энергийг ол.~J~6 × @~6*x~Each coulomb transfers six joules.|Кулон тутамд зургаан жоуль шилжинэ.
21~Networks|Хэлхээ~A 3 Ω resistor and 6 Ω resistor in parallel have @ V across them. Total current?|Зэрэгцээ холбосон 3 Ом ба 6 Ом эсэргүүцлүүдэд @ В өгсөн. Нийт гүйдлийг ол.~A~@ / 3 + @ / 6~x/2~Add the branch currents.|Салааны гүйдлүүдийг нэм.
22~Energy bills|Эрчим хүч~A 1.5 kW heater runs @ minutes a day for 4 days. Energy used?|1.5 кВт халаагч өдөрт @ минут, 4 өдөр ажиллав. Энергийн хэрэглээг ол.~kWh~1.5 × @ × 4 / 60~x/10~Use total operating hours.|Нийт ажилласан хугацааг цагаар ав.
23~Power grid|Цахилгаан сүлжээ~An ideal transformer supplies @ A at 12 V from 240 V. Primary current?|Идеал трансформатор 240 В-оос 12 В гаргаж @ А өгнө. Анхдагчийн гүйдлийг ол.~A~12 × @ / 240~x/20~Input and output power are equal.|Оролт, гаралтын чадал тэнцүү.
27~Decay|Задрал~Background is 4 counts/s. Initial total is @ counts/s. Expected total after one half-life?|Дэвсгэр секундэд 4, эхний нийт тоо секундэд @ импульс. Нэг хагас задралын үеийн дараах нийт хурдыг ол.~s⁻¹~(@ − 4) / 2 + 4~x/2+2~Only the source rate halves.|Зөвхөн үүсгүүрийн хурд хагас болно.
29~Starlight|Оддын гэрэл~A star lies @ light-years away. How long does its light take to reach us in months? Use 12 months per year.|Од @ гэрлийн жилийн зайд байна. Гэрэл нь хэдэн сард ирэх вэ? Жилийг 12 сараар тооц.~months~@ × 12~12*x~One light-year takes light one year to cross.|Гэрэл нэг гэрлийн жилийг нэг жилд туулна.
31~Pendulum|Дүүжин~A pendulum completes @ cycles in 40 s. Frequency?|Дүүжин 40 секундэд @ бүтэн хэлбэлзэв. Давтамжийг ол.~Hz~@ / 40~x/40~Count cycles per second.|Нэг секундэд ногдох хэлбэлзлийг ол.
33~Uncertainty|Эргэлзээ~A length is @ cm with absolute uncertainty 0.2 cm. Percentage uncertainty?|Урт @ см, абсолют эргэлзээ 0.2 см. Харьцангуй эргэлзээг хувиар ол.~%~0.2 × 100 / @~20/x~Divide uncertainty by the reading before converting to percent.|Эргэлзээг хэмжсэн утгад хуваагаад хувьд шилжүүл.`.split('\n').map(line=>line.split('~'))
function extra(j,x){
 const [i,,problem,unit,work,calc,why]=extras[j]
 return {i:+i,k:1,extra:j,x,problem,unit,work,why,answer:fmt(Function('x','return '+calc)(x))}
}
function pack(n){
 const qs=[0,3,8,14].map((d,j)=>extra((n+d)%20,10+n+j*2))
 const mc=(n*7)%34;qs.push(make(mc,0))
 const pool=rows.map((_,i)=>i).filter(i=>!qs.some(q=>q.i===i))
 for(let j=0;j<5;j++){
 const i=pool.splice((n*11+j*7)%pool.length,1)[0]
 qs.push(make(i,[1,2,1,2,1][j],8+n))
 }
 return qs
}
function catalogue(){
return '<h2>'+tr('20 challenge sets|20 багц сорил')+'</h2><p>'+tr('10 questions · 15 minutes each. Each set opens with the named topic and mixes other chapters.|Тус бүр 10 асуулт, 15 минут. Эхний асуултын сэдвээр нэрлэсэн холимог сорилууд.')+'</p><div class="grid packs">'+extras.map((e,i)=>btn(num(i+1)+' · '+tr(e[1])+(s.best?.[i]!=null?' ✓ '+s.best[i]+'%':''),'start('+(6+i)+')')).join('')+'</div>'
}
let sheet=true
function summarySheet(){
return '<div class="bar sheethead"><b>'+ (s.mn?'34 томьёоны бүлэг':'34 formula groups')+'</b>'+btn(s.mn?'Дэлгэрэнгүй':'By topic','sheet=false;render()')+btn('PDF','print()')+'</div><div class=sheet>'+rows.map((r,i)=>btn('<small>'+num(i+1)+' '+r.title.split('|')[s.mn?1:0]+'</small><strong>'+r.f.replaceAll(' ','').replace('1/Rₚ=1/R₁+1/R₂','Rₚ=R₁R₂/(R₁+R₂)').replace('α→ΔA=−4·ΔZ=−2·','α:ΔA=−4,ΔZ=−2 · ').replace('gradient','slope')+'</strong>','go(1,'+i+')','c'+r.t)).join('')+'</div><p class=muted>'+(s.mn?'Томьёо дээр дарж тайлбар болон жишээг нээнэ.':'Tap a formula for units and a worked example.')+'</p>'
}


