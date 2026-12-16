const V=`étudier|学习|دَرَس يَدْرُس|j’étudie
écouter|听|اِسْتَمَع يَسْتَمِع|搭配 إِلَى
permettre|允许|سَمَح يَسْمَح
rencontrer|遇见|قَابَل يُقَابِل|j’ai rencontré
demander|请求|طَلَب يَطْلُب
interroger / demander|提问|سَأَل يَسْأَل
travailler|工作|عَمِل يَعْمَل|il travaille
faire|做|فَعَل يَفْعَل|il fait / tu as fait
acheter|买|اِشْتَرَى يَشْتَرِي
rester|留下|بَقِي يَبْقَى|je suis resté / je reste
marcher|走路|مَشَى يَمْشِي|j’ai marché
recevoir|收到|اِسْتَلَم يَسْتَلِم|il a reçu
utiliser|使用|اِسْتَخْدَم يَسْتَخْدِم|il a utilisé
venir|来|جَاء يَجِيء جِئ جِئ|je suis venu(e)
voir|看见|رَأَى يَرَى|j’ai vu
écrire|写|كَتَب يَكْتُب|j’écris / il écrit
vouloir|想要|أَرَاد يُرِيد أَرَد رِد
lire|读|قَرَأ يَقْرَأ|il a lu
aimer|喜欢|أَحَبّ يُحِبّ أَحْبَب حْبِب|j’aime
comprendre|理解|فَهِم يَفْهَم|il comprend
aller|去|ذَهَب يَذْهَب
arriver / lier|到达、连接|وَصَل يَصِل
regarder|看|نَظَر يَنْظُر|regarde
boire|喝|شَرِب يَشْرَب
être|曾是、是|كَان يَكُون كُن كُن|j’étais
dire|说|قَال يَقُول قُل قُل|il dit
monter|上去|صَعِد يَصْعَد
savoir|知道|عَرَف يَعْرِف
jouer|玩|لَعِب يَلْعَب
enseigner|教|دَرَّس يُدَرِّس
verser|倒|صَبّ يَصُبّ صَبَب صْبُب
cuisiner|做饭|طَبَخ يَطْبُخ
informer|告知|أَخْبَر يُخْبِر
faire entrer|使进入|أَدْخَل يُدْخِل
faire le pèlerinage|朝圣|حَجّ يَحُجّ حَجَج حْجُج
répéter|重复|كَرَّر يُكَرِّر
rendre visite / visiter|拜访|زَار يَزُور زُر زُر
tirer|拉|سَحَب يَسْحَب
sortir|出去|خَرَج يَخْرُج
entrer|进入|دَخَل يَدْخُل
parler|说话|تَكَلَّم يَتَكَلَّم
suffire|足够|كَفَى يَكْفِي
trouver|找到|وَجَد يَجِد`.split('\n').map(x=>x.split('|'))
const people='我 你♂ 你♀ 他 她 我们 你俩 他俩 她俩 你们♂ 你们♀ 他们 她们'.split(' ')
const pron='أَنَا أَنْتَ أَنْتِ هُوَ هِيَ نَحْنُ أَنْتُمَا هُمَا هُمَا أَنْتُمْ أَنْتُنَّ هُمْ هُنَّ'.split(' ')
function conjug(v,i){
let [a,b,c,d]=v[2].split(' '),p='ْتُ ْتَ ْتِ َ َتْ ْنَا ْتُمَا َا َتَا ْتُمْ ْتُنَّ ُوا ْنَ'.split(' ')[i],s='ُ ُ ِينَ ُ ُ ُ َانِ َانِ َانِ ُونَ ْنَ ُونَ ْنَ'.split(' ')[i],r=b.slice(2),pre='أتتيتنتيتتتيي'[i]+b[1]
let past=(p.startsWith('ْ')&&c?c:a)+p
if(a==='قَرَأ'&&i===7)past='قَرَآ';if(a.endsWith('ى'))past=a.slice(0,-1)+(i===3?'ى':i===4?'تْ':i===8?'تَا':i===11?'وْا':'ي'+p)
if(a.endsWith('ي')&&i===11)past=a.slice(0,-2)+'ُوا'
if(i===11)past=past.replace(/أُو/,'ؤُو').replace('اءُو','اؤُو')
if(s.startsWith('ْ')&&d)r=d
if(b.endsWith('ى')||b.endsWith('ي')){
let y=b.endsWith('ي')
if(s==='ُ')s=''
else if(i===2||i===9||i===11){r=r.slice(0,y?-2:-1);s=y?s:(i===2?'يْنَ':'وْنَ')}
else if(s==='ْنَ'&&y)s='نَ'
else r=r.slice(0,-1)+'ي'
}
let now=(pre+r+s).replace('أَأْ','آ').replace('أِينَ','ئِينَ').replace('أُونَ','ؤُونَ').replace('أَانِ','آنِ').replace('يءَانِ','يئَانِ').replace('يءُونَ','يئُونَ').replace('يئِينَ','يئِينَ').replace('يءِينَ','يئِينَ')
if(a==='جَاء'&&i===7)past='جَاءَا';return [past.replace('ِيْ','ِي'),now]
}
const extra=`eau 水 مَاء مِيَاه
bureau 办公桌、办公室 مَكْتَب مَكَاتِب
fille 女孩 بِنْت بَنَات
garçon 男孩 وَلَد أَوْلَاد
verre/verres 杯子 كَأْس كُؤُوس
rencontre 相遇 لِقَاء لِقَاءَات
mosquée 清真寺 مَسْجِد مَسَاجِد
café_(lieu) 咖啡馆 مَقْهَى مَقَاهٍ
sens 含义 مَعْنَى مَعَانٍ
bibliothèque 图书馆 مَكْتَبَة مَكْتَبَات
chose/des_choses 东西 شَيْء أَشْيَاء
soir 晚上 مَسَاء أَمْسِيَة
ciel 天空 سَمَاء سَمَاوَات
professeur 教师 أُسْتَاذ أَسَاتِذَة
question/des_questions 问题 سُؤَال أَسْئِلَة
père 父亲 أَب آبَاء
nom 名字 اِسْم أَسْمَاء
réunion 会议 اِجْتِمَاع اِجْتِمَاعَات
avion 飞机 طَائِرَة طَائِرَات
président 主席 رَئِيس رُؤَسَاء
plage 海滩 شَاطِئ شَوَاطِئ
responsable 负责人 مَسْؤُول مَسْؤُولُون
tête 头 رَأْس رُؤُوس
chaussure 鞋 حِذَاء أَحْذِيَة
mère 母亲 أُمّ أُمَّهَات
semaine 星期 أُسْبُوع أَسَابِيع
administration 行政部门 إِدَارَة إِدَارَات
problème 难题 مُشْكِلَة مَشَاكِل
chambre 房间 غُرْفَة غُرَف
écrivain 作家 كَاتِب كُتَّاب
cuisinier 厨师 طَبَّاخ طَبَّاخُون
fiancée 未婚妻 خَطِيبَة خَطِيبَات
poule/poulets 母鸡、鸡 دَجَاجَة دَجَاجَات
montagne 山 جَبَل جِبَال
ami 朋友 صَدِيق أَصْدِقَاء
maison 家宅 دَار دِيَار
étudiant 学生 طَالِب طُلَّاب
étudiante 女学生 طَالِبَة طَالِبَات
médecin 医生 طَبِيب أَطِبَّاء
maison 房子 بَيْت بُيُوت
vacances 假期 عُطْلَة عُطَل
voiture 汽车 سَيَّارَة سَيَّارَات
soleil 太阳 شَمْس شُمُوس
lune 月亮 قَمَر أَقْمَار
livre 书 كِتَاب كُتُب
visage 脸 وَجْه وُجُوه
pèlerin 朝圣者 حَاجّ حُجَّاج
vêtement 衣服 ثَوْب أَثْوَاب
œuf 鸡蛋 بَيْضَة بَيْضَات
chien 狗 كَلْب كِلَاب
pays 国家 بَلَد بِلَاد
pain 面包 خُبْز
moche 丑的 قَبِيح 形容词
rapide 快的 سَرِيع 形容词
en_retard 迟到的 مُتَأَخِّر 形容词
désolé 抱歉的 آسِف 形容词
seul 独自的 وَحِيد 形容词
Leyla 莱拉 لَيْلَى 专名
l’Algérie 阿尔及利亚 الْجَزَائِر 专名
août 八月 أَغُسْطُس 专名
jusqu’à 直到 حَتَّى 介词
vers/à 朝向 إِلَى 介词
sur 在上面 عَلَى 介词
vers_toi 朝你 إِلَيْكَ 介词
sur_vous 在你们身上 عَلَيْكُمْ 介词
hier 昨天 أَمْسِ 副词
maintenant 现在 الْآنَ 副词
donc 因此 إِذَنْ 连词
parce_que 因为 لِأَنَّ 连词
quand 什么时候 مَتَى 疑问词
où 哪里 أَيْنَ 疑问词
comment 怎样 كَيْفَ 疑问词
je 我 أَنَا 代词
tu_(M) 你男 أَنْتَ 代词
tu_(F) 你女 أَنْتِ 代词`.split('\n').map(l=>l.replaceAll('_',' ').split(' '))
const pairs={}
for(let row of extra){
let [a,b]=row.splice(-2)
if(!/^[ء-ي]/.test(a)){row.push(a);a=b;b=''}
let z=row.pop(),f=row.join(' '),plural=/^[ء-ي]/.test(b)
if(plural)pairs[stripArabic(a)]=b
words.unshift(W(f,z,a,'',plural||!b?'名词':b,'',plural?'复数 '+b:''))
}
words.unshift(W('je veux lire','我想读','أُرِيدُ أَنْ أَقْرَأَ','urīdu an aqraʾa','短语','','أَنْ 后用虚拟式，读的词尾变为 ـَ。'))
const units='صِفْر وَاحِد اِثْنَان ثَلَاثَة أَرْبَعَة خَمْسَة سِتَّة سَبْعَة ثَمَانِيَة تِسْعَة عَشَرَة'.split(' ')
const tens='- - عِشْرُون ثَلَاثُون أَرْبَعُون خَمْسُون سِتُّون سَبْعُون ثَمَانُون تِسْعُون'.split(' ')
function num(n){return n<11?units[n]:n===11?'أَحَدَ عَشَرَ':n===12?'اِثْنَا عَشَرَ':n<20?units[n%10]+'َ عَشَرَ':n===100?'مِائَة':(n%10?units[n%10]+' وَ':'')+tens[Math.floor(n/10)]}
function frnum(n){let u='zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' ');if(n<17)return u[n];if(n<20)return 'dix-'+u[n-10];if(n===100)return 'cent';let t=Math.min(8,Math.floor(n/10));if(t===7)t=6;let i=n-t*10;return 'x x vingt trente quarante cinquante soixante x quatre-vingt'.split(' ')[t]+(!i?t===8?'s':'':(t!==8&&i%10===1?' et ':'-')+frnum(i))}
const $=id=>document.getElementById(id)
const say=a=>'<button class="say" lang="ar" dir="rtl" data-speak="'+a+'">'+a+' <small>🔊</small></button>'
const norm=x=>stripArabic(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/[^a-z0-9一-鿿ء-ي]/g,'')
const cats=['快练','冠词','动词','名词','形容词','专名','介词','代词','疑问词','连词','副词','短语','数字','字母']
let cat='冠词'
const rows=[]
function add(k,title,body,more='',alias=''){rows.push({k,title,body,more,key:norm(title+' '+alias+' '+body.replace(/<[^>]*>/g,' '))})}
const table=(heads,lines)=>'<table><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+lines.map(l=>'<tr>'+l.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>'
const collapse=(name,body)=>'<details><summary>'+name+'</summary>'+body+'</details>'
const defs='du pain/le pain|une eau/l’eau|un bureau/le bureau|une fille/la fille|un garçon/le garçon|le soleil|la lune|la voiture|le verre|l’étudiant|l’ami|les vacances'.split('|')
'خبز ماء مكتب بنت ولد شمس قمر سيارة كأس طالب صديق عطلة'.split(' ').forEach((x,i)=>{
let w=words.find(w=>stripArabic(w.arabic)===x),a=w.arabic,s='تثدذرزسشصضطظلن'.includes(x[0]),b=s?'ال'+a[0]+'ّ'+a.slice(1):'الْ'+a
add('冠词',defs[i]+' · '+w.zh,'泛指 '+say(a+'ٌ')+' → 特指 '+say(b+'ُ')+'<p>'+(s?'太阳字母，ل 不发音，首辅音读两拍。':'月亮字母，读出 ل。')+(i===0?'du pain 表示一些面包。':i===1?'水通常说 de l’eau，une eau 可指一种水。':i===11?'法语复数常对应阿语单数，也可说 '+say('الْعُطَل'):'')+'</p>')
})
const radicals='درس سمع سمح قبل طلب سأل عمل فعل شري بقي مشي سلم خدم جيء رأي كتب رود قرأ حبب فهم ذهب وصل نظر شرب كون قول صعد عرف لعب درس صبب طبخ خبر دخل حجج كرر زور سحب خرج دخل كلم كفي وجد'.split(' ')
const personNote=['我，男女同形','你（男），现在式与她同形','你（女），现在式注意 ي 和 ن','他，过去式用基本形','她，过去式的 تْ 不读元音','我们，男女同形','你俩，男女共用','他俩或一男一女','她俩，注意现在式开头 ت','你们，男性或混合','你们，女性','他们，男性或混合','她们，注意 نَ']
function colorVerb(word,i,j){
 const letters=word.match(/[ء-ي][\u064b-\u065f]*/g)
 const end=(j?[0,0,2,0,0,0,2,2,2,2,1,2,1]:[1,1,1,0,1,2,3,1,2,2,2,2,1])[i]
 const fused=word.endsWith('آ')&&i===7&&!j
 const start=j?letters.shift():'',tail=end&&!fused?letters.splice(-end).join(''):''
 const hint=[start?'前 '+start+'ـ':'',tail?'尾 ـ'+tail:fused?'末尾合写 آ':j?'无附加字母':'基本形'].filter(Boolean).join(' · ')
 return '<button class="say morph" data-speak="'+word+'"><bdi dir="rtl" lang="ar"><span class="pre">'+start+'</span>'+letters.join('')+'<span class="suf">'+tail+'</span></bdi> <small>🔊</small></button><div class="parts">'+hint+'</div>'
}
function grammar(v){
 const root=radicals[V.indexOf(v)]
 const [a,b,c]=v[2].split(' ')
 let note=c?'词干也会变。对照「他」'+conjug(v,3)[0]+' 和「我」'+conjug(v,0)[0]+'，再看「她们」'+conjug(v,12)[1]+'。':/[ىي]$/.test(a)?'末尾弱字母会变形或省略，注意「我、她、他们」的区别。':root==='وصل'||root==='وجد'?'现在式省去词根开头的 و。':'词干里的元音和派生字母也属于词干，不全是人称标记。'
 return '<div class="verbkey">词根 <bdi dir="rtl">'+[...root].join(' ')+'</bdi>　<span class="pre">蓝色前缀</span> · 深色词干 · <span class="suf">橙色词尾</span><p>'+note+' 过去式先看尾，现在式看首尾。直陈式末尾的 ُ 本身不表示人称。点整词听读。</p></div>'
}
for(let v of V){
let lines=people.map((p,i)=>[say(pron[i])+'<div class="parts">'+personNote[i]+'</div>',...conjug(v,i).map((w,j)=>colorVerb(w,i,j))])
let example=v[3]?'<p>'+v[3]+' '+(v[3].startsWith('j')&&!v[3].includes(' / ')?say(conjug(v,0)[/ai |suis |étais/.test(v[3])?0:1]):v[3].startsWith('il a ')?say(conjug(v,3)[0]):'')+'</p>':''
add('动词',v[0]+' · '+v[1],say(conjug(v,3)[0])+' → '+say(conjug(v,3)[1])+example,collapse('展开全部人称 · 过去 / 现在',grammar(v)+table(['主语','过去式','现在式'],lines)),lines.flat().join(' '))
}
function own(a,i){
if(a==='عِنْد'||a==='عِنْدَ')return i?'عِنْدَ'+'- كَ كِ هُ هَا نَا كُمَا هُمَا هُمَا كُمْ كُنَّ هُمْ هُنَّ'.split(' ')[i]:'عِنْدِي';let stem=a.replace(/ة$/,'ت').replace(/ى$/,'ا').replace(/ٍ$/,'ي')
if(stem==='أَب'&&i)stem+='ُو'
if(stem==='وَادي')stem='وَادِي';if(!i)return stem+(stem.endsWith('ا')?'يَ':stem.endsWith('ي')?'َّ':'ِي')
return stem+(/[اوي]$/.test(stripArabic(stem))&&/ا$|ُو$|ِي$/.test(stem)?'':'ُ')+'- كَ كِ هُ هَا نَا كُمَا هُمَا هُمَا كُمْ كُنَّ هُمْ هُنَّ'.split(' ')[i]
}
let seen=new Set()
for(let w of words){
let {fr:f,zh:z,arabic:a,category:k,tip:t}=w,x=stripArabic(a)
if(k==='字母')continue
if(k==='动词'||k==='我（过去）'){
let entry=rows.find(r=>r.k==='动词'&&r.more.includes('data-speak="'+a+'"'))
if(entry){entry.key+=norm(f+z);entry.body+=collapse(f+' · '+z,say(a)+' '+w.latin+' '+t)}
else add('短语',f+' · '+z,say(a)+' '+t)
continue}
if(/^(تحت|وسط|أثناء|عند)$/.test(x))k='介词'
else if(/^(و|لكن|ثم)$/.test(x))k='连词'
else if(/^(هنا|هناك|فقط)$/.test(x))k='副词'
else if(/^(الذي|التي)$/.test(x))k='代词'
else if(/^(لذيذ|رخيص|طازج|بارد|جيد|سوري|سورية|محبوبة|ممولة|وحيد)$/.test(x))k='形容词'
else if(k==='家庭'&&!['يد','زوجة'].includes(x)||a.includes(' ')||/^(نعم|لا|بخير|يكفي|كل|واحد|واحدة|ستة)$/.test(x))k='短语'
else if(!cats.includes(k))k='名词'
if(seen.has(a+f))continue;seen.add(a+f)
let pl=pairs[x]||Object.values(pairs).find(p=>stripArabic(p)===x)||'',m='',body=say(a)+' '+w.latin
if(x==='عند')m=collapse('我有、你有、她有',table(['人称','有'],people.map((p,i)=>[p,say(own('عِنْد',i))])))
if(k==='名词'){
let base=a.replace(/^اَلْ/,'').replace(/^ال/,'')
if(x==='الصيف')base='صَيْف';if(x==='بيض')base='بَيْضَة';if(x==='البريد')base='بَرِيد';if(x==='العربية')base='عَرَبِيَّة';if(x==='ملابس')base='ثَوْب';if(x==='ورود')base='وَرْدَة';if(x==='سادة')base='سَيِّد';if(x==='مشاكل')base='مُشْكِلَة';if(pl&&pl!==a)body+='　复 '+say(pl)
let single=words.find(q=>pairs[stripArabic(q.arabic)]===a)
if(single){base=single.arabic;body+=' 单 '+say(base)}
body+=' <small>'+(/ة$/.test(stripArabic(base))||' دار بنت شمس كأس يد أم بئر سن سماء أرض '.includes(' '+stripArabic(base)+' ')?'阴性':'阳性')+'</small>';m=collapse('所属变化 · 我的、你的、她的…','<p>用单数原形示范主格。去掉定冠词，ة 接后缀时写成 ت。</p>'+table(['所属人','所属形式'],people.map((p,i)=>[p+'的',say(own(base,i))])))
}
if(k==='形容词'&&x.endsWith('ة'))body+=' 阳性 '+say(a.replace(/َ?ة$/,''));if(k==='形容词'&&!x.endsWith('ة'))body+=' 阴性 '+say(a+'َة')
if(k==='名词'&&formPairs[a])t=formPairs[a]
add(k,f+' · '+z,body+'<p>'+t+'</p>',m)
}
for(let n=0;n<=100;n++)add('数字',n+'　'+String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+'　'+frnum(n),say(num(n)))
const names='أَلِف بَاء تَاء ثَاء جِيم حَاء خَاء دَال ذَال رَاء زَاي سِين شِين صَاد ضَاد طَاء ظَاء عَيْن غَيْن فَاء قَاف كَاف لَام مِيم نُون هَاء وَاو يَاء'.split(' ')
const examples='بَاب بَيْت تَمْرِين ثَلْج جَبَل حَلِيب خُبْز دَرْس ذَهَبَ رَأْس زَيْت سَمَاء شَمْس صَدِيق ضَابِط طَالِب ظَهْر عَيْن غُرْفَة فِيل قَمَر كِتَاب لَيْل مَاء نَهَار هَوَاء وَلَد يَد'.split(' ')
alphabet.slice(0,28).forEach(([g,name,sound],i)=>{
let stop='ادذرزو'.includes(g),forms=[g,stop?g:g+'ـ',stop?'ـ'+g:'ـ'+g+'ـ','ـ'+g]
add('字母',(g==='ز'?'Zây / ':'')+name+' · '+sound,say(names[i])+' '+say(examples[i])+'<p>'+(stop?'写完就断开，左边另起。':'两侧都能连接。')+'</p>'+table(['独立','右端','中间','左端'],forms.map? [forms.map(f=>'<b class="hand">'+f+'</b>')]:[])+collapse('手写临摹 · 从右往左','<canvas width="600" height="210" style="--glyph:'+g+'"></canvas><button onclick="this.previousElementSibling.width=600">清空</button>'))
})
for(let v of V){
for(let j of [0,1]){
let a=conjug(v,3)[j]
if(!words.some(w=>w.arabic===a))words.push(W(v[0],'他'+v[1]+(j?'':'了'),a,'','动词','','过去 '+conjug(v,3)[0]+' → 现在 '+conjug(v,3)[1]))
}}
for(let [f,z,i,j] of [['je reste','我留下',9,1],['je suis resté','我留下了',9,0],['j’ai rencontré','我遇见了',3,0],['j’ai marché','我走了',10,0],['je suis venu(e)','我来了',13,0],['j’ai vu','我看见了',14,0],['j’étudie','我学习',0,1],['j’écris','我写',15,1],['j’aime','我喜欢',18,1]]){
let a=conjug(V[i],0)[j];add('动词',f+' · '+z,say(a)+' 第一人称单数 · '+(j?'现在':'过去')+' · '+V[i][0],rows.find(r=>r.k==='动词'&&r.title.startsWith(V[i][0])).more);words.push(W(f,z,a,'','动词','','第一人称单数，男女同形。'))
}
add('名词','passeport · 护照',say('جَوَاز سَفَر')+' 复 '+say('جَوَازَات سَفَر'),collapse('所属变化 · 后缀接在最后一个词',table(['所属人','护照'],people.map((p,i)=>[p,say('جَوَازُ سَفَرِ'+ 'ي كَ كِ هِ هَا نَا كُمَا هِمَا هِمَا كُمْ كُنَّ هِمْ هِنَّ'.split(' ')[i])]))))
add('介词','vers toi / sur vous · 接人称后缀',say('إِلَيْكَ')+' / '+say('عَلَيْكُمْ'),collapse('对照所有人称',table(['人称','向','在…上'],people.map((p,i)=>[p,...['إِلَي','عَلَي'].map(b=>say(b+'َّ ْكَ ْكِ ْهِ ْهَا ْنَا ْكُمَا ْهِمَا ْهِمَا ْكُمْ ْكُنَّ ْهِمْ ْهِنَّ'.split(' ')[i]))]))))
const tips={冠词:'主格示例。先看左边的泛指，再听右边加 ال 的特指。停顿时通常省略格尾。',名词:'先记单数和复数，再展开所属表。语法性别和生理性别有区别。',动词:'先听「他过去 → 他现在」，再换主语。现在式为直陈式。',数字:'单独数数用主格。21 起个位在前，و 连接十位。搭配名词时，3–10 与单数名词的性别相反。',字母:'按从右到左的顺序看词首、词中、词尾。实际字形取决于相邻字母能否相连。',介词:'介词后的名词用属格。إِلَى 和 عَلَى 接代词时末尾变成 ي。',形容词:'形容词一般放在名词后，性、数和定指与名词一致。非人复数通常配阴性单数。',代词:'我、我们不分男女。你、他、她要分。',专名:'专名本身通常已是特指。',疑问词:'مَنْ 问人，مَا 问事物，هَلْ 问是或否。',短语:'整句跟读，再替换人称。عِنْدِي 表示我有。',连词:'وَ 直接连写在下一词前。',副词:'用时间和地点词补充动作发生的背景。'}
const pinData=`动词|zara visité|il a visité|他拜访了|زَارَ|zāra
动词|yazuru|il visite|他拜访|يَزُورُ|yazūru
动词||il était|他曾是|كَانَ|kāna
动词|yuridu|il veut|他想要|يُرِيدُ|yurīdu
动词|shaliba boire|boire|他喝了|شَرِبَ|shariba
动词|chalbtu|j’ai bu|我喝了|شَرِبْتُ|sharibtu
动词||étudier|他学习了|دَرَسَ|darasa
动词|datara entrer|entrer|他进去了|دَخَلَ|dakhala
动词|dararra faire entrer|faire entrer|他让人进入|أَدْخَلَ|adkhala
动词|masal arriver|arriver|他到达了|وَصَلَ|waṣala
动词|cuisiner tabuha|cuisiner|他做饭了|طَبَخَ|ṭabakha
动词|kataba|écrire|他写了|كَتَبَ|kataba
动词|daraba aller|aller|他去了|ذَهَبَ|dhahaba
动词|faralta|tu as fait (M)|你做了（男）|فَعَلْتَ|faʿalta
名词|bayt|maison|房子|بَيْت|bayt
名词|bab porte|porte|门|بَاب|bāb
名词|balade pays|pays|国家|بَلَد|balad
名词|barid la poste|la poste|邮局|الْبَرِيد|al-barīd
名词|thaouth taureau|taureau|公牛|ثَوْر|thawr
名词||montagne|山|جَبَل|jabal
名词|baral mer|mer|海|بَحْر|baḥr
名词|bolj tour|tour|塔|بُرْج|burj
名词||journal|报纸|جَرِيدَة|jarīda
名词||voiture|汽车|سَيَّارَة|sayyāra
名词|chala rue|rue|街道|شَارِع|shāriʿ
名词|kitale train|train|火车|قِطَار|qiṭār
名词|mouchkila|problème|难题|مُشْكِلَة|mushkila
名词|hatla|vacances|假期|عُطْلَة|ʿuṭla
名词|madarasa|école|学校|مَدْرَسَة|madrasa
饮食|dajaj poulet|poulet|鸡肉|دَجَاج|dajāj
饮食|houbz pain|pain|面包|خُبْز|khubz
饮食||thé|茶|شَاي|shāy
饮食|houdal légume|légumes|蔬菜|خُضَار|khuḍār
饮食||œufs|鸡蛋|بَيْض|bayḍ
饮食||jus d’orange|橙汁|عَصِيرُ الْبُرْتُقَالِ|ʿaṣīru l-burtuqāli
饮食|nabit vin|vin|葡萄酒|نَبِيذ|nabīdh
对比|sap difficile|difficile|困难的|صَعْب|ṣaʿb
对比||petit|小的|صَغِير|ṣaghīr
对比|cabile grand|grand|大的|كَبِير|kabīr
对比||il y a|有、存在|هُنَاكَ|hunāka
名词|dal|maison|家宅（阴性）|دَار|dār
待确认|bal|mais plutôt|而是|بَلْ|bal
名词|ami|ami|朋友（男）|صَدِيق|ṣadīq
待确认|opti|ma sœur|我的姐妹|أُخْتِي|ukhtī
待确认|faralo|ils ont fait|他们做了|فَعَلُوا|faʿalū`.split('\n').map(l=>l.split('|'))
const notes={
daraba:'去是 dhahaba，开头 dh 像英语 this 的 th。ḍaraba ضَرَبَ 是「打」。',
barid:'邮政 barīd 后一个元音拉长。冷的 bārid 前一个拉长。',
datara:'中间 kh 是摩擦音 خ，末尾是 l。',dararra:'开头加 أَ，比较 دَخَلَ 和 أَدْخَلَ。',
chalbtu:'shariba → sharibtu，保留 r，结尾 -tu 表示我。',masal:'到达用 waṣala，现在式 yaṣilu。',thaouth:'th 像英语 think 的 th，结尾 r。',nabit:'结尾 dh 像英语 this 的 th。',kitale:'长音在 ā，末尾 r。',faralta:'ʿ 是 ع 的喉音，-ta 表示你（男）。',faralo:'也可能是 فَعَلَ faʿala（他做了）等近音，需核对原句。',
dal:'阴性，复数 دِيَار。注意结尾 ر，和字母 دَال 不同。',ami:'女单 صَدِيقَة，男或混合复数 أَصْدِقَاء，女复 صَدِيقَات。',bal:'也可能是 بَال bāl（心思）。',opti:'原音未确定。火车是 قِطَار qiṭār。只有法语为 ma sœur 时，才对应 أُخْتِي ukhtī。',zara:'若指我拜访了，用 زُرْتُ zurtu。',hatla:'开头是 ع，后面是重音 ṭ。',baral:'ḥ 是 ح，结尾 r。'}
pinData.unshift(['动词','','dire / il a dit','他说了','قَالَ','qāla'],['动词','','faire / il a fait','他做了','فَعَلَ','faʿala'])
const pins=pinData.map(([group,alias,f,z,a,latin])=>{
let old=rows.find(r=>r.more&&r.more.includes('data-speak="'+a+'"')&&r.k==='动词')||rows.find(r=>r.body.includes('data-speak="'+a+'"')&&r.k!=='冠词')
let note=notes[alias.split(' ')[0]]||''
if(alias==='opti')return {k:'★ 重点',group,title:'opti · 原音待核对',key:'opti',body:'train '+say('قِطَار')+' qiṭār<br>ma sœur '+say('أُخْتِي')+' ukhtī<p>'+note+'</p>',more:''}
let w=W(f,z,a,latin,group==='动词'?'动词':'重点','',''+note)
if(group!=='待确认'){w.pinAlias=alias;let twin=words.find(t=>t.arabic===a);if(twin)twin.pinAlias=alias;else words.push(w)}
return {k:'★ 重点',group,w,title:f+' · '+z,key:norm([alias,f,z,a,latin].join(' ')),body:say(a)+' <b class="reading">'+latin+'</b>'+(note?'<p>'+note+'</p>':''),more:(alias?collapse('查看原记音',alias):'')+(old?.more||'')}
})
for(const [i,fr,zh,ar,latin,first,tip] of [
 [0,'il dit','他说','يَقُولُ','yaqūlu','قُلْتُ','说的过去式换成「我」时，长音 ā 变短，读 qultu。'],
 [1,'il fait','他做','يَفْعَلُ','yafʿalu','فَعَلْتُ','做的过去式看结尾。-tu 是我，-ta 是你（男），-ti 是你（女）。']
]){
 const r=pins[i]
 r.key+=norm(fr+zh+ar+latin+first)
 r.w.tip=tip
 r.body+='<p>现在 · '+fr+'</p>'+say(ar)+' <b class="reading">'+latin+'</b><p>我（过去） '+say(first)+'</p><p>'+tip+'</p>'
 r.now=W(fr,zh,ar,latin,'动词','',tip)
}
const practicePins = pins.filter(r=>r.group!=='待确认').flatMap(r=>r.now?[r.w,r.now]:[r.w])
function groupVerb(heading, labels) {
  const members = labels.map(label=>pins.find(r=>r.w?.fr===label))
  const [first,...rest] = members
  if(members.some(r=>!r)) return
  const body = members.map(r=>'<p><b>'+r.title+'</b></p>'+r.body).join('')
  pins[pins.indexOf(first)] = {...first,title:heading,key:norm(heading)+members.map(r=>r.key).join(''),body,more:first.more}
  for(const r of rest) pins.splice(pins.indexOf(r),1)
}
groupVerb('visiter / rendre visite à · 参观／拜访',['il a visité','il visite'])
groupVerb('boire · 喝',['boire','j’ai bu'])
groupVerb('faire · 做',['faire / il a fait','tu as fait (M)'])
for(const [fr,zh,ar,latin,group,category] of [
  ['dans','在……里','فِي','fī','介词','介词'],
  ['restaurant','餐馆','مَطْعَم','maṭʿam','名词','地点']
]){
  const w = words.find(entry=>entry.arabic===ar)||W(fr,zh,ar,latin,category)
  pins.push({k:'★ 重点',group,w,title:fr+' · '+zh,key:norm(fr+zh+ar+latin),body:say(ar)+' <b class="reading">'+latin+'</b>',more:''})
  practicePins.push(w)
}
window.examPins=[...new Map(practicePins.map(w=>[w.arabic,w])).values()]
const ride = W('prendre un moyen de transport (il a pris)', '他乘坐了（交通工具）', 'رَكِبَ', 'rakiba', '动词', 'ر ك ب')
const rideTitle = 'prendre un moyen de transport · 乘坐'
pins.push({k:'★ 重点',group:'动词',w:ride,title:rideTitle,
  key:norm(rideTitle+' rakiba رَكِبَ يَرْكَبُ prendre le train'),
  body:'<p>他乘坐了 '+say(ride.arabic)+' rakiba</p><p>他乘坐／正在乘坐 '+say('يَرْكَبُ')+' yarkabu</p><p>他坐了火车 '+say('رَكِبَ الْقِطَارَ')+'</p>',more:''})
if(!words.some(w=>w.arabic===ride.arabic)) words.push(ride)
window.examPins.push(ride)

const orangePin = pins.find(r=>r.w?.fr==='jus d’orange')
if(orangePin){
  const orange = W('jus d’orange','橙汁','عَصِيرُ بُرْتُقَال','ʿaṣīru burtuqāl','重点')
  orange.audio = 'عَصِيرُ بُرْتُقَالْ'
  window.examPins[window.examPins.indexOf(orangePin.w)]=orange
  Object.assign(orangePin,{w:orange,key:orangePin.key+norm(orange.arabic+' '+orange.latin),
    body:'<button class="say" lang="ar" dir="rtl" data-speak="'+orange.audio+'">'+orange.arabic+' <small>🔊</small></button> <b class="reading">'+orange.latin+'</b><p>不带定冠词；词卡按停顿读。</p>'})
}

$('desk').insertAdjacentHTML('beforebegin','<section id="priorityQuiz" class="view" aria-labelledby="priorityQuizTitle"><div class="section-heading"><div><p class="eyebrow">只从置顶重点抽题</p><h2 id="priorityQuizTitle">重点词汇测试</h2></div><span class="counter" id="priorityQuizCount"></span></div><div class="quiz-card" id="priorityQuizCard"></div><button type="button" class="secondary-button" data-view="desk">返回对照速记</button></section>')
$('kinds').insertAdjacentHTML('afterend','<button type="button" class="primary-button" id="priorityQuizStart">★ 开始重点词测试</button>')
let priorityRound=[], priorityMissed=[], priorityAt=0
function startPriorityQuiz(pool) {
  priorityRound=shuffle(pool)
  priorityMissed=[]
  priorityAt=0
  switchView('priorityQuiz')
  drawPriorityQuiz(false)
}
function drawPriorityQuiz(revealed) {
  const size=priorityRound.length, card=$('priorityQuizCard'), word=priorityRound[priorityAt]
  $('priorityQuizCount').textContent=Math.min(priorityAt+1,size)+' / '+size
  card.innerHTML=word
    ? '<div class="quiz-prompt">'+word.fr+'</div><p class="memory">'+word.zh+' · 先说出阿语，再对答案。</p>'+
      (revealed ? '<div class="quiz-answer"><div class="arabic" dir="rtl" lang="ar">'+word.arabic+'</div><div class="latin">'+word.latin+'</div>'+audioButton(word.audio||word.arabic)+'</div><div class="quiz-buttons"><button type="button" class="forget-button" data-priority-action="miss">没想起来</button><button type="button" class="know-button" data-priority-action="known">答对了</button></div>' : '<button type="button" class="primary-button" data-priority-action="reveal">显示答案</button>')
    : '<div class="quiz-prompt">本轮记住 '+(size-priorityMissed.length)+' / '+size+'</div><div class="quiz-buttons">'+
      (priorityMissed.length ? '<button type="button" class="primary-button" data-priority-action="retry">只重测错词</button>' : '')+
      '<button type="button" class="secondary-button" data-priority-action="restart">重测全部重点</button></div>'
}
$('priorityQuizStart').addEventListener('click',()=>startPriorityQuiz(window.examPins))
$('priorityQuizCard').addEventListener('click',event=>{
  const action=event.target.closest('[data-priority-action]')?.dataset.priorityAction
  if(action==='retry') return startPriorityQuiz(priorityMissed)
  if(action==='restart') return startPriorityQuiz(window.examPins)
  if(action==='reveal') return drawPriorityQuiz(true)
  if(!['miss','known'].includes(action)||!priorityRound[priorityAt]) return
  if(action==='miss') priorityMissed.push(priorityRound[priorityAt])
  priorityAt++
  drawPriorityQuiz(false)
})
rows.unshift(...pins)
cats.unshift('★ 重点')
cat=cats[0]
tips[cat]=pins.length+' 张重点卡 · 先听再跟读。ā ī ū 拉长，ʿ 表示 ع。待确认的 3 张不参加重点混刷。'
let turn=0
function drill(){
let v=V[Math.floor(turn/2)%V.length],i=[0,1,2,3,4,5,7,9,10,11,12][Math.floor(turn/2)%11],j=Math.floor(turn/4)%2
let noun=words.filter(w=>pairs[stripArabic(w.arabic)])[Math.floor(turn/2)%Object.keys(pairs).length]
let a=turn%2?pairs[stripArabic(noun.arabic)]:conjug(v,i)[j]
let opts=turn%2?[a,noun.arabic,own(noun.arabic,0)]:[a,...new Set(people.map((_,n)=>conjug(v,n)[j]).filter(b=>b!==a))].slice(0,3)
$('results').innerHTML='<article><small>第 '+(turn+1)+' 题</small><h3>'+(turn%2?noun.fr+' · '+noun.zh+' 的复数':v[0]+' · '+v[1]+' / '+people[i]+(j?' 现在':' 过去'))+'</h3>'+shuffle(opts).map(o=>'<button class="say" data-choice="'+o+'">'+o+'</button>').join(' ')+'<p id="feedback">选一个词形，答完可以听读。</p></article>'
$('results').onclick=e=>{let b=e.target.dataset.choice;if(!b)return;$('feedback').innerHTML=(a===b?'答对了！':'再对照一次。')+say(a)+'<p>'+(turn%2?'单数 '+say(noun.arabic)+' → 复数 '+say(a):'过去 → 现在 '+conjug(v,i).map(say).join(' → '))+'</p><button class="primary-button" onclick="turn++;drill()">下一题 →</button>'}
}
function draw(){
let q=norm($('find').value),list=rows.filter(r=>q?r.key.includes(q):r.k===cat)
if(q)list.sort((a,b)=>Number(!!b.group)-Number(!!a.group)||Number(b.key.startsWith(q))-Number(a.key.startsWith(q))||Number(norm(b.title).startsWith(q))-Number(norm(a.title).startsWith(q)))
$('kinds').innerHTML=cats.map(c=>'<button class="filter '+(!q&&cat===c?'selected':'')+'" data-cat="'+c+'">'+c+'</button>').join('')
$('guide').textContent=q?'跨分类找到 '+list.length+' 条':tips[cat]
if(!q&&cat==='快练'){$('guide').textContent='交替练动词和单复数，先想再选。';return drill()}
$('results').innerHTML=list.map(r=>'<article class="'+(r.group?'pin '+r.group:'')+'"><small>'+(r.group?'★ '+r.group:r.k)+'</small><h3>'+r.title+'</h3>'+r.body+r.more+'</article>').join('')||'试试法语原形或中文关键词'
}
$('find').oninput=draw
$('kinds').onclick=e=>{if(e.target.dataset.cat){cat=e.target.dataset.cat;$('find').value='';draw()}}
document.addEventListener('pointerdown',e=>{let c=e.target;if(c.tagName!=='CANVAS')return
let ctx=c.getContext('2d');ctx.lineWidth=6;ctx.strokeStyle='#126861';ctx.beginPath();c.setPointerCapture(e.pointerId)
c.onpointermove=t=>{ctx.lineTo(t.offsetX*600/c.clientWidth,t.offsetY*210/c.clientHeight);ctx.stroke()};c.onpointerup=c.onpointercancel=()=>c.onpointermove=null})
draw()
$('wordPicker').innerHTML=words.map((w,i)=>'<option value="'+i+'">'+w.zh+' · '+w.arabic+'</option>').join('')
prepareToday();renderWriting(words[0]);renderFilters();renderWordGrid();startCram('pins')
