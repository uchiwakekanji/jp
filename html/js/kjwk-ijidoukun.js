// Different kanji with the same Japanese reading (and usu. a similar meaning)
// This variable will be consume by function addIjidoukun. See : kjwk-logic.js
// It will display in canvas as "同訓 (shared kun and meaning)"
var ijidoukun = [
    {
        "kanji": [
            "押",
            "圧"
        ],
        "readings": [
            "おさ.える",
            "お.さえる",
            "お.す"
        ],
        "meanings": [
            "push"
        ]
    },
    {
        "kanji": [
            "圧",
            "抑"
        ],
        "readings": [
            "おさ.える"
        ],
        "meanings": [
            "push"
        ]
    },
    {
        "kanji": [
            "案",
            "机"
        ],
        "readings": [
            "つくえ"
        ],
        "meanings": [
            "table"
        ]
    },
    {
        "kanji": [
            "依",
            "因"
        ],
        "readings": [
            "よ.る"
        ],
        "meanings": [
            "depend on"
        ]
    },
    {
        "kanji": [
            "依",
            "拠"
        ],
        "readings": [
            "よ.る"
        ],
        "meanings": [
            "therefore"
        ]
    },
    {
        "kanji": [
            "威",
            "嚇"
        ],
        "readings": [
            "おど.す"
        ],
        "meanings": [
            "majesty",
            "dignity",
            "threaten"
        ]
    },
    {
        "kanji": [
            "脅",
            "威"
        ],
        "readings": [
            "おど.かす",
            "おど.す"
        ],
        "meanings": [
            "threaten"
        ]
    },
    {
        "kanji": [
            "為",
            "造",
            "作"
        ],
        "readings": [
            "つく.る"
        ],
        "meanings": [
            "make"
        ]
    },
    {
        "kanji": [
            "畏",
            "慄",
            "惧",
            "恐"
        ],
        "readings": [
            "おそ.れる"
        ],
        "meanings": [
            "fear"
        ]
    },
    {
        "kanji": [
            "遷",
            "移"
        ],
        "readings": [
            "うつ.る",
            "うつ.す"
        ],
        "meanings": [
            "move",
            "change"
        ]
    },
    {
        "kanji": [
            "遷",
            "移",
            "転"
        ],
        "readings": [
            "うつ.る"
        ],
        "meanings": [
            "change"
        ]
    },
    {
        "kanji": [
            "標",
            "印"
        ],
        "readings": [
            "しるし"
        ],
        "meanings": [
            "evidence",
            "symbol",
            "stamp",
            "mark",
            "imprint",
            "emblem",
            "seal",
            "trademark",
            "souvenir"
        ]
    },
    {
        "kanji": [
            "咽",
            "喉"
        ],
        "readings": [
            "のど"
        ],
        "meanings": [
            "throat"
        ]
    },
    {
        "kanji": [
            "飲",
            "喫"
        ],
        "readings": [
            "の.む"
        ],
        "meanings": [
            "drink",
            "smoke"
        ]
    },
    {
        "kanji": [
            "陰",
            "影"
        ],
        "readings": [
            "かげ"
        ],
        "meanings": [
            "shadow"
        ]
    },
    {
        "kanji": [
            "隠",
            "潜"
        ],
        "readings": [
            "かく.れる"
        ],
        "meanings": [
            "conceal",
            "hide"
        ]
    },
    {
        "kanji": [
            "隠",
            "潜",
            "蔵"
        ],
        "readings": [
            "かく.れる"
        ],
        "meanings": [
            "hide"
        ]
    },
    {
        "kanji": [
            "隠",
            "秘"
        ],
        "readings": [
            "かく.す"
        ],
        "meanings": [
            "conceal"
        ]
    },
    {
        "kanji": [
            "唄",
            "謡",
            "詠",
            "歌"
        ],
        "readings": [
            "うた.う"
        ],
        "meanings": [
            "song"
        ]
    },
    {
        "kanji": [
            "唄",
            "歌"
        ],
        "readings": [
            "うた",
            "うた.う"
        ],
        "meanings": [
            "song"
        ]
    },
    {
        "kanji": [
            "唄",
            "謡"
        ],
        "readings": [
            "うた.う"
        ],
        "meanings": [
            "ballad",
            "song"
        ]
    },
    {
        "kanji": [
            "永",
            "長"
        ],
        "readings": [
            "なが.い"
        ],
        "meanings": [
            "long"
        ]
    },
    {
        "kanji": [
            "増",
            "益"
        ],
        "readings": [
            "ま.す"
        ],
        "meanings": [
            "gain"
        ]
    },
    {
        "kanji": [
            "歓",
            "悦"
        ],
        "readings": [
            "よろこ.ぶ"
        ],
        "meanings": [
            "joy"
        ]
    },
    {
        "kanji": [
            "円",
            "丸"
        ],
        "readings": [
            "まる.い",
            "まる"
        ],
        "meanings": [
            "round"
        ]
    },
    {
        "kanji": [
            "行",
            "往"
        ],
        "readings": [
            "ゆ.く",
            "い.く"
        ],
        "meanings": [
            "journey",
            "going"
        ]
    },
    {
        "kanji": [
            "応",
            "答"
        ],
        "readings": [
            "こた.える"
        ],
        "meanings": [
            "answer"
        ]
    },
    {
        "kanji": [
            "押",
            "抑"
        ],
        "readings": [
            "おさ.える"
        ],
        "meanings": [
            "do in spite of",
            "press",
            "shove",
            "seal",
            "push"
        ]
    },
    {
        "kanji": [
            "丘",
            "岡"
        ],
        "readings": [
            "おか"
        ],
        "meanings": [
            "knoll",
            "hill"
        ]
    },
    {
        "kanji": [
            "屋",
            "家"
        ],
        "readings": [
            "や"
        ],
        "meanings": [
            "house"
        ]
    },
    {
        "kanji": [
            "臆",
            "胸"
        ],
        "readings": [
            "むね"
        ],
        "meanings": [
            "heart"
        ]
    },
    {
        "kanji": [
            "俺",
            "我"
        ],
        "readings": [
            "われ"
        ],
        "meanings": [
            "I"
        ]
    },
    {
        "kanji": [
            "降",
            "下"
        ],
        "readings": [
            "お.ろす",
            "くだ.る",
            "お.りる",
            "くだ.す"
        ],
        "meanings": [
            "descend"
        ]
    },
    {
        "kanji": [
            "価",
            "値"
        ],
        "readings": [
            "あたい"
        ],
        "meanings": [
            "price",
            "value"
        ]
    },
    {
        "kanji": [
            "嫁",
            "婦"
        ],
        "readings": [
            "よめ"
        ],
        "meanings": [
            "bride"
        ]
    },
    {
        "kanji": [
            "内",
            "家"
        ],
        "readings": [
            "うち"
        ],
        "meanings": [
            "home",
            "house"
        ]
    },
    {
        "kanji": [
            "隙",
            "暇"
        ],
        "readings": [
            "ひま"
        ],
        "meanings": [
            "leisure"
        ]
    },
    {
        "kanji": [
            "謡",
            "歌"
        ],
        "readings": [
            "うた.う"
        ],
        "meanings": [
            "song",
            "sing"
        ]
    },
    {
        "kanji": [
            "川",
            "河"
        ],
        "readings": [
            "かわ"
        ],
        "meanings": [
            "river"
        ]
    },
    {
        "kanji": [
            "華",
            "花"
        ],
        "readings": [
            "はな"
        ],
        "meanings": [
            "flower"
        ]
    },
    {
        "kanji": [
            "財",
            "貨"
        ],
        "readings": [
            "たから"
        ],
        "meanings": [
            "property"
        ]
    },
    {
        "kanji": [
            "餓",
            "飢"
        ],
        "readings": [
            "う.える"
        ],
        "meanings": [
            "starve",
            "hungry"
        ]
    },
    {
        "kanji": [
            "会",
            "遇"
        ],
        "readings": [
            "あ.う"
        ],
        "meanings": [
            "interview",
            "meet"
        ]
    },
    {
        "kanji": [
            "合",
            "遭",
            "会"
        ],
        "readings": [
            "あ.う",
            "あ.わせる"
        ],
        "meanings": [
            "join"
        ]
    },
    {
        "kanji": [
            "会",
            "集"
        ],
        "readings": [
            "あつ.まる"
        ],
        "meanings": [
            "meet"
        ]
    },
    {
        "kanji": [
            "遭",
            "会"
        ],
        "readings": [
            "あ.う",
            "あ.わせる"
        ],
        "meanings": [
            "association",
            "join",
            "party",
            "meet",
            "interview"
        ]
    },
    {
        "kanji": [
            "解",
            "説"
        ],
        "readings": [
            "と.く"
        ],
        "meanings": [
            "explanation"
        ]
    },
    {
        "kanji": [
            "壊",
            "破",
            "毀"
        ],
        "readings": [
            "やぶ.る"
        ],
        "meanings": [
            "break",
            "destroy"
        ]
    },
    {
        "kanji": [
            "壊",
            "毀"
        ],
        "readings": [
            "こわ.れる",
            "やぶ.る",
            "こわ.す"
        ],
        "meanings": [
            "break",
            "destroy"
        ]
    },
    {
        "kanji": [
            "戒",
            "警"
        ],
        "readings": [
            "いまし.める"
        ],
        "meanings": [
            "commandment"
        ]
    },
    {
        "kanji": [
            "啓",
            "拓",
            "開"
        ],
        "readings": [
            "ひら.く"
        ],
        "meanings": [
            "open"
        ]
    },
    {
        "kanji": [
            "蔽",
            "蓋",
            "被",
            "覆"
        ],
        "readings": [
            "おお.う"
        ],
        "meanings": [
            "cover"
        ]
    },
    {
        "kanji": [
            "街",
            "町"
        ],
        "readings": [
            "まち"
        ],
        "meanings": [
            "town",
            "street"
        ]
    },
    {
        "kanji": [
            "脅",
            "嚇"
        ],
        "readings": [
            "おど.す"
        ],
        "meanings": [
            "threaten"
        ]
    },
    {
        "kanji": [
            "獲",
            "得"
        ],
        "readings": [
            "え.る"
        ],
        "meanings": [
            "may",
            "able to",
            "earn",
            "get",
            "can",
            "acquire",
            "find"
        ]
    },
    {
        "kanji": [
            "醒",
            "覚"
        ],
        "readings": [
            "さ.ます",
            "さ.める"
        ],
        "meanings": [
            "awake",
            "sober up"
        ]
    },
    {
        "kanji": [
            "比",
            "較"
        ],
        "readings": [
            "くら.べる"
        ],
        "meanings": [
            "compare"
        ]
    },
    {
        "kanji": [
            "皮",
            "革"
        ],
        "readings": [
            "かわ"
        ],
        "meanings": [
            "skin",
            "leather"
        ]
    },
    {
        "kanji": [
            "掛",
            "懸"
        ],
        "readings": [
            "か.ける",
            "か.かる"
        ],
        "meanings": [
            "hang",
            "depend"
        ]
    },
    {
        "kanji": [
            "裂",
            "割"
        ],
        "readings": [
            "さ.く"
        ],
        "meanings": [
            "split"
        ]
    },
    {
        "kanji": [
            "干",
            "乾"
        ],
        "readings": [
            "ほ.す",
            "ひ.る"
        ],
        "meanings": [
            "dry"
        ]
    },
    {
        "kanji": [
            "薦",
            "奨",
            "勧"
        ],
        "readings": [
            "すす.める"
        ],
        "meanings": [
            "encourage"
        ]
    },
    {
        "kanji": [
            "薦",
            "勧"
        ],
        "readings": [
            "すす.める"
        ],
        "meanings": [
            "recommend",
            "offer",
            "encourage",
            "advise"
        ]
    },
    {
        "kanji": [
            "寛",
            "緩"
        ],
        "readings": [
            "ゆる.やか"
        ],
        "meanings": [
            "relax"
        ]
    },
    {
        "kanji": [
            "恨",
            "憾"
        ],
        "readings": [
            "うら.む"
        ],
        "meanings": [
            "regret"
        ]
    },
    {
        "kanji": [
            "換",
            "代"
        ],
        "readings": [
            "か.える",
            "か.わる"
        ],
        "meanings": [
            "period",
            "replace",
            "convert",
            "change"
        ]
    },
    {
        "kanji": [
            "換",
            "変"
        ],
        "readings": [
            "か.える",
            "か.わる"
        ],
        "meanings": [
            "change"
        ]
    },
    {
        "kanji": [
            "輪",
            "環"
        ],
        "readings": [
            "わ"
        ],
        "meanings": [
            "ring",
            "wheel",
            "link",
            "circle"
        ]
    },
    {
        "kanji": [
            "視",
            "看",
            "覧",
            "見"
        ],
        "readings": [
            "み.る"
        ],
        "meanings": [
            "see"
        ]
    },
    {
        "kanji": [
            "胆",
            "肝"
        ],
        "readings": [
            "きも"
        ],
        "meanings": [
            "nerve",
            "pluck"
        ]
    },
    {
        "kanji": [
            "返",
            "還"
        ],
        "readings": [
            "かえ.る"
        ],
        "meanings": [
            "return"
        ]
    },
    {
        "kanji": [
            "係",
            "関"
        ],
        "readings": [
            "かか.わる"
        ],
        "meanings": [
            "connection"
        ]
    },
    {
        "kanji": [
            "玩",
            "弄"
        ],
        "readings": [
            "もてあそ.ぶ"
        ],
        "meanings": [
            "trifle with"
        ]
    },
    {
        "kanji": [
            "伎",
            "技"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "skill"
        ]
    },
    {
        "kanji": [
            "奇",
            "珍"
        ],
        "readings": [
            "めずら.しい"
        ],
        "meanings": [
            "strange"
        ]
    },
    {
        "kanji": [
            "震",
            "揮"
        ],
        "readings": [
            "ふる.う"
        ],
        "meanings": [
            "shake"
        ]
    },
    {
        "kanji": [
            "捨",
            "棄"
        ],
        "readings": [
            "す.てる"
        ],
        "meanings": [
            "discard",
            "resign",
            "sacrifice",
            "throw away",
            "abandon",
            "reject"
        ]
    },
    {
        "kanji": [
            "都",
            "畿",
            "京"
        ],
        "readings": [
            "みやこ"
        ],
        "meanings": [
            "capital"
        ]
    },
    {
        "kanji": [
            "尊",
            "貴"
        ],
        "readings": [
            "たっと.い",
            "とうと.ぶ",
            "たっと.ぶ",
            "とうと.い"
        ],
        "meanings": [
            "precious"
        ]
    },
    {
        "kanji": [
            "偽",
            "詐"
        ],
        "readings": [
            "いつわ.る"
        ],
        "meanings": [
            "pretend",
            "lie",
            "falsehood",
            "deceive"
        ]
    },
    {
        "kanji": [
            "業",
            "技"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "arts",
            "vocation",
            "performance"
        ]
    },
    {
        "kanji": [
            "芸",
            "技"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "craft",
            "art",
            "performance"
        ]
    },
    {
        "kanji": [
            "却",
            "斥"
        ],
        "readings": [
            "しりぞ.ける"
        ],
        "meanings": [
            "withdraw",
            "retreat"
        ]
    },
    {
        "kanji": [
            "却",
            "退"
        ],
        "readings": [
            "しりぞ.く",
            "しりぞ.ける"
        ],
        "meanings": [
            "withdraw",
            "retreat"
        ]
    },
    {
        "kanji": [
            "脚",
            "足"
        ],
        "readings": [
            "あし"
        ],
        "meanings": [
            "leg"
        ]
    },
    {
        "kanji": [
            "鳴",
            "泣"
        ],
        "readings": [
            "な.く"
        ],
        "meanings": [
            "cry"
        ]
    },
    {
        "kanji": [
            "璧",
            "球",
            "玉"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "ball"
        ]
    },
    {
        "kanji": [
            "球",
            "璧"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "ball",
            "sphere"
        ]
    },
    {
        "kanji": [
            "給",
            "賜"
        ],
        "readings": [
            "たも.う",
            "たま.う"
        ],
        "meanings": [
            "grant",
            "gift"
        ]
    },
    {
        "kanji": [
            "挙",
            "揚"
        ],
        "readings": [
            "あ.げる",
            "あ.がる"
        ],
        "meanings": [
            "raise"
        ]
    },
    {
        "kanji": [
            "空",
            "虚"
        ],
        "readings": [
            "むな.しい"
        ],
        "meanings": [
            "void"
        ]
    },
    {
        "kanji": [
            "享",
            "受"
        ],
        "readings": [
            "う.ける"
        ],
        "meanings": [
            "take",
            "catch",
            "undergo",
            "get",
            "receive",
            "answer (phone)"
        ]
    },
    {
        "kanji": [
            "享",
            "受",
            "承"
        ],
        "readings": [
            "う.ける"
        ],
        "meanings": [
            "receive"
        ]
    },
    {
        "kanji": [
            "競",
            "比"
        ],
        "readings": [
            "くら.べる"
        ],
        "meanings": [
            "race"
        ]
    },
    {
        "kanji": [
            "惧",
            "恐"
        ],
        "readings": [
            "おそ.れる"
        ],
        "meanings": [
            "dread",
            "fear"
        ]
    },
    {
        "kanji": [
            "里",
            "郷"
        ],
        "readings": [
            "さと"
        ],
        "meanings": [
            "village"
        ]
    },
    {
        "kanji": [
            "凝",
            "凍"
        ],
        "readings": [
            "こご.る"
        ],
        "meanings": [
            "congeal"
        ]
    },
    {
        "kanji": [
            "芸",
            "業"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "performance"
        ]
    },
    {
        "kanji": [
            "珠",
            "玉"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "jewel"
        ]
    },
    {
        "kanji": [
            "謹",
            "慎"
        ],
        "readings": [
            "つつし.む"
        ],
        "meanings": [
            "discreet"
        ]
    },
    {
        "kanji": [
            "虞",
            "慮"
        ],
        "readings": [
            "おもんぱか.る"
        ],
        "meanings": [
            "concern",
            "fear"
        ]
    },
    {
        "kanji": [
            "遭",
            "遇"
        ],
        "readings": [
            "あ.う"
        ],
        "meanings": [
            "encounter",
            "interview",
            "meet"
        ]
    },
    {
        "kanji": [
            "訓",
            "読"
        ],
        "readings": [
            "よ.む"
        ],
        "meanings": [
            "read"
        ]
    },
    {
        "kanji": [
            "戦",
            "軍",
            "師"
        ],
        "readings": [
            "いくさ"
        ],
        "meanings": [
            "war"
        ]
    },
    {
        "kanji": [
            "戦",
            "軍"
        ],
        "readings": [
            "いくさ"
        ],
        "meanings": [
            "war",
            "battle"
        ]
    },
    {
        "kanji": [
            "形",
            "貌"
        ],
        "readings": [
            "かたち"
        ],
        "meanings": [
            "form"
        ]
    },
    {
        "kanji": [
            "径",
            "路"
        ],
        "readings": [
            "みち"
        ],
        "meanings": [
            "path"
        ]
    },
    {
        "kanji": [
            "渓",
            "谷"
        ],
        "readings": [
            "たに"
        ],
        "meanings": [
            "valley"
        ]
    },
    {
        "kanji": [
            "稽",
            "考"
        ],
        "readings": [
            "かんが.える"
        ],
        "meanings": [
            "consider"
        ]
    },
    {
        "kanji": [
            "謀",
            "計",
            "図",
            "測"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "plan"
        ]
    },
    {
        "kanji": [
            "計",
            "測"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "plan",
            "measure",
            "scheme"
        ]
    },
    {
        "kanji": [
            "謀",
            "計",
            "測"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "plan",
            "scheme"
        ]
    },
    {
        "kanji": [
            "量",
            "計",
            "測"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "measure"
        ]
    },
    {
        "kanji": [
            "至",
            "詣"
        ],
        "readings": [
            "いた.る"
        ],
        "meanings": [
            "arrive",
            "attain"
        ]
    },
    {
        "kanji": [
            "詣",
            "到"
        ],
        "readings": [
            "いた.る"
        ],
        "meanings": [
            "attain"
        ]
    },
    {
        "kanji": [
            "鳥",
            "鶏"
        ],
        "readings": [
            "とり"
        ],
        "meanings": [
            "chicken"
        ]
    },
    {
        "kanji": [
            "撃",
            "討"
        ],
        "readings": [
            "う.つ"
        ],
        "meanings": [
            "attack",
            "defeat",
            "conquer"
        ]
    },
    {
        "kanji": [
            "撃",
            "伐",
            "討"
        ],
        "readings": [
            "う.つ"
        ],
        "meanings": [
            "attack"
        ]
    },
    {
        "kanji": [
            "烈",
            "激"
        ],
        "readings": [
            "はげ.しい"
        ],
        "meanings": [
            "violent"
        ]
    },
    {
        "kanji": [
            "孔",
            "穴"
        ],
        "readings": [
            "あな"
        ],
        "meanings": [
            "hole",
            "slit"
        ]
    },
    {
        "kanji": [
            "堅",
            "硬"
        ],
        "readings": [
            "かた.い"
        ],
        "meanings": [
            "hard"
        ]
    },
    {
        "kanji": [
            "検",
            "調"
        ],
        "readings": [
            "しら.べる"
        ],
        "meanings": [
            "investigate"
        ]
    },
    {
        "kanji": [
            "奉",
            "献"
        ],
        "readings": [
            "たてまつ.る"
        ],
        "meanings": [
            "offer",
            "present"
        ]
    },
    {
        "kanji": [
            "視",
            "見"
        ],
        "readings": [
            "み.る"
        ],
        "meanings": [
            "look at",
            "see"
        ]
    },
    {
        "kanji": [
            "顕",
            "現"
        ],
        "readings": [
            "あらわ.れる"
        ],
        "meanings": [
            "existing"
        ]
    },
    {
        "kanji": [
            "本",
            "元"
        ],
        "readings": [
            "もと"
        ],
        "meanings": [
            "origin"
        ]
    },
    {
        "kanji": [
            "黒",
            "玄"
        ],
        "readings": [
            "くろ",
            "くろ.い"
        ],
        "meanings": [
            "black"
        ]
    },
    {
        "kanji": [
            "倉",
            "庫"
        ],
        "readings": [
            "くら"
        ],
        "meanings": [
            "storehouse",
            "warehouse"
        ]
    },
    {
        "kanji": [
            "倉",
            "庫",
            "蔵"
        ],
        "readings": [
            "くら"
        ],
        "meanings": [
            "storehouse"
        ]
    },
    {
        "kanji": [
            "遅",
            "後"
        ],
        "readings": [
            "おく.れる"
        ],
        "meanings": [
            "back",
            "later"
        ]
    },
    {
        "kanji": [
            "守",
            "護"
        ],
        "readings": [
            "まも.る"
        ],
        "meanings": [
            "protect"
        ]
    },
    {
        "kanji": [
            "乞",
            "請"
        ],
        "readings": [
            "こ.う"
        ],
        "meanings": [
            "invite",
            "ask"
        ]
    },
    {
        "kanji": [
            "効",
            "利"
        ],
        "readings": [
            "き.く"
        ],
        "meanings": [
            "benefit"
        ]
    },
    {
        "kanji": [
            "厚",
            "篤"
        ],
        "readings": [
            "あつ.い"
        ],
        "meanings": [
            "kind",
            "cordial"
        ]
    },
    {
        "kanji": [
            "后",
            "妃"
        ],
        "readings": [
            "きさき"
        ],
        "meanings": [
            "queen"
        ]
    },
    {
        "kanji": [
            "好",
            "良"
        ],
        "readings": [
            "い.い",
            "よ.い"
        ],
        "meanings": [
            "pleasing"
        ]
    },
    {
        "kanji": [
            "幸",
            "祥"
        ],
        "readings": [
            "さいわ.い"
        ],
        "meanings": [
            "happiness"
        ]
    },
    {
        "kanji": [
            "氾",
            "広"
        ],
        "readings": [
            "ひろ.がる"
        ],
        "meanings": [
            "wide"
        ]
    },
    {
        "kanji": [
            "粗",
            "荒"
        ],
        "readings": [
            "あら.い",
            "あら-"
        ],
        "meanings": [
            "rough"
        ]
    },
    {
        "kanji": [
            "国",
            "邦"
        ],
        "readings": [
            "くに"
        ],
        "meanings": [
            "country"
        ]
    },
    {
        "kanji": [
            "痕",
            "跡"
        ],
        "readings": [
            "あと"
        ],
        "meanings": [
            "mark"
        ]
    },
    {
        "kanji": [
            "魂",
            "霊"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "soul"
        ]
    },
    {
        "kanji": [
            "砂",
            "沙"
        ],
        "readings": [
            "すな"
        ],
        "meanings": [
            "sand"
        ]
    },
    {
        "kanji": [
            "採",
            "采",
            "取"
        ],
        "readings": [
            "と.る"
        ],
        "meanings": [
            "take"
        ]
    },
    {
        "kanji": [
            "採",
            "取"
        ],
        "readings": [
            "と.る"
        ],
        "meanings": [
            "take",
            "take up",
            "fetch"
        ]
    },
    {
        "kanji": [
            "歳",
            "齢"
        ],
        "readings": [
            "よわい",
            "とし"
        ],
        "meanings": [
            "age"
        ]
    },
    {
        "kanji": [
            "妖",
            "災"
        ],
        "readings": [
            "わざわ.い"
        ],
        "meanings": [
            "calamity"
        ]
    },
    {
        "kanji": [
            "砕",
            "拉"
        ],
        "readings": [
            "くだ.く"
        ],
        "meanings": [
            "crush"
        ]
    },
    {
        "kanji": [
            "断",
            "裁"
        ],
        "readings": [
            "た.つ"
        ],
        "meanings": [
            "decision"
        ]
    },
    {
        "kanji": [
            "載",
            "乗"
        ],
        "readings": [
            "の.せる",
            "の.る"
        ],
        "meanings": [
            "ride",
            "record",
            "board"
        ]
    },
    {
        "kanji": [
            "存",
            "在",
            "有"
        ],
        "readings": [
            "あ.る"
        ],
        "meanings": [
            "exist"
        ]
    },
    {
        "kanji": [
            "財",
            "宝"
        ],
        "readings": [
            "たから"
        ],
        "meanings": [
            "wealth"
        ]
    },
    {
        "kanji": [
            "坂",
            "阪"
        ],
        "readings": [
            "さか"
        ],
        "meanings": [
            "slope"
        ]
    },
    {
        "kanji": [
            "埼",
            "崎"
        ],
        "readings": [
            "さい",
            "さき",
            "みさき"
        ],
        "meanings": [
            "promontory",
            "spit",
            "cape"
        ]
    },
    {
        "kanji": [
            "埼",
            "崎",
            "岬"
        ],
        "readings": [
            "みさき"
        ],
        "meanings": [
            "promontory",
            "spit",
            "cape"
        ]
    },
    {
        "kanji": [
            "造",
            "作"
        ],
        "readings": [
            "つく.り",
            "-づく.り",
            "つく.る"
        ],
        "meanings": [
            "make"
        ]
    },
    {
        "kanji": [
            "掃",
            "刷"
        ],
        "readings": [
            "は.く"
        ],
        "meanings": [
            "brush"
        ]
    },
    {
        "kanji": [
            "擦",
            "摩"
        ],
        "readings": [
            "す.る"
        ],
        "meanings": [
            "chafe",
            "rub",
            "scrape"
        ]
    },
    {
        "kanji": [
            "磨",
            "擦"
        ],
        "readings": [
            "す.る"
        ],
        "meanings": [
            "scour"
        ]
    },
    {
        "kanji": [
            "助",
            "扶",
            "賛"
        ],
        "readings": [
            "たす.ける"
        ],
        "meanings": [
            "assist"
        ]
    },
    {
        "kanji": [
            "称",
            "賛"
        ],
        "readings": [
            "たた.える"
        ],
        "meanings": [
            "praise"
        ]
    },
    {
        "kanji": [
            "士",
            "侍"
        ],
        "readings": [
            "さむらい"
        ],
        "meanings": [
            "samurai"
        ]
    },
    {
        "kanji": [
            "子",
            "児"
        ],
        "readings": [
            "こ",
            "-こ"
        ],
        "meanings": [
            "child"
        ]
    },
    {
        "kanji": [
            "想",
            "思"
        ],
        "readings": [
            "おも.う"
        ],
        "meanings": [
            "think"
        ]
    },
    {
        "kanji": [
            "留",
            "止",
            "停"
        ],
        "readings": [
            "と.まる",
            "と.める"
        ],
        "meanings": [
            "halt"
        ]
    },
    {
        "kanji": [
            "止",
            "罷"
        ],
        "readings": [
            "や.める"
        ],
        "meanings": [
            "stop"
        ]
    },
    {
        "kanji": [
            "留",
            "止"
        ],
        "readings": [
            "とど.める",
            "とど.まる",
            "と.まる",
            "と.める"
        ],
        "meanings": [
            "stop",
            "halt"
        ]
    },
    {
        "kanji": [
            "脂",
            "油"
        ],
        "readings": [
            "あぶら"
        ],
        "meanings": [
            "fat"
        ]
    },
    {
        "kanji": [
            "至",
            "到"
        ],
        "readings": [
            "いた.る"
        ],
        "meanings": [
            "result in",
            "reach",
            "attain",
            "proceed"
        ]
    },
    {
        "kanji": [
            "知",
            "識"
        ],
        "readings": [
            "し.る"
        ],
        "meanings": [
            "know"
        ]
    },
    {
        "kanji": [
            "妬",
            "嫉"
        ],
        "readings": [
            "そね.む",
            "ねた.む"
        ],
        "meanings": [
            "envy",
            "jealous"
        ]
    },
    {
        "kanji": [
            "潤",
            "湿"
        ],
        "readings": [
            "うるお.す",
            "うるお.う"
        ],
        "meanings": [
            "wet"
        ]
    },
    {
        "kanji": [
            "真",
            "実"
        ],
        "readings": [
            "まこと"
        ],
        "meanings": [
            "reality"
        ]
    },
    {
        "kanji": [
            "誠",
            "諦",
            "実"
        ],
        "readings": [
            "まこと"
        ],
        "meanings": [
            "truth"
        ]
    },
    {
        "kanji": [
            "宿",
            "舎"
        ],
        "readings": [
            "やど.る"
        ],
        "meanings": [
            "inn"
        ]
    },
    {
        "kanji": [
            "煮",
            "煎"
        ],
        "readings": [
            "に.る"
        ],
        "meanings": [
            "boil"
        ]
    },
    {
        "kanji": [
            "趣",
            "赴"
        ],
        "readings": [
            "おもむ.く"
        ],
        "meanings": [
            "become",
            "tend"
        ]
    },
    {
        "kanji": [
            "樹",
            "木"
        ],
        "readings": [
            "き"
        ],
        "meanings": [
            "wood"
        ]
    },
    {
        "kanji": [
            "囚",
            "捕"
        ],
        "readings": [
            "とら.われる"
        ],
        "meanings": [
            "catch"
        ]
    },
    {
        "kanji": [
            "納",
            "収"
        ],
        "readings": [
            "おさ.まる",
            "おさ.める"
        ],
        "meanings": [
            "reap",
            "supply",
            "obtain",
            "pay",
            "store"
        ]
    },
    {
        "kanji": [
            "憂",
            "戚",
            "愁"
        ],
        "readings": [
            "うれ.える"
        ],
        "meanings": [
            "grieve"
        ]
    },
    {
        "kanji": [
            "憂",
            "愁"
        ],
        "readings": [
            "うれ.える",
            "うれ.い"
        ],
        "meanings": [
            "be anxious",
            "lament",
            "grieve"
        ]
    },
    {
        "kanji": [
            "匂",
            "臭"
        ],
        "readings": [
            "にお.い",
            "にお.う"
        ],
        "meanings": [
            "glow",
            "stink"
        ]
    },
    {
        "kanji": [
            "船",
            "舟"
        ],
        "readings": [
            "ふな-",
            "ふね"
        ],
        "meanings": [
            "boat",
            "ship"
        ]
    },
    {
        "kanji": [
            "報",
            "酬"
        ],
        "readings": [
            "むく.いる"
        ],
        "meanings": [
            "retribution",
            "reward"
        ]
    },
    {
        "kanji": [
            "随",
            "従"
        ],
        "readings": [
            "したが.う"
        ],
        "meanings": [
            "obey",
            "submit to",
            "follow",
            "comply"
        ]
    },
    {
        "kanji": [
            "所",
            "処"
        ],
        "readings": [
            "ところ"
        ],
        "meanings": [
            "place"
        ]
    },
    {
        "kanji": [
            "尾",
            "緒"
        ],
        "readings": [
            "お"
        ],
        "meanings": [
            "end"
        ]
    },
    {
        "kanji": [
            "書",
            "描"
        ],
        "readings": [
            "か.く"
        ],
        "meanings": [
            "write"
        ]
    },
    {
        "kanji": [
            "助",
            "扶"
        ],
        "readings": [
            "たす.ける"
        ],
        "meanings": [
            "help",
            "assist"
        ]
    },
    {
        "kanji": [
            "創",
            "傷"
        ],
        "readings": [
            "きず"
        ],
        "meanings": [
            "hurt",
            "injury",
            "wound"
        ]
    },
    {
        "kanji": [
            "痛",
            "傷"
        ],
        "readings": [
            "いた.む",
            "いた.める"
        ],
        "meanings": [
            "hurt",
            "pain"
        ]
    },
    {
        "kanji": [
            "優",
            "勝"
        ],
        "readings": [
            "まさ.る",
            "すぐ.れる"
        ],
        "meanings": [
            "excel"
        ]
    },
    {
        "kanji": [
            "尚",
            "猶"
        ],
        "readings": [
            "なお"
        ],
        "meanings": [
            "still",
            "furthermore",
            "yet"
        ]
    },
    {
        "kanji": [
            "渡",
            "渉"
        ],
        "readings": [
            "わた.る"
        ],
        "meanings": [
            "ferry",
            "ford",
            "import",
            "transit"
        ]
    },
    {
        "kanji": [
            "称",
            "揚"
        ],
        "readings": [
            "あ.げる"
        ],
        "meanings": [
            "praise"
        ]
    },
    {
        "kanji": [
            "突",
            "衝"
        ],
        "readings": [
            "つ.く"
        ],
        "meanings": [
            "pierce",
            "stab",
            "thrust",
            "prick"
        ]
    },
    {
        "kanji": [
            "褒",
            "誉",
            "賞"
        ],
        "readings": [
            "ほ.める"
        ],
        "meanings": [
            "praise"
        ]
    },
    {
        "kanji": [
            "余",
            "剰"
        ],
        "readings": [
            "あま.る",
            "あま.り"
        ],
        "meanings": [
            "surplus"
        ]
    },
    {
        "kanji": [
            "土",
            "壌"
        ],
        "readings": [
            "つち"
        ],
        "meanings": [
            "soil",
            "earth"
        ]
    },
    {
        "kanji": [
            "嬢",
            "娘"
        ],
        "readings": [
            "むすめ"
        ],
        "meanings": [
            "girl",
            "daughter"
        ]
    },
    {
        "kanji": [
            "浄",
            "清"
        ],
        "readings": [
            "きよ.い",
            "きよ.める"
        ],
        "meanings": [
            "exorcise",
            "purify",
            "cleanse"
        ]
    },
    {
        "kanji": [
            "頼",
            "嘱"
        ],
        "readings": [
            "たの.む"
        ],
        "meanings": [
            "request"
        ]
    },
    {
        "kanji": [
            "増",
            "殖"
        ],
        "readings": [
            "ふ.やす",
            "ふ.える"
        ],
        "meanings": [
            "augment",
            "increase"
        ]
    },
    {
        "kanji": [
            "幽",
            "深"
        ],
        "readings": [
            "ふか.い"
        ],
        "meanings": [
            "deep"
        ]
    },
    {
        "kanji": [
            "辛",
            "辣"
        ],
        "readings": [
            "から.い"
        ],
        "meanings": [
            "spicy"
        ]
    },
    {
        "kanji": [
            "端",
            "刃"
        ],
        "readings": [
            "は"
        ],
        "meanings": [
            "edge"
        ]
    },
    {
        "kanji": [
            "葉",
            "刃"
        ],
        "readings": [
            "は"
        ],
        "meanings": [
            "blade"
        ]
    },
    {
        "kanji": [
            "吹",
            "噴"
        ],
        "readings": [
            "ふ.く"
        ],
        "meanings": [
            "emit"
        ]
    },
    {
        "kanji": [
            "眠",
            "睡"
        ],
        "readings": [
            "ねむ.る",
            "ねむ.い"
        ],
        "meanings": [
            "sleep",
            "die"
        ]
    },
    {
        "kanji": [
            "代",
            "世"
        ],
        "readings": [
            "よ"
        ],
        "meanings": [
            "generation"
        ]
    },
    {
        "kanji": [
            "調",
            "整"
        ],
        "readings": [
            "ととの.える",
            "ととの.う"
        ],
        "meanings": [
            "meter",
            "tune",
            "key (music)",
            "tone"
        ]
    },
    {
        "kanji": [
            "等",
            "斉"
        ],
        "readings": [
            "ひと.しい"
        ],
        "meanings": [
            "equal"
        ]
    },
    {
        "kanji": [
            "斥",
            "退"
        ],
        "readings": [
            "しりぞ.ける"
        ],
        "meanings": [
            "retreat",
            "repel",
            "withdraw",
            "reject"
        ]
    },
    {
        "kanji": [
            "背",
            "脊"
        ],
        "readings": [
            "せ",
            "せい"
        ],
        "meanings": [
            "stature",
            "height"
        ]
    },
    {
        "kanji": [
            "盗",
            "窃"
        ],
        "readings": [
            "ぬす.む"
        ],
        "meanings": [
            "steal"
        ]
    },
    {
        "kanji": [
            "秘",
            "窃"
        ],
        "readings": [
            "ひそ.か"
        ],
        "meanings": [
            "secret"
        ]
    },
    {
        "kanji": [
            "戦",
            "闘"
        ],
        "readings": [
            "たたか.う"
        ],
        "meanings": [
            "war"
        ]
    },
    {
        "kanji": [
            "践",
            "踏"
        ],
        "readings": [
            "ふ.む"
        ],
        "meanings": [
            "trample",
            "carry through"
        ]
    },
    {
        "kanji": [
            "択",
            "選"
        ],
        "readings": [
            "えら.ぶ"
        ],
        "meanings": [
            "choose",
            "prefer",
            "select",
            "elect"
        ]
    },
    {
        "kanji": [
            "善",
            "良"
        ],
        "readings": [
            "い.い",
            "よ.い"
        ],
        "meanings": [
            "good"
        ]
    },
    {
        "kanji": [
            "全",
            "総"
        ],
        "readings": [
            "すべ.て"
        ],
        "meanings": [
            "whole",
            "all"
        ]
    },
    {
        "kanji": [
            "哲",
            "朗",
            "爽"
        ],
        "readings": [
            "あき.らか"
        ],
        "meanings": [
            "clear"
        ]
    },
    {
        "kanji": [
            "捜",
            "探"
        ],
        "readings": [
            "さが.す"
        ],
        "meanings": [
            "search",
            "look for"
        ]
    },
    {
        "kanji": [
            "速",
            "早"
        ],
        "readings": [
            "はや-",
            "はや.い",
            "はや.める"
        ],
        "meanings": [
            "fast"
        ]
    },
    {
        "kanji": [
            "走",
            "奔"
        ],
        "readings": [
            "はし.る"
        ],
        "meanings": [
            "run"
        ]
    },
    {
        "kanji": [
            "送",
            "贈"
        ],
        "readings": [
            "おく.る"
        ],
        "meanings": [
            "send"
        ]
    },
    {
        "kanji": [
            "臓",
            "腸"
        ],
        "readings": [
            "はらわた"
        ],
        "meanings": [
            "bowels",
            "viscera"
        ]
    },
    {
        "kanji": [
            "傍",
            "側"
        ],
        "readings": [
            "そば"
        ],
        "meanings": [
            "side"
        ]
    },
    {
        "kanji": [
            "捉",
            "捕"
        ],
        "readings": [
            "とら.える"
        ],
        "meanings": [
            "catch",
            "capture"
        ]
    },
    {
        "kanji": [
            "伐",
            "打"
        ],
        "readings": [
            "う.つ"
        ],
        "meanings": [
            "strike"
        ]
    },
    {
        "kanji": [
            "並",
            "対"
        ],
        "readings": [
            "なら.ぶ"
        ],
        "meanings": [
            "equal"
        ]
    },
    {
        "kanji": [
            "頂",
            "戴"
        ],
        "readings": [
            "いただ.く"
        ],
        "meanings": [
            "receive"
        ]
    },
    {
        "kanji": [
            "代",
            "替"
        ],
        "readings": [
            "か.える",
            "か.わる"
        ],
        "meanings": [
            "substitute"
        ]
    },
    {
        "kanji": [
            "代",
            "変"
        ],
        "readings": [
            "か.える",
            "か.わり",
            "か.わる"
        ],
        "meanings": [
            "change"
        ]
    },
    {
        "kanji": [
            "朝",
            "旦"
        ],
        "readings": [
            "あさ"
        ],
        "meanings": [
            "morning"
        ]
    },
    {
        "kanji": [
            "蓄",
            "貯"
        ],
        "readings": [
            "たくわ.える"
        ],
        "meanings": [
            "store"
        ]
    },
    {
        "kanji": [
            "内",
            "中"
        ],
        "readings": [
            "うち"
        ],
        "meanings": [
            "inside"
        ]
    },
    {
        "kanji": [
            "帳",
            "幕"
        ],
        "readings": [
            "とばり"
        ],
        "meanings": [
            "curtain"
        ]
    },
    {
        "kanji": [
            "聞",
            "聴"
        ],
        "readings": [
            "き.く"
        ],
        "meanings": [
            "listen"
        ]
    },
    {
        "kanji": [
            "沈",
            "没"
        ],
        "readings": [
            "しず.む"
        ],
        "meanings": [
            "sink"
        ]
    },
    {
        "kanji": [
            "締",
            "閉"
        ],
        "readings": [
            "し.まる",
            "し.める"
        ],
        "meanings": [
            "shut"
        ]
    },
    {
        "kanji": [
            "溺",
            "没"
        ],
        "readings": [
            "おぼ.れる"
        ],
        "meanings": [
            "drown"
        ]
    },
    {
        "kanji": [
            "途",
            "路"
        ],
        "readings": [
            "みち"
        ],
        "meanings": [
            "route",
            "road"
        ]
    },
    {
        "kanji": [
            "努",
            "勉"
        ],
        "readings": [
            "つと.める"
        ],
        "meanings": [
            "diligent"
        ]
    },
    {
        "kanji": [
            "氷",
            "凍"
        ],
        "readings": [
            "こお.る"
        ],
        "meanings": [
            "congeal"
        ]
    },
    {
        "kanji": [
            "動",
            "揺"
        ],
        "readings": [
            "うご.く"
        ],
        "meanings": [
            "shake"
        ]
    },
    {
        "kanji": [
            "憬",
            "憧"
        ],
        "readings": [
            "あこが.れる"
        ],
        "meanings": [
            "admire",
            "aspire to"
        ]
    },
    {
        "kanji": [
            "奈",
            "那"
        ],
        "readings": [
            "いかん"
        ],
        "meanings": [
            "what?"
        ]
    },
    {
        "kanji": [
            "二",
            "弐"
        ],
        "readings": [
            "ふた.つ"
        ],
        "meanings": [
            "two"
        ]
    },
    {
        "kanji": [
            "破",
            "敗"
        ],
        "readings": [
            "やぶ.れる"
        ],
        "meanings": [
            "defeat"
        ]
    },
    {
        "kanji": [
            "肌",
            "膚"
        ],
        "readings": [
            "はだ"
        ],
        "meanings": [
            "texture",
            "body",
            "skin",
            "grain"
        ]
    },
    {
        "kanji": [
            "発",
            "放"
        ],
        "readings": [
            "はな.つ"
        ],
        "meanings": [
            "emit"
        ]
    },
    {
        "kanji": [
            "茂",
            "繁"
        ],
        "readings": [
            "しげ.る"
        ],
        "meanings": [
            "overgrown"
        ]
    },
    {
        "kanji": [
            "鬱",
            "繁"
        ],
        "readings": [
            "しげ.る"
        ],
        "meanings": [
            "luxuriant"
        ]
    },
    {
        "kanji": [
            "媛",
            "姫"
        ],
        "readings": [
            "ひめ"
        ],
        "meanings": [
            "princess"
        ]
    },
    {
        "kanji": [
            "面",
            "表"
        ],
        "readings": [
            "おもて"
        ],
        "meanings": [
            "surface"
        ]
    },
    {
        "kanji": [
            "附",
            "付"
        ],
        "readings": [
            "つ.ける",
            "つ.く"
        ],
        "meanings": [
            "refer to",
            "attach",
            "append"
        ]
    },
    {
        "kanji": [
            "遍",
            "普"
        ],
        "readings": [
            "あまね.く"
        ],
        "meanings": [
            "generally"
        ]
    },
    {
        "kanji": [
            "蔽",
            "覆"
        ],
        "readings": [
            "おお.う"
        ],
        "meanings": [
            "capsize",
            "shade",
            "cover",
            "mantle",
            "be ruined"
        ]
    },
    {
        "kanji": [
            "湧",
            "沸"
        ],
        "readings": [
            "わ.く"
        ],
        "meanings": [
            "uproar",
            "boil",
            "breed",
            "seethe",
            "ferment"
        ]
    },
    {
        "kanji": [
            "亡",
            "滅"
        ],
        "readings": [
            "ほろ.ぶ",
            "ほろ.ぼす",
            "ほろ.びる"
        ],
        "meanings": [
            "perish"
        ]
    },
    {
        "kanji": [
            "隷",
            "僕"
        ],
        "readings": [
            "しもべ"
        ],
        "meanings": [
            "servant"
        ]
    },
    {
        "kanji": [
            "磨",
            "摩"
        ],
        "readings": [
            "す.る"
        ],
        "meanings": [
            "grind",
            "polish"
        ]
    },
    {
        "kanji": [
            "曖",
            "昧",
            "冥",
            "幽"
        ],
        "readings": [
            "くら.い"
        ],
        "meanings": [
            "dark"
        ]
    },
    {
        "kanji": [
            "明",
            "朗"
        ],
        "readings": [
            "あき.らか"
        ],
        "meanings": [
            "bright"
        ]
    },
    {
        "kanji": [
            "躍",
            "踊"
        ],
        "readings": [
            "おど.る"
        ],
        "meanings": [
            "leap",
            "skip",
            "dance"
        ]
    },
    {
        "kanji": [
            "融",
            "溶"
        ],
        "readings": [
            "と.ける",
            "と.かす"
        ],
        "meanings": [
            "melt",
            "dissolve"
        ]
    },
    {
        "kanji": [
            "錬",
            "練"
        ],
        "readings": [
            "ね.る"
        ],
        "meanings": [
            "drill",
            "train",
            "polish",
            "refine"
        ]
    },
    {
        "kanji": [
            "諧",
            "和"
        ],
        "readings": [
            "やわ.らぐ"
        ],
        "meanings": [
            "harmony"
        ]
    }
]

// Expanded candidate layer for ijidoukun.js
// Original ijidoukun entries are preserved unchanged.
// Candidates are generated from Unicode 18.0.0 Unihan kJapaneseKun readings.
// IMPORTANT: same kun reading does NOT prove same meaning or natural Japanese usage.
// Review candidateKanji before merging any item into ijidoukun.
var ijidoukun_candidates = [
    {
        "sourceGroup": 1,
        "kanji": [
            "押",
            "圧"
        ],
        "candidateKanji": [
            "偞",
            "制",
            "压",
            "壓",
            "娖",
            "尉",
            "扼",
            "抑",
            "按",
            "捘",
            "捺",
            "捼",
            "推",
            "揖",
            "搙",
            "搵",
            "摧",
            "撙",
            "撨",
            "撳",
            "擠",
            "擪",
            "攮",
            "晉",
            "熨",
            "牡",
            "雄"
        ],
        "readings": [
            "おさ.える",
            "お.さえる",
            "お.す"
        ],
        "meanings": [
            "push"
        ]
    },
    {
        "sourceGroup": 2,
        "kanji": [
            "圧",
            "抑"
        ],
        "candidateKanji": [
            "制",
            "压",
            "壓",
            "娖",
            "尉",
            "扼",
            "押",
            "按",
            "搙",
            "搵",
            "撙",
            "撳",
            "擪",
            "晉",
            "熨"
        ],
        "readings": [
            "おさ.える"
        ],
        "meanings": [
            "push"
        ]
    },
    {
        "sourceGroup": 3,
        "kanji": [
            "案",
            "机"
        ],
        "candidateKanji": [
            "几",
            "桯",
            "榥",
            "檯"
        ],
        "readings": [
            "つくえ"
        ],
        "meanings": [
            "table"
        ]
    },
    {
        "sourceGroup": 4,
        "kanji": [
            "依",
            "因"
        ],
        "candidateKanji": [
            "亱",
            "仍",
            "仗",
            "仛",
            "佹",
            "倚",
            "儴",
            "凭",
            "囙",
            "夜",
            "寄",
            "寓",
            "庽",
            "憑",
            "扔",
            "拠",
            "搓",
            "撚",
            "據",
            "由",
            "穸",
            "綯",
            "緣",
            "縁",
            "縒",
            "绹",
            "託",
            "讬",
            "隐",
            "隠",
            "靠",
            "馮"
        ],
        "readings": [
            "よ.る"
        ],
        "meanings": [
            "depend on"
        ]
    },
    {
        "sourceGroup": 5,
        "kanji": [
            "依",
            "拠"
        ],
        "candidateKanji": [
            "亱",
            "仍",
            "仗",
            "仛",
            "佹",
            "倚",
            "儴",
            "凭",
            "囙",
            "因",
            "夜",
            "寄",
            "寓",
            "庽",
            "憑",
            "扔",
            "搓",
            "撚",
            "據",
            "由",
            "穸",
            "綯",
            "緣",
            "縁",
            "縒",
            "绹",
            "託",
            "讬",
            "隐",
            "隠",
            "靠",
            "馮"
        ],
        "readings": [
            "よ.る"
        ],
        "meanings": [
            "therefore"
        ]
    },
    {
        "sourceGroup": 6,
        "kanji": [
            "威",
            "嚇"
        ],
        "candidateKanji": [
            "吓",
            "嗋",
            "縅",
            "脅",
            "詾"
        ],
        "readings": [
            "おど.す"
        ],
        "meanings": [
            "majesty",
            "dignity",
            "threaten"
        ]
    },
    {
        "sourceGroup": 7,
        "kanji": [
            "脅",
            "威"
        ],
        "candidateKanji": [
            "吓",
            "嗋",
            "嚇",
            "縅",
            "詾"
        ],
        "readings": [
            "おど.かす",
            "おど.す"
        ],
        "meanings": [
            "threaten"
        ]
    },
    {
        "sourceGroup": 8,
        "kanji": [
            "為",
            "造",
            "作"
        ],
        "candidateKanji": [
            "做",
            "爲",
            "製"
        ],
        "readings": [
            "つく.る"
        ],
        "meanings": [
            "make"
        ]
    },
    {
        "sourceGroup": 9,
        "kanji": [
            "畏",
            "慄",
            "惧",
            "恐"
        ],
        "candidateKanji": [
            "伀",
            "伈",
            "侙",
            "儭",
            "兇",
            "兢",
            "凛",
            "凜",
            "匈",
            "咺",
            "嘵",
            "忷",
            "怕",
            "怖",
            "怵",
            "恗",
            "恟",
            "恾",
            "悎",
            "悑",
            "悚",
            "悸",
            "惴",
            "惶",
            "愞",
            "慞",
            "慴",
            "懍",
            "懔",
            "懝",
            "懼",
            "懾",
            "瞿",
            "竦",
            "虩",
            "讋",
            "龖"
        ],
        "readings": [
            "おそ.れる"
        ],
        "meanings": [
            "fear"
        ]
    },
    {
        "sourceGroup": 10,
        "kanji": [
            "遷",
            "移"
        ],
        "candidateKanji": [
            "侇",
            "写",
            "冩",
            "寫",
            "徙",
            "抄",
            "拪",
            "搬",
            "摸",
            "敫",
            "映",
            "暎",
            "痬",
            "碊",
            "謄",
            "迁",
            "迻",
            "鈔"
        ],
        "readings": [
            "うつ.る",
            "うつ.す"
        ],
        "meanings": [
            "move",
            "change"
        ]
    },
    {
        "sourceGroup": 11,
        "kanji": [
            "遷",
            "移",
            "転"
        ],
        "candidateKanji": [
            "侇",
            "徙",
            "拪",
            "敫",
            "映",
            "暎",
            "痬",
            "碊",
            "迁",
            "迻"
        ],
        "readings": [
            "うつ.る"
        ],
        "meanings": [
            "change"
        ]
    },
    {
        "sourceGroup": 12,
        "kanji": [
            "標",
            "印"
        ],
        "candidateKanji": [
            "丶",
            "幖",
            "徴",
            "徵",
            "徽",
            "瑞",
            "璽",
            "症",
            "章",
            "記",
            "識",
            "讖",
            "首",
            "騐",
            "験",
            "驗"
        ],
        "readings": [
            "しるし"
        ],
        "meanings": [
            "evidence",
            "symbol",
            "stamp",
            "mark",
            "imprint",
            "emblem",
            "seal",
            "trademark",
            "souvenir"
        ]
    },
    {
        "sourceGroup": 13,
        "kanji": [
            "咽",
            "喉"
        ],
        "candidateKanji": [
            "吭",
            "嗌",
            "嗓",
            "噲",
            "嚥",
            "嚨",
            "胭",
            "臙",
            "頏"
        ],
        "readings": [
            "のど"
        ],
        "meanings": [
            "throat"
        ]
    },
    {
        "sourceGroup": 14,
        "kanji": [
            "飲",
            "喫"
        ],
        "candidateKanji": [
            "吞",
            "呑",
            "咰",
            "哈",
            "嗑",
            "嗢",
            "嚥",
            "歠",
            "阷",
            "飡",
            "飮"
        ],
        "readings": [
            "の.む"
        ],
        "meanings": [
            "drink",
            "smoke"
        ]
    },
    {
        "sourceGroup": 15,
        "kanji": [
            "陰",
            "影"
        ],
        "candidateKanji": [
            "侌",
            "庥",
            "廕",
            "景",
            "晷",
            "蔭",
            "阥",
            "隂"
        ],
        "readings": [
            "かげ"
        ],
        "meanings": [
            "shadow"
        ]
    },
    {
        "sourceGroup": 16,
        "kanji": [
            "隠",
            "潜"
        ],
        "candidateKanji": [
            "乚",
            "僾",
            "匿",
            "廀",
            "瞹",
            "竄",
            "蔵",
            "藏",
            "蟄",
            "蠖",
            "陗",
            "隐",
            "隱",
            "馗"
        ],
        "readings": [
            "かく.れる"
        ],
        "meanings": [
            "conceal",
            "hide"
        ]
    },
    {
        "sourceGroup": 17,
        "kanji": [
            "隠",
            "潜",
            "蔵"
        ],
        "candidateKanji": [
            "乚",
            "僾",
            "匿",
            "廀",
            "瞹",
            "竄",
            "藏",
            "蟄",
            "蠖",
            "陗",
            "隐",
            "隱",
            "馗"
        ],
        "readings": [
            "かく.れる"
        ],
        "meanings": [
            "hide"
        ]
    },
    {
        "sourceGroup": 18,
        "kanji": [
            "隠",
            "秘"
        ],
        "candidateKanji": [
            "匸",
            "匽",
            "匿",
            "廀",
            "廋",
            "薆",
            "賍",
            "贓",
            "贜",
            "隐"
        ],
        "readings": [
            "かく.す"
        ],
        "meanings": [
            "conceal"
        ]
    },
    {
        "sourceGroup": 19,
        "kanji": [
            "唄",
            "謡",
            "詠",
            "歌"
        ],
        "candidateKanji": [
            "吟",
            "呻",
            "咏",
            "哥",
            "哦",
            "唱",
            "唻",
            "嗙",
            "嘔",
            "欧",
            "歐",
            "謌",
            "謠",
            "謳"
        ],
        "readings": [
            "うた.う"
        ],
        "meanings": [
            "song"
        ]
    },
    {
        "sourceGroup": 20,
        "kanji": [
            "唄",
            "歌"
        ],
        "candidateKanji": [
            "吟",
            "呻",
            "咏",
            "哥",
            "哦",
            "唱",
            "唻",
            "嗙",
            "嘔",
            "欧",
            "歐",
            "詠",
            "謌",
            "謠",
            "謡",
            "謳"
        ],
        "readings": [
            "うた",
            "うた.う"
        ],
        "meanings": [
            "song"
        ]
    },
    {
        "sourceGroup": 21,
        "kanji": [
            "唄",
            "謡"
        ],
        "candidateKanji": [
            "吟",
            "呻",
            "咏",
            "哥",
            "哦",
            "唱",
            "唻",
            "嗙",
            "嘔",
            "欧",
            "歌",
            "歐",
            "詠",
            "謌",
            "謠",
            "謳"
        ],
        "readings": [
            "うた.う"
        ],
        "meanings": [
            "ballad",
            "song"
        ]
    },
    {
        "sourceGroup": 22,
        "kanji": [
            "永",
            "長"
        ],
        "candidateKanji": [
            "倰",
            "兏",
            "昶",
            "曼",
            "猗",
            "畼",
            "縯",
            "脩",
            "覃",
            "镹",
            "隑",
            "餑",
            "駿"
        ],
        "readings": [
            "なが.い"
        ],
        "meanings": [
            "long"
        ]
    },
    {
        "sourceGroup": 23,
        "kanji": [
            "増",
            "益"
        ],
        "candidateKanji": [
            "倍",
            "兹",
            "匬",
            "升",
            "埝",
            "埤",
            "增",
            "字",
            "斗",
            "斛",
            "朇",
            "枡",
            "桝",
            "滋",
            "玆",
            "磴",
            "稵",
            "茲",
            "賆",
            "賸",
            "鮅",
            "鱒"
        ],
        "readings": [
            "ま.す"
        ],
        "meanings": [
            "gain"
        ]
    },
    {
        "sourceGroup": 24,
        "kanji": [
            "歓",
            "悦"
        ],
        "candidateKanji": [
            "俽",
            "倇",
            "僖",
            "兊",
            "兌",
            "兑",
            "台",
            "咍",
            "啴",
            "喜",
            "嗂",
            "嘽",
            "姇",
            "娎",
            "娧",
            "娾",
            "忔",
            "忻",
            "怡",
            "怤",
            "恱",
            "悅",
            "惞",
            "愹",
            "慆",
            "慶",
            "憘",
            "憙",
            "懌",
            "懽",
            "欣",
            "欯",
            "歡",
            "熈",
            "臺",
            "蓚",
            "衎",
            "訢",
            "說",
            "説",
            "賀",
            "驩"
        ],
        "readings": [
            "よろこ.ぶ"
        ],
        "meanings": [
            "joy"
        ]
    },
    {
        "sourceGroup": 25,
        "kanji": [
            "円",
            "丸"
        ],
        "candidateKanji": [
            "侖",
            "厷",
            "団",
            "圌",
            "圎",
            "圓",
            "團",
            "圜",
            "圝",
            "摶",
            "槫",
            "輐"
        ],
        "readings": [
            "まる.い",
            "まる"
        ],
        "meanings": [
            "round"
        ]
    },
    {
        "sourceGroup": 26,
        "kanji": [
            "行",
            "往"
        ],
        "candidateKanji": [
            "之",
            "于",
            "倁",
            "儌",
            "如",
            "幾",
            "彭",
            "征",
            "徂",
            "徃",
            "徆",
            "徍",
            "徰",
            "歸",
            "渭",
            "竛",
            "跥",
            "跺",
            "躞",
            "辸",
            "迋",
            "迠",
            "迬",
            "迱",
            "迶",
            "逝",
            "逳",
            "遃",
            "遦",
            "適",
            "邁"
        ],
        "readings": [
            "ゆ.く",
            "い.く"
        ],
        "meanings": [
            "journey",
            "going"
        ]
    },
    {
        "sourceGroup": 27,
        "kanji": [
            "応",
            "答"
        ],
        "candidateKanji": [
            "嘫",
            "荅",
            "譍"
        ],
        "readings": [
            "こた.える"
        ],
        "meanings": [
            "answer"
        ]
    },
    {
        "sourceGroup": 28,
        "kanji": [
            "押",
            "抑"
        ],
        "candidateKanji": [
            "制",
            "压",
            "圧",
            "壓",
            "娖",
            "尉",
            "扼",
            "按",
            "搙",
            "搵",
            "撙",
            "撳",
            "擪",
            "晉",
            "熨"
        ],
        "readings": [
            "おさ.える"
        ],
        "meanings": [
            "do in spite of",
            "press",
            "shove",
            "seal",
            "push"
        ]
    },
    {
        "sourceGroup": 29,
        "kanji": [
            "丘",
            "岡"
        ],
        "candidateKanji": [
            "丠",
            "冢",
            "坏",
            "坯",
            "坵",
            "堁",
            "堈",
            "塔",
            "壔",
            "壣",
            "崗",
            "邱",
            "阜",
            "陵",
            "陸",
            "隴"
        ],
        "readings": [
            "おか"
        ],
        "meanings": [
            "knoll",
            "hill"
        ]
    },
    {
        "sourceGroup": 30,
        "kanji": [
            "屋",
            "家"
        ],
        "candidateKanji": [
            "倻",
            "哉",
            "唗",
            "弥",
            "歟",
            "矢",
            "笶",
            "箘",
            "箟",
            "箭",
            "耶",
            "輻",
            "邪",
            "鍭"
        ],
        "readings": [
            "や"
        ],
        "meanings": [
            "house"
        ]
    },
    {
        "sourceGroup": 31,
        "kanji": [
            "臆",
            "胸"
        ],
        "candidateKanji": [
            "匈",
            "宗",
            "廔",
            "旨",
            "棟",
            "極",
            "橦",
            "檼",
            "欐",
            "膺"
        ],
        "readings": [
            "むね"
        ],
        "meanings": [
            "heart"
        ]
    },
    {
        "sourceGroup": 32,
        "kanji": [
            "俺",
            "我"
        ],
        "candidateKanji": [
            "余",
            "吾",
            "咱",
            "喒",
            "坮",
            "朕"
        ],
        "readings": [
            "われ"
        ],
        "meanings": [
            "I"
        ]
    },
    {
        "sourceGroup": 33,
        "kanji": [
            "降",
            "下"
        ],
        "candidateKanji": [
            "卸",
            "缷"
        ],
        "readings": [
            "お.ろす",
            "くだ.る",
            "お.りる",
            "くだ.す"
        ],
        "meanings": [
            "descend"
        ]
    },
    {
        "sourceGroup": 34,
        "kanji": [
            "価",
            "値"
        ],
        "candidateKanji": [
            "估",
            "值",
            "傭",
            "價",
            "沽"
        ],
        "readings": [
            "あたい"
        ],
        "meanings": [
            "price",
            "value"
        ]
    },
    {
        "sourceGroup": 35,
        "kanji": [
            "嫁",
            "婦"
        ],
        "candidateKanji": [
            "娵",
            "媳"
        ],
        "readings": [
            "よめ"
        ],
        "meanings": [
            "bride"
        ]
    },
    {
        "sourceGroup": 36,
        "kanji": [
            "内",
            "家"
        ],
        "candidateKanji": [
            "中",
            "內",
            "打",
            "衷",
            "裡"
        ],
        "readings": [
            "うち"
        ],
        "meanings": [
            "home",
            "house"
        ]
    },
    {
        "sourceGroup": 37,
        "kanji": [
            "隙",
            "暇"
        ],
        "candidateKanji": [
            "衅",
            "遑",
            "郤",
            "釁",
            "隟"
        ],
        "readings": [
            "ひま"
        ],
        "meanings": [
            "leisure"
        ]
    },
    {
        "sourceGroup": 38,
        "kanji": [
            "謡",
            "歌"
        ],
        "candidateKanji": [
            "吟",
            "呻",
            "咏",
            "哥",
            "哦",
            "唱",
            "唻",
            "嗙",
            "嘔",
            "欧",
            "歐",
            "詠",
            "謌",
            "謠",
            "謳"
        ],
        "readings": [
            "うた.う"
        ],
        "meanings": [
            "song",
            "sing"
        ]
    },
    {
        "sourceGroup": 39,
        "kanji": [
            "川",
            "河"
        ],
        "candidateKanji": [
            "側",
            "巛",
            "汜",
            "皮",
            "皽",
            "臚",
            "革",
            "韐"
        ],
        "readings": [
            "かわ"
        ],
        "meanings": [
            "river"
        ]
    },
    {
        "sourceGroup": 40,
        "kanji": [
            "華",
            "花"
        ],
        "candidateKanji": [
            "芭",
            "芲",
            "英",
            "荂",
            "葩",
            "蕐",
            "鼻"
        ],
        "readings": [
            "はな"
        ],
        "meanings": [
            "flower"
        ]
    },
    {
        "sourceGroup": 41,
        "kanji": [
            "財",
            "貨"
        ],
        "candidateKanji": [
            "宝",
            "寚",
            "寳",
            "寶",
            "幣",
            "琛",
            "裹",
            "貲",
            "貹",
            "賝",
            "賯",
            "鈺"
        ],
        "readings": [
            "たから"
        ],
        "meanings": [
            "property"
        ]
    },
    {
        "sourceGroup": 42,
        "kanji": [
            "餓",
            "飢"
        ],
        "candidateKanji": [
            "埶",
            "栽",
            "植",
            "樹",
            "殖",
            "畤",
            "秧",
            "種",
            "稵",
            "稼",
            "穥",
            "腇",
            "蒔",
            "藝",
            "餒",
            "餧",
            "餵",
            "饉",
            "饑"
        ],
        "readings": [
            "う.える"
        ],
        "meanings": [
            "starve",
            "hungry"
        ]
    },
    {
        "sourceGroup": 43,
        "kanji": [
            "会",
            "遇"
        ],
        "candidateKanji": [
            "佸",
            "俉",
            "値",
            "值",
            "勰",
            "匌",
            "吁",
            "合",
            "咨",
            "啎",
            "嗚",
            "嗟",
            "噫",
            "夆",
            "姤",
            "恊",
            "於",
            "會",
            "猗",
            "羌",
            "翕",
            "脗",
            "覯",
            "覿",
            "逅",
            "逑",
            "逢",
            "遘",
            "遭",
            "邂",
            "郃"
        ],
        "readings": [
            "あ.う"
        ],
        "meanings": [
            "interview",
            "meet"
        ]
    },
    {
        "sourceGroup": 44,
        "kanji": [
            "合",
            "遭",
            "会"
        ],
        "candidateKanji": [
            "佮",
            "併",
            "佸",
            "俉",
            "倂",
            "値",
            "值",
            "勠",
            "勰",
            "匌",
            "吁",
            "咨",
            "啎",
            "嗚",
            "嗟",
            "噫",
            "夆",
            "姤",
            "并",
            "幷",
            "恊",
            "於",
            "會",
            "猗",
            "羌",
            "翕",
            "脗",
            "覯",
            "覿",
            "逅",
            "逑",
            "逢",
            "遇",
            "遘",
            "邂",
            "郃"
        ],
        "readings": [
            "あ.う",
            "あ.わせる"
        ],
        "meanings": [
            "join"
        ]
    },
    {
        "sourceGroup": 45,
        "kanji": [
            "会",
            "集"
        ],
        "candidateKanji": [
            "亼",
            "佸",
            "僔",
            "僦",
            "儧",
            "儹",
            "凑",
            "勼",
            "卙",
            "坌",
            "夠",
            "寯",
            "彙",
            "彚",
            "攅",
            "攢",
            "朝",
            "湊",
            "滀",
            "潀",
            "潨",
            "稡",
            "聚",
            "萃",
            "蟠",
            "軿",
            "輧",
            "輳",
            "鄼",
            "酇",
            "骪",
            "骫",
            "鬷"
        ],
        "readings": [
            "あつ.まる"
        ],
        "meanings": [
            "meet"
        ]
    },
    {
        "sourceGroup": 46,
        "kanji": [
            "遭",
            "会"
        ],
        "candidateKanji": [
            "佮",
            "併",
            "佸",
            "俉",
            "倂",
            "値",
            "值",
            "勠",
            "勰",
            "匌",
            "吁",
            "合",
            "咨",
            "啎",
            "嗚",
            "嗟",
            "噫",
            "夆",
            "姤",
            "并",
            "幷",
            "恊",
            "於",
            "會",
            "猗",
            "羌",
            "翕",
            "脗",
            "覯",
            "覿",
            "逅",
            "逑",
            "逢",
            "遇",
            "遘",
            "邂",
            "郃"
        ],
        "readings": [
            "あ.う",
            "あ.わせる"
        ],
        "meanings": [
            "association",
            "join",
            "party",
            "meet",
            "interview"
        ]
    },
    {
        "sourceGroup": 47,
        "kanji": [
            "解",
            "説"
        ],
        "candidateKanji": [
            "劙",
            "彖",
            "悳",
            "惪",
            "挩",
            "捝",
            "觧",
            "訳",
            "訷",
            "註",
            "說",
            "論",
            "釈",
            "釋"
        ],
        "readings": [
            "と.く"
        ],
        "meanings": [
            "explanation"
        ]
    },
    {
        "sourceGroup": 48,
        "kanji": [
            "壊",
            "破",
            "毀"
        ],
        "candidateKanji": [
            "俷",
            "僨",
            "圮",
            "敗",
            "殬",
            "湈"
        ],
        "readings": [
            "やぶ.る"
        ],
        "meanings": [
            "break",
            "destroy"
        ]
    },
    {
        "sourceGroup": 49,
        "kanji": [
            "壊",
            "毀"
        ],
        "candidateKanji": [
            "俷",
            "僨",
            "圮",
            "壞",
            "敗",
            "殬",
            "湈",
            "破"
        ],
        "readings": [
            "こわ.れる",
            "やぶ.る",
            "こわ.す"
        ],
        "meanings": [
            "break",
            "destroy"
        ]
    },
    {
        "sourceGroup": 50,
        "kanji": [
            "戒",
            "警"
        ],
        "candidateKanji": [
            "儆",
            "勅",
            "敕",
            "箴",
            "蕆",
            "誋",
            "誡"
        ],
        "readings": [
            "いまし.める"
        ],
        "meanings": [
            "commandment"
        ]
    },
    {
        "sourceGroup": 51,
        "kanji": [
            "啓",
            "拓",
            "開"
        ],
        "candidateKanji": [
            "儙",
            "厇",
            "启",
            "呿",
            "啟",
            "坼",
            "墾",
            "悌",
            "披",
            "抷",
            "拆",
            "挓",
            "挨",
            "撤",
            "擺",
            "攤",
            "柝",
            "辟",
            "閻",
            "闓",
            "闙",
            "闡",
            "闢"
        ],
        "readings": [
            "ひら.く"
        ],
        "meanings": [
            "open"
        ]
    },
    {
        "sourceGroup": 52,
        "kanji": [
            "蔽",
            "蓋",
            "被",
            "覆"
        ],
        "candidateKanji": [
            "乢",
            "冃",
            "冐",
            "冒",
            "冖",
            "冡",
            "剦",
            "匸",
            "奄",
            "妎",
            "屏",
            "屛",
            "帡",
            "帲",
            "幂",
            "幕",
            "庇",
            "庰",
            "弇",
            "掩",
            "搒",
            "盍",
            "盖",
            "葢",
            "蒙",
            "薈",
            "藾",
            "襾"
        ],
        "readings": [
            "おお.う"
        ],
        "meanings": [
            "cover"
        ]
    },
    {
        "sourceGroup": 53,
        "kanji": [
            "街",
            "町"
        ],
        "candidateKanji": [
            "坊",
            "甼",
            "襠",
            "閭",
            "陌"
        ],
        "readings": [
            "まち"
        ],
        "meanings": [
            "town",
            "street"
        ]
    },
    {
        "sourceGroup": 54,
        "kanji": [
            "脅",
            "嚇"
        ],
        "candidateKanji": [
            "吓",
            "嗋",
            "威",
            "縅",
            "詾"
        ],
        "readings": [
            "おど.す"
        ],
        "meanings": [
            "threaten"
        ]
    },
    {
        "sourceGroup": 55,
        "kanji": [
            "獲",
            "得"
        ],
        "candidateKanji": [
            "刓",
            "攼",
            "鏉",
            "鐫"
        ],
        "readings": [
            "え.る"
        ],
        "meanings": [
            "may",
            "able to",
            "earn",
            "get",
            "can",
            "acquire",
            "find"
        ]
    },
    {
        "sourceGroup": 56,
        "kanji": [
            "醒",
            "覚"
        ],
        "candidateKanji": [
            "冷",
            "寤",
            "覺",
            "酲"
        ],
        "readings": [
            "さ.ます",
            "さ.める"
        ],
        "meanings": [
            "awake",
            "sober up"
        ]
    },
    {
        "sourceGroup": 57,
        "kanji": [
            "比",
            "較"
        ],
        "candidateKanji": [
            "仿",
            "儗",
            "斣",
            "方",
            "校",
            "迦"
        ],
        "readings": [
            "くら.べる"
        ],
        "meanings": [
            "compare"
        ]
    },
    {
        "sourceGroup": 58,
        "kanji": [
            "皮",
            "革"
        ],
        "candidateKanji": [
            "側",
            "巛",
            "川",
            "汜",
            "河",
            "皽",
            "臚",
            "韐"
        ],
        "readings": [
            "かわ"
        ],
        "meanings": [
            "skin",
            "leather"
        ]
    },
    {
        "sourceGroup": 59,
        "kanji": [
            "掛",
            "懸"
        ],
        "candidateKanji": [
            "亏",
            "係",
            "叀",
            "拎",
            "挂",
            "架",
            "欠",
            "玷",
            "県",
            "絓",
            "縣",
            "繋",
            "繫",
            "缺",
            "罣",
            "罥",
            "罹",
            "翔",
            "翺",
            "膄",
            "虧",
            "觖",
            "賭",
            "鈎",
            "鉤",
            "闕",
            "駆",
            "駈",
            "騫",
            "驅"
        ],
        "readings": [
            "か.ける",
            "か.かる"
        ],
        "meanings": [
            "hang",
            "depend"
        ]
    },
    {
        "sourceGroup": 60,
        "kanji": [
            "裂",
            "割"
        ],
        "candidateKanji": [
            "决",
            "刌",
            "刐",
            "划",
            "刕",
            "刢",
            "刲",
            "剅",
            "剘",
            "剮",
            "剸",
            "劈",
            "劌",
            "劐",
            "劓",
            "另",
            "咲",
            "扳",
            "拆",
            "撕",
            "撦",
            "擘",
            "攞",
            "析",
            "柝",
            "決",
            "磔",
            "葪",
            "薾",
            "釽"
        ],
        "readings": [
            "さ.く"
        ],
        "meanings": [
            "split"
        ]
    },
    {
        "sourceGroup": 61,
        "kanji": [
            "干",
            "乾"
        ],
        "candidateKanji": [
            "佀",
            "昼",
            "晝",
            "簸",
            "蒜",
            "蛭",
            "蜞"
        ],
        "readings": [
            "ほ.す",
            "ひ.る"
        ],
        "meanings": [
            "dry"
        ]
    },
    {
        "sourceGroup": 62,
        "kanji": [
            "薦",
            "奨",
            "勧"
        ],
        "candidateKanji": [
            "享",
            "侑",
            "倇",
            "儐",
            "劷",
            "勔",
            "勸",
            "奏",
            "奬",
            "惥",
            "慂",
            "慫",
            "揔",
            "獎",
            "羐",
            "羞",
            "膳",
            "臾",
            "迀",
            "進",
            "閻",
            "饈",
            "饍"
        ],
        "readings": [
            "すす.める"
        ],
        "meanings": [
            "encourage"
        ]
    },
    {
        "sourceGroup": 63,
        "kanji": [
            "薦",
            "勧"
        ],
        "candidateKanji": [
            "享",
            "侑",
            "倇",
            "儐",
            "劷",
            "勔",
            "勸",
            "奏",
            "奨",
            "奬",
            "惥",
            "慂",
            "慫",
            "揔",
            "獎",
            "羐",
            "羞",
            "膳",
            "臾",
            "迀",
            "進",
            "閻",
            "饈",
            "饍"
        ],
        "readings": [
            "すす.める"
        ],
        "meanings": [
            "recommend",
            "offer",
            "encourage",
            "advise"
        ]
    },
    {
        "sourceGroup": 64,
        "kanji": [
            "寛",
            "緩"
        ],
        "candidateKanji": [
            "俆",
            "偍",
            "勨",
            "寬",
            "攤",
            "綽",
            "縵",
            "賖",
            "逌"
        ],
        "readings": [
            "ゆる.やか"
        ],
        "meanings": [
            "relax"
        ]
    },
    {
        "sourceGroup": 65,
        "kanji": [
            "恨",
            "憾"
        ],
        "candidateKanji": [
            "侼",
            "嗛",
            "怏",
            "怨",
            "悵",
            "惆",
            "愇",
            "愠",
            "慊",
            "慍",
            "憝",
            "懎",
            "懟",
            "懭",
            "譈",
            "讟",
            "鞅"
        ],
        "readings": [
            "うら.む"
        ],
        "meanings": [
            "regret"
        ]
    },
    {
        "sourceGroup": 66,
        "kanji": [
            "換",
            "代"
        ],
        "candidateKanji": [
            "化",
            "反",
            "变",
            "吪",
            "回",
            "変",
            "帰",
            "廽",
            "徠",
            "復",
            "忒",
            "恑",
            "换",
            "易",
            "替",
            "楙",
            "歸",
            "渝",
            "皈",
            "蛙",
            "譁",
            "變",
            "貿",
            "賁",
            "返",
            "迭",
            "逓",
            "逥",
            "遞",
            "遬",
            "還",
            "鼃"
        ],
        "readings": [
            "か.える",
            "か.わる"
        ],
        "meanings": [
            "period",
            "replace",
            "convert",
            "change"
        ]
    },
    {
        "sourceGroup": 67,
        "kanji": [
            "換",
            "変"
        ],
        "candidateKanji": [
            "代",
            "化",
            "反",
            "变",
            "吪",
            "回",
            "帰",
            "廽",
            "徠",
            "復",
            "忒",
            "恑",
            "换",
            "易",
            "替",
            "楙",
            "歸",
            "渝",
            "皈",
            "蛙",
            "譁",
            "變",
            "貿",
            "賁",
            "返",
            "迭",
            "逓",
            "逥",
            "遞",
            "遬",
            "還",
            "鼃"
        ],
        "readings": [
            "か.える",
            "か.わる"
        ],
        "meanings": [
            "change"
        ]
    },
    {
        "sourceGroup": 68,
        "kanji": [
            "輪",
            "環"
        ],
        "candidateKanji": [
            "我",
            "輞",
            "鐶",
            "镮"
        ],
        "readings": [
            "わ"
        ],
        "meanings": [
            "ring",
            "wheel",
            "link",
            "circle"
        ]
    },
    {
        "sourceGroup": 69,
        "kanji": [
            "視",
            "看",
            "覧",
            "見"
        ],
        "candidateKanji": [
            "佔",
            "儥",
            "察",
            "監",
            "相",
            "眀",
            "省",
            "眄",
            "眎",
            "睖",
            "睞",
            "督",
            "睤",
            "睰",
            "睲",
            "睹",
            "瞟",
            "瞰",
            "瞻",
            "瞿",
            "矑",
            "矕",
            "矙",
            "矚",
            "胥",
            "覌",
            "覛",
            "覜",
            "覠",
            "覩",
            "覰",
            "観",
            "覵",
            "覶",
            "覸",
            "覽",
            "觀",
            "診",
            "詧",
            "閿",
            "闆"
        ],
        "readings": [
            "み.る"
        ],
        "meanings": [
            "see"
        ]
    },
    {
        "sourceGroup": 70,
        "kanji": [
            "胆",
            "肝"
        ],
        "candidateKanji": [
            "膻",
            "膽"
        ],
        "readings": [
            "きも"
        ],
        "meanings": [
            "nerve",
            "pluck"
        ]
    },
    {
        "sourceGroup": 71,
        "kanji": [
            "返",
            "還"
        ],
        "candidateKanji": [
            "反",
            "变",
            "吪",
            "回",
            "変",
            "帰",
            "廽",
            "徠",
            "復",
            "换",
            "換",
            "易",
            "替",
            "楙",
            "歸",
            "皈",
            "蛙",
            "貿",
            "逥",
            "鼃"
        ],
        "readings": [
            "かえ.る"
        ],
        "meanings": [
            "return"
        ]
    },
    {
        "sourceGroup": 72,
        "kanji": [
            "係",
            "関"
        ],
        "candidateKanji": [
            "拘",
            "涉",
            "渉"
        ],
        "readings": [
            "かか.わる"
        ],
        "meanings": [
            "connection"
        ]
    },
    {
        "sourceGroup": 73,
        "kanji": [
            "玩",
            "弄"
        ],
        "candidateKanji": [
            "挊",
            "挵",
            "捓",
            "翫",
            "謅"
        ],
        "readings": [
            "もてあそ.ぶ"
        ],
        "meanings": [
            "trifle with"
        ]
    },
    {
        "sourceGroup": 74,
        "kanji": [
            "伎",
            "技"
        ],
        "candidateKanji": [
            "埶",
            "工",
            "幹",
            "業",
            "芸",
            "藝",
            "術"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "skill"
        ]
    },
    {
        "sourceGroup": 75,
        "kanji": [
            "奇",
            "珍"
        ],
        "candidateKanji": [
            "珎",
            "瓌",
            "畸",
            "竒"
        ],
        "readings": [
            "めずら.しい"
        ],
        "meanings": [
            "strange"
        ]
    },
    {
        "sourceGroup": 76,
        "kanji": [
            "震",
            "揮"
        ],
        "candidateKanji": [
            "奮",
            "抖",
            "振",
            "掉"
        ],
        "readings": [
            "ふる.う"
        ],
        "meanings": [
            "shake"
        ]
    },
    {
        "sourceGroup": 77,
        "kanji": [
            "捨",
            "棄"
        ],
        "candidateKanji": [
            "偝",
            "墽",
            "弃",
            "扔",
            "拌",
            "捐",
            "撤",
            "擻",
            "遺",
            "釈",
            "釋"
        ],
        "readings": [
            "す.てる"
        ],
        "meanings": [
            "discard",
            "resign",
            "sacrifice",
            "throw away",
            "abandon",
            "reject"
        ]
    },
    {
        "sourceGroup": 78,
        "kanji": [
            "都",
            "畿",
            "京"
        ],
        "candidateKanji": [
            "亰",
            "師",
            "府"
        ],
        "readings": [
            "みやこ"
        ],
        "meanings": [
            "capital"
        ]
    },
    {
        "sourceGroup": 79,
        "kanji": [
            "尊",
            "貴"
        ],
        "candidateKanji": [
            "宗",
            "尚",
            "崇"
        ],
        "readings": [
            "たっと.い",
            "とうと.ぶ",
            "たっと.ぶ",
            "とうと.い"
        ],
        "meanings": [
            "precious"
        ]
    },
    {
        "sourceGroup": 80,
        "kanji": [
            "偽",
            "詐"
        ],
        "candidateKanji": [
            "佯",
            "侜",
            "偐",
            "僞",
            "儌",
            "嚜",
            "夎",
            "矯",
            "蓌",
            "訏",
            "詭",
            "誕",
            "諔",
            "謊",
            "譂",
            "譃",
            "譎",
            "讒",
            "陽"
        ],
        "readings": [
            "いつわ.る"
        ],
        "meanings": [
            "pretend",
            "lie",
            "falsehood",
            "deceive"
        ]
    },
    {
        "sourceGroup": 81,
        "kanji": [
            "業",
            "技"
        ],
        "candidateKanji": [
            "伎",
            "埶",
            "工",
            "幹",
            "芸",
            "藝",
            "術"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "arts",
            "vocation",
            "performance"
        ]
    },
    {
        "sourceGroup": 82,
        "kanji": [
            "芸",
            "技"
        ],
        "candidateKanji": [
            "伎",
            "埶",
            "工",
            "幹",
            "業",
            "藝",
            "術"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "craft",
            "art",
            "performance"
        ]
    },
    {
        "sourceGroup": 83,
        "kanji": [
            "却",
            "斥"
        ],
        "candidateKanji": [
            "卻",
            "擯",
            "退",
            "逬",
            "黜"
        ],
        "readings": [
            "しりぞ.ける"
        ],
        "meanings": [
            "withdraw",
            "retreat"
        ]
    },
    {
        "sourceGroup": 84,
        "kanji": [
            "却",
            "退"
        ],
        "candidateKanji": [
            "丨",
            "卻",
            "屏",
            "屛",
            "擯",
            "斥",
            "蠖",
            "踆",
            "逡",
            "逬",
            "黜"
        ],
        "readings": [
            "しりぞ.く",
            "しりぞ.ける"
        ],
        "meanings": [
            "withdraw",
            "retreat"
        ]
    },
    {
        "sourceGroup": 85,
        "kanji": [
            "脚",
            "足"
        ],
        "candidateKanji": [
            "止",
            "疋",
            "芦",
            "苹",
            "葦",
            "葭",
            "蘆",
            "趺",
            "趾",
            "踋"
        ],
        "readings": [
            "あし"
        ],
        "meanings": [
            "leg"
        ]
    },
    {
        "sourceGroup": 86,
        "kanji": [
            "鳴",
            "泣"
        ],
        "candidateKanji": [
            "吟",
            "呃",
            "咷",
            "哭",
            "唳",
            "唴",
            "唶",
            "啼",
            "啾",
            "嗁",
            "嘑",
            "噭",
            "嚶",
            "涕",
            "鷕"
        ],
        "readings": [
            "な.く"
        ],
        "meanings": [
            "cry"
        ]
    },
    {
        "sourceGroup": 87,
        "kanji": [
            "璧",
            "球",
            "玉"
        ],
        "candidateKanji": [
            "丸",
            "圭",
            "弹",
            "弾",
            "彈",
            "灵",
            "玘",
            "玜",
            "玢",
            "珒",
            "珖",
            "珝",
            "珠",
            "珣",
            "珪",
            "珹",
            "珻",
            "琄",
            "琦",
            "琪",
            "琭",
            "瑤",
            "瑧",
            "瑭",
            "瑶",
            "璋",
            "璠",
            "璣",
            "璮",
            "璹",
            "瓊",
            "瓌",
            "瓘",
            "閠",
            "霊",
            "霛",
            "靈"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "ball"
        ]
    },
    {
        "sourceGroup": 88,
        "kanji": [
            "球",
            "璧"
        ],
        "candidateKanji": [
            "丸",
            "圭",
            "弹",
            "弾",
            "彈",
            "灵",
            "玉",
            "玘",
            "玜",
            "玢",
            "珒",
            "珖",
            "珝",
            "珠",
            "珣",
            "珪",
            "珹",
            "珻",
            "琄",
            "琦",
            "琪",
            "琭",
            "瑤",
            "瑧",
            "瑭",
            "瑶",
            "璋",
            "璠",
            "璣",
            "璮",
            "璹",
            "瓊",
            "瓌",
            "瓘",
            "閠",
            "霊",
            "霛",
            "靈"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "ball",
            "sphere"
        ]
    },
    {
        "sourceGroup": 89,
        "kanji": [
            "給",
            "賜"
        ],
        "candidateKanji": [
            "貺",
            "賚",
            "贛",
            "飫"
        ],
        "readings": [
            "たも.う",
            "たま.う"
        ],
        "meanings": [
            "grant",
            "gift"
        ]
    },
    {
        "sourceGroup": 90,
        "kanji": [
            "挙",
            "揚"
        ],
        "candidateKanji": [
            "举",
            "偁",
            "僜",
            "异",
            "扛",
            "抍",
            "抖",
            "拄",
            "捒",
            "揵",
            "撬",
            "擧",
            "擻",
            "旟",
            "昂",
            "昜",
            "昻",
            "炸",
            "爯",
            "称",
            "翥",
            "翹",
            "舉",
            "襄",
            "隺",
            "颺",
            "騰",
            "驤"
        ],
        "readings": [
            "あ.げる",
            "あ.がる"
        ],
        "meanings": [
            "raise"
        ]
    },
    {
        "sourceGroup": 91,
        "kanji": [
            "空",
            "虚"
        ],
        "candidateKanji": [
            "奅",
            "婁",
            "廖",
            "廫",
            "忐",
            "忑",
            "昿",
            "曠",
            "桍",
            "椌",
            "盅",
            "磬",
            "穅",
            "罄",
            "虗",
            "虛"
        ],
        "readings": [
            "むな.しい"
        ],
        "meanings": [
            "void"
        ]
    },
    {
        "sourceGroup": 92,
        "kanji": [
            "享",
            "受"
        ],
        "candidateKanji": [
            "承",
            "歆",
            "禛",
            "稟",
            "請",
            "饗"
        ],
        "readings": [
            "う.ける"
        ],
        "meanings": [
            "take",
            "catch",
            "undergo",
            "get",
            "receive",
            "answer (phone)"
        ]
    },
    {
        "sourceGroup": 93,
        "kanji": [
            "享",
            "受",
            "承"
        ],
        "candidateKanji": [
            "歆",
            "禛",
            "稟",
            "請",
            "饗"
        ],
        "readings": [
            "う.ける"
        ],
        "meanings": [
            "receive"
        ]
    },
    {
        "sourceGroup": 94,
        "kanji": [
            "競",
            "比"
        ],
        "candidateKanji": [
            "仿",
            "儗",
            "斣",
            "方",
            "校",
            "較",
            "迦"
        ],
        "readings": [
            "くら.べる"
        ],
        "meanings": [
            "race"
        ]
    },
    {
        "sourceGroup": 95,
        "kanji": [
            "惧",
            "恐"
        ],
        "candidateKanji": [
            "伀",
            "伈",
            "侙",
            "儭",
            "兇",
            "兢",
            "凛",
            "凜",
            "匈",
            "咺",
            "嘵",
            "忷",
            "怕",
            "怖",
            "怵",
            "恗",
            "恟",
            "恾",
            "悎",
            "悑",
            "悚",
            "悸",
            "惴",
            "惶",
            "愞",
            "慄",
            "慞",
            "慴",
            "懍",
            "懔",
            "懝",
            "懼",
            "懾",
            "畏",
            "瞿",
            "竦",
            "虩",
            "讋",
            "龖"
        ],
        "readings": [
            "おそ.れる"
        ],
        "meanings": [
            "dread",
            "fear"
        ]
    },
    {
        "sourceGroup": 96,
        "kanji": [
            "里",
            "郷"
        ],
        "candidateKanji": [
            "埡",
            "落",
            "鄉",
            "鄕",
            "閈"
        ],
        "readings": [
            "さと"
        ],
        "meanings": [
            "village"
        ]
    },
    {
        "sourceGroup": 98,
        "kanji": [
            "芸",
            "業"
        ],
        "candidateKanji": [
            "伎",
            "埶",
            "工",
            "幹",
            "技",
            "藝",
            "術"
        ],
        "readings": [
            "わざ"
        ],
        "meanings": [
            "performance"
        ]
    },
    {
        "sourceGroup": 99,
        "kanji": [
            "珠",
            "玉"
        ],
        "candidateKanji": [
            "丸",
            "圭",
            "弹",
            "弾",
            "彈",
            "灵",
            "玘",
            "玜",
            "玢",
            "珒",
            "珖",
            "珝",
            "珣",
            "珪",
            "珹",
            "珻",
            "球",
            "琄",
            "琦",
            "琪",
            "琭",
            "瑤",
            "瑧",
            "瑭",
            "瑶",
            "璋",
            "璠",
            "璣",
            "璧",
            "璮",
            "璹",
            "瓊",
            "瓌",
            "瓘",
            "閠",
            "霊",
            "霛",
            "靈"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "jewel"
        ]
    },
    {
        "sourceGroup": 100,
        "kanji": [
            "謹",
            "慎"
        ],
        "candidateKanji": [
            "仱",
            "侗",
            "侹",
            "兢",
            "劼",
            "叀",
            "姞",
            "娕",
            "嫨",
            "孎",
            "孨",
            "廙",
            "忯",
            "恪",
            "悂",
            "惓",
            "惕",
            "惖",
            "愙",
            "愨",
            "愼",
            "愿",
            "憼",
            "戁",
            "捒",
            "斎",
            "晉",
            "欽",
            "毖",
            "矜",
            "碏",
            "祗",
            "竦",
            "粛",
            "肅",
            "臫",
            "虔",
            "遬",
            "飭",
            "齋",
            "龏"
        ],
        "readings": [
            "つつし.む"
        ],
        "meanings": [
            "discreet"
        ]
    },
    {
        "sourceGroup": 102,
        "kanji": [
            "遭",
            "遇"
        ],
        "candidateKanji": [
            "会",
            "佸",
            "俉",
            "値",
            "值",
            "勰",
            "匌",
            "吁",
            "合",
            "咨",
            "啎",
            "嗚",
            "嗟",
            "噫",
            "夆",
            "姤",
            "恊",
            "於",
            "會",
            "猗",
            "羌",
            "翕",
            "脗",
            "覯",
            "覿",
            "逅",
            "逑",
            "逢",
            "遘",
            "邂",
            "郃"
        ],
        "readings": [
            "あ.う"
        ],
        "meanings": [
            "encounter",
            "interview",
            "meet"
        ]
    },
    {
        "sourceGroup": 103,
        "kanji": [
            "訓",
            "読"
        ],
        "candidateKanji": [
            "籀",
            "籒",
            "詠",
            "誦",
            "讀"
        ],
        "readings": [
            "よ.む"
        ],
        "meanings": [
            "read"
        ]
    },
    {
        "sourceGroup": 104,
        "kanji": [
            "戦",
            "軍",
            "師"
        ],
        "candidateKanji": [
            "兵",
            "戰",
            "陣"
        ],
        "readings": [
            "いくさ"
        ],
        "meanings": [
            "war"
        ]
    },
    {
        "sourceGroup": 105,
        "kanji": [
            "戦",
            "軍"
        ],
        "candidateKanji": [
            "兵",
            "師",
            "戰",
            "陣"
        ],
        "readings": [
            "いくさ"
        ],
        "meanings": [
            "war",
            "battle"
        ]
    },
    {
        "sourceGroup": 106,
        "kanji": [
            "形",
            "貌"
        ],
        "candidateKanji": [
            "侗",
            "像",
            "容",
            "状",
            "皃",
            "頌"
        ],
        "readings": [
            "かたち"
        ],
        "meanings": [
            "form"
        ]
    },
    {
        "sourceGroup": 107,
        "kanji": [
            "径",
            "路"
        ],
        "candidateKanji": [
            "倫",
            "噵",
            "堩",
            "墿",
            "廸",
            "彭",
            "徑",
            "涂",
            "衑",
            "術",
            "衜",
            "衟",
            "衢",
            "軌",
            "迪",
            "途",
            "道",
            "阡",
            "陌",
            "隧",
            "馗"
        ],
        "readings": [
            "みち"
        ],
        "meanings": [
            "path"
        ]
    },
    {
        "sourceGroup": 108,
        "kanji": [
            "渓",
            "谷"
        ],
        "candidateKanji": [
            "壑",
            "峪",
            "嵠",
            "嶰",
            "溦",
            "溪",
            "澗",
            "磎",
            "礀",
            "陘"
        ],
        "readings": [
            "たに"
        ],
        "meanings": [
            "valley"
        ]
    },
    {
        "sourceGroup": 109,
        "kanji": [
            "稽",
            "考"
        ],
        "candidateKanji": [
            "勘",
            "攷",
            "校",
            "案"
        ],
        "readings": [
            "かんが.える"
        ],
        "meanings": [
            "consider"
        ]
    },
    {
        "sourceGroup": 110,
        "kanji": [
            "謀",
            "計",
            "図",
            "測"
        ],
        "candidateKanji": [
            "仞",
            "仭",
            "侔",
            "匓",
            "咨",
            "圖",
            "圗",
            "嫴",
            "寸",
            "度",
            "彠",
            "忖",
            "懝",
            "挍",
            "掂",
            "揆",
            "揣",
            "擬",
            "敠",
            "敪",
            "料",
            "斠",
            "斣",
            "権",
            "權",
            "猷",
            "画",
            "略",
            "畧",
            "畫",
            "畵",
            "称",
            "程",
            "稱",
            "肁",
            "蒦",
            "衡",
            "訂",
            "訅",
            "評",
            "詢",
            "諏",
            "諮",
            "講",
            "謨",
            "議",
            "邡",
            "量",
            "銓"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "plan"
        ]
    },
    {
        "sourceGroup": 111,
        "kanji": [
            "計",
            "測"
        ],
        "candidateKanji": [
            "仞",
            "仭",
            "侔",
            "匓",
            "咨",
            "図",
            "圖",
            "圗",
            "嫴",
            "寸",
            "度",
            "彠",
            "忖",
            "懝",
            "挍",
            "掂",
            "揆",
            "揣",
            "擬",
            "敠",
            "敪",
            "料",
            "斠",
            "斣",
            "権",
            "權",
            "猷",
            "画",
            "略",
            "畧",
            "畫",
            "畵",
            "称",
            "程",
            "稱",
            "肁",
            "蒦",
            "衡",
            "訂",
            "訅",
            "評",
            "詢",
            "諏",
            "諮",
            "謀",
            "講",
            "謨",
            "議",
            "邡",
            "量",
            "銓"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "plan",
            "measure",
            "scheme"
        ]
    },
    {
        "sourceGroup": 112,
        "kanji": [
            "謀",
            "計",
            "測"
        ],
        "candidateKanji": [
            "仞",
            "仭",
            "侔",
            "匓",
            "咨",
            "図",
            "圖",
            "圗",
            "嫴",
            "寸",
            "度",
            "彠",
            "忖",
            "懝",
            "挍",
            "掂",
            "揆",
            "揣",
            "擬",
            "敠",
            "敪",
            "料",
            "斠",
            "斣",
            "権",
            "權",
            "猷",
            "画",
            "略",
            "畧",
            "畫",
            "畵",
            "称",
            "程",
            "稱",
            "肁",
            "蒦",
            "衡",
            "訂",
            "訅",
            "評",
            "詢",
            "諏",
            "諮",
            "講",
            "謨",
            "議",
            "邡",
            "量",
            "銓"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "plan",
            "scheme"
        ]
    },
    {
        "sourceGroup": 113,
        "kanji": [
            "量",
            "計",
            "測"
        ],
        "candidateKanji": [
            "仞",
            "仭",
            "侔",
            "匓",
            "咨",
            "図",
            "圖",
            "圗",
            "嫴",
            "寸",
            "度",
            "彠",
            "忖",
            "懝",
            "挍",
            "掂",
            "揆",
            "揣",
            "擬",
            "敠",
            "敪",
            "料",
            "斠",
            "斣",
            "権",
            "權",
            "猷",
            "画",
            "略",
            "畧",
            "畫",
            "畵",
            "称",
            "程",
            "稱",
            "肁",
            "蒦",
            "衡",
            "訂",
            "訅",
            "評",
            "詢",
            "諏",
            "諮",
            "謀",
            "講",
            "謨",
            "議",
            "邡",
            "銓"
        ],
        "readings": [
            "はか.る"
        ],
        "meanings": [
            "measure"
        ]
    },
    {
        "sourceGroup": 114,
        "kanji": [
            "至",
            "詣"
        ],
        "candidateKanji": [
            "佫",
            "佸",
            "儭",
            "到",
            "戻",
            "戾",
            "摯",
            "格",
            "洊",
            "臵",
            "臸",
            "臻",
            "觝",
            "迨",
            "造",
            "逨",
            "郅"
        ],
        "readings": [
            "いた.る"
        ],
        "meanings": [
            "arrive",
            "attain"
        ]
    },
    {
        "sourceGroup": 115,
        "kanji": [
            "詣",
            "到"
        ],
        "candidateKanji": [
            "佫",
            "佸",
            "儭",
            "戻",
            "戾",
            "摯",
            "格",
            "洊",
            "至",
            "臵",
            "臸",
            "臻",
            "觝",
            "迨",
            "造",
            "逨",
            "郅"
        ],
        "readings": [
            "いた.る"
        ],
        "meanings": [
            "attain"
        ]
    },
    {
        "sourceGroup": 116,
        "kanji": [
            "鳥",
            "鶏"
        ],
        "candidateKanji": [
            "丣",
            "禽",
            "酉",
            "隹"
        ],
        "readings": [
            "とり"
        ],
        "meanings": [
            "chicken"
        ]
    },
    {
        "sourceGroup": 117,
        "kanji": [
            "撃",
            "討"
        ],
        "candidateKanji": [
            "伐",
            "傠",
            "刜",
            "剆",
            "剟",
            "征",
            "打",
            "扣",
            "批",
            "抃",
            "抐",
            "拊",
            "拍",
            "拷",
            "挌",
            "捶",
            "掫",
            "揈",
            "揕",
            "搉",
            "搏",
            "搨",
            "摋",
            "摽",
            "撲",
            "撾",
            "擊",
            "擣",
            "攊",
            "攴",
            "攵",
            "敋",
            "椎",
            "殴",
            "硺",
            "磓",
            "笪",
            "誅",
            "豗",
            "趵",
            "鏗"
        ],
        "readings": [
            "う.つ"
        ],
        "meanings": [
            "attack",
            "defeat",
            "conquer"
        ]
    },
    {
        "sourceGroup": 118,
        "kanji": [
            "撃",
            "伐",
            "討"
        ],
        "candidateKanji": [
            "傠",
            "刜",
            "剆",
            "剟",
            "征",
            "打",
            "扣",
            "批",
            "抃",
            "抐",
            "拊",
            "拍",
            "拷",
            "挌",
            "捶",
            "掫",
            "揈",
            "揕",
            "搉",
            "搏",
            "搨",
            "摋",
            "摽",
            "撲",
            "撾",
            "擊",
            "擣",
            "攊",
            "攴",
            "攵",
            "敋",
            "椎",
            "殴",
            "硺",
            "磓",
            "笪",
            "誅",
            "豗",
            "趵",
            "鏗"
        ],
        "readings": [
            "う.つ"
        ],
        "meanings": [
            "attack"
        ]
    },
    {
        "sourceGroup": 119,
        "kanji": [
            "烈",
            "激"
        ],
        "candidateKanji": [
            "劇",
            "噞",
            "惓",
            "懁"
        ],
        "readings": [
            "はげ.しい"
        ],
        "meanings": [
            "violent"
        ]
    },
    {
        "sourceGroup": 120,
        "kanji": [
            "孔",
            "穴"
        ],
        "candidateKanji": [
            "坅",
            "坎",
            "坑",
            "埂",
            "埯",
            "堀",
            "壍",
            "壙",
            "壢",
            "壧",
            "屇",
            "嵌",
            "涓",
            "穵",
            "窞",
            "竅",
            "竇",
            "竉",
            "膸",
            "軹",
            "阬",
            "阱"
        ],
        "readings": [
            "あな"
        ],
        "meanings": [
            "hole",
            "slit"
        ]
    },
    {
        "sourceGroup": 121,
        "kanji": [
            "堅",
            "硬"
        ],
        "candidateKanji": [
            "侄",
            "俓",
            "劧",
            "劼",
            "固",
            "塙",
            "嬛",
            "孯",
            "屖",
            "嵪",
            "掔",
            "牢",
            "犀",
            "砎",
            "砝",
            "硈",
            "確",
            "臤",
            "艱",
            "鈵",
            "鑙",
            "難",
            "鞏",
            "鞕"
        ],
        "readings": [
            "かた.い"
        ],
        "meanings": [
            "hard"
        ]
    },
    {
        "sourceGroup": 122,
        "kanji": [
            "検",
            "調"
        ],
        "candidateKanji": [
            "按",
            "查",
            "査",
            "檢",
            "覈"
        ],
        "readings": [
            "しら.べる"
        ],
        "meanings": [
            "investigate"
        ]
    },
    {
        "sourceGroup": 123,
        "kanji": [
            "奉",
            "献"
        ],
        "candidateKanji": [
            "亨",
            "獻"
        ],
        "readings": [
            "たてまつ.る"
        ],
        "meanings": [
            "offer",
            "present"
        ]
    },
    {
        "sourceGroup": 124,
        "kanji": [
            "視",
            "見"
        ],
        "candidateKanji": [
            "佔",
            "儥",
            "察",
            "監",
            "相",
            "眀",
            "省",
            "眄",
            "看",
            "眎",
            "睖",
            "睞",
            "督",
            "睤",
            "睰",
            "睲",
            "睹",
            "瞟",
            "瞰",
            "瞻",
            "瞿",
            "矑",
            "矕",
            "矙",
            "矚",
            "胥",
            "覌",
            "覛",
            "覜",
            "覠",
            "覧",
            "覩",
            "覰",
            "観",
            "覵",
            "覶",
            "覸",
            "覽",
            "觀",
            "診",
            "詧",
            "閿",
            "闆"
        ],
        "readings": [
            "み.る"
        ],
        "meanings": [
            "look at",
            "see"
        ]
    },
    {
        "sourceGroup": 125,
        "kanji": [
            "顕",
            "現"
        ],
        "candidateKanji": [
            "形",
            "彰",
            "炅",
            "皛",
            "露"
        ],
        "readings": [
            "あらわ.れる"
        ],
        "meanings": [
            "existing"
        ]
    },
    {
        "sourceGroup": 126,
        "kanji": [
            "本",
            "元"
        ],
        "candidateKanji": [
            "下",
            "原",
            "啇",
            "基",
            "尃",
            "巤",
            "旧",
            "素",
            "葆",
            "許",
            "貭",
            "資",
            "質",
            "趾",
            "酵"
        ],
        "readings": [
            "もと"
        ],
        "meanings": [
            "origin"
        ]
    },
    {
        "sourceGroup": 127,
        "kanji": [
            "黒",
            "玄"
        ],
        "candidateKanji": [
            "堹",
            "塍",
            "泑",
            "畔",
            "盧",
            "緇",
            "鐡",
            "驪",
            "黎",
            "黑",
            "黔",
            "黧",
            "黬",
            "黮",
            "黯",
            "黸"
        ],
        "readings": [
            "くろ",
            "くろ.い"
        ],
        "meanings": [
            "black"
        ]
    },
    {
        "sourceGroup": 128,
        "kanji": [
            "倉",
            "庫"
        ],
        "candidateKanji": [
            "匨",
            "厫",
            "囥",
            "囷",
            "宬",
            "峅",
            "座",
            "庾",
            "廥",
            "廩",
            "廪",
            "椋",
            "蔵",
            "藏",
            "鞍",
            "駻"
        ],
        "readings": [
            "くら"
        ],
        "meanings": [
            "storehouse",
            "warehouse"
        ]
    },
    {
        "sourceGroup": 129,
        "kanji": [
            "倉",
            "庫",
            "蔵"
        ],
        "candidateKanji": [
            "匨",
            "厫",
            "囥",
            "囷",
            "宬",
            "峅",
            "座",
            "庾",
            "廥",
            "廩",
            "廪",
            "椋",
            "藏",
            "鞍",
            "駻"
        ],
        "readings": [
            "くら"
        ],
        "meanings": [
            "storehouse"
        ]
    },
    {
        "sourceGroup": 130,
        "kanji": [
            "遅",
            "後"
        ],
        "candidateKanji": [
            "夂",
            "遟",
            "遲"
        ],
        "readings": [
            "おく.れる"
        ],
        "meanings": [
            "back",
            "later"
        ]
    },
    {
        "sourceGroup": 131,
        "kanji": [
            "守",
            "護"
        ],
        "candidateKanji": [
            "傃",
            "戍",
            "掫",
            "衛",
            "衞"
        ],
        "readings": [
            "まも.る"
        ],
        "meanings": [
            "protect"
        ]
    },
    {
        "sourceGroup": 132,
        "kanji": [
            "乞",
            "請"
        ],
        "candidateKanji": [
            "丐",
            "匃",
            "恋",
            "神",
            "纐",
            "講",
            "馦"
        ],
        "readings": [
            "こ.う"
        ],
        "meanings": [
            "invite",
            "ask"
        ]
    },
    {
        "sourceGroup": 133,
        "kanji": [
            "効",
            "利"
        ],
        "candidateKanji": [
            "效",
            "聆",
            "聞",
            "聴",
            "聼",
            "聽"
        ],
        "readings": [
            "き.く"
        ],
        "meanings": [
            "benefit"
        ]
    },
    {
        "sourceGroup": 134,
        "kanji": [
            "厚",
            "篤"
        ],
        "candidateKanji": [
            "亶",
            "倎",
            "偆",
            "僤",
            "夆",
            "惇",
            "惲",
            "懞",
            "敦",
            "暏",
            "暑",
            "暿",
            "淳",
            "渥",
            "湻",
            "瀀",
            "烔",
            "煆",
            "煋",
            "熇",
            "熱",
            "窀",
            "竺",
            "腆",
            "臧",
            "襛"
        ],
        "readings": [
            "あつ.い"
        ],
        "meanings": [
            "kind",
            "cordial"
        ]
    },
    {
        "sourceGroup": 136,
        "kanji": [
            "好",
            "良"
        ],
        "candidateKanji": [
            "价",
            "佳",
            "侻",
            "俶",
            "傪",
            "儀",
            "克",
            "利",
            "可",
            "吉",
            "哿",
            "善",
            "嘉",
            "娕",
            "娖",
            "婟",
            "媺",
            "嬥",
            "宵",
            "徽",
            "愇",
            "慶",
            "懿",
            "毣",
            "淑",
            "烋",
            "禕",
            "窈",
            "粲",
            "美",
            "羏",
            "義",
            "臧",
            "葸",
            "誼",
            "謂",
            "譱",
            "酔",
            "釥",
            "頔"
        ],
        "readings": [
            "い.い",
            "よ.い"
        ],
        "meanings": [
            "pleasing"
        ]
    },
    {
        "sourceGroup": 137,
        "kanji": [
            "幸",
            "祥"
        ],
        "candidateKanji": [
            "倖",
            "嘏",
            "烋",
            "礽",
            "祉",
            "祚",
            "祜",
            "祹",
            "祺",
            "祿",
            "禄",
            "禎",
            "福",
            "禑",
            "禔",
            "禧"
        ],
        "readings": [
            "さいわ.い"
        ],
        "meanings": [
            "happiness"
        ]
    },
    {
        "sourceGroup": 138,
        "kanji": [
            "氾",
            "広"
        ],
        "candidateKanji": [
            "拡",
            "擴",
            "肸"
        ],
        "readings": [
            "ひろ.がる"
        ],
        "meanings": [
            "wide"
        ]
    },
    {
        "sourceGroup": 139,
        "kanji": [
            "粗",
            "荒"
        ],
        "candidateKanji": [
            "婁",
            "洗",
            "獷",
            "笨",
            "糲",
            "翨",
            "覰",
            "觕",
            "誙",
            "鷙",
            "麁",
            "麤"
        ],
        "readings": [
            "あら.い",
            "あら-"
        ],
        "meanings": [
            "rough"
        ]
    },
    {
        "sourceGroup": 140,
        "kanji": [
            "国",
            "邦"
        ],
        "candidateKanji": [
            "刹",
            "剎",
            "囗",
            "囶",
            "圀",
            "國",
            "邑"
        ],
        "readings": [
            "くに"
        ],
        "meanings": [
            "country"
        ]
    },
    {
        "sourceGroup": 141,
        "kanji": [
            "痕",
            "跡"
        ],
        "candidateKanji": [
            "圴",
            "址",
            "墟",
            "後",
            "趾",
            "踪",
            "蹟",
            "蹤",
            "躅",
            "迹",
            "阯"
        ],
        "readings": [
            "あと"
        ],
        "meanings": [
            "mark"
        ]
    },
    {
        "sourceGroup": 142,
        "kanji": [
            "魂",
            "霊"
        ],
        "candidateKanji": [
            "丸",
            "圭",
            "弹",
            "弾",
            "彈",
            "灵",
            "玉",
            "玘",
            "玜",
            "玢",
            "珒",
            "珖",
            "珝",
            "珠",
            "珣",
            "珪",
            "珹",
            "珻",
            "球",
            "琄",
            "琦",
            "琪",
            "琭",
            "瑤",
            "瑧",
            "瑭",
            "瑶",
            "璋",
            "璠",
            "璣",
            "璧",
            "璮",
            "璹",
            "瓊",
            "瓌",
            "瓘",
            "閠",
            "霛",
            "靈"
        ],
        "readings": [
            "たま"
        ],
        "meanings": [
            "soul"
        ]
    },
    {
        "sourceGroup": 143,
        "kanji": [
            "砂",
            "沙"
        ],
        "candidateKanji": [
            "磠"
        ],
        "readings": [
            "すな"
        ],
        "meanings": [
            "sand"
        ]
    },
    {
        "sourceGroup": 144,
        "kanji": [
            "採",
            "采",
            "取"
        ],
        "candidateKanji": [
            "丮",
            "侔",
            "剿",
            "執",
            "塈",
            "墍",
            "妠",
            "寽",
            "征",
            "抄",
            "抍",
            "抾",
            "捋",
            "捎",
            "捔",
            "捕",
            "捫",
            "插",
            "揓",
            "揜",
            "揷",
            "搏",
            "搴",
            "摂",
            "摣",
            "摸",
            "摻",
            "撈",
            "撏",
            "撨",
            "撮",
            "操",
            "擥",
            "攈",
            "攏",
            "攓",
            "攝",
            "攟",
            "攬",
            "秉",
            "緶",
            "翻",
            "虝",
            "詵",
            "質",
            "鍩",
            "韆"
        ],
        "readings": [
            "と.る"
        ],
        "meanings": [
            "take"
        ]
    },
    {
        "sourceGroup": 145,
        "kanji": [
            "採",
            "取"
        ],
        "candidateKanji": [
            "丮",
            "侔",
            "剿",
            "執",
            "塈",
            "墍",
            "妠",
            "寽",
            "征",
            "抄",
            "抍",
            "抾",
            "捋",
            "捎",
            "捔",
            "捕",
            "捫",
            "插",
            "揓",
            "揜",
            "揷",
            "搏",
            "搴",
            "摂",
            "摣",
            "摸",
            "摻",
            "撈",
            "撏",
            "撨",
            "撮",
            "操",
            "擥",
            "攈",
            "攏",
            "攓",
            "攝",
            "攟",
            "攬",
            "秉",
            "緶",
            "翻",
            "虝",
            "詵",
            "質",
            "采",
            "鍩",
            "韆"
        ],
        "readings": [
            "と.る"
        ],
        "meanings": [
            "take",
            "take up",
            "fetch"
        ]
    },
    {
        "sourceGroup": 146,
        "kanji": [
            "歳",
            "齢"
        ],
        "candidateKanji": [
            "亗",
            "俀",
            "偄",
            "儜",
            "冉",
            "嬬",
            "孨",
            "孱",
            "尪",
            "尫",
            "年",
            "弱",
            "愞",
            "懦",
            "懧",
            "敏",
            "歯",
            "歲",
            "祀",
            "秊",
            "稔",
            "羸",
            "耎",
            "脆",
            "齡"
        ],
        "readings": [
            "よわい",
            "とし"
        ],
        "meanings": [
            "age"
        ]
    },
    {
        "sourceGroup": 147,
        "kanji": [
            "妖",
            "災"
        ],
        "candidateKanji": [
            "厄",
            "夭",
            "害",
            "殃",
            "氛",
            "祅",
            "禍",
            "訞"
        ],
        "readings": [
            "わざわ.い"
        ],
        "meanings": [
            "calamity"
        ]
    },
    {
        "sourceGroup": 148,
        "kanji": [
            "砕",
            "拉"
        ],
        "candidateKanji": [
            "摧",
            "碎"
        ],
        "readings": [
            "くだ.く"
        ],
        "meanings": [
            "crush"
        ]
    },
    {
        "sourceGroup": 149,
        "kanji": [
            "断",
            "裁"
        ],
        "candidateKanji": [
            "刉",
            "刌",
            "刏",
            "刓",
            "刜",
            "刟",
            "剬",
            "剸",
            "剼",
            "剿",
            "劁",
            "劊",
            "劋",
            "劖",
            "尌",
            "截",
            "斷",
            "榯",
            "殊",
            "立",
            "站",
            "竜",
            "竪",
            "竬",
            "絕",
            "絶",
            "製",
            "謖",
            "豎",
            "起",
            "辰",
            "迮",
            "釿",
            "鈷",
            "銽",
            "龍",
            "龒"
        ],
        "readings": [
            "た.つ"
        ],
        "meanings": [
            "decision"
        ]
    },
    {
        "sourceGroup": 150,
        "kanji": [
            "載",
            "乗"
        ],
        "candidateKanji": [
            "乘",
            "儎",
            "宣",
            "搭",
            "攱",
            "栿",
            "淩",
            "碊",
            "馱",
            "駄",
            "駕",
            "騎",
            "驀"
        ],
        "readings": [
            "の.せる",
            "の.る"
        ],
        "meanings": [
            "ride",
            "record",
            "board"
        ]
    },
    {
        "sourceGroup": 151,
        "kanji": [
            "存",
            "在",
            "有"
        ],
        "candidateKanji": [
            "或"
        ],
        "readings": [
            "あ.る"
        ],
        "meanings": [
            "exist"
        ]
    },
    {
        "sourceGroup": 152,
        "kanji": [
            "財",
            "宝"
        ],
        "candidateKanji": [
            "寚",
            "寳",
            "寶",
            "幣",
            "琛",
            "裹",
            "貨",
            "貲",
            "貹",
            "賝",
            "賯",
            "鈺"
        ],
        "readings": [
            "たから"
        ],
        "meanings": [
            "wealth"
        ]
    },
    {
        "sourceGroup": 153,
        "kanji": [
            "坂",
            "阪"
        ],
        "candidateKanji": [
            "坁",
            "坻",
            "碊",
            "阤"
        ],
        "readings": [
            "さか"
        ],
        "meanings": [
            "slope"
        ]
    },
    {
        "sourceGroup": 154,
        "kanji": [
            "埼",
            "崎"
        ],
        "candidateKanji": [
            "先",
            "咲",
            "岬",
            "嵜",
            "曩",
            "犀",
            "碕",
            "穝",
            "骰"
        ],
        "readings": [
            "さい",
            "さき",
            "みさき"
        ],
        "meanings": [
            "promontory",
            "spit",
            "cape"
        ]
    },
    {
        "sourceGroup": 156,
        "kanji": [
            "造",
            "作"
        ],
        "candidateKanji": [
            "做",
            "旁",
            "為",
            "爲",
            "製"
        ],
        "readings": [
            "つく.り",
            "-づく.り",
            "つく.る"
        ],
        "meanings": [
            "make"
        ]
    },
    {
        "sourceGroup": 157,
        "kanji": [
            "掃",
            "刷"
        ],
        "candidateKanji": [
            "吐",
            "吢",
            "呁",
            "咯",
            "哇",
            "哊",
            "哯",
            "唋",
            "喀",
            "嗀",
            "嘔",
            "噴",
            "埽",
            "履",
            "欧",
            "歍",
            "歐",
            "涒",
            "瀉"
        ],
        "readings": [
            "は.く"
        ],
        "meanings": [
            "brush"
        ]
    },
    {
        "sourceGroup": 158,
        "kanji": [
            "擦",
            "摩"
        ],
        "candidateKanji": [
            "刷",
            "劘",
            "抹",
            "掏",
            "搨",
            "摺",
            "擂",
            "擵",
            "砑"
        ],
        "readings": [
            "す.る"
        ],
        "meanings": [
            "chafe",
            "rub",
            "scrape"
        ]
    },
    {
        "sourceGroup": 159,
        "kanji": [
            "磨",
            "擦"
        ],
        "candidateKanji": [
            "刷",
            "劘",
            "抹",
            "掏",
            "搨",
            "摩",
            "摺",
            "擂",
            "擵",
            "砑"
        ],
        "readings": [
            "す.る"
        ],
        "meanings": [
            "scour"
        ]
    },
    {
        "sourceGroup": 160,
        "kanji": [
            "助",
            "扶",
            "賛"
        ],
        "candidateKanji": [
            "丞",
            "介",
            "伒",
            "佋",
            "佐",
            "佑",
            "佽",
            "侑",
            "倗",
            "兓",
            "勴",
            "右",
            "埤",
            "左",
            "帮",
            "幇",
            "幚",
            "幫",
            "弻",
            "弼",
            "拔",
            "掖",
            "掾",
            "援",
            "撛",
            "相",
            "祄",
            "祐",
            "禹",
            "翊",
            "翼",
            "裨",
            "質",
            "賻",
            "贊",
            "輔"
        ],
        "readings": [
            "たす.ける"
        ],
        "meanings": [
            "assist"
        ]
    },
    {
        "sourceGroup": 161,
        "kanji": [
            "称",
            "賛"
        ],
        "candidateKanji": [
            "湛",
            "稱",
            "穪",
            "贊",
            "頌"
        ],
        "readings": [
            "たた.える"
        ],
        "meanings": [
            "praise"
        ]
    },
    {
        "sourceGroup": 163,
        "kanji": [
            "子",
            "児"
        ],
        "candidateKanji": [
            "个",
            "個",
            "兒",
            "小",
            "箇",
            "粉"
        ],
        "readings": [
            "こ",
            "-こ"
        ],
        "meanings": [
            "child"
        ]
    },
    {
        "sourceGroup": 164,
        "kanji": [
            "想",
            "思"
        ],
        "candidateKanji": [
            "以",
            "佁",
            "侖",
            "忇",
            "念",
            "怤",
            "恁",
            "悕",
            "惟",
            "意",
            "憶",
            "懐",
            "懯",
            "諰",
            "謂"
        ],
        "readings": [
            "おも.う"
        ],
        "meanings": [
            "think"
        ]
    },
    {
        "sourceGroup": 165,
        "kanji": [
            "留",
            "止",
            "停"
        ],
        "candidateKanji": [
            "傺",
            "儅",
            "厔",
            "咥",
            "坁",
            "坻",
            "寘",
            "抳",
            "掕",
            "摚",
            "攼",
            "歫",
            "泊",
            "畄",
            "綝",
            "脾"
        ],
        "readings": [
            "と.まる",
            "と.める"
        ],
        "meanings": [
            "halt"
        ]
    },
    {
        "sourceGroup": 166,
        "kanji": [
            "止",
            "罷"
        ],
        "candidateKanji": [
            "休",
            "寝",
            "息",
            "歇",
            "渫",
            "輟",
            "辝",
            "辞",
            "辤",
            "辭"
        ],
        "readings": [
            "や.める"
        ],
        "meanings": [
            "stop"
        ]
    },
    {
        "sourceGroup": 167,
        "kanji": [
            "留",
            "止"
        ],
        "candidateKanji": [
            "住",
            "侄",
            "停",
            "傺",
            "儅",
            "厔",
            "咥",
            "坁",
            "坻",
            "寘",
            "抳",
            "拘",
            "掕",
            "摚",
            "攼",
            "歫",
            "泊",
            "淹",
            "渟",
            "畄",
            "禁",
            "稽",
            "綝",
            "脾",
            "跱",
            "逗",
            "遏",
            "閼",
            "駐"
        ],
        "readings": [
            "とど.める",
            "とど.まる",
            "と.まる",
            "と.める"
        ],
        "meanings": [
            "stop",
            "halt"
        ]
    },
    {
        "sourceGroup": 168,
        "kanji": [
            "脂",
            "油"
        ],
        "candidateKanji": [
            "肪",
            "腴",
            "膏",
            "膩",
            "臊"
        ],
        "readings": [
            "あぶら"
        ],
        "meanings": [
            "fat"
        ]
    },
    {
        "sourceGroup": 169,
        "kanji": [
            "至",
            "到"
        ],
        "candidateKanji": [
            "佫",
            "佸",
            "儭",
            "戻",
            "戾",
            "摯",
            "格",
            "洊",
            "臵",
            "臸",
            "臻",
            "觝",
            "詣",
            "迨",
            "造",
            "逨",
            "郅"
        ],
        "readings": [
            "いた.る"
        ],
        "meanings": [
            "result in",
            "reach",
            "attain",
            "proceed"
        ]
    },
    {
        "sourceGroup": 170,
        "kanji": [
            "知",
            "識"
        ],
        "candidateKanji": [
            "察",
            "汁",
            "液",
            "瀋",
            "糔"
        ],
        "readings": [
            "し.る"
        ],
        "meanings": [
            "know"
        ]
    },
    {
        "sourceGroup": 171,
        "kanji": [
            "妬",
            "嫉"
        ],
        "candidateKanji": [
            "妎",
            "妒",
            "媔",
            "媢",
            "嫭",
            "悋",
            "猜"
        ],
        "readings": [
            "そね.む",
            "ねた.む"
        ],
        "meanings": [
            "envy",
            "jealous"
        ]
    },
    {
        "sourceGroup": 172,
        "kanji": [
            "潤",
            "湿"
        ],
        "candidateKanji": [
            "儒",
            "汋",
            "沢",
            "沾",
            "洽",
            "浞",
            "浥",
            "浹",
            "溻",
            "澍",
            "濅",
            "濡",
            "霑"
        ],
        "readings": [
            "うるお.す",
            "うるお.う"
        ],
        "meanings": [
            "wet"
        ]
    },
    {
        "sourceGroup": 173,
        "kanji": [
            "真",
            "実"
        ],
        "candidateKanji": [
            "亶",
            "伩",
            "侗",
            "信",
            "允",
            "兗",
            "剘",
            "忱",
            "恂",
            "惇",
            "愊",
            "愖",
            "愫",
            "款",
            "歀",
            "眞",
            "衠",
            "訦",
            "訫",
            "誠",
            "諒",
            "諦",
            "諶"
        ],
        "readings": [
            "まこと"
        ],
        "meanings": [
            "reality"
        ]
    },
    {
        "sourceGroup": 174,
        "kanji": [
            "誠",
            "諦",
            "実"
        ],
        "candidateKanji": [
            "亶",
            "伩",
            "侗",
            "信",
            "允",
            "兗",
            "剘",
            "忱",
            "恂",
            "惇",
            "愊",
            "愖",
            "愫",
            "款",
            "歀",
            "眞",
            "真",
            "衠",
            "訦",
            "訫",
            "諒",
            "諶"
        ],
        "readings": [
            "まこと"
        ],
        "meanings": [
            "truth"
        ]
    },
    {
        "sourceGroup": 175,
        "kanji": [
            "宿",
            "舎"
        ],
        "candidateKanji": [
            "舍"
        ],
        "readings": [
            "やど.る"
        ],
        "meanings": [
            "inn"
        ]
    },
    {
        "sourceGroup": 176,
        "kanji": [
            "煮",
            "煎"
        ],
        "candidateKanji": [
            "似",
            "俏",
            "湘",
            "烹",
            "煑",
            "熟",
            "燖",
            "肖",
            "胹",
            "飪",
            "餁",
            "饔",
            "鬺"
        ],
        "readings": [
            "に.る"
        ],
        "meanings": [
            "boil"
        ]
    },
    {
        "sourceGroup": 177,
        "kanji": [
            "趣",
            "赴"
        ],
        "candidateKanji": [
            "趨"
        ],
        "readings": [
            "おもむ.く"
        ],
        "meanings": [
            "become",
            "tend"
        ]
    },
    {
        "sourceGroup": 178,
        "kanji": [
            "樹",
            "木"
        ],
        "candidateKanji": [
            "寸",
            "氛",
            "黃",
            "黄"
        ],
        "readings": [
            "き"
        ],
        "meanings": [
            "wood"
        ]
    },
    {
        "sourceGroup": 180,
        "kanji": [
            "納",
            "収"
        ],
        "candidateKanji": [
            "乂",
            "乱",
            "乿",
            "俢",
            "修",
            "僌",
            "勑",
            "厤",
            "婁",
            "庀",
            "庰",
            "弆",
            "御",
            "戢",
            "扱",
            "摂",
            "撥",
            "撩",
            "攝",
            "收",
            "攻",
            "敒",
            "斂",
            "易",
            "殮",
            "治",
            "理",
            "略",
            "畧",
            "紀",
            "紕",
            "統",
            "脩",
            "臧",
            "芖",
            "蔵",
            "藏",
            "藴",
            "蘊",
            "釐",
            "領"
        ],
        "readings": [
            "おさ.まる",
            "おさ.める"
        ],
        "meanings": [
            "reap",
            "supply",
            "obtain",
            "pay",
            "store"
        ]
    },
    {
        "sourceGroup": 181,
        "kanji": [
            "憂",
            "戚",
            "愁"
        ],
        "candidateKanji": [
            "卹",
            "唿",
            "啒",
            "喛",
            "忉",
            "忡",
            "忳",
            "恗",
            "恤",
            "悁",
            "悄",
            "悒",
            "患",
            "惔",
            "惙",
            "惸",
            "愀",
            "愪",
            "慁",
            "慠",
            "慱",
            "慼",
            "憫",
            "懆",
            "桓",
            "虞",
            "賉",
            "邑",
            "閔"
        ],
        "readings": [
            "うれ.える"
        ],
        "meanings": [
            "grieve"
        ]
    },
    {
        "sourceGroup": 182,
        "kanji": [
            "憂",
            "愁"
        ],
        "candidateKanji": [
            "卹",
            "唿",
            "啒",
            "喛",
            "忉",
            "忡",
            "忳",
            "恗",
            "恤",
            "悁",
            "悄",
            "悒",
            "患",
            "惔",
            "惙",
            "惸",
            "愀",
            "愪",
            "慁",
            "慠",
            "慱",
            "慼",
            "憫",
            "懆",
            "戚",
            "桓",
            "虞",
            "賉",
            "邑",
            "閔",
            "騒"
        ],
        "readings": [
            "うれ.える",
            "うれ.い"
        ],
        "meanings": [
            "be anxious",
            "lament",
            "grieve"
        ]
    },
    {
        "sourceGroup": 183,
        "kanji": [
            "匂",
            "臭"
        ],
        "candidateKanji": [
            "殠",
            "胺",
            "馛"
        ],
        "readings": [
            "にお.い",
            "にお.う"
        ],
        "meanings": [
            "glow",
            "stink"
        ]
    },
    {
        "sourceGroup": 184,
        "kanji": [
            "船",
            "舟"
        ],
        "candidateKanji": [
            "舩",
            "舸",
            "艆",
            "艇",
            "艖",
            "艘",
            "艚",
            "艧",
            "鮒",
            "鯽"
        ],
        "readings": [
            "ふな-",
            "ふね"
        ],
        "meanings": [
            "boat",
            "ship"
        ]
    },
    {
        "sourceGroup": 185,
        "kanji": [
            "報",
            "酬"
        ],
        "candidateKanji": [
            "讎",
            "讐",
            "酧",
            "酭",
            "醻"
        ],
        "readings": [
            "むく.いる"
        ],
        "meanings": [
            "retribution",
            "reward"
        ]
    },
    {
        "sourceGroup": 186,
        "kanji": [
            "随",
            "従"
        ],
        "candidateKanji": [
            "从",
            "伏",
            "侔",
            "倭",
            "傔",
            "儒",
            "叒",
            "啝",
            "娓",
            "巹",
            "徇",
            "從",
            "循",
            "怗",
            "扈",
            "拼",
            "服",
            "殉",
            "狥",
            "繇",
            "若",
            "賓",
            "賔",
            "跰",
            "遜",
            "遵",
            "陪",
            "隨",
            "隷",
            "隸",
            "順",
            "馴"
        ],
        "readings": [
            "したが.う"
        ],
        "meanings": [
            "obey",
            "submit to",
            "follow",
            "comply"
        ]
    },
    {
        "sourceGroup": 187,
        "kanji": [
            "所",
            "処"
        ],
        "candidateKanji": [
            "壇",
            "攸",
            "處"
        ],
        "readings": [
            "ところ"
        ],
        "meanings": [
            "place"
        ]
    },
    {
        "sourceGroup": 188,
        "kanji": [
            "尾",
            "緒"
        ],
        "candidateKanji": [
            "小",
            "緖",
            "苧",
            "阿",
            "雄"
        ],
        "readings": [
            "お"
        ],
        "meanings": [
            "end"
        ]
    },
    {
        "sourceGroup": 189,
        "kanji": [
            "書",
            "描"
        ],
        "candidateKanji": [
            "掊",
            "掻",
            "搔",
            "擿",
            "斯",
            "爬",
            "畫",
            "畵",
            "舁"
        ],
        "readings": [
            "か.く"
        ],
        "meanings": [
            "write"
        ]
    },
    {
        "sourceGroup": 190,
        "kanji": [
            "助",
            "扶"
        ],
        "candidateKanji": [
            "丞",
            "介",
            "伒",
            "佋",
            "佐",
            "佑",
            "佽",
            "侑",
            "倗",
            "兓",
            "勴",
            "右",
            "埤",
            "左",
            "帮",
            "幇",
            "幚",
            "幫",
            "弻",
            "弼",
            "拔",
            "掖",
            "掾",
            "援",
            "撛",
            "相",
            "祄",
            "祐",
            "禹",
            "翊",
            "翼",
            "裨",
            "賛",
            "質",
            "賻",
            "贊",
            "輔"
        ],
        "readings": [
            "たす.ける"
        ],
        "meanings": [
            "help",
            "assist"
        ]
    },
    {
        "sourceGroup": 191,
        "kanji": [
            "創",
            "傷"
        ],
        "candidateKanji": [
            "剙",
            "呰",
            "戧",
            "瑕",
            "疵",
            "痆",
            "痍",
            "瘌",
            "瘢"
        ],
        "readings": [
            "きず"
        ],
        "meanings": [
            "hurt",
            "injury",
            "wound"
        ]
    },
    {
        "sourceGroup": 192,
        "kanji": [
            "痛",
            "傷"
        ],
        "candidateKanji": [
            "侗",
            "俑",
            "妯",
            "怛",
            "恫",
            "悵",
            "悼",
            "悽",
            "惨",
            "惻",
            "愴",
            "慇",
            "慯",
            "戚",
            "搐",
            "炒",
            "疼",
            "痌",
            "痠",
            "癆",
            "蕜",
            "蠚",
            "衋",
            "齭"
        ],
        "readings": [
            "いた.む",
            "いた.める"
        ],
        "meanings": [
            "hurt",
            "pain"
        ]
    },
    {
        "sourceGroup": 193,
        "kanji": [
            "優",
            "勝"
        ],
        "candidateKanji": [
            "俊",
            "倜",
            "偙",
            "傊",
            "傑",
            "儁",
            "儻",
            "卓",
            "多",
            "夛",
            "寯",
            "愈",
            "杰",
            "瑰",
            "賢",
            "雋",
            "駿"
        ],
        "readings": [
            "まさ.る",
            "すぐ.れる"
        ],
        "meanings": [
            "excel"
        ]
    },
    {
        "sourceGroup": 194,
        "kanji": [
            "尚",
            "猶"
        ],
        "candidateKanji": [
            "仍",
            "犹"
        ],
        "readings": [
            "なお"
        ],
        "meanings": [
            "still",
            "furthermore",
            "yet"
        ]
    },
    {
        "sourceGroup": 195,
        "kanji": [
            "渡",
            "渉"
        ],
        "candidateKanji": [
            "亙",
            "彌",
            "杭",
            "涉",
            "済",
            "砅",
            "竟",
            "航",
            "蹊",
            "镾"
        ],
        "readings": [
            "わた.る"
        ],
        "meanings": [
            "ferry",
            "ford",
            "import",
            "transit"
        ]
    },
    {
        "sourceGroup": 196,
        "kanji": [
            "称",
            "揚"
        ],
        "candidateKanji": [
            "举",
            "偁",
            "异",
            "扛",
            "抍",
            "抖",
            "拄",
            "挙",
            "捒",
            "揵",
            "撬",
            "擧",
            "擻",
            "炸",
            "爯",
            "翹",
            "舉",
            "襄",
            "颺"
        ],
        "readings": [
            "あ.げる"
        ],
        "meanings": [
            "praise"
        ]
    },
    {
        "sourceGroup": 197,
        "kanji": [
            "突",
            "衝"
        ],
        "candidateKanji": [
            "付",
            "傅",
            "即",
            "卽",
            "就",
            "属",
            "屬",
            "徠",
            "慿",
            "憑",
            "戳",
            "捶",
            "掽",
            "揬",
            "搗",
            "搶",
            "摏",
            "撞",
            "擣",
            "朾",
            "梼",
            "橦",
            "檇",
            "檮",
            "皍",
            "着",
            "硾",
            "築",
            "舂",
            "著",
            "蒞",
            "貼",
            "逨",
            "鏗",
            "附",
            "離"
        ],
        "readings": [
            "つ.く"
        ],
        "meanings": [
            "pierce",
            "stab",
            "thrust",
            "prick"
        ]
    },
    {
        "sourceGroup": 198,
        "kanji": [
            "褒",
            "誉",
            "賞"
        ],
        "candidateKanji": [
            "美",
            "裒",
            "襃",
            "讃",
            "讚",
            "頌"
        ],
        "readings": [
            "ほ.める"
        ],
        "meanings": [
            "praise"
        ]
    },
    {
        "sourceGroup": 199,
        "kanji": [
            "余",
            "剰"
        ],
        "candidateKanji": [
            "仂",
            "剩",
            "戔",
            "羡",
            "羨",
            "衍",
            "贏",
            "餘"
        ],
        "readings": [
            "あま.る",
            "あま.り"
        ],
        "meanings": [
            "surplus"
        ]
    },
    {
        "sourceGroup": 200,
        "kanji": [
            "土",
            "壌"
        ],
        "candidateKanji": [
            "地",
            "坤",
            "埁",
            "塿",
            "墋",
            "壤",
            "椎",
            "槌",
            "汢",
            "鎚",
            "鐇",
            "鐓"
        ],
        "readings": [
            "つち"
        ],
        "meanings": [
            "soil",
            "earth"
        ]
    },
    {
        "sourceGroup": 201,
        "kanji": [
            "嬢",
            "娘"
        ],
        "candidateKanji": [
            "女",
            "孃"
        ],
        "readings": [
            "むすめ"
        ],
        "meanings": [
            "girl",
            "daughter"
        ]
    },
    {
        "sourceGroup": 202,
        "kanji": [
            "浄",
            "清"
        ],
        "candidateKanji": [
            "偣",
            "偰",
            "嚠",
            "汧",
            "泚",
            "泴",
            "淸",
            "湑",
            "湜",
            "漌",
            "潚",
            "潾",
            "澃",
            "澈",
            "澯",
            "瀏",
            "皟",
            "皧",
            "絜"
        ],
        "readings": [
            "きよ.い",
            "きよ.める"
        ],
        "meanings": [
            "exorcise",
            "purify",
            "cleanse"
        ]
    },
    {
        "sourceGroup": 203,
        "kanji": [
            "頼",
            "嘱"
        ],
        "candidateKanji": [
            "侂",
            "倚",
            "偩",
            "叮",
            "囑",
            "忋",
            "怙",
            "恀",
            "恃",
            "憑",
            "托",
            "負",
            "賴",
            "馮"
        ],
        "readings": [
            "たの.む"
        ],
        "meanings": [
            "request"
        ]
    },
    {
        "sourceGroup": 204,
        "kanji": [
            "増",
            "殖"
        ],
        "candidateKanji": [
            "增"
        ],
        "readings": [
            "ふ.やす",
            "ふ.える"
        ],
        "meanings": [
            "augment",
            "increase"
        ]
    },
    {
        "sourceGroup": 205,
        "kanji": [
            "幽",
            "深"
        ],
        "candidateKanji": [
            "泓",
            "洞",
            "浤",
            "潭",
            "濬"
        ],
        "readings": [
            "ふか.い"
        ],
        "meanings": [
            "deep"
        ]
    },
    {
        "sourceGroup": 206,
        "kanji": [
            "辛",
            "辣"
        ],
        "candidateKanji": [
            "苛"
        ],
        "readings": [
            "から.い"
        ],
        "meanings": [
            "spicy"
        ]
    },
    {
        "sourceGroup": 207,
        "kanji": [
            "端",
            "刃"
        ],
        "candidateKanji": [
            "刄",
            "垪",
            "歯",
            "牙",
            "羽",
            "葉",
            "齒"
        ],
        "readings": [
            "は"
        ],
        "meanings": [
            "edge"
        ]
    },
    {
        "sourceGroup": 208,
        "kanji": [
            "葉",
            "刃"
        ],
        "candidateKanji": [
            "刄",
            "垪",
            "歯",
            "牙",
            "端",
            "羽",
            "齒"
        ],
        "readings": [
            "は"
        ],
        "meanings": [
            "blade"
        ]
    },
    {
        "sourceGroup": 209,
        "kanji": [
            "吹",
            "噴"
        ],
        "candidateKanji": [
            "吩",
            "嘘",
            "噓",
            "拭",
            "葺",
            "飂",
            "飅",
            "龡"
        ],
        "readings": [
            "ふ.く"
        ],
        "meanings": [
            "emit"
        ]
    },
    {
        "sourceGroup": 210,
        "kanji": [
            "眠",
            "睡"
        ],
        "candidateKanji": [
            "哻",
            "睏"
        ],
        "readings": [
            "ねむ.る",
            "ねむ.い"
        ],
        "meanings": [
            "sleep",
            "die"
        ]
    },
    {
        "sourceGroup": 211,
        "kanji": [
            "代",
            "世"
        ],
        "candidateKanji": [
            "丗",
            "乎",
            "亖",
            "亱",
            "卋",
            "夜"
        ],
        "readings": [
            "よ"
        ],
        "meanings": [
            "generation"
        ]
    },
    {
        "sourceGroup": 212,
        "kanji": [
            "調",
            "整"
        ],
        "candidateKanji": [
            "均",
            "娕",
            "婩",
            "悈",
            "捆",
            "歵",
            "盉"
        ],
        "readings": [
            "ととの.える",
            "ととの.う"
        ],
        "meanings": [
            "meter",
            "tune",
            "key (music)",
            "tone"
        ]
    },
    {
        "sourceGroup": 213,
        "kanji": [
            "等",
            "斉"
        ],
        "candidateKanji": [
            "亝",
            "侇",
            "侔",
            "侞",
            "傭",
            "凖",
            "勻",
            "匀",
            "均",
            "斊",
            "朩",
            "準",
            "珿",
            "竱",
            "鈞",
            "齊"
        ],
        "readings": [
            "ひと.しい"
        ],
        "meanings": [
            "equal"
        ]
    },
    {
        "sourceGroup": 214,
        "kanji": [
            "斥",
            "退"
        ],
        "candidateKanji": [
            "却",
            "卻",
            "擯",
            "逬",
            "黜"
        ],
        "readings": [
            "しりぞ.ける"
        ],
        "meanings": [
            "retreat",
            "repel",
            "withdraw",
            "reject"
        ]
    },
    {
        "sourceGroup": 215,
        "kanji": [
            "背",
            "脊"
        ],
        "candidateKanji": [
            "妋",
            "瀨",
            "瀬",
            "灘",
            "畆",
            "畒",
            "畝",
            "畞"
        ],
        "readings": [
            "せ",
            "せい"
        ],
        "meanings": [
            "stature",
            "height"
        ]
    },
    {
        "sourceGroup": 216,
        "kanji": [
            "盗",
            "窃"
        ],
        "candidateKanji": [
            "偷",
            "偸",
            "婾",
            "媮",
            "攘",
            "盜",
            "竊"
        ],
        "readings": [
            "ぬす.む"
        ],
        "meanings": [
            "steal"
        ]
    },
    {
        "sourceGroup": 217,
        "kanji": [
            "秘",
            "窃"
        ],
        "candidateKanji": [
            "宻",
            "密",
            "私"
        ],
        "readings": [
            "ひそ.か"
        ],
        "meanings": [
            "secret"
        ]
    },
    {
        "sourceGroup": 218,
        "kanji": [
            "戦",
            "闘"
        ],
        "candidateKanji": [
            "戰",
            "鬥",
            "鬦",
            "鬪",
            "鬬",
            "鬭"
        ],
        "readings": [
            "たたか.う"
        ],
        "meanings": [
            "war"
        ]
    },
    {
        "sourceGroup": 219,
        "kanji": [
            "践",
            "踏"
        ],
        "candidateKanji": [
            "履",
            "藉",
            "趞",
            "跆",
            "跈",
            "跊",
            "跋",
            "跕",
            "踄",
            "踐",
            "踔",
            "踖",
            "踶",
            "蹂",
            "蹈",
            "躅",
            "躔",
            "躙",
            "躡",
            "躢",
            "躪"
        ],
        "readings": [
            "ふ.む"
        ],
        "meanings": [
            "trample",
            "carry through"
        ]
    },
    {
        "sourceGroup": 220,
        "kanji": [
            "択",
            "選"
        ],
        "candidateKanji": [
            "拴",
            "掄",
            "掏",
            "揀",
            "撨",
            "撰",
            "擇",
            "攞",
            "柬",
            "簡"
        ],
        "readings": [
            "えら.ぶ"
        ],
        "meanings": [
            "choose",
            "prefer",
            "select",
            "elect"
        ]
    },
    {
        "sourceGroup": 221,
        "kanji": [
            "善",
            "良"
        ],
        "candidateKanji": [
            "价",
            "佳",
            "侻",
            "俶",
            "傪",
            "儀",
            "克",
            "利",
            "可",
            "吉",
            "哿",
            "嘉",
            "好",
            "娕",
            "娖",
            "婟",
            "媺",
            "嬥",
            "宵",
            "徽",
            "愇",
            "慶",
            "懿",
            "毣",
            "淑",
            "烋",
            "禕",
            "窈",
            "粲",
            "美",
            "羏",
            "義",
            "臧",
            "葸",
            "誼",
            "謂",
            "譱",
            "酔",
            "釥",
            "頔"
        ],
        "readings": [
            "い.い",
            "よ.い"
        ],
        "meanings": [
            "good"
        ]
    },
    {
        "sourceGroup": 222,
        "kanji": [
            "全",
            "総"
        ],
        "candidateKanji": [
            "凡",
            "凢",
            "凣",
            "摠",
            "渾",
            "縂",
            "總",
            "都"
        ],
        "readings": [
            "すべ.て"
        ],
        "meanings": [
            "whole",
            "all"
        ]
    },
    {
        "sourceGroup": 223,
        "kanji": [
            "哲",
            "朗",
            "爽"
        ],
        "candidateKanji": [
            "亮",
            "份",
            "倞",
            "倬",
            "僤",
            "冏",
            "叡",
            "囧",
            "壡",
            "奛",
            "奣",
            "嫢",
            "察",
            "彬",
            "彰",
            "斦",
            "旿",
            "昈",
            "昉",
            "昍",
            "明",
            "昑",
            "昞",
            "昣",
            "昪",
            "昭",
            "昱",
            "昿",
            "晀",
            "晃",
            "晄",
            "晅",
            "晑",
            "晙",
            "晟",
            "晠",
            "晢",
            "晤",
            "晧",
            "晪",
            "晫",
            "晰",
            "晳",
            "晶",
            "暘",
            "暚",
            "暛",
            "暤",
            "暭",
            "暸",
            "暻",
            "曂",
            "曔",
            "曠",
            "杲",
            "涣",
            "渙",
            "炯",
            "炳",
            "烉",
            "烱",
            "焕",
            "焞",
            "焯",
            "煥",
            "燉",
            "燦",
            "瑩",
            "的",
            "皢",
            "皥",
            "睟",
            "睿",
            "瞭",
            "瞮",
            "章",
            "苪",
            "遧",
            "郁",
            "顕",
            "顯",
            "髛"
        ],
        "readings": [
            "あき.らか"
        ],
        "meanings": [
            "clear"
        ]
    },
    {
        "sourceGroup": 224,
        "kanji": [
            "捜",
            "探"
        ],
        "candidateKanji": [
            "搜"
        ],
        "readings": [
            "さが.す"
        ],
        "meanings": [
            "search",
            "look for"
        ]
    },
    {
        "sourceGroup": 225,
        "kanji": [
            "速",
            "早"
        ],
        "candidateKanji": [
            "倢",
            "僤",
            "儳",
            "儵",
            "嘌",
            "夙",
            "慓",
            "戫",
            "捷",
            "撻",
            "斊",
            "淢",
            "湍",
            "疾",
            "眒",
            "稙",
            "翛",
            "蚤",
            "迅",
            "适",
            "逞",
            "銳",
            "鋭",
            "駛",
            "鮋",
            "鮠",
            "鯈",
            "鰦",
            "鰷",
            "鲉"
        ],
        "readings": [
            "はや-",
            "はや.い",
            "はや.める"
        ],
        "meanings": [
            "fast"
        ]
    },
    {
        "sourceGroup": 226,
        "kanji": [
            "走",
            "奔"
        ],
        "candidateKanji": [
            "僬",
            "勷",
            "彍",
            "犇",
            "虡",
            "赱",
            "趨",
            "趹",
            "运",
            "迸",
            "逛",
            "逩",
            "逬",
            "逸",
            "颿",
            "駧",
            "駾",
            "騳",
            "驋"
        ],
        "readings": [
            "はし.る"
        ],
        "meanings": [
            "run"
        ]
    },
    {
        "sourceGroup": 227,
        "kanji": [
            "送",
            "贈"
        ],
        "candidateKanji": [
            "僦",
            "媵",
            "帰",
            "皈",
            "貽",
            "賵",
            "賻",
            "輸",
            "餫",
            "餽",
            "饁",
            "饋"
        ],
        "readings": [
            "おく.る"
        ],
        "meanings": [
            "send"
        ]
    },
    {
        "sourceGroup": 228,
        "kanji": [
            "臓",
            "腸"
        ],
        "candidateKanji": [
            "胕",
            "腑",
            "膓",
            "臟",
            "鯝"
        ],
        "readings": [
            "はらわた"
        ],
        "meanings": [
            "bowels",
            "viscera"
        ]
    },
    {
        "sourceGroup": 229,
        "kanji": [
            "傍",
            "側"
        ],
        "candidateKanji": [
            "岨"
        ],
        "readings": [
            "そば"
        ],
        "meanings": [
            "side"
        ]
    },
    {
        "sourceGroup": 230,
        "kanji": [
            "捉",
            "捕"
        ],
        "candidateKanji": [
            "囚",
            "執",
            "拘",
            "搤",
            "擒"
        ],
        "readings": [
            "とら.える"
        ],
        "meanings": [
            "catch",
            "capture"
        ]
    },
    {
        "sourceGroup": 231,
        "kanji": [
            "伐",
            "打"
        ],
        "candidateKanji": [
            "傠",
            "刜",
            "剆",
            "剟",
            "征",
            "扣",
            "批",
            "抃",
            "抐",
            "拊",
            "拍",
            "拷",
            "挌",
            "捶",
            "掫",
            "揈",
            "揕",
            "搉",
            "搏",
            "搨",
            "摋",
            "摽",
            "撃",
            "撲",
            "撾",
            "擊",
            "擣",
            "攊",
            "攴",
            "攵",
            "敋",
            "椎",
            "殴",
            "硺",
            "磓",
            "笪",
            "討",
            "誅",
            "豗",
            "趵",
            "鏗"
        ],
        "readings": [
            "う.つ"
        ],
        "meanings": [
            "strike"
        ]
    },
    {
        "sourceGroup": 232,
        "kanji": [
            "並",
            "対"
        ],
        "candidateKanji": [
            "伉",
            "佖",
            "佴",
            "併",
            "佽",
            "倂",
            "傡",
            "儷",
            "双",
            "坌",
            "姷",
            "对",
            "對",
            "并",
            "幷",
            "比",
            "秝",
            "輌",
            "輛",
            "配",
            "雙",
            "駢",
            "騈",
            "麗"
        ],
        "readings": [
            "なら.ぶ"
        ],
        "meanings": [
            "equal"
        ]
    },
    {
        "sourceGroup": 233,
        "kanji": [
            "頂",
            "戴"
        ],
        "candidateKanji": [
            "俅"
        ],
        "readings": [
            "いただ.く"
        ],
        "meanings": [
            "receive"
        ]
    },
    {
        "sourceGroup": 234,
        "kanji": [
            "代",
            "替"
        ],
        "candidateKanji": [
            "化",
            "反",
            "变",
            "吪",
            "回",
            "変",
            "帰",
            "廽",
            "徠",
            "復",
            "忒",
            "恑",
            "换",
            "換",
            "易",
            "楙",
            "歸",
            "渝",
            "皈",
            "蛙",
            "譁",
            "變",
            "貿",
            "賁",
            "返",
            "迭",
            "逓",
            "逥",
            "遞",
            "遬",
            "還",
            "鼃"
        ],
        "readings": [
            "か.える",
            "か.わる"
        ],
        "meanings": [
            "substitute"
        ]
    },
    {
        "sourceGroup": 235,
        "kanji": [
            "代",
            "変"
        ],
        "candidateKanji": [
            "化",
            "反",
            "变",
            "吪",
            "回",
            "帰",
            "廽",
            "徠",
            "復",
            "忒",
            "恑",
            "换",
            "換",
            "易",
            "替",
            "楙",
            "歸",
            "渝",
            "皈",
            "蛙",
            "譁",
            "變",
            "貿",
            "賁",
            "返",
            "迭",
            "逓",
            "逥",
            "遞",
            "遬",
            "還",
            "鼃"
        ],
        "readings": [
            "か.える",
            "か.わり",
            "か.わる"
        ],
        "meanings": [
            "change"
        ]
    },
    {
        "sourceGroup": 236,
        "kanji": [
            "朝",
            "旦"
        ],
        "candidateKanji": [
            "旴",
            "昕",
            "晁",
            "曟",
            "絜",
            "蔴",
            "麻"
        ],
        "readings": [
            "あさ"
        ],
        "meanings": [
            "morning"
        ]
    },
    {
        "sourceGroup": 237,
        "kanji": [
            "蓄",
            "貯"
        ],
        "candidateKanji": [
            "儲",
            "宁",
            "庤",
            "畜",
            "畤",
            "藴",
            "蘊",
            "飣"
        ],
        "readings": [
            "たくわ.える"
        ],
        "meanings": [
            "store"
        ]
    },
    {
        "sourceGroup": 238,
        "kanji": [
            "内",
            "中"
        ],
        "candidateKanji": [
            "內",
            "家",
            "打",
            "衷",
            "裡"
        ],
        "readings": [
            "うち"
        ],
        "meanings": [
            "inside"
        ]
    },
    {
        "sourceGroup": 239,
        "kanji": [
            "帳",
            "幕"
        ],
        "candidateKanji": [
            "帷",
            "幃",
            "幄",
            "幎",
            "幨",
            "幬",
            "幮",
            "縨",
            "賬"
        ],
        "readings": [
            "とばり"
        ],
        "meanings": [
            "curtain"
        ]
    },
    {
        "sourceGroup": 240,
        "kanji": [
            "聞",
            "聴"
        ],
        "candidateKanji": [
            "利",
            "効",
            "效",
            "聆",
            "聼",
            "聽"
        ],
        "readings": [
            "き.く"
        ],
        "meanings": [
            "listen"
        ]
    },
    {
        "sourceGroup": 241,
        "kanji": [
            "沈",
            "没"
        ],
        "candidateKanji": [
            "搵",
            "汨",
            "沒",
            "洇",
            "淪",
            "湎",
            "湛",
            "湮"
        ],
        "readings": [
            "しず.む"
        ],
        "meanings": [
            "sink"
        ]
    },
    {
        "sourceGroup": 242,
        "kanji": [
            "締",
            "閉"
        ],
        "candidateKanji": [
            "佔",
            "占",
            "湿",
            "濕",
            "絞",
            "閡"
        ],
        "readings": [
            "し.まる",
            "し.める"
        ],
        "meanings": [
            "shut"
        ]
    },
    {
        "sourceGroup": 243,
        "kanji": [
            "溺",
            "没"
        ],
        "candidateKanji": [
            "墊",
            "湎",
            "闝"
        ],
        "readings": [
            "おぼ.れる"
        ],
        "meanings": [
            "drown"
        ]
    },
    {
        "sourceGroup": 244,
        "kanji": [
            "途",
            "路"
        ],
        "candidateKanji": [
            "倫",
            "噵",
            "堩",
            "墿",
            "廸",
            "彭",
            "径",
            "徑",
            "涂",
            "衑",
            "術",
            "衜",
            "衟",
            "衢",
            "軌",
            "迪",
            "道",
            "阡",
            "陌",
            "隧",
            "馗"
        ],
        "readings": [
            "みち"
        ],
        "meanings": [
            "route",
            "road"
        ]
    },
    {
        "sourceGroup": 245,
        "kanji": [
            "努",
            "勉"
        ],
        "candidateKanji": [
            "亹",
            "仂",
            "伮",
            "侔",
            "僶",
            "力",
            "劭",
            "劰",
            "劶",
            "劼",
            "劾",
            "勀",
            "勌",
            "勏",
            "勓",
            "勔",
            "勖",
            "勗",
            "務",
            "勤",
            "勥",
            "勬",
            "勱",
            "孜",
            "忞",
            "愐",
            "懋",
            "敃",
            "敯",
            "暋",
            "楙",
            "辦",
            "邁",
            "黽"
        ],
        "readings": [
            "つと.める"
        ],
        "meanings": [
            "diligent"
        ]
    },
    {
        "sourceGroup": 246,
        "kanji": [
            "氷",
            "凍"
        ],
        "candidateKanji": [
            "冱",
            "冴",
            "凅"
        ],
        "readings": [
            "こお.る"
        ],
        "meanings": [
            "congeal"
        ]
    },
    {
        "sourceGroup": 247,
        "kanji": [
            "動",
            "揺"
        ],
        "candidateKanji": [
            "勨",
            "吪",
            "妯",
            "愪",
            "慅",
            "扤",
            "抈",
            "盪",
            "蕩",
            "蜄",
            "蹌",
            "躒"
        ],
        "readings": [
            "うご.く"
        ],
        "meanings": [
            "shake"
        ]
    },
    {
        "sourceGroup": 250,
        "kanji": [
            "二",
            "弐"
        ],
        "candidateKanji": [
            "両",
            "两",
            "兩",
            "双",
            "弍",
            "貮",
            "貳",
            "雙"
        ],
        "readings": [
            "ふた.つ"
        ],
        "meanings": [
            "two"
        ]
    },
    {
        "sourceGroup": 251,
        "kanji": [
            "破",
            "敗"
        ],
        "candidateKanji": [
            "俷",
            "儡",
            "圮",
            "垝",
            "弊",
            "惉",
            "擇",
            "敝",
            "殕",
            "殬",
            "殰",
            "襰",
            "訌",
            "贁",
            "陒"
        ],
        "readings": [
            "やぶ.れる"
        ],
        "meanings": [
            "defeat"
        ]
    },
    {
        "sourceGroup": 253,
        "kanji": [
            "発",
            "放"
        ],
        "candidateKanji": [
            "勶",
            "夰",
            "彂",
            "發",
            "縦"
        ],
        "readings": [
            "はな.つ"
        ],
        "meanings": [
            "emit"
        ]
    },
    {
        "sourceGroup": 254,
        "kanji": [
            "茂",
            "繁"
        ],
        "candidateKanji": [
            "丰",
            "兹",
            "孳",
            "孶",
            "岶",
            "枎",
            "橆",
            "欉",
            "欝",
            "滋",
            "玆",
            "秞",
            "稠",
            "稫",
            "稹",
            "穙",
            "穠",
            "箼",
            "芊",
            "茬",
            "茲",
            "茷",
            "茸",
            "葏",
            "蕃",
            "蕡",
            "蕻",
            "薈",
            "薋",
            "蘙",
            "蘛",
            "鬰",
            "鬱"
        ],
        "readings": [
            "しげ.る"
        ],
        "meanings": [
            "overgrown"
        ]
    },
    {
        "sourceGroup": 255,
        "kanji": [
            "鬱",
            "繁"
        ],
        "candidateKanji": [
            "丰",
            "兹",
            "孳",
            "孶",
            "岶",
            "枎",
            "橆",
            "欉",
            "欝",
            "滋",
            "玆",
            "秞",
            "稠",
            "稫",
            "稹",
            "穙",
            "穠",
            "箼",
            "芊",
            "茂",
            "茬",
            "茲",
            "茷",
            "茸",
            "葏",
            "蕃",
            "蕡",
            "蕻",
            "薈",
            "薋",
            "蘙",
            "蘛",
            "鬰"
        ],
        "readings": [
            "しげ.る"
        ],
        "meanings": [
            "luxuriant"
        ]
    },
    {
        "sourceGroup": 256,
        "kanji": [
            "媛",
            "姫"
        ],
        "candidateKanji": [
            "姬",
            "嬪"
        ],
        "readings": [
            "ひめ"
        ],
        "meanings": [
            "princess"
        ]
    },
    {
        "sourceGroup": 257,
        "kanji": [
            "面",
            "表"
        ],
        "candidateKanji": [
            "靣"
        ],
        "readings": [
            "おもて"
        ],
        "meanings": [
            "surface"
        ]
    },
    {
        "sourceGroup": 258,
        "kanji": [
            "附",
            "付"
        ],
        "candidateKanji": [
            "傅",
            "即",
            "卽",
            "坿",
            "就",
            "属",
            "屬",
            "徠",
            "慿",
            "憑",
            "戳",
            "捶",
            "掽",
            "揬",
            "搗",
            "搶",
            "摏",
            "撞",
            "擣",
            "朾",
            "梼",
            "橦",
            "檇",
            "檮",
            "漬",
            "皍",
            "着",
            "硾",
            "突",
            "築",
            "舂",
            "著",
            "蒞",
            "衝",
            "貼",
            "逨",
            "鏗",
            "離"
        ],
        "readings": [
            "つ.ける",
            "つ.く"
        ],
        "meanings": [
            "refer to",
            "attach",
            "append"
        ]
    },
    {
        "sourceGroup": 259,
        "kanji": [
            "遍",
            "普"
        ],
        "candidateKanji": [
            "徧",
            "旬"
        ],
        "readings": [
            "あまね.く"
        ],
        "meanings": [
            "generally"
        ]
    },
    {
        "sourceGroup": 260,
        "kanji": [
            "蔽",
            "覆"
        ],
        "candidateKanji": [
            "乢",
            "冃",
            "冐",
            "冒",
            "冖",
            "冡",
            "剦",
            "匸",
            "奄",
            "妎",
            "屏",
            "屛",
            "帡",
            "帲",
            "幂",
            "幕",
            "庇",
            "庰",
            "弇",
            "掩",
            "搒",
            "盍",
            "盖",
            "葢",
            "蒙",
            "蓋",
            "薈",
            "藾",
            "被",
            "襾"
        ],
        "readings": [
            "おお.う"
        ],
        "meanings": [
            "capsize",
            "shade",
            "cover",
            "mantle",
            "be ruined"
        ]
    },
    {
        "sourceGroup": 261,
        "kanji": [
            "湧",
            "沸"
        ],
        "candidateKanji": [
            "冲",
            "枠",
            "汹",
            "沖",
            "洶",
            "涌",
            "滕",
            "滭",
            "潗",
            "濆"
        ],
        "readings": [
            "わ.く"
        ],
        "meanings": [
            "uproar",
            "boil",
            "breed",
            "seethe",
            "ferment"
        ]
    },
    {
        "sourceGroup": 262,
        "kanji": [
            "亡",
            "滅"
        ],
        "candidateKanji": [
            "亾",
            "兦",
            "冺",
            "喪",
            "戩",
            "殱",
            "殲",
            "泯",
            "烕",
            "誅"
        ],
        "readings": [
            "ほろ.ぶ",
            "ほろ.ぼす",
            "ほろ.びる"
        ],
        "meanings": [
            "perish"
        ]
    },
    {
        "sourceGroup": 263,
        "kanji": [
            "隷",
            "僕"
        ],
        "candidateKanji": [
            "僮",
            "尌",
            "皁",
            "閹",
            "隸"
        ],
        "readings": [
            "しもべ"
        ],
        "meanings": [
            "servant"
        ]
    },
    {
        "sourceGroup": 264,
        "kanji": [
            "磨",
            "摩"
        ],
        "candidateKanji": [
            "刷",
            "劘",
            "抹",
            "掏",
            "搨",
            "摺",
            "擂",
            "擦",
            "擵",
            "砑"
        ],
        "readings": [
            "す.る"
        ],
        "meanings": [
            "grind",
            "polish"
        ]
    },
    {
        "sourceGroup": 265,
        "kanji": [
            "曖",
            "昧",
            "冥",
            "幽"
        ],
        "candidateKanji": [
            "位",
            "儚",
            "夢",
            "恍",
            "慌",
            "懜",
            "昏",
            "昬",
            "晦",
            "晻",
            "暗",
            "暝",
            "曚",
            "朏",
            "沌",
            "溟",
            "盲",
            "眊",
            "眛",
            "眜",
            "睧",
            "瞑",
            "瞢",
            "矇",
            "矒",
            "窈",
            "蒙",
            "闇",
            "陰",
            "黯"
        ],
        "readings": [
            "くら.い"
        ],
        "meanings": [
            "dark"
        ]
    },
    {
        "sourceGroup": 266,
        "kanji": [
            "明",
            "朗"
        ],
        "candidateKanji": [
            "亮",
            "份",
            "倞",
            "倬",
            "僤",
            "冏",
            "叡",
            "哲",
            "囧",
            "壡",
            "奛",
            "奣",
            "嫢",
            "察",
            "彬",
            "彰",
            "斦",
            "旿",
            "昈",
            "昉",
            "昍",
            "昑",
            "昞",
            "昣",
            "昪",
            "昭",
            "昱",
            "昿",
            "晀",
            "晃",
            "晄",
            "晅",
            "晑",
            "晙",
            "晟",
            "晠",
            "晢",
            "晤",
            "晧",
            "晪",
            "晫",
            "晰",
            "晳",
            "晶",
            "暘",
            "暚",
            "暛",
            "暤",
            "暭",
            "暸",
            "暻",
            "曂",
            "曔",
            "曠",
            "杲",
            "涣",
            "渙",
            "炯",
            "炳",
            "烉",
            "烱",
            "焕",
            "焞",
            "焯",
            "煥",
            "燉",
            "燦",
            "爽",
            "瑩",
            "的",
            "皢",
            "皥",
            "睟",
            "睿",
            "瞭",
            "瞮",
            "章",
            "苪",
            "遧",
            "郁",
            "顕",
            "顯",
            "髛"
        ],
        "readings": [
            "あき.らか"
        ],
        "meanings": [
            "bright"
        ]
    },
    {
        "sourceGroup": 267,
        "kanji": [
            "躍",
            "踊"
        ],
        "candidateKanji": [
            "甬",
            "趟",
            "跳",
            "踉",
            "踴"
        ],
        "readings": [
            "おど.る"
        ],
        "meanings": [
            "leap",
            "skip",
            "dance"
        ]
    },
    {
        "sourceGroup": 268,
        "kanji": [
            "融",
            "溶"
        ],
        "candidateKanji": [
            "冸",
            "毷",
            "熔",
            "爍",
            "解",
            "豸",
            "銷",
            "鎔",
            "鑠"
        ],
        "readings": [
            "と.ける",
            "と.かす"
        ],
        "meanings": [
            "melt",
            "dissolve"
        ]
    },
    {
        "sourceGroup": 269,
        "kanji": [
            "錬",
            "練"
        ],
        "candidateKanji": [
            "寐",
            "寑",
            "寝",
            "寢",
            "湅",
            "煉",
            "鍊"
        ],
        "readings": [
            "ね.る"
        ],
        "meanings": [
            "drill",
            "train",
            "polish",
            "refine"
        ]
    },
    {
        "sourceGroup": 270,
        "kanji": [
            "諧",
            "和"
        ],
        "candidateKanji": [
            "俰",
            "冾",
            "凞",
            "凱",
            "吘",
            "啇",
            "廱",
            "愔",
            "濈",
            "畭",
            "秚",
            "穆",
            "脜",
            "調",
            "諴",
            "諿",
            "輯",
            "雍",
            "雝",
            "韸",
            "龢"
        ],
        "readings": [
            "やわ.らぐ"
        ],
        "meanings": [
            "harmony"
        ]
    }
];
