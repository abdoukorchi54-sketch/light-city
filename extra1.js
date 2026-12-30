/* إضافة: مبانٍ جديدة للمستويين A1 و A2 */
window.UNITS = window.UNITS || [];
window.UNITS.push(
{level:1,en:"Question Words",ar:"دار الأسئلة",icon:"❓",
words:`
what|ماذا / ما|❓|What is this?|ما هذا؟
who|مَن|🕵️|Who is that man?|من ذلك الرجل؟
where|أين|📍|Where do you live?|أين تسكن؟
when|متى|🗓️|When is the party?|متى الحفلة؟
why|لماذا|🤔|Why are you here?|لماذا أنت هنا؟
how|كيف|🛠️|How are you?|كيف حالك؟
which|أيّ|☝️|Which bag is yours?|أي حقيبة لك؟
here|هنا|👇|Come and sit here.|تعال واجلس هنا.
there|هناك|👉|Your book is there.|كتابك هناك.
and|و|➕|I like tea and milk.|أحب الشاي والحليب.
but|لكن|↔️|It is small but nice.|إنه صغير لكنه جميل.
or|أو|🔀|Tea or coffee?|شاي أم قهوة؟
because|لأنّ|🔗|I stay because it rains.|أبقى لأنها تمطر.
with|مع|🤝|Come with me.|تعال معي.
without|دون|🚫|I drink coffee without milk.|أشرب القهوة دون حليب.
very|جدًا|📈|She is very happy.|هي سعيدة جدًا.
also|أيضًا|🔁|He also speaks French.|هو يتكلم الفرنسية أيضًا.
maybe|ربما|🌓|Maybe he is busy.|ربما هو مشغول.`,
grammar:{title:"تكوين السؤال بأدوات الاستفهام",
explain:["أداة الاستفهام تأتي أولًا، ثم الفعل المساعد، ثم الفاعل.","مع فعل الكينونة: Where is he?","مع الأفعال العادية: Where do you live?"],
examples:[["What is your name?","ما اسمك؟"],["Where do they work?","أين يعملون؟"],["Why is she sad?","لماذا هي حزينة؟"]],
quiz:[["___ is your name?","What","Who","Where","نسأل عن الشيء بـ What."],["___ do you live?","Where","Who","Which","المكان."],["___ is your teacher? Mr. Ali.","Who","When","Why","الشخص."],["___ are you crying?","Why","Who","Which","السبب."],["How old ___ you?","are","is","do","you تأخذ are."]]},
story:{title:"The New Neighbor",lines:[["There is a new neighbor in our street.","هناك جار جديد في شارعنا."],["My mother asks, \"Who is he?\"","تسأل أمي: من هو؟"],["He is a teacher and he is very kind.","هو معلم ولطيف جدًا."],["He lives there with his family.","يسكن هناك مع عائلته."],["We visit them because neighbors are important.","نزورهم لأن الجيران مهمون."]],
quiz:[["What is the neighbor's job?","A teacher","A doctor","A farmer"],["Who does he live with?","His family","His friend","Nobody"],["Why do they visit?","Neighbors are important","He is sick","It is a wedding"]]}},

{level:1,en:"Common Verbs",ar:"ورشة الأفعال",icon:"🏃",
words:`
give|يعطي|🎁|Give me the pen.|أعطني القلم.
take|يأخذ|✊|Take this umbrella.|خذ هذه المظلة.
see|يرى|👀|I can see the sea.|أستطيع رؤية البحر.
look|ينظر|🔎|Look at this picture.|انظر إلى هذه الصورة.
know|يعرف|🧠|I know the answer.|أعرف الجواب.
think|يظن / يفكر|💭|I think you are right.|أظن أنك على حق.
say|يقول|💬|Please say it again.|قلها مرة أخرى من فضلك.
tell|يخبر|📣|Tell me the truth.|أخبرني الحقيقة.
ask|يسأل / يطلب|🙋|You can ask me.|يمكنك أن تسألني.
like|يعجبه|👍|I like this song.|تعجبني هذه الأغنية.
make|يصنع|🛠️|I can make a salad.|أستطيع إعداد سلطة.
put|يضع|📥|Put the cup here.|ضع الكوب هنا.
find|يجد|🔍|I cannot find my shoes.|لا أجد حذائي.
call|يتصل / ينادي|📞|Call your mother.|اتصل بأمك.
wait|ينتظر|⏳|Wait for me.|انتظرني.
stop|يتوقف|🛑|The car must stop.|يجب أن تتوقف السيارة.
use|يستعمل|🔧|Can I use your phone?|هل أستعمل هاتفك؟
bring|يُحضر|🛍️|Bring some bread.|أحضر بعض الخبز.`,
grammar:{title:"ضمائر المفعول me / him / her",
explain:["تأتي بعد الفعل أو حرف الجر.","I ← me، he ← him، she ← her.","we ← us، they ← them."],
examples:[["Call me.","اتصل بي."],["I know him.","أعرفه."],["Wait for us.","انتظرنا."]],
quiz:[["Give ___ the book.","me","I","my","مفعول المتكلم."],["I like Sara. I like ___.","her","she","hers","مؤنث مفعول."],["Where is Ali? I can't see ___.","him","he","his","مذكر مفعول."],["They are late. Wait for ___.","them","they","their","جمع مفعول."],["We are here. Call ___.","us","we","our","مفعول المتكلمين."]]},
story:{title:"The Lost Phone",lines:[["Hamza cannot find his phone.","حمزة لا يجد هاتفه."],["He asks his sister to help him.","يطلب من أخته أن تساعده."],["\"Call me,\" he says.","يقول: اتصلي بي."],["They wait and listen.","ينتظران ويستمعان."],["The phone is in the fridge!","الهاتف في الثلاجة!"]],
quiz:[["Who helps Hamza?","His sister","His father","His teacher"],["What does he ask her to do?","Call him","Cook","Sleep"],["Where is the phone?","In the fridge","On the bed","In the car"]]}},

{level:2,en:"Restaurant",ar:"مطعم اللقاء",icon:"🍽️",
words:`
restaurant|مطعم|🍽️|This restaurant is famous.|هذا المطعم مشهور.
menu|قائمة الطعام|📋|Can I see the menu?|هل أرى قائمة الطعام؟
order|يطلب / طلبية|🧾|Are you ready to order?|هل أنت جاهز للطلب؟
waiter|نادل|🤵|The waiter is friendly.|النادل ودود.
bill|فاتورة|💵|The bill, please.|الفاتورة من فضلك.
spoon|ملعقة|🥄|I need a spoon.|أحتاج ملعقة.
fork|شوكة|🍴|The fork is dirty.|الشوكة متسخة.
knife|سكين|🔪|Be careful with the knife.|احذر من السكين.
plate|صحن|🍽️|My plate is empty.|صحني فارغ.
soup|حساء|🍲|The soup is very hot.|الحساء ساخن جدًا.
salad|سلطة|🥗|I will have a salad.|سآخذ سلطة.
dessert|تحلية|🍰|What is for dessert?|ماذا عندكم للتحلية؟
delicious|لذيذ|😋|The meal was delicious.|كانت الوجبة لذيذة.
meal|وجبة|🍛|We enjoyed the meal.|استمتعنا بالوجبة.
spicy|حارّ المذاق|🌶️|Is this food spicy?|هل هذا الطعام حار المذاق؟
thirsty|عطشان|🥵|The boy is thirsty.|الولد عطشان.
taste|يتذوق / طعم|👅|Taste this sauce.|تذوق هذه الصلصة.
tip|إكرامية / نصيحة|🪙|He left a tip.|ترك إكرامية.`,
grammar:{title:"some و any وطلب الأشياء",
explain:["some في الجملة المثبتة.","any في النفي والسؤال.","للطلب المهذب: I would like... أو Can I have...?"],
examples:[["I have some bread.","لدي بعض الخبز."],["Do you have any juice?","هل عندكم عصير؟"],["I would like some soup.","أود بعض الحساء."]],
quiz:[["There is ___ water in the glass.","some","any","a","مثبتة."],["We don't have ___ eggs.","any","some","a","نفي."],["Is there ___ salt?","any","a","an","سؤال."],["I would ___ a salad.","like","likes","liking","بعد would فعل مجرد."],["Can I ___ the bill?","have","has","having","بعد can مجرد."]]},
story:{title:"Dinner Out",lines:[["Sofia and her father went to a restaurant.","ذهبت صوفيا وأبوها إلى مطعم."],["The waiter gave them the menu.","أعطاهما النادل قائمة الطعام."],["Sofia ordered soup and a salad.","طلبت صوفيا حساء وسلطة."],["Her father chose a spicy fish dish.","اختار أبوها طبق سمك حارًا."],["The meal was delicious, so they left a tip.","كانت الوجبة لذيذة فتركا إكرامية."]],
quiz:[["What did Sofia order?","Soup and a salad","Fish","A dessert"],["What was spicy?","The fish dish","The soup","The salad"],["Why did they leave a tip?","The meal was delicious","The waiter asked","It was free"]]}},

{level:2,en:"Hobbies",ar:"نادي الهوايات",icon:"🎸",
words:`
hobby|هواية|🎸|My hobby is drawing.|هوايتي الرسم.
music|موسيقى|🎵|I listen to music.|أستمع إلى الموسيقى.
song|أغنية|🎤|This song is old.|هذه الأغنية قديمة.
sport|رياضة|🏅|Sport is good for health.|الرياضة مفيدة للصحة.
team|فريق|👥|Our team won the game.|فاز فريقنا بالمباراة.
win|يفوز|🏆|We want to win.|نريد أن نفوز.
lose|يخسر / يضيّع|📉|Nobody likes to lose.|لا أحد يحب الخسارة.
game|لعبة / مباراة|🎮|This game is fun.|هذه اللعبة ممتعة.
movie|فيلم|🎬|The movie was long.|كان الفيلم طويلًا.
painting|لوحة / رسم|🖼️|She sold her painting.|باعت لوحتها.
fishing|صيد السمك|🎣|My uncle loves fishing.|خالي يحب صيد السمك.
cycling|ركوب الدراجة|🚴|Cycling keeps me fit.|ركوب الدراجة يحافظ على لياقتي.
camera|آلة تصوير|📷|I bought a camera.|اشتريت آلة تصوير.
practice|يتدرب|🔂|You must practice every day.|يجب أن تتدرب كل يوم.
join|ينضم|➕|Would you like to join us?|هل تود الانضمام إلينا؟
fun|ممتع / متعة|🎉|Learning can be fun.|يمكن أن يكون التعلم ممتعًا.
weekend|نهاية الأسبوع|🛋️|I relax at the weekend.|أرتاح في نهاية الأسبوع.
prefer|يفضّل|⚖️|I prefer reading to sleeping.|أفضل القراءة على النوم.`,
grammar:{title:"like / love / enjoy + الفعل بـ ing",
explain:["بعد enjoy يأتي الفعل بـ ing دائمًا.","like و love يأتي بعدهما ing للحديث عن الهوايات.","بعد want و would like يأتي to."],
examples:[["I enjoy swimming.","أستمتع بالسباحة."],["She loves cooking.","تحب الطبخ."],["I want to play.","أريد أن ألعب."]],
quiz:[["He enjoys ___.","reading","read","to read","enjoy + ing."],["I want ___ a film.","to watch","watching","watch","want + to."],["They love ___ football.","playing","plays","played","love + ing."],["Would you like ___ us?","to join","joining","joins","would like + to."],["She is good at ___.","drawing","draw","to draw","بعد حرف الجر ing."]]},
story:{title:"The Weekend Club",lines:[["Bilal enjoys taking photos.","يستمتع بلال بالتقاط الصور."],["At the weekend he joins a club.","في نهاية الأسبوع ينضم إلى ناد."],["Some members love cycling and others prefer fishing.","بعض الأعضاء يحبون الدراجة وآخرون يفضلون الصيد."],["Bilal practices with his new camera.","يتدرب بلال بآلته الجديدة."],["Last month he won a small prize.","في الشهر الماضي فاز بجائزة صغيرة."]],
quiz:[["What does Bilal enjoy?","Taking photos","Cooking","Running"],["When does he join the club?","At the weekend","On Monday","Every night"],["What did he win?","A small prize","A camera","A bicycle"]]}}
);
