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
          "鸟儿用嘴（　）着小树枝。",
          [
            "衔",
            "修",
            "抹"
          ],
          0,
          "衔是用嘴含住。"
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
      ]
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
        "用两种方法计算18×5。\nCalculate 18 × 5 in two different ways.",
        "10×5＋8×5＝90；20×5－2×5＝90。\n10 × 5 + 8 × 5 = 90; 20 × 5 − 2 × 5 = 90."
      ]
    },
    "science": {
      "topic": "观察、分类与测量 · Observing, classifying and measuring",
      "intro": "参考三年级科学第一课科学技能，自编练习（同版替代课本）。\nOriginal practice based on Unit 1 science skills (alternative copy).",
      "q": [
        [
          "哪项是直接观察？\nWhich is a direct observation?",
          [
            "苹果表皮红色\nThe apple skin is red",
            "苹果可能很甜\nThe apple may be sweet",
            "苹果明天可能变软\nThe apple may soften tomorrow"
          ],
          0,
          "颜色可直接看见。\nColour can be seen directly."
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
          "把红、蓝积木分组，依据是什么？\nRed and blue blocks are grouped separately. What property is used?",
          [
            "颜色\nColour",
            "质量\nMass",
            "长度\nLength"
          ],
          0,
          "按颜色分类。\nThey are classified by colour."
        ],
        [
          "记录植物每天的高度，哪项最有用？\nWhich record is most useful for tracking plant height each day?",
          [
            "只有植物名称\nPlant name only",
            "只有日期\nDates only",
            "日期及高度（厘米）\nDates and heights (cm)"
          ],
          2,
          "需要时间和测量值。\nBoth dates and measurements are needed."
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
        "设计实验比较两种纸巾的吸水能力，哪些条件应相同？\nDesign a test of two paper towel types. What conditions should stay the same?",
        "纸巾大小、水量、浸泡时间和测量方法应相同。\nKeep towel size, amount of water, soaking time and measuring method the same."
      ]
    },
    "english": {
      "topic": "Daily routines and word meanings",
      "intro": "Original preview; exact textbook sequence not verified.",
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
          "Choose the correct question.",
          [
            "When do you read?",
            "When you read?",
            "When does you read?"
          ],
          0,
          "Use do with you."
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
      "intro": "Latihan persediaan rekaan sendiri; susunan buku teks belum disahkan.",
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
          "Pilih ayat yang betul.",
          [
            "Buku itu di dalam beg.",
            "Buku itu ke dalam beg.",
            "Buku itu daripada dalam beg."
          ],
          0,
          "Di dalam menunjukkan kedudukan."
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
        "Bina dua ayat menggunakan dari dan daripada.",
        "Contoh: Saya pulang dari sekolah. Buku ini hadiah daripada ibu."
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
          "一（　）马。",
          [
            "匹",
            "粒",
            "朵"
          ],
          0,
          "马可用匹。"
        ],
        [
          "眨的部首是？",
          [
            "目",
            "口",
            "日"
          ],
          0,
          "眨眼与眼睛有关。"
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
          "哪组搭配正确？",
          [
            "一朵驴",
            "一粒驴",
            "一匹驴"
          ],
          2,
          "驴可用量词匹。"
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
      ]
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
          "哪个句子属于预测？\nWhich sentence is a prediction?",
          [
            "冰块现在是固体\nThe ice is solid now",
            "冰块在温暖室内稍后会融化\nThe ice will melt later in a warm room",
            "冰块的质量是20克\nThe ice has a mass of 20 g"
          ],
          1,
          "预测描述未来可能发生的事。\nA prediction describes what may happen later."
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
          "测量一根木条的长度，应使用什么工具？\nWhich instrument measures the length of a wooden strip?",
          [
            "量筒\nMeasuring cylinder",
            "尺\nRuler",
            "温度计\nThermometer"
          ],
          1,
          "尺测量长度。\nA ruler measures length."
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
      "intro": "Original preview; exact textbook sequence not verified.",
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
      "intro": "Latihan persediaan rekaan sendiri; susunan buku teks belum disahkan.",
      "q": [
        [
          "Air batu itu sangat ___.",
          [
            "panas",
            "sejuk",
            "tinggi"
          ],
          1,
          "Air batu bersuhu rendah."
        ],
        [
          "Ayu memakai baju hujan ___ hujan turun.",
          [
            "kerana",
            "dan",
            "atau"
          ],
          0,
          "Kerana menunjukkan sebab."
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
          "Kamal membawa buku ___ pensel.",
          [
            "kerana",
            "dan",
            "dari"
          ],
          1,
          "Dan menghubungkan dua benda."
        ],
        [
          "Pilih ayat yang menggunakan huruf besar dan noktah dengan betul.",
          [
            "Siti membaca buku.",
            "siti membaca buku.",
            "Siti membaca buku"
          ],
          0,
          "Nama khas bermula dengan huruf besar dan ayat berakhir dengan noktah."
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
          "走了一天的路，觉得十分（　）。",
          [
            "鲜艳",
            "疲倦",
            "坚实"
          ],
          1,
          "疲倦表示累。"
        ],
        [
          "鸟儿用嘴（　）着树枝。",
          [
            "衔",
            "抹",
            "修"
          ],
          0,
          "衔是用嘴含住。"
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
          "一（　）驴。",
          [
            "朵",
            "匹",
            "粒"
          ],
          1,
          "驴可以用匹。"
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
        "选昨天的一个词语造句。",
        "例如：爷爷修理了坏椅子。"
      ]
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
          "计算260＋145－100。\nCalculate 260 + 145 − 100.",
          [
            "305",
            "315",
            "405"
          ],
          0,
          "260＋145＝405，再减100。\n260 + 145 = 405, then subtract 100."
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
          "地面湿了，可能刚下雨。这是什么技能？\nThe ground is wet, so it may have rained. What skill is being used?",
          [
            "分类\nClassifying",
            "推断\nInferring",
            "测量\nMeasuring"
          ],
          1,
          "根据观察提出可能原因。\nA possible cause is suggested based on observation."
        ],
        [
          "测量水温的工具是？\nWhich tool measures water temperature?",
          [
            "温度计\nThermometer",
            "量筒\nMeasuring cylinder",
            "尺\nRuler"
          ],
          0,
          "温度计测量温度。\nA thermometer measures temperature."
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
        "甲组用大张纸巾，乙组用小张纸巾，纸巾种类也不同。为什么不能确定哪种纸巾吸水能力较好？\nGroup A uses a large towel and group B a small towel of a different type. Why can't they determine which type absorbs water better?",
        [
          "水无法测量\nWater cannot be measured",
          "纸巾大小与种类都不同\nBoth size and type differ",
          "两组都用了纸巾\nBoth groups used paper towels"
        ],
        1,
        "两项条件同时改变，无法只比较种类。\nTwo conditions change, so the effect of type cannot be isolated."
      ],
      "open": [
        "在家找一个可以观察的现象，说出观察和推断。\nFind something at home and state an observation and inference.",
        "例如：窗外树叶摇动；可能有风。\nExample: Leaves outside are moving; it may be windy."
      ]
    },
    "english": {
      "topic": "Sunday review",
      "intro": "Original review; exact textbook sequence not verified.",
      "q": [
        [
          "He ___ breakfast at seven.",
          [
            "eat",
            "eats",
            "eating"
          ],
          1,
          "Use eats with he."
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
          "Choose the correct sentence.",
          [
            "They walks home.",
            "They walk home.",
            "They walking home."
          ],
          1,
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
      "intro": "Ulang kaji rekaan sendiri; susunan buku teks belum disahkan.",
      "q": [
        [
          "Anak itu pulang ___ sekolah.",
          [
            "ke",
            "dari",
            "daripada"
          ],
          1,
          "Dari menunjukkan tempat asal."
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
          "Ibu membeli roti ___ susu.",
          [
            "kerana",
            "dan",
            "dari"
          ],
          1,
          "Dan menghubungkan dua benda."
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
          "把坏掉的车铃弄好，可以说（　）。",
          [
            "修理",
            "迎接",
            "遮掩"
          ],
          0,
          "修理表示使坏的东西恢复使用。"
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
          "哪个字有马字旁？",
          [
            "驴",
            "倦",
            "肩"
          ],
          0,
          "驴左边是马。"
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
      ]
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
          "书架原有64本书，借出18本，又放入25本。现在有多少本？\nThere are 64 books on a shelf. 18 are borrowed and 25 are added. How many are there now?",
          [
            "71",
            "57",
            "89"
          ],
          0,
          "64－18＋25＝71。\n64 − 18 + 25 = 71."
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
        "想比较两种纸巾，列出要保持相同的三个条件。\nList three conditions to keep the same when comparing paper towel types.",
        "纸巾大小、水量、浸泡时间；也可统一测量方法。\nTowel size, amount of water, soaking time; also use the same measuring method."
      ]
    },
    "english": {
      "topic": "Reading for meaning and simple present",
      "intro": "Original preview; exact textbook sequence not verified.",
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
          "Choose the correct question.",
          [
            "Where you live?",
            "Where do you live?",
            "Where does you live?"
          ],
          1,
          "Use do with you."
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
      "intro": "Latihan persediaan rekaan sendiri; susunan buku teks belum disahkan.",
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
