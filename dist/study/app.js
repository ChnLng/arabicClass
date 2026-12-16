/* 数据来自用户提供的词汇清单与复习讲义。所有进度只存储在浏览器 localStorage。 */
const W = (fr, zh, arabic, latin, category, root = '', tip = '') => ({ fr, zh, arabic, latin, category, root, tip });

const words = [
  // 食物、身体、健康
  W('pain','面包','خُبْز','khubz','食物', 'خ ب ز', '同根：خَبّاز“面包师”。'),
  W('lait','牛奶','حَلِيب','ḥalīb','食物'), W('thé','茶','شَاي','shāy','食物','', '外来短词。'),
  W('poulet','鸡肉','دَجَاج','dajāj','食物'), W('œufs','鸡蛋','بَيْض','bayḍ','食物', '', '集体名词；形状像“白色”。'),
  W('riz','米饭','أَرُزّ','aruzz','食物', '', '注意末尾双 ز 的重读。'), W('huile','油','زَيْت','zayt','食物'),
  W('mûre','桑葚/莓','تُوت','tūt','食物'), W('amande','杏仁','لَوْز','lawz','食物', '', '一个杏仁：لَوْزَة。'),
  W('légumes','蔬菜','خُضَار','khuḍār','食物', '', '一个蔬菜：خُضْرَة。'), W('délicieux','美味的','لَذِيذ','ladhīdh','食物'),
  W('pas cher','便宜的','رَخِيص','rakhīṣ','食物', '', '反义词：غَالٍ（贵）。'), W('frais','新鲜的','طَازَج','ṭāzaj','食物'),
  W('froid','冷的','بَارِد','bārid','健康'), W('dent','牙齿','سِنّ','sinn','健康', '', '复数：أَسْنَان。'),
  W('santé','健康','صِحَّة','ṣiḥḥa','健康', '', '词尾 ة 常提示阴性。'), W('attention','注意','اِنْتِبَاه','intibāh','健康', 'ن ب ه', '第八式；留意词中的 ت。'),
  W('chance','运气','حَظّ','ḥaẓẓ','健康'), W('bon','好的','جَيِّد','jayyid','健康'), W('bien (en forme)','很好/身体好','بِخَيْر','bi-khayr','健康'),
  W('seul','一个/独自','وَاحِد','wāḥid','健康', 'و ح د', '同根表示“一个”。'),
  // 人、职业、家庭
  W('étudiant (m)','男学生','طَالِب','ṭālib','人物', 'ط ل ب', '词根是“请求/寻求”：寻求知识的人。'),
  W('étudiante (f)','女学生','طَالِبَة','ṭāliba','人物', 'ط ل ب', '在 طَالِب 后加 ة。'),
  W('boulanger','面包师','خَبَّاز','khabbāz','人物', 'خ ب ز', '从“面包”派生的人。'),
  W('policier','警察','شُرْطِيّ','shurṭiyy','人物', 'ش ر ط', '来自 شُرْطَة（警察）。'), W('médecin','医生','طَبِيب','ṭabīb','人物', 'ط ب ب'),
  W('officier','军官','ضَابِط','ḍābiṭ','人物'), W('pilote d’avion','飞行员','طَيَّار','ṭayyār','人物', 'ط ي ر', '来自“飞/飞行”。'),
  W('marin','水手','بَحَّار','baḥḥār','人物', 'ب ح ر', 'بَحْر 是海；“海上的人”。'), W('ministre','部长','وَزِير','wazīr','人物'),
  W('pèlerin','朝圣者','حَاجّ','ḥājj','人物', 'ح ج ج', '来自朝圣。'), W('pèlerins','朝圣者们','حُجَّاج','ḥujjāj','人物', 'ح ج ج', 'حَاجّ 的复数。'),
  W('époux','丈夫/配偶','زَوْج','zawj','人物'), W('monsieur','先生','سَيِّد','sayyid','人物'), W('une personne','一个人','شَخْص','shakhṣ','人物'),
  W('enfant (garçon)','男孩','وَلَد','walad','人物'), W('vieillard','老人','عَجُوز','ʿajūz','人物'), W('cheikh','谢赫/长者','شَيْخ','shaykh','人物'),
  W('mon oncle','我叔叔','عَمِّي','ʿammī','家庭', 'ع م م', 'عَمّ + ـي（我的）。'), W('mon voisin','我邻居','جَارِي','jārī','家庭', 'ج و ر', 'جَار + ـي（我的）。'),
  W('mon chéri','我亲爱的（男）','حَبِيبِي','ḥabībī','家庭', 'ح ب ب', 'حَبِيب + ـي。'), W('ma chérie','我亲爱的（女）','حَبِيبَتِي','ḥabībatī','家庭', 'ح ب ب', 'حَبِيبَة + ـي。'),
  W('mon fils','我儿子','اِبْنِي','ibnī','家庭', 'ا ب ن', 'اِبْن + ـي。'), W('ma main','我的手','يَدِي','yadī','家庭', 'ي د ي', 'يَد + ـي。'),
  W('main','手','يَد','yad','家庭', 'ي د ي'), W('armée','军队','جَيْش','jaysh','人物'), W('taureau','公牛','ثَوْر','thawr','人物'), W('ours','熊','دُبّ','dubb','人物'),
  // 地点、物品、抽象词
  W('maison','房子','بَيْت','bayt','地点', 'ب ي ت'), W('des maisons','房子们','بُيُوت','buyūt','地点', 'ب ي ت', '不规则“破碎复数”。'),
  W('porte','门','بَاب','bāb','地点'), W('tour','塔','بُرْج','burj','地点'), W('monastère','修道院','دَيْر','dayr','地点'), W('puits','井','بِئْر','biʾr','地点'),
  W('la poste','邮局','اَلْبَرِيد','al-barīd','地点'), W('vallée','山谷','وَادٍ','wādin','地点'), W('mer','海','بَحْر','baḥr','地点', 'ب ح ر', '同根：بَحَّار“水手”。'),
  W('neige','雪','ثَلْج','thalj','地点'), W('nuit','夜晚','لَيْل','layl','地点', '', '反义：نَهَار（白天）。'), W('couronne','王冠','تَاج','tāj','地点'),
  W('queue','尾巴','ذَيْل','dhayl','地点'), W('guide','指南/向导','دَلِيل','dalīl','地点'), W('l’État','国家','دَوْلَة','dawla','地点', '', '词尾 ة 是阴性。'),
  W('vêtement','衣服','ثَوْب','thawb','地点'), W('vêtements','衣服们','مَلَابِس','malābis','地点', 'ل ب س', 'لِبَاس（衣服）的复数。'),
  W('bus','公交车','حَافِلَة','ḥāfila','地点', '', '词尾 ة 是阴性。'), W('pays','国家/乡村','بَلَد','balad','地点'),
  W('dialogue','对话','حِوَار','ḥiwār','抽象', 'ح و ر'), W('montage','组合/装配','تَرْكِيب','tarkīb','抽象', 'ر ك ب', '第二式名词：组合。'),
  W('histoire (date)','历史/日期','تَارِيخ','tārīkh','抽象'), W('leçon (cours)','课','دَرْس','dars','抽象', 'د ر س', '与“学习、教”同根。'),
  W('algèbre','代数','جَبْر','jabr','抽象'), W('gauche','左边','يَسَار','yasār','抽象', '', '反义：يَمِين（右）。'),
  W('sous (en-dessous)','在下面','تَحْت','taḥta','抽象', '', '反义：فَوْق（上面）。'), W('il y a','有/那里有','هُنَاك','hunāk','抽象'),
  W('et','和','وَ','wa','抽象', '', '连接词；通常附着在下一个词上。'), W('un (le chiffre)','一','وَاحِد','wāḥid','抽象', 'و ح د'),
  W('qui (m. relatif)','……的那个（阳性）','اَلَّذِي','alladhī','抽象'), W('qui (f. relatif)','……的那个（阴性）','اَلَّتِي','allatī','抽象'),
  W('roses','玫瑰','وُرُود','wurūd','地点', 'و ر د', 'وَرْدَة 是一朵玫瑰。'), W('radar','雷达','رَادَار','rādār','地点', '', '外来词。'),
  W('Paris','巴黎','بَارِيس','Bārīs','专名'), W('Rabat','拉巴特','اَلرِّبَاط','Ar-Ribāṭ','专名', '', '带定冠词 اَل。'), W('Beyrouth','贝鲁特','بَيْرُوت','Bayrūt','专名'),
  W('Lucie','露西','لُوسِي','Lūsī','专名'), W('Lucile','露西尔','لُوسِيل','Lūsīl','专名'), W('Rachid','拉希德','رَشِيد','Rashīd','专名'),
  W('Liza','莉萨','لِيزَا','Līzā','专名'), W('ZAY','字母 zāy','زَاي','zāy','字母', '', '阿拉伯字母 ز 的名字。'),
  // 动词：过去第三人称、现在第三人称
  W('il a étudié','他学习了','دَرَسَ','darasa','动词', 'د ر س', '现在：يَدْرُسُ；同根有课、教。'), W('il étudie','他学习','يَدْرُسُ','yadrusu','动词', 'د ر س'),
  W('il est sorti','他出去了','خَرَجَ','kharaja','动词', 'خ ر ج', '现在：يَخْرُجُ。'), W('il sort','他出去','يَخْرُجُ','yakhruju','动词', 'خ ر ج'),
  W('il a bu','他喝了','شَرِبَ','shariba','动词', 'ش ر ب', '现在：يَشْرَبُ。'), W('il boit','他喝','يَشْرَبُ','yashrabu','动词', 'ش ر ب'),
  W('il a cuisiné','他做饭了','طَبَخَ','ṭabakha','动词', 'ط ب خ', '现在：يَطْبُخُ。'), W('il cuisine','他做饭','يَطْبُخُ','yaṭbukhu','动词', 'ط ب خ'),
  W('il a demandé','他请求了','طَلَبَ','ṭalaba','动词', 'ط ل ب', '现在：يَطْلُبُ；同根：学生。'), W('il demande','他请求','يَطْلُبُ','yaṭlubu','动词', 'ط ل ب'),
  W('arriver','到达了','وَصَلَ','waṣala','动词', 'و ص ل', '现在：يَصِلُ。'), W('il arrive','他到达','يَصِلُ','yaṣilu','动词', 'و ص ل'),
  W('il a enseigné','他教了','دَرَّسَ','darrasa','动词', 'د ر س', '第二式：加重中间辅音，有“使学习/教”的意思。'), W('il enseigne','他教','يُدَرِّسُ','yudarrisu','动词', 'د ر س'),
  W('répéter','重复了','كَرَّرَ','karrara','动词', 'ك ر ر', '第二式：中间辅音重读。'), W('il répète','他重复','يُكَرِّرُ','yukarriru','动词', 'ك ر ر'),
  W('faire le pèlerinage','朝圣了','حَجَّ','ḥajja','动词', 'ح ج ج', '同根：朝圣者。'), W('il fait le pèlerinage','他朝圣','يَحُجُّ','yaḥujju','动词', 'ح ج ج'),
  W('faire entrer','使进入了','أَدْخَلَ','adkhala','动词', 'د خ ل', '第四式 أ + 进入 = 使进入。'), W('il fait entrer','他使进入','يُدْخِلُ','yudkhilu','动词', 'د خ ل'),
  W('informer','告知了','أَخْبَرَ','akhbara','动词', 'خ ب ر', '第四式：前面多了 أ。'), W('il informe','他告知','يُخْبِرُ','yukhbiru','动词', 'خ ب ر'),
  W('aimer','爱了','أَحَبَّ','aḥabba','动词', 'ح ب ب', '第四式；同根：亲爱的。'), W('il aime','他爱','يُحِبُّ','yuḥibbu','动词', 'ح ب ب'),
  W('il est entré','他进入了','دَخَلَ','dakhala','动词', 'د خ ل', '现在：يَدْخُلُ。'), W('il entre','他进入','يَدْخُلُ','yadkhulu','动词', 'د خ ل'),
  W('il a tiré','他拉了','سَحَبَ','saḥaba','动词', 'س ح ب', '现在：يَسْحَبُ。'), W('il tire','他拉','يَسْحَبُ','yashabu','动词', 'س ح ب'),
  W('il veut','他想要','أَرَادَ','arāda','动词', 'ر و د', '空心动词；现在：يُرِيدُ。'), W('il veut','他想要','يُرِيدُ','yurīdu','动词', 'ر و د'),
  W('il a visité','他访问了','زَارَ','zāra','动词', 'ز و ر', '现在：يَزُورُ；同一个词也表示“拜访”。'), W('il visite','他访问','يَزُورُ','yazūru','动词', 'ز و ر'),
  // 第一人称过去时
  W('je suis allé','我去了','ذَهَبْتُ','dhahabtu','我（过去）', 'ذ ه ب', '把“他去了”ذَهَبَ 的结尾 ـَ 换成 ـْتُ。'),
  W('j’ai visité','我访问了','زُرْتُ','zurtu','我（过去）', 'ز و ر', '来自 زَارَ；空心动词变化更短。'),
  W('j’ai étudié','我学习了','دَرَسْتُ','darastu','我（过去）', 'د ر س', 'دَرَسَ + ـْتُ。'), W('je suis sorti','我出去了','خَرَجْتُ','kharajtu','我（过去）', 'خ ر ج', 'خَرَجَ + ـْتُ。'),
  W('je suis entré','我进入了','دَخَلْتُ','dakhaltu','我（过去）', 'د خ ل', 'دَخَلَ + ـْتُ。'), W('j’ai tiré','我拉了','سَحَبْتُ','saḥabtu','我（过去）', 'س ح ب', 'سَحَبَ + ـْتُ。'),
  W('j’ai bu','我喝了','شَرِبْتُ','sharibtu','我（过去）', 'ش ر ب', 'شَرِبَ + ـْتُ；中间 i 保留。')
];

// 新增清单。提示中优先写出单数/复数与阳性/阴性；空白词根表示先作为整体记忆。
const extraWordsRaw = `
histoire (conte)|故事|قِصَّة|qiṣṣa|抽象||单数阴性；复数：قِصَص。不要和 تَارِيخ（历史）混淆。
étudiants|男学生们|طُلَّاب|ṭullāb|人物|ط ل ب|男单 طَالِب，女单 طَالِبَة，男/混合复数 طُلَّاب，女复 طَالِبَات。
médecin (f)|女医生|طَبِيبَة|ṭabība|人物|ط ب ب|男单 طَبِيب；女单 طَبِيبَة；男/混合复数 أَطِبَّاء；女复 طَبِيبَات。
syrien|叙利亚人（男）|سُورِيّ|sūriyy|人物||男单 سُورِيّ；女单 سُورِيَّة；男复 سُورِيُّون；女复 سُورِيَّات。
syrienne|叙利亚人（女）|سُورِيَّة|sūriyya|人物||阴性在阳性 سُورِيّ 后加 ة。
(un) œuf|一个鸡蛋|بَيْضَة|bayḍa|食物||单数阴性 بَيْضَة；集体/复数意义常用 بَيْض。
révolution|革命|ثَوْرَة|thawra|抽象|ث و ر|单数阴性 ثَوْرَة；复数 ثَوْرَات；不要和 ثَوْر（公牛）混淆。
île|岛|جَزِيرَة|jazīra|地点||单数阴性；复数 جُزُر。
six|六|سِتَّة|sitta|数字||基数词“六”。
messieurs|先生们|سَادَة|sāda|人物||سَيِّد（先生，男单）→ سَادَة（复数）。
la table de Rachid|拉希德的桌子|طَاوِلَةُ رَشِيد|ṭāwilatu Rashīd|短语||属格结构：先物品，后主人；第一个词不用 ال。
le journal de la vie|生命日报|جَرِيدَةُ الحَيَاة|jarīdatu l-ḥayāh|短语||属格结构：جَرِيدَة（报纸）+ الحَيَاة（生命）。
Najat|纳贾特（女名）|نَجَاة|Najāt|专名||常见女名，意为得救/拯救。
début|开始|بِدَايَة|bidāya|抽象||单数阴性；反义词 نِهَايَة（结束）。
nouvelle|消息/新闻|خَبَر|khabar|抽象|خ ب ر|复数 أَخْبَار；同根动词 أَخْبَرَ“告知”。
voiture|汽车|سَيَّارَة|sayyāra|地点||单数阴性；复数 سَيَّارَات。
une (féminin)|一个（阴性）|وَاحِدَة|wāḥida|数字|و ح د|阳性 وَاحِد；阴性 وَاحِدَة。数词与名词性别配合。
journal|报纸|جَرِيدَة|jarīda|抽象||单数阴性；复数 جَرَائِد。
épouse|妻子|زَوْجَة|zawja|家庭||زوج 可以指配偶；زوجة 专指妻子；复数 زوجات。
bien aimée|心爱的（女）|مَحْبُوبَة|maḥbūba|家庭|ح ب ب|阳性 مَحْبُوب；阴性 مَحْبُوبَة。
financée|被资助的（女）|مُمَوَّلَة|mumawwala|形容词|م و ل|阳性 مُمَوَّل；阴性加 ة。
bien|好的/好|خَيْر|khayr|抽象||可出现在 بِخَيْر（很好）。
au milieu|在中间|وَسْط|wasaṭ|抽象||说 في الوَسْط = 在中间。
oiseau|鸟|طَائِر|ṭāʾir|自然|ط ي ر|复数 طُيُور；同根：طَيَّار（飞行员）。
mon passeport|我的护照|جَوَازُ سَفَرِي|jawāzu safarī|短语||جَوَاز سَفَر（护照）+ ـي（我的）。
madame|女士|سَيِّدَة|sayyida|人物||阳性 سَيِّد；阴性 سَيِّدَة；女复 سَيِّدَات。
loin|远的|بَعِيد|baʿīd|形容词||阴性 بَعِيدَة；反义 قَرِيب（近）。
serviteur|仆人/服务员|خَادِم|khādim|人物|خ د م|女单 خَادِمَة；男复 خُدَّام；女复 خَادِمَات。
Abdel (prénom)|阿卜杜勒（名字组成）|عَبْد|ʿabd|专名||意为仆人，常与 الله 等词组成名字。
petit|小的|صَغِير|ṣaghīr|形容词||阴性 صَغِيرَة；男复 صِغَار/صَغِيرُون；女复 صَغِيرَات。
difficile|困难的|صَعْب|ṣaʿb|形容词||阴性 صَعْبَة；反义 سَهْل（容易）。
rue|街道|شَارِع|shāriʿ|地点||复数 شَوَارِع。
exposition|展览|مَعْرِض|maʿriḍ|地点|ع ر ض|复数 مَعَارِض；与 عَرْض（展示/报告）同根。
l’arabe|阿拉伯语|العَرَبِيَّة|al-ʿarabiyya|语言||العَرَبِيّ（阿拉伯的，男）→ العَرَبِيَّة（阿拉伯语/女）。
exposé|报告/展示|عَرْض|ʿarḍ|抽象|ع ر ض|同根：مَعْرِض（展览）。
heure|小时/点钟|سَاعَة|sāʿa|时间||单数阴性；复数 سَاعَات；“手表”也说 ساعة。
vendeur|卖家|بَائِع|bāʾiʿ|人物|ب ي ع|女单 بَائِعَة；男复 بَائِعُون。
Tarik|塔里克（男名）|طَارِق|Ṭāriq|专名|ط ر ق|常见男名。
heureux|快乐的/萨义德（男名）|سَعِيد|saʿīd|形容词||阴性 سَعِيدَة；也用作男名。
dans|在……里|فِي|fī|介词||介词后名词通常用属格读音；初学先记搭配。
campagne|乡村|رِيف|rīf|地点||乡村/农村。
ami|朋友（男）|صَدِيق|ṣadīq|人物|ص د ق|女单 صَدِيقَة；男复 أَصْدِقَاء；女复 صَدِيقَات。
train|火车|قِطَار|qiṭār|地点||复数 قِطَارَات。
pays (pluriel)|国家们|بِلَاد|bilād|地点|ب ل د|بَلَد（国家/城镇，单数）→ بِلَاد（复数）。
tout|全部/每个|كُلّ|kull|抽象||常接名词：كُلّ يَوْم = 每天。
gentille|友善的（女）|لَطِيفَة|laṭīfa|形容词||阳性 لَطِيف；阴性加 ة。
cahier|笔记本|دَفْتَر|daftar|地点||复数 دَفَاتِر。
chiens|狗（复数）|كِلَاب|kilāb|自然||单数 كَلْب；复数 كِلَاب。
ça suffit|够了|يَكْفِي|yakfī|短语|ك ف ي|现在式“足够”；كَفَى! 也表示“够了”。
livre|书|كِتَاب|kitāb|地点|ك ت ب|复数 كُتُب；同根动词 كَتَبَ“写”。
pendant|在……期间|أَثْنَاء|athnāʾ|介词||常说 أَثْنَاءَ + 名词。
mairie|市政府/市政厅|بَلَدِيَّة|baladiyya|地点|ب ل د|来自 بَلَد；词尾 ة 为阴性。
table|桌子|طَاوِلَة|ṭāwila|地点||单数阴性；复数 طَاوِلَات。
sucre|糖|سُكَّر|sukkar|食物||糖。
menteur|说谎者（男）|كَذَّاب|kadhdhāb|人物|ك ذ ب|女单 كَذَّابَة；表示经常说谎的人。
long|长的|طَوِيل|ṭawīl|形容词||阴性 طَوِيلَة；反义 قَصِير。
court|短的|قَصِير|qaṣīr|形容词||阴性 قَصِيرَة；反义 طَوِيل。
proche|近的|قَرِيب|qarīb|形容词||阴性 قَرِيبَة；反义 بَعِيد。
seulement|只/仅仅|فَقَط|faqaṭ|抽象||只、仅仅。
grand|大的|كَبِير|kabīr|形容词||阴性 كَبِيرَة；男复 كِبَار/كَبِيرُون。
chien|狗|كَلْب|kalb|自然||复数 كِلَاب。
passeport|护照|جَوَاز سَفَر|jawāz safar|地点||字面“旅行许可”；复数 جَوَازَات سَفَر。
problèmes|问题们|مَشَاكِل|mashākil|抽象|ش ك ل|单数 مُشْكِلَة；复数不规则 مَشَاكِل。
école|学校|مَدْرَسَة|madrasa|地点|د ر س|单数阴性；复数 مَدَارِس；与“学习/课”同根。
vacances|假期|عُطْلَة|ʿuṭla|时间||常用单数表示假期；复数 عُطَل。
âne|驴|حِمَار|ḥimār|自然||复数 حَمِير。
nord|北方|شَمَال|shamāl|地点||反义 جَنُوب（南方）。
parole|话语|كَلَام|kalām|抽象|ك ل م|同根动词 تَكَلَّمَ“说话”。
restaurant|餐馆|مَطْعَم|maṭʿam|地点|ط ع م|复数 مَطَاعِم；来自“吃/食物”。
lune|月亮|قَمَر|qamar|自然||月亮。
avec|和/带着|مَعَ|maʿa|介词||和、带着。
paix|和平|سَلَام|salām|抽象|س ل م|和平；你好也说 سلام。
viande|肉|لَحْم|laḥm|食物||肉。
université|大学|جَامِعَة|jāmiʿa|地点|ج م ع|单数阴性；复数 جَامِعَات。
soleil|太阳|شَمْس|shams|自然||语法上为阴性；定冠词读作 ash-shams。
jour|白天/一天|يَوْم|yawm|时间||复数 أَيَّام；夜晚是 لَيْل。
l’été|夏天|الصَّيْف|aṣ-ṣayf|时间||定冠词 ال 在太阳字母 ص 前同化。
depuis|自从/从|مُنْذُ|mundhu|介词||自从、从。
sud|南方|جَنُوب|janūb|地点||反义 شَمَال。
savon|肥皂|صَابُون|ṣābūn|地点||肥皂。
texte|文本|نَصّ|naṣṣ|抽象||复数 نُصُوص。
chez / avoir|在……处/有|عِنْد|ʿinda|短语||عِنْدِي=我有；عِنْدَك=你有；字面“在我这里”。
année|年|سَنَة|sana|时间||复数 سَنَوَات/سِنِين。
hôtel|酒店|فُنْدُق|funduq|地点||复数 فَنَادِق。
française|法国的（女）|فَرَنْسِيَّة|faransiyya|形容词||阳性 فَرَنْسِيّ；阴性加 ة。
français|法国的（男）|فَرَنْسِيّ|faransiyy|形容词||女单 فَرَنْسِيَّة；男复 فَرَنْسِيُّون；女复 فَرَنْسِيَّات。
excellent|极好的|مُمْتَاز|mumtāz|形容词||阴性 مُمْتَازَة。
vin|葡萄酒|نَبِيذ|nabīdh|食物||葡萄酒。
mais|但是|لَكِن|lākin|抽象||但是。
mois|月|شَهْر|shahr|时间||复数 شُهُور/أَشْهُر。
qui ?|谁？|مَنْ|man|疑问词||问人。
qu’est-ce que ?|什么？|مَا|mā|疑问词||问事物。
est-ce que ?|……吗？|هَلْ|hal|疑问词||是非问句放句首。
de / depuis|从/的|مِنْ|min|介词||从、来自。
café|咖啡|قَهْوَة|qahwa|食物||单数阴性；复数 قَهَوَات。
exercice|练习|تَمْرِين|tamrīn|抽象|م ر ن|复数 تَمَارِين。
ici|这里|هُنَا|hunā|地点||这里。
étage|楼层|طَابِق|ṭābiq|地点||复数 طَوَابِق。
visages|脸（复数）|وُجُوه|wujūh|人物||单数 وَجْه；复数不规则 وُجُوه。
fruit|水果|فَاكِهَة|fākiha|食物||单数阴性；复数 فَوَاكِه。
adresse / titre|地址/标题|عُنْوَان|ʿunwān|抽象||复数 عَنَاوِين。
musée|博物馆|مَتْحَف|matḥaf|地点||复数 مَتَاحِف。
bateau|船|قَارِب|qārib|地点||复数 قَوَارِب。
quel est ?|什么是？/哪一个是？|مَا هُوَ|mā huwa|短语||阴性问法：مَا هِيَ？
pourquoi ?|为什么？|لِمَاذَا|limādhā|疑问词||为什么。
fin|结束|نِهَايَة|nihāya|抽象||单数阴性；反义 بِدَايَة。
fatigué|累的（男）|مُتْعَب|mutʿab|形容词||阴性 مُتْعَبَة。
non|不/没有|لَا|lā|抽象||否定词。
il|他|هُوَ|huwa|代词||第三人称阳性单数。
elle|她|هِيَ|hiya|代词||第三人称阴性单数。
ils|他们|هُمْ|hum|代词||第三人称阳性/混合复数。
nous|我们|نَحْنُ|naḥnu|代词||第一人称复数。
oui|是|نَعَمْ|naʿam|抽象||是。
regarde !|看！（对男）|اُنْظُرْ|unẓur|短语|ن ظ ر|对女：اُنْظُرِي；对复数：اُنْظُرُوا。
puis|然后|ثُمَّ|thumma|抽象||然后。
après|在……之后|بَعْد|baʿda|介词||在……之后。
à côté de|在……旁边|بِجَانِب|bijānib|介词||在……旁边。
verser|倒/倾倒|صَبَّ|ṣabba|动词|ص ب ب|过去“他” صَبَّ；现在 يَصُبُّ；我倒了 صَبَبْتُ。
il verse|他倒|يَصُبُّ|yaṣubbu|动词|ص ب ب|末辅音双写；现在式有 يـ 前缀。
jouer|玩了|لَعِبَ|laʿiba|动词|ل ع ب|过去“他” لَعِبَ；现在 يَلْعَبُ；我玩了 لَعِبْتُ。
il joue|他玩|يَلْعَبُ|yalʿabu|动词|ل ع ب|现在式。
tu as fait (m)|你（男）做了|فَعَلْتَ|faʿalta|动词|ف ع ل|我 فَعَلْتُ；你男 فَعَلْتَ；你女 فَعَلْتِ；他 فَعَلَ；她 فَعَلَتْ；我们 فَعَلْنَا。
tu as fait (f)|你（女）做了|فَعَلْتِ|faʿalti|动词|ف ع ل|只换最后短元音：ـتَ（男）/ـتِ（女）。
faire|做|فَعَلَ|faʿala|动词|ف ع ل|现在：يَفْعَلُ；这是最常用的动词模板。
dire / il a dit|他说了|قَالَ|qāla|动词|ق و ل|空心动词：过去 قَالَ，现在 يَقُولُ；我说了 قُلْتُ。
il dit|他说|يَقُولُ|yaqūlu|动词|ق و ل|现在式。
il y a|有|يُوجَد|yūjad|动词|و ج د|正式“存在”；日常也常说 هُنَاك。
il ne sait pas|他不知道|لَا يَعْرِفُ|lā yaʿrifu|短语|ع ر ف|否定现在时：لَا + 动词；肯定“他知道” يَعْرِفُ。
comment ça va ?|你好吗？|كَيْفَ حَالُكَ؟|kayfa ḥāluka|短语||对男 حَالُكَ；对女 حَالُكِ；回答 بِخَيْر。
je t’en prie / tiens|请拿/给你|تَفَضَّلْ|tafaḍḍal|短语|ف ض ل|对男 تَفَضَّلْ；对女 تَفَضَّلِي；对复数 تَفَضَّلُوا。
il sait|他知道|يَعْرِفُ|yaʿrifu|动词|ع ر ف|过去“他知道” عَرَفَ；现在 يَعْرِفُ。
il écrit|他写|يَكْتُبُ|yaktubu|动词|ك ت ب|过去 كَتَبَ；我写了 كَتَبْتُ；同根：书 كِتَاب。
il a parlé|他说话了|تَكَلَّمَ|takallama|动词|ك ل م|第五式；现在 يَتَكَلَّمُ；同根 كَلَام（话语）。
monter|上升了|صَعِدَ|ṣaʿida|动词|ص ع د|现在 يَصْعَدُ；我上去了 صَعِدْتُ。
il monte|他上升|يَصْعَدُ|yaṣʿadu|动词|ص ع د|现在式。
tu as étudié (m)|你（男）学习了|دَرَسْتَ|darasta|动词|د ر س|他 دَرَسَ；你男 دَرَسْتَ；你女 دَرَسْتِ。
tu as étudié (f)|你（女）学习了|دَرَسْتِ|darasti|动词|د ر س|过去时女第二人称。
elle a étudié|她学习了|دَرَسَتْ|darasat|动词|د ر س|她的过去式常在“他”的词后加 ـتْ。
nous avons étudié|我们学习了|دَرَسْنَا|darasnā|动词|د ر س|第一人称复数过去式常加 ـنَا。
j’étais|我是/曾是|كُنْتُ|kuntu|动词|ك و ن|来自 كَانَ“是”；空心动词，过去第一人称为 كُنْتُ。
aller|去了|ذَهَبَ|dhahaba|动词|ذ ه ب|现在 يَذْهَبُ；我去了 ذَهَبْتُ。
comprendre|理解了|فَهِمَ|fahima|动词|ف ه م|现在 يَفْهَمُ；我理解了 فَهِمْتُ。
il comprend|他理解|يَفْهَمُ|yafhamu|动词|ف ه م|现在式。
il travaille|他工作|يَعْمَلُ|yaʿmalu|动词|ع م ل|过去“他工作” عَمِلَ；名词 عَمَل“工作”。
j’ai|我有|عِنْدِي|ʿindī|短语||不是动词变位：عِنْد（在……处）+ ـي（我的）=“我有”。
montre|手表|سَاعَة|sāʿa|时间||与“小时”同形；单数阴性，复数 سَاعَات。
là-bas|那边|هُنَاك|hunāk|地点||那边/那里；不要和 هُنَا（这里）混淆。
rue voiture|街道/汽车|شَارِع · سَيَّارَة|shāriʿ · sayyāra|复习对||街道 شَارِع（复数 شَوَارِع）；汽车 سَيَّارَة（复数 سَيَّارَات）。`;
const extraWords = extraWordsRaw.trim().split('\n').map(row => W(...row.split('|')));
words.push(...extraWords);

const verbParadigms = [
  { root:'د ر س', name:'学习：دَرَسَ', past:'أنا دَرَسْتُ · أنتَ دَرَسْتَ · أنتِ دَرَسْتِ · هو دَرَسَ · هي دَرَسَتْ · نحن دَرَسْنَا', present:'أنا أَدْرُسُ · أنتَ تَدْرُسُ · أنتِ تَدْرُسِينَ · هو يَدْرُسُ · هي تَدْرُسُ · نحن نَدْرُسُ', note:'规则三辅音动词：过去时主要换词尾；现在时主要换词首。'},
  { root:'ف ع ل', name:'做：فَعَلَ', past:'أنا فَعَلْتُ · أنتَ فَعَلْتَ · أنتِ فَعَلْتِ · هو فَعَلَ · هي فَعَلَتْ · نحن فَعَلْنَا', present:'أنا أَفْعَلُ · أنتَ تَفْعَلُ · أنتِ تَفْعَلِينَ · هو يَفْعَلُ · هي تَفْعَلُ · نحن نَفْعَلُ', note:'这是最适合背人称词尾的模板动词。'},
  { root:'ق و ل / ز و ر / ك و ن', name:'空心动词', past:'قَالَ→قُلْتُ（说） · زَارَ→زُرْتُ（访问） · كَانَ→كُنْتُ（是）', present:'يَقُولُ · يَزُورُ · يَكُونُ', note:'词根中间的 و/ي 在过去第一人称常缩短，不能只机械地加 ـتُ。'},
  { root:'د ر س / د خ ل / خ ب ر', name:'派生式', past:'دَرَّسَ（教，第二式） · أَدْخَلَ（使进入，第四式） · أَخْبَرَ（告知，第四式）', present:'يُدَرِّسُ · يُدْخِلُ · يُخْبِرُ', note:'第二式常重读中间辅音；第四式过去常以 أـ、现在常以 يُـ 开头。'}
];

// 高复现词形的“配对索引”。词条仍有自己的提示；这个索引使单数/复数和阳性/阴性一眼可见。
const formPairs = {
  'طَالِب':'男单；女单 طَالِبَة；男/混合复数 طُلَّاب；女复 طَالِبَات。',
  'طَالِبَة':'女单；男单 طَالِب；女复 طَالِبَات；男/混合复数 طُلَّاب。',
  'طُلَّاب':'男/混合复数；男单 طَالِب；女单 طَالِبَة；女复 طَالِبَات。',
  'طَبِيب':'男单；女单 طَبِيبَة；男/混合复数 أَطِبَّاء；女复 طَبِيبَات。',
  'طَبِيبَة':'女单；男单 طَبِيب；女复 طَبِيبَات；男/混合复数 أَطِبَّاء。',
  'سُورِيّ':'男单；女单 سُورِيَّة；男复 سُورِيُّون；女复 سُورِيَّات。',
  'سُورِيَّة':'女单；男单 سُورِيّ；女复 سُورِيَّات。',
  'بَيْت':'单数；复数（破碎复数）بُيُوت。', 'بُيُوت':'复数；单数 بَيْت。',
  'بَيْضَة':'阴性单数；集体/复数意义常用 بَيْض。', 'بَيْض':'集体/复数意义；一个蛋是 بَيْضَة。',
  'زَوْج':'配偶/丈夫；“妻子”常用 زَوْجَة。', 'زَوْجَة':'阴性单数“妻子”；复数 زَوْجَات。',
  'سَيِّد':'阳性单数；阴性 سَيِّدَة；复数 سَادَة。', 'سَيِّدَة':'阴性单数；阳性 سَيِّد；女复 سَيِّدَات。', 'سَادَة':'复数；阳性单数 سَيِّد。',
  'كَلْب':'单数；复数 كِلَاب。', 'كِلَاب':'复数；单数 كَلْب。',
  'بَلَد':'单数；复数 بِلَاد。', 'بِلَاد':'复数；单数 بَلَد。',
  'صَدِيق':'男单；女单 صَدِيقَة；男复 أَصْدِقَاء；女复 صَدِيقَات。',
  'صَدِيقَة':'女单；男单 صَدِيق；女复 صَدِيقَات。',
  'لَطِيف':'阳性单数；阴性 لَطِيفَة。', 'لَطِيفَة':'阴性单数；阳性 لَطِيف。',
  'فَرَنْسِيّ':'阳性单数；阴性 فَرَنْسِيَّة；男复 فَرَنْسِيُّون；女复 فَرَنْسِيَّات。',
  'فَرَنْسِيَّة':'阴性单数；阳性 فَرَنْسِيّ；女复 فَرَنْسِيَّات。',
  'وَاحِد':'阳性“一个”；阴性 وَاحِدَة。', 'وَاحِدَة':'阴性“一个”；阳性 وَاحِد。'
};

const alphabet = [
  ['ا','alif','a / 长 ā','ا','ـا','不与左边的字母相连'], ['ب','bāʾ','b','ب','ـب','可连写'], ['ت','tāʾ','t','ت','ـت','可连写'], ['ث','thāʾ','th（英语 think）','ث','ـث','可连写'],
  ['ج','jīm','j','ج','ـج','可连写'], ['ح','ḥāʾ','喉音 ḥ','ح','ـح','可连写'], ['خ','khāʾ','kh（喉音）','خ','ـخ','可连写'], ['د','dāl','d','د','ـد','不与左边相连'],
  ['ذ','dhāl','dh（英语 this）','ذ','ـذ','不与左边相连'], ['ر','rāʾ','卷舌 r','ر','ـر','不与左边相连'], ['ز','zāy','z','ز','ـز','不与左边相连'], ['س','sīn','s','س','ـس','可连写'],
  ['ش','shīn','sh','ش','ـش','可连写'], ['ص','ṣād','重 s','ص','ـص','可连写'], ['ض','ḍād','重 d','ض','ـض','可连写'], ['ط','ṭāʾ','重 t','ط','ـط','可连写'],
  ['ظ','ẓāʾ','重 dh/z','ظ','ـظ','可连写'], ['ع','ʿayn','喉音 ʿ','ع','ـع','可连写'], ['غ','ghayn','gh','غ','ـغ','可连写'], ['ف','fāʾ','f','ف','ـف','可连写'],
  ['ق','qāf','深 k/q','ق','ـق','可连写'], ['ك','kāf','k','ك','ـك','可连写'], ['ل','lām','l','ل','ـل','可连写'], ['م','mīm','m','م','ـم','可连写'],
  ['ن','nūn','n','ن','ـن','可连写'], ['ه','hāʾ','h','ه','ـه','可连写'], ['و','wāw','w / ū','و','ـو','不与左边相连'], ['ي','yāʾ','y / ī','ي','ـي','可连写'],
  ['ة','tāʾ marbūṭa','词尾 -a / -at','ة','ـة','常为阴性词尾'], ['ء','hamza','停顿/喉塞音','ء','ء','独立符号']
];

const aliases = { 'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ى':'ي','ؤ':'و','ئ':'ي' };
const byLetter = Object.fromEntries(alphabet.map(item => [item[0], item]));
const storageKey = 'arabe-memo-progress-v1';
let progress = JSON.parse(localStorage.getItem(storageKey) || '{}');
let filter = '全部';
let todayIndex = 0;
let todayWords = [];
let quizWords = [];
let quizIndex = 0;
let deferredPrompt;
let cramWords = [];
let cramIndex = 0;
let cramMode = 'verbs';
let cramRevealed = false;

function cramSource(mode) {
  if(mode==='pins')return window.examPins||[];
  const unique = list => [...new Map(list.map(word => [word.arabic, word])).values()];
  if (mode === 'verbs') return unique(words.filter(word => word.category === '动词' || word.category === '我（过去）'));
  if (mode === 'forms') return unique(words.filter(word => formPairs[word.arabic] || /复数|阳性|阴性|男单|女单/.test(word.tip)));
  if (mode === 'roots') return unique(words.filter(word => word.root));
  if (mode === 'phrases') return unique(words.filter(word => ['短语','疑问词','介词','代词'].includes(word.category)));
  return unique(words);
}

function daysUntilWednesday() {
  const today = new Date();
  // “下周三”按严格的下一周计算，而非本周即将到来的周三。
  return ((3 - today.getDay() + 7) % 7) + 7;
}

function renderCramPlan() {
  const days = daysUntilWednesday();
  const total = new Set(words.map(word => word.arabic)).size;
  const suggested = Math.max(1, Math.ceil(total / days));
  document.querySelector('#cramDeadline').textContent = `距下周三约 ${days} 天`;
  document.querySelector('#cramPlan').innerHTML = `
    <article class="cram-brief"><span class="cram-badge">冲刺建议</span><h3>每天刷 ${suggested} 个词，分成 3 轮</h3><p>第 1 轮：先学新词；第 2 轮：只刷错词；第 3 轮：混合测验。每轮 25 分钟，休息 5 分钟。不要只看，必须点“我会 / 再来一次”。</p></article>
    <div class="cram-groups">
      <button class="cram-group ${cramMode==='pins'?'selected':''}" data-cram-mode="pins"><b>★ 置顶重点</b><span>${cramSource('pins').length} 张 · 听读纠音</span></button>
      <button class="cram-group ${cramMode === 'verbs' ? 'selected' : ''}" data-cram-mode="verbs"><b>① 动词人称</b><span>${cramSource('verbs').length} 个 · 过去/现在/男女</span></button>
      <button class="cram-group ${cramMode === 'forms' ? 'selected' : ''}" data-cram-mode="forms"><b>② 性数配对</b><span>${cramSource('forms').length} 个 · 单复数/阴阳性</span></button>
      <button class="cram-group ${cramMode === 'roots' ? 'selected' : ''}" data-cram-mode="roots"><b>③ 词根家族</b><span>${cramSource('roots').length} 个 · 一根多词</span></button>
      <button class="cram-group ${cramMode === 'phrases' ? 'selected' : ''}" data-cram-mode="phrases"><b>④ 句子积木</b><span>${cramSource('phrases').length} 个 · 疑问/介词/短语</span></button>
      <button class="cram-group all ${cramMode === 'all' ? 'selected' : ''}" data-cram-mode="all"><b>⑤ 全量混刷</b><span>${total} 个 · 最后模拟考试</span></button>
    </div>`;
}

function startCram(mode = cramMode) {
  cramMode = mode;
  cramWords = shuffle(cramSource(mode));
  cramIndex = 0;
  cramRevealed = false;
  renderCramPlan();
  renderCramCard();
}

function renderCramCard() {
  const host = document.querySelector('#cramCard');
  const actions = document.querySelector('#cramActions');
  if (!cramWords.length) { host.innerHTML = '<p>这个分组还没有词。</p>'; actions.innerHTML = ''; return; }
  if (cramIndex >= cramWords.length) {
    host.innerHTML = `<div class="cram-finish"><div>✦</div><h3>这一组已刷完</h3><p>现在不要继续看新词。切换到“轻松测验”检查自己是否真的能回忆出来。</p><button class="primary-button" data-view="quiz">立刻做混合测验 →</button></div>`;
    actions.innerHTML = `<button class="secondary-button" data-cram-restart>再刷一遍这一组</button>`;
    return;
  }
  const word = cramWords[cramIndex];
  const progressText = `${cramIndex + 1} / ${cramWords.length}`;
  host.innerHTML = `<div class="cram-top"><span class="tag">${categoryLabel(word.category)}</span><span>${progressText}</span></div>
    ${cramRevealed ? `<div class="arabic" lang="ar">${word.arabic}</div><div class="latin">${word.latin}</div><div class="meaning">${word.zh} <span class="fr">(${word.fr})</span></div>${audioButton(word.arabic, '再听一次')}<div class="cram-grammar"><strong>考试关键：</strong>${formHint(word)}</div>${word.root ? `<div class="cram-root">词根：${word.root}</div>` : ''}` : `<p class="cram-prompt">${word.zh}</p><p class="cram-fr">${word.fr}</p><p class="memory">先强迫自己说出或写出阿拉伯语；完全不会也没关系，直接揭晓并朗读两遍。</p>`}`;
  actions.innerHTML = cramRevealed
    ? `<button class="forget-button" data-cram-mark="again">还不熟 · 这组末尾再出现</button><button class="know-button" data-cram-mark="known">会了 · 下一张 →</button>`
    : `<button class="secondary-button" data-speak="${word.arabic}">先听发音</button><button class="primary-button" data-cram-reveal>显示答案与规律</button>`;
}

function markCram(known) {
  const word = cramWords[cramIndex];
  const old = progress[word.arabic] || { level: 0 };
  const level = known ? Math.min((old.level || 0) + 1, 4) : 0;
  progress[word.arabic] = { level, due: Date.now() + [1, 3, 7, 14, 30][level] * 86400000 };
  if (!known) cramWords.push(word);
  saveProgress();
  cramIndex += 1;
  cramRevealed = false;
  renderCramCard();
}

function saveProgress() { localStorage.setItem(storageKey, JSON.stringify(progress)); }
function stripArabic(value) { return value.replace(/[\u064B-\u065F\u0670]/g, '').replace(/ـ/g, ''); }
function uniqueLetters(value) {
  return [...stripArabic(value)].filter(char => byLetter[aliases[char] || char]);
}
// Speech-only spelling for isolated vocabulary, not display or storage keys.
function isolatedVocabularySpeech(text) {
  const adverb = /[ً]/u;
  const token = text.trim().normalize('NFC');
  if (!/^[\u0621-\u063A\u0641-\u064A\u064B-\u0652\u0670]+$/u.test(token)
      || [...token.replace(/\p{M}/gu, '')].length < 2 || adverb.test(token)) return text;

  const [, stem, lastLetter, marks] = token.match(/^(.*)([\u0621-\u063A\u0641-\u064A])([\u064B-\u0652\u0670]*)$/u) || [];
  if (!lastLetter) return text;
  if (/[َُِٰ]/u.test(marks)) return text; // A supplied final vowel may teach a verb form.
  if (lastLetter === 'ة') return stem.replace(/َ$/u, '') + 'َهْ';
  if ('اآوىي'.includes(lastLetter)) return text; // Keep possible long vowels.
  return stem + lastLetter + (marks.includes('ّ') ? 'ّ' : '') + 'ْ';
}
function speak(text, slow = false) {
  text = isolatedVocabularySpeech(text);
  if (window.ArabeNative && typeof window.ArabeNative.speak === 'function') {
    window.ArabeNative.speak(text);
    return;
  }
  if (!('speechSynthesis' in window)) { alert('此浏览器不支持朗读。请使用 Chrome、Safari 或 Edge。'); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  utterance.voice = voices.find(voice => /^ar([_-]|$)/i.test(voice.lang)) || null;
  utterance.lang = utterance.voice?.lang || 'ar-SA';
  utterance.rate = slow ? 0.58 : 0.78;
  utterance.pitch = 1;
  speechSynthesis.speak(utterance);
}
function audioButton(text, label = '听发音') { return `<button class="audio-button" data-speak="${text}" aria-label="${label}">🔊 <span>${label}</span></button>`; }
function categoryLabel(category) { return category === '我（过去）' ? '动词 · 我' : category; }
function formHint(word) {
  if (formPairs[word.arabic]) return formPairs[word.arabic];
  const plain = stripArabic(word.arabic);
  if (word.category === '动词' || word.category === '我（过去）') return word.tip || '动词卡：去“规律地图”查看过去式、现在式与人称表。';
  if (plain.endsWith('ة')) return '阴性单数的常见标记是词尾 ة；复数常另有词形，请结合此卡的提示学习。';
  return word.tip || '此词多作为固定词、集体名词或不规则词使用；没有强行套用的阴阳性/复数配对。';
}
function renderCard(word, includeAnswer = true) {
  return `<div class="card-category">${categoryLabel(word.category)}${word.root ? ` · 词根 ${word.root}` : ''}</div>
    <div class="arabic" lang="ar">${includeAnswer ? word.arabic : '…'}</div>
    ${includeAnswer ? `<div class="latin">${word.latin}</div><div class="meaning">${word.zh} <span class="fr">(${word.fr})</span></div>${audioButton(word.arabic)}<p class="memory"><strong>词形：</strong>${formHint(word)}</p>${word.tip && formHint(word) !== word.tip ? `<p class="memory">${word.tip}</p>` : ''}` : `<div class="meaning">${word.zh} <span class="fr">(${word.fr})</span></div>`}`;
}
function dueWords() {
  const now = Date.now();
  const due = words.filter(word => !progress[word.arabic] || progress[word.arabic].due <= now);
  const rest = words.filter(word => !due.includes(word));
  return [...shuffle(due), ...shuffle(rest)];
}
function shuffle(list) { return [...list].sort(() => Math.random() - .5); }
function prepareToday() { todayWords = dueWords().slice(0, 10); todayIndex = 0; renderToday(); }
function renderToday() {
  const host = document.querySelector('#todayCard'); const counter = document.querySelector('#todayCounter');
  if (!todayWords.length || todayIndex >= todayWords.length) {
    host.innerHTML = `<div class="card-category">今天完成</div><div class="meaning">做得好！明天回来复习即可。</div><p class="memory">真正牢固的记忆来自几次短复习，不是一次做很久。</p>`;
    counter.textContent = '10 / 10'; document.querySelector('#reviewActions').hidden = true; return;
  }
  const word = todayWords[todayIndex]; host.innerHTML = renderCard(word); counter.textContent = `${todayIndex + 1} / ${todayWords.length}`; document.querySelector('#reviewActions').hidden = false;
}
function markToday(known) {
  const word = todayWords[todayIndex]; const old = progress[word.arabic] || { level: 0 };
  const level = known ? Math.min((old.level || 0) + 1, 4) : 0;
  const intervals = [1, 3, 7, 14, 30];
  progress[word.arabic] = { level, due: Date.now() + intervals[level] * 86400000 };
  saveProgress(); todayIndex += 1; renderToday();
}
function renderFilters() {
  const categories = ['全部', ...new Set(words.map(word => word.category))];
  document.querySelector('#filters').innerHTML = categories.map(category => `<button class="filter ${filter === category ? 'selected' : ''}" data-filter="${category}">${categoryLabel(category)}</button>`).join('');
}
function searchFold(s){return stripArabic(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f ’'()]/g,'').replace(/œ/g,'oe')}
function renderWordGrid() {
  const query = document.querySelector('#searchInput').value.trim().toLowerCase();
  const visible = words.filter(word => (filter === '全部' || word.category === filter) && searchFold([word.zh,word.fr,word.arabic,word.latin,word.root,word.pinAlias].join(' ')).includes(searchFold(query)));
  document.querySelector('#wordGrid').innerHTML = visible.map((word, index) => `<article class="word-card">
    <div class="word-card-top"><span class="tag">${categoryLabel(word.category)}</span><button class="mini-audio" data-speak="${word.arabic}" aria-label="朗读 ${word.arabic}">🔊</button></div>
    <div class="arabic" lang="ar">${word.arabic}</div><div class="latin">${word.latin}</div><div class="meaning">${word.zh}</div><div class="fr">${word.fr}</div>
    ${word.root ? `<small>词根：${word.root}</small>` : ''}<small><strong>词形：</strong>${formHint(word)}</small>
    <button class="secondary-button inspect-word" data-index="${words.indexOf(word)}">逐字查看</button></article>`).join('') || '<p>没有找到匹配词汇。</p>';
}
function renderWriting(word) {
  const letters = uniqueLetters(word.arabic);
  document.querySelector('#writingCard').innerHTML = `<div class="writing-word"><div><div class="tag">${categoryLabel(word.category)}</div><div class="arabic" lang="ar">${word.arabic}</div><div class="latin">${word.latin}</div><strong>${word.zh}（${word.fr}）</strong></div>${audioButton(word.arabic, '听完整单词')}</div>
  <p class="writing-tip"><strong>词形：</strong>${formHint(word)}</p><p class="writing-tip"><strong>读写顺序：</strong>阿拉伯语从右往左。下方最右边是第一个写下的字母；留意哪些字母（ا د ذ ر ز و）会让连写在它后面断开。</p>
  <div class="letter-row">${letters.map(letter => { const [glyph,name,sound,isolated,finalForm,note] = byLetter[aliases[letter] || letter]; return `<div class="letter-box"><div class="letter-glyph" lang="ar">${glyph}</div><div class="letter-name">${name}</div><div class="letter-sound">${sound}</div><div class="forms">${isolated}　${finalForm}</div><small>${note}</small></div>`; }).join('')}</div>`;
}
function renderAlphabet() {
  document.querySelector('#alphabetGrid').innerHTML = alphabet.map(([glyph,name,sound,isolated,finalForm,note]) => `<article class="alphabet-card"><div class="alphabet-main"><span class="arabic" lang="ar">${glyph}</span><div><strong>${name}</strong><br><small>${sound}</small></div></div><div class="forms">单独 ${isolated}　词尾 ${finalForm}</div><small>${note}</small></article>`).join('');
}
function prepareQuiz() { quizWords = shuffle(words).slice(0, 10); quizIndex = 0; renderQuiz(false); }
function renderQuiz(revealed) {
  const host = document.querySelector('#quizCard'); const progressLabel = document.querySelector('#quizProgress');
  if (quizIndex >= quizWords.length) { host.innerHTML = '<div class="quiz-prompt">这一轮完成！</div><p class="memory">明天再来，遗忘后重新想起来的过程会加深记忆。</p><button class="primary-button" id="restartQuiz">换一组再练</button>'; progressLabel.textContent = '10 / 10'; return; }
  const word = quizWords[quizIndex]; progressLabel.textContent = `${quizIndex + 1} / ${quizWords.length}`;
  host.innerHTML = `<div class="tag">${categoryLabel(word.category)}</div><div class="quiz-prompt">${word.zh}</div><p class="memory">${word.fr}${word.root ? ` · 词根 ${word.root}` : ''}</p>${revealed ? `<div class="quiz-answer"><div class="arabic" lang="ar">${word.arabic}</div><div class="latin">${word.latin}</div>${audioButton(word.arabic)}</div><div class="quiz-buttons"><button class="forget-button" id="quizAgain">没想起来</button><button class="know-button" id="quizNext">想起来了，下一张</button></div>` : `<button class="primary-button reveal" id="revealQuiz">显示答案</button>`}`;
}
function renderFamilies() {
  const roots = ['د ر س','د خ ل','ح ج ج','ب ح ر','خ ب ز','ز و ر','ب ي ت','ي د ي','ح ب ب','ا ب ن'];
  document.querySelector('#familyGrid').innerHTML = roots.map(root => { const family = words.filter(word => word.root === root); return `<article class="family"><div class="arabic" lang="ar">${root}</div><strong>${family.map(word => word.arabic).join(' · ')}</strong><p>${family.map(word => word.zh).join('、')}</p></article>`; }).join('');
}
function renderVerbGrammar() {
  document.querySelector('#verbGrid').innerHTML = verbParadigms.map(item => `<article class="verb-panel"><div class="root">词根/模式：${item.root}</div><h4>${item.name}</h4><p><strong>过去时</strong></p><div class="arabic" lang="ar">${item.past}</div><p><strong>现在时</strong></p><div class="arabic" lang="ar">${item.present}</div><p>${item.note}</p></article>`).join('');
}
function switchView(id) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active-view', view.id === id));
  document.querySelectorAll('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.view === id));
  if (id === 'cram' && !cramWords.length) startCram(cramMode);
  if (id === 'today' && !todayWords.length) prepareToday();
  if (id === 'quiz') prepareQuiz();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', event => {
  const tab = event.target.closest('[data-view]'); if (tab) { switchView(tab.dataset.view); return; }
  const speakTarget = event.target.closest('[data-speak]'); if (speakTarget) { speak(speakTarget.dataset.speak, false); return; }
  const cramGroup = event.target.closest('[data-cram-mode]'); if (cramGroup) { startCram(cramGroup.dataset.cramMode); return; }
  if (event.target.closest('[data-cram-reveal]')) { cramRevealed = true; renderCramCard(); return; }
  const cramMark = event.target.closest('[data-cram-mark]'); if (cramMark) { markCram(cramMark.dataset.cramMark === 'known'); return; }
  if (event.target.closest('[data-cram-restart]')) { startCram(cramMode); return; }
  const filterButton = event.target.closest('[data-filter]'); if (filterButton) { filter = filterButton.dataset.filter; renderFilters(); renderWordGrid(); return; }
  if (event.target.closest('#forgetButton')) markToday(false); if (event.target.closest('#knowButton')) markToday(true);
  const inspect = event.target.closest('.inspect-word'); if (inspect) { const word = words[Number(inspect.dataset.index)]; document.querySelector('#wordPicker').value = String(words.indexOf(word)); renderWriting(word); switchView('write'); }
  if (event.target.closest('#revealQuiz')) renderQuiz(true);
  if (event.target.closest('#quizAgain')) { markQuiz(false); } if (event.target.closest('#quizNext')) { markQuiz(true); }
  if (event.target.closest('#restartQuiz')) prepareQuiz();
});
function markQuiz(known) { const word = quizWords[quizIndex]; const old = progress[word.arabic] || { level: 0 }; const level = known ? Math.min((old.level || 0) + 1, 4) : 0; progress[word.arabic] = { level, due: Date.now() + [1,3,7,14,30][level] * 86400000 }; saveProgress(); quizIndex += 1; renderQuiz(false); }
document.querySelector('#searchInput').addEventListener('input', renderWordGrid);
document.querySelector('#wordPicker').addEventListener('change', event => renderWriting(words[Number(event.target.value)]));
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt = event; document.querySelector('#installButton').hidden = false; });
document.querySelector('#installButton').addEventListener('click', async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; document.querySelector('#installButton').hidden = true; });

document.querySelector('#wordCount').textContent = `${words.length} 条`;
document.querySelector('#wordPicker').innerHTML = words.map((word,index) => `<option value="${index}">${word.zh} · ${word.arabic} · ${word.latin}</option>`).join('');
renderFilters(); renderWordGrid(); renderWriting(words[0]); renderAlphabet(); renderFamilies(); renderVerbGrammar(); prepareToday();
startCram('verbs');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js');
