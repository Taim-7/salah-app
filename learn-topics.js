(() => {
  'use strict';

  const source = (name, ar, url) => [name, url, ar];
  const evidence = (name, ar, en) => ({ name, ar, en });
  const uthaymin = 'https://old.binothaimeen.net/content/';
  const fawzanBook = 'https://al-sunan.org/vb/archive/index.php/t-10523.html';
  const taymiyyah = 'https://islamweb.net/ar/library/content/22/';

  window.SalahLessons.push(
    {
      id:'joining-prayer', title:'Joining prayer late', arTitle:'الدخول مع الإمام بعد بدء الصلاة',
      description:'How to join the imam and finish any rak’ahs you missed',
      arDescription:'إدراك الركعة، وإتمام ما فات، والدخول المتأخر في صلاة الجمعة',
      sections:[
        {
          title:'What to do when you arrive', arTitle:'ماذا تفعل عند الوصول؟',
          en:`Walk to prayer calmly. Join the row and say ‘Allahu akbar’ to start your prayer, standing if you can. Then join the imam in whatever position he is in, even if he is sitting or prostrating.

Start counting from the first rak’ah you catch. For example, if you catch only the last rak’ah of Isha, count it as your first. Once the imam gives the salaam, stand and pray your second rak’ah, then sit for the first tashahhud. After that, pray your third and fourth rak’ahs.`,
          ar:`امشِ إلى الصلاة بسكينة. ادخل في الصف وكبّر تكبيرة الإحرام قائماً إن استطعت. ثم تابع الإمام على الحال التي وجدته عليها ولو كان جالساً أو ساجداً.

احسب ما أدركته أول صلاتك. إذا أدركت آخر ركعة من العشاء فهي الأولى لك. فإذا سلّم الإمام، صلِّ الثانية واجلس للتشهد الأول، ثم أتمّ الثالثة والرابعة.`,
          evidence:[evidence('Sahih al-Bukhari 635', 'فَمَا أَدْرَكْتُمْ فَصَلُّوا، وَمَا فَاتَكُمْ فَأَتِمُّوا', 'Pray the part you catch and complete the part you missed.')],
          refs:[source('Al-Bukhari 635','البخاري ٦٣٥','https://sunnah.com/bukhari:635'),
            source('Uthman al-Khamees · Arriving calmly','عثمان الخميس · حكم إسراع المأموم لإدراك الركوع','https://othmanalkhamees.com/material/26735'),
            source('Ibn Baz · The latecomer’s first rak’ah','ابن باز · ما أول صلاة المسبوق؟','https://binbaz.org.sa/fatwas/15490/%D9%85%D8%A7-%D8%A7%D9%88%D9%84-%D8%B5%D9%84%D8%A7%D8%A9-%D8%A7%D9%84%D9%85%D8%B3%D8%A8%D9%88%D9%82')]
        },
        {
          title:'If the imam is already bowing', arTitle:'إذا وجدت الإمام راكعاً',
          en:`If the imam is already bowing, say the opening takbeer while standing. Then bow. Saying a second takbeer as you bend is recommended.

Most scholars count the rak’ah if you reach the bow before the imam starts rising. On that view, you are excused from reciting Al-Fatihah in this rak’ah. If he starts to rise before you reach the bow, follow him and pray that rak’ah after he gives the salaam.

Enter the row before you bow. The Prophet ﷺ told Abu Bakrah to avoid repeating what he had done when he bowed before reaching the row.`,
          ar:`إذا وجدت الإمام راكعاً، فكبّر تكبيرة الإحرام قائماً ثم اركع. ويستحب أن تكبّر تكبيرة أخرى وأنت تهوي إلى الركوع.

عند جمهور العلماء تُحسب لك الركعة إذا بلغت حد الركوع قبل أن يبدأ الإمام بالرفع منه. وعلى هذا القول تُعذر عن قراءة الفاتحة في هذه الركعة. وإذا بدأ يرفع قبل أن تبلغ حد الركوع، فتابعه وصلِّ تلك الركعة بعد سلامه.

ادخل في الصف قبل الركوع. ونَهى النبي ﷺ أبا بكرة عن تكرار ما فعله حين ركع قبل أن يصل إلى الصف.`,
          evidence:[evidence('Sahih al-Bukhari 783','زَادَكَ اللَّهُ حِرْصًا وَلَا تَعُدْ', 'May Allah increase your eagerness. Do not do that again.')],
          refs:[source('Al-Bukhari 783','البخاري ٧٨٣','https://sunnah.com/bukhari:783'), source('Ibn Baz · Entering in ruku‘','ابن باز · دخول المسبوق في الركوع','https://binbaz.org.sa/fatwas/4173/%D9%85%D9%86-%D8%AF%D8%AE%D9%84-%D9%88%D8%A7%D9%84%D8%A7%D9%85%D8%A7%D9%85-%D8%B1%D8%A7%D9%83%D8%B9-%D9%87%D9%84-%D9%8A%D9%83%D8%A8%D8%B1-%D9%84%D9%84%D8%A7%D8%AD%D8%B1%D8%A7%D9%85-%D8%A7%D9%85-%D9%84%D9%84%D8%B1%D9%83%D9%88%D8%B9'),
            source('Ibn ‘Uthaymin · When the bow counts','ابن عثيمين · إدراك حد الركوع',uthaymin+'12217'),
            source('Al-Fawzan · Entering in ruku‘','الفوزان · حكم من أدرك الإمام راكعاً','https://www.al-eman.com/%D8%A7%D9%84%D9%81%D8%AA%D8%A7%D9%88%D9%89/%D8%AD%D9%83%D9%85%20%D9%85%D9%86%20%D8%A3%D8%AF%D8%B1%D9%83%20%D8%A7%D9%84%D8%A3%D9%85%D8%A7%D9%85%20%D8%B1%D8%A7%D9%83%D8%B9%D8%A7/i7892%26rs%26p7'),
            source('Al-Albani · Al-Fatihah and joining in the bow','الألباني · الفاتحة وإدراك الركوع','https://www.al-albany.com/audios/content/150833/%D8%A5%D8%B0%D8%A7-%D8%AF%D8%AE%D9%84-%D8%A7%D9%84%D8%B1%D8%AC%D9%84-%D9%85%D8%B9-%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D9%85-%D9%81%D9%8A-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9-%D9%88%D9%87%D9%88-%D8%B1%D8%A7%D9%83%D8%B9-%D9%81%D9%82%D8%AF-%D8%A3%D8%AF%D8%B1%D9%83-%D8%A7%D9%84%D8%B1%D9%83%D8%B9%D8%A9-%D9%84%D9%83%D9%86-%D9%83%D9%8A%D9%81-%D8%A7%D9%84%D8%AC%D9%85%D8%B9-%D8%A8%D9%8A%D9%86-%D9%87%D8%B0%D8%A7-%D9%88%D8%A8%D9%8A%D9%86-%D9%82%D9%88%D9%84-%D8%A7%D9%84%D9%86%D8%A8%D9%8A-%D8%B5%D9%84%D9%89-%D8%A7%D9%84%D9%84%D9%87-%D8%B9%D9%84%D9%8A%D9%87-%D9%88%D8%B3%D9%84%D9%85-%D9%83%D9%84-%D8%B5%D9%84%D8%A7%D8%A9-%D9%84%D8%A7-%D9%8A%D9%82%D8%B1%D8%A3-%D9%81%D9%8A%D9%87%D8%A7-%D8%A8%D8%A3%D9%85-%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8-%D9%81%D9%87%D9%8A-%D8%AE%D8%AF%D8%A7%D8%AC')],
          comparisons:[{
            title:'Does catching the bow count?', arTitle:'هل تُدرك الركعة بالركوع؟',
            views:[
              {
                title:'The majority view', arTitle:'قول الجمهور',
                en:'The rak’ah counts when you catch the imam in the bow. The standing and recitation have already passed.',
                ar:'تُحسب الركعة إذا أدركت الإمام في الركوع؛ لأن القيام والقراءة قد فاتاك.',
                refs:[source('Al-Bukhari 783 · The report of Abu Bakrah','البخاري ٧٨٣ · حديث أبي بكرة','https://sunnah.com/bukhari:783')]
              },
              {
                title:'A minority view', arTitle:'قول الأقل',
                en:'You need to catch the standing and recitation for the rak’ah to count. Scholars taking this view point out that the report about Abu Bakrah does not explicitly say he counted the rak’ah.',
                ar:'يُشترط إدراك القيام والقراءة لاحتساب الركعة. ويستدل أصحاب هذا القول بأن حديث أبي بكرة لا يصرّح باحتساب تلك الركعة.',
                refs:[source('Al-Bukhari · Recitation behind the imam, reports 93–95','البخاري · القراءة خلف الإمام، الآثار ٩٣–٩٥','https://ar.wikisource.org/wiki/القراءة_خلف_الإمام'),
                  source('Al-Bukhari 756 · Reciting Al-Fatihah','البخاري ٧٥٦ · قراءة الفاتحة','https://sunnah.com/bukhari:756')]
              }
            ]
          }]
        },
        {
          title:'Arriving late for Jumu‘ah', arTitle:'إدراك صلاة الجمعة',
          en:`If you catch the bow in the second rak’ah of Friday prayer, stand after the imam gives the salaam and pray one more rak’ah.

If you arrive after the imam has risen from that bow, join him with the intention of praying Dhuhr. Then stand after his salaam and complete Dhuhr. A resident prays four rak’ahs.`,
          ar:`إذا أدركت ركوع الركعة الثانية فقد أدركت الجمعة. فصلِّ ركعة واحدة بعد سلام الإمام.

إذا دخلت بعدما رفع الإمام من ركوع الثانية، فادخل معه بنية الظهر. ثم قم بعد سلامه وأتمّ صلاة الظهر. والمقيم يصلي أربع ركعات.`,
          evidence:[evidence('An-Nasa’i 1425','مَنْ أَدْرَكَ مِنْ صَلَاةِ الْجُمُعَةِ رَكْعَةً فَقَدْ أَدْرَكَ', 'Whoever catches one rak’ah of the Friday prayer has caught it.')],
          refs:[source('An-Nasa’i 1425','النسائي ١٤٢٥','https://sunnah.com/nasai:1425'), source('Al-Bukhari 580','البخاري ٥٨٠','https://sunnah.com/bukhari:580'),
            source('Ibn Taymiyyah · Majmu‘ al-Fatawa 23, catching Jumu‘ah','ابن تيمية · مجموع الفتاوى ٢٣، إدراك الجمعة',taymiyyah+'2899'),
            source('Ibn Baz · Catching only prostration at Jumu‘ah','ابن باز · من لم يدرك من الجمعة إلا السجود','https://binbaz.org.sa/fatwas/5101/%D9%84%D9%85-%D9%8A%D8%AF%D8%B1%D9%83-%D9%85%D9%86-%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9-%D8%A7%D9%84%D8%A7-%D8%A7%D9%84%D8%B3%D8%AC%D9%88%D8%AF')]
        }
      ]
    },
    {
      id:'sujood-al-sahw', title:'Sujood al-sahw', arTitle:'سجود السهو',
      description:'What to do when you make a mistake or lose count in prayer',
      arDescription:'ما العمل عند الزيادة أو النقص أو الشك في الصلاة؟',
      sections:[
        {
          title:'What to do as soon as you notice', arTitle:'ماذا تفعل عندما تنتبه للسهو؟',
          en:`Sujood al-sahw means doing two prostrations for certain mistakes in prayer. First deal with the mistake itself.

1. An extra rak’ah. Sit down as soon as you realise you stood for one too many.
2. The first tashahhud. If you have already stood fully, carry on. Prostrate twice before the salaam.
3. An early salaam. If you remember soon afterwards and still have wudu, finish the rak’ahs you missed.

If you missed an essential movement such as a bow or prostration, go back to it and continue from there. If you have already reached that same point in the next rak’ah, let that rak’ah replace the incomplete one. Finish the prayer. On the method taught here, give the salaam, prostrate twice and give the salaam again.`,
          ar:`سجود السهو سجدتان تُشرعان لبعض أخطاء الصلاة. ابدأ بتدارك ما وقع في صلاتك.

1. ركعة زائدة. إذا انتبهت إلى الزيادة فاجلس.
2. التشهد الأول. إذا أتممت القيام فاستمرّ في صلاتك واسجد سجدتين قبل السلام.
3. السلام قبل تمام الصلاة. إذا تذكّرت قريباً وأنت على وضوئك فأتمّ الركعات التي فاتتك.

إذا نسيت ركناً، كالركوع أو إحدى السجدتين، فارجع إليه وأكمل من موضعه. إذا كنت قد بلغت الموضع نفسه من الركعة التالية، فاجعل الركعة التالية بدلاً من الناقصة. أتمّ الصلاة وسلّم، ثم اسجد سجدتين وسلّم مرةً أخرى على القول المذكور هنا.`,
          evidence:[evidence('Sahih al-Bukhari 829', 'سَجَدَ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ ثُمَّ سَلَّمَ', 'He prostrated twice before giving the salaam, then gave the salaam.')],
          refs:[source('Al-Bukhari 829 · The first tashahhud','البخاري ٨٢٩ · نسيان التشهد الأول','https://sunnah.com/bukhari:829'),
            source('Ibn ‘Uthaymin · A missed prostration','ابن عثيمين · من ترك سجدة',uthaymin+'9501'),
            source('Ibn ‘Uthaymin · A Treatise on the Prostration of Forgetfulness','ابن عثيمين · رسالة في سجود السهو','https://islamenc.com/en/books/119'),
            source('Al-Bukhari 482 · Ending the prayer early','البخاري ٤٨٢ · السلام قبل تمام الصلاة','https://sunnah.com/bukhari:482'),
            source('Al-Fawzan · Al-Mulakhkhas al-Fiqhi, sujood al-sahw','الفوزان · الملخص الفقهي، باب السجود للسهو',fawzanBook)]
        },
        {
          title:'Before or after the salaam?', arTitle:'قبل السلام أم بعده؟',
          en:`Start with what happened in your prayer. This is one scholarly way to decide when to do the two prostrations.

1. If you added something by mistake, such as an extra rak’ah, prostrate after the salaam.
2. If you left out the first tashahhud and carried on praying, prostrate before the salaam.
3. If you lose count and one number feels more likely, finish the prayer using that number. Prostrate after the salaam.
4. If neither number seems more likely, use the smaller one. If it could be three or four, count three and pray one more. Prostrate before the salaam.

If you gave the salaam too early and can still complete the prayer, finish what you missed and give the salaam. Then prostrate twice and give the salaam again. End with another salaam in any case where you prostrate after the salaam.`,
          ar:`ابدأ بما وقع في صلاتك. وهذا أحد أقوال أهل العلم في تحديد موضع السجدتين.

1. إذا زدت سهواً، كركعة زائدة، فاسجد بعد السلام.
2. إذا نسيت التشهد الأول وأكملت الصلاة فاسجد قبل السلام.
3. إذا ترجّح عندك أحد العددين فأتمّ الصلاة بناءً عليه واسجد بعد السلام.
4. إذا لم يترجّح عندك أحد العددين، فابنِ على الأقل واسجد قبل السلام. فمن شك بين ثلاث وأربع ولم يرجّح، حسبها ثلاثاً وصلّى ركعة أخرى.

إذا سلّمت مبكراً وأمكنك إتمام الصلاة، فأتمّ ما فاتك وسلّم. ثم اسجد للسهو بعد السلام. وكلما سجدت بعد السلام فسلّم مرةً أخرى بعد السجدتين.`,
          evidence:[
            evidence('Sahih Muslim 571a','فَلْيَطْرَحِ الشَّكَّ وَلْيَبْنِ عَلَى مَا اسْتَيْقَنَ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ قَبْلَ أَنْ يُسَلِّمَ', 'Set doubt aside and build on what is certain. Then prostrate twice before giving the salaam.'),
            evidence('Sahih al-Bukhari 401','فَلْيَتَحَرَّ الصَّوَابَ فَلْيُتِمَّ عَلَيْهِ، ثُمَّ لِيُسَلِّمْ، ثُمَّ يَسْجُدُ سَجْدَتَيْنِ', 'Work out what is most likely correct, complete the prayer on that basis, give the salaam and then prostrate twice.')
          ],
          refs:[source('Muslim 571a','مسلم ٥٧١','https://sunnah.com/muslim:571a'), source('Al-Bukhari 401','البخاري ٤٠١','https://sunnah.com/bukhari:401'),
            source('Ibn Taymiyyah · Majmu‘ al-Fatawa 23:24–25','ابن تيمية · مجموع الفتاوى ٢٣:٢٤–٢٥','https://www.islamweb.net/ar/library/content/22/2766/%D9%81%D8%B5%D9%84-%D9%85%D8%AD%D9%84-%D8%B3%D8%AC%D9%88%D8%AF-%D8%A7%D9%84%D8%B3%D9%87%D9%88'),
            source('Ibn ‘Uthaymin · Reasons and timing','ابن عثيمين · أسباب سجود السهو ومتى يسجد؟',uthaymin+'9387'),
            source('Ibn Baz · Before or after the salaam?','ابن باز · متى يكون سجود السهو قبل السلام أو بعده؟','https://binbaz.org.sa/fatwas/21216/%D9%85%D8%AA%D9%89-%D9%8A%D9%83%D9%88%D9%86-%D8%B3%D8%AC%D9%88%D8%AF-%D8%A7%D9%84%D8%B3%D9%87%D9%88-%D9%82%D8%A8%D9%84-%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85-%D8%A7%D9%88-%D8%A8%D8%B9%D8%AF%D9%87'),
            source('Al-Bukhari 1226 · Praying an extra rak’ah','البخاري ١٢٢٦ · زيادة ركعة','https://sunnah.com/bukhari:1226'),
            source('Ibn Baz · An added rak’ah','ابن باز · الحكم إذا أتى الإمام بركعة زائدة','https://binbaz.org.sa/fatwas/20294/%D8%A7%D9%84%D8%AD%D9%83%D9%85-%D8%A7%D8%B0%D8%A7-%D8%A7%D8%AA%D9%89-%D8%A7%D9%84%D8%A7%D9%85%D8%A7%D9%85-%D8%A8%D8%B1%D9%83%D8%B9%D8%A9-%D8%B2%D8%A7%D9%89%D8%AF%D8%A9'),
            source('Al-Fawzan · Doubting the count','الفوزان · الملخص الفقهي، الشك في عدد الركعات',fawzanBook),
            source('Al-Fawzan · Before or after the salaam?','الفوزان · موضع سجود السهو','https://baheth.ieasybooks.com/ar/media/%D9%85%D8%AA%D9%89-%D9%8A%D9%83%D9%88%D9%86-%D8%B3%D8%AC%D9%88%D8%AF-%D8%A7%D9%84%D8%B3%D9%87%D9%88-%D9%82%D8%A8%D9%84-%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85-%D9%88%D9%85%D8%AA%D9%89-%D9%8A%D9%83%D9%88%D9%86-%D8%A8%D8%B9%D8%AF%D9%87-%D8%A3%D8%B1%D8%AC%D9%88-%D8%A8%D9%8A%D8%A7%D9%86-%D8%B0%D9%84%D9%83-%D8%A7%D9%84%D8%B4%D9%8A%D8%AE-%D8%B5%D8%A7%D9%84%D8%AD-%D8%A8%D9%86-%D9%81%D9%88%D8%B2%D8%A7%D9%86-%D8%A7%D9%84%D9%81%D9%88%D8%B2%D8%A7%D9%86-8659a6e4-ee22-40b1-8b95-7bf3c3c33053?cue=13014560')],
          comparisons:[{
            title:'Differences about timing', arTitle:'الخلاف في موضع السجود',
            views:[
              {
                title:'Timing depends on the mistake', arTitle:'الموضع بحسب سبب السهو',
                en:'Ibn Taymiyyah and Ibn ‘Uthaymin used different timings for additions, omissions and two kinds of doubt, as in the steps above.',
                ar:'فرّق ابن تيمية وابن عثيمين بين الزيادة والنقص وحالتي الشك، على التفصيل المذكور أعلاه.',
                refs:[source('Ibn Taymiyyah · Where to perform sujood al-sahw','ابن تيمية · موضع سجود السهو',taymiyyah+'2766/فصل-محل-سجود-السهو'),
                  source('Ibn ‘Uthaymin · Reasons and timing','ابن عثيمين · أسباب سجود السهو',uthaymin+'11919')]
              },
              {
                title:'Before the salaam in most cases', arTitle:'قبل السلام في أكثر الحالات',
                en:'Ibn Baz allowed either timing. He preferred before the salaam in most cases, even after adding a rak’ah. He preferred after if you finished early and then made up what you missed, or if you followed the likelier count.',
                ar:'أجاز ابن باز السجود قبل السلام وبعده. وفضّل السجود قبله في أكثر الحالات ولو زدت ركعة، وبعده إذا سلّمت مبكراً ثم أتممت ما فاتك أو بنيت على غالب ظنك.',
                refs:[source('Ibn Baz · Before or after the salaam?','ابن باز · متى يكون سجود السهو؟','https://binbaz.org.sa/fatwas/21216/متى-يكون-سجود-السهو-قبل-السلام-او-بعده')]
              },
              {
                title:'Use the lower number when in doubt', arTitle:'البناء على الأقل عند الشك',
                en:'Some scholars tell you to use the lower, certain number when the count is in doubt, then prostrate before the salaam.',
                ar:'يرى بعض العلماء عند الشك في عدد الركعات البناء على العدد الأقل المتيقّن، ثم السجود قبل السلام.',
                refs:[source('Al-Fawzan · Doubting the count','الفوزان · الشك في عدد الركعات',fawzanBook)]
              }
            ]
          }]
        },
        {
          title:'When you are following an imam', arTitle:'سجود السهو خلف الإمام',
          en:`If you caught the whole prayer, do both prostrations with the imam whenever he does them.

If you still owe rak’ahs and he prostrates before giving the salaam, do the two prostrations with him. Stand to finish your rak’ahs once he gives the salaam. If he prostrates after the salaam, see the two views below.`,
          ar:`إذا أدركت الصلاة كلها مع الإمام، فتابعه في سجدتي السهو قبل السلام أو بعده.

إذا دخلت متأخراً وسجد الإمام قبل سلامه، فاسجد معه ثم أتمّ ما فاتك. وللعلماء تفصيل في سجود المسبوق إذا سجد الإمام بعد السلام.`,
          evidence:[evidence('Sahih Muslim 414a','إِنَّمَا جُعِلَ الْإِمَامُ لِيُؤْتَمَّ بِهِ … وَإِذَا سَجَدَ فَاسْجُدُوا', 'The imam is there to be followed … When he prostrates, prostrate.')],
          refs:[source('Muslim 414a','مسلم ٤١٤','https://sunnah.com/muslim:414a')],
          comparisons:[{
            title:'If you joined late', arTitle:'سجود المسبوق',
            views:[
              {
                title:'Finish your own prayer first if the imam prostrates after his salaam', arTitle:'تُتمّ صلاتك إذا سجد الإمام بعد سلامه',
                en:'In Ibn ‘Uthaymin’s view, if the imam prostrated before his salaam and made the mistake while you were with him, prostrate twice again before your own salaam. If he prostrated after his salaam, complete your prayer first. Then prostrate after your own salaam and give the salaam again if you were there when the mistake happened. A mistake from before you joined calls for no separate prostrations.',
                ar:'عند ابن عثيمين، إذا سجد الإمام قبل سلامه ووقع سهوه وأنت معه، فأعد السجدتين قبل سلامك. وإذا سجد بعد سلامه، فأتمّ صلاتك أولاً. فإن وقع سهوه وأنت معه فاسجد بعد سلامك ثم سلّم. والسهو الذي وقع قبل دخولك لا يلزمك له سجود مستقل.',
                refs:[source('Ibn ‘Uthaymin · Prostrations when you joined late','ابن عثيمين · أحوال المسبوق في سجود السهو',uthaymin+'576')]
              },
              {
                title:'Follow the imam if you are still sitting', arTitle:'تابع الإمام إن بقيت جالساً',
                en:'Ibn Baz said that if the imam prostrates after his salaam while you are still sitting, prostrate with him, then get up and complete your prayer. If you had already stood fully, finish your prayer and do the prostrations at the end.',
                ar:'عند ابن باز، إذا سجد الإمام بعد السلام وأنت لا تزال جالساً، فاسجد معه ثم قم فأتمّ صلاتك. وإن كنت قد استتممت قائماً، فأتمّ صلاتك واسجد للسهو في آخرها.',
                refs:[source('Ibn Baz · Prostrations after the imam’s salaam','ابن باز · سجود المسبوق مع الإمام بعد السلام','https://binbaz.org.sa/fatwas/8755/حكم-سجود-المسبوق-للسهو-مع-الامام-بعد-السلام')]
              }
            ]
          }]
        }
      ]
    },
    {
      id:'ghusl', title:'Ghusl', arTitle:'الغُسل',
      description:'How to do a full wash for prayer',
      arDescription:'الغسل المجزئ وصفة الغسل الكامل',
      sections:[
        {
          title:'How to do ghusl', arTitle:'الغسل المجزئ',
          en:`Ghusl is a full-body wash to prepare for prayer. Intend ghusl in your heart, then let water reach all your skin and the roots of your hair. Rinse your mouth and nose as part of the wash.

When you do ghusl because you need it to pray, such as after janabah, you can intend it to cover wudu too. If you just take a shower to get clean, do wudu before praying. If something breaks wudu during or after ghusl, do wudu again.`,
          ar:`الغسل طهارة تشمل البدن كله للصلاة. انوِ الغسل بقلبك، وأوصل الماء إلى جميع البشرة وأصول الشعر. وتمضمض واستنشق في الغسل.

إذا اغتسلت من الجنابة، فلك أن تنوي رفع الحدث الأكبر والأصغر معاً. وإذا استحممت لمجرد التنظّف، فتوضأ للصلاة. وإذا حصل ناقض للوضوء أثناء الغسل أو بعده فتوضأ من جديد.`,
          evidence:[evidence('Qur’an 5:6','وَإِنْ كُنْتُمْ جُنُبًا فَاطَّهَّرُوا', 'If you are in a state of janabah, purify yourselves by washing.')],
          refs:[source('Al-Ma’idah 5:6','المائدة ٦','https://quran.com/5/6'), source('Ibn ‘Uthaymin · Minimum and complete washing','ابن عثيمين · الصفة المجزئة والكاملة',uthaymin+'821'),
            source('Ibn Baz · When ghusl counts as wudu','ابن باز · متى يجزئ الغسل عن الوضوء؟','https://binbaz.org.sa/fatwas/3807/الغسل-من-الجنابة-وغيرها-هل-يجزى-عن-الوضوء'),
            source('Muhammad ibn Shams al-Din · Ghusl and bathing','محمد بن شمس الدين · أحكام الاستحمام','https://mshmsdin.com/ar/7930'),
            source('Ibn Taymiyyah · Majmu‘ al-Fatawa 21:299, ghusl and wudu','ابن تيمية · مجموع الفتاوى ٢١:٢٩٩','https://www.islamweb.net/ar/library/content/22/2297/%D9%85%D8%B3%D8%A3%D9%84%D8%A9-%D8%A7%D8%BA%D8%AA%D8%B3%D9%84-%D9%88%D9%84%D9%85-%D9%8A%D8%AA%D9%88%D8%B6%D8%A3-%D9%81%D9%87%D9%84-%D9%8A%D8%AC%D8%B2%D9%8A%D9%87-%D8%B0%D9%84%D9%83')],
          comparisons:[
            {
              title:'Rinsing the mouth and nose', arTitle:'المضمضة والاستنشاق',
              views:[
                {
                  title:'Hanbali school', arTitle:'الحنابلة',
                  en:'Rinse the mouth and nose as part of the required full-body wash.',
                  ar:'المضمضة والاستنشاق جزء من غسل البدن الواجب.',
                  refs:[source('Ibn Qudamah · Al-Mughni on rinsing in ghusl','ابن قدامة · المغني، المضمضة والاستنشاق في الغسل','https://www.islamweb.net/ar/library/content/15/132/مسألة-الفم-والأنف-من-الوجه'),
                    source('Al-Bukhari 257','البخاري ٢٥٧','https://sunnah.com/bukhari:257')]
                },
                {
                  title:'Maliki and Shafi‘i schools', arTitle:'المالكية والشافعية',
                  en:'Rinsing the mouth and nose is Sunnah. Ghusl is still valid if you omit the rinses and complete the required washing.',
                  ar:'المضمضة والاستنشاق سنتان. ويصح الغسل بتركهما إذا أتيت بما يجب غسله.',
                  refs:[source('Ibn Qudamah · Al-Mughni on rinsing in ghusl','ابن قدامة · المغني، المضمضة والاستنشاق في الغسل','https://www.islamweb.net/ar/library/content/15/132/مسألة-الفم-والأنف-من-الوجه')]
                }
              ]
            }
          ]
        },
        {
          title:'Ghusl the way the Prophet ﷺ did it', arTitle:'صفة الغسل الكامل',
          en:`1. Wash your hands and clean yourself where needed.
2. Do wudu as you would before prayer.
3. Get water to the roots of your hair, then pour water over your head three times.
4. Wash the rest of your body, starting on the right. You can save washing your feet until the end.

You can do these steps in a shower.`,
          ar:`1. اغسل كفيك ونظّف موضع الأذى.
2. توضّأ وضوء الصلاة.
3. أوصل الماء إلى أصول شعرك، ثم صبّه على رأسك ثلاث مرات.
4. اغسل بقية بدنك مبتدئاً بالجانب الأيمن. ولك أن تؤخّر غسل قدميك إلى آخر الغسل.

يصح الغسل تحت الدش بالنية ووصول الماء إلى جميع البدن.`,
          evidence:[evidence('Sahih al-Bukhari 248','ثُمَّ يَتَوَضَّأُ كَمَا يَتَوَضَّأُ لِلصَّلَاةِ … ثُمَّ يُفِيضُ الْمَاءَ عَلَى جِلْدِهِ كُلِّهِ', 'He then performed wudu as he did for prayer … then poured water over all his skin.')],
          refs:[source('Al-Bukhari 248','البخاري ٢٤٨','https://sunnah.com/bukhari:248'), source('Al-Bukhari 257','البخاري ٢٥٧','https://sunnah.com/bukhari:257'), source('Ibn Baz · How to perform ghusl','ابن باز · صفة الغسل من الجنابة','https://binbaz.org.sa/fatwas/13710/%D8%B5%D9%81%D8%A9-%D8%A7%D9%84%D8%BA%D8%B3%D9%84-%D9%85%D9%86-%D8%A7%D9%84%D8%AC%D9%86%D8%A7%D8%A8%D8%A9'),
            source('Al-Fawzan · Explanation of ghusl','الفوزان · شرح أحكام الغسل','https://baheth.ieasybooks.com/en/media/10-%D9%85%D9%86-220-%D8%B4%D8%B1%D8%AD-%D8%A7%D9%84%D9%85%D9%84%D8%AE%D8%B5-%D8%A7%D9%84%D9%81%D9%82%D9%87%D9%8A-%D8%A7%D9%84%D8%B7%D9%87%D8%A7%D8%B1%D8%A9-%D9%81%D9%8A-%D8%A3%D8%AD%D9%83%D8%A7%D9%85-%D8%A7%D9%84%D8%BA%D8%B3%D9%84-%D8%B5%D8%A7%D9%84%D8%AD-%D8%A7%D9%84%D9%81%D9%88%D8%B2%D8%A7%D9%86-%D9%81%D9%82%D9%87-%D9%83%D8%A8%D8%A7%D8%B1-%D8%A7%D9%84%D8%B9%D9%84%D9%85%D8%A7%D8%A1-36aab582-4543-49e4-8e29-d3db079ea362')]
        }
      ]
    },
    {
      id:'praying-while-ill', title:'Praying while ill or unable to stand', arTitle:'صلاة المريض ومن لا يستطيع القيام',
      description:'Which positions to use when illness limits your prayer',
      arDescription:'هيئة الصلاة عند العجز عن القيام أو السجود',
      sections:[
        {
          title:'Standing, sitting or lying down', arTitle:'القيام والجلوس والصلاة على الجنب',
          en:`Stand for an obligatory prayer if you can, using a support if needed. If standing is very hard or you reasonably fear it will make the illness worse, pray sitting. You can sit cross-legged during the parts you usually pray standing, or sit another way you can manage.

If you cannot sit, pray on your side, preferably your right if suitable. If you cannot lie on your side, pray on your back. Face the Qibla as far as you can. If you can stand for recitation but need to sit for another movement, do each part as you are able.`,
          ar:`صلِّ الفريضة قائماً إن استطعت، ولو مع الاعتماد على شيء. فإن شقّ القيام مشقة ظاهرة أو خفت أن يزيد المرض، فصلّ جالساً. لك أن تتربّع في موضع القيام، أو تجلس على هيئة أخرى تقدر عليها.

إذا عجزت عن الجلوس فصلِّ على جنبك، والأيمن أفضل إن تيسّر. فإن عجزت عن الصلاة على جنبك فصلِّ على ظهرك. واستقبل القبلة بحسب استطاعتك. فإذا قدرت على القيام للقراءة واحتجت إلى الجلوس في موضع آخر، فافعل كل جزء بحسب استطاعتك.`,
          evidence:[evidence('Sahih al-Bukhari 1117','صَلِّ قَائِمًا، فَإِنْ لَمْ تَسْتَطِعْ فَقَاعِدًا، فَإِنْ لَمْ تَسْتَطِعْ فَعَلَى جَنْبٍ', 'Pray standing. If you cannot, pray sitting. If you cannot do that, pray on your side.')],
          refs:[source('Al-Bukhari 1117','البخاري ١١١٧','https://sunnah.com/bukhari:1117'), source('Ibn Baz · How the sick person prays','ابن باز · صفة صلاة المريض','https://binbaz.org.sa/fatwas/9426/%D8%B5%D9%81%D8%A9-%D8%B5%D9%84%D8%A7%D8%A9-%D8%A7%D9%84%D9%85%D8%B1%D9%8A%D8%B6'),
            source('Ibn ‘Uthaymin · Purification and prayer for the sick','ابن عثيمين · كيفية وضوء المريض وصلاته',uthaymin+'8384'),
            source('Al-Fawzan · Prayer of those with excuses','الفوزان · باب صلاة أهل الأعذار','https://al-sunan.org/vb/showpost.php?p=24604&postcount=20')]
        },
        {
          title:'If you cannot bow or prostrate', arTitle:'إذا عجزت عن الركوع أو السجود',
          en:`Bow and prostrate as far as you are able. If you cannot do one of those movements, tilt your head for it. Tilt lower for prostration than for bowing. If your ability changes during the prayer, move to the position you can manage.

Use water for wudu if you can use it safely. Read the related lessons below if you need another way to prepare. If illness makes it very hard to pray at separate times, you can combine Dhuhr with Asr or Maghrib with Isha. Pray the full number of rak’ahs unless a reason to shorten applies, such as travel.`,
          ar:`اركع واسجد بقدر استطاعتك. إذا عجزت عن أحدهما فأومئ برأسك له، واجعل إيماء السجود أخفض من الركوع. وإذا تغيّرت قدرتك أثناء الصلاة فانتقل إلى الهيئة التي تقدر عليها.

تطهّر بالماء إن أمكنك استعماله دون ضرر. وإذا عجزت، فانظر الدروس المرتبطة أدناه. وإذا شقّ عليك أداء كل صلاة في وقتها بسبب المرض، فلك الجمع بين الظهر والعصر أو بين المغرب والعشاء. وأتمّ عدد الركعات إذا لم يكن لك سبب للقصر كالسفر.`,
          related:['tayammum','without-purification'],
          evidence:[evidence('Qur’an 64:16','فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ', 'Be mindful of Allah to the best of your ability.')],
          refs:[source('At-Taghabun 64:16','التغابن ١٦','https://quran.com/64/16'),
            source('Ibn Qudamah · Al-Mughni on combining prayers during illness','ابن قدامة · المغني، المرض المبيح للجمع','https://www.islamweb.net/ar/library/content/15/990/فصل-المرض-المبيح-لجمع-الصلاة'),
            source('Ibn Taymiyyah · Majmu‘ al-Fatawa, vol. 24','ابن تيمية · مجموع الفتاوى، المجلد ٢٤','https://ar.wikisource.org/wiki/%D9%85%D8%AC%D9%85%D9%88%D8%B9_%D8%A7%D9%84%D9%81%D8%AA%D8%A7%D9%88%D9%89/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%AF_%D8%A7%D9%84%D8%B1%D8%A7%D8%A8%D8%B9_%D9%88%D8%A7%D9%84%D8%B9%D8%B4%D8%B1%D9%88%D9%86'),
            source('Ibn ‘Uthaymin · Purification and prayer for the sick','ابن عثيمين · كيفية وضوء المريض وصلاته',uthaymin+'8384')]
        }
      ]
    },
    {
      id:'night-prayer', title:'Night prayer and Witr', arTitle:'قيام الليل والوتر',
      description:'When to pray, how to finish and what to do if you wake after Witr',
      arDescription:'وقت القيام وكيفية الوتر وما العمل إذا استيقظت بعده',
      sections:[
        {
          title:'When to pray Witr', arTitle:'وقت الوتر',
          en:`Pray Witr after you have prayed Isha and before true dawn, when Fajr begins. Witr is a prayer with an odd number of rak’ahs. Pray it near the end of the night if you expect to wake up. If you might sleep through it, pray it before bed.

To find the last third, split the time from Maghrib to the next Fajr into three equal parts. If Maghrib is at 6 pm and Fajr is at 6 am, the last third starts at 2 am.`,
          ar:`صلِّ الوتر بعد صلاة العشاء وقبل طلوع الفجر الصادق. والوتر صلاة بعدد فردي من الركعات. إن كنت ترجو الاستيقاظ فالأفضل أن تؤخّره إلى آخر الليل، وإن خشيت ألّا تستيقظ فأوتر قبل نومك.

لمعرفة الثلث الأخير، اقسم الوقت من المغرب إلى الفجر التالي إلى ثلاثة أجزاء متساوية. إذا كان المغرب في السادسة مساءً والفجر في السادسة صباحاً، بدأ الثلث الأخير في الثانية صباحاً.`,
          evidence:[evidence('Sahih Muslim 755a','مَنْ خَافَ أَنْ لَا يَقُومَ مِنْ آخِرِ اللَّيْلِ فَلْيُوتِرْ أَوَّلَهُ، وَمَنْ طَمِعَ أَنْ يَقُومَ آخِرَهُ فَلْيُوتِرْ آخِرَ اللَّيْلِ', 'Whoever fears they will not get up towards the end of the night should pray Witr early. Whoever expects to get up should pray Witr towards its end.')],
          refs:[source('Muslim 755a','مسلم ٧٥٥','https://sunnah.com/muslim:755a'), source('Muslim 754b · Witr before dawn','مسلم ٧٥٤ · الوتر قبل الصبح','https://sunnah.com/muslim:754b'), source('Ibn ‘Uthaymin · Witr early or late','ابن عثيمين · الوتر أول الليل أو آخره',uthaymin+'9765'),
            source('Ibn Taymiyyah · Majmu‘ al-Fatawa 23:88–93','ابن تيمية · مجموع الفتاوى ٢٣:٨٨–٩٣','https://quranislam.github.io/fatwa/ibn-taymiyyah/fatwa345.html')]
        },
        {
          title:'Two at a time, then finish with Witr', arTitle:'مثنى مثنى ثم الوتر',
          en:`Pray the night prayer in pairs of two rak’ahs, giving the salaam after each pair. Finish with one rak’ah for Witr. The Sunnah also describes other ways to pray Witr, including five or seven rak’ahs with the salaam at the end.

If you prayed Witr before bed and wake later, you can pray more pairs. The Witr you prayed earlier still counts for that night.`,
          ar:`صلِّ قيام الليل ركعتين ركعتين، وسلّم بعد كل ركعتين. واختم بركعة توتر بها. وفي السنة صفات أخرى للوتر، منها الإيتار بخمس أو سبع ركعات بتسليم في آخرها.

إذا أوترت ثم استيقظت آخر الليل، فلك أن تصلي ركعتين ركعتين، وتكتفي بالوتر الذي صلّيته.`,
          evidence:[
            evidence('Sahih al-Bukhari 990','صَلَاةُ اللَّيْلِ مَثْنَى مَثْنَى، فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً', 'Night prayer is offered two by two. If you fear dawn is near, pray one rak’ah.'),
            evidence('Jami‘ al-Tirmidhi 470','لَا وِتْرَانِ فِي لَيْلَةٍ', 'There are no two Witr prayers in one night.')
          ],
          refs:[source('Al-Bukhari 990','البخاري ٩٩٠','https://sunnah.com/bukhari:990'), source('Al-Tirmidhi 470','الترمذي ٤٧٠','https://sunnah.com/tirmidhi:470'),
            source('Ibn Baz · Waking after Witr','ابن باز · من أوتر أول الليل ثم قام آخره','https://binbaz.org.sa/fatwas/4237/%D9%83%D9%8A%D9%81-%D9%8A%D8%B5%D9%84%D9%8A-%D9%85%D9%86-%D8%A7%D9%88%D8%AA%D8%B1-%D8%A7%D9%88%D9%84-%D8%A7%D9%84%D9%84%D9%8A%D9%84-%D9%88%D9%82%D8%A7%D9%85-%D8%A7%D8%AE%D8%B1%D9%87'),
            source('Ibn ‘Uthaymin · Waking after Witr','ابن عثيمين · أوتر ثم استيقظ آخر الليل',uthaymin+'9765'),
            source('Al-Fawzan · Two Witr prayers in one night','الفوزان · حكم صلاة وترين في ليلة','https://al-fatawa.com/fatwa/99828/%D8%AD%D9%83%D9%85-%D8%B5%D9%84%D8%A7%D8%A9-%D9%88%D8%AA%D8%B1%D9%8A%D9%86-%D9%81%D9%8A-%D9%84%D9%8A%D9%84%D8%A9-%D8%A7%D9%84%D9%81%D9%88%D8%B2%D8%A7%D9%86')]
        },
        {
          title:'If you slept through Witr', arTitle:'قضاء الوتر لمن نام عنه',
          en:`You can make up the night prayer you usually pray during Duha, after the sun has risen and the sunrise restriction has passed, and before midday. Add one rak’ah to your usual odd total and pray in pairs. If you normally pray three rak’ahs including Witr, pray four in two pairs.

Scholars differ on whether you can make up Witr itself just after dawn and before praying Fajr.`,
          ar:`لك أن تقضي ما اعتدت من صلاة الليل في وقت الضحى، بعد ارتفاع الشمس وقبل الزوال. زد على عدد ركعاتك المعتاد ركعةً ليصير العدد زوجياً، وسلّم من كل ركعتين. فمن اعتاد ثلاث ركعات مع الوتر صلّى أربعاً.

واختلف العلماء في قضاء الوتر نفسه بعد طلوع الفجر وقبل أداء صلاة الفجر.`,
          evidence:[evidence('Sahih Muslim 746a','وَكَانَ إِذَا غَلَبَهُ نَوْمٌ أَوْ وَجَعٌ عَنْ قِيَامِ اللَّيْلِ صَلَّى مِنَ النَّهَارِ ثِنْتَيْ عَشْرَةَ رَكْعَةً', 'When sleep or illness kept him from the night prayer, he prayed twelve rak’ahs in the daytime.')],
          refs:[source('Muslim 746a','مسلم ٧٤٦','https://sunnah.com/muslim:746a'), source('Ibn Baz · Making up Witr','ابن باز · حكم قضاء الوتر','https://binbaz.org.sa/fatwas/20357/%D8%AD%D9%83%D9%85-%D9%82%D8%B6%D8%A7%D8%A1-%D8%A7%D9%84%D9%88%D8%AA%D8%B1'),
            source('Ibn ‘Uthaymin · Making up Witr in daytime','ابن عثيمين · قضاء صلاة الوتر في النهار',uthaymin+'9229'),
            source('Ibn Baz · The time for Witr','ابن باز · وقت الوتر','https://binbaz.org.sa/fatwas/5029/وقت-الجمع-بين-الصلاتين-ووقت-الوتر')],
          comparisons:[{
            title:'If you wake after dawn', arTitle:'إذا استيقظت بعد طلوع الفجر',
            views:[
              {
                title:'Make up the night prayer later', arTitle:'تقضي قيام الليل نهاراً',
                en:'Wait for Duha and make up the regular night prayer in pairs. The report from Aishah describes making up night prayer in the daytime with an even number of rak’ahs.',
                ar:'انتظر الضحى ثم اقضِ وردك من صلاة الليل شفعاً. وفي حديث عائشة قضاء قيام الليل نهاراً بعدد زوجي من الركعات.',
                refs:[source('Ibn Baz · Making up Witr in Duha','ابن باز · قضاء الوتر في الضحى','https://binbaz.org.sa/fatwas/20357/حكم-قضاء-الوتر'),
                  source('Ibn ‘Uthaymin · Making up the night prayer','ابن عثيمين · قضاء الوتر في النهار',uthaymin+'9229')]
              },
              {
                title:'Make up Witr before praying Fajr', arTitle:'تقضي الوتر قبل أداء الفجر',
                en:'If sleep or forgetfulness made you miss Witr, some scholars allow you to make it up after dawn before the obligatory Fajr prayer, if there is time.',
                ar:'إذا فاتك الوتر لنوم أو نسيان، أجاز بعض العلماء قضاءه بعد طلوع الفجر وقبل أداء فريضة الفجر إن اتّسع الوقت.',
                refs:[source('Ibn Taymiyyah · Majmu‘ al-Fatawa 23:89–91','ابن تيمية · مجموع الفتاوى ٢٣:٨٩–٩١','https://www.islamweb.net/ar/library/content/22/2802/مسألة-من-نام-عن-صلاة-الوتر')]
              }
            ]
          }]
        }
      ]
    }
  );
})();
