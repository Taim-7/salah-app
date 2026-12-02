// Salah Remembrance for Scriptable
// Add a Scriptable widget and choose this script.
// Parameter example: https://your-site.example/salah/ | ocean | en
const readings = [
  {
    "id": "sovereignty",
    "title": "Asking for the good of the day or night",
    "arTitle": "سؤال خير اليوم أو الليلة",
    "reference": "Muslim 2723b",
    "arReference": "مسلم ٢٧٢٣",
    "ar": {
      "morning": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ…",
      "evening": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ…"
    },
    "arFull": {
      "morning": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ. رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ. رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
      "evening": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا. رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ. رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ."
    },
    "en": {
      "morning": "We have entered the morning, and all rule and praise belong to Allah…",
      "evening": "We have entered the evening, and all rule and praise belong to Allah…"
    },
    "enFull": {
      "morning": "We have entered the morning, and all rule belongs to Allah. All praise belongs to Allah. None deserves worship except Allah alone, without partner. His is all rule and praise, and He has power over everything. My Lord, I ask You for the good in this day and what follows it. I seek Your protection from the evil in this day and what follows it. My Lord, I seek Your protection from laziness and the hardships of old age, and from punishment in the Fire and in the grave.",
      "evening": "We have entered the evening, and all rule belongs to Allah. All praise belongs to Allah. None deserves worship except Allah alone, without partner. His is all rule and praise, and He has power over everything. My Lord, I ask You for the good in this night and what follows it. I seek Your protection from the evil in this night and what follows it. My Lord, I seek Your protection from laziness and the hardships of old age, and from punishment in the Fire and in the grave."
    },
    "transliteration": {
      "morning": "Asbahnaa wa asbahal-mulku lillaah…",
      "evening": "Amsaynaa wa amsal-mulku lillaah…"
    },
    "transliterationFull": {
      "morning": "Asbahnaa wa asbahal-mulku lillaah, wal-hamdu lillaah. Laa ilaaha illallaahu wahdahu laa shareeka lah. Lahul-mulku wa lahul-hamdu, wa huwa 'alaa kulli shay'in qadeer.\n\nRabbi as'aluka khayra maa fee haadhal-yawmi wa khayra maa ba'dah, wa a'oodhu bika min sharri maa fee haadhal-yawmi wa sharri maa ba'dah. Rabbi a'oodhu bika minal-kasali wa soo'il-kibar. Rabbi a'oodhu bika min 'adhaabin fin-naari wa 'adhaabin fil-qabr.",
      "evening": "Amsaynaa wa amsal-mulku lillaah, wal-hamdu lillaah. Laa ilaaha illallaahu wahdahu laa shareeka lah. Lahul-mulku wa lahul-hamdu, wa huwa 'alaa kulli shay'in qadeer.\n\nRabbi as'aluka khayra maa fee haadhihil-laylati wa khayra maa ba'dahaa, wa a'oodhu bika min sharri maa fee haadhihil-laylati wa sharri maa ba'dahaa. Rabbi a'oodhu bika minal-kasali wa soo'il-kibar. Rabbi a'oodhu bika min 'adhaabin fin-naari wa 'adhaabin fil-qabr."
    }
  },
  {
    "id": "by-your-power",
    "title": "Beginning the morning or evening",
    "arTitle": "عند الصباح والمساء",
    "reference": "Al-Adab al-Mufrad 1199",
    "arReference": "الأدب المفرد ١١٩٩",
    "ar": {
      "morning": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
      "evening": "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ."
    },
    "arFull": {
      "morning": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
      "evening": "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ."
    },
    "en": {
      "morning": "O Allah, by Your power we enter the morning and evening, and by Your power we live and die. To You we will rise again.",
      "evening": "O Allah, by Your power we enter the evening and the morning, and by Your power we live and die. To You we will return."
    },
    "enFull": {
      "morning": "O Allah, by Your power we enter the morning and evening, and by Your power we live and die. To You we will rise again.",
      "evening": "O Allah, by Your power we enter the evening and the morning, and by Your power we live and die. To You we will return."
    },
    "transliteration": {
      "morning": "Allaahumma bika asbahnaa, wa bika amsaynaa…",
      "evening": "Allaahumma bika amsaynaa, wa bika asbahnaa…"
    },
    "transliterationFull": {
      "morning": "Allaahumma bika asbahnaa, wa bika amsaynaa, wa bika nahyaa, wa bika namootu, wa ilaykan-nushoor.",
      "evening": "Allaahumma bika amsaynaa, wa bika asbahnaa, wa bika nahyaa, wa bika namootu, wa ilaykal-maseer."
    }
  },
  {
    "id": "ayat-al-kursi",
    "title": "Ayat al-Kursi",
    "arTitle": "آية الكرسي",
    "reference": "Qur’an 2:255",
    "arReference": "البقرة ٢٥٥",
    "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ…",
    "arFull": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",
    "en": "Allah. None deserves worship except Him, the Ever-Living, the One who sustains all…",
    "enFull": "Allah. None deserves worship except Him, the Ever-Living, the One who sustains all. Drowsiness and sleep never overtake Him. All that is in the heavens and the earth belongs to Him. Who can intercede with Him except by His permission? He knows what is before them and behind them. They know only what He wills of His knowledge. His Kursi extends over the heavens and the earth. Guarding them never tires Him. He is the Most High, the Most Great.",
    "transliteration": "Allaahu laa ilaaha illaa huwal-hayyul-qayyoom…",
    "transliterationFull": "Allaahu laa ilaaha illaa huwal-hayyul-qayyoom. Laa ta'khudhuhu sinatun wa laa nawm. Lahu maa fis-samaawaati wa maa fil-ard. Man dhal-ladhee yashfa'u 'indahu illaa bi-idhnih. Ya'lamu maa bayna aydeehim wa maa khalfahum, wa laa yuheetoona bi-shay'in min 'ilmihi illaa bimaa shaa'. Wasi'a kursiyyuhus-samaawaati wal-ard. Wa laa ya'ooduhu hifdhuhumaa, wa huwal-'aliyyul-'adheem."
  },
  {
    "id": "three-surahs",
    "title": "Al-Ikhlas, Al-Falaq and An-Nas",
    "arTitle": "الإخلاص والفلق والناس",
    "reference": "Abu Dawud 5082",
    "arReference": "أبو داود ٥٠٨٢",
    "repeat": 3,
    "ar": "اقرأ سورة الإخلاص والفلق والناس.",
    "arFull": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ.",
    "en": "Recite Al-Ikhlas, Al-Falaq and An-Nas.",
    "enFull": "Al-Ikhlas · Say: He is Allah, One. Allah is the One all creation needs. He has no child and He was not born. There is none equal to Him.\n\nAl-Falaq · Say: I seek refuge in the Lord of daybreak from the evil of what He created, the evil of darkness when it settles, the evil of those who blow on knots, and the evil of the envious when they envy.\n\nAn-Nas · Say: I seek refuge in the Lord of humankind, the King of humankind, the God of humankind, from the evil of the whisperer who withdraws, who whispers in people’s hearts, from among jinn and people.",
    "transliteration": "Bismillaahir-rahmaanir-raheem. Qul huwal-laahu ahad…",
    "transliterationFull": "Bismillaahir-rahmaanir-raheem.\nQul huwal-laahu ahad. Allaahus-samad. Lam yalid wa lam yoolad. Wa lam yakun lahu kufuwan ahad.\n\nBismillaahir-rahmaanir-raheem.\nQul a'oodhu birabbil-falaq. Min sharri maa khalaq. Wa min sharri ghaasiqin idhaa waqab. Wa min sharrin-naffaathaati fil-'uqad. Wa min sharri haasidin idhaa hasad.\n\nBismillaahir-rahmaanir-raheem.\nQul a'oodhu birabbin-naas. Malikin-naas. Ilaahin-naas. Min sharril-waswaasil-khannaas. Alladhee yuwaswisu fee sudoorin-naas. Minal-jinnati wan-naas."
  },
  {
    "id": "seeking-forgiveness",
    "title": "Asking for forgiveness",
    "arTitle": "سيد الاستغفار",
    "reference": "Al-Bukhari 6306",
    "arReference": "البخاري ٦٣٠٦",
    "ar": "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ…",
    "arFull": "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
    "en": "O Allah, You are my Lord. None deserves worship but You. You created me and I am Your servant…",
    "enFull": "O Allah, You are my Lord. None deserves worship but You. You created me and I am Your servant. I keep to my pledge to You and trust in Your promise as much as I can. I seek Your protection from the evil I have done. I acknowledge Your blessings upon me and admit my sin. Forgive me, for You alone forgive sins.",
    "transliteration": "Allaahumma anta rabbee, laa ilaaha illaa anta…",
    "transliterationFull": "Allaahumma anta rabbee, laa ilaaha illaa anta. Khalaqtanee wa ana 'abduka, wa ana 'alaa 'ahdika wa wa'dika mastata'tu. A'oodhu bika min sharri maa sana'tu. Aboo'u laka bini'matika 'alayya wa aboo'u laka bidhanbee. Faghfir lee, fa-innahu laa yaghfirudh-dhunooba illaa anta."
  },
  {
    "id": "contentment",
    "title": "Content with Allah, Islam and the Prophet",
    "arTitle": "الرضا بالله رباً",
    "reference": "Abu Dawud 5072",
    "arReference": "أبو داود ٥٠٧٢",
    "repeat": 3,
    "ar": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
    "arFull": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
    "en": "I am content with Allah as my Lord, Islam as my religion and Muhammad (peace and blessings be upon him) as my Prophet.",
    "enFull": "I am content with Allah as my Lord, Islam as my religion and Muhammad (peace and blessings be upon him) as my Prophet.",
    "transliteration": "Radeetu billaahi rabban, wa bil-islaami deenan…",
    "transliterationFull": "Radeetu billaahi rabban, wa bil-islaami deenan, wa bi-Muhammadin nabiyyan."
  },
  {
    "id": "in-the-name-of-allah",
    "title": "Asking for protection",
    "arTitle": "ذكر الحفظ",
    "reference": "Abu Dawud 5088",
    "arReference": "أبو داود ٥٠٨٨",
    "repeat": 3,
    "ar": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ.",
    "arFull": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ.",
    "en": "In the name of Allah, with whose name nothing on earth or in heaven can cause harm. He hears and knows all things.",
    "enFull": "In the name of Allah, with whose name nothing on earth or in heaven can cause harm. He hears and knows all things.",
    "transliteration": "Bismillaahil-ladhee laa yadurru ma'a ismihi shay'un…",
    "transliterationFull": "Bismillaahil-ladhee laa yadurru ma'a ismihi shay'un fil-ardi wa laa fis-samaa', wa huwas-samee'ul-'aleem."
  },
  {
    "id": "trust-in-allah",
    "title": "Putting your trust in Allah",
    "arTitle": "التوكل على الله",
    "reference": "Qur’an 9:129",
    "arReference": "التوبة ١٢٩",
    "ar": "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",
    "arFull": "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",
    "en": "Allah is enough for me. None deserves worship except Him. I put my trust in Him, and He is the Lord of the Mighty Throne.",
    "enFull": "Allah is enough for me. None deserves worship except Him. I put my trust in Him, and He is the Lord of the Mighty Throne.",
    "transliteration": "Hasbiyallaahu laa ilaaha illaa huwa…",
    "transliterationFull": "Hasbiyallaahu laa ilaaha illaa huwa, 'alayhi tawakkaltu, wa huwa rabbul-'arshil-'adheem."
  },
  {
    "id": "wellbeing",
    "title": "Asking for good health",
    "arTitle": "سؤال العافية",
    "reference": "Abu Dawud 5090",
    "arReference": "أبو داود ٥٠٩٠",
    "repeat": 3,
    "ar": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.",
    "arFull": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.",
    "en": "O Allah, grant me health in my body, my hearing and my eyesight. None deserves worship except You.",
    "enFull": "O Allah, grant me health in my body, my hearing and my eyesight. None deserves worship except You.",
    "transliteration": "Allaahumma 'aafinee fee badanee…",
    "transliterationFull": "Allaahumma 'aafinee fee badanee, Allaahumma 'aafinee fee sam'ee, Allaahumma 'aafinee fee basaree, laa ilaaha illaa anta."
  },
  {
    "id": "worship-allah-alone",
    "title": "Worshipping Allah alone",
    "arTitle": "التوحيد",
    "reference": "Abu Dawud 5077",
    "arReference": "أبو داود ٥٠٧٧",
    "ar": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    "arFull": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    "en": "None deserves worship except Allah alone, without partner. His is all rule and praise, and He has power over everything.",
    "enFull": "None deserves worship except Allah alone, without partner. His is all rule and praise, and He has power over everything.",
    "transliteration": "Laa ilaaha illallaahu wahdahu laa shareeka lah…",
    "transliterationFull": "Laa ilaaha illallaahu wahdahu laa shareeka lah. Lahul-mulku wa lahul-hamdu, wa huwa 'alaa kulli shay'in qadeer."
  },
  {
    "id": "glory-and-praise",
    "title": "Glorifying and praising Allah",
    "arTitle": "التسبيح والتحميد",
    "reference": "Muslim 2692",
    "arReference": "مسلم ٢٦٩٢",
    "repeat": 100,
    "ar": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
    "arFull": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
    "en": "Glory and praise be to Allah.",
    "enFull": "Glory and praise be to Allah.",
    "transliteration": "Subhaanallaahi wa bihamdih.",
    "transliterationFull": "Subhaanallaahi wa bihamdih."
  },
  {
    "id": "evening-refuge",
    "title": "Seeking refuge in Allah’s perfect words",
    "arTitle": "الاستعاذة بكلمات الله",
    "reference": "Muslim 2709a",
    "arReference": "مسلم ٢٧٠٩",
    "period": "evening",
    "ar": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
    "arFull": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
    "en": "I seek protection in Allah’s perfect words from the evil of what He created.",
    "enFull": "I seek protection in Allah’s perfect words from the evil of what He created.",
    "transliteration": "A'oodhu bikalimaatillaahit-taammaati min sharri maa khalaq.",
    "transliterationFull": "A'oodhu bikalimaatillaahit-taammaati min sharri maa khalaq."
  }
];

// The release script starts with readings from web/remembrance.json.
const palettes = {
  midnight: ["#19233D", "#ACBCFF", "#F3F6FF", "#B4BFD9"],
  forest: ["#132320", "#9CE0BB", "#F2F5EC", "#A6B9AF"],
  ocean: ["#102A3E", "#8DE3FD", "#F0F9FF", "#ADC6D7"],
  sand: ["#2D221C", "#FFC398", "#FFF5E9", "#D3BDB0"],
  slate: ["#222B30", "#C4E0E7", "#F1F6F7", "#B2BEC3"]
};
const [website, theme, language] = (args.widgetParameter || "").split("|").map(part => part.trim());
const [background, accent, ink, muted] = palettes[theme] || palettes.midnight;
const arabic = language === "ar";
const family = config.widgetFamily || "small";
const small = family === "small";
const large = family === "large" || family === "extraLarge";
const now = new Date();
const halfHour = 30 * 60 * 1000;
const period = now.getHours() >= 6 && now.getHours() < 15 ? "morning" : "evening";
const available = readings.filter(reading => !reading.period || reading.period === period);
const item = available[Math.floor(now.getTime() / halfHour) % available.length];
const wording = text => typeof text === "string" ? text : text[period];
const widget = new ListWidget();
const padding = small ? 11 : 13;
widget.backgroundColor = new Color(background);
widget.setPadding(padding, padding, padding, padding);
widget.refreshAfterDate = new Date((Math.floor(now.getTime() / halfHour) + 1) * halfHour);

const page = (website || "").split("#")[0];
const hasLink = /^https:\/\/[^\s|#]+$/i.test(page);
if (hasLink) widget.url = page + "#remembrance-" + period + "/" + item.id;

function line(parent, text, font, colour, maximumLines) {
  const view = parent.addText(text);
  view.font = font;
  view.textColor = new Color(colour);
  view.lineLimit = maximumLines;
  view.minimumScaleFactor = 0.85;
  if (arabic) view.rightAlignText();
}

const title = period === "morning" ? (arabic ? "أذكار الصباح" : "Morning remembrance")
  : (arabic ? "أذكار المساء" : "Evening remembrance");
line(widget, title, Font.semiboldSystemFont(11), accent, 1);
widget.addSpacer(5);
line(widget, arabic ? item.arTitle : item.title, Font.semiboldSystemFont(small ? 12 : 13), muted, small ? 2 : 1);
widget.addSpacer(4);

const text = large ? (arabic ? item.arFull : item.transliterationFull) : (arabic ? item.ar : item.transliteration);
line(widget, wording(text), Font.semiboldSystemFont(small ? 14 : 15), ink, large ? 7 : small ? 3 : 2);
if (!arabic && !small) {
  widget.addSpacer(5);
  line(widget, "Meaning", Font.semiboldSystemFont(10), accent, 1);
  line(widget, wording(large ? item.enFull : item.en), Font.systemFont(12), muted, large ? 4 : 2);
}
widget.addSpacer();

const footer = widget.addStack();
footer.layoutHorizontally();
footer.centerAlignContent();
const repeat = item.repeat ? "×" + (arabic ? item.repeat.toLocaleString("ar-u-nu-arab") : item.repeat) : "";
if (arabic && repeat) {
  line(footer, repeat, Font.systemFont(10), muted, 1);
  footer.addSpacer();
}
line(footer, hasLink ? (arabic ? "اقرأ في قسم التعلّم" : "Read in Learn") : (arabic ? item.arReference : item.reference),
  Font.semiboldSystemFont(10), accent, 1);
if (!arabic && repeat) {
  footer.addSpacer();
  line(footer, repeat, Font.systemFont(10), muted, 1);
}

if (config.runsInWidget) {
  Script.setWidget(widget);
  Script.complete();
} else {
  widget.presentSmall().then(() => Script.complete());
}
