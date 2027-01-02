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
,
{
  "date": "2026-12-29",
  "chineseDay": 15,
  "otherDay": 12,
  "chinese": {
    "topic": "百衲被的故事：俭、碎、裁",
    "note": "《百衲被的故事》第19–20页，依据此前核实的第20页认读及习写字表；阅读短文与题目均为原创，不是课文原文。",
    "words": [
      [
        "俭",
        "jiǎn",
        "亻＋佥",
        "节俭、勤俭"
      ],
      [
        "碎",
        "suì",
        "石＋卒",
        "碎布、破碎"
      ],
      [
        "裁",
        "cái",
        "字中有衣",
        "裁剪、裁布"
      ]
    ],
    "writing": [
      "碎",
      "裁"
    ],
    "review": [
      [
        "“粗心”的反义词是哪一个？",
        [
          "细心",
          "粗壮",
          "安心"
        ],
        0,
        "粗心是不够仔细，细心是认真仔细。"
      ],
      [
        "花苞连续几天慢慢张开。哪句描述最贴切？",
        [
          "花苞从未张开。",
          "花苞逐渐开放。",
          "花苞一下子消失了。"
        ],
        1,
        "逐渐表示一点一点变化。"
      ]
    ],
    "qs": [
      [
        "小晴只买需要的文具，不浪费钱。她很（　）。",
        [
          "疲倦",
          "粗大",
          "节俭"
        ],
        2,
        "节俭指不浪费。"
      ],
      [
        "布被剪成许多小片，这些小片叫什么？",
        [
          "整匹布",
          "碎布",
          "水管"
        ],
        1,
        "碎布指小块的布料。"
      ],
      [
        "做衣服前，师傅按照纸样剪布。哪个词适合？",
        [
          "裁剪",
          "遮掩",
          "迎接"
        ],
        0,
        "裁剪指按需要剪裁材料。"
      ]
    ],
    "story": "美术课上，老师带来一些碎布。小晴先挑出颜色相近的布，再把布摆成一朵花。她没有拿新的布，而是利用剩下的小布块做成漂亮的作品。",
    "read": [
      [
        "小晴用什么做花？",
        [
          "新的彩纸",
          "剩下的碎布",
          "树枝"
        ],
        1,
        "短文提到她利用剩下的小布块。"
      ],
      [
        "哪句话最能说明小晴懂得节俭？",
        [
          "她选择颜色相近的布。",
          "她把图案摆成花。",
          "她利用剩下的布，没有拿新布。"
        ],
        2,
        "利用现有材料，减少浪费。"
      ]
    ],
    "challenge": [
      [
        "“裁”和“栽”的字形不同。填入最合适的顺序：先（　）布，再到花园（　）花。",
        [
          "裁、栽",
          "栽、裁",
          "裁、裁"
        ],
        0,
        "裁布与剪裁有关；栽花与种植有关。"
      ]
    ],
    "kbat": [
      "有几块大小不一的碎布，要拼成一个方形图案。哪种做法最能节省材料？",
      [
        "先把所有布剪成很小的片。",
        "先排列现有布块，再剪掉必要的多余部分。",
        "只挑最大的一块，其余丢掉。"
      ],
      1,
      "先规划排列，再裁剪，可以减少浪费。"
    ],
    "open": [
      "用“节俭”写一句话，说明你怎样利用家里的剩余材料。",
      "例如：我把剩下的彩带做成书签，养成节俭的习惯。"
    ]
  },
  "math": {
    "topic": "数位、近似值与运算 · Place value, rounding and operations",
    "intro": "依据已核实的SJKC三年级数学上册整数、近似值及运算主题，原创练习；不是课本原题。\nOriginal practice based on verified Year 3 SJKC whole numbers, rounding and operations topics; not textbook questions.",
    "q": [
      [
        "在数字6074中，哪个数位上的数字是0？\nIn 6074, which place has the digit 0?",
        [
          "百位\nHundreds",
          "十位\nTens",
          "个位\nOnes"
        ],
        0,
        "6074的百位是0。\nThe hundreds digit of 6074 is 0."
      ],
      [
        "找出4098的千位近似值。\nRound 4098 to the nearest thousand.",
        [
          "4100",
          "5000",
          "4000"
        ],
        2,
        "百位数0小于5，取4000。\nThe hundreds digit is 0, so round down to 4000."
      ],
      [
        "哪一道算式与27×4的结果相同？\nWhich expression has the same value as 27 × 4?",
        [
          "20×4＋7",
          "20×4＋7×4",
          "20＋7×4"
        ],
        1,
        "27可分成20和7，两部分都要乘4。\nSplit 27 into 20 and 7 and multiply both parts by 4."
      ],
      [
        "一个数乘6得114。这个数是多少？\nA number multiplied by 6 is 114. What is the number?",
        [
          "19",
          "18",
          "16"
        ],
        0,
        "114÷6＝19。\n114 ÷ 6 = 19."
      ],
      [
        "图书角有352本书，新增124本，之后移走215本。还剩多少本？\nA reading corner has 352 books. 124 are added and then 215 are removed. How many remain?",
        [
          "251",
          "271",
          "261"
        ],
        2,
        "先算352＋124＝476，再算476－215＝261。\nFirst 352 + 124 = 476, then 476 − 215 = 261."
      ]
    ],
    "kbat": [
      "展览参观人数写成百位近似值都是1600。以下哪一组实际人数可能属于两天的记录？\nVisitor counts for two days both round to 1600 to the nearest hundred. Which pair could be the actual counts?",
      [
        "1549、1650",
        "1550、1649",
        "1500、1699"
      ],
      1,
      "1550至1649的百位近似值均为1600。\nAll whole numbers from 1550 to 1649 round to 1600 to the nearest hundred."
    ],
    "open": [
      "找出两个不同的四位数，它们的百位近似值都是2300，并说明理由。\nFind two different four-digit numbers that both round to 2300 to the nearest hundred. Explain why.",
      "例如：2268和2342都在2250至2349之间，所以都取2300。\nExample: 2268 and 2342 are both between 2250 and 2349, so both round to 2300."
    ]
  },
  "science": {
    "topic": "科学技能：数据与证据 · Science skills: data and evidence",
    "intro": "依据已核实的SJKC三年级科学第一课科学技能及DSKP，原创练习；不指定未核实页码。\nOriginal practice based on verified Year 3 SJKC Unit 1 science skills and DSKP; no unverified page numbers.",
    "q": [
      [
        "有三种物品：透明塑料片、木板、透明玻璃片。若按物体是否透明分类，哪两种在同组？\nThere are three objects: a clear plastic sheet, a wooden board and a clear glass sheet. If grouped by transparency, which two belong together?",
        [
          "木板和玻璃片\nWood and glass",
          "塑料片和玻璃片\nPlastic and glass",
          "木板和塑料片\nWood and plastic"
        ],
        1,
        "透明的塑料片和玻璃片都能让人看见另一边。\nBoth clear plastic and clear glass let you see through them."
      ],
      [
        "同一物体用天平测得质量是82克。哪个记录正确？\nA balance measures an object's mass as 82 grams. Which record is correct?",
        [
          "82 g",
          "82 cm",
          "82 mL"
        ],
        0,
        "克是质量单位。\nGrams are a unit of mass."
      ],
      [
        "把两盆同种植物的照片按拍摄日期排列，主要帮助我们做什么？\nArranging photos of two plants of the same kind by date mainly helps us do what?",
        [
          "使植物长得更快\nMake the plants grow faster",
          "改变植物的种类\nChange the plant species",
          "比较植物随时间的变化\nCompare how the plants change over time"
        ],
        2,
        "日期顺序能帮助追踪变化。\nDate order helps track changes over time."
      ],
      [
        "小丽看到蚂蚁在糖粒旁聚集。她说“蚂蚁可能被糖吸引”。这句话是哪种科学技能？\nLi sees ants gathering near sugar grains. She says, 'The ants may be attracted to the sugar.' Which science skill is this?",
        [
          "推断\nInferring",
          "测量\nMeasuring",
          "分类\nClassifying"
        ],
        0,
        "她根据观察提出可能的解释。\nShe suggests a possible explanation based on observation."
      ],
      [
        "同一根橡皮筋，挂1个相同的小砝码时长6厘米，挂2个时长8厘米。以下哪个预测合理？\nThe same rubber band is 6 cm long with one small weight and 8 cm with two identical weights. Which prediction is reasonable?",
        [
          "挂3个时一定变短\nIt must become shorter with three weights",
          "在安全伸展范围内，挂3个时可能更长\nWithin its safe stretch range, it may be longer with three weights",
          "挂3个时一定没有变化\nIt must stay the same with three weights"
        ],
        1,
        "现有资料显示增加相同砝码时长度增加，但预测仍需测试。\nThe data show increasing length with added identical weights, but the prediction still needs testing."
      ]
    ],
    "kbat": [
      "两组想比较搅拌是否影响糖在水中溶解所需的时间。甲用温水搅拌，乙用冷水且不搅拌。怎样改善实验？\nTwo groups want to test whether stirring affects the time sugar takes to dissolve in water. A stirs warm water; B does not stir cold water. How can the test be improved?",
      [
        "两组都使用不同水温\nUse different water temperatures for both groups",
        "两组用相同水温、水量及糖量，只有一组搅拌\nUse the same water temperature, water volume and sugar amount; stir only one group",
        "两组都不记录时间\nNeither group records the time"
      ],
      1,
      "只改变搅拌这个条件，才能比较它的影响。\nChange only stirring to compare its effect."
    ],
    "open": [
      "观察家里两个不同的杯子，写出一种可观察的相同点及不同点。\nObserve two different cups at home. Write one observable similarity and one difference.",
      "例如：两个杯子都有杯口；一个有手柄，另一个没有。\nExample: both have an opening; one has a handle and the other does not."
    ]
  },
  "english": {
    "topic": "Asking questions and reading notices",
    "intro": "Original Year 3 SJK English practice based on KSSR Semakan 2017 DSKP; exact textbook page sequence not asserted.",
    "q": [
      [
        "Uncle Sam goes fishing on Sundays, not on weekdays. Which word tells us the day of his usual activity?",
        [
          "fishing",
          "Sundays",
          "Uncle"
        ],
        1,
        "Sundays tells us when he goes fishing."
      ],
      [
        "The school notice says: 'Art club: Tuesdays, 2 p.m., Room 4.' Where should members meet?",
        [
          "At 2 p.m.",
          "On Tuesday",
          "In Room 4"
        ],
        2,
        "Room 4 is the place."
      ],
      [
        "Choose the word that describes a person who enjoys helping others.",
        [
          "Helpful",
          "Heavy",
          "Hungry"
        ],
        0,
        "A helpful person likes to help."
      ],
      [
        "A: ___ does the shop close? B: At six o’clock.",
        [
          "Who",
          "When",
          "Where"
        ],
        1,
        "When asks for a time."
      ],
      [
        "Which reply gives a means of transport to the swimming pool?",
        [
          "At three o’clock.",
          "At the weekend.",
          "By car."
        ],
        2,
        "By car explains the means of transport."
      ]
    ],
    "kbat": [
      "The art club notice says 'Bring scissors and paper'. Dan has paper but no scissors. Which message asks for what he needs politely?",
      [
        "May I borrow a pair of scissors, please?",
        "Please bring me more paper.",
        "I have everything I need."
      ],
      0,
      "Dan needs scissors, and this is a polite request."
    ],
    "open": [
      "Write a short club notice with a day, time and place.",
      "Example: Chess club: Thursday, 3 p.m., Room 2."
    ]
  },
  "bm": {
    "topic": "Kata adjektif dan kata nama",
    "intro": "Latihan asli berdasarkan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1 dan pemahaman); urutan halaman tidak dinyatakan.",
    "q": [
      [
        "Lantai yang baru dimop itu masih ___.",
        [
          "bising",
          "masam",
          "basah"
        ],
        2,
        "Basah menerangkan keadaan lantai yang masih mempunyai air."
      ],
      [
        "Pilih kata nama khas bagi nama tempat di Malaysia.",
        [
          "Johor",
          "bandar",
          "sekolah"
        ],
        0,
        "Johor ialah nama khas sebuah negeri."
      ],
      [
        "Bunyi loceng itu sangat ___. Rakan-rakan di hujung dewan dapat mendengarnya.",
        [
          "masam",
          "nyaring",
          "pahit"
        ],
        1,
        "Nyaring menerangkan bunyi yang kuat dan jelas."
      ],
      [
        "Baca: Nisa meletakkan pasu kecil di tepi tingkap supaya pokok mendapat cahaya. Di manakah pasu itu diletakkan?",
        [
          "Di bawah meja",
          "Di dalam almari",
          "Di tepi tingkap"
        ],
        2,
        "Petikan menyatakan pasu diletakkan di tepi tingkap."
      ],
      [
        "Pilih penjodoh bilangan yang sesuai: tiga ___ surat.",
        [
          "batang",
          "ekor",
          "pucuk"
        ],
        2,
        "Pucuk digunakan untuk surat."
      ]
    ],
    "kbat": [
      "Haziq hendak memberitahu kawannya tentang seekor kucing yang hilang. Maklumat manakah paling membantu kawannya mengenal pasti kucing itu?",
      [
        "Kucing itu comel.",
        "Kucing itu berwarna putih, berekor pendek dan memakai kolar merah.",
        "Kucing itu suka tidur."
      ],
      1,
      "Warna, bentuk ekor dan kolar memberikan ciri yang khusus."
    ],
    "open": [
      "Bina dua ayat untuk menerangkan buah yang kamu suka. Gunakan dua kata adjektif yang berlainan.",
      "Contoh: Buah mangga itu kuning. Rasanya manis."
    ]
  }
},
{
  "date": "2026-12-30",
  "chineseDay": 16,
  "otherDay": 13,
  "chinese": {
    "topic": "百衲被的故事：针、缝、棉",
    "note": "《百衲被的故事》第19–20页，依据此前核实的第20页认读及习写字表；阅读短文与题目均为原创，不是课文原文。",
    "words": [
      [
        "针",
        "zhēn",
        "钅＋十",
        "针线、缝衣针"
      ],
      [
        "缝",
        "féng",
        "纟＋逢",
        "缝衣、缝补；缝隙读 fèng"
      ],
      [
        "棉",
        "mián",
        "木＋帛",
        "棉花、棉布"
      ]
    ],
    "writing": [
      "缝"
    ],
    "review": [
      [
        "“节俭”中哪个字是第三声？",
        [
          "节",
          "俭",
          "两个都是"
        ],
        1,
        "节 jié 是第二声，俭 jiǎn 是第三声。"
      ],
      [
        "“碎”字左边是石字旁。下面哪个字的左边也一样？",
        [
          "裁",
          "修",
          "破"
        ],
        2,
        "碎和破都是石字旁。"
      ]
    ],
    "qs": [
      [
        "奶奶穿线时，需要把线穿过什么？",
        [
          "针眼",
          "纽扣的边缘",
          "布袋口"
        ],
        0,
        "线穿过缝衣针的针眼。"
      ],
      [
        "两块布需要用线连在一起，应该怎样做？",
        [
          "撕开",
          "缝合",
          "冲洗"
        ],
        1,
        "缝合是用针线把材料连接起来。"
      ],
      [
        "哪一种物品的名称含有“棉”？",
        [
          "铁丝",
          "竹篮",
          "棉被"
        ],
        2,
        "棉被含有棉字。"
      ]
    ],
    "story": "小杰在手工课上做布袋。两片棉布已经裁好，老师帮他缝好三条边。小杰发现还有一条边没有缝，老师说那是袋口，可以放入东西。",
    "read": [
      [
        "老师为什么留下没有缝的一条边？",
        [
          "要让袋子有开口",
          "布料不够",
          "针线断了"
        ],
        0,
        "袋口需要留开口放东西。"
      ],
      [
        "如果最后一条边也缝起来，会有什么问题？",
        [
          "布袋会变长",
          "东西无法从袋口放进去",
          "棉布会变成纸"
        ],
        1,
        "没有开口，就无法正常放入东西。"
      ]
    ],
    "challenge": [
      [
        "“墙上有一条细缝”中的“缝”与“缝衣服”读音顺序是？",
        [
          "féng、fèng",
          "féng、féng",
          "fèng、féng"
        ],
        2,
        "名词缝隙读 fèng，动作缝衣读 féng。"
      ]
    ],
    "kbat": [
      "布袋的底边有一个小洞，小杰想放入小珠子。哪个建议最有用？",
      [
        "请老师先缝好小洞，再检查袋底。",
        "把更多珠子倒进去。",
        "只在袋口系一条绳。"
      ],
      0,
      "先修好底部，避免小珠子从洞里掉出去。"
    ],
    "open": [
      "用“棉布”和“缝”写一句话，介绍你想请大人帮忙完成的手工作品。",
      "例如：我想请奶奶用棉布缝一个小布袋。"
    ]
  },
  "math": {
    "topic": "数列与乘除关系 · Number patterns and multiplication/division",
    "intro": "依据已核实的SJKC三年级数学上册整数、近似值及运算主题，原创练习；不是课本原题。\nOriginal practice based on verified Year 3 SJKC whole numbers, rounding and operations topics; not textbook questions.",
    "q": [
      [
        "找出数列中缺少的数：4800、4600、？、4200。\nFind the missing number: 4800, 4600, ?, 4200.",
        [
          "4400",
          "4500",
          "4000"
        ],
        0,
        "每次减少200。\nSubtract 200 each time."
      ],
      [
        "写出数字5086的十位近似值。\nRound 5086 to the nearest ten.",
        [
          "5080",
          "5090",
          "5100"
        ],
        1,
        "个位数6大于5，向十位进1。\nThe ones digit is 6, so round up to 5090."
      ],
      [
        "哪一个数能填在□中：□÷4＝37？\nWhich number fits □ ÷ 4 = 37?",
        [
          "138",
          "144",
          "148"
        ],
        2,
        "37×4＝148。\n37 × 4 = 148."
      ],
      [
        "计算：324＋253－142。\nCalculate 324 + 253 − 142.",
        [
          "435",
          "425",
          "445"
        ],
        0,
        "324＋253＝577；577－142＝435。\n324 + 253 = 577; 577 − 142 = 435."
      ],
      [
        "每份手工包用9厘米丝带，准备7份后还剩5厘米。原有多少厘米丝带？\nEach craft kit uses 9 cm of ribbon. After making 7 kits, 5 cm remains. How much ribbon was there at first?",
        [
          "58 cm",
          "68 cm",
          "63 cm"
        ],
        1,
        "先算9×7＝63厘米，再加5厘米得68厘米。\nFirst 9 × 7 = 63 cm; add 5 cm to get 68 cm."
      ]
    ],
    "kbat": [
      "一张长方形贴纸板上有6行，每行9张贴纸。剪掉完整的2行后，哪种算法能找出剩余贴纸？\nA rectangular sheet has 6 rows of 9 stickers. After removing 2 complete rows, which calculation finds the remaining stickers?",
      [
        "6×9－2",
        "6×7",
        "4×9"
      ],
      2,
      "剪掉2行后剩4行，每行9张，共36张。\nFour rows of 9 remain, giving 36 stickers."
    ],
    "open": [
      "用图画或算式说明15×6怎样分成两个较容易计算的乘法。\nUse a drawing or equations to show how 15 × 6 can be split into two easier multiplications.",
      "例如：10×6＋5×6＝60＋30＝90。\nExample: 10 × 6 + 5 × 6 = 60 + 30 = 90."
    ]
  },
  "science": {
    "topic": "科学技能：公平测试与测量 · Fair tests and measurement",
    "intro": "依据已核实的SJKC三年级科学第一课科学技能及DSKP，原创练习；不指定未核实页码。\nOriginal practice based on verified Year 3 SJKC Unit 1 science skills and DSKP; no unverified page numbers.",
    "q": [
      [
        "老师让同学比较三块冰融化的时间。哪种记录表最适合？\nThe teacher asks pupils to compare the melting times of three ice cubes. Which record table is most suitable?",
        [
          "冰块编号、融化时间（分钟）\nIce cube number and melting time (min)",
          "同学姓名、鞋子颜色\nPupil name and shoe colour",
          "冰块编号、铅笔长短\nIce cube number and pencil length"
        ],
        0,
        "应记录每块冰的融化时间和单位。\nRecord each ice cube's melting time and unit."
      ],
      [
        "两只封闭盒子外观一样，甲盒质量120克，乙盒质量87克。根据数据能确定什么？\nTwo sealed boxes look alike. Box A has a mass of 120 g and box B 87 g. What can we be certain of from the data?",
        [
          "甲盒一定装着石头\nBox A must contain stones",
          "乙盒一定是空的\nBox B must be empty",
          "甲盒的质量较大\nBox A has a greater mass"
        ],
        2,
        "质量数据只能确定甲较重，不能确定内容物。\nThe mass data establish that A is heavier, not what is inside."
      ],
      [
        "小组按叶片边缘是否有锯齿分组。哪项资料最有帮助？\nA group sorts leaves by whether their edges are toothed. Which information is most helpful?",
        [
          "叶片的气味\nSmell of the leaves",
          "叶片边缘的近距离图画\nClose-up drawings of the leaf edges",
          "收集者的名字\nNames of collectors"
        ],
        1,
        "边缘图画可显示有无锯齿。\nDrawings of the edges show whether they are toothed."
      ],
      [
        "量筒内原有65毫升水，小心倒掉23毫升。现在的水量是多少？\nA measuring cylinder contains 65 mL of water. Carefully pour out 23 mL. How much remains?",
        [
          "42 mL",
          "88 mL",
          "23 mL"
        ],
        0,
        "65－23＝42毫升。\n65 − 23 = 42 mL."
      ],
      [
        "两次测量同一玩具车的行驶距离分别为73厘米和75厘米。下一步最合理的做法是什么？\nTwo measurements of the distance travelled by the same toy car are 73 cm and 75 cm. What is the most reasonable next step?",
        [
          "把较小的记录擦掉\nErase the smaller reading",
          "不用测量就写100厘米\nWrite 100 cm without measuring",
          "保留记录，并在相同条件下再测一次\nKeep both records and measure again under the same conditions"
        ],
        2,
        "重复测量并保留结果有助于检查可靠性。\nRepeating measurements and retaining results helps check reliability."
      ]
    ],
    "kbat": [
      "想比较不同高度的斜坡对同一个玩具车行驶距离的影响。甲用较高斜坡，乙用较低斜坡。哪项安排最公平？\nTo compare how ramp height affects the distance travelled by the same toy car, group A uses a higher ramp and B a lower ramp. Which arrangement is fairest?",
      [
        "甲推车，乙不推车\nA pushes the car; B does not",
        "使用相同的车和表面，从斜坡顶端不推车放手\nUse the same car and surface, releasing it without pushing from the top",
        "两组使用不同种类的车\nUse different types of cars"
      ],
      1,
      "改变斜坡高度，其他可控制条件保持一致。\nChange ramp height while keeping other controllable conditions the same."
    ],
    "open": [
      "设计一项比较两种球弹跳高度的简单实验，说出要记录的资料以及一个不变条件。\nDesign a simple test comparing the bounce height of two balls. Name what to record and one condition to keep the same.",
      "例如：从相同高度在同一地面放手，记录第一次弹跳高度（厘米）。\nExample: drop from the same height on the same surface and record first bounce height (cm)."
    ]
  },
  "english": {
    "topic": "Describing objects and following instructions",
    "intro": "Original Year 3 SJK English practice based on KSSR Semakan 2017 DSKP; exact textbook page sequence not asserted.",
    "q": [
      [
        "There are four red balls and one green ball. Which sentence is true?",
        [
          "There is only one red ball.",
          "There are five balls altogether.",
          "There are four green balls."
        ],
        1,
        "Four plus one makes five."
      ],
      [
        "Choose the word to complete this instruction: '___ your name at the top of the page.'",
        [
          "Drink",
          "Wear",
          "Write"
        ],
        2,
        "Write is the action needed."
      ],
      [
        "Read: 'First wash the apple. Next, put it on a plate.' What comes first?",
        [
          "Wash the apple.",
          "Put it on a plate.",
          "Eat the apple."
        ],
        0,
        "First introduces the initial step."
      ],
      [
        "The boxes belong to the twins. They are ___ boxes.",
        [
          "his",
          "their",
          "her"
        ],
        1,
        "Their refers to more than one owner."
      ],
      [
        "Which word completes the description: 'The pillow is not hard. It is ___.'",
        [
          "loud",
          "long",
          "soft"
        ],
        2,
        "Soft is the opposite of hard in this context."
      ]
    ],
    "kbat": [
      "A sign says 'Please return all games before leaving'. Kim has finished playing, but a friend is still using one game. What should Kim say before they leave?",
      [
        "Let's return the games when you finish.",
        "Let's leave the games on the floor.",
        "Let's take the games home."
      ],
      0,
      "The instruction says all games must be returned before leaving."
    ],
    "open": [
      "Write two ordered instructions for preparing your desk for homework. Begin with First and Next.",
      "Example: First, clear the desk. Next, put your pencil and notebook on it."
    ]
  },
  "bm": {
    "topic": "Kata kerja, kata hubung dan arahan",
    "intro": "Latihan asli berdasarkan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1 dan pemahaman); urutan halaman tidak dinyatakan.",
    "q": [
      [
        "Adik menggunakan gunting untuk ___ gambar daripada kertas.",
        [
          "menggunting",
          "menjahit",
          "menampal"
        ],
        0,
        "Menggunting ialah perbuatan memotong dengan gunting."
      ],
      [
        "Dina mahu bermain di luar, ___ cuaca terlalu panas.",
        [
          "atau",
          "tetapi",
          "lalu"
        ],
        1,
        "Tetapi menghubungkan dua perkara yang bertentangan."
      ],
      [
        "Pilih perkataan yang sesuai bagi arahan: '___ pintu perlahan-lahan supaya bayi tidak terjaga.'",
        [
          "Lompat",
          "Minum",
          "Tutup"
        ],
        2,
        "Tutup ialah kata kerja yang sesuai dengan pintu."
      ],
      [
        "Baca: Selepas menyusun buku, Wei Ming mengelap rak. Apakah yang dilakukannya dahulu?",
        [
          "Menyusun buku",
          "Mengelap rak",
          "Mencuci tingkap"
        ],
        0,
        "Perkataan selepas menunjukkan buku disusun terlebih dahulu."
      ],
      [
        "Pilih kata nama am yang merujuk kepada orang.",
        [
          "Melaka",
          "jururawat",
          "berjalan"
        ],
        1,
        "Jururawat ialah kata nama am bagi seseorang yang menjalankan tugas kejururawatan."
      ]
    ],
    "kbat": [
      "Kelas kamu mahu menampal poster di papan kenyataan, tetapi ruangnya terhad. Cadangan manakah paling sesuai?",
      [
        "Tampal poster baharu di atas semua poster lama.",
        "Letakkan poster di lantai.",
        "Susun poster mengikut saiz dan kosongkan ruang bagi poster baharu dengan izin guru."
      ],
      2,
      "Susunan dan kebenaran guru membantu menggunakan ruang tanpa merosakkan poster lain."
    ],
    "open": [
      "Tulis dua arahan untuk menjaga buku pinjaman supaya kekal bersih.",
      "Contoh: Balut buku dengan kemas. Jangan makan ketika membaca."
    ]
  }
}
,
{
  "date": "2026-12-31",
  "chineseDay": 17,
  "otherDay": 14,
  "chinese": {
    "topic": "百衲被的故事：补、旧、密",
    "note": "依据此前核实的《百衲被的故事》第19–20页认读及习写字表；今天认读补、旧、密，习写补、密。阅读与练习为原创，不是课文原文。",
    "words": [
      [
        "补",
        "bǔ",
        "衤＋卜；注意衣字旁有两点",
        "补衣、补充"
      ],
      [
        "旧",
        "jiù",
        "竖＋日",
        "旧衣、旧书"
      ],
      [
        "密",
        "mì",
        "宀＋必＋山；下方是山",
        "密集、秘密"
      ]
    ],
    "writing": [
      "补",
      "密"
    ],
    "review": [
      [
        "‘花瓶不小心掉在地上，摔碎了。’如果把‘碎’改成‘旧’，句子的意思为什么不一样？",
        [
          "碎表示破成小块，旧表示不是新的",
          "碎表示颜色，旧表示大小",
          "两个字的意思完全相同"
        ],
        0,
        "碎和旧的意思不同；旧物不一定破碎。"
      ],
      [
        "从字形判断，‘棉’和哪一个字有相同的部首？",
        [
          "针",
          "板",
          "缝"
        ],
        1,
        "棉和板都是木字旁。"
      ]
    ],
    "qs": [
      [
        "弟弟写了一句话：‘我忘了一个字，现在把它写上去。’哪个词表示他的动作？",
        [
          "补写",
          "旧书",
          "密集"
        ],
        0,
        "补写是把漏写的内容加上。"
      ],
      [
        "‘这件衣服虽然旧了，却很干净。’从句中能知道什么？",
        [
          "衣服一定破了",
          "衣服不是新的",
          "衣服刚买来"
        ],
        1,
        "旧表示使用过或存在已久，不一定破损。"
      ],
      [
        "图书角的书一本紧挨着一本，几乎没有空隙。用哪个词来形容？",
        [
          "粗心",
          "稀少",
          "密集"
        ],
        2,
        "密集表示排列得很紧。"
      ]
    ],
    "story": "教室里的布偶少了一只耳朵。阿宁找出一件洗干净的旧衣，请老师剪下一小块布，补好布偶。老师用细密的针脚缝好边缘，阿宁又为布偶画了一张名牌。现在布偶可以回到阅读角陪伴大家了。",
    "read": [
      [
        "阿宁为什么找出旧衣？",
        [
          "想把旧衣送给老师",
          "想找材料修好布偶",
          "想做一张名牌"
        ],
        1,
        "旧衣提供了修补布偶所需的布料。"
      ],
      [
        "故事的最后一句说明修补的结果是什么？",
        [
          "布偶可以重新供大家使用",
          "布偶变成了新衣",
          "阅读角关闭了"
        ],
        0,
        "布偶回到阅读角，表示它又可以使用。"
      ]
    ],
    "challenge": [
      [
        "‘密’与‘蜜’容易混淆。根据意思选择：蜂（　）的味道很甜；树林十分茂（　）。",
        [
          "密、密",
          "蜜、蜜",
          "蜜、密"
        ],
        2,
        "蜂蜜是蜜；茂密用密。蜜是扩展辨析字，不列入习写。"
      ]
    ],
    "kbat": [
      "班上有两只需要修补的布偶。一只缺纽扣，另一只布边裂开。阿宁只有一小片旧布，没有纽扣。怎样分配材料最合理？",
      [
        "把旧布全部塞进缺纽扣的布偶",
        "先用旧布补裂开的布边，再请老师找合适的纽扣",
        "把两个布偶都丢掉"
      ],
      1,
      "裂开的布边需要布料；缺纽扣的布偶需要合适的配件。按需要分配材料。"
    ],
    "open": [
      "用‘旧’和‘补’写两句话，说明一件物品怎样恢复用途。",
      "例如：我的旧雨衣有一个小洞。请大人补好后，我就可以继续用了。"
    ]
  },
  "math": {
    "topic": "数位关系与解决问题 · Place value and problem solving",
    "intro": "依据SJKC三年级KSSR Semakan 2017数学上册数位、近似值（第15–17页）及乘除法（第48、55页）已核实范围，原创复习与应用。\nOriginal revision and application based on the previously verified Year 3 SJKC textbook scope: place value, rounding (pp. 15–17), multiplication and division (pp. 48, 55).",
    "q": [
      [
        "把3,759中的十位数字换成2，其他数字不变。新数是多少？\nReplace the tens digit in 3,759 with 2, leaving the other digits unchanged. What is the new number?",
        [
          "3,729",
          "3,259",
          "3,752"
        ],
        0,
        "十位的5换成2，得到3,729。\nReplace the 5 in the tens place with 2 to get 3,729."
      ],
      [
        "4,249的百位近似值与4,250的百位近似值分别是多少？\nWhat are the rounded values of 4,249 and 4,250 to the nearest hundred, respectively?",
        [
          "4,300、4,300",
          "4,200、4,300",
          "4,200、4,200"
        ],
        1,
        "十位数字小于5不进1，等于5或大于5进1。4,249取4,200；4,250取4,300。\nA tens digit below 5 rounds down; 5 or above rounds up. 4,249 rounds to 4,200 and 4,250 to 4,300."
      ],
      [
        "小组用24枚棋子排成每行6枚的长方形。要增加一整行，一共有多少枚？\nA group arranges 24 counters in a rectangle with 6 in each row. How many counters will there be after adding one whole row?",
        [
          "25",
          "28",
          "30"
        ],
        2,
        "步骤1：新的一行有6枚。步骤2：24＋6＝30枚。\nStep 1: A new row has 6 counters. Step 2: 24 + 6 = 30 counters."
      ],
      [
        "哪一道除法算式有余数？\nWhich division has a remainder?",
        [
          "45 ÷ 5",
          "58 ÷ 7",
          "63 ÷ 9"
        ],
        1,
        "58＝7×8＋2，余数为2。其他两道都能整除。\n58 = 7 × 8 + 2, so the remainder is 2. The other two divisions are exact."
      ],
      [
        "一盒彩色积木有白色112块、蓝色235块和红色321块。去掉蓝色积木后，剩下多少块？\nA box has 112 white, 235 blue and 321 red blocks. How many blocks remain after the blue blocks are removed?",
        [
          "433",
          "556",
          "668"
        ],
        0,
        "直接加剩下的两种：112＋321＝433。\nAdd the two remaining colours: 112 + 321 = 433."
      ],
      [
        "哪一个算式的答案是偶数？\nWhich expression has an even answer?",
        [
          "7×9",
          "81÷3",
          "13×4"
        ],
        2,
        "7×9＝63，81÷3＝27，13×4＝52。52是偶数。\n7 × 9 = 63, 81 ÷ 3 = 27, and 13 × 4 = 52. 52 is even."
      ]
    ],
    "kbat": [
      "学校两组收集回收纸。甲组有2,449张，乙组有2,451张。两组的同学把各自数量写成百位近似值。哪项评论合理？\nTwo school groups collect paper for recycling. Group A collects 2,449 sheets and group B collects 2,451 sheets. Each group rounds its count to the nearest hundred. Which comment is reasonable?",
      [
        "甲和乙实际相差100张纸，因为近似值相差100\nA and B actually differ by 100 sheets because their rounded values differ by 100",
        "实际相差2张，但百位近似值相差100张\nThe actual difference is 2 sheets, but the rounded values differ by 100",
        "实际数量相同，因为两组都超过2,400张\nThe actual counts are equal because both groups have more than 2,400 sheets"
      ],
      1,
      "步骤1：2,451－2,449＝2。步骤2：两数分别取2,400和2,500；近似值不能代替精确数量。\nStep 1: 2,451 − 2,449 = 2. Step 2: They round to 2,400 and 2,500 respectively; rounded values cannot replace exact counts."
    ],
    "open": [
      "写出一个四位数，它的千位近似值是6,000，百位近似值也是6,000。解释你怎样判断。\nWrite a four-digit number that rounds to 6,000 to both the nearest thousand and the nearest hundred. Explain your choice.",
      "例如：5,982。百位近似值看十位8而进1；千位近似值看百位9而进1，所以两个答案都是6,000。\nExample: 5,982. The tens digit 8 rounds up to the next hundred, and the hundreds digit 9 rounds up to the next thousand, giving 6,000 in both cases."
    ]
  },
  "science": {
    "topic": "科学技能：分类规则、证据与记录 · Science skills: classification rules, evidence and records",
    "intro": "依据此前核实的SJKC三年级科学第一课科学技能及DSKP，原创复习与情境应用。\nOriginal revision and contextual practice based on the previously verified Year 3 SJKC science skills unit and DSKP.",
    "q": [
      [
        "小组把物品分成两组：硬币、金属钥匙为第一组；橡皮、塑料梳为第二组。他们最可能根据什么特征分类？\nA group sorts objects into two groups: a coin and metal key in group 1; an eraser and plastic comb in group 2. What property is most likely used?",
        [
          "物品的材料是否为金属\nWhether the objects are made of metal",
          "物品是否有轮子\nWhether the objects have wheels",
          "物品是否能吃\nWhether the objects are edible"
        ],
        0,
        "第一组是金属物品，第二组不是。其他特征不能区分这两组。\nGroup 1 contains metal objects and group 2 does not. The other properties do not separate the groups."
      ],
      [
        "老师展示一块海绵，同学想记录它的孔洞。哪种记录能最清楚地展示孔洞的分布？\nA teacher shows a sponge. Pupils want to record its holes. Which record most clearly shows how the holes are distributed?",
        [
          "只写海绵的质量\nWrite only the sponge's mass",
          "画出海绵并标出孔洞位置\nDraw the sponge and mark the positions of the holes",
          "只记录观察日期\nRecord only the date"
        ],
        1,
        "有标记的图画能显示孔洞的位置和分布。\nA labelled drawing can show the positions and distribution of the holes."
      ],
      [
        "甲同学说：‘杯里有三颗气泡。’乙同学说：‘气泡可能来自杯底。’哪一句是直接观察？\nPupil A says, 'There are three bubbles in the cup.' Pupil B says, 'The bubbles might have come from the bottom.' Which is a direct observation?",
        [
          "两句都是推断\nBoth are inferences",
          "乙同学的话\nPupil B's statement",
          "甲同学的话\nPupil A's statement"
        ],
        2,
        "气泡数量可以直接看到；气泡来源的说法是推断。\nThe number of bubbles can be seen directly; the suggested source is an inference."
      ],
      [
        "同学用秒表记录摆动玩具的时间。甲记录18秒，乙记录25秒。哪一项陈述正确？\nPupils time moving toys with a stopwatch. A records 18 seconds and B records 25 seconds. Which statement is correct?",
        [
          "乙的记录比甲多7秒\nB's recorded time is 7 seconds longer than A's",
          "甲的记录比乙多7秒\nA's recorded time is 7 seconds longer than B's",
          "两者时间一样\nBoth times are the same"
        ],
        0,
        "25－18＝7秒。\n25 − 18 = 7 seconds."
      ],
      [
        "要向另一组描述一个装有水的瓶子，哪项记录提供最多可以检查的资料？\nTo describe a bottle containing water to another group, which record gives the most checkable information?",
        [
          "一个漂亮的瓶子\nA pretty bottle",
          "瓶子很特别\nThe bottle is special",
          "透明瓶子，里面有150毫升水\nA clear bottle containing 150 mL of water"
        ],
        2,
        "透明是可观察特征，150毫升是有单位的测量结果。\nTransparency is observable, and 150 mL is a measurement with a unit."
      ]
    ],
    "kbat": [
      "一组同学测量同一张纸的长度。记录表上写着：甲 21厘米，乙 210毫米，丙 21毫米。哪项判断最合理？（1厘米＝10毫米）\nA group measures the same sheet of paper. The table shows A: 21 cm, B: 210 mm, C: 21 mm. Which conclusion is best? (1 cm = 10 mm)",
      [
        "三人结果完全一致\nAll three results agree",
        "甲和乙一致，应检查丙的读数或单位\nA and B agree; C's reading or unit should be checked",
        "乙的记录一定错误，因为数字最大\nB's record must be wrong because its number is greatest"
      ],
      1,
      "21厘米＝210毫米；21毫米不等于21厘米，应该重新检查丙的记录。\n21 cm = 210 mm; 21 mm is not 21 cm, so C's record should be checked."
    ],
    "open": [
      "桌上有一个木夹、塑料夹、木方块和塑料方块。设计两种不同的分类规则，并各举一组物品。\nThere is a wooden clip, plastic clip, wooden block and plastic block on a table. Make two different classification rules and give one example group for each.",
      "例如：按材料分，木夹和木方块同组；按物品形状或用途分，木夹和塑料夹同组。\nExample: by material, group the wooden clip with the wooden block; by object shape or use, group the wooden clip with the plastic clip."
    ]
  },
  "english": {
    "topic": "Reading messages and choosing precise words",
    "intro": "Original Year 3 SJK practice within the previously verified Get Smart Plus 3 and DSKP scope: vocabulary, simple present, questions and short-text comprehension.",
    "q": [
      [
        "Choose the sentence that describes an action happening every Tuesday.",
        [
          "The bell is ringing now.",
          "Maya visits the book corner on Tuesdays.",
          "I found a shell yesterday."
        ],
        1,
        "The simple present with 'on Tuesdays' describes a regular action."
      ],
      [
        "A: Whose cap is on the chair? B: It belongs to Ben. It is ___ cap.",
        [
          "his",
          "our",
          "your"
        ],
        0,
        "'His' shows that the cap belongs to Ben."
      ],
      [
        "Read: 'Meet at the school gate at 9. Bring a hat. We will walk to the park.' What should pupils wear or bring to protect their heads from the sun?",
        [
          "A notebook",
          "A ball",
          "A hat"
        ],
        2,
        "The message asks pupils to bring a hat."
      ],
      [
        "The book is between the clock and the plant. Which picture description matches?",
        [
          "Clock — book — plant",
          "Book — plant — clock",
          "Plant — clock — book"
        ],
        0,
        "The book is in the middle, between both objects."
      ],
      [
        "Choose the best reply. 'How many pets have you got?'",
        [
          "At home.",
          "I've got two.",
          "Yes, I like pets."
        ],
        1,
        "'How many' asks for a number."
      ],
      [
        "The lunch box has no lid. Which word means the part that covers its top?",
        [
          "Handle",
          "Corner",
          "Lid"
        ],
        2,
        "A lid is a cover placed over the top of a container."
      ]
    ],
    "kbat": [
      "Read: 'The blue team practises indoors on rainy days and outdoors on sunny days.' It is raining today. A new player is waiting outside. What should you tell the player?",
      [
        "We always practise outside.",
        "Come inside today because it is raining.",
        "Wait outside until tomorrow."
      ],
      1,
      "Use the team's rule and today's weather to choose the correct place."
    ],
    "open": [
      "Write a short message to a friend who will visit you. Tell them where to meet and one thing to bring.",
      "Example: Meet me at the playground gate. Please bring your skipping rope."
    ]
  },
  "bm": {
    "topic": "Kata ganti nama diri, kata adjektif dan pemahaman",
    "intro": "Latihan asli berpandukan skop DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3 (5.1.1–5.1.4) dan kosa kata harian; bukan soalan asal buku teks.",
    "q": [
      [
        "Baca dialog: Mei berkata kepada Rani, '___ hendak meminjam pembaris kamu.' Pilih kata ganti nama diri yang sesuai.",
        [
          "Dia",
          "Mereka",
          "Saya"
        ],
        2,
        "Saya digunakan untuk merujuk diri sendiri apabila bercakap."
      ],
      [
        "Pilih perkataan yang menunjukkan perasaan: 'Siva berasa ___ apabila adiknya selamat pulang.'",
        [
          "lega",
          "licin",
          "bulat"
        ],
        0,
        "Lega ialah perasaan apabila kebimbangan berkurang."
      ],
      [
        "Pilih penjodoh bilangan yang sesuai: dua ___ kasut.",
        [
          "biji",
          "pasang",
          "keping"
        ],
        1,
        "Kasut yang berpasangan menggunakan penjodoh bilangan pasang."
      ],
      [
        "Baca: Mei Ling meletakkan biji benih di dalam bekas. Dia menulis nama biji benih pada label. Apakah tujuan label itu?",
        [
          "Untuk menjadikan bekas lebih berat",
          "Untuk menutup bekas",
          "Untuk mengenal pasti biji benih"
        ],
        2,
        "Label membantu mengenal pasti isi bekas."
      ],
      [
        "Pilih kata kerja yang paling tepat: Ayah menggunakan kunci untuk ___ mangga pada pagar.",
        [
          "membuka",
          "menjahit",
          "menyusun"
        ],
        0,
        "Kunci digunakan untuk membuka mangga (kunci mangga)."
      ],
      [
        "Pilih ayat yang menggunakan kata nama khas dengan betul.",
        [
          "Saya melihat seekor kucing di taman.",
          "Kami melawat Melaka semasa cuti.",
          "Ibu membeli buah di pasar."
        ],
        1,
        "Melaka ialah kata nama khas bagi sebuah tempat."
      ]
    ],
    "kbat": [
      "Baca: 'Nora membawa dua buah bakul. Satu bakul digunakan untuk buku yang bersih. Satu lagi digunakan untuk buku yang perlu dibaiki.' Rakan Nora meletakkan buku yang koyak bersama buku bersih. Apakah nasihat paling sesuai?",
      [
        "Asingkan buku yang koyak ke dalam bakul buku yang perlu dibaiki.",
        "Buang semua buku bersih.",
        "Campurkan kedua-dua jenis buku supaya sukar dicari."
      ],
      0,
      "Buku yang koyak perlu dibaiki, jadi buku itu patut diletakkan dalam bakul yang betul."
    ],
    "open": [
      "Bina dua ayat tentang aktiviti bersama keluarga. Gunakan kata ganti nama diri kami dalam satu ayat dan kata adjektif gembira dalam ayat yang lain.",
      "Contoh: Kami bermain congkak di rumah. Adik berasa gembira ketika menang."
    ]
  }
}
,
{
  "date": "2027-01-01",
  "chineseDay": 18,
  "otherDay": 15,
  "chinese": {
    "topic": "百衲被的故事：者、厚、德",
    "note": "依据此前核实的《百衲被的故事》第19–20页认读及习写字表，认读及习写者、厚、德；阅读与练习均为原创，非课文原文。",
    "words": [
      [
        "者",
        "zhě",
        "上部是耂形，下部是日",
        "读者、作者"
      ],
      [
        "厚",
        "hòu",
        "厂字头，里面是日和子",
        "厚纸、厚道"
      ],
      [
        "德",
        "dé",
        "彳字旁；右下有心，心上有一横",
        "品德、美德"
      ]
    ],
    "writing": [
      "者",
      "厚",
      "德"
    ],
    "review": [
      [
        "‘旧’有相反的意思。哪一组词用相反的字描述两本书？",
        [
          "旧书和新书",
          "旧书和破书",
          "新书和好书"
        ],
        0,
        "旧的反义词是新；破和好不表示同一组对应关系。"
      ],
      [
        "如果用‘棉布’来做书套，哪个字说明布的材料？",
        [
          "布",
          "套",
          "棉"
        ],
        2,
        "棉表示棉花制成的材料。"
      ]
    ],
    "qs": [
      [
        "图书馆举行故事分享会。写书的人叫作者，读书的人可以称为什么？",
        [
          "读者",
          "厚纸",
          "德行"
        ],
        0,
        "读者指阅读的人。"
      ],
      [
        "美术老师要做一张不容易弯曲的卡片，在薄纸与厚纸中应该选哪一种？",
        [
          "薄纸",
          "厚纸",
          "废纸屑"
        ],
        1,
        "厚纸通常比同种薄纸更不易弯曲。"
      ],
      [
        "同学捡到别人的钱，主动交给老师。这种诚实的行为体现什么？",
        [
          "损坏",
          "密集",
          "美德"
        ],
        2,
        "诚实是值得学习的好品德。"
      ]
    ],
    "story": "班上办了一个小小读书交换会。管理员小岚用厚纸做了借书卡，请每位读者写下书名。午休时，有人忘了还书，小岚先问清楚情况，再提醒他下午归还。那位同学说了谢谢，并遵守了约定。",
    "read": [
      [
        "小岚用厚纸做什么？",
        [
          "书包",
          "借书卡",
          "教室门牌"
        ],
        1,
        "短文说明用厚纸制作借书卡。"
      ],
      [
        "哪件事表现那位同学守信用？",
        [
          "参加午休",
          "拿走借书卡",
          "按约定归还书本"
        ],
        2,
        "遵守约定归还借到的书表现守信用。"
      ]
    ],
    "challenge": [
      [
        "‘者’可以指做某件事的人。根据这个规律，‘歌唱者’最可能指谁？",
        [
          "听歌的人",
          "唱歌的人",
          "制作椅子的人"
        ],
        1,
        "歌唱者是进行歌唱活动的人。"
      ]
    ],
    "kbat": [
      "两位同学轮流借同一本故事书。第一位还没读完，第二位明天也要读。哪种安排能照顾两人的需要，并表现守信用的美德？",
      [
        "第一位今晚归还，明天第二位按约定借阅，之后再轮流",
        "第一位把书藏起来",
        "第二位不问任何人就拿走书"
      ],
      0,
      "按约定归还和轮流阅读，既照顾彼此的需要，也尊重借书规则。"
    ],
    "open": [
      "说出一件你能做的小事来表现一种美德，并说明为什么。",
      "例如：同学忘了带彩笔，我愿意借给他，因为乐于分享能帮助别人完成作品。"
    ]
  },
  "math": {
    "topic": "数位、乘除与准确计算 · Place value, multiplication and division",
    "intro": "依据此前核实的SJKC三年级数学上册数位、近似值及乘除法（第15–17、48、55页）范围，自编练习。\nOriginal exercises based on the previously verified Year 3 SJKC textbook scope of place value, rounding, multiplication and division (pp. 15–17, 48, 55).",
    "q": [
      [
        "用数字4、1、0、7组成的四位数7,104中，交换千位和个位上的数字，得到什么数？\nIn the four-digit number 7,104, swap the thousands and ones digits. What number do you get?",
        [
          "4,107",
          "7,401",
          "1,704"
        ],
        0,
        "交换7和4，百位1和十位0不变，得4,107。\nSwap 7 and 4; keep 1 in the hundreds place and 0 in the tens place to obtain 4,107."
      ],
      [
        "校门的旧计数牌显示5,680，新计数牌显示5,860。哪一个数较接近6,000？\nAn old counter at the school gate shows 5,680, and a new counter shows 5,860. Which number is closer to 6,000?",
        [
          "5,680",
          "5,860",
          "两数一样接近\nBoth are equally close"
        ],
        1,
        "6,000－5,680＝320；6,000－5,860＝140。140较小。\n6,000 − 5,680 = 320; 6,000 − 5,860 = 140. 140 is smaller."
      ],
      [
        "有54块相同的方形拼图，要把它们全部排成一个完整的长方形。下面哪种排列做不到？\nThere are 54 identical square tiles. You want to arrange all of them in a complete rectangle. Which arrangement is not possible?",
        [
          "9行，每行6块\n9 rows of 6",
          "3行，每行18块\n3 rows of 18",
          "8行，每行7块\n8 rows of 7"
        ],
        2,
        "9×6＝54，3×18＝54；8×7＝56，比现有拼图多2块。\n9 × 6 = 54 and 3 × 18 = 54; 8 × 7 = 56, which is 2 more than available."
      ],
      [
        "一个格子里有12粒棋子。4个这样的格子装满后，再平均分成3堆。哪一个算式表示整个过程？\nOne compartment holds 12 counters. After filling 4 such compartments, split all the counters into 3 equal piles. Which expression represents the whole process?",
        [
          "(12 × 4) ÷ 3",
          "(12 + 4) ÷ 3",
          "(12 ÷ 4) × 3"
        ],
        0,
        "步骤1：12×4＝48，先计算总数。步骤2：48÷3＝16，再平均分。\nStep 1: 12 × 4 = 48 to find the total. Step 2: 48 ÷ 3 = 16 to share equally."
      ],
      [
        "下面哪项能用乘法检查余数除法36÷5＝7余1？\nWhich expression uses multiplication to check 36 ÷ 5 = 7 remainder 1?",
        [
          "7×5＝36",
          "7×5＋1＝36",
          "7×5－1＝36"
        ],
        1,
        "除数乘商再加余数，应等于被除数。5×7＋1＝36。\nThe divisor multiplied by the quotient, plus the remainder, equals the dividend. 5 × 7 + 1 = 36."
      ],
      [
        "写出7,351的千位近似值，再选出正确的理由。\nRound 7,351 to the nearest thousand and choose the correct reason.",
        [
          "8,000，因为十位是5\n8,000 because the tens digit is 5",
          "7,000，因为个位是1\n7,000 because the ones digit is 1",
          "7,000，因为百位是3，小于5\n7,000 because the hundreds digit is 3, below 5"
        ],
        2,
        "找千位近似值时看百位。3小于5，不进1。\nTo round to the nearest thousand, look at the hundreds digit. 3 is below 5, so round down."
      ]
    ],
    "kbat": [
      "学校准备5个小组，每组需要同样多的彩带。共有76厘米，每组用15厘米。小华说还需要4厘米才够。哪项判断正确？\nA school prepares 5 groups, each needing 15 cm of ribbon. There are 76 cm available. Hua says 4 cm more is needed. Which judgement is correct?",
      [
        "小华正确，因为76÷5＝15余1\nHua is correct because 76 ÷ 5 = 15 remainder 1",
        "彩带足够，而且剩1厘米\nThere is enough ribbon, with 1 cm left",
        "彩带刚好，没有剩余\nThere is exactly enough, with none left"
      ],
      1,
      "步骤1：5×15＝75厘米。步骤2：76－75＝1厘米，所以足够。\nStep 1: 5 × 15 = 75 cm. Step 2: 76 − 75 = 1 cm, so there is enough."
    ],
    "open": [
      "设计一个四位数谜语：给出千位数字和百位数字的两条线索，并写出一个可能答案。\nMake a four-digit number riddle: give two clues about its thousands and hundreds digits, and write one possible answer.",
      "例如：千位数字是3，百位数字比千位数字大2。可能答案是3,512。\nExample: The thousands digit is 3, and the hundreds digit is 2 greater. One possible answer is 3,512."
    ]
  },
  "science": {
    "topic": "科学技能：比较资料与清楚沟通 · Science skills: comparing data and clear communication",
    "intro": "自编练习，依据此前核实的SJKC三年级科学第一课科学技能和DSKP，重点为观察、分类、测量、预测与沟通。\nOriginal practice based on the previously verified Year 3 SJKC science skills unit and DSKP, focusing on observation, classification, measuring, predicting and communicating.",
    "q": [
      [
        "一盒积木有圆形、三角形和正方形的红色与黄色积木。若要研究形状的种类，应优先按什么分类？\nA box has red and yellow blocks shaped as circles, triangles and squares. To study the types of shapes, what should pupils group by first?",
        [
          "颜色\nColour",
          "形状\nShape",
          "摆放的位置\nPosition in the box"
        ],
        1,
        "研究形状种类时，按形状分类最符合目的。\nGrouping by shape best matches the purpose of studying shapes."
      ],
      [
        "老师问：‘谁能准确描述铃声？’哪项答案最符合观察？\nThe teacher asks, 'Who can accurately describe the bell sound?' Which answer best describes an observation?",
        [
          "我听见连续三声响声\nI heard three successive rings",
          "铃一定是昨天买的\nThe bell must have been bought yesterday",
          "铃明天一定会坏掉\nThe bell will definitely break tomorrow"
        ],
        0,
        "听见三次响声是听觉观察，另外两项不是直接观察。\nHearing three rings is a direct observation; the other statements are not."
      ],
      [
        "桌上有三根线，最长的尺只有15厘米，其中一根线明显更长。哪种方法适合测那根线？\nOn a table there are three strings. The longest available ruler is only 15 cm and one string is clearly longer. Which method is suitable for measuring that string?",
        [
          "猜一个数值\nGuess a number",
          "把线揉成一团量宽度\nRoll it into a ball and measure the width",
          "把线拉直，分段量长度再相加\nLay the string straight, measure consecutive sections and add their lengths"
        ],
        2,
        "分段测量并相加，可以得到较长物体的长度。\nMeasuring sections and adding their lengths can give the total length."
      ],
      [
        "观察一只纸船：它放在水面上2分钟仍然浮着，但纸已湿。下一项合理的预测是什么？\nA paper boat is still floating after 2 minutes, but the paper is wet. Which prediction is reasonable?",
        [
          "它一定会变成金属\nIt will definitely become metal",
          "继续浸湿后，它可能失去形状而下沉\nIf it becomes more soaked, it may lose its shape and sink",
          "它一定永远不会下沉\nIt will definitely never sink"
        ],
        1,
        "湿纸可能变软；预测是根据证据提出的可能结果，不是保证。\nWet paper may soften; a prediction is a possible outcome based on evidence, not a guarantee."
      ],
      [
        "小组测得三只空容器的质量分别为18克、52克、31克。报告中要将质量从轻到重排列。哪项正确？\nA group measures three empty containers with masses of 18 g, 52 g and 31 g. The report should list them from lightest to heaviest. Which is correct?",
        [
          "18 g, 31 g, 52 g",
          "52 g, 31 g, 18 g",
          "31 g, 18 g, 52 g"
        ],
        0,
        "18小于31，31小于52。\n18 is less than 31, and 31 is less than 52."
      ]
    ],
    "kbat": [
      "小组想了解纸飞机飞行距离。记录表上有两次飞行：甲4米，乙6米。两架纸飞机的折法相同，但甲是小明放飞的，乙是老师放飞的。哪项报告最谨慎？\nA group investigates paper aeroplane flight distance. Two flights are recorded: A, 4 m; B, 6 m. The planes are folded in the same way, but Ming launched A and the teacher launched B. Which report is most cautious?",
      [
        "纸飞机乙一定比较好\nPlane B must be better",
        "距离相差2米，但放飞的人不同，不能确定是纸飞机的差别造成的\nThe distances differ by 2 m, but different people launched them, so we cannot tell whether the planes caused the difference",
        "两架飞行距离完全相同\nBoth flew exactly the same distance"
      ],
      1,
      "6－4＝2米，但放飞方式可能不同，现有证据不足以推断原因。\n6 − 4 = 2 m, but launching methods may differ, so the evidence is insufficient to establish the cause."
    ],
    "open": [
      "想知道一支蜡笔在一周内变短了多少。你会在什么时候测量？应该怎样记录？\nYou want to find out how much a crayon shortens in one week. When would you measure it, and how would you record the measurements?",
      "例如：周一开始使用前量一次，周日最后使用后再量一次；写下日期和长度（厘米），然后用原长度减最后的长度。\nExample: Measure before use on Monday and after final use on Sunday; record dates and lengths in cm, then subtract the final length from the initial length."
    ]
  },
  "english": {
    "topic": "Short descriptions and reading for clues",
    "intro": "Original Year 3 SJK practice within the previously verified Get Smart Plus 3 and DSKP scope: vocabulary, grammar, comprehension and writing.",
    "q": [
      [
        "Read: 'I have four legs and a long tail. I purr when I am happy.' What animal is speaking?",
        [
          "A fish",
          "A cat",
          "A duck"
        ],
        1,
        "A cat has four legs, often a long tail, and can purr."
      ],
      [
        "There ___ two windows in my classroom.",
        [
          "is",
          "am",
          "are"
        ],
        2,
        "Use 'are' with the plural noun 'two windows'."
      ],
      [
        "Which question matches the answer 'It's under the bench'?",
        [
          "Where is the ball?",
          "Who's at the gate?",
          "What's your name?"
        ],
        0,
        "'Where' asks about location."
      ],
      [
        "Read: 'The shop sells bread, cakes and buns.' Which word names a person who makes bread?",
        [
          "A pilot",
          "A baker",
          "A swimmer"
        ],
        1,
        "A baker makes bread and other baked food."
      ],
      [
        "The classroom door is open, but the window is shut. Which sentence means the same thing as the second part?",
        [
          "The window is wide.",
          "The window is dirty.",
          "The window is closed."
        ],
        2,
        "'Shut' and 'closed' can have the same meaning."
      ],
      [
        "Choose the correct sentence for a group of three girls.",
        [
          "The girls are drawing.",
          "The girls is drawing.",
          "The girls am drawing."
        ],
        0,
        "Use 'are' with a plural subject in the present continuous."
      ]
    ],
    "kbat": [
      "Read: 'The school garden is behind the hall. The playground is next to the hall.' Sam wants to meet his friend at the garden but says, 'I'll meet you beside the hall.' What is the clearest correction?",
      [
        "The garden is behind the hall, not next to it.",
        "The school has a hall.",
        "Meet me anywhere."
      ],
      0,
      "The correct message uses the directions in the description to prevent confusion."
    ],
    "open": [
      "Write two clues about an object in your school bag without naming it. Then write its name as the answer.",
      "Example: It is small. I use it to rub out pencil marks. Answer: an eraser."
    ]
  },
  "bm": {
    "topic": "Kata nama, kata adjektif dan ayat mudah",
    "intro": "Latihan asli berpandukan DSKP KSSR Semakan 2017 Bahasa Melayu SJK Tahun 3, 5.1.1–5.1.4; kosa kata, tatabahasa dan pemahaman.",
    "q": [
      [
        "Pilih kata adjektif yang menunjukkan sifat permukaan: Jalan yang terkena minyak mungkin menjadi ___.",
        [
          "licin",
          "merdu",
          "manis"
        ],
        0,
        "Licin menerangkan permukaan yang mudah menyebabkan sesuatu tergelincir."
      ],
      [
        "Pilih penjodoh bilangan yang sesuai: se___ rantai.",
        [
          "batang",
          "utas",
          "ekor"
        ],
        1,
        "Utas digunakan bagi rantai atau tali."
      ],
      [
        "Baca: Hana menyimpan tiga biji guli di dalam laci. Guli yang keempat diletakkan di atas meja. Di manakah guli yang keempat?",
        [
          "Di dalam beg",
          "Di dalam laci",
          "Di atas meja"
        ],
        2,
        "Ayat kedua menyatakan tempat guli yang keempat."
      ],
      [
        "Pilih kata nama am yang merujuk kepada tempat.",
        [
          "perpustakaan",
          "menolong",
          "cerah"
        ],
        0,
        "Perpustakaan ialah nama am bagi tempat membaca dan meminjam buku."
      ],
      [
        "Pilih kata kerja yang menunjukkan tindakan yang boleh dilakukan dengan telinga.",
        [
          "menyentuh",
          "mendengar",
          "menghidu"
        ],
        1,
        "Telinga digunakan untuk mendengar bunyi."
      ],
      [
        "Lengkapkan ayat dengan kata ganti nama diri: 'Ravi dan Kumar sedang bermain. ___ bermain dengan gembira.'",
        [
          "Beliau",
          "Saya",
          "Mereka"
        ],
        2,
        "Mereka merujuk kepada lebih daripada seorang yang diperkatakan."
      ]
    ],
    "kbat": [
      "Baca: Murid-murid dikehendaki menyiram pokok pada waktu pagi. Hari ini tanah di dalam pasu sudah sangat basah selepas hujan. Apakah pesanan yang sesuai kepada guru sebelum murid menyiram pokok?",
      [
        "Cikgu, tanah masih basah selepas hujan. Perlukah kami menyiram pokok hari ini?",
        "Cikgu, kami pasti tanah itu kering walaupun belum memeriksanya.",
        "Cikgu, kami mahu menyiram semua pokok tanpa melihat tanah."
      ],
      0,
      "Ayat ini menggunakan maklumat tentang keadaan tanah dan meminta arahan guru sebelum bertindak."
    ],
    "open": [
      "Tulis dua ayat yang menggunakan kata adjektif berkaitan bunyi, iaitu bising dan merdu.",
      "Contoh: Dewan itu bising ketika rehat. Suara penyanyi itu merdu."
    ]
  }
}
,
{
  "date": "2027-01-02",
  "chineseDay": 19,
  "otherDay": 16,
  "chinese": {
    "topic": "百衲被的故事：字词与生活应用复习",
    "note": "《百衲被的故事》第19–20页已核实字表的巩固练习；新课字表暂未核实，今日不引入未经核实的新习写字。短文原创。",
    "words": [
      [
        "补",
        "bǔ",
        "衤＋卜",
        "补习、补充、修补"
      ],
      [
        "厚",
        "hòu",
        "厂内有日、子",
        "厚实、厚书"
      ],
      [
        "德",
        "dé",
        "彳旁，右下心",
        "美德、品德"
      ]
    ],
    "writing": [
      "补",
      "厚",
      "德"
    ],
    "review": [
      [
        "观察“补”的左边：衣字旁。哪个字也有衣字旁？",
        [
          "礼",
          "被",
          "树"
        ],
        1,
        "被和补都用衣字旁；礼是示字旁。"
      ],
      [
        "两本同样大小、使用同种纸张的书，一本有200页，另一本有20页。200页的书通常可以怎样形容？",
        [
          "密",
          "碎",
          "厚"
        ],
        2,
        "同种纸张，页数越多通常越厚。"
      ]
    ],
    "qs": [
      [
        "爸爸在菜市场买菜时自备购物袋，省下塑料袋。哪个词能描述这种节省的习惯？",
        [
          "节俭",
          "疲倦",
          "粗心"
        ],
        0,
        "节俭表示不浪费资源。"
      ],
      [
        "“补充资料”的“补”表示什么？",
        [
          "把东西弄碎",
          "把不足的部分加上",
          "把东西藏起来"
        ],
        1,
        "补充是增加不足的内容。"
      ],
      [
        "老师请大家在作品卡的作者栏正确填写信息。该栏应该写什么？",
        [
          "作品的颜色",
          "观众的人数",
          "制作作品的人名"
        ],
        2,
        "作者是创作作品的人。"
      ]
    ],
    "story": "学校举行旧物展览。小芸带来一张旧地图，地图的边缘破了，她请爸爸用纸从背面修补。她还写了一张小卡片，说明地图原来的用途。参观者看了卡片，才知道这是一张爷爷年轻时用过的地图。",
    "read": [
      [
        "小芸从地图的哪一面进行修补？",
        [
          "背面",
          "正面",
          "四周都没有修补"
        ],
        0,
        "短文写明从背面修补。"
      ],
      [
        "如果没有小卡片，参观者最可能不知道什么？",
        [
          "地图是纸做的",
          "地图的来历",
          "地图边缘是否完整"
        ],
        1,
        "小卡片说明爷爷年轻时用过这张地图。"
      ]
    ],
    "challenge": [
      [
        "“德”与“得”都可读 dé。选择正确字填空：好品（　）；（　）到表扬。",
        [
          "得、德",
          "得、得",
          "德、得"
        ],
        2,
        "品德的德表示道德；得到的得表示获得。"
      ]
    ],
    "kbat": [
      "展览中一件旧物不能再使用，但有特别的家庭回忆。怎样介绍它才能让参观者了解它的价值？",
      [
        "只写它的外形和颜色",
        "写出它曾经的用途和背后的故事",
        "为了让它好看，编造一个故事"
      ],
      1,
      "真实的用途和故事能帮助参观者理解旧物的意义。"
    ],
    "open": [
      "用“参观者”和“旧”写一句介绍旧物展览的话。",
      "例如：参观者仔细看着那张旧照片，想了解它的故事。"
    ]
  },
  "math": {
    "topic": "整数比较与运算 · Comparing whole numbers and operations",
    "intro": "依据此前核实的SJKC三年级数学上册整数、近似值、基本运算范围，自编练习。\nOriginal exercises within the previously verified Year 3 SJKC scope of whole numbers, rounding and arithmetic.",
    "q": [
      [
        "两个数都是四位数：6,□28与6,528。若第一个数较大，□可以填什么？\nBoth numbers have four digits: 6,□28 and 6,528. If the first number is greater, which digit can fill □?",
        [
          "4",
          "5",
          "7"
        ],
        2,
        "千位相同，百位7比5大。\nThe thousands digits match, and the hundreds digit 7 is greater than 5."
      ],
      [
        "写出6,794的百位近似值。\nRound 6,794 to the nearest hundred.",
        [
          "6,800",
          "6,700",
          "7,000"
        ],
        0,
        "十位9大于5，向百位进1。\nThe tens digit is 9, so round up to 6,800."
      ],
      [
        "计算16×7。\nCalculate 16 × 7.",
        [
          "102",
          "112",
          "122"
        ],
        1,
        "10×7＋6×7＝70＋42＝112。\n10 × 7 + 6 × 7 = 70 + 42 = 112."
      ],
      [
        "75颗珠子每袋装6颗，最多装满几袋？\nThere are 75 beads. Each bag holds 6 beads. What is the maximum number of full bags?",
        [
          "13",
          "11",
          "12"
        ],
        2,
        "75÷6＝12余3，能装满12袋。\n75 ÷ 6 = 12 remainder 3, so 12 full bags can be filled."
      ],
      [
        "活动室有615张纸，用掉203张，又收到172张。现在有多少张？\nAn activity room has 615 sheets of paper. 203 are used and 172 are received. How many sheets are there now?",
        [
          "584",
          "574",
          "594"
        ],
        0,
        "步骤1：615－203＝412。步骤2：412＋172＝584。\nStep 1: 615 − 203 = 412. Step 2: 412 + 172 = 584."
      ]
    ],
    "kbat": [
      "两条步行路线分别长1,248米和1,252米。如果把两条路线长度写成十位近似值，能判断哪条更短吗？\nTwo walking routes are 1,248 m and 1,252 m long. If both lengths are rounded to the nearest ten, can we tell which route is shorter from the rounded values alone?",
      [
        "可以，第一条的近似值较小\nYes, the first rounded value is smaller",
        "不能，两条的近似值都是1,250米\nNo, both round to 1,250 m",
        "可以，第二条的近似值较小\nYes, the second rounded value is smaller"
      ],
      1,
      "两条都取1,250米；需要原数才能分辨4米的差距。\nBoth round to 1,250 m; the original values are needed to distinguish the 4 m difference."
    ],
    "open": [
      "设计一道包含余数的分组题，写出算式并解释余数表示什么。\nCreate a grouping problem with a remainder, write the calculation and explain what the remainder means.",
      "例如：38颗珠子每组5颗。38÷5＝7余3，表示7组完整珠子和3颗剩余珠子。\nExample: 38 beads in groups of 5. 38 ÷ 5 = 7 remainder 3, meaning 7 full groups and 3 beads left."
    ]
  },
  "science": {
    "topic": "证据、分类与测量 · Evidence, classification and measuring",
    "intro": "依据此前核实的SJKC三年级科学第一课科学技能及DSKP，自编练习。\nOriginal exercises based on the previously verified Year 3 SJKC Unit 1 science skills and DSKP.",
    "q": [
      [
        "两个盒子各有一块物体。甲盒物体能被磁铁吸引，乙盒物体不能。仅凭这个结果能否确定甲盒物体一定是铁？\nTwo boxes each contain an object. The object in A is attracted to a magnet; the object in B is not. Can this result alone prove that A contains iron?",
        [
          "能，一切被吸引的物体都是纯铁\nYes, every attracted object is pure iron",
          "不能，其他含磁性材料的物体也可能被吸引\nNo, objects made with other magnetic materials may also be attracted",
          "能，因为乙盒一定是木头\nYes, because B must contain wood"
        ],
        1,
        "磁铁吸引的物体不一定是纯铁，需更多证据。\nAn attracted object need not be pure iron; more evidence is needed."
      ],
      [
        "用同一个杯子量水，第一次装到标线，第二次只装到标线的一半。哪次水量较大？\nUsing the same cup, the first fill reaches a marked line and the second fill reaches halfway up to that line. Which contains more water?",
        [
          "第一次\nFirst fill",
          "第二次\nSecond fill",
          "一样多\nEqual amounts"
        ],
        0,
        "第一次液面较高，在同一个杯子中体积较大。\nThe first water level is higher, so its volume in the same cup is greater."
      ],
      [
        "在实验桌上看到三个样本：一块硬币、一根铁钉、一张纸。若按形状分类，以下哪个描述最适合用来记录硬币？\nOn a lab table are a coin, an iron nail and a sheet of paper. When sorting by shape, which description is most useful for recording the coin?",
        [
          "可能很贵\nMay be expensive",
          "来自很远的地方\nCame from far away",
          "圆形\nCircular"
        ],
        2,
        "圆形是可以直接观察的形状。\nCircular is a directly observable shape."
      ],
      [
        "小组用容器收集雨水，上午测得12毫升，下午测得19毫升，期间没有倒出水。水量增加了多少？\nA group collects rainwater in a container. They measure 12 mL in the morning and 19 mL in the afternoon, without pouring out any water. How much did the amount increase?",
        [
          "7 mL",
          "31 mL",
          "19 mL"
        ],
        0,
        "19－12＝7毫升。\n19 − 12 = 7 mL."
      ],
      [
        "小组发现一种种子在湿棉花上两天后发芽。哪句预测最谨慎？\nA group finds that a type of seed on damp cotton sprouts after two days. Which prediction is most cautious?",
        [
          "每一颗种子明天一定发芽\nEvery seed will definitely sprout tomorrow",
          "同种健康种子在相似条件下可能发芽\nHealthy seeds of the same type may sprout under similar conditions",
          "所有种子永远不会发芽\nAll seeds will never sprout"
        ],
        1,
        "相似条件支持合理预测，但不能保证每颗种子发芽。\nSimilar conditions support a reasonable prediction, but do not guarantee every seed will sprout."
      ]
    ],
    "kbat": [
      "两组想比较不同大小的纸张能承载多少枚相同硬币。甲用一张纸，乙用两张叠在一起的纸，纸张大小也不同。怎样改进？\nTwo groups want to compare how many identical coins different sizes of paper can support. A uses one sheet and B two stacked sheets; the sheet sizes also differ. How should they improve the test?",
      [
        "同时改变纸张大小和厚度\nChange both paper size and thickness",
        "只比较纸张颜色\nCompare only paper colour",
        "使用相同种类和层数的纸，只改变纸张大小，其他条件一致\nUse the same paper type and number of layers, changing only the paper size and keeping other conditions the same"
      ],
      2,
      "要测试大小的影响，不能同时改变层数和材料。\nTo test the effect of size, do not change the number of layers or material at the same time."
    ],
    "open": [
      "用三个物品举例，说明你如何按表面是否光滑进行分类。\nName three objects and explain how to group them by whether their surfaces are smooth.",
      "例如：光滑组：玻璃瓶、塑料尺；粗糙组：砂纸。观察或安全触摸表面来分组。\nExample: smooth group: glass bottle and plastic ruler; rough group: sandpaper. Group using observation or safe touch."
    ]
  },
  "english": {
    "topic": "Describing places and choosing useful information",
    "intro": "Original exercises within the previously verified Year 3 SJK English DSKP scope; no exact textbook page claimed.",
    "q": [
      [
        "The library is ___ the canteen and the office; there is one building on each side.",
        [
          "between",
          "behind",
          "inside"
        ],
        0,
        "Between means in the middle of two things."
      ],
      [
        "Read: Mia wears an apron when she paints. What does the apron protect?",
        [
          "Her shoes only",
          "Her clothes",
          "Her pencils"
        ],
        1,
        "An apron helps protect clothing from paint."
      ],
      [
        "One person is standing and two people are sitting. Which sentence describes the people who are sitting?",
        [
          "He is sitting.",
          "They is sitting.",
          "They are sitting."
        ],
        2,
        "Use 'they are' for two people."
      ],
      [
        "Read the label: 'Keep dry.' Which place is suitable for the box?",
        [
          "A dry shelf",
          "In a puddle",
          "Under a running tap"
        ],
        0,
        "Keep dry means protect from water."
      ],
      [
        "A: May I use your ruler? B: ___",
        [
          "It is Tuesday.",
          "Of course. Here you are.",
          "I am eight."
        ],
        1,
        "This reply politely gives permission."
      ]
    ],
    "kbat": [
      "A lost property notice says 'A green lunch box with a yellow lid was found near the hall.' You lost a green lunch box with a red lid. What should you tell the teacher?",
      [
        "That lunch box must be mine.",
        "I did not lose anything.",
        "My lunch box is green too, but its lid is red. Could we check if there is another one?"
      ],
      2,
      "The colour of the lid differs; the message gives the relevant clue and asks for a check."
    ],
    "open": [
      "Write one polite request and one suitable reply about borrowing a book.",
      "Example: May I borrow your book, please? Yes, you may."
    ]
  },
  "bm": {
    "topic": "Kata adjektif, kata sendi dan pemahaman",
    "intro": "Latihan asli berdasarkan DSKP Bahasa Melayu SJK Tahun 3 KSSR Semakan 2017, 5.1.1–5.1.4; bukan soalan asal buku teks.",
    "q": [
      [
        "Rasa buah limau yang belum masak biasanya ___.",
        [
          "pahit",
          "masam",
          "masin"
        ],
        1,
        "Masam ialah kata adjektif yang menerangkan rasa limau."
      ],
      [
        "Pilih kata kerja yang menerangkan perbuatan memasukkan air ke dalam gelas.",
        [
          "menggulung",
          "mengikat",
          "menuang"
        ],
        2,
        "Menuang bermaksud mengalirkan cecair daripada satu bekas ke bekas lain."
      ],
      [
        "Aini meletakkan seutas tali ___ dua buah kotak. Satu kotak di sebelah kiri dan satu di sebelah kanan.",
        [
          "di antara",
          "di atas",
          "di bawah"
        ],
        0,
        "Di antara menerangkan kedudukan di tengah-tengah dua benda."
      ],
      [
        "Pilih penjodoh bilangan untuk bunga yang masih pada tangkainya: se___ bunga.",
        [
          "ekor",
          "kuntum",
          "buah"
        ],
        1,
        "Kuntum ialah penjodoh bilangan bagi bunga."
      ],
      [
        "Baca: Rakan-rakan membawa bahan untuk membuat kad. Iman membawa kertas, Ravi membawa gam dan Lina membawa reben. Siapakah yang membawa bahan untuk melekatkan hiasan?",
        [
          "Lina",
          "Iman",
          "Ravi"
        ],
        2,
        "Ravi membawa gam untuk melekatkan hiasan."
      ]
    ],
    "kbat": [
      "Kamu hendak memberikan sekeping kad kepada rakan yang kurang sihat. Ayat manakah paling sesuai untuk menunjukkan keprihatinan?",
      [
        "Semoga kamu cepat sembuh. Berehatlah dan jaga diri.",
        "Kamu mesti datang ke sekolah sekarang.",
        "Kad ini bukan untuk kamu."
      ],
      0,
      "Ucapan ini menyampaikan harapan yang baik dan menunjukkan keprihatinan."
    ],
    "open": [
      "Tulis dua ayat tentang aktiviti membuat kad. Gunakan kata kerja melipat dan menampal.",
      "Contoh: Saya melipat kertas menjadi dua. Saya menampal gambar bunga pada kad."
    ]
  }
},
{
  "date": "2027-01-03",
  "chineseDay": 20,
  "otherDay": 17,
  "chinese": {
    "topic": "星期日轻松复习：从语境理解字词",
    "note": "复习已核实《爸爸的大手》及《百衲被的故事》（第17–20页）的字词，无新字；原创短文。",
    "words": [],
    "writing": [],
    "review": [
      [
        "“粗”在“粗绳”和“粗心”中的意思完全一样吗？",
        [
          "一样，都表示绳子",
          "一样，都表示颜色",
          "不一样，前者指粗细，后者指不仔细"
        ],
        2,
        "同一个字在不同词语中可能有不同的意思。"
      ],
      [
        "把“裁”放进哪个词语最合适？",
        [
          "裁纸",
          "裁太阳",
          "裁声音"
        ],
        0,
        "裁纸是按需要剪纸。"
      ]
    ],
    "qs": [
      [
        "“茂密的树荫”给人的感觉最可能是什么？",
        [
          "树叶稀少",
          "树叶长得多而紧密",
          "树枝只有一根"
        ],
        1,
        "茂密表示植物生长繁茂而密集。"
      ],
      [
        "“种子逐渐长大。”哪个观察记录更符合这句话？",
        [
          "每天的高度都没有变化",
          "一分钟内长成大树",
          "三天的高度分别是2、3、4厘米"
        ],
        2,
        "每天都有小变化，符合逐渐长大的意思。"
      ]
    ],
    "story": "小杰发现家里的旧毛巾已经不适合擦脸，但一部分仍然完好。妈妈把好的部分剪下来，当作擦桌子的布。小杰在小篮子贴上标签，把布收好。",
    "read": [
      [
        "为什么妈妈要把毛巾的完好部分留下？",
        [
          "还可以用来擦桌子",
          "要把新毛巾弄脏",
          "因为不能剪布"
        ],
        0,
        "留下可用部分，能发挥另一种用途。"
      ]
    ],
    "challenge": [
      [
        "把“毛巾变旧了，___ 还有完好的部分。”补充完整。",
        [
          "所以",
          "但是",
          "然后"
        ],
        1,
        "但是表示前后意思有转折。"
      ]
    ],
    "kbat": [
      "旧毛巾有一块干净且完好的部分，另一块发霉了。怎样处理最合理？",
      [
        "两块都马上用来擦餐具",
        "把发霉的一块藏起来",
        "请大人处理发霉部分，只在适合清洁且干净的情况下利用完好部分"
      ],
      2,
      "节俭也要考虑卫生和安全。"
    ],
    "open": [
      "说出一个你曾用过的物品，除了原来的用途，还能怎样利用？",
      "例如：清洁的纸盒可以用来放积木。"
    ]
  },
  "math": {
    "topic": "星期日：心算与找错 · Sunday: mental arithmetic and error spotting",
    "intro": "星期日原创复习，依据已核实SJKC三年级整数及基本运算范围。\nOriginal Sunday review based on verified Year 3 SJKC whole numbers and arithmetic.",
    "q": [
      [
        "计算9×13。\nCalculate 9 × 13.",
        [
          "117",
          "107",
          "127"
        ],
        0,
        "90＋27＝117。\n90 + 27 = 117."
      ],
      [
        "有一叠号码卡：1,390、1,309、1,093。按从大到小排列哪一组正确？\nNumber cards show 1,390, 1,309 and 1,093. Which order is largest to smallest?",
        [
          "1,093 → 1,309 → 1,390",
          "1,390 → 1,309 → 1,093",
          "1,309 → 1,390 → 1,093"
        ],
        1,
        "先比较千位，再比较百位和十位。\nCompare thousands first, then hundreds and tens."
      ],
      [
        "如果77÷7＝11，那么11×7是多少？\nIf 77 ÷ 7 = 11, what is 11 × 7?",
        [
          "70",
          "84",
          "77"
        ],
        2,
        "乘法与除法互为逆运算。\nMultiplication and division are inverse operations."
      ]
    ],
    "kbat": [
      "小明把4,699的千位近似值写成4,000。他应该查看哪个数位？\nMing rounds 4,699 to the nearest thousand and writes 4,000. Which digit's place should he check?",
      [
        "百位\nHundreds",
        "十位\nTens",
        "个位\nOnes"
      ],
      0,
      "百位6大于5，应取5,000。\nThe hundreds digit is 6, so it rounds to 5,000."
    ],
    "open": [
      "写出一个三位数，它的十位近似值比它本身大。\nWrite a three-digit number whose nearest-ten value is greater than the original number.",
      "例如：286的十位近似值是290。\nExample: 286 rounds to 290 to the nearest ten."
    ]
  },
  "science": {
    "topic": "星期日：在家观察 · Sunday science: observing at home",
    "intro": "星期日原创复习，依据已核实科学技能范围。\nOriginal Sunday review based on verified science skills.",
    "q": [
      [
        "观察窗外天空，哪项资料可以直接记录？\nWhile observing the sky outside, which information can be recorded directly?",
        [
          "云一定来自另一座城市\nThe clouds must come from another city",
          "有大片灰色云\nThere are large grey clouds",
          "明天一定下雨\nIt will definitely rain tomorrow"
        ],
        1,
        "云的颜色和外形可直接观察。\nCloud colour and appearance can be observed directly."
      ],
      [
        "量一张桌面的长度，用厘米表示，哪个数字比较适合描述普通书桌的长度？\nWhich measurement in centimetres is most reasonable for the length of an ordinary study desk?",
        [
          "1 cm",
          "5 cm",
          "100 cm"
        ],
        2,
        "普通书桌长度约一米是合理的。\nAround one metre is a reasonable desk length."
      ],
      [
        "小组有红豆和绿豆，想记录各有多少颗。应该做什么？\nA group has red and green beans and wants to record how many of each type they have. What should they do?",
        [
          "分别数两种豆子\nCount each type separately",
          "只记录总质量\nRecord only total mass",
          "把豆子混在一起随便猜\nMix the beans and guess"
        ],
        0,
        "先分组再点数才能知道各类数量。\nSort and count to find each group's number."
      ]
    ],
    "kbat": [
      "同学说他的花盆昨天比今天重，但只在今天用天平测量。他还需要什么资料才可比较？\nA pupil says his plant pot was heavier yesterday than today, but only weighed it today. What other data does he need to compare?",
      [
        "昨天花盆的颜色\nYesterday's pot colour",
        "昨天用同样方法测得的质量\nYesterday's mass measured in the same way",
        "昨天的鞋子尺寸\nYesterday's shoe size"
      ],
      1,
      "没有昨天的质量记录，就不能根据测量比较。\nWithout yesterday's mass reading, he cannot compare measured masses."
    ],
    "open": [
      "选一件家里安全的物品，写出两个可直接观察的特征。\nChoose a safe household object and write two directly observable features.",
      "例如：我的杯子是蓝色的，杯口是圆形的。\nExample: My cup is blue and has a circular opening."
    ]
  },
  "english": {
    "topic": "Sunday review: words, messages and clues",
    "intro": "Original light Sunday review based on Year 3 SJK English DSKP.",
    "q": [
      [
        "A sign reads 'Please wait here'. What should you do?",
        [
          "Run away.",
          "Wait at this place.",
          "Take the sign home."
        ],
        1,
        "Here means this place."
      ],
      [
        "The two shoes form a ___.",
        [
          "pair",
          "cup",
          "page"
        ],
        0,
        "A pair describes two matching items."
      ],
      [
        "Choose a sentence that tells us about an action happening now.",
        [
          "I swim every Friday.",
          "I swam yesterday.",
          "I am swimming now."
        ],
        2,
        "Am swimming now describes an action in progress."
      ]
    ],
    "kbat": [
      "Lena has a blue notebook. Her friend uses a similar blue notebook, so they often mix them up. Which suggestion solves the problem?",
      [
        "Write your names on the notebook covers.",
        "Hide both notebooks.",
        "Buy more identical notebooks."
      ],
      0,
      "Names help identify which notebook belongs to each person."
    ],
    "open": [
      "Write one sentence naming two things you see in your room.",
      "Example: I can see a lamp and a chair."
    ]
  },
  "bm": {
    "topic": "Ahad: ulang kaji ringkas",
    "intro": "Latihan asli ulang kaji Bahasa Melayu SJK Tahun 3 (DSKP).",
    "q": [
      [
        "Pilih kata kerja yang paling sesuai: Pak Ali ___ lubang kecil untuk menanam anak pokok.",
        [
          "menggali",
          "menyanyi",
          "menyapu"
        ],
        0,
        "Menggali ialah perbuatan membuat lubang."
      ],
      [
        "Pilih kata adjektif yang sesuai: Udara di puncak bukit pada awal pagi terasa ___.",
        [
          "masin",
          "nyaman",
          "bising"
        ],
        1,
        "Nyaman boleh digunakan untuk udara yang terasa menyenangkan."
      ],
      [
        "Sebuah bakul mengandungi dua biji mangga dan sebiji betik. Berapakah jumlah buah dalam bakul itu?",
        [
          "Satu",
          "Dua",
          "Tiga"
        ],
        2,
        "Dua mangga dan satu betik berjumlah tiga buah."
      ]
    ],
    "kbat": [
      "Kamu nampak papan tanda 'Sila beratur'. Rakan kamu mahu terus ke hadapan tanpa menunggu. Apakah nasihat yang sesuai?",
      [
        "Mari kita beratur supaya semua orang mendapat giliran.",
        "Mari kita potong barisan.",
        "Papan tanda itu untuk orang lain sahaja."
      ],
      0,
      "Beratur menghormati giliran orang lain."
    ],
    "open": [
      "Bina satu ayat tentang aktiviti pada pagi Ahad menggunakan kata kerja yang belum kamu gunakan dalam latihan hari ini.",
      "Contoh: Saya menyusun kasut pada pagi Ahad."
    ]
  }
}
];
