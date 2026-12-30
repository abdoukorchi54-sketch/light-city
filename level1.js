/* المستوى الأول: من الصفر (A0)
   صيغة الكلمة: الإنجليزية|العربية|رمز|جملة إنجليزية|ترجمتها
   صيغة سؤال القاعدة: [السؤال, الجواب الصحيح, خطأ, خطأ, الشرح] */
window.UNITS = window.UNITS || [];
window.UNITS.push(
{level:1,en:"Greetings",ar:"ساحة التحية",icon:"👋",
words:`
hello|مرحبًا|👋|Hello, my friend.|مرحبًا يا صديقي.
goodbye|وداعًا|🚪|Goodbye, see you soon.|وداعًا، أراك قريبًا.
please|من فضلك|🙏|Sit down, please.|اجلس من فضلك.
thanks|شكرًا|💐|Thanks for your help.|شكرًا على مساعدتك.
sorry|آسف|😔|I am sorry.|أنا آسف.
yes|نعم|✅|Yes, I am ready.|نعم، أنا جاهز.
no|لا|❌|No, thank you.|لا، شكرًا.
welcome|أهلًا وسهلًا|🤗|Welcome to my home.|أهلًا بك في بيتي.
morning|صباح|🌅|Good morning, teacher.|صباح الخير يا معلمي.
evening|مساء|🌇|Good evening, everyone.|مساء الخير جميعًا.
night|ليل|🌙|Good night, Mom.|تصبحين على خير يا أمي.
friend|صديق|🤝|He is my friend.|هو صديقي.
name|اسم|🏷️|My name is Adam.|اسمي آدم.
I|أنا|🙋|I am a student.|أنا طالب.
you|أنتَ / أنتِ|🫵|You are very kind.|أنت لطيف جدًا.
he|هو|👨|He is my brother.|هو أخي.
she|هي|👩|She is a doctor.|هي طبيبة.
we|نحن|👥|We are happy today.|نحن سعداء اليوم.
they|هم|👨‍👩‍👧|They are in the park.|هم في الحديقة.
good|جيد|👍|This is a good idea.|هذه فكرة جيدة.
fine|بخير|🙂|I am fine, thanks.|أنا بخير، شكرًا.
meet|يقابل|🫱|Nice to meet you.|سعيد بلقائك.
help|يساعد|🆘|Can you help me?|هل يمكنك مساعدتي؟
today|اليوم|📅|Today is a new day.|اليوم يوم جديد.`,
grammar:{title:"فعل الكينونة am / is / are",
explain:["في الإنجليزية لا توجد جملة بلا فعل، لذلك نستعمل am و is و are حيث لا نقول شيئًا في العربية.","I تأخذ am فقط.","he و she و it والمفرد تأخذ is.","you و we و they والجمع تأخذ are."],
examples:[["I am a student.","أنا طالب."],["She is happy.","هي سعيدة."],["They are friends.","هم أصدقاء."]],
quiz:[["I ___ fine.","am","is","are","مع I نستعمل am دائمًا."],["He ___ my friend.","is","am","are","he مفرد غائب فيأخذ is."],["We ___ ready.","are","is","am","we جمع فيأخذ are."],["You ___ kind.","are","is","am","you تأخذ are حتى للمفرد."],["My name ___ Sara.","is","are","am","my name مفرد فيأخذ is."]]},
story:{title:"A New Friend",lines:[["Hello! My name is Adam.","مرحبًا! اسمي آدم."],["I am a new student.","أنا طالب جديد."],["This is Lina. She is my friend.","هذه لينا. هي صديقتي."],["We are happy today.","نحن سعداء اليوم."],["Goodbye! See you soon.","وداعًا! أراك قريبًا."]],
quiz:[["What is his name?","Adam","Omar","Sami"],["Who is Lina?","His friend","His teacher","His doctor"],["How are they today?","Happy","Sad","Tired"]]}},

{level:1,en:"Numbers & Time",ar:"برج الأرقام",icon:"🔢",
words:`
one|واحد|1️⃣|I have one book.|لدي كتاب واحد.
two|اثنان|2️⃣|She has two cats.|لديها قطتان.
three|ثلاثة|3️⃣|We need three chairs.|نحتاج ثلاثة كراسي.
four|أربعة|4️⃣|The table has four legs.|للطاولة أربع أرجل.
five|خمسة|5️⃣|Give me five minutes.|أمهلني خمس دقائق.
six|ستة|6️⃣|I wake up at six.|أستيقظ في السادسة.
seven|سبعة|7️⃣|A week has seven days.|في الأسبوع سبعة أيام.
eight|ثمانية|8️⃣|He sleeps eight hours.|ينام ثماني ساعات.
nine|تسعة|9️⃣|The shop opens at nine.|يفتح المحل في التاسعة.
ten|عشرة|🔟|I can count to ten.|أستطيع العد إلى عشرة.
twenty|عشرون|🔢|I am twenty years old.|عمري عشرون سنة.
hundred|مئة|💯|This costs one hundred dinars.|هذا يكلف مئة دينار.
day|يوم|☀️|It is a sunny day.|إنه يوم مشمس.
week|أسبوع|🗓️|See you next week.|أراك الأسبوع القادم.
month|شهر|📆|April is a nice month.|أبريل شهر جميل.
year|سنة|🎆|Happy new year!|سنة جديدة سعيدة!
hour|ساعة|⏳|The lesson takes one hour.|يستغرق الدرس ساعة واحدة.
minute|دقيقة|⏱️|Wait a minute, please.|انتظر دقيقة من فضلك.
clock|ساعة حائط|🕰️|The clock is on the wall.|الساعة على الحائط.
now|الآن|⚡|I am busy now.|أنا مشغول الآن.
tomorrow|غدًا|➡️|I will call you tomorrow.|سأتصل بك غدًا.
yesterday|أمس|⬅️|Yesterday was cold.|كان الأمس باردًا.
early|مبكرًا|🐓|I get up early.|أنهض مبكرًا.
late|متأخرًا|🦉|Sorry, I am late.|آسف، أنا متأخر.`,
grammar:{title:"المفرد والجمع",
explain:["لتكوين الجمع نضيف s غالبًا: book ← books.","بعد s و sh و ch و x نضيف es: box ← boxes.","حرف y بعد حرف ساكن يصير ies: city ← cities.","بعض الكلمات شاذة: man ← men، child ← children."],
examples:[["one book, two books","كتاب، كتابان"],["one box, three boxes","صندوق، ثلاثة صناديق"],["one child, five children","طفل، خمسة أطفال"]],
quiz:[["two ___","cats","cat","cates","نضيف s للجمع."],["three ___","boxes","boxs","box","بعد x نضيف es."],["four ___","cities","citys","cityes","y بعد ساكن تصير ies."],["five ___","children","childs","childrens","child جمعها شاذ: children."],["one ___","day","days","dayes","مع one نستعمل المفرد."]]},
story:{title:"A Busy Morning",lines:[["It is seven o'clock.","إنها الساعة السابعة."],["Sami is late today.","سامي متأخر اليوم."],["He has two books and one bag.","لديه كتابان وحقيبة واحدة."],["The bus comes in five minutes.","تأتي الحافلة بعد خمس دقائق."],["Tomorrow he will get up early.","غدًا سينهض مبكرًا."]],
quiz:[["What time is it?","Seven","Nine","Six"],["How many books does he have?","Two","One","Five"],["What will he do tomorrow?","Get up early","Sleep late","Buy a bag"]]}},

{level:1,en:"Family",ar:"حي العائلة",icon:"👨‍👩‍👧‍👦",
words:`
family|عائلة|👨‍👩‍👧‍👦|I love my family.|أحب عائلتي.
father|أب|👨|My father is a farmer.|أبي فلاح.
mother|أم|👩|My mother cooks well.|أمي تطبخ جيدًا.
brother|أخ|👦|My brother is tall.|أخي طويل.
sister|أخت|👧|My sister likes music.|أختي تحب الموسيقى.
son|ابن|🧒|Their son is five.|ابنهم عمره خمس سنوات.
daughter|ابنة|👧|Her daughter is smart.|ابنتها ذكية.
baby|رضيع|👶|The baby is sleeping.|الرضيع نائم.
child|طفل|🧒|The child is playing.|الطفل يلعب.
parents|الوالدان|👫|My parents are at home.|والداي في البيت.
grandfather|جد|👴|My grandfather tells stories.|جدي يحكي القصص.
grandmother|جدة|👵|My grandmother makes bread.|جدتي تصنع الخبز.
uncle|عم / خال|🧔|My uncle has a car.|عمي لديه سيارة.
aunt|عمة / خالة|👱‍♀️|My aunt lives in Oran.|خالتي تسكن في وهران.
cousin|ابن العم أو الخال|🧑|My cousin is my age.|ابن عمي في مثل سني.
husband|زوج|🤵|Her husband is kind.|زوجها لطيف.
wife|زوجة|👰|His wife is a nurse.|زوجته ممرضة.
man|رجل|🚹|That man is strong.|ذلك الرجل قوي.
woman|امرأة|🚺|The woman is reading.|المرأة تقرأ.
boy|ولد|👦|The boy has a ball.|الولد لديه كرة.
girl|بنت|👧|The girl is drawing.|البنت ترسم.
love|يحب|❤️|We love our mother.|نحب أمنا.
live|يعيش / يسكن|🏡|They live near us.|يسكنون قربنا.
together|معًا|🫂|We eat together.|نأكل معًا.`,
grammar:{title:"صفات الملكية my / your / his / her",
explain:["my = ـي (ملكي).","your = ـك.","his للمذكر، her للمؤنث.","our = ـنا، their = ـهم.","صفة الملكية تأتي قبل الاسم: my book."],
examples:[["This is my father.","هذا أبي."],["Her name is Nour.","اسمها نور."],["Our house is small.","بيتنا صغير."]],
quiz:[["I love ___ mother.","my","his","their","المتكلم أنا فنستعمل my."],["Adam has a sister. ___ name is Hana.","Her","His","My","نتحدث عن اسم الأخت (مؤنث)."],["Lina has a brother. ___ brother is tall.","Her","His","Their","المالك لينا (مؤنث)."],["We are a family. This is ___ home.","our","their","her","نحن ← our."],["The boys have a ball. It is ___ ball.","their","his","our","هم ← their."]]},
story:{title:"My Family",lines:[["This is my family.","هذه عائلتي."],["My father is a farmer and my mother is a nurse.","أبي فلاح وأمي ممرضة."],["I have one brother and two sisters.","لدي أخ وأختان."],["My grandmother lives with us.","جدتي تعيش معنا."],["In the evening we eat together.","في المساء نأكل معًا."]],
quiz:[["What does the mother do?","She is a nurse","She is a farmer","She is a teacher"],["How many sisters are there?","Two","One","Three"],["Who lives with them?","The grandmother","The uncle","The cousin"]]}},

{level:1,en:"Home",ar:"شارع البيوت",icon:"🏠",
words:`
house|بيت|🏠|Our house is white.|بيتنا أبيض.
room|غرفة|🚪|My room is clean.|غرفتي نظيفة.
kitchen|مطبخ|🍳|She is in the kitchen.|هي في المطبخ.
bedroom|غرفة النوم|🛏️|The bedroom is quiet.|غرفة النوم هادئة.
bathroom|حمّام|🛁|Where is the bathroom?|أين الحمام؟
garden|حديقة|🌷|We sit in the garden.|نجلس في الحديقة.
door|باب|🚪|Close the door, please.|أغلق الباب من فضلك.
window|نافذة|🪟|Open the window.|افتح النافذة.
wall|حائط|🧱|The picture is on the wall.|الصورة على الحائط.
table|طاولة|🍽️|The food is on the table.|الطعام على الطاولة.
chair|كرسي|🪑|Sit on this chair.|اجلس على هذا الكرسي.
bed|سرير|🛌|The cat is under the bed.|القطة تحت السرير.
lamp|مصباح|💡|Turn on the lamp.|أشعل المصباح.
key|مفتاح|🔑|I lost my key.|أضعت مفتاحي.
phone|هاتف|📱|My phone is new.|هاتفي جديد.
television|تلفاز|📺|He watches television.|يشاهد التلفاز.
fridge|ثلاجة|🧊|The milk is in the fridge.|الحليب في الثلاجة.
mirror|مرآة|🪞|She looks in the mirror.|تنظر في المرآة.
floor|أرضية|⬇️|The bag is on the floor.|الحقيبة على الأرض.
open|يفتح|📂|I open the window.|أفتح النافذة.
close|يغلق|📁|They close the shop.|يغلقون المحل.
clean|نظيف|✨|The kitchen is clean.|المطبخ نظيف.
big|كبير|🐘|It is a big room.|إنها غرفة كبيرة.
small|صغير|🐜|I have a small bag.|لدي حقيبة صغيرة.`,
grammar:{title:"حروف المكان in / on / under",
explain:["in = داخل شيء.","on = فوق سطح ويلامسه.","under = تحت.","next to = بجانب."],
examples:[["The key is in the bag.","المفتاح في الحقيبة."],["The lamp is on the table.","المصباح على الطاولة."],["The cat is under the chair.","القطة تحت الكرسي."]],
quiz:[["The milk is ___ the fridge.","in","on","under","الحليب داخل الثلاجة."],["The picture is ___ the wall.","on","in","under","الصورة على سطح الحائط."],["The shoes are ___ the bed.","under","on","in","الأحذية تحت السرير."],["The book is ___ the table.","on","in","under","الكتاب فوق الطاولة."],["The chair is next ___ the door.","to","on","in","التعبير هو next to."]]},
story:{title:"Where Is the Key?",lines:[["Mona cannot find her key.","منى لا تجد مفتاحها."],["It is not on the table.","ليس على الطاولة."],["It is not in her bag.","ليس في حقيبتها."],["She looks under the bed.","تنظر تحت السرير."],["The key is there, next to the cat!","المفتاح هناك، بجانب القطة!"]],
quiz:[["What is Mona looking for?","Her key","Her phone","Her cat"],["Where is the key?","Under the bed","On the table","In the bag"],["What is next to the key?","The cat","A lamp","A book"]]}},

{level:1,en:"Food & Drink",ar:"سوق المذاق",icon:"🍎",
words:`
food|طعام|🍲|The food is hot.|الطعام ساخن.
water|ماء|💧|I drink water.|أشرب الماء.
bread|خبز|🍞|We buy bread every day.|نشتري الخبز كل يوم.
milk|حليب|🥛|The baby drinks milk.|الرضيع يشرب الحليب.
coffee|قهوة|☕|My father likes coffee.|أبي يحب القهوة.
tea|شاي|🍵|Would you like some tea?|هل تود بعض الشاي؟
juice|عصير|🧃|This juice is fresh.|هذا العصير طازج.
egg|بيضة|🥚|I eat an egg.|آكل بيضة.
meat|لحم|🥩|He does not eat meat.|هو لا يأكل اللحم.
chicken|دجاج|🍗|We have chicken for dinner.|عشاؤنا دجاج.
fish|سمك|🐟|The fish is delicious.|السمك لذيذ.
rice|أرز|🍚|She cooks rice.|هي تطبخ الأرز.
apple|تفاحة|🍎|I want an apple.|أريد تفاحة.
banana|موزة|🍌|The banana is yellow.|الموزة صفراء.
orange|برتقالة|🍊|This orange is sweet.|هذه البرتقالة حلوة.
dates|تمر|🌴|Dates are very good.|التمر مفيد جدًا.
salt|ملح|🧂|Pass the salt, please.|ناولني الملح من فضلك.
sugar|سكر|🍬|No sugar, thanks.|دون سكر، شكرًا.
breakfast|فطور الصباح|🥐|Breakfast is ready.|الفطور جاهز.
lunch|غداء|🥗|We have lunch at one.|نتغدى في الواحدة.
dinner|عشاء|🍽️|Dinner is at eight.|العشاء في الثامنة.
eat|يأكل|🍴|I eat fruit every day.|آكل الفاكهة كل يوم.
drink|يشرب|🥤|You must drink water.|يجب أن تشرب الماء.
hungry|جائع|😋|I am very hungry.|أنا جائع جدًا.`,
grammar:{title:"أدوات النكرة a / an",
explain:["a و an تعنيان «واحد ما» وتسبقان المفرد المعدود.","an قبل صوت العلة: an apple, an egg, an orange.","a قبل الصوت الساكن: a banana.","ما لا يُعد (water, rice) لا يأخذ a ولا an، ونقول some water."],
examples:[["an apple","تفاحة"],["a banana","موزة"],["some water","بعض الماء"]],
quiz:[["___ apple","an","a","some","تبدأ بصوت علة."],["___ banana","a","an","some","تبدأ بصوت ساكن."],["___ egg","an","a","some","تبدأ بصوت علة."],["___ water","some","a","an","الماء لا يُعد."],["___ chair","a","an","some","chair تبدأ بساكن."]]},
story:{title:"Breakfast Time",lines:[["Yacine is hungry this morning.","ياسين جائع هذا الصباح."],["His mother makes breakfast.","أمه تحضّر الفطور."],["He eats an egg and some bread.","يأكل بيضة وبعض الخبز."],["He drinks a glass of milk.","يشرب كأس حليب."],["His father drinks coffee with no sugar.","أبوه يشرب القهوة دون سكر."]],
quiz:[["How does Yacine feel?","Hungry","Tired","Angry"],["What does he drink?","Milk","Coffee","Juice"],["What is not in the coffee?","Sugar","Water","Milk"]]}},

{level:1,en:"Colors & Shapes",ar:"معرض الألوان",icon:"🎨",
words:`
color|لون|🎨|What color is it?|ما لونه؟
red|أحمر|🔴|The rose is red.|الوردة حمراء.
blue|أزرق|🔵|The sky is blue.|السماء زرقاء.
green|أخضر|🟢|The grass is green.|العشب أخضر.
yellow|أصفر|🟡|The sun looks yellow.|تبدو الشمس صفراء.
white|أبيض|⚪|Snow is white.|الثلج أبيض.
black|أسود|⚫|He has a black car.|لديه سيارة سوداء.
brown|بني|🟤|The table is brown.|الطاولة بنية.
pink|وردي|🌸|She wears a pink dress.|ترتدي فستانًا ورديًا.
purple|بنفسجي|🟣|I like purple flowers.|أحب الأزهار البنفسجية.
gray|رمادي|🌫️|The clouds are gray.|الغيوم رمادية.
circle|دائرة|⭕|Draw a circle.|ارسم دائرة.
square|مربع|🟥|The window is a square.|النافذة مربعة.
triangle|مثلث|🔺|A triangle has three sides.|للمثلث ثلاثة أضلاع.
star|نجمة|⭐|I see a bright star.|أرى نجمة ساطعة.
line|خط|➖|Write on the line.|اكتب على السطر.
long|طويل (للأشياء)|📏|This road is long.|هذا الطريق طويل.
short|قصير|🤏|The story is short.|القصة قصيرة.
new|جديد|🆕|I have new shoes.|لدي حذاء جديد.
old|قديم / مسن|🏚️|This is an old city.|هذه مدينة قديمة.
beautiful|جميل|🌺|What a beautiful garden!|يا لها من حديقة جميلة!
dark|مظلم|🌑|The room is dark.|الغرفة مظلمة.
light|ضوء / فاتح|🔆|I need more light.|أحتاج ضوءًا أكثر.
draw|يرسم|✏️|Children love to draw.|الأطفال يحبون الرسم.`,
grammar:{title:"موقع الصفة",
explain:["الصفة في الإنجليزية تأتي قبل الاسم: a red car.","الصفة لا تُجمع ولا تُؤنَّث: two red cars.","يمكن أن تأتي بعد am / is / are: The car is red."],
examples:[["a big house","بيت كبير"],["two black cats","قطتان سوداوان"],["The sky is blue.","السماء زرقاء."]],
quiz:[["اختر الترتيب الصحيح","a red car","a car red","red a car","الأداة ثم الصفة ثم الاسم."],["two ___ cats","black","blacks","blackes","الصفة لا تُجمع."],["The flower ___ beautiful.","is","are","am","flower مفرد."],["اختر الترتيب الصحيح","an old city","an city old","old an city","الصفة قبل الاسم."],["The apples are ___.","green","greens","a green","الصفة بلا s ولا أداة."]]},
story:{title:"The Little Painter",lines:[["Aya likes to draw.","آية تحب الرسم."],["She draws a big house with a red door.","ترسم بيتًا كبيرًا بباب أحمر."],["The sky is blue and the grass is green.","السماء زرقاء والعشب أخضر."],["There is a small black cat near the window.","هناك قطة سوداء صغيرة قرب النافذة."],["It is a beautiful picture.","إنها صورة جميلة."]],
quiz:[["What color is the door?","Red","Blue","Green"],["Where is the cat?","Near the window","On the roof","In the garden"],["What color is the cat?","Black","White","Brown"]]}},

{level:1,en:"Body & Health",ar:"عيادة العافية",icon:"🫀",
words:`
head|رأس|🗣️|My head hurts.|رأسي يؤلمني.
face|وجه|😊|Wash your face.|اغسل وجهك.
eye|عين|👁️|She has brown eyes.|عيناها بنيتان.
ear|أذن|👂|I hear with my ears.|أسمع بأذنيّ.
nose|أنف|👃|His nose is cold.|أنفه بارد.
mouth|فم|👄|Open your mouth.|افتح فمك.
hand|يد|✋|Raise your hand.|ارفع يدك.
arm|ذراع|💪|He broke his arm.|كسر ذراعه.
leg|ساق|🦵|My leg is tired.|ساقي متعبة.
foot|قدم|🦶|The ball is at my foot.|الكرة عند قدمي.
hair|شعر|💇|Her hair is long.|شعرها طويل.
tooth|سن|🦷|I have a bad tooth.|لدي سن مسوسة.
heart|قلب|❤️|You have a good heart.|لديك قلب طيب.
doctor|طبيب|🧑‍⚕️|The doctor is very nice.|الطبيب لطيف جدًا.
nurse|ممرض|💉|The nurse helps the doctor.|الممرض يساعد الطبيب.
sick|مريض|🤒|I feel sick today.|أشعر بالمرض اليوم.
medicine|دواء|💊|Take your medicine.|خذ دواءك.
pain|ألم|😣|I have a pain here.|أشعر بألم هنا.
fever|حمّى|🌡️|The child has a fever.|الطفل مصاب بالحمى.
tired|متعب|😩|I am tired after work.|أنا متعب بعد العمل.
sleep|ينام|😴|I sleep early.|أنام مبكرًا.
rest|يرتاح|🛋️|You need to rest.|تحتاج إلى الراحة.
wash|يغسل|🧼|Wash your hands.|اغسل يديك.
strong|قوي|🏋️|Milk makes you strong.|الحليب يقويك.`,
grammar:{title:"have / has",
explain:["have مع I و you و we و they.","has مع he و she و it والمفرد.","للتعبير عن المرض: I have a fever."],
examples:[["I have a headache.","عندي صداع."],["She has long hair.","شعرها طويل."],["They have two children.","لديهم طفلان."]],
quiz:[["She ___ a fever.","has","have","is","she تأخذ has."],["I ___ two hands.","have","has","am","I تأخذ have."],["The doctor ___ a new office.","has","have","are","مفرد غائب."],["We ___ a big family.","have","has","is","we تأخذ have."],["He ___ sick.","is","has","have","sick صفة فنستعمل is."]]},
story:{title:"At the Doctor",lines:[["Karim is sick today.","كريم مريض اليوم."],["He has a fever and his head hurts.","عنده حمى ورأسه يؤلمه."],["His mother takes him to the doctor.","تأخذه أمه إلى الطبيب."],["The doctor says, \"Drink water and rest.\"","يقول الطبيب: اشرب الماء وارتح."],["After two days he is fine.","بعد يومين صار بخير."]],
quiz:[["What is wrong with Karim?","He has a fever","He broke his leg","He is hungry"],["Who takes him to the doctor?","His mother","His father","His friend"],["When is he fine?","After two days","After a week","The same day"]]}},

{level:1,en:"School",ar:"أكاديمية المعرفة",icon:"🎒",
words:`
school|مدرسة|🏫|My school is near.|مدرستي قريبة.
teacher|معلم|🧑‍🏫|The teacher is patient.|المعلم صبور.
student|طالب|🧑‍🎓|Every student has a book.|لكل طالب كتاب.
class|قسم / حصة|👩‍🏫|The class starts now.|تبدأ الحصة الآن.
book|كتاب|📘|This book is useful.|هذا الكتاب مفيد.
pen|قلم حبر|🖊️|Can I use your pen?|هل أستعمل قلمك؟
pencil|قلم رصاص|✏️|I draw with a pencil.|أرسم بقلم الرصاص.
paper|ورق|📄|I need some paper.|أحتاج بعض الورق.
bag|حقيبة|🎒|My bag is heavy.|حقيبتي ثقيلة.
desk|مكتب|🗄️|Put it on the desk.|ضعه على المكتب.
lesson|درس|📖|The lesson is easy.|الدرس سهل.
question|سؤال|❓|I have a question.|لدي سؤال.
answer|جواب|💬|Your answer is correct.|جوابك صحيح.
exam|امتحان|📝|The exam is on Monday.|الامتحان يوم الاثنين.
word|كلمة|🔤|I learn a new word.|أتعلم كلمة جديدة.
sentence|جملة|🧩|Write a short sentence.|اكتب جملة قصيرة.
read|يقرأ|👓|I read every night.|أقرأ كل ليلة.
write|يكتب|✍️|Write your name here.|اكتب اسمك هنا.
listen|يستمع|🎧|Listen to the teacher.|استمع إلى المعلم.
speak|يتكلم|🗨️|I speak a little English.|أتكلم الإنجليزية قليلًا.
learn|يتعلم|🧠|We learn something new.|نتعلم شيئًا جديدًا.
understand|يفهم|💡|I understand the lesson.|أفهم الدرس.
easy|سهل|🟢|English can be easy.|يمكن أن تكون الإنجليزية سهلة.
difficult|صعب|🧗|This question is difficult.|هذا السؤال صعب.`,
grammar:{title:"صيغة الأمر",
explain:["نبدأ الجملة بالفعل مباشرة: Open your book.","للنهي نضع Don't قبل الفعل: Don't talk.","أضف please للتهذيب."],
examples:[["Listen carefully.","استمع جيدًا."],["Don't run.","لا تركض."],["Write your name, please.","اكتب اسمك من فضلك."]],
quiz:[["___ your book, please.","Open","Opens","Opening","الأمر بالفعل المجرد."],["___ talk in the exam.","Don't","No","Not","النهي بـ Don't."],["___ to the teacher.","Listen","Listens","You listening","الفعل المجرد."],["Please ___ down.","sit","sits","sitting","بعد please في الأمر فعل مجرد."],["Don't ___ late.","be","is","are","بعد Don't الفعل المجرد be."]]},
story:{title:"The First Lesson",lines:[["Today is Rania's first English class.","اليوم أول حصة إنجليزية لرانيا."],["The teacher says, \"Open your books.\"","تقول المعلمة: افتحوا كتبكم."],["Rania listens and writes new words.","رانيا تستمع وتكتب كلمات جديدة."],["One question is difficult.","أحد الأسئلة صعب."],["Her teacher helps her, and now she understands.","تساعدها المعلمة، والآن فهمت."]],
quiz:[["What class is it?","English","Math","Art"],["What does Rania write?","New words","A letter","Numbers"],["Who helps her?","The teacher","Her mother","A student"]]}}
);
