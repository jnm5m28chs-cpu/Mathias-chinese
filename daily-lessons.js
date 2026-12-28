// Daily lesson data. Append one dated batch at a time; keep all existing batches.
// Schema: date, chineseDay, otherDay, chinese {words, writing, review, qs, story, read, challenge, kbat, open}; other subjects {topic,intro,q,kbat,open}. Each scored question = [prompt, options, zero-based answer index, feedback]. Bilingual strings use actual newline characters (JSON-escaped). Open = [prompt, example].
window.dailyBatches = [
  {
    "date": "2026-12-25",
    "chineseDay": 11,
    "otherDay": 8,
    "chinese": {
      "words": [
        [
          "匹",
          "pǐ",
          "匚＋儿",
          "一匹马、一匹布"
        ],
        [
          "损",
          "sǔn",
          "扌＋员",
          "损坏、损失"
        ],
        [
          "修",
          "xiū",
          "注意右边的三撇",
          "修理、修补"
        ]
      ],
      "writing": [
        "匹",
        "损",
        "修"
      ],
      "review": [
        [
          "小鸟没有用爪子，而是把细草夹在嘴里带回鸟巢。哪个词准确描述它的动作？",
          [
            "迎接",
            "撑开",
            "衔住"
          ],
          2,
          "衔住是用嘴含住。"
        ],
        [
          "疲倦的意思是？",
          [
            "高兴",
            "很累",
            "很冷"
          ],
          1,
          "疲倦表示累。"
        ],
        [
          "眼睛合上又张开，叫作（　）眼。",
          [
            "眨",
            "抹",
            "鸣"
          ],
          0,
          "眨眼是眼睛的动作。"
        ]
      ],
      "qs": [
        [
          "一（　）马。",
          [
            "匹",
            "朵",
            "粒"
          ],
          0,
          "马可用量词匹。"
        ],
        [
          "损的部首是什么？",
          [
            "木",
            "扌",
            "目"
          ],
          1,
          "损左边是提手旁。"
        ],
        [
          "哪组搭配最合适？",
          [
            "修理云朵",
            "修理歌声",
            "修理自行车"
          ],
          2,
          "坏的东西可以修理。"
        ]
      ],
      "story": "小宇发现自行车的车铃损坏了。爸爸先检查车铃，再把松开的螺丝拧紧。车铃又能响了。小宇安心地笑了。",
      "read": [
        [
          "自行车哪里损坏了？",
          [
            "车轮",
            "车铃",
            "车座"
          ],
          1,
          "第一句提到车铃。"
        ],
        [
          "小宇为什么安心了？",
          [
            "车铃换了颜色",
            "车铃又能响了",
            "自行车变大了"
          ],
          1,
          "问题解决后，他放心了。"
        ]
      ],
      "challenge": [
        [
          "选出正确读音：损。",
          [
            "sūn",
            "sùn",
            "sǔn"
          ],
          2,
          "损读第三声。"
        ]
      ],
      "kbat": [
        "玩具轮子松了，其他部分完好。怎样既安全又减少浪费？",
        [
          "不检查就继续玩",
          "请大人检查能否修好",
          "先买同样的新玩具"
        ],
        1,
        "先检查能否安全修复，避免不必要的浪费。"
      ],
      "open": [
        "用“损坏”和“修理”造一句话。",
        "例如：爸爸修理了损坏的车铃。"
      ],
      "topic": "爸爸的大手",
      "note": "《爸爸的大手》课本第17–18页（指定认读和习写字），自编练习。"
    },
    "math": {
      "topic": "乘法与近似值 · Multiplication and rounding",
      "intro": "自编练习：依据三年级数学上册整数、近似值及基本运算主题。\nOriginal practice based on Year 3 whole numbers, rounding and arithmetic.",
      "q": [
        [
          "写出3495的十位近似值。\nRound 3495 to the nearest ten.",
          [
            "3490",
            "3500",
            "3400"
          ],
          1,
          "3495在3490和3500的正中间，取3500。\n3495 is halfway between 3490 and 3500, so round up to 3500."
        ],
        [
          "写出8650的百位近似值。\nRound 8650 to the nearest hundred.",
          [
            "8600",
            "9000",
            "8700"
          ],
          2,
          "十位数5，向百位进1。\nThe tens digit is 5, so round up to 8700."
        ],
        [
          "计算32 × 4。\nCalculate 32 × 4.",
          [
            "138",
            "128",
            "120"
          ],
          1,
          "30×4＋2×4＝128。\n30 × 4 + 2 × 4 = 128."
        ],
        [
          "计算72 ÷ 8。\nCalculate 72 ÷ 8.",
          [
            "8",
            "9",
            "10"
          ],
          1,
          "8×9＝72。\n8 × 9 = 72."
        ],
        [
          "每包12张贴纸，5包共有多少张？\nEach packet contains 12 stickers. How many stickers are in 5 packets?",
          [
            "50",
            "55",
            "60"
          ],
          2,
          "12×5＝60。\n12 × 5 = 60."
        ]
      ],
      "kbat": [
        "需要28支铅笔。每盒6支售RM4；每盒10支售RM7。只买同一种盒装，哪种买法最省钱且足够？\nYou need 28 pencils. A box of 6 costs RM4 and a box of 10 costs RM7. If buying only one box size, which choice provides enough pencils at the lowest cost?",
        [
          "5盒，每盒6支\n5 boxes of 6",
          "3盒，每盒10支\n3 boxes of 10",
          "4盒，每盒6支\n4 boxes of 6"
        ],
        0,
        "5×6＝30支，RM20；3×10＝30支，RM21；4×6＝24支，不够。\nFive boxes of 6 give 30 for RM20; three boxes of 10 give 30 for RM21; four boxes of 6 give only 24."
      ],
      "open": [
        "小华说18×5＝85。请用分拆的方法找出错误并订正。\nHua says 18 × 5 = 85. Use partitioning to explain and correct the mistake.",
        "10×5＋8×5＝50＋40＝90，不是85。\n10 × 5 + 8 × 5 = 50 + 40 = 90, not 85."
      ]
    },
    "science": {
      "topic": "观察、分类与测量 · Observing, classifying and measuring",
      "intro": "参考三年级科学第一课科学技能，自编练习（同版替代课本）。\nOriginal practice based on Unit 1 science skills (alternative copy).",
      "q": [
        [
          "小铃轻轻摇动密封的盒子，听见里面有响声。她运用了哪种感官？\nLing gently shakes a sealed box and hears a rattling sound. Which sense is she using?",
          [
            "视觉\nSight",
            "触觉\nTouch",
            "听觉\nHearing"
          ],
          2,
          "听见声音使用听觉。\nHearing is the sense used to detect sound."
        ],
        [
          "测量液体体积应用什么工具？\nWhich tool measures liquid volume?",
          [
            "尺\nRuler",
            "温度计\nThermometer",
            "量筒\nMeasuring cylinder"
          ],
          2,
          "量筒测量液体体积。\nA measuring cylinder measures liquid volume."
        ],
        [
          "桌上有水，哪项是合理的推断？\nThere is water on a table. Which is a reasonable inference?",
          [
            "明天一定仍有水\nThere will definitely be water tomorrow",
            "桌面是湿的\nThe table is wet",
            "可能有人打翻水\nSomeone may have spilled water"
          ],
          2,
          "推断提出可能的原因。\nAn inference suggests a possible cause."
        ],
        [
          "小组把有磁性的铁物和不被磁铁吸引的木物分开。他们依据什么分类？\nA group separates iron objects attracted by a magnet from wooden objects that are not attracted. What property are they using?",
          [
            "是否被磁铁吸引\nWhether they are attracted by a magnet",
            "物体的长度\nLength of the objects",
            "物体的颜色\nColour of the objects"
          ],
          0,
          "分类依据物体对磁铁的反应。\nThey classify the objects by their response to a magnet."
        ],
        [
          "表格记录杯中水的体积：甲杯40毫升、乙杯25毫升。哪杯的水较多？\nA table shows water volumes: cup A has 40 mL and cup B has 25 mL. Which cup has more water?",
          [
            "乙杯\nCup B",
            "甲杯\nCup A",
            "一样多\nBoth have the same amount"
          ],
          1,
          "40毫升多于25毫升。\n40 mL is more than 25 mL."
        ]
      ],
      "kbat": [
        "同一种植物有绿叶和黄叶。要了解黄叶的原因，下一步怎样做？\nA plant has both green and yellow leaves. To investigate why some are yellow, what should you do next?",
        [
          "立刻断定缺水\nImmediately conclude that it lacks water",
          "观察叶子并检查生长环境\nObserve leaves and check growing conditions",
          "只记录绿叶\nRecord only green leaves"
        ],
        1,
        "需要更多证据，不能由颜色确定原因。\nMore evidence is needed; colour alone cannot establish the cause."
      ],
      "open": [
        "你有三种不同大小的石头。设计一张记录表，写下你会测量的资料和单位。\nYou have three stones of different sizes. Design a record table with measurements and units.",
        "例如：石头名称、质量（克），也可记录长度（厘米）。\nExample: stone name and mass (g); length (cm) can also be recorded."
      ]
    },
    "english": {
      "topic": "Daily routines and word meanings",
      "intro": "Original Year 3 SJK practice aligned with KSSR Semakan 2017 English grammar and reading; exact textbook page sequence not asserted.",
      "q": [
        [
          "Emma ___ her school bag every night.",
          [
            "pack",
            "packs",
            "packing"
          ],
          1,
          "Emma takes the -s form."
        ],
        [
          "Choose the opposite of empty.",
          [
            "full",
            "small",
            "light"
          ],
          0,
          "Full means not empty."
        ],
        [
          "My friends ___ football on Saturdays.",
          [
            "play",
            "plays",
            "playing"
          ],
          0,
          "Use play with a plural subject."
        ],
        [
          "Nina eats breakfast at 7 a.m. What does she do at seven?",
          [
            "She leaves school.",
            "She eats breakfast.",
            "She goes to bed."
          ],
          1,
          "The sentence tells us when she eats."
        ],
        [
          "Choose the question that asks about the time of a routine.",
          [
            "What colour is it?",
            "When do you read?",
            "Who is your friend?"
          ],
          1,
          "When asks about time."
        ]
      ],
      "kbat": [
        "Lily promised to water the plants but forgot. Which message admits the mistake and offers a solution?",
        [
          "The plants are by the window.",
          "I watered them last week.",
          "I forgot. I will water them now."
        ],
        2,
        "This message acknowledges the problem and proposes a solution."
      ],
      "open": [
        "Write two sentences about how you help at home.",
        "Example: I wash my cup. I put away my toys."
      ]
    },
    "bm": {
      "topic": "Kata sendi nama",
      "intro": "Latihan rekaan sendiri berpandukan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1 dan pemahaman); bukan soalan asal buku teks.",
      "q": [
        [
          "Kami membaca buku ___ perpustakaan.",
          [
            "ke",
            "di",
            "daripada"
          ],
          1,
          "Di menunjukkan tempat."
        ],
        [
          "Ayah pulang ___ pejabat.",
          [
            "dari",
            "kepada",
            "daripada"
          ],
          0,
          "Dari menunjukkan tempat asal."
        ],
        [
          "Aina menerima hadiah ___ nenek.",
          [
            "daripada",
            "ke",
            "dari"
          ],
          0,
          "Daripada menunjukkan pemberi."
        ],
        [
          "Ravi berjalan ___ kedai.",
          [
            "di",
            "ke",
            "daripada"
          ],
          1,
          "Ke menunjukkan tempat yang dituju."
        ],
        [
          "Pilih ayat yang menerangkan kedudukan bola dengan tepat.",
          [
            "Bola itu ke dalam bakul.",
            "Bola itu di dalam bakul.",
            "Bola itu daripada dalam bakul."
          ],
          1,
          "Di dalam menunjukkan tempat atau kedudukan."
        ]
      ],
      "kbat": [
        "Kamu menjumpai buku tanpa nama di kelas. Apakah tindakan yang membantu mencari pemiliknya?",
        [
          "Menyimpan buku di rumah.",
          "Meletakkan buku di luar kelas.",
          "Bertanya kepada rakan dan menyerahkan buku kepada guru."
        ],
        2,
        "Guru dan rakan boleh membantu mencari pemiliknya."
      ],
      "open": [
        "Tulis dua ayat: satu menyatakan penerima hadiah dan satu menyatakan tempat buku.",
        "Contoh: Saya memberikan hadiah kepada adik. Buku itu di atas meja."
      ]
    }
  },
  {
    "date": "2026-12-26",
    "chineseDay": 12,
    "otherDay": 9,
    "chinese": {
      "words": [
        [
          "肩",
          "jiān",
          "户形＋月形",
          "肩膀、双肩"
        ],
        [
          "扇",
          "shàn",
          "户＋羽",
          "扇子、电风扇；扇风读 shān"
        ],
        [
          "驴",
          "lǘ",
          "马＋户",
          "驴子、一匹驴"
        ]
      ],
      "writing": [],
      "review": [
        [
          "自行车坏了，需要（　）。",
          [
            "迎接",
            "修理",
            "鸣叫"
          ],
          1,
          "修理是使坏的东西恢复使用。"
        ],
        [
          "在“匹”和“四”中，哪个字可用作马的量词？",
          [
            "四",
            "匹",
            "区"
          ],
          1,
          "匹是量词；四是数目。"
        ],
        [
          "哪个词描写眼睛迅速闭合再张开的动作？",
          [
            "睁眼",
            "眨眼",
            "遮眼"
          ],
          1,
          "眨眼是迅速闭眼再张开。"
        ]
      ],
      "qs": [
        [
          "书包的两条带子通常放在哪里？",
          [
            "脚掌",
            "肩膀",
            "手指"
          ],
          1,
          "双肩背书包。"
        ],
        [
          "哪一个字有马字旁？",
          [
            "驴",
            "扇",
            "肩"
          ],
          0,
          "驴左边是马。"
        ],
        [
          "“雨停了，奶奶拿出扇子。”扇子的扇怎么读？",
          [
            "shān",
            "shǎn",
            "shàn"
          ],
          2,
          "名词扇子读 shàn。"
        ]
      ],
      "story": "天气很热，爷爷坐在院子里。小安放下肩上的书包，拿来扇子，轻轻给爷爷扇风。爷爷笑着说谢谢。",
      "read": [
        [
          "小安从哪里放下书包？",
          [
            "椅子上",
            "肩上",
            "桌下"
          ],
          1,
          "第二句写肩上的书包。"
        ],
        [
          "小安为什么给爷爷扇风？",
          [
            "爷爷要写字",
            "天气很热",
            "院子太暗"
          ],
          1,
          "天气炎热时，扇风可以使人感觉凉快。"
        ]
      ],
      "challenge": [
        [
          "“爷爷用扇子扇风。”第二个“扇”表示动作，读什么？",
          [
            "shàn",
            "shǎn",
            "shān"
          ],
          2,
          "用扇子扇风的扇读 shān；扇子读 shàn。"
        ]
      ],
      "kbat": [
        "小安想帮爷爷凉快一点，但爷爷说风太大。小安接下来怎样做最合适？",
        [
          "加快扇风",
          "问爷爷是否需要轻轻扇风",
          "把扇子丢掉"
        ],
        1,
        "根据爷爷的感受调整方法。"
      ],
      "open": [
        "说一句含有“肩膀”或“扇子”的话。",
        "例如：妹妹把书包背在肩上。"
      ],
      "topic": "爸爸的大手",
      "note": "《爸爸的大手》课本第17–18页（指定认读和习写字），自编练习。"
    },
    "math": {
      "topic": "除法与乘法 · Division and multiplication",
      "intro": "参考三年级数学上册整数及基本运算主题，自编练习。\nOriginal practice based on Year 3 whole numbers and arithmetic.",
      "q": [
        [
          "计算54÷6。\nCalculate 54 ÷ 6.",
          [
            "8",
            "9",
            "10"
          ],
          1,
          "6×9＝54。\n6 × 9 = 54."
        ],
        [
          "计算26×3。\nCalculate 26 × 3.",
          [
            "68",
            "76",
            "78"
          ],
          2,
          "20×3＋6×3＝78。\n20 × 3 + 6 × 3 = 78."
        ],
        [
          "写出7499的千位近似值。\nRound 7499 to the nearest thousand.",
          [
            "8000",
            "7000",
            "7500"
          ],
          1,
          "7499小于7500，较接近7000。\n7499 is below 7500 and closer to 7000."
        ],
        [
          "96张卡片平均分给8人，每人几张？\n96 cards are shared equally among 8 people. How many cards does each person receive?",
          [
            "11",
            "12",
            "13"
          ],
          1,
          "96÷8＝12。\n96 ÷ 8 = 12."
        ],
        [
          "计算408－179。\nCalculate 408 − 179.",
          [
            "239",
            "229",
            "221"
          ],
          1,
          "408－180＋1＝229。\n408 − 180 + 1 = 229."
        ]
      ],
      "kbat": [
        "有47本书，每层最多放9本。至少需要几层？\nThere are 47 books. Each shelf holds at most 9 books. What is the minimum number of shelves needed?",
        [
          "5",
          "7",
          "6"
        ],
        2,
        "5层放45本，还剩2本，所以需要6层。\nFive shelves hold 45, leaving 2 books, so 6 shelves are needed."
      ],
      "open": [
        "用乘法检查96÷8的答案。\nUse multiplication to check 96 ÷ 8.",
        "12×8＝96。\n12 × 8 = 96."
      ]
    },
    "science": {
      "topic": "预测与沟通 · Predicting and communicating",
      "intro": "参考三年级科学第一课科学技能（同版替代课本），自编练习。\nOriginal practice based on Unit 1 science skills (alternative textbook copy).",
      "q": [
        [
          "晾在通风处的湿手帕，过一段时间可能会怎样？\nWhat may happen to a wet handkerchief left in an airy place after some time?",
          [
            "变得较干\nBecome drier",
            "立即结冰\nFreeze immediately",
            "质量一定增加\nDefinitely gain mass"
          ],
          0,
          "水分会逐渐蒸发，所以可能变干。\nWater gradually evaporates, so it may become drier."
        ],
        [
          "记录水温时，应同时记录什么？\nWhen recording water temperature over time, what else should be recorded?",
          [
            "时间\nTime",
            "杯子的名称\nName of the cup",
            "记录者的鞋色\nRecorder's shoe colour"
          ],
          0,
          "时间能帮助比较温度变化。\nTime helps compare temperature changes."
        ],
        [
          "哪项属于沟通科学结果？\nWhich action communicates scientific results?",
          [
            "用表格向同学展示测量结果\nShow classmates a table of measurements",
            "把数据藏起来\nHide the data",
            "只重复猜测\nRepeat a guess"
          ],
          0,
          "表格能清楚传达结果。\nA table clearly communicates results."
        ],
        [
          "用尺测量木条时，木条的一端对准2厘米，另一端对准11厘米。实际长度是多少？\nA wooden strip starts at the 2 cm mark and ends at the 11 cm mark on a ruler. What is its actual length?",
          [
            "11 cm",
            "13 cm",
            "9 cm"
          ],
          2,
          "11－2＝9厘米。\n11 − 2 = 9 cm."
        ],
        [
          "杯子外壁有水珠，哪项是观察？\nThere are droplets on the outside of a cup. Which is an observation?",
          [
            "杯子外壁有水珠\nThere are droplets on the outside",
            "可能是空气中的水蒸气凝结\nWater vapour may have condensed",
            "水珠稍后可能掉落\nThe droplets may fall later"
          ],
          0,
          "水珠可直接看见。\nThe droplets can be seen directly."
        ]
      ],
      "kbat": [
        "小组记录植物前三天高度为5、6、7厘米。哪项是合理预测？\nA group records plant heights of 5, 6 and 7 cm on the first three days. Which prediction is reasonable?",
        [
          "第四天一定是8厘米\nDay four must be 8 cm",
          "第四天一定是5厘米\nDay four must be 5 cm",
          "第四天可能约8厘米，仍要测量\nDay four may be around 8 cm; it still needs measuring"
        ],
        2,
        "趋势支持预测，但结果不保证。\nThe trend supports the prediction, but does not guarantee it."
      ],
      "open": [
        "怎样向同学展示三天的植物高度？\nHow could you show classmates the plant heights over three days?",
        "画表格，写日期、高度及厘米单位。\nMake a table with dates, heights and the centimetre unit."
      ]
    },
    "english": {
      "topic": "Adverbs of frequency and reading",
      "intro": "Original Year 3 SJK practice aligned with KSSR Semakan 2017 English grammar and reading; exact textbook page sequence not asserted.",
      "q": [
        [
          "I walk to school every day. I ___ walk to school.",
          [
            "sometimes",
            "always",
            "never"
          ],
          1,
          "Every day means always in this routine."
        ],
        [
          "She ___ her lunch at noon.",
          [
            "eats",
            "eat",
            "eating"
          ],
          0,
          "Use eats with she."
        ],
        [
          "We play chess on some Saturdays, but not every Saturday. We ___ play chess on Saturdays.",
          [
            "sometimes",
            "never",
            "always"
          ],
          0,
          "Sometimes means on some occasions."
        ],
        [
          "Choose the past time word.",
          [
            "tomorrow",
            "yesterday",
            "next week"
          ],
          1,
          "Yesterday is a time in the past."
        ],
        [
          "Sam goes to the library after school. Where does he go?",
          [
            "To the library",
            "To the shop",
            "To the park"
          ],
          0,
          "The sentence states the place."
        ]
      ],
      "kbat": [
        "Amir practises reading on Monday, Wednesday and Friday. Which schedule matches his routine?",
        [
          "Every weekday",
          "Once a week",
          "Three times a week"
        ],
        2,
        "There are three listed days."
      ],
      "open": [
        "Write two sentences using always and sometimes.",
        "Example: I always put my shoes away. I sometimes play chess."
      ]
    },
    "bm": {
      "topic": "Kata adjektif dan kata hubung",
      "intro": "Latihan rekaan sendiri berpandukan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1 dan pemahaman); bukan soalan asal buku teks.",
      "q": [
        [
          "Buah mangga yang belum masak itu rasanya ___.",
          [
            "tinggi",
            "tebal",
            "masam"
          ],
          2,
          "Masam ialah kata adjektif pancaindera (rasa)."
        ],
        [
          "Rina tidak pergi ke taman ___ demam.",
          [
            "kerana",
            "atau",
            "dan"
          ],
          0,
          "Kerana menyatakan sebab."
        ],
        [
          "Pilih kata lawan bagi panjang.",
          [
            "pendek",
            "tinggi",
            "besar"
          ],
          0,
          "Pendek ialah lawan panjang."
        ],
        [
          "Kamu boleh melukis ___ mewarna selepas menyiapkan kerja sekolah. Pilih kata hubung yang menunjukkan dua pilihan.",
          [
            "kerana",
            "atau",
            "dari"
          ],
          1,
          "Atau menghubungkan pilihan."
        ],
        [
          "Pilih ayat tanya yang menggunakan tanda baca dengan betul.",
          [
            "Bilakah kamu datang.",
            "bilakah kamu datang?",
            "Bilakah kamu datang?"
          ],
          2,
          "Ayat tanya bermula dengan huruf besar dan berakhir dengan tanda soal."
        ]
      ],
      "kbat": [
        "Mei tidak dapat mendengar guru kerana kelas bising. Ayat manakah menyatakan masalah dan penyelesaian yang sesuai?",
        [
          "Mei mahu kelas lebih bising.",
          "Mei meminta rakan bercakap lebih perlahan supaya dia dapat mendengar guru.",
          "Mei meminta guru berhenti mengajar."
        ],
        1,
        "Penyelesaian itu mengurangkan bunyi supaya Mei dapat mendengar."
      ],
      "open": [
        "Bina ayat menggunakan kerana dan dan.",
        "Contoh: Saya membawa payung kerana hujan turun. Saya membawa buku dan pensel."
      ]
    }
  },
  {
    "date": "2026-12-27",
    "chineseDay": 13,
    "otherDay": 10,
    "chinese": {
      "words": [
        [
          "废",
          "fèi",
          "广＋发",
          "废纸"
        ],
        [
          "眨",
          "zhǎ",
          "目＋乏",
          "眨眼"
        ],
        [
          "修",
          "xiū",
          "注意右边三撇",
          "修理"
        ]
      ],
      "writing": [
        "修"
      ],
      "review": [
        [
          "如果朋友说自己疲倦了，哪句回应最合适？",
          [
            "休息一下吧。",
            "你的衣服很鲜艳。",
            "我们再跑十圈吧。"
          ],
          0,
          "疲倦表示累，适合先休息。"
        ],
        [
          "哪一句使用“衔”最正确？",
          [
            "小鸟衔着一根细草飞走了。",
            "小鸟衔着翅膀飞走了。",
            "小鸟衔着歌声飞走了。"
          ],
          0,
          "衔着表示用嘴含住物品。"
        ]
      ],
      "qs": [
        [
          "废纸的废怎么读？",
          [
            "fèi",
            "fēi",
            "fěi"
          ],
          0,
          "废读第四声。"
        ],
        [
          "哪一句用词合适？",
          [
            "爷爷修理坏椅子。",
            "爷爷眨眼废纸。",
            "爷爷损坏清晨。"
          ],
          0,
          "修理坏椅子是合理搭配。"
        ]
      ],
      "story": "妈妈把单面用过的纸放在桌上。小雅拿来画画，弟弟也跟着用旧纸。两人画了许多图，却没有用新纸。",
      "read": [
        [
          "小雅用什么画画？",
          [
            "新的画本",
            "单面用过的纸",
            "布"
          ],
          1,
          "第一句和第二句说明她用旧纸。"
        ],
        [
          "他们为什么能节省新纸？",
          [
            "他们没有画画",
            "他们只用新纸",
            "他们利用旧纸的空白面"
          ],
          2,
          "使用旧纸就不必拿新纸。"
        ]
      ],
      "challenge": [
        [
          "“一眨眼”与哪个词的意思最接近？",
          [
            "顷刻之间",
            "一天以后",
            "漫长的时间"
          ],
          0,
          "一眨眼表示很短的时间。"
        ]
      ],
      "kbat": [
        "小雅要画一张送人的画，旧纸两面都有字。她想让画面清晰，也不想浪费纸。哪种做法最能同时满足这两个要求？",
        [
          "直接画在密密麻麻的字上",
          "找一张干净的空白纸，其他废纸留作草稿",
          "把旧纸上的字涂黑再画"
        ],
        1,
        "送人的画需要清晰，草稿则可以尽量利用废纸。"
      ],
      "open": [
        "用一两句话写一张邀请家人一起做手工的便条。",
        "例如：姐姐，下午我们一起用旧纸折纸船，好吗？"
      ],
      "topic": "爸爸的大手",
      "note": "《爸爸的大手》课本第17–18页（指定认读和习写字），自编练习。 星期日复习。"
    },
    "math": {
      "topic": "星期日轻松复习 · Sunday review",
      "intro": "三年级数学上册主题复习，自编练习。\nOriginal practice reviewing Year 3 whole numbers and arithmetic.",
      "q": [
        [
          "计算8×7。\nCalculate 8 × 7.",
          [
            "54",
            "56",
            "64"
          ],
          1,
          "8组7个是56。\nEight groups of seven make 56."
        ],
        [
          "写出2846的百位近似值。\nRound 2846 to the nearest hundred.",
          [
            "2800",
            "2850",
            "2900"
          ],
          0,
          "十位数4小于5，取2800。\nThe tens digit is 4, so round down to 2800."
        ],
        [
          "计算81÷9。\nCalculate 81 ÷ 9.",
          [
            "9",
            "8",
            "10"
          ],
          0,
          "9×9＝81。\n9 × 9 = 81."
        ],
        [
          "计算241＋132－120。\nCalculate 241 + 132 − 120.",
          [
            "253",
            "263",
            "373"
          ],
          0,
          "241＋132＝373，再减120得253。\n241 + 132 = 373, then subtract 120 to get 253."
        ]
      ],
      "kbat": [
        "一包有8个苹果。3包要平均分给6人，每人可分几个？\nEach packet has 8 apples. Three packets are shared equally among 6 people. How many apples does each person get?",
        [
          "3",
          "4",
          "6"
        ],
        1,
        "先算8×3＝24，再算24÷6＝4。\nFirst 8 × 3 = 24, then 24 ÷ 6 = 4."
      ],
      "open": [
        "说出一道乘法和对应的除法。\nGive a multiplication fact and a matching division fact.",
        "例如：6×7＝42，42÷7＝6。\nExample: 6 × 7 = 42, 42 ÷ 7 = 6."
      ]
    },
    "science": {
      "topic": "星期日：科学技能复习 · Sunday science skills review",
      "intro": "参考三年级科学第一课科学技能（同版替代课本），自编复习。\nOriginal review based on Unit 1 science skills (alternative textbook copy).",
      "q": [
        [
          "以下哪项是测量结果？\nWhich is a measurement result?",
          [
            "这根笔长12厘米\nThe pencil is 12 cm long",
            "这根笔可能是新的\nThe pencil may be new",
            "这根笔明天会变短\nThe pencil will be shorter tomorrow"
          ],
          0,
          "长度和单位是测量资料。\nLength with a unit is measurement data."
        ],
        [
          "课室里一株植物的叶子下垂。哪项是可能的原因，而不是直接观察？\nA plant in the classroom has drooping leaves. Which statement suggests a possible cause rather than a direct observation?",
          [
            "它可能缺水\nIt may lack water",
            "叶子下垂了\nThe leaves are drooping",
            "叶子呈绿色\nThe leaves are green"
          ],
          0,
          "缺水只是可能原因，需要更多证据。\nA lack of water is a possible cause and needs more evidence."
        ],
        [
          "小组用温度计测得水温为28°C。记录时应该写什么？\nA group measures the water temperature as 28°C. What should they record?",
          [
            "28毫升\n28 mL",
            "28摄氏度\n28°C",
            "28厘米\n28 cm"
          ],
          1,
          "温度使用摄氏度。\nDegrees Celsius measure temperature."
        ],
        [
          "比较两种纸巾吸水量时，哪项应该相同？\nWhen comparing the water absorbed by two types of paper towel, what should be the same?",
          [
            "纸巾大小\nPaper towel size",
            "纸巾种类\nType of paper towel",
            "吸水结果\nAbsorption result"
          ],
          0,
          "只改变纸巾种类，控制纸巾大小。\nChange the type of paper towel and control its size."
        ]
      ],
      "kbat": [
        "两个小组想比较哪一颗玩具球滚得更远。甲组在光滑地面滚，乙组在地毯滚，球的种类也不同。怎样改善比较？\nTwo groups want to compare which toy ball rolls farther. Group A uses a smooth floor; group B uses carpet, and the balls are different types. How can they improve the comparison?",
        [
          "让两组在相同地面以相同方式滚不同的球\nUse the same surface and release different balls in the same way",
          "让两组改变地面和球的种类\nChange both surface and ball type",
          "只记录球的颜色\nRecord only ball colours"
        ],
        0,
        "要比较球的种类，其他条件尽量相同。\nTo compare ball types, keep the other conditions as similar as possible."
      ],
      "open": [
        "在家找一个可以观察的现象，说出观察和推断。\nFind something at home and state an observation and inference.",
        "例如：窗外树叶摇动；可能有风。\nExample: Leaves outside are moving; it may be windy."
      ]
    },
    "english": {
      "topic": "Sunday review",
      "intro": "Original Year 3 SJK practice aligned with KSSR Semakan 2017 English grammar and reading; exact textbook page sequence not asserted.",
      "q": [
        [
          "The dog ___ in the garden after breakfast.",
          [
            "play",
            "plays",
            "playing"
          ],
          1,
          "A singular subject takes plays."
        ],
        [
          "Choose the opposite of full.",
          [
            "empty",
            "wide",
            "round"
          ],
          0,
          "Empty means there is nothing inside."
        ],
        [
          "I never wear boots to school. How often do I wear boots to school?",
          [
            "Not at all",
            "Every day",
            "Sometimes"
          ],
          0,
          "Never means not at any time."
        ],
        [
          "Which sentence describes what the children do after school?",
          [
            "They walks home after school.",
            "They walking home after school.",
            "They walk home after school."
          ],
          2,
          "Use walk with they."
        ]
      ],
      "kbat": [
        "A sign says the library closes at 4 p.m. It is now 3:50 p.m. What is the clearest message to a friend who wants to borrow a book today?",
        [
          "We still have ten minutes before it closes.",
          "It closes in one hour.",
          "It is already closed."
        ],
        0,
        "There are ten minutes until 4 p.m."
      ],
      "open": [
        "Say what you usually do on Sundays.",
        "Example: I usually read a book on Sundays."
      ]
    },
    "bm": {
      "topic": "Ulang kaji Ahad",
      "intro": "Latihan rekaan sendiri berpandukan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1 dan pemahaman); bukan soalan asal buku teks.",
      "q": [
        [
          "Kereta api berlepas ___ stesen pada pukul lapan.",
          [
            "dari",
            "ke",
            "daripada"
          ],
          0,
          "Dari menunjukkan tempat asal perjalanan."
        ],
        [
          "Bola itu ___ bawah kerusi.",
          [
            "di",
            "ke",
            "daripada"
          ],
          0,
          "Di menunjukkan kedudukan."
        ],
        [
          "Pilih kata lawan bagi tebal.",
          [
            "nipis",
            "panjang",
            "besar"
          ],
          0,
          "Nipis ialah lawan tebal."
        ],
        [
          "Saya memakai topi ___ cahaya matahari sangat terik.",
          [
            "dan",
            "kerana",
            "atau"
          ],
          1,
          "Kerana menunjukkan sebab memakai topi."
        ]
      ],
      "kbat": [
        "Farah mahu meminjam buku tetapi perpustakaan tutup. Apakah tindakan yang paling sesuai jika dia masih mahu meminjam buku itu?",
        [
          "Datang semula apabila perpustakaan dibuka.",
          "Masuk tanpa izin.",
          "Membeli buku lain tanpa menyemak."
        ],
        0,
        "Datang semula semasa buka membolehkan Farah meminjam buku."
      ],
      "open": [
        "Bina satu ayat tentang aktiviti hari Ahad.",
        "Contoh: Saya membaca buku pada hari Ahad."
      ]
    }
  },
  {
    "date": "2026-12-28",
    "chineseDay": 14,
    "otherDay": 11,
    "chinese": {
      "words": [
        [
          "管",
          "guǎn",
          "⺮＋官",
          "水管、管理"
        ],
        [
          "粗",
          "cū",
          "米＋且",
          "粗细、粗大"
        ],
        [
          "渐",
          "jiàn",
          "氵＋斩",
          "渐渐、逐渐"
        ]
      ],
      "writing": [],
      "review": [
        [
          "书包的拉链坏了。哪一种做法可以延长书包的使用时间？",
          [
            "修补拉链",
            "丢掉完好的书包",
            "换一个更鲜艳的书包"
          ],
          0,
          "修补是把受损的部分弄好。"
        ],
        [
          "奶奶拿（　）给我扇风。",
          [
            "废纸",
            "扇子",
            "书包"
          ],
          1,
          "扇子可以扇风。"
        ],
        [
          "比较“驴”和“扇”两个字，哪一个字表示动物？",
          [
            "扇",
            "驴",
            "两个都是"
          ],
          1,
          "驴是动物，扇可以表示扇子。"
        ]
      ],
      "qs": [
        [
          "水龙头连着什么？",
          [
            "水管",
            "粗心",
            "纸扇"
          ],
          0,
          "水管用来输送水。"
        ],
        [
          "与细意思相反的字是？",
          [
            "渐",
            "粗",
            "管"
          ],
          1,
          "粗和细相反。"
        ],
        [
          "天气一点一点变暖，可以说天气（　）变暖。",
          [
            "突然",
            "马上",
            "渐渐"
          ],
          2,
          "渐渐表示慢慢发生变化。"
        ]
      ],
      "story": "小明发现花园的水管漏水了。他把情况告诉爸爸。爸爸检查后修理了水管，漏水渐渐减少，最后停止了。小明安心地继续浇花。",
      "read": [
        [
          "小明发现什么问题？",
          [
            "花儿枯了",
            "水管漏水",
            "花盆破裂"
          ],
          1,
          "第一句写水管漏水。"
        ],
        [
          "从“渐渐减少”可以知道什么？",
          [
            "漏水立刻停止",
            "漏水一点一点变少",
            "漏水越来越多"
          ],
          1,
          "渐渐表示逐步变化。"
        ]
      ],
      "challenge": [
        [
          "哪个字的部首是竹字头？",
          [
            "粗",
            "渐",
            "管"
          ],
          2,
          "管上面是竹字头。"
        ]
      ],
      "kbat": [
        "发现水管旁有积水，但不知道哪里漏。怎样找出问题又避免浪费水？",
        [
          "一直开水龙头不管",
          "先关水龙头，告诉大人并请大人检查水管",
          "只擦掉积水，不理会漏水"
        ],
        1,
        "先停止可能的浪费，再由大人检查原因。"
      ],
      "open": [
        "用“渐渐”写一句描述变化的话。",
        "例如：雨渐渐停了。"
      ],
      "topic": "爸爸的大手",
      "note": "《爸爸的大手》课本第17–18页（指定认读和习写字），自编练习。"
    },
    "math": {
      "topic": "除法及两步运算 · Division and two-step problems",
      "intro": "参考三年级数学上册整数及基本运算主题，自编练习。\nOriginal practice based on Year 3 whole numbers and arithmetic.",
      "q": [
        [
          "写出995的十位近似值。\nRound 995 to the nearest ten.",
          [
            "990",
            "1000",
            "900"
          ],
          1,
          "995在990和1000中间，取1000。\n995 is halfway between 990 and 1000, so round up to 1000."
        ],
        [
          "计算45×4。\nCalculate 45 × 4.",
          [
            "180",
            "160",
            "190"
          ],
          0,
          "40×4＋5×4＝180。\n40 × 4 + 5 × 4 = 180."
        ],
        [
          "计算84÷7。\nCalculate 84 ÷ 7.",
          [
            "12",
            "11",
            "13"
          ],
          0,
          "7×12＝84。\n7 × 12 = 84."
        ],
        [
          "有95张卡片，平均装入5个信封。每个信封装几张？\n95 cards are packed equally into 5 envelopes. How many cards are in each envelope?",
          [
            "18",
            "19",
            "20"
          ],
          1,
          "95÷5＝19。\n95 ÷ 5 = 19."
        ],
        [
          "书架原有86本书，借出24本，又放入13本。现在有多少本？\nThere are 86 books on a shelf. 24 are borrowed and 13 are added. How many are there now?",
          [
            "75",
            "65",
            "73"
          ],
          0,
          "86－24＝62；62＋13＝75。\n86 − 24 = 62; 62 + 13 = 75."
        ]
      ],
      "kbat": [
        "96人参加活动，每桌可坐8人。已经准备好9张桌子，还需多少张桌子才能让所有人坐下？\n96 people attend an event. Each table seats 8. Nine tables are ready. How many more tables are needed to seat everyone?",
        [
          "2",
          "4",
          "3"
        ],
        2,
        "96÷8＝12张，再减9张，得3张。\n96 ÷ 8 = 12 tables; subtract 9 to get 3."
      ],
      "open": [
        "设计一道答案为12的除法应用题，并写算式。\nMake a division word problem with an answer of 12 and write the calculation.",
        "例如：48支铅笔平均分给4人，每人12支：48÷4＝12。\nExample: 48 pencils shared equally among 4 people gives 12 each: 48 ÷ 4 = 12."
      ]
    },
    "science": {
      "topic": "公平比较与记录 · Fair comparisons and recording",
      "intro": "参考三年级科学第一课科学技能（同版替代课本），自编练习。\nOriginal practice based on Unit 1 science skills (alternative textbook copy).",
      "q": [
        [
          "观察到同一盆植物昨天高8厘米，今天高9厘米。高度增加多少？\nA plant was 8 cm tall yesterday and 9 cm today. How much did its height increase?",
          [
            "1 cm",
            "8 cm",
            "17 cm"
          ],
          0,
          "9－8＝1厘米。\n9 − 8 = 1 cm."
        ],
        [
          "想比较两种纸巾的吸水能力，应改变哪项？\nTo compare absorbency of two paper towel types, what should be changed?",
          [
            "水量\nAmount of water",
            "纸巾种类\nType of paper towel",
            "浸泡时间\nSoaking time"
          ],
          1,
          "只改变要比较的纸巾种类。\nChange only the towel type being compared."
        ],
        [
          "以下哪项最适合记录不同日期的水温？\nWhich is best for recording water temperature on different dates?",
          [
            "表格列出日期和温度\nA table of dates and temperatures",
            "只写温度\nTemperatures only",
            "只画水杯\nPictures of cups only"
          ],
          0,
          "表格把日期和温度配对。\nA table pairs each date with its temperature."
        ],
        [
          "测量木条长度时，尺的零刻度应对准什么？\nWhen measuring a wooden strip, what should the ruler's zero mark align with?",
          [
            "木条的一端\nOne end of the strip",
            "木条的中点\nThe middle of the strip",
            "任意位置\nAny position"
          ],
          0,
          "从零刻度量到另一端可直接读长度。\nMeasuring from zero to the other end gives the length directly."
        ],
        [
          "哪句是推断？\nWhich sentence is an inference?",
          [
            "纸巾湿了\nThe towel is wet",
            "纸巾可能吸收了杯中水\nThe towel may have absorbed water from the cup",
            "纸巾长10厘米\nThe towel is 10 cm long"
          ],
          1,
          "解释可能的原因是推断。\nSuggesting a possible explanation is inferring."
        ]
      ],
      "kbat": [
        "两组用相同大小纸巾，相同水量，但甲浸泡5秒，乙浸泡20秒。下一次怎样改善比较纸巾种类的实验？\nTwo groups use towels of the same size and equal amounts of water, but group A soaks for 5 seconds and B for 20 seconds. How should they improve the test comparing towel types?",
        [
          "让纸巾大小不同\nUse different towel sizes",
          "改变两组水量\nChange the amount of water for each group",
          "让两组浸泡时间相同\nUse the same soaking time"
        ],
        2,
        "浸泡时间可能影响吸水量，应保持相同。\nSoaking time may affect absorption and should be the same."
      ],
      "open": [
        "想比较两种玩具车滚动的距离。说出一个应该保持相同的条件，以及应记录什么结果。\nTo compare how far two toy cars roll, name one condition to keep the same and what result to record.",
        "例如：使用同一条斜坡、从同一位置放手；记录滚动距离（厘米）。\nExample: use the same ramp and release point; record distance travelled (cm)."
      ]
    },
    "english": {
      "topic": "Reading for meaning and simple present",
      "intro": "Original Year 3 SJK practice aligned with KSSR Semakan 2017 English grammar and reading; exact textbook page sequence not asserted.",
      "q": [
        [
          "A bird ___ in a nest during the breeding season.",
          [
            "live",
            "lives",
            "living"
          ],
          1,
          "A bird is singular, so use lives."
        ],
        [
          "The classroom is quiet. Choose the opposite of quiet.",
          [
            "noisy",
            "clean",
            "small"
          ],
          0,
          "Noisy is the opposite of quiet."
        ],
        [
          "Read: Hana fills her bottle before school because she often feels thirsty after PE. Why does she fill her bottle?",
          [
            "She wants water after PE.",
            "She wants to wash her bag.",
            "She wants to draw."
          ],
          0,
          "The sentence explains her reason."
        ],
        [
          "Which question asks for someone's address or place of residence?",
          [
            "Where do you live?",
            "When do you wake up?",
            "What is your name?"
          ],
          0,
          "Where asks about place."
        ],
        [
          "The children ___ the classroom every Friday.",
          [
            "clean",
            "cleans",
            "cleaning"
          ],
          0,
          "Children is plural; use clean."
        ]
      ],
      "kbat": [
        "Two friends have one large umbrella and need to walk to the same gate in the rain. Which suggestion helps both?",
        [
          "One friend should carry the umbrella alone.",
          "Leave the umbrella in class.",
          "Let's share the umbrella and walk together."
        ],
        2,
        "Sharing helps both friends stay dry."
      ],
      "open": [
        "Write two sentences about your school day using before and after.",
        "Example: I pack my bag before school. I read after lunch."
      ]
    },
    "bm": {
      "topic": "Kata kerja dan pemahaman",
      "intro": "Latihan rekaan sendiri berpandukan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1 dan pemahaman); bukan soalan asal buku teks.",
      "q": [
        [
          "Kumar ___ buku di perpustakaan.",
          [
            "membaca",
            "menyiram",
            "memakai"
          ],
          0,
          "Buku dibaca."
        ],
        [
          "Mereka hendak pergi ___ kantin pada waktu rehat.",
          [
            "di",
            "dari",
            "ke"
          ],
          2,
          "Ke menunjukkan arah atau tempat tujuan."
        ],
        [
          "Ibu memberikan hadiah ___ adik.",
          [
            "di",
            "daripada",
            "kepada"
          ],
          2,
          "Kepada menunjukkan penerima."
        ],
        [
          "Baca: Lina menyiram pokok setiap pagi. Apakah yang disiram oleh Lina?",
          [
            "Pokok",
            "Buku",
            "Kasut"
          ],
          0,
          "Ayat menyatakan Lina menyiram pokok."
        ],
        [
          "Pilih kata lawan bagi cepat.",
          [
            "tinggi",
            "dekat",
            "lambat"
          ],
          2,
          "Lambat ialah lawan cepat."
        ]
      ],
      "kbat": [
        "Baca: Rafi membawa bekas air sendiri supaya tidak perlu membeli botol plastik setiap hari. Mengapakah tindakan Rafi membantu mengurangkan sampah?",
        [
          "Dia membeli lebih banyak botol.",
          "Dia menggunakan semula bekas airnya.",
          "Dia membuang bekas air setiap hari."
        ],
        1,
        "Menggunakan semula bekas membantu mengurangkan botol plastik yang dibuang."
      ],
      "open": [
        "Bina satu ayat tentang menjaga kebersihan kelas.",
        "Contoh: Saya membuang sampah ke dalam tong sampah."
      ]
    }
  }
];
