const reasoning = `
You walk 60 m to a shop in 30 s, wait 30 s, then walk home in 60 s.|Чи дэлгүүр хүртэл 60 м замыг 30 секундэд алхаж, 30 секунд хүлээгээд 60 секундэд гэртээ буцжээ.
Imagine spreading all 120 m evenly over the 120 s trip. Each second gets 1 m. This is why average speed uses total distance divided by total time. The stop adds time without adding distance.|Нийт 120 м замыг аяллын 120 секундэд жигд хуваариллаа гэж төсөөлье. Секунд бүрд 1 м ногдоно. Иймээс дундаж хурд 120 ÷ 120 = 1 м/с. Хүлээсэн 30 секундэд зам нэмэгдээгүй ч хугацаа өнгөрсөн.
Why is average velocity zero?|Харин дундаж вектор хурд яагаад тэг вэ?
You finish where you started. Displacement is 60 − 60 = 0 m, even though distance is 120 m.|Эхэлсэн цэгтээ буцаж ирсэн учраас шилжилт 60 − 60 = 0 м. Явсан зам 120 м хэвээр.

A bicycle speeds up from 2 to 8 m/s in 3 s. Its speedometer reads 2, 4, 6, 8 at successive seconds on a straight road.|Дугуй шулуун замаар явахад секунд тутмын хурдны заалт 2, 4, 6, 8 м/с байв.
There are three time intervals between four readings. The gain is 8 − 2 = 6 m/s. Dividing by 3 s gives 2 m/s each second, written 2 m/s². This is the slope of the velocity–time graph.|Дөрвөн заалтын хооронд гурван завсар бий. Хурдны өсөлт 8 − 2 = 6 м/с. Үүнийг 3 секундэд хуваавал секунд тутамд 2 м/с-ээр нэмэгджээ. Үүнийг 2 м/с² гэж бичнэ. Энэ нь хурд–хугацааны графикийн налуу.
What if the readings run backwards?|Заалтууд урвуу дарааллаар гарвал яах вэ?
(2 − 8) / 3 = −2 m/s². The bicycle still moves forward while slowing down.|(2 − 8) / 3 = −2 м/с². Хурдатгал сөрөг ч дугуй урагшаа явсаар, хурд нь буурна.

A 54 g metal block occupies 20 cm³. Cut it into two equal pieces.|54 г масстай, 20 см³ эзлэхүүнтэй жигд металл биетийг тэнцүү хоёр хуваая.
Each cubic centimetre contains 54 / 20 = 2.7 g on average. Each half has 27 g in 10 cm³, so 27 / 10 gives the same 2.7 g/cm³. The ratio measures how much mass fits into one unit of volume.|Нэг см³ тутамд дунджаар 54 ÷ 20 = 2.7 г ногдоно. Хагас бүр 27 г масстай, 10 см³ эзлэхүүнтэй тул 27 ÷ 10 = 2.7 г/см³ хэвээр. Иймээс нягт нь тухайн материалын нэгж эзлэхүүнд ногдох масс юм.
What if you read the original volume as 22 cm³?|Анхны эзлэхүүнийг 22 см³ гэж буруу уншвал яах вэ?
54 / 22 ≈ 2.45 g/cm³. Overestimating the denominator makes the density too small.|54 ÷ 22 ≈ 2.45 г/см³. Хуваарийг ихэсгэж авсан тул нягт бага гарна.

Push a 2 kg toy cart with 8 N while friction pulls back with 2 N.|2 кг тоглоомон тэргийг 8 Н хүчээр түлхэхэд үрэлт 2 Н хүчээр эсэргүүцнэ.
The opposing forces leave 8 − 2 = 6 N forward. Newton’s second law for fixed mass gives a = F / m = 3 m/s². One way to test the law is to keep the net pull fixed and double the cart’s mass. The measured acceleration should halve.|Хоёр хүч эсрэг чиглэлтэй тул урагш 8 − 2 = 6 Н үлдэнэ. Масс тогтмол үед Ньютоны II хуулиас a = F / m = 3 м/с². Хуулийг шалгахын тулд нийлбэр хүчийг хэвээр байлгаад тэргийг хоёр дахин хүнд болгоно. Хэмжсэн хурдатгал хоёр дахин багасах ёстой.
What if friction exactly balances the push?|Үрэлт түлхэх хүчтэй яг тэнцвэл яах вэ?
The net force and acceleration vanish. A moving cart keeps its current velocity as long as the forces stay balanced.|Нийлбэр хүч, хурдатгал хоёулаа тэг болно. Хүчнүүд тэнцвэртэй хэвээр байвал явж байсан тэрэг хурд, чиглэлээ хадгална.

A door turns easily when you push near its handle. Try the same gentle push near its hinges.|Хаалгыг бариулын орчим түлхэхэд амархан нээгддэг. Нугасны ойролцоо ижил хүчээр зөөлөн түлхэж үзээрэй.
For the same small rotation the handle travels farther. Work equals force times distance along the push. A 10 N push at 0.8 m produces 8 N m of turning moment. At 0.2 m it takes 40 N to match it, assuming perpendicular pushes.|Хаалга ижил бага өнцгөөр эргэхэд бариул нь нугасанд ойр цэгээс хол явна. Ажил нь хүч ба хүчний дагуух замын үржвэр. Эгц түлхэхэд 0.8 м зайд 10 Н хүч 8 Н·м момент үүсгэнэ. 0.2 м зайд ижил момент үүсгэхэд 8 ÷ 0.2 = 40 Н хэрэгтэй.
Why does pushing straight towards the hinge fail?|Нугас руу чиглүүлж түлхэхэд яагаад эргэхгүй вэ?
The force line passes through the pivot. Its perpendicular distance is zero, so Fd = 0.|Хүчний үйлчлэх шулуун эргэлтийн тэнхлэгийг дайрна. Перпендикуляр зай тэг тул Fd = 0.

Catch a 0.2 kg ball moving horizontally at 5 m/s. Moving your hands back lets the ball stop more gradually.|5 м/с хурдтай хэвтээ нисэж буй 0.2 кг бөмбөгийг барихдаа гараа дагуулан хойш татвал бөмбөг аажмаар зогсоно.
The horizontal momentum changes from 1 to 0 kg m/s. For constant mass, F = ma and average a = Δv / Δt give FₐᵥΔt = mΔv. In 0.1 s the mean force magnitude is 10 N. In 0.5 s it is 2 N.|Хэвтээ импульс 1 кг·м/с-ээс тэг болно. Масс тогтмол үед F = ma томьёонд дундаж хурдатгал Δv / Δt-г орлуулбал Fдунд × Δt = mΔv. 0.1 секундэд зогсоовол дундаж хүчний хэмжээ 10 Н, 0.5 секундэд бол 2 Н.
What changes if the ball rebounds at 5 m/s?|Бөмбөг эсрэг зүгт 5 м/с хурдтай ойвол яах вэ?
Final momentum is −1 kg m/s. The change is −1 − 1 = −2 kg m/s, twice the magnitude for simply stopping.|Эцсийн импульс −1 кг·м/с. Өөрчлөлт −1 − 1 = −2 кг·м/с. Хэмжээ нь зүгээр зогсоосноос хоёр дахин их.

A 1 kg toy slides from rest down a smooth ramp, dropping 1.8 m vertically. Take g = 10 N/kg.|1 кг тоглоом гөлгөр налуугаар тайван байдлаас гулсаж 1.8 м доошлов. g = 10 Н/кг гэж авъя.
Gravity does 1 × 10 × 1.8 = 18 J of work. With negligible losses this becomes kinetic energy. To see the factor ½, start from rest with constant acceleration. Average speed is v/2, so d = vt/2 and work mad = m(v/t)(vt/2) = ½mv².|Хүндийн хүч 1 × 10 × 1.8 = 18 Ж ажил хийнэ. Алдагдалгүй бол энэ нь кинетик энерги болно. ½ хаанаас гарахыг харъя. Тайван байдлаас жигд хурдсахад дундаж хурд v/2 тул зам d = vt/2. Иймд нийлбэр хүчний ажил mad = m(v/t)(vt/2) = ½mv².
How fast is it at the bottom?|Доод цэгт ямар хурдтай болох вэ?
½ × 1 × v² = 18 gives v = 6 m/s. Friction would transfer some energy to heating, reducing the speed.|½ × 1 × v² = 18 тул v = 6 м/с. Үрэлттэй бол энергийн хэсэг дулаанд шилжиж, хурд бага гарна.

Two pupils lift identical 30 N bags onto a shelf 2 m high. One takes 2 s, the other 6 s.|Хоёр сурагч тус бүр 30 Н жинтэй цүнхийг 2 м өндөр тавиурт өргөв. Нэг нь 2 секунд, нөгөө нь 6 секунд зарцуулав.
Both bags gain 30 × 2 = 60 J. Share that work across the elapsed seconds. The first pupil transfers 30 J each second on average, the second 10 J. Since 1 W = 1 J/s, their useful powers are 30 W and 10 W.|Цүнх тус бүр 30 × 2 = 60 Ж энерги авна. Ажлыг зарцуулсан секундүүдэд хуваая. Эхний сурагч секунд тутам дунджаар 30 Ж, нөгөө нь 10 Ж энерги дамжуулна. 1 Вт = 1 Ж/с тул ашигтай чадал нь 30 Вт ба 10 Вт.
Does higher power mean higher efficiency?|Чадал их байхад ашигт үйлийн коэффициент заавал их үү?
We need the input energy too. If a motor uses 100 J to lift one bag, its efficiency is 60/100 × 100% = 60%.|Зарцуулсан нийт энергийг бас мэдэх хэрэгтэй. Нэг цүнхийг өргөхөд мотор 100 Ж зарцуулбал АҮК нь 60/100 × 100% = 60%.

A 600 N skier stands on boots covering 0.04 m² or skis covering 0.4 m².|600 Н жинтэй хүний гутлын тулсан талбай 0.04 м², цанынх 0.4 м² байг.
The same force spreads over ten times the area. Pressure drops from 15 000 to 1 500 Pa. For water, imagine a column of area A and height h. Its mass is ρAh, so its weight per area is ρAhg / A = ρgh.|Ижил хүч арав дахин том талбайд тархахад даралт 15 000 Па-аас 1 500 Па болж буурна. Усны хувьд A талбайтай, h өндөртэй багана төсөөлье. Масс нь ρAh. Жинг талбайд хуваавал ρAhg / A = ρgh.
Why does the area disappear from the water formula?|Усны даралтын томьёонд талбай яагаад үлдээгүй вэ?
Doubling area doubles the weight of water above it. Their ratio is unchanged. Add surface pressure if absolute pressure is requested.|Талбайг хоёр дахин өсгөхөд дээрх усны жин мөн хоёр дахин өснө. Иймээс харьцаа хэвээр. Абсолют даралт олохдоо гадаргын даралтыг нэмнэ.

A spring is 10 cm long unloaded. It measures 12 cm under 1 N and 14 cm under 2 N.|Ачаагүй пүрш 10 см урт. 1 Н хүчээр татахад 12 см, 2 Н хүчээр татахад 14 см болов.
The extensions are 0.02 and 0.04 m. Both ratios 1/0.02 and 2/0.04 give 50 N/m. A constant ratio F/x supports the model F = kx over this range. Plot more readings to see where the line bends.|Суналтууд 0.02 ба 0.04 м. 1/0.02 ба 2/0.04 харьцаа хоёулаа 50 Н/м гарна. F/x тогтмол байгаа нь энэ мужид F = kx загвар тохирч буйг харуулна. Олон цэг нэмж зурвал шулуун хаанаас муруйхыг харж болно.
What length would you predict at 3 N within this range of proportional behaviour?|Шууд пропорционал хамаарал үргэлжилбэл 3 Н хүчээр татахад урт хэд болох вэ?
x = 3/50 = 0.06 m. Add 6 cm to the original 10 cm to get 16 cm.|x = 3/50 = 0.06 м. Анхны 10 см дээр 6 см суналтыг нэмэхэд 16 см болно.


Imagine trapping 60 mL of air at 100 kPa absolute pressure in a syringe and slowly compressing it to 40 mL.|Тариурт 100 кПа абсолют даралттай 60 мл агаар битүүлээд аажмаар 40 мл хүртэл шахлаа гэж төсөөлье.
At the same temperature the molecules have the same average kinetic energy. In a smaller volume more molecules hit each square centimetre of wall each second. For a fixed amount of ideal gas, p is proportional to 1/V, so pV stays at 100 × 60 = 6000 kPa mL.|Температур ижил үед молекулын дундаж кинетик энерги ижил. Эзлэхүүн багасахад ханын нэг см² тутамд секундэд мөргөх молекулын тоо олширно. Тогтмол хэмжээний идеал хийн даралт 1/V-д пропорционал тул pV = 100 × 60 = 6000 кПа·мл хэвээр байна.
What pressure is expected, and why compress slowly?|Даралт хэд болох вэ? Яагаад удаан шахах вэ?
6000/40 = 150 kPa. Rapid compression can heat the gas, so the constant-temperature prediction may fail until it cools.|6000/40 = 150 кПа. Огцом шахвал хий халж, буцаад хөрөх хүртэл тогтмол температурын тооцоо зөрж болно.

A kettle supplies 42 000 J to 0.5 kg of water. Take c = 4200 J/(kg °C).|Данх 0.5 кг усанд 42 000 Ж энерги дамжуулав. c = 4200 Ж/(кг °C) гэж авъя.
One kilogram needs 4200 J per degree. Half a kilogram needs 2100 J per degree. Every additional degree costs another 2100 J, so 42 000/2100 = 20 °C. Multiplying energy per kilogram per degree by mass and temperature rise gives mcΔT.|Нэг кг усны температурыг нэг хэмээр өсгөхөд 4200 Ж, хагас кг усанд 2100 Ж хэрэгтэй. Дараагийн хэм бүрд дахин 2100 Ж шаардагдах тул 42 000/2100 = 20 °C-аар хална. Нэг кг, нэг хэмд ногдох энергийг масс болон температурын өсөлтөөр үржүүлж mcΔT-г гаргана.
What if the same energy heats 1 kg of water?|Ижил энергээр 1 кг ус халаавал яах вэ?
The rise is 10 °C. This assumes liquid water throughout and uses energy actually absorbed by the water.|10 °C-аар нэмэгдэнэ. Ус шингэн хэвээр бөгөөд зөвхөн усанд шингэсэн энергийг тооцсон.

A thermometer in a well-mixed cup of pure ice and water at normal atmospheric pressure stays close to 0 °C as ice melts.|Ердийн атмосферийн даралтад мөс, цэвэр усыг хольж хутгахад мөс хайлах турш термометр 0 °C орчим заана.
Heating increases internal energy. During melting the added energy changes how particles are arranged and increases their potential energy. Their average kinetic energy stays nearly constant. Celsius and kelvin have equal-sized steps but different zero points. Thus 0 °C is 273.15 K.|Дулаан өгөхөд дотоод энерги өснө. Хайлах үед энерги бөөмсийн байрлалыг өөрчилж, потенциал энергийг өсгөнө. Дундаж кинетик энерги бараг тогтмол. Цельс ба Кельвиний хуваарийн нэг алхам ижил ч тэг цэгүүд нь өөр тул 0 °C нь 273.15 К.
How many kelvin is a rise from 5 to 15 °C?|5-аас 15 °C хүртэл халбал хэдэн кельвинээр нэмэгдэх вэ?
288.15 − 278.15 = 10 K. The offset cancels in a temperature difference.|288.15 − 278.15 = 10 К. Ялгавар авахад хоёр талын 273.15 хасагдаж арилна.

A metal spoon warms in tea while a wooden spoon stays cooler at the handle. A lid also helps the tea stay warm.|Цайнд хийсэн төмөр халбаганы иш модон халбаганыхаас түрүүлж халдаг. Аягыг таглавал цай удаан хөрнө.
Mobile electrons help energy travel through metal. A lid limits escaping warm air and evaporation. To compare heat loss, use equal water masses, identical cups and the same starting temperature. If a cup loses 1200 J in 60 s, its mean loss rate is 20 W.|Металлын чөлөөт электронууд энерги зөөхөд оролцоно. Таг нь халсан агаар гадагшлах, ус ууршихыг багасгана. Харьцуулахдаа ижил аяганд ижил масстай, ижил эхний температуртай ус авна. 60 секундэд 1200 Ж алдвал дундаж чадал 20 Вт.
Why can a vacuum flask still lose energy?|Вакуумтай халуун сав яагаад хөрдөг вэ?
Infrared radiation crosses the gap, and heat can conduct through the lid. Reflective surfaces reduce radiation transfer.|Хэт улаан туяа завсраар нэвтэрч, тагаар дулаан дамжина. Ойлгогч гадаргуу цацралаар шилжих энергийг багасгана.

A floating leaf bobs three times a second. Neighbouring water crests are 0.4 m apart.|Усан дээрх навч секундэд гурван бүтэн хэлбэлзэл хийнэ. Хөрш оргилуудын зай 0.4 м.
In one period a crest advances one wavelength. Speed is therefore λ/T. Three cycles fit into one second, so T = 1/3 s and v = 0.4 ÷ (1/3) = 1.2 m/s. Replacing 1/T by f gives v = fλ.|Нэг үеийн турш оргил нэг долгионы урттай тэнцэх зай туулна. Иймээс хурд λ/T. Нэг секундэд гурван хэлбэлзэл багтах тул T = 1/3 с, v = 0.4 ÷ (1/3) = 1.2 м/с. 1/T-г f-ээр орлуулбал v = fλ.
Does the leaf travel 1.2 m every second with the crest?|Навч оргилтой хамт секунд бүр 1.2 м явах уу?
In the simple wave model the leaf oscillates near one position. The disturbance travels across the water.|Энгийн загварт навч нэг байрлалын орчим хэлбэлзэнэ. Харин долгионы үүсгэсэн өөрчлөлт усаар цааш тархана.

A clap returns from a wall after 0.4 s. Take the speed of sound as 340 m/s.|Алга ташихад хананаас ойсон дуу 0.4 секундын дараа ирэв. Дууны хурдыг 340 м/с гэж авъя.
Sketch two arrows, one from you to the wall and one back. Each covers d, so vt = d + d = 2d. The pulse covers 340 × 0.4 = 136 m altogether. The wall is 68 m away.|Өөрөөсөө хана руу, хананаас буцааж хоёр сум зур. Тус бүр d замтай тул vt = d + d = 2d. Дуу нийт 340 × 0.4 = 136 м явсан. Хана хүртэлх зай 68 м.
A friend 68 m away hears the original clap. What is the delay?|68 м зайд байгаа найзад анхны дуу хэдийд хүрэх вэ?
68/340 = 0.2 s. This is a one-way journey, so there is no extra factor of two.|68/340 = 0.2 с. Дуу зөвхөн нэг чиглэлд явсан учир дахин хоёрт хуваахгүй.

A 2 cm arrow forms a 6 cm image on a screen through a converging lens. A separate mirror experiment uses a ray 30° above the mirror surface.|Цуглуулагч линзээр 2 см сумны дүрс дэлгэц дээр 6 см өндөр үүсэв. Өөр туршилтад толины гадаргуутай 30° үүсгэн цацраг тусгав.
Three object heights fit into the image height, so magnification magnitude is 6/2 = 3. For a thin lens the central ray goes straight, forming similar triangles. Their height ratio equals the ratio of image distance to object distance. At the mirror the normal is 90° to the surface, giving i = 60°.|Дүрсний өндөрт биетийн өндөр гурван удаа багтах тул өсгөлтийн хэмжээ 6/2 = 3. Нимгэн линзний төвөөр дайрсан цацраг шулуун явж төсөөтэй гурвалжнууд үүсгэнэ. Өндрүүдийн харьцаа нь линзээс дүрс болон биет хүртэлх зайн харьцаатай тэнцүү. Толины нормаль гадаргуутай 90° үүсгэх тул i = 60°.
What reflection angle would a protractor show from the normal?|Ойсон цацраг нормальтай хэдэн градус үүсгэх вэ?
60°. Draw the normal at incidence and measure both angles from it to check the reflection law.|60°. Туссан цэгт нормаль татаж, хоёр өнцгийг хоёуланг нь түүнээс хэмжиж ойлтын хуулийг шалгана.

A straw looks bent where it enters water. Light from its submerged end bends away from the normal on leaving water for air.|Усанд хийсэн соруул зааг дээрээ нугарсан мэт харагддаг. Усанд буй үзүүрээс ирсэн гэрэл агаарт гарахдаа нормалиас холдон хугарна.
Your eye traces the emerging rays back in straight lines, so the tip appears shallower. For glass to air, Snell’s law gives n sin i ≈ sin r. At the critical angle the refracted ray runs along the surface, so r = 90° and n sin c = 1.|Нүд ирсэн цацрагуудыг шулуунаар арагш сунгаж төсөөлдөг тул үзүүр бодитоосоо гүехэн харагдана. Шилнээс агаарт гарахад Снеллийн хуулиар n sin i ≈ sin r. Хязгаарын өнцөгт хугарсан цацраг зааг дагуу явж r = 90° болох тул n sin c = 1.
What happens at 45° inside glass of index 1.5 facing air?|Хугарлын илтгэгч 1.5 шилнээс агаар руу 45°-аар тусвал яах вэ?
c = sin⁻¹(1/1.5) ≈ 41.8°. Since 45° exceeds c, total internal reflection occurs.|c = sin⁻¹(1/1.5) ≈ 41.8°. 45° нь хязгаарын өнцгөөс их учир дотоод бүрэн ойлт болно.

Compare a 100 MHz radio signal with a 2.4 GHz wireless signal in air.|Агаарт тархах 100 МГц радио дохиог 2.4 ГГц утасгүй дохиотой харьцуулъя.
Both travel close to 300 million metres each second. Divide this distance by the cycles per second. The wavelengths are 300/100 = 3 m and 300/2400 = 0.125 m when both frequencies are in MHz. Higher frequency fits more cycles into the same distance.|Хоёулаа секундэд ойролцоогоор 300 сая метр явна. Энэ зайг секунд дэх хэлбэлзлийн тоонд хуваа. Давтамжийг хоёуланг нь МГц-д бичвэл долгионы уртууд 300/100 = 3 м ба 300/2400 = 0.125 м. Давтамж их бол ижил зайд олон хэлбэлзэл багтана.
Which spreads more around the edges of a 3 m opening?|3 м өргөн нээлхийн ирмэгээр аль нь илүү тойрон тархах вэ?
The 3 m wave. Diffraction is pronounced when the gap is comparable to the wavelength.|3 м урттай долгион. Завсрын өргөн долгионы урттай ойролцоо үед дифракц тод илэрнэ.


Picture a counter recording charge passing one point in a wire. It records 6 C in 3 s.|Утасны нэг цэгээр өнгөрөх цэнэгийг тоолуур бүртгэж байна гэж төсөөлье. 3 секундэд 6 Кл өнгөрөв.
The average passing each second is 6/3 = 2 C/s. One coulomb per second defines one ampere. At a steady 2 A, adding the charge for five seconds gives 2 + 2 + 2 + 2 + 2 = 10 C, which is Q = It.|Секунд тутамд дунджаар 6/3 = 2 Кл өнгөрнө. Нэг секундэд нэг кулон өнгөрөх гүйдлийг нэг ампер гэдэг. 2 А тогтмол гүйдэлтэй үед таван секундэд 2 + 2 + 2 + 2 + 2 = 10 Кл өнгөрнө. Үүнийг Q = It гэж товчилно.
Does a lamp use up current in a steady series circuit?|Тогтсон горимтой цуваа хэлхээнд чийдэн гүйдлийг зарцуулдаг уу?
Equal charge enters and leaves each second. Otherwise charge would build up. Energy is transferred to light and heating.|Секунд тутам ижил цэнэг орж гарна. Эс тэгвээс цэнэг хуримтлагдана. Харин цахилгаан энерги гэрэл ба дулаанд шилжинэ.

A resistor carries 0.2 A at 2 V, 0.4 A at 4 V and 0.6 A at 6 V.|Эсэргүүцэлд 2 В өгөхөд 0.2 А, 4 В өгөхөд 0.4 А, 6 В өгөхөд 0.6 А гүйв.
Calculate V/I at each point. The ratios 2/0.2, 4/0.4 and 6/0.6 all give 10 Ω. These readings support a constant resistance at fixed temperature. A straight line from the origin on a voltage versus current graph has slope 10 V/A.|Цэг бүрд V/I-г олъё. 2/0.2, 4/0.4, 6/0.6 бүгд 10 Ом. Эдгээр хэмжилт тогтмол температурт эсэргүүцэл тогтмол байх загварт нийцнэ. Босоо тэнхлэгт хүчдэл, хэвтээд гүйдлийг авбал эхийг дайрсан шулууны налуу 10 В/А.
What would 8 V and 0.5 A suggest for a lamp?|Чийдэн дээр 8 В, 0.5 А хэмжвэл ямар дүгнэлт хийх вэ?
Its resistance at that point is 16 Ω. A filament can heat up, so check several readings before assuming proportionality.|Тухайн цэг дэх эсэргүүцэл 16 Ом. Улайсах утас халдаг тул шууд пропорционал гэж дүгнэхээс өмнө хэд хэдэн заалтыг шалгана.

Place a 3 Ω and a 6 Ω resistor in parallel across 6 V in a circuit diagram.|Хэлхээний зурагт 3 Ом, 6 Ом хоёр эсэргүүцлийг 6 В үүсгүүрт зэрэгцээ холбоё.
Each branch has 6 V. The currents are 6/3 = 2 A and 6/6 = 1 A. Charge conservation gives 3 A in the main wire, so R = 6/3 = 2 Ω. Generally V/R = V/R₁ + V/R₂. Dividing by V gives the reciprocal rule.|Мөчир бүрд 6 В байна. Гүйдлүүд 6/3 = 2 А ба 6/6 = 1 А. Цэнэг хадгалагдах тул үндсэн утсанд 3 А гүйнэ. Нийт R = 6/3 = 2 Ом. Ерөнхийд нь V/R = V/R₁ + V/R₂. V-д хуваавал урвуу хэмжигдэхүүнүүдийн дүрэм гарна.
How would series wiring change this?|Цуваа холбовол яаж өөрчлөгдөх вэ?
The same current flows through both, so V = IR₁ + IR₂ = I(R₁ + R₂). Total resistance becomes 9 Ω.|Ижил гүйдэл хоёр эсэргүүцлээр дамжих тул V = IR₁ + IR₂ = I(R₁ + R₂). Нийт эсэргүүцэл 9 Ом болно.

A 5 V lamp takes a steady 2 A for one minute.|5 В чийдэнгээр нэг минутын турш 2 А тогтмол гүйдэл гүйв.
Each coulomb transfers 5 J. Two coulombs pass each second, so the transfer rate is 10 J/s. In symbols, E = VQ and Q = It give E = VIt. Divide by time to obtain P = VI. The lamp transfers 10 × 60 = 600 J.|Кулон бүр 5 Ж энерги дамжуулна. Секундэд хоёр кулон өнгөрөх тул секунд тутам 10 Ж шилжинэ. E = VQ-д Q = It-г орлуулбал E = VIt. Хугацаанд хувааж P = VI-г гаргана. Нэг минутад 10 × 60 = 600 Ж энерги шилжинэ.
How many joules are in 1 kWh?|1 кВт·ц хэдэн жоуль вэ?
1 kW = 1000 J/s and 1 h = 3600 s. Multiply to get 3 600 000 J.|1 кВт = 1000 Ж/с, 1 цаг = 3600 с. Үржүүлэхэд 3 600 000 Ж болно.

An ideal transformer has 100 primary turns and 25 secondary turns. The primary receives 12 V AC.|Идеал трансформаторын анхдагч ороомог 100, хоёрдогч нь 25 ороодостой. Анхдагчид 12 В хувьсах хүчдэл өгчээ.
The same changing magnetic flux links each turn in this ideal model. Each turn contributes the same induced voltage, 12/100 = 0.12 V. The secondary adds 25 contributions, giving 3 V. Equal volts per turn means Vₚ/Nₚ = Vₛ/Nₛ.|Идеал загварт ороодос бүрийг ижил хувьсах соронзон урсгал нэвтэлнэ. Иймээс ороодос тус бүрд 12/100 = 0.12 В ижил хүчдэл үүснэ. Хоёрдогч талын 25 ороодсын хүчдэлийг нэмбэл 3 В. Нэг ороодост ногдох хүчдэл тэнцүү тул Vₚ/Nₚ = Vₛ/Nₛ.
Does reducing voltage by four destroy three quarters of the power?|Хүчдэл дөрөв дахин буурахад чадлын дөрөвний гурав алдагдах уу?
For an ideal transformer VₚIₚ = VₛIₛ. Under load the secondary current is four times the primary current here.|Идеал трансформаторт VₚIₚ = VₛIₛ. Энэ жишээнд ачаалалтай үед хоёрдогчийн гүйдэл анхдагчийнхаас дөрөв дахин их.

Imagine a rectangular motor coil between magnets lifting a small load. Current flows in opposite directions on opposite sides of the coil.|Соронзнуудын хооронд эргэх тэгш өнцөгт ороомог жижиг ачаа өргөж байна гэж төсөөлье. Ороомгийн эсрэг хоёр талаар гүйдэл эсрэг чиглэлд гүйнэ.
In a uniform field the two active sides experience equal opposite forces. They act along different lines and can turn the coil like two hands turning a wheel. If 50 J enters each second and 35 J lifts the load, the useful fraction is 35/50 = 0.70.|Жигд оронд идэвхтэй хоёр талд тэнцүү, эсрэг хүч үйлчилнэ. Үйлчлэх шулуунууд өөр тул жолооны хүрдийг хоёр гараар эргүүлэх мэт ороомгийг эргүүлнэ. Секундэд 50 Ж энерги орж, 35 Ж нь ачаа өргөвөл ашигтай хэсэг 35/50 = 0.70 буюу 70%.
Where did the remaining 15 J each second go?|Секунд бүр үлдсэн 15 Ж хаачсан бэ?
At steady speed it is transferred to the surroundings, mainly by heating and some sound. Useful and wasted output must add to the input.|Тогтмол хурдтай үед энэ энерги голдуу дулаан, багахан хэсэг нь дуу болж орчинд шилжинэ. Ашигтай ба алдагдсан энергийн нийлбэр оролттой тэнцэнэ.

Model carbon-12 with six red counters for protons and six blue counters for neutrons. Add two blue counters.|Нүүрстөрөгч-12 цөмийг зургаан улаан протоны, зургаан цэнхэр нейтроны тэмдэглэгээгээр дүрсэлье. Дахин хоёр цэнхэр тэмдэг нэмье.
Mass number counts both colours, so A = Z + N = 6 + 8 = 14. The six protons still identify carbon. This counting rule follows from the definition of mass number. Electron count does not enter it.|Массын тоо хоёр өнгийн тэмдгийг бүгдийг тоолно. A = Z + N = 6 + 8 = 14. Зургаан протонтой хэвээр тул нүүрстөрөгч мөн. Энэ тэнцэтгэл массын тооны тодорхойлолтоос шууд гарна. Электроныг энд тоолохгүй.
What does the foil scattering observation tell us about this model?|Нимгэн ялтсан дээрх сарнилын ажиглалт энэ загварын талаар юу хэлдэг вэ?
Most alpha particles pass through and very few turn sharply. This supports a tiny concentrated positive nucleus. The counters describe composition, not scale.|Ихэнх альфа бөөм нэвтэрч, маш цөөн нь огцом хазайдаг. Энэ нь эерэг цэнэг маш жижиг цөмд төвлөрснийг дэмжинэ. Өнгийн тэмдгүүд бүрэлдэхүүнийг л үзүүлдэг.

A nucleus with A = 210 and Z = 84 emits an alpha particle. Think of keeping separate totals for nucleons and charge.|A = 210, Z = 84 цөмөөс альфа бөөм гарлаа. Нуклоны тоо болон цэнэгийн нийлбэрийг тус тусад нь хөтөлж үзье.
An alpha particle contains two protons and two neutrons. The daughter therefore has A = 210 − 4 = 206 and Z = 84 − 2 = 82. Check by adding back 206 + 4 = 210 and 82 + 2 = 84. In beta minus decay one neutron becomes a proton, so A stays fixed.|Альфа бөөм хоёр протон, хоёр нейтронтой. Үлдсэн цөмийн A = 210 − 4 = 206, Z = 84 − 2 = 82. Буцааж нэмбэл 206 + 4 = 210, 82 + 2 = 84. Бета хасах задралд нейтрон протон болох тул A хэвээр байна.
Why subtract detector background?|Багажийн дэвсгэр заалтыг яагаад хасах вэ?
The recorded rate includes both source and surroundings. With 27 counts/s total and 3 counts/s background, the estimated source rate is 24 counts/s.|Багаж үүсгүүр болон орчны нөлөөг хамтад нь бүртгэнэ. Нийт секундэд 27, дэвсгэр 3 бол үүсгүүрээс секундэд ойролцоогоор 24 импульс бүртгэгджээ.

Imagine tossing 80 coins. Remove heads and toss only the remaining coins again. Each round models one half-life.|80 зоос шидээд сүлдээрээ буусныг хасаж, үлдсэнийг дахин шидье. Нэг удаагийн шидэлт нэг хагас задралын үеийг төлөөлнө.
Roughly half survive each round. Expected counts follow 80 → 40 → 20 → 10. Multiplying by ½ three times gives 80 × (½)³. The model explains why we multiply by the same fraction each time. Real nuclei decay continuously and randomly.|Шидэлт бүрийн дараа ойролцоогоор тал нь үлдэнэ. Хүлээгдэж буй тоо 80 → 40 → 20 → 10. Гурван удаа хагаслахыг 80 × (½)³ гэж бичнэ. Ийнхүү үе бүрд ижил хувиар буурна. Бодит цөмүүд тасралтгүй, санамсаргүй байдлаар задардаг.
Would 12 coins after three rounds disprove the model?|Гурван шидэлтийн дараа 12 зоос үлдвэл загвар буруу гэсэн үг үү?
No. Ten is an expected value. Repeat the whole experiment many times and compare the average with ten.|Үгүй. Арав бол хүлээгдэж буй дундаж утга. Туршилтыг эхнээс нь олон удаа давтаад дунджийг аравтай харьцуулна.


A satellite travels in a circle of radius 7000 km once every 6000 s. Picture unrolling one orbit into a straight line.|Хиймэл дагуул 7000 км радиустай тойргийг 6000 секундэд нэг бүтэн тойрно. Тойргийг таслаад шулуун болгож дэлгэлээ гэж төсөөлье.
The line is one circumference long, 2πr ≈ 43 982 km. Divide by the time for one revolution to get about 7.33 km/s. The velocity direction changes continually because gravity pulls towards the centre. This calculation assumes a circular orbit at constant speed.|Дэлгэсэн урт нь тойргийн урт буюу 2πr ≈ 43 982 км. Нэг эргэлтийн хугацаанд хуваавал ойролцоогоор 7.33 км/с. Таталцал төв рүү чиглэдэг учир хурдны чиглэл тасралтгүй өөрчлөгдөнө. Энд жигд тойрог хөдөлгөөн гэж үзсэн.
Can we use altitude above the ground as r?|Газрын гадаргаас дээших өндрийг r гэж авч болох уу?
Add the planet’s radius to the altitude. For a planet of radius 6400 km and altitude 600 km the orbital radius is 7000 km.|Гарагийн радиус дээр өндрийг нэмнэ. Гарагийн радиус 6400 км, өндөр 600 км бол тойрог замын радиус 7000 км.

We see the Sun as it was about eight minutes ago. Its light crosses roughly 150 million km to reach Earth.|Бид Нарыг ойролцоогоор найман минутын өмнөх байдлаар нь хардаг. Гэрэл нь дэлхийд хүрэхдээ бараг 150 сая км зам туулдаг.
At 300 000 km/s the travel time is 150 000 000 / 300 000 = 500 s, or 8 min 20 s. The same distance rule defines a light-year. Inside a stable main-sequence star, fusion supplies energy that maintains high pressure. The outward pressure force balances inward gravity.|300 000 км/с хурдтай гэрэлд 150 000 000 / 300 000 = 500 секунд буюу 8 минут 20 секунд хэрэгтэй. Гэрлийн жилийг мөн энэ зарчмаар тодорхойлно. Үндсэн дарааллын тогтвортой одонд цөмийн нэгдлээс ялгарсан энерги өндөр даралтыг хадгална. Даралтын зөрүүнээс үүсэх гадагш чиглэсэн хүч таталцлыг тэнцүүлнэ.
When would we see a change on a nearby star four light-years away?|Дөрвөн гэрлийн жилийн зайд буй од дээрх өөрчлөлтийг хэзээ харах вэ?
About four years after it occurs. The light-year is the distance light covers in a year.|Болсноос нь хойш ойролцоогоор дөрвөн жилийн дараа. Гэрлийн жил бол гэрэл нэг жилд туулах зай.

Draw dots 2 cm and 6 cm from a reference dot on an elastic strip. Stretch it uniformly by 10% in one second.|Уян туузан дээр сонгосон цэгээс 2 см, 6 см зайд тэмдэг тавиад нэг секундэд жигд 10% сунгая.
The gaps grow by 0.2 cm and 0.6 cm. The more distant dot recedes three times as fast because every gap grows by the same fraction. This illustrates v = H₀d. The astronomical evidence comes from galaxy distance measurements and redshifts, with scatter from local motions.|Зайнууд 0.2 см ба 0.6 см-ээр нэмэгдэнэ. Бүх зай ижил хувиар өсөхөд холын цэг гурав дахин хурдан холдоно. Энэ нь v = H₀d хамаарлыг дүрсэлнэ. Бодит ажиглалтад галактикийн зай болон улаан шилжилтийг хэмждэг. Орон нутгийн хөдөлгөөнөөс болж цэгүүд шулуунаас зөрж болно.
Does the reference dot mark a special centre?|Сонгосон цэг тэлэлтийн онцгой төв мөн үү?
Choose a different dot. Every separation still grows by 10%. The strip illustrates proportional expansion without identifying a centre of the Universe.|Өөр цэг сонгосон ч бүх зай 10%-аар өснө. Туузны жишээ пропорционал тэлэлтийг харуулдаг бөгөөд орчлонгийн төвийг заадаггүй.

A stopwatch reads 32.0 s for 20 swings. Suppose the uncertainty in timing the whole interval is about 0.2 s.|20 бүтэн хэлбэлзэлд секундомер 32.0 с заав. Нийт хугацааны хэмжилтийн эргэлзээ ойролцоогоор 0.2 с гэж үзье.
For a steady pendulum, 20 periods add to 20T. Hence T = 32.0/20 = 1.60 s. The timing uncertainty per period is about 0.2/20 = 0.01 s. Timing a single cycle with the same start and stop uncertainty would leave about 0.2 s of uncertainty.|Жигд хэлбэлзэж буй дүүжингийн 20 үеийн нийлбэр 20T. Иймээс T = 32.0/20 = 1.60 с. Нэг үед ногдох хугацааны эргэлзээ ойролцоогоор 0.2/20 = 0.01 с. Зөвхөн нэг үе хэмжсэн бол эхлүүлэх, зогсоох ижил эргэлзээ 0.2 с хэвээр үлдэнэ.
A pendulum crosses the middle twice per swing. When do we count one?|Дүүжин нэг бүтэн хэлбэлзэлд гол цэгийг хоёр удаа дайрна. Хэзээ нэг гэж тоолох вэ?
Start at zero as it passes to the right. Count one the next time it passes to the right. Passing to the left completes only half a cycle.|Баруун тийш дайрахад тэгээс эхэл. Дараа нь дахин баруун тийш дайрахад нэг гэж тоол. Зүүн тийш дайрахад хагас үе л өнгөрсөн байна.

A straight distance–time line passes through (2 s, 7 m) and (8 s, 25 m). The counter had already recorded distance when timing began.|Зам–хугацааны шулуун (2 с, 7 м), (8 с, 25 м) цэгүүдээр дайрна. Хугацаа хэмжиж эхлэхэд замын тоолуур өмнөх заалттай байжээ.
From the first point to the second the distance increases by 25 − 7 = 18 m over 8 − 2 = 6 s. Gradient = 18/6 = 3 m/s. In y = mx + b, subtracting two readings cancels b, leaving Δy = mΔx. That is why the slope uses differences.|Хоёр цэгийн хооронд зам 25 − 7 = 18 м-ээр, хугацаа 8 − 2 = 6 с-ээр нэмэгдсэн. Налуу 18/6 = 3 м/с. y = mx + b тэгшитгэлд хоёр заалтыг хасахад b арилж Δy = mΔx үлддэг. Иймээс налууг ялгавруудын харьцаагаар олно.
Why is 25/8 wrong here?|Энд 25/8 гэж бодох нь яагаад буруу вэ?
At t = 0 the reading was 7 − 3 × 2 = 1 m. Using 25/8 assumes the line starts at zero.|t = 0 үед заалт 7 − 3 × 2 = 1 м байв. 25/8 гэж бодвол шулуун координатын эхийг дайрсан гэж буруу үзнэ.

Test whether doubling a wire’s length doubles its resistance. At 20 cm you measure 1.9, 2.0 and 2.1 Ω. At 40 cm you measure 4.1, 3.9 and 4.0 Ω.|Утасны уртыг хоёр дахин өсгөхөд эсэргүүцэл хоёр дахин өсөх эсэхийг шалгая. 20 см үед 1.9, 2.0, 2.1 Ом, 40 см үед 4.1, 3.9, 4.0 Ом хэмжжээ.
The means are 6.0/3 = 2.0 Ω and 12.0/3 = 4.0 Ω. The ratios 2/20 and 4/40 both give 0.10 Ω/cm. Two equal lengths act like two identical resistors in series. This explains the prediction when material, cross-section and temperature stay constant.|Дундаж нь 6.0/3 = 2.0 Ом ба 12.0/3 = 4.0 Ом. 2/20 болон 4/40 харьцаа хоёулаа 0.10 Ом/см. Ижил урттай хоёр хэсэг нь цуваа холбосон ижил хоёр эсэргүүцэлтэй адил. Материал, хөндлөн огтлол, температур тогтмол үед яагаад хоёр дахин өсөхийг ингэж тайлбарлаж болно.
Are two lengths enough to establish proportionality?|Хоёр уртын хэмжилт шууд пропорционал гэдгийг тогтооход хангалттай юу?
They support the prediction at those lengths. Measure several more, repeat each reading and check whether a best-fit line passes near the origin within uncertainty.|Энэ хоёр уртад үр дүн таамагтай нийцлээ. Өөр хэд хэдэн уртад давтан хэмжиж, тохируулсан шулуун хэмжилтийн эргэлзээний хүрээнд координатын эхийг дайрч байгаа эсэхийг шалгана.
`.trim().split(/\n\s*\n/).map(block=>block.split('\n'))
function explainLesson(i){
const [example,why,predict,answer]=reasoning[i]
return '<section class="reason"><h3>'+tr('Picture this|Энгийн жишээ')+'</h3><p>'+tr(example)+'</p><h3>'+tr('Why it works|Учир нь юу вэ?')+'</h3><p>'+tr(why)+'</p><details '+(openReason?'open':'')+' ontoggle="if(this.isConnected)openReason=this.open"><summary>'+tr(predict)+'</summary><p>'+tr(answer)+'</p></details></section>'
}
let openReason=false
