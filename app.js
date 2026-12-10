    /*************************************************************************
     * 1. FIREBASE 設定區
     *    為避免隱私設定外洩至 GitHub，請勿直接將真實金鑰寫在此檔案：
     *    - 本機開發：複製 firebase-config.example.js 為 firebase-config.js（已列入 .gitignore）
     *    - Vercel 部署：於專案環境變數設定 FIREBASE_*，由 /api/firebase-config 動態提供
     *    未設定時系統會自動啟用「本機多分頁體驗模式」，可直接單機測試！
     *************************************************************************/
    const FIREBASE_CONFIG = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT.firebaseapp.com",
      databaseURL: "https://YOUR_PROJECT-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "YOUR_PROJECT",
      storageBucket: "YOUR_PROJECT.firebasestorage.app",
      messagingSenderId: "000000000000",
      appId: "1:000000000000:web:0000000000000000"
    };

    /*************************************************************************
     * 2. 派對預設稱號（不預設關係身分，由玩家自由填寫稱號）
     *************************************************************************/
    const DEFAULT_PARTY_PROFILE = {
      title: "雙人默契大考驗派對",
      p1Name: "玩家 1",
      p2Name: "玩家 2",
      p1Emoji: "✨",
      p2Emoji: "🌟",
      punishment: "請對方喝一杯飲料，或完成一個專屬小約定",
      subtitle: "Sync Party Edition"
    };

    function getPreset(room) {
      return {
        ...DEFAULT_PARTY_PROFILE,
        title: room?.meta?.title || DEFAULT_PARTY_PROFILE.title,
        p1Name: room?.players?.p1?.name || DEFAULT_PARTY_PROFILE.p1Name,
        p2Name: room?.players?.p2?.name || DEFAULT_PARTY_PROFILE.p2Name,
        punishment: room?.meta?.punishment || DEFAULT_PARTY_PROFILE.punishment
      };
    }

    /*************************************************************************
     * 3. 內建題庫（共 122 題）：夫妻默契選擇題（34 題）＋ 自由問答題（39 題）
     *    ＋ 關於我選擇題（13 題）＋ 關於我問答題（23 題）＋ 同樂會靈感題（13 題）
     *    隨機補題會自動排除草稿中已有的題目，題庫越大重複率越低。
     *************************************************************************/
    const CHOICE_QUESTION_BANK = [
      {
        category: "✈️ 旅行與玩樂默契",
        emoji: "✈️",
        items: [
          {
            text: "如果現在可以立刻出國玩 5 天，最想去哪裡？",
            options: ["🇯🇵 日本（東京／大阪）", "🇰🇷 韓國（首爾／釜山）", "🇪🇺 歐洲浪漫漫遊", "🏝️ 東南亞海島放空"]
          },
          {
            text: "兩個人一起旅行時，最理想的玩法是哪一派？",
            options: ["📋 精準打卡行軍派", "😴 睡到自然醒佛系派", "🍜 吃爆在地美食派", "🏨 住好飯店耍廢派"]
          },
          {
            text: "週末兩天完全沒安排，最想怎麼度過？",
            options: ["🛋️ 宅在家追劇打遊戲", "☕ 找間咖啡廳聊天放空", "🏕️ 戶外踏青／露營小旅行", "🛍️ 逛街看電影吃大餐"]
          },
          {
            text: "如果突然多了一筆旅遊基金，會優先升級哪一項？",
            options: ["✈️ 機票升等商務艙", "🏨 住五星級景觀飯店", "🍣 吃一頓頂級米其林大餐", "🛒 留著當購物血拚金"]
          },
          {
            text: "出門旅行打包行李，比較接近哪一種風格？",
            options: ["📦 提早一週列清單收好", "⏰ 出發前一晚才衝刺打包", "🎒 極簡輕便說走就走", "🧳 什麼都怕用到塞滿整箱"]
          }
        ]
      },
      {
        category: "🍜 吃貨與日常品味",
        emoji: "🍜",
        items: [
          {
            text: "深夜 11 點突然肚子餓，第一直覺會點哪一樣宵夜？",
            options: ["🍗 鹽酥雞配冰涼飲料", "🍜 邪惡泡麵加蛋加起司", "🍔 麥當勞／速食薯條", "🍲 深夜拉麵或小火鍋"]
          },
          {
            text: "慶祝重要日子吃大餐，首選哪一種料理？",
            options: ["🥩 精緻燒肉／牛排", "🍣 日式無菜單／壽司", "🍲 頂級麻辣鍋／火鍋", "🍝 氣氛餐酒館／義法料理"]
          },
          {
            text: "走進手搖飲店，最常點哪一類飲料？",
            options: ["🧋 珍奶／鮮奶茶系", "🍵 無糖純茶系", "🍋 酸甜水果茶系", "☕ 咖啡／拿鐵系"]
          },
          {
            text: "一起看電影或追劇，最常達成共識的類型是？",
            options: ["😂 輕鬆喜劇／綜藝", "🕵️ 懸疑推理／燒腦神劇", "💥 爽快動作／科幻大片", "💕 療癒溫馨／愛情片"]
          },
          {
            text: "如果這輩子只能保留一樣，會選哪一個？",
            options: ["🍰 甜點與零食", "🧋 手搖飲與咖啡", "🍟 炸物與宵夜", "🍲 火鍋與燒肉"]
          }
        ]
      },
      {
        category: "💬 相處與價值觀",
        emoji: "💬",
        items: [
          {
            text: "兩個人意見不合或有點小摩擦時，最希望怎麼處理？",
            options: ["🧊 先各自冷靜一下再聊", "🗣️ 當下立刻講開不隔夜", "🍰 買好吃的來破冰和好", "😂 開個玩笑輕鬆帶過"]
          },
          {
            text: "約出門時，最容易讓人小崩潰的地雷是？",
            options: ["⌛ 遲到超過半小時", "📱 聊天時一直低頭滑手機", "🔄 臨時突然更改行程", "🤷 問吃什麼說「都可以」又挑剔"]
          },
          {
            text: "如果家裡／自己突然中了 1000 萬樂透，第一件事會？",
            options: ["✈️ 先訂機票環遊世界", "📈 買房或全部拿去投資", "🍽️ 先帶對方吃爆買爆慶祝", "🤫 默默存起來假裝沒事"]
          },
          {
            text: "收到對方準備的驚喜，哪一種會最開心？",
            options: ["🎁 實用派（剛好想買的東西）", "✉️ 走心派（手寫卡片／回憶影片）", "🍽️ 體驗派（一頓大餐或小旅行）", "🧧 直接派（紅包／清空購物車）"]
          },
          {
            text: "心情不好或壓力爆棚時，最需要對方做什麼？",
            options: ["👂 安靜聽我吐苦水就好", "🧠 幫我理性分析想辦法", "🍔 帶我去大吃一頓或散心", "🤗 給一個大擁抱／陪在身邊"]
          }
        ]
      },
      {
        category: "🎲 腦洞與趣味二選一／四選一",
        emoji: "🎲",
        items: [
          {
            text: "如果兩個人流落無人島，只能帶一樣東西會選？",
            options: ["📱 永遠滿電有網路的手機", "🔪 萬用求生刀與打火機", "⛺ 超豪華防曬帳篷", "🍫 一大箱最愛的零食飲料"]
          },
          {
            text: "如果可以立刻獲得一種超能力，會想選哪個？",
            options: ["⚡ 瞬間移動（免通勤免買機票）", "⏪ 時間倒轉（隨時重來）", "🔮 讀心術（知道別人在想什麼）", "💰 吃不胖＋每天自動多一萬元"]
          },
          {
            text: "如果我們兩個一起合夥創業，最有可能開什麼？",
            options: ["☕ 質感咖啡廳／早午餐店", "🍻 深夜居酒屋／餐酒館", "🎬 旅遊美食 YouTube 頻道", "🐶 寵物友善民宿"]
          },
          {
            text: "如果可以選，更想體驗哪一種人生？",
            options: ["🌅 早睡早起健康養生派", "🦉 越夜越美麗的夜貓子派"]
          },
          {
            text: "在我們兩個人之中，誰比較像「理智規劃派」？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 我們兩個都很理智", "🤪 我們兩個都超隨性"]
          }
        ]
      },
      {
        category: "😂 誰比較會…互指爆笑",
        emoji: "😂",
        items: [
          {
            text: "誰的「再 5 分鐘就出門」最不能信？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都一樣會拖", "🤪 兩個都超準時"]
          },
          {
            text: "誰滑網拍／逛賣場最常講「這個很便宜／以後會用到」？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都愛亂買", "🤪 兩個都超省錢"]
          },
          {
            text: "誰睡覺搶被子（或佔床位）最兇？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都會搶", "🤪 兩個都乖乖睡自己的"]
          },
          {
            text: "誰看電影或追劇，最容易看到一半睡著？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都會看到睡著", "🤪 兩個都看到天亮"]
          },
          {
            text: "誰的導航能力最靠不住（最容易走錯路或找不到停車位）？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都是路痴", "🤪 兩個都是人肉導航"]
          },
          {
            text: "誰吵架吵到一半，最容易不小心笑場破功？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都會先笑場", "🤪 兩個都超嚴肅吵到底"]
          },
          {
            text: "誰平常嘴硬說不餓，結果對方買宵夜回來吃最多？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都嘴硬但吃最多", "🤪 兩個都真的不餓"]
          },
          {
            text: "誰手機電量最常掉到 10% 以下還不充電？",
            options: ["🙋 絕對是玩家 1", "🙋‍♀️ 絕對是玩家 2", "🤝 兩個都常常見底", "🤪 兩個都隨時滿電"]
          }
        ]
      },
      {
        category: "🎲 荒謬腦洞情境題",
        emoji: "🎲",
        items: [
          {
            text: "如果明天殭屍病毒爆發，我們兩個誰會先領便當？",
            options: ["🧟 玩家 1 先被咬", "🧟‍♀️ 玩家 2 先被咬", "🤝 兩個一起變殭屍", "🏃 兩個都跑得掉活到最後"]
          },
          {
            text: "如果對方不小心被外星人抓走，他會因為什麼缺點被外星人連夜退貨？",
            options: ["😴 太會睡懶覺", "🍜 太會吃零食", "📱 手機永遠不離手", "🗣️ 話太多外星人受不了"]
          },
          {
            text: "如果明天早上我們靈魂互換一天，對方第一件會跑去做的事是什麼？",
            options: ["😴 躺平睡到自然醒", "🛍️ 衝去血拚大買特買", "🍜 先吃一頓超豐盛大餐", "📱 躲起來狂滑手機打遊戲"]
          },
          {
            text: "如果突然中了 1,000 萬樂透（不准存起來），對方第一個衝去買的廢物會是什麼？",
            options: ["🧸 超大絨毛娃娃／公仔", "🎮 最新遊戲機＋一整櫃遊戲", "👟 限量球鞋／名牌包", "🍰 把整間甜點店包下來"]
          },
          {
            text: "如果流落荒島只能帶一樣非必需品，對方一定會帶什麼？",
            options: ["📱 滿電手機＋行動電源", "🎧 耳機＋最愛歌單", "🧸 心愛的娃娃／抱枕", "📸 相機記錄荒島生活"]
          },
          {
            text: "如果要幫對方寫一本自傳，書名取什麼最貼切？",
            options: ["😂《我的人生就是一場笑話》", "🍜《吃貨的自我修養》", "😴《睡覺大王的日常》", "👑《傳奇人物養成記》"]
          }
        ]
      }
    ];

    const ALL_CHOICE_QUESTIONS = CHOICE_QUESTION_BANK.flatMap(g => g.items);

    const TEXT_QUESTION_BANK = [
      {
        category: "一、日常習慣與小怪癖",
        emoji: "🪥",
        items: [
          "對方最常忘記帶出門的東西是什麼？",
          "對方滑手機時，最常點開的第一個 App 是什麼？",
          "對方壓力大或心情不好時，最明顯的一個小動作或徵兆是？",
          "對方吃便當或點餐時，絕對不會碰（或一定會挑掉）的食物是？",
          "對方出門準備平均要花幾分鐘？（誤差 5 分鐘內算對）"
        ]
      },
      {
        category: "二、共同回憶與里程碑",
        emoji: "💌",
        items: [
          "我們認識後印象最深的一次約會／聚會是在哪裡？",
          "對方曾經送過你（或為你做過）最讓你感動的一件事／禮物是？",
          "兩個人一起去過的地方中，對方最想再去一次的是哪裡？",
          "我們這一年最荒謬、但現在想起來還是會大笑的一件事是？",
          "對方最常誇獎你的優點（或最喜歡你哪一點）是？"
        ]
      },
      {
        category: "三、吃貨與生活品味",
        emoji: "🍜",
        items: [
          "深夜 11 點突然想吃宵夜，對方第一個喊出來的食物會是？",
          "手搖飲店站在櫃檯前，對方最常點的品項（含甜度冰塊）是？",
          "如果今晚完全不用管熱量與預算，對方最想吃哪一家餐廳？",
          "週末兩天完全放空，對方最理想的「廢在家」行程是？",
          "去超市或賣場逛街時，對方最容易「手滑」放進購物車的東西是？"
        ]
      },
      {
        category: "四、默契吐槽與真心話",
        emoji: "😂",
        items: [
          "我們意見不合或吵架時，通常是誰先低頭／用什麼方式破冰？",
          "對方嘴上常說「下次一定…」，但最容易拖延的一件事是？",
          "對方最常掛在嘴邊的一句口頭禪是什麼？",
          "如果突然中了 100 萬樂透（扣稅後），對方第一個念頭會拿來幹嘛？",
          "在對方眼裡，你最大的優點是什麼？"
        ]
      },
      {
        category: "五、浪漫想像與未來",
        emoji: "✨",
        items: [
          "如果現在立刻能飛出國 5 天，對方最想去哪個國家？",
          "如果可以許一個「對方無條件答應」的願望，對方會許什麼？",
          "十年後的今天，你覺得我們兩個正在做什麼？",
          "用一個動物來形容對方，你覺得對方會選哪一種？",
          "對方最希望你接下來一年多做（或少做）的一件事是？"
        ]
      },
      {
        category: "六、生活小怪癖與精準吐槽",
        emoji: "🪥",
        items: [
          "對方說「晚餐隨便，都可以」的時候，心裡其實最想吃哪一樣？",
          "對方肚子餓到快變身（生氣）時，塞哪一種食物最能瞬間安撫？",
          "對方手機相簿裡，數量最多的是哪一類照片？（小孩、美食、截圖、迷因梗圖…）",
          "對方進廁所／浴室通常會待很久，你覺得他裡面到底在幹嘛？",
          "用一種動物或卡通人物來形容對方剛睡醒的樣子？",
          "家裡東西不見時，90% 的機率最後都會在哪裡找到？",
          "對方出門旅行打包行李，最常忘記帶（或帶太多）的東西是？",
          "對方剛睡醒第一句話通常會說什麼？"
        ]
      },
      {
        category: "七、吃貨與耍廢指南",
        emoji: "🍜",
        items: [
          "深夜 11 點突然被允許大吃一頓且熱量歸零，對方會點哪兩樣宵夜？",
          "對方吃火鍋／鹹酥雞時，絕對必點的靈魂配料是哪一樣？",
          "如果突然天降「整天不用做家事、不用管任何事」的假期，對方會怎麼廢？",
          "對方放假耍廢追劇時，絕對不能少的零食飲料組合是？"
        ]
      },
      {
        category: "八、微甜收尾題",
        emoji: "✨",
        items: [
          "對方做過哪一件「看似很蠢但其實很貼心」的事？",
          "下一次兩個人偷閒去約會，對方最想去哪裡吃或玩？"
        ]
      }
    ];

    const ALL_TEXT_QUESTIONS = TEXT_QUESTION_BANK.flatMap(g => g.items);

    const ABOUT_ME_CHOICE_BANK = [
      {
        category: "🧠 關於我的喜好與習慣",
        emoji: "🧠",
        items: [
          {
            text: "我最害怕或最抗拒的東西是什麼？",
            options: ["🪳 蟑螂與各種昆蟲", "👻 鬼片與靈異故事", "🎢 高空與雲霄飛車", "💉 打針與看牙醫"]
          },
          {
            text: "我心情不好時，哪一招最容易把我哄好？",
            options: ["🍰 買我愛吃的甜點或美食", "🫂 安靜陪在旁邊抱一下", "🗣️ 認真聽我抱怨並附和我", "🎮 帶我出門散心或轉移注意力"]
          },
          {
            text: "我點手搖飲最常選的甜度冰塊組合是？",
            options: ["🧊 無糖微冰／去冰", "🧋 微糖微冰", "🍯 半糖少冰", "🔥 溫熱飲／正常甜"]
          },
          {
            text: "我最不能接受加進料理裡的配料是？",
            options: ["🌿 香菜", "🫑 青椒／甜椒", "🍠 火鍋裡的芋頭", "🍆 茄子或苦瓜"]
          },
          {
            text: "如果突然多了一天完全自由的假期，我最可能做什麼？",
            options: ["😴 睡到中午再慢慢吃早午餐", "🎬 窩在家追劇／打遊戲一整天", "☕ 去咖啡廳放空滑手機看書", "🛍️ 出門逛街、運動或探店"]
          }
        ]
      },
      {
        category: "🌟 關於我的個性與夢想",
        emoji: "🌟",
        items: [
          {
            text: "如果中了樂透頭獎，我第一件最想做的事是？",
            options: ["🏠 馬上買一間夢想中的房子", "✈️ 立刻訂機票環遊世界", "💼 瀟灑離職先放長假再說", "💰 全部先存起來做理財投資"]
          },
          {
            text: "我睡前一定要做的固定儀式感是？",
            options: ["📱 滑手機看影片到眼皮打架", "🧴 認真保養或拉筋放鬆", "🎧 聽音樂／Podcast 助眠", "💡 檢查鬧鐘與門窗才安心"]
          },
          {
            text: "我最喜歡一年當中的哪個季節？",
            options: ["🌸 春天（微風花開）", "☀️ 夏天（陽光海邊）", "🍁 秋天（涼爽舒服）", "❄️ 冬天（穿大衣吃火鍋）"]
          },
          {
            text: "我去餐廳吃飯時，點餐最像哪一種人？",
            options: ["⚡ 3 秒內秒決定招牌菜", "🤔 猶豫超久最後點安全牌", "📸 先看評論照片再決定", "🍽️ 什麼都想吃直接問對方意見"]
          },
          {
            text: "如果現在可以瞬間學會一項超能力，我最想選哪一個？",
            options: ["🚪 任意門瞬間移動", "⏪ 回到過去修改一個決定", "🧠 讀心術聽見別人在想什麼", "🗣️ 精通全世界所有語言"]
          }
        ]
      },
      {
        // 🎂 慶生挑題建議順序：暖身送分（本組）→ 日常習慣（關於我問答題）→ 童年黑歷史（同組後段），
        // 10 題建議照「4 題暖身 ＋ 4 題好友區分 ＋ 2 題骨灰級決勝」挑選。
        category: "🎂 慶生暖身送分題",
        emoji: "🎂",
        items: [
          {
            text: "我是「貓派」還是「狗派」？",
            options: ["🐱 貓派", "🐶 狗派", "🐾 兩個都愛", "🙅 兩個都不愛"]
          },
          {
            text: "我是「早起鳥」還是「熬夜夜貓子」？",
            options: ["🌅 早起鳥", "🦉 熬夜夜貓子", "😴 看心情隨機切換", "🛏️ 能睡就睡派"]
          },
          {
            text: "我偏好「海邊度假」還是「城市逛街」？",
            options: ["🏖️ 海邊度假", "🏙️ 城市逛街", "🏕️ 山林露營", "🛋️ 宅在家最好"]
          }
        ]
      }
    ];

    const ALL_ABOUT_ME_CHOICE = ABOUT_ME_CHOICE_BANK.flatMap(g => g.items);

    const ABOUT_ME_TEXT_BANK = [
      {
        category: "🧠 關於我的深度問答",
        emoji: "🧠",
        items: [
          "我最喜歡的一道料理或宵夜是什麼？",
          "我手機裡最常打開的前兩個 App 是什麼？",
          "我小時候最想當的夢想職業是什麼？",
          "我最常講的口頭禪是什麼？",
          "我人生目前去過最難忘的一個地方是哪裡？",
          "我壓力大時最常做的紓壓方式是什麼？",
          "我最喜歡的一部電影、影集或動漫是？",
          "我最怕忘記帶出門的隨身物品是什麼？",
          "我理想中退休後想住在哪種地方？",
          "我最近最想完成的一個小目標是什麼？"
        ]
      },
      {
        category: "🎂 慶生專屬：關於壽星",
        emoji: "🎂",
        items: [
          "我去咖啡廳或飲料店，最常點（幾乎必點）的飲品是？",
          "我的手機鎖定螢幕（桌布）現在放的是什麼照片？",
          "我早上起床通常會設幾個鬧鐘？",
          "我早上醒來第一個點開的手機 App 是什麼？",
          "我今年聽最多次的歌／最喜歡的歌手或樂團是？",
          "我出社會後的第一份工作（或打工）是什麼？",
          "我有一項「大家可能不知道、但其實莫名很擅長」的隱藏技能是？",
          "我最近花最多錢在買什麼東西（或最近迷上的興趣）？",
          "我心情不好或遇到天大好消息時，第一個會打電話／傳訊息給誰？",
          "我這輩子剪過「最崩潰的髮型」是什麼樣子？（或發生過最糗的一件事）",
          "我人生中「自己花錢買的第一張專輯」或「小時候房間牆上貼過的海報」是誰？",
          "我人生中第一個崇拜的偶像／初戀明星是誰？",
          "我去過離家最遠的城市或國家是哪裡？"
        ]
      }
    ];

    const ALL_ABOUT_ME_TEXT = ABOUT_ME_TEXT_BANK.flatMap(g => g.items);

    // 多人同樂會／慶生／教師同樂會專用靈感題庫（題目 + 範例正答 + 干擾項）
    const PARTY_QUIZ_BANK = [
      { text: "今天的主角最喜歡的飲料或手搖飲是？", answer: "珍珠奶茶", distractors: ["無糖綠茶", "拿鐵咖啡", "水果茶"] },
      { text: "主角最想去的夢想旅遊國家是哪裡？", answer: "日本", distractors: ["韓國", "歐洲", "泰國"] },
      { text: "主角平常最常掛在嘴邊的口頭禪或習慣動作是？", answer: "真的假的！", distractors: ["沒關係啦", "太扯了吧", "先吃飯再說"] },
      { text: "主角的星座是哪一個？", answer: "射手座", distractors: ["天蠍座", "雙子座", "水瓶座"] },
      { text: "主角最不能接受加進食物裡的配料是？", answer: "香菜", distractors: ["青椒", "芋頭", "洋蔥"] },
      { text: "主角休假放空時最喜歡做什麼事？", answer: "追劇睡到自然醒", distractors: ["去咖啡廳看書", "戶外爬山露營", "逛街吃大餐"] },
      { text: "主角最喜歡的季節是？", answer: "秋天", distractors: ["春天", "夏天", "冬天"] },
      { text: "主角最害怕的東西是什麼？", answer: "蟑螂", distractors: ["鬼片", "高空雲霄飛車", "打針"] },
      { text: "主角吃火鍋必點的第一名配料是？", answer: "肉片吃到飽", distractors: ["王子麵", "蛋餃與魚餃", "高麗菜與金針菇"] },
      { text: "如果主角中了樂透頭獎，第一件最想做的事是？", answer: "立刻買機票環遊世界", distractors: ["馬上買夢想豪宅", "全部存起來理財", "請現場所有人吃大餐"] },
      // 🎂 慶生加分彩蛋：數字估計題（最接近者勝，零爭議；答案請主辦人先改成壽星的真實數字）
      { text: "壽星這輩子總共去過幾個國家？（最接近者勝）", answer: "5 個", distractors: ["3 個", "8 個", "12 個"] },
      { text: "壽星這輩子總共搬過幾次家？（最接近者勝）", answer: "3 次", distractors: ["1 次", "5 次", "7 次"] },
      { text: "壽星目前手機相簿裡大概有幾張照片？（最接近者勝）", answer: "5000 張", distractors: ["1000 張", "10000 張", "20000 張"] }
    ];

    /*************************************************************************
     * 3.5 智慧自動生成 3 個干擾選項（只需輸入題目與正確答案即可快速出題）
     *************************************************************************/
    function generateSmartDistractors(questionText, correctAnswer) {
      const ans = String(correctAnswer || "").trim();
      const q = String(questionText || "").trim();
      const pick3 = (pool) => {
        const filtered = pool.filter(x => x !== ans && !ans.includes(x) && !x.includes(ans));
        const shuffled = [...filtered].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3);
      };

      // 1) 血型
      if (/^(A|B|O|AB)\s*型?$/i.test(ans)) {
        const suffix = ans.includes("型") ? "型" : "";
        const norm = ans.toUpperCase().replace(/\s+/g, "").replace("型", "") + suffix;
        return ["A", "B", "O", "AB"].map(x => x + suffix).filter(x => x !== norm).slice(0, 3);
      }

      // 2) MBTI (4 letters)
      if (/^[EI][NS][FT][JP]$/i.test(ans)) {
        const mbtis = ["INFJ", "INFP", "ENFJ", "ENFP", "INTJ", "INTP", "ENTJ", "ENTP", "ISFJ", "ISFP", "ESFJ", "ESFP", "ISTJ", "ISTP", "ESTJ", "ESTP"];
        return mbtis.filter(x => x !== ans.toUpperCase()).sort(() => Math.random() - 0.5).slice(0, 3);
      }

      // 3) 星座
      const zodiacs = ["牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座", "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座"];
      if (zodiacs.some(z => ans.includes(z.slice(0, 2)))) return pick3(zodiacs);

      // 4) 季節
      const seasons = ["春天", "夏天", "秋天", "冬天"];
      if (seasons.some(s => ans.includes(s))) return pick3(seasons);

      // 5) 星期
      const weekdays = ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"];
      if (weekdays.some(w => ans.includes(w.slice(2))) && (ans.includes("星期") || ans.includes("週") || ans.includes("禮拜"))) {
        const prefix = ans.includes("週") ? "週" : ans.includes("禮拜") ? "禮拜" : "星期";
        return ["一", "二", "三", "四", "五", "六", "日"].map(d => prefix + d).filter(x => x !== ans).sort(() => Math.random() - 0.5).slice(0, 3);
      }

      // 6) 日期（如 12/9、12月9日、5月20號）
      const dateMatch = ans.match(/^(\d{1,2})\s*(?:\/|月|-)\s*(\d{1,2})(日|號)?$/);
      if (dateMatch) {
        const m = parseInt(dateMatch[1], 10);
        const d = parseInt(dateMatch[2], 10);
        const sep = ans.includes("月") ? "月" : ans.includes("-") ? "-" : "/";
        const suf = dateMatch[3] || "";
        const set = new Set();
        const offsets = [[-1, 3], [1, -4], [2, 5], [-2, -2], [0, 7], [0, -5]];
        for (const [dm, dd] of offsets) {
          if (set.size >= 3) break;
          const nm = ((m - 1 + dm + 12) % 12) + 1;
          const nd = ((d - 1 + dd + 28) % 28) + 1;
          const cand = `${nm}${sep}${nd}${suf}`;
          if (cand !== ans) set.add(cand);
        }
        return [...set];
      }

      // 7) 純數字或帶單位數字（如 18歲、3次、1995年、7點、100元）
      const numMatch = ans.match(/^([^\d]*)(\d+)([^\d]*)$/);
      if (numMatch) {
        const [, pre, numStr, suf] = numMatch;
        const n = parseInt(numStr, 10);
        const step = n >= 1900 ? 2 : n >= 100 ? Math.max(10, Math.round(n * 0.2)) : n >= 20 ? 3 : 1;
        const deltas = [-2 * step, -step, step, 2 * step, 3 * step];
        const set = new Set();
        for (const delta of deltas) {
          if (set.size >= 3) break;
          const val = n + delta;
          if (val >= 0 && val !== n) set.add(`${pre}${val}${suf}`);
        }
        if (set.size === 3) return [...set];
      }

      // 8) 常見主題詞庫自動辨識
      const categories = [
        { kw: ["色", "紅", "藍", "綠", "黃", "紫", "黑", "白", "粉", "橘", "灰"], pool: ["粉紅色", "天空藍", "奶油白", "奶茶色", "森林綠", "薰衣草紫", "經典黑", "溫暖黃"] },
        { kw: ["日本", "韓國", "泰國", "歐洲", "美國", "瑞士", "義大利", "法國", "東京", "大阪", "京都", "首爾", "台北", "台南", "花蓮", "澎湖", "澳洲", "紐西蘭"], pool: ["日本東京", "韓國首爾", "歐洲瑞士", "東南亞海島", "美國加州", "台南美食之旅", "花蓮看海放空", "紐西蘭自駕"] },
        { kw: ["茶", "奶", "咖啡", "拿鐵", "可樂", "果汁", "豆漿", "美式", "抹茶", "烏龍", "綠茶", "紅茶", "汽水", "酒"], pool: ["珍珠奶茶", "無糖四季春", "冰美式咖啡", "燕麥拿鐵", "百香雙響炮", "抹茶拿鐵", "氣泡水果茶", "鮮奶茶微糖"] },
        { kw: ["麵", "飯", "鍋", "燒肉", "壽司", "披薩", "漢堡", "雞", "牛排", "甜點", "蛋糕", "薯條", "水餃", "咖哩", "香菜", "青椒", "芋頭", "茄子", "辣"], pool: ["日式拉麵", "頂級麻辣鍋", "精緻燒肉", "鹽酥雞配薯條", "迴轉壽司", "義大利麵", "滷肉飯加蛋", "起司漢堡"] },
        { kw: ["貓", "狗", "柴犬", "柯基", "兔", "倉鼠", "鳥", "魚", "烏龜", "熊", "企鵝", "水豚"], pool: ["療癒橘貓", "呆萌柴犬", "短腿柯基", "軟綿綿兔子", "淡定水豚君", "黃金獵犬", "布偶貓"] },
        { kw: ["球", "泳", "跑", "瑜珈", "健身", "爬山", "露營", "唱歌", "追劇", "遊戲", "看書", "畫畫", "電影", "音樂", "跳舞"], pool: ["追劇打遊戲", "去咖啡廳放空", "戶外爬山露營", "打羽球／籃球", "揪團去唱歌", "逛街看電影", "在家睡到自然醒"] },
        { kw: ["數學", "英文", "國文", "歷史", "地理", "物理", "化學", "生物", "體育", "音樂", "美術", "資訊"], pool: ["體育課", "美術課", "音樂課", "英文課", "歷史課", "數學課", "資訊電腦課"] }
      ];

      for (const cat of categories) {
        if (cat.kw.some(k => ans.includes(k) || q.includes(k))) {
          const picked = pick3(cat.pool);
          if (picked.length === 3) return picked;
        }
      }

      // 9) 通用情境趣味干擾選項（依照題目關鍵字調整）
      if (/怕|討厭|不敢|崩潰|地雷/.test(q)) {
        return pick3(["突如其來的蟑螂", "手機電量剩 1%", "星期一早上的鬧鐘", "忘記存檔當機", "吃火鍋被加芋頭"]);
      }
      if (/夢想|希望|願望|最想/.test(q)) {
        return pick3(["環遊世界一整年", "每天睡到自然醒", "財務自由提前退休", "開一間夢想咖啡廳", "學會瞬間移動"]);
      }
      if (/習慣|每天|睡前|起床/.test(q)) {
        return pick3(["滑手機滑到忘記時間", "先喝一大杯冰水", "賴床至少按三次貪睡", "聽音樂或 Podcast 放空", "發呆十分鐘才開機"]);
      }
      return pick3(["其實是另一個秘密選項", "這個聽起來也很像真的", "現場投票決定這個", "差一點就要選這個了", "完全意想不到的答案"]);
    }

    async function fetchAiDistractors(questionText, correctAnswer, avoid = []) {
      const fallback = () => ({ distractors: generateSmartDistractors(questionText, correctAnswer), source: "local" });
      if (!location.protocol.startsWith("http")) return fallback();
      try {
        const res = await fetch("/api/generate-distractors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: questionText, answer: correctAnswer, avoid })
        });
        if (!res.ok) return fallback();
        const data = await res.json();
        const list = Array.isArray(data.distractors) ? data.distractors.filter(x => x && x !== correctAnswer) : [];
        if (list.length >= 3) return { distractors: list.slice(0, 3), source: "gemini" };
        const merged = [...list];
        for (const f of generateSmartDistractors(questionText, correctAnswer)) {
          if (merged.length >= 3) break;
          if (!merged.includes(f) && f !== correctAnswer) merged.push(f);
        }
        return { distractors: merged.slice(0, 3), source: list.length > 0 ? "gemini" : "local" };
      } catch {
        return fallback();
      }
    }

    const PRESET_MUSIC = [
      { label: "浪漫鋼琴輕音樂", url: "https://www.youtube.com/watch?v=4Tr0otuiQuU", id: "4Tr0otuiQuU" },
      { label: "咖啡廳爵士微醺", url: "https://www.youtube.com/watch?v=Dx5qFachd3A", id: "Dx5qFachd3A" },
      { label: "溫馨弦樂派對", url: "https://www.youtube.com/watch?v=1ZYbU82GVz4", id: "1ZYbU82GVz4" }
    ];

    const WAITING_QUOTES = [
      "正在絞盡腦汁想考倒對方的題目中… 💭",
      "貼心提醒：太難的題目可能會導致今晚要兌現小約定喔 😏",
      "空氣中瀰漫著歡樂又緊張的氣氛 ✨",
      "偷偷猜一下，選擇題會不會連一題都選不一樣？ 🤣"
    ];

    const SESSION_KEY = "couple_sync_party_session_v2";
    const OPTION_LABELS = ["A", "B", "C", "D"];

    /*************************************************************************
     * 4. 資料庫抽象層（Firebase RTDB / 本機 BroadcastChannel 體驗模式）
     *************************************************************************/
    const DB = (() => {
      function isValidConfig(cfg) {
        return Boolean(
          cfg &&
          cfg.apiKey &&
          !String(cfg.apiKey).includes("YOUR_") &&
          cfg.databaseURL &&
          !String(cfg.databaseURL).includes("YOUR_")
        );
      }

      let mode = "local";
      let fbDb = null;

      function tryInitFirebase(cfg) {
        if (!isValidConfig(cfg) || typeof firebase === "undefined") return false;
        try {
          if (!firebase.apps.length) firebase.initializeApp(cfg);
          fbDb = firebase.database();
          mode = "firebase";
          return true;
        } catch (e) {
          console.warn("Firebase 初始化失敗，自動切換為本機體驗模式：", e);
          mode = "local";
          return false;
        }
      }

      // 1) 優先讀取本機 gitignored 的 firebase-config.js (window.__FIREBASE_CONFIG__)
      // 2) 其次讀取內嵌的 FIREBASE_CONFIG
      if (!tryInitFirebase(window.__FIREBASE_CONFIG__)) {
        tryInitFirebase(FIREBASE_CONFIG);
      }

      const LOCAL_PREFIX = "csp_room_";
      const bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("couple_sync_party_bc") : null;
      const localListeners = new Map();

      function readLocalRoom(roomId) {
        try {
          const raw = localStorage.getItem(LOCAL_PREFIX + roomId);
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      }

      function writeLocalRoom(roomId, data) {
        if (data === null) localStorage.removeItem(LOCAL_PREFIX + roomId);
        else localStorage.setItem(LOCAL_PREFIX + roomId, JSON.stringify(data));
        notifyLocal(roomId, data);
        if (bc) bc.postMessage({ roomId, data });
      }

      function notifyLocal(roomId, data) {
        const set = localListeners.get(roomId);
        if (set) set.forEach(cb => cb(data));
      }

      if (bc) {
        bc.onmessage = (ev) => {
          if (ev.data && ev.data.roomId) notifyLocal(ev.data.roomId, ev.data.data);
        };
      }
      window.addEventListener("storage", (ev) => {
        if (ev.key && ev.key.startsWith(LOCAL_PREFIX)) {
          const roomId = ev.key.slice(LOCAL_PREFIX.length);
          notifyLocal(roomId, ev.newValue ? JSON.parse(ev.newValue) : null);
        }
      });

      function setDeep(obj, pathParts, value) {
        let cur = obj;
        for (let i = 0; i < pathParts.length - 1; i++) {
          const k = pathParts[i];
          if (typeof cur[k] !== "object" || cur[k] === null) cur[k] = {};
          cur = cur[k];
        }
        const last = pathParts[pathParts.length - 1];
        if (value === null) delete cur[last];
        else cur[last] = value;
      }

      let loadedLiffId = window.__LIFF_ID__ || "";

      return {
        async init() {
          if (location.protocol.startsWith("http")) {
            try {
              const res = await fetch("/api/firebase-config", { cache: "no-store" });
              if (res.ok) {
                const cfg = await res.json();
                if (cfg.liffId) loadedLiffId = cfg.liffId;
                if (mode !== "firebase") tryInitFirebase(cfg);
              }
            } catch {
              // 無後端設定 API 時靜默維持本機體驗模式
            }
          }
        },
        getLiffId: () => loadedLiffId,
        isFirebase: () => mode === "firebase",
        async getRoom(roomId) {
          if (mode === "firebase") {
            const snap = await fbDb.ref(`rooms/${roomId}`).get();
            return snap.exists() ? snap.val() : null;
          }
          return readLocalRoom(roomId);
        },
        async setRoom(roomId, data) {
          if (mode === "firebase") await fbDb.ref(`rooms/${roomId}`).set(data);
          else writeLocalRoom(roomId, data);
        },
        async updatePath(roomId, subPath, value) {
          if (mode === "firebase") await fbDb.ref(`rooms/${roomId}/${subPath}`).set(value);
          else {
            const room = readLocalRoom(roomId) || {};
            setDeep(room, subPath.split("/"), value);
            writeLocalRoom(roomId, room);
          }
        },
        async patchPath(roomId, subPath, patchObj) {
          if (mode === "firebase") await fbDb.ref(`rooms/${roomId}/${subPath}`).update(patchObj);
          else {
            const room = readLocalRoom(roomId) || {};
            const parts = subPath.split("/");
            let cur = room;
            for (const p of parts) {
              if (typeof cur[p] !== "object" || cur[p] === null) cur[p] = {};
              cur = cur[p];
            }
            Object.assign(cur, patchObj);
            writeLocalRoom(roomId, room);
          }
        },
        async deleteRoom(roomId) {
          if (mode === "firebase") await fbDb.ref(`rooms/${roomId}`).remove();
          else writeLocalRoom(roomId, null);
        },
        subscribeRoom(roomId, cb) {
          if (mode === "firebase") {
            const ref = fbDb.ref(`rooms/${roomId}`);
            const handler = (snap) => cb(snap.exists() ? snap.val() : null);
            ref.on("value", handler);
            return () => ref.off("value", handler);
          } else {
            if (!localListeners.has(roomId)) localListeners.set(roomId, new Set());
            localListeners.get(roomId).add(cb);
            setTimeout(() => cb(readLocalRoom(roomId)), 0);
            return () => {
              const set = localListeners.get(roomId);
              if (set) set.delete(cb);
            };
          }
        }
      };
    })();

    /*************************************************************************
     * 5. Web Audio API 互動音效引擎
     *************************************************************************/
    const SFX = (() => {
      let ctx = null;
      let muted = false;
      let lastScratchTime = 0;

      function ensureCtx() {
        if (muted) return null;
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) ctx = new AC();
        }
        if (ctx && ctx.state === "suspended") ctx.resume().catch(() => { });
        return ctx;
      }

      function tone(freq, duration, type = "sine", vol = 0.14, delay = 0) {
        const c = ensureCtx();
        if (!c) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime + delay);
        gain.gain.setValueAtTime(0.0001, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(vol, c.currentTime + delay + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime + delay);
        osc.stop(c.currentTime + delay + duration + 0.02);
      }

      return {
        toggleMute() {
          muted = !muted;
          const btn = document.getElementById("btn-sfx-toggle");
          if (btn) btn.textContent = muted ? "🔇" : "🔊";
          UI.toast(muted ? "互動音效已靜音" : "互動音效已開啟");
        },
        tick() { tone(880, 0.07, "triangle", 0.12); },
        submit() {
          tone(523.25, 0.12, "sine", 0.14, 0);
          tone(783.99, 0.18, "sine", 0.14, 0.09);
        },
        flip() {
          tone(440, 0.09, "sine", 0.1, 0);
          tone(659.25, 0.14, "sine", 0.12, 0.06);
        },
        match() {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.25, "triangle", 0.16, i * 0.08));
        },
        miss() {
          const c = ensureCtx();
          if (!c) return;
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(340, c.currentTime);
          osc.frequency.exponentialRampToValueAtTime(140, c.currentTime + 0.35);
          gain.gain.setValueAtTime(0.09, c.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.38);
          osc.connect(gain);
          gain.connect(c.destination);
          osc.start();
          osc.stop(c.currentTime + 0.4);
        },
        scratch() {
          const now = Date.now();
          if (now - lastScratchTime < 90) return;
          lastScratchTime = now;
          const c = ensureCtx();
          if (!c) return;
          const bufferSize = c.sampleRate * 0.05;
          const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.25;
          const noise = c.createBufferSource();
          noise.buffer = buffer;
          const filter = c.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.value = 2600;
          const gain = c.createGain();
          gain.gain.setValueAtTime(0.08, c.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.05);
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(c.destination);
          noise.start();
        },
        celebrate() {
          [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.45, "triangle", 0.16, i * 0.09));
        }
      };
    })();

    /*************************************************************************
     * 6. YouTube 背景音樂引擎
     *************************************************************************/
    const MusicEngine = (() => {
      let player = null;
      let apiReady = false;
      let currentVideoId = "";
      let isPlaying = false;
      let volume = 40;
      let pendingPlayId = "";

      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);

      window.onYouTubeIframeAPIReady = () => {
        apiReady = true;
        if (pendingPlayId) {
          initOrLoad(pendingPlayId, true);
          pendingPlayId = "";
        }
      };

      function parseYouTubeId(input) {
        if (!input) return "";
        const str = input.trim();
        if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
        const patterns = [
          /(?:youtube\.com\/watch\?v=|music\.youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
          /youtu\.be\/([a-zA-Z0-9_-]{11})/,
          /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
          /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
        ];
        for (const p of patterns) {
          const m = str.match(p);
          if (m && m[1]) return m[1];
        }
        return "";
      }

      function updateBtnUI() {
        const btn = document.getElementById("btn-yt-toggle");
        if (btn) btn.textContent = isPlaying ? "⏸" : "▶";
      }

      function initOrLoad(videoId, autoPlay) {
        if (!videoId) return;
        currentVideoId = videoId;
        if (!apiReady || typeof YT === "undefined" || !YT.Player) {
          pendingPlayId = videoId;
          return;
        }
        if (!player) {
          player = new YT.Player("yt-player", {
            height: "2",
            width: "2",
            videoId: videoId,
            playerVars: { autoplay: autoPlay ? 1 : 0, loop: 1, playlist: videoId, playsinline: 1, controls: 0 },
            events: {
              onReady: (e) => {
                e.target.setVolume(volume);
                if (autoPlay) {
                  e.target.playVideo();
                  isPlaying = true;
                  updateBtnUI();
                }
              },
              onStateChange: (e) => {
                if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
                isPlaying = e.data === YT.PlayerState.PLAYING;
                updateBtnUI();
              }
            }
          });
        } else {
          player.loadVideoById({ videoId: videoId });
          player.setVolume(volume);
          if (autoPlay) {
            player.playVideo();
            isPlaying = true;
          }
          updateBtnUI();
        }
      }

      return {
        parseYouTubeId,
        play(videoId) { if (videoId) initOrLoad(videoId, true); },
        toggle() {
          if (!currentVideoId) { UI.openMusicModal(); return; }
          if (!player) { initOrLoad(currentVideoId, true); return; }
          if (isPlaying) { player.pauseVideo(); isPlaying = false; }
          else { player.playVideo(); isPlaying = true; }
          updateBtnUI();
        },
        setVolume(val) {
          volume = Number(val);
          if (player && player.setVolume) player.setVolume(volume);
        },
        stop() {
          if (player && player.stopVideo) player.stopVideo();
          isPlaying = false;
          updateBtnUI();
        }
      };
    })();

    /*************************************************************************
     * 7. 預設溫馨派對插畫（未上傳照片時的保底圖片）
     *************************************************************************/
    function getDefaultPartyImage(title = "默契派對大成功", subtitle = "Best Match Ever") {
      const c = document.createElement("canvas");
      c.width = 900;
      c.height = 675;
      const ctx = c.getContext("2d");

      const grad = ctx.createLinearGradient(0, 0, 900, 675);
      grad.addColorStop(0, "#FCEAE8");
      grad.addColorStop(0.5, "#F9D6C8");
      grad.addColorStop(1, "#E8B4A0");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 675);

      [
        [150, 140, 110, "rgba(255,255,255,0.28)"],
        [760, 120, 140, "rgba(255,255,255,0.22)"],
        [720, 560, 120, "rgba(232,93,117,0.12)"],
        [180, 520, 90, "rgba(212,163,115,0.22)"]
      ].forEach(([x, y, r, col]) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      });

      ctx.strokeStyle = "rgba(212,163,115,0.75)";
      ctx.lineWidth = 4;
      ctx.strokeRect(36, 36, 828, 603);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(48, 48, 804, 579);

      // Center Sparkle / Heart Emblem
      ctx.save();
      ctx.translate(450, 245);
      ctx.fillStyle = "#E85D75";
      ctx.beginPath();
      ctx.moveTo(0, 40);
      ctx.bezierCurveTo(-90, -25, -90, -95, -40, -95);
      ctx.bezierCurveTo(-10, -95, 0, -65, 0, -55);
      ctx.bezierCurveTo(0, -65, 10, -95, 40, -95);
      ctx.bezierCurveTo(90, -95, 90, -25, 0, 40);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#2D2424";
      ctx.textAlign = "center";
      ctx.font = "bold 48px 'Noto Sans TC', serif";
      ctx.fillText(title, 450, 400);

      ctx.fillStyle = "#7D5A50";
      ctx.font = "italic 34px Georgia, serif";
      ctx.fillText(subtitle, 450, 464);

      ctx.fillStyle = "#E85D75";
      ctx.font = "600 24px 'Noto Sans TC', sans-serif";
      ctx.fillText("✨ 謝謝你一直都在，默契滿分 ✨", 450, 542);

      return c.toDataURL("image/png");
    }

    function compressImageToBase64(file, maxSide = 800, quality = 0.65) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            let w = img.width, h = img.height;
            if (w > maxSide || h > maxSide) {
              if (w > h) { h = Math.round((h * maxSide) / w); w = maxSide; }
              else { w = Math.round((w * maxSide) / h); h = maxSide; }
            }
            const c = document.createElement("canvas");
            c.width = w; c.height = h;
            c.getContext("2d").drawImage(img, 0, 0, w, h);
            resolve(c.toDataURL("image/jpeg", quality));
          };
          img.onerror = reject;
          img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    /*************************************************************************
     * 8. 全域狀態與工具函式
     *************************************************************************/
    const State = {
      roomId: null,
      role: null,
      isHost: false,
      room: null,
      unsub: null,
      lobbyView: "invite", // "invite" | "settings"
      localPhotoDataUrl: "",
      localPhotoFile: null,
      syncPhotoToGuest: true,
      renderedViewKey: "",
      activeQBankTargetIndex: 0,
      qbankTab: "choice",
      draftTypes: ["choice", "choice", "choice", "choice", "choice"],
      draftCorrectIndexes: [0, 0, 0, 0, 0],
      selectedChoiceOption: "",
      timerInterval: null,
      lastTickSec: -1,
      autoAdvanceLock: false,
      timeoutSubmitLock: false,
      revealedTriggered: false,
      wakeLock: null
    };

    function escapeHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function generateRoomCode() {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
      return code;
    }

    async function requestWakeLock() {
      try {
        if ("wakeLock" in navigator && !State.wakeLock) {
          State.wakeLock = await navigator.wakeLock.request("screen");
        }
      } catch { }
    }

    function computeScore(room) {
      if (!room || !room.judgments) return 0;
      return Object.values(room.judgments).filter(Boolean).length;
    }

    function computeAboutMeScores(room) {
      const questions = room?.questions || [];
      const judgments = room?.judgments || {};
      let p1Correct = 0, p1Total = 0; // P1 回答關於 P2 的題目（P1 對 P2 的了解）
      let p2Correct = 0, p2Total = 0; // P2 回答關於 P1 的題目（P2 對 P1 的了解）
      questions.forEach(q => {
        const responder = q.responder || (q.author === "p1" ? "p2" : "p1");
        if (responder === "p1") {
          p1Total++;
          if (judgments[q.id] === true) p1Correct++;
        } else {
          p2Total++;
          if (judgments[q.id] === true) p2Correct++;
        }
      });
      return { p1Correct, p1Total: p1Total || 5, p2Correct, p2Total: p2Total || 5 };
    }

    function getScoreTier(score) {
      if (score >= 9) {
        return {
          badge: "👑 9～10 分",
          title: "靈魂拍檔天花板",
          desc: "根本是彼此肚子裡的蛔蟲！這份默契直接閃瞎全場，太神啦！",
          color: "text-rosecoral"
        };
      }
      if (score >= 6) {
        return {
          badge: "💖 6～8 分",
          title: "高默契最佳拍檔",
          desc: "偶爾小漏拍，但這就是相處最可愛的地方！你們已經非常懂彼此囉！",
          color: "text-rosecoral"
        };
      }
      if (score >= 3) {
        return {
          badge: "😆 3～5 分",
          title: "歡喜冤家組",
          desc: "笑料百出，今晚需要好好促膝長談（順便兌現小約定）！",
          color: "text-amber-600"
        };
      }
      return {
        badge: "🛸 0～2 分",
        title: "平行宇宙搭檔",
        desc: "恭喜解鎖「重新認識彼此」成就，小懲罰直接加倍！",
        color: "text-purple-600"
      };
    }

    function isPartyQuiz(room) {
      return room?.meta?.mode === "party_quiz";
    }

    function generateParticipantId() {
      return "u_" + Math.random().toString(36).slice(2, 8);
    }

    function getPartyParticipants(room) {
      const players = room?.players || {};
      return Object.entries(players)
        .filter(([k, v]) => k !== "_init" && v && v.joined && v.name)
        .map(([id, v]) => ({ id, name: v.name, joinedAt: v.joinedAt || 0 }))
        .sort((a, b) => a.joinedAt - b.joinedAt);
    }

    function computePartyLeaderboard(room, maxQuestionIdx = null) {
      const participants = getPartyParticipants(room);
      const questions = room?.questions || [];
      const answers = room?.answers || {};
      const countLimit = maxQuestionIdx === null ? questions.length : Math.min(questions.length, maxQuestionIdx + 1);
      const activeQs = questions.slice(0, countLimit);

      return participants.map(p => {
        let correct = 0;
        let answered = 0;
        activeQs.forEach(q => {
          const a = answers[q.id]?.[p.id];
          if (a?.submitted) {
            answered++;
            if (q.correctAnswer && a.text === q.correctAnswer) correct++;
          }
        });
        const total = activeQs.length || 1;
        const accuracy = Math.round((correct / total) * 100);
        return { ...p, correct, answered, total: activeQs.length, accuracy };
      }).sort((a, b) => (b.correct - a.correct) || (b.answered - a.answered) || (a.joinedAt - b.joinedAt));
    }

    /*************************************************************************
     * 9. UI 輔助元件（Toast、雙頁籤題庫抽屜、音樂彈窗）
     *************************************************************************/
    const UI = {
      toast(msg, type = "info") {
        const box = document.getElementById("toast-container");
        const el = document.createElement("div");
        const bg = type === "error" ? "bg-red-600 text-white" : "bg-warmdark/90 text-white";
        el.className = `${bg} px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium shadow-lg backdrop-blur-md transition-all duration-300 opacity-0 translate-y-2`;
        el.textContent = msg;
        box.appendChild(el);
        requestAnimationFrame(() => el.classList.remove("opacity-0", "translate-y-2"));
        setTimeout(() => {
          el.classList.add("opacity-0", "translate-y-2");
          setTimeout(() => el.remove(), 300);
        }, 2600);
      },

      openQBankModal(targetIdx, preferredTab) {
        State.activeQBankTargetIndex = targetIdx;
        State.qbankTab = preferredTab || State.draftTypes[targetIdx] || "choice";
        this.renderQBankContent();
        document.getElementById("qbank-modal").classList.remove("hidden");
      },

      switchQBankTab(tab) {
        State.qbankTab = tab;
        this.renderQBankContent();
      },

      renderQBankContent() {
        const tabChoice = document.getElementById("qbank-tab-choice");
        const tabText = document.getElementById("qbank-tab-text");
        const activeCls = "bg-rosecoral text-white shadow";
        const idleCls = "bg-blush/70 text-warmdark/75 hover:bg-blush";

        tabChoice.className = `py-2 rounded-xl text-xs sm:text-sm font-bold transition ${State.qbankTab === "choice" ? activeCls : idleCls}`;
        tabText.className = `py-2 rounded-xl text-xs sm:text-sm font-bold transition ${State.qbankTab === "text" ? activeCls : idleCls}`;

        const list = document.getElementById("qbank-list");
        const currentTexts = App.getCurrentDraftObjects().map(d => d.text);

        const isAboutMe = State.room?.meta?.questionMode === "about_me";
        const choiceBank = isAboutMe ? ABOUT_ME_CHOICE_BANK : CHOICE_QUESTION_BANK;
        const textBank = isAboutMe ? ABOUT_ME_TEXT_BANK : TEXT_QUESTION_BANK;

        if (State.qbankTab === "choice") {
          list.innerHTML = choiceBank.map((group, gi) => `
            <div>
              <h4 class="text-sm font-bold text-rosecoral mb-2 flex items-center gap-1.5">
                <span>${group.emoji}</span><span>${group.category}</span>
              </h4>
              <div class="space-y-2">
                ${group.items.map((item, ii) => {
            const used = currentTexts.includes(item.text);
            return `
                    <button onclick="App.pickChoiceFromQBank(${gi}, ${ii})"
                      class="w-full text-left p-3.5 rounded-xl border transition ${used
                ? 'bg-gray-100 border-gray-200 text-warmdark/45'
                : 'bg-white border-champagne/30 hover:border-rosecoral hover:bg-blush/40 text-warmdark'
              }">
                      <div class="flex items-start justify-between gap-2 mb-1.5">
                        <span class="font-bold text-sm">${escapeHtml(item.text)}</span>
                        <span class="text-xs shrink-0 ${used ? 'text-gray-400' : 'text-rosecoral font-bold'}">${used ? '已使用' : '帶入'}</span>
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${item.options.map((opt, oi) => `
                          <span class="text-[11px] px-2 py-0.5 rounded-md bg-cream border border-champagne/25 text-warmdark/75">
                            ${OPTION_LABELS[oi]}. ${escapeHtml(opt)}
                          </span>
                        `).join("")}
                      </div>
                    </button>
                  `;
          }).join("")}
              </div>
            </div>
          `).join("");
        } else {
          list.innerHTML = textBank.map(group => `
            <div>
              <h4 class="text-sm font-bold text-rosecoral mb-2 flex items-center gap-1.5">
                <span>${group.emoji}</span><span>${group.category}</span>
              </h4>
              <div class="space-y-1.5">
                ${group.items.map(q => {
            const used = currentTexts.includes(q);
            return `
                    <button onclick="App.pickTextFromQBank(${JSON.stringify(q).replace(/"/g, '&quot;')})"
                      class="w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 ${used
                ? 'bg-gray-100 border-gray-200 text-warmdark/45'
                : 'bg-white border-champagne/30 hover:border-rosecoral hover:bg-blush/50 text-warmdark'
              }">
                      <span>${escapeHtml(q)}</span>
                      <span class="text-xs shrink-0 ${used ? 'text-gray-400' : 'text-rosecoral font-bold'}">${used ? '已使用' : '選用'}</span>
                    </button>
                  `;
          }).join("")}
              </div>
            </div>
          `).join("");
        }
      },

      closeQBankModal() {
        document.getElementById("qbank-modal").classList.add("hidden");
      },

      openMusicModal() {
        const input = document.getElementById("modal-yt-input");
        input.value = State.room?.meta?.youtubeId ? `https://youtu.be/${State.room.meta.youtubeId}` : "";
        document.getElementById("music-modal").classList.remove("hidden");
      },

      closeMusicModal() {
        document.getElementById("music-modal").classList.add("hidden");
      },

      fillPresetMusic(inputId, idx) {
        const el = document.getElementById(inputId);
        if (el && PRESET_MUSIC[idx]) {
          el.value = PRESET_MUSIC[idx].url;
          el.dispatchEvent(new Event("input"));
        }
      },

      async applyMusicModal() {
        const raw = document.getElementById("modal-yt-input").value.trim();
        const vid = MusicEngine.parseYouTubeId(raw);
        if (!vid) {
          UI.toast("無法解析 YouTube 連結，請檢查網址格式", "error");
          return;
        }
        if (State.roomId) await DB.updatePath(State.roomId, "meta/youtubeId", vid);
        MusicEngine.play(vid);
        UI.closeMusicModal();
        UI.toast("🎵 已更換並開始播放背景音樂");
      },

      showTransition(title, sub, durationMs = 2400) {
        const overlay = document.getElementById("transition-overlay");
        document.getElementById("transition-title").textContent = title;
        document.getElementById("transition-sub").textContent = sub;
        overlay.classList.remove("hidden");
        setTimeout(() => overlay.classList.add("hidden"), durationMs);
      }
    };

    /*************************************************************************
     * 9.5 LINE LIFF 雙手機專屬整合層（與網頁大屏版平行運作）
     *************************************************************************/
    const LiffBridge = {
      liffId: "",
      ready: false,
      inClient: false,
      profileName: "",

      isLiffEntry() {
        return window.__APP_ENTRY__ === "liff";
      },

      async init() {
        if (!this.isLiffEntry()) return;
        this.liffId = DB.getLiffId() || window.__LIFF_ID__ || "";
        if (!this.liffId || typeof liff === "undefined") return;
        try {
          await liff.init({ liffId: this.liffId });
          this.ready = true;
          this.inClient = Boolean(liff.isInClient && liff.isInClient());
          if (liff.isLoggedIn && liff.isLoggedIn()) {
            const profile = await liff.getProfile().catch(() => null);
            if (profile?.displayName) this.profileName = profile.displayName;
          }
        } catch (e) {
          console.warn("LIFF 初始化略過（非 LINE 環境或 LIFF_ID 未設定）：", e);
        }
      },

      getRoomFromUrl() {
        const params = new URLSearchParams(window.location.search);
        let room = (params.get("room") || "").trim().toUpperCase();
        if (!room) {
          const state = params.get("liff.state") || "";
          const m = state.match(/room=([A-Za-z0-9]+)/i);
          if (m) room = m[1].toUpperCase();
        }
        return room;
      },

      getInviteUrl(roomId) {
        if (this.isLiffEntry() && this.liffId) {
          return `https://liff.line.me/${this.liffId}?room=${roomId}`;
        }
        return `${window.location.origin}${window.location.pathname}?room=${roomId}`;
      },

      async shareInvite(roomId, partyTitle) {
        const url = this.getInviteUrl(roomId);
        const title = partyTitle || "雙人默契大考驗派對";
        if (this.ready && typeof liff !== "undefined" && liff.isApiAvailable && liff.isApiAvailable("shareTargetPicker")) {
          try {
            const result = await liff.shareTargetPicker([
              {
                type: "flex",
                altText: `💌 邀請你加入「${title}」（房間代碼：${roomId}）`,
                contents: {
                  type: "bubble",
                  body: {
                    type: "box",
                    layout: "vertical",
                    spacing: "md",
                    contents: [
                      { type: "text", text: "✨ 雙人默契大考驗", weight: "bold", color: "#E85D75", size: "sm" },
                      { type: "text", text: title, weight: "bold", size: "xl", wrap: true, color: "#2D2424" },
                      { type: "text", text: `房間代碼：${roomId}`, size: "sm", color: "#666666" },
                      { type: "text", text: "快點擊下方按鈕進入房間，一起測測我們的默契吧！", size: "xs", color: "#888888", wrap: true }
                    ]
                  },
                  footer: {
                    type: "box",
                    layout: "vertical",
                    contents: [
                      {
                        type: "button",
                        style: "primary",
                        color: "#E85D75",
                        action: { type: "uri", label: "💌 立即加入派對", uri: url }
                      }
                    ]
                  }
                }
              }
            ]);
            if (result) UI.toast("💚 已透過 LINE 送出邀請卡片！");
            return;
          } catch (e) {
            console.warn("shareTargetPicker fallback:", e);
          }
        }
        App.copyInviteLink();
      }
    };

    /*************************************************************************
     * 10. 核心應用邏輯
     *************************************************************************/
    const App = {
      init() {
        const urlRoom = LiffBridge.getRoomFromUrl();

        let saved = null;
        try { saved = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch { }

        if (urlRoom) {
          if (saved && saved.roomId === urlRoom && saved.role) {
            this.enterRoom(urlRoom, saved.role, saved.isHost);
          } else {
            this.renderJoinByUrl(urlRoom);
          }
          return;
        }

        if (saved && saved.roomId && saved.role) {
          DB.getRoom(saved.roomId).then(room => {
            if (room) {
              UI.toast(`已為你恢復房間 ${saved.roomId} 的進度 ✨`);
              this.enterRoom(saved.roomId, saved.role, saved.isHost);
            } else {
              localStorage.removeItem(SESSION_KEY);
              this.renderLanding();
            }
          });
          return;
        }

        this.renderLanding();
      },

      saveSession() {
        if (!State.roomId || !State.role) return;
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          roomId: State.roomId,
          role: State.role,
          isHost: State.isHost
        }));
      },

      clearSession() { localStorage.removeItem(SESSION_KEY); },

      confirmLeaveRoom() {
        if (!confirm("確定要離開目前的派對房間嗎？")) return;
        this.leaveRoom();
      },

      leaveRoom() {
        if (State.unsub) State.unsub();
        clearInterval(State.timerInterval);
        MusicEngine.stop();
        State.roomId = null;
        State.role = null;
        State.isHost = false;
        State.room = null;
        State.lobbyView = "invite";
        State.localPhotoDataUrl = "";
        State.localPhotoFile = null;
        State.syncPhotoToGuest = true;
        State.renderedViewKey = "";
        State.revealedTriggered = false;
        this.clearSession();
        document.getElementById("top-bar").classList.add("hidden");
        window.history.replaceState({}, "", window.location.pathname);
        this.renderLanding();
      },

      /* -------------------------------------------------------------------
       * 階段 0：首頁入口（Landing Page）
       * ------------------------------------------------------------------- */
      renderLanding() {
        document.getElementById("top-bar").classList.add("hidden");
        const app = document.getElementById("app");
        const isFb = DB.isFirebase();
        const isLiff = LiffBridge.isLiffEntry();

        if (isLiff) {
          app.innerHTML = `
            <div class="w-full max-w-md mx-auto text-center animate-pop">
              <div class="flex flex-wrap items-center justify-center gap-2 mb-5">
                <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  💚 LINE 雙手機專屬版
                </span>
                ${isFb ? `
                  <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-champagne/30 text-warmdark/70 text-xs font-medium">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span> 即時同步就緒
                  </span>
                ` : `
                  <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                    ⚡ 本機體驗模式
                  </span>
                `}
              </div>

              <div class="mb-6">
                <p class="font-serif italic text-champagne text-base tracking-wide mb-1">LINE Two-Phone Edition</p>
                <h1 class="text-3xl font-black text-warmdark tracking-tight mb-2">
                  雙人默契大考驗 <span class="text-rosecoral">♥</span>
                </h1>
                <p class="text-xs sm:text-sm text-warmdark/70 leading-relaxed">
                  免平板、2 支手機隨時開玩！${LiffBridge.profileName ? `歡迎 <b>${escapeHtml(LiffBridge.profileName)}</b>，` : ""}直接輸入稱號就能建立房間並用 LINE 邀對方加入 ✨
                </p>
              </div>

              <div class="party-card rounded-3xl p-6 text-left mb-5">
                <label class="block text-xs font-bold text-warmdark/75 mb-1.5">🏷️ 你的稱號／暱稱（可自由修改）</label>
                <input id="liff-host-name" type="text" maxlength="16"
                  value="${escapeHtml(LiffBridge.profileName || '')}"
                  placeholder="例如：小明、寶貝、最佳拍檔…"
                  class="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-sm font-bold text-warmdark focus:outline-none focus:border-rosecoral mb-4" />
                <button onclick="App.createRoom('two_phone')"
                  class="w-full py-4 rounded-2xl bg-gradient-to-r from-rosecoral to-pink-500 text-white font-black text-base shadow-lg hover:opacity-95 transition">
                  📱 建立雙手機派對房間 →
                </button>
              </div>

              <div class="party-card rounded-2xl p-5">
                <p class="text-xs font-bold text-warmdark/65 mb-2.5">已經收到房間代碼？輸入代碼直接加入：</p>
                <div class="flex gap-2">
                  <input id="join-code-input" type="text" maxlength="6" placeholder="輸入 6 碼代碼"
                    class="flex-1 uppercase tracking-widest font-bold text-center px-3 py-3 rounded-xl border border-champagne/40 bg-white focus:outline-none focus:border-rosecoral text-sm"
                    onkeydown="if(event.key==='Enter') App.handleManualJoin()" />
                  <button onclick="App.handleManualJoin()" class="px-5 py-3 rounded-xl bg-warmdark text-white font-bold text-sm hover:bg-rosecoral transition shrink-0">
                    加入
                  </button>
                </div>
              </div>

              <p class="mt-5 text-[11px] text-warmdark/45">
                大螢幕平板／電腦版請開啟 <a href="./index.html" class="underline hover:text-rosecoral">網頁大屏入口</a>（與 LINE 雙手機版平行運作）
              </p>
            </div>
          `;
          return;
        }

        app.innerHTML = `
          <div class="w-full max-w-3xl mx-auto text-center animate-pop">
            ${!isFb ? `
              <div class="mb-6 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm shadow-sm">
                <span>⚡ 目前為<b>本機體驗模式</b>（免 Firebase，可開多分頁實測）</span>
                <button onclick="document.getElementById('setup-modal').classList.remove('hidden')" class="underline font-bold text-rosecoral hover:opacity-80">查看 Firebase 連線教學</button>
              </div>
            ` : `
              <div class="mb-5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Firebase 即時同步已就緒
              </div>
            `}

            <div class="mb-8">
              <p class="font-serif italic text-champagne text-lg sm:text-xl tracking-wide mb-1">Sync Party Edition</p>
              <h1 class="text-3xl sm:text-5xl font-black text-warmdark tracking-tight mb-3">
                雙人默契大考驗 <span class="text-rosecoral">♥</span>
              </h1>
              <p class="text-sm sm:text-base text-warmdark/70 max-w-xl mx-auto leading-relaxed">
                不限對象、自由填寫稱號！免安裝掃碼即玩，支援<b>默契選擇題</b>、<b>了解度 PK（關於我的 5 題）</b>與<b>自由問答題</b>，最後一起刮開專屬驚喜彩蛋 ✨
              </p>
            </div>

            <!-- Three Mode Entry Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-8 text-left">
              <button onclick="App.createRoom('bigscreen')" class="group party-card rounded-3xl p-5 sm:p-6 hover:border-rosecoral/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-rosecoral to-pink-400 text-white text-2xl flex items-center justify-center shadow-md mb-3.5 group-hover:scale-105 transition">
                    📺
                  </div>
                  <div class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blush text-rosecoral mb-2">雙人・大屏 3 裝置</div>
                  <h2 class="text-lg font-black text-warmdark mb-1.5">大屏雙人默契派對</h2>
                  <p class="text-xs text-warmdark/70 leading-relaxed">
                    平板／電腦當主控大螢幕，兩位玩家用手機掃碼互出 5 題作答，最後刮開專屬驚喜！
                  </p>
                </div>
                <div class="mt-4 text-xs font-bold text-rosecoral flex items-center gap-1 group-hover:gap-2 transition-all">
                  建立大屏房間 <span>→</span>
                </div>
              </button>

              <button onclick="App.createRoom('two_phone')" class="group party-card rounded-3xl p-5 sm:p-6 hover:border-champagne hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-champagne to-amber-500 text-white text-2xl flex items-center justify-center shadow-md mb-3.5 group-hover:scale-105 transition">
                    📱
                  </div>
                  <div class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 mb-2">雙人・2 支手機即可</div>
                  <h2 class="text-lg font-black text-warmdark mb-1.5">雙手機直接玩</h2>
                  <p class="text-xs text-warmdark/70 leading-relaxed">
                    免大屏！你的手機擔任房主兼玩家 1，傳連結或掃碼邀對方隨時開局同步揭曉！
                  </p>
                </div>
                <div class="mt-4 text-xs font-bold text-amber-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                  開房並擔任玩家 1 <span>→</span>
                </div>
              </button>

              <button onclick="App.createRoom('party_quiz')" class="group party-card rounded-3xl p-5 sm:p-6 border-2 border-purple-200/80 hover:border-purple-400 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between bg-gradient-to-b from-white to-purple-50/40">
                <div>
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-rosecoral text-white text-2xl flex items-center justify-center shadow-md mb-3.5 group-hover:scale-105 transition">
                    🎉
                  </div>
                  <div class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 mb-2">多人同樂・1 人出題</div>
                  <h2 class="text-lg font-black text-warmdark mb-1.5">慶生／教師同樂會搶答</h2>
                  <p class="text-xs text-warmdark/70 leading-relaxed">
                    1 位主角／主持人出題（只需填正答，可自動生成干擾選項），不限人數掃碼搶答，即時顯示每人正確率排行榜！
                  </p>
                </div>
                <div class="mt-4 text-xs font-bold text-purple-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                  建立多人同樂會房間 <span>→</span>
                </div>
              </button>
            </div>

            <!-- Join by Room Code -->
            <div class="party-card rounded-2xl p-4 sm:p-5 max-w-md mx-auto">
              <p class="text-xs font-bold text-warmdark/65 mb-2.5">已經有房間代碼了？直接輸入加入：</p>
              <div class="flex gap-2">
                <input id="join-code-input" type="text" maxlength="6" placeholder="輸入 6 碼代碼（如 A7K9P2）"
                  class="flex-1 uppercase tracking-widest font-bold text-center px-4 py-3 rounded-xl border border-champagne/40 bg-white focus:outline-none focus:border-rosecoral text-sm"
                  onkeydown="if(event.key==='Enter') App.handleManualJoin()" />
                <button onclick="App.handleManualJoin()" class="px-5 py-3 rounded-xl bg-warmdark text-white font-bold text-sm hover:bg-rosecoral transition shrink-0">
                  加入房間
                </button>
              </div>
            </div>
          </div>
        `;
      },

      async createRoom(mode) {
        const roomId = generateRoomCode();
        const isTwoPhone = mode === "two_phone";
        const isParty = mode === "party_quiz";
        const preset = DEFAULT_PARTY_PROFILE;
        const liffHostName = (document.getElementById("liff-host-name")?.value || LiffBridge.profileName || "").trim();
        const p1InitialName = isTwoPhone && liffHostName ? liffHostName : preset.p1Name;

        const initialData = isParty
          ? {
              meta: {
                mode: "party_quiz",
                questionMode: "party_quiz",
                status: "LOBBY",
                createdAt: Date.now(),
                title: "慶生／同樂會默契大考驗",
                youtubeId: "",
                punishment: "最後一名負責幫大家拍大合照或表演一個小才藝！",
                questionSeconds: 30,
                currentQuestionIndex: 0,
                timerEndAt: 0,
                revealStep: "HIDDEN"
              },
              players: {
                _init: { dummy: true }
              },
              partyDrafts: Array.from({ length: 10 }, () => ({ text: "", answer: "", distractors: ["", "", ""] })),
              questions: [],
              answers: {},
              judgments: {},
              scratch: { revealed: false, photoBase64: "" }
            }
          : {
              meta: {
                mode,
                questionMode: "choice", // "choice" | "about_me" | "mixed" | "text"
                status: "LOBBY",
                createdAt: Date.now(),
                title: preset.title,
                youtubeId: "",
                punishment: preset.punishment,
                currentQuestionIndex: 0,
                timerEndAt: 0,
                revealStep: "HIDDEN"
              },
              players: {
                p1: { role: "p1", name: p1InitialName, joined: isTwoPhone, readyToPlay: false, questionCount: 0 },
                p2: { role: "p2", name: preset.p2Name, joined: false, readyToPlay: false, questionCount: 0 }
              },
              questions: [],
              answers: {},
              judgments: {},
              scratch: { revealed: false, photoBase64: "" }
            };

        await DB.setRoom(roomId, initialData);
        requestWakeLock();
        this.enterRoom(roomId, isTwoPhone ? "p1" : "host", true);
      },

      async handleManualJoin() {
        const code = (document.getElementById("join-code-input")?.value || "").trim().toUpperCase();
        if (code.length < 4) { UI.toast("請輸入完整的 6 碼房間代碼", "error"); return; }
        const room = await DB.getRoom(code);
        if (!room) { UI.toast(`找不到房間 ${code}，請確認代碼是否正確`, "error"); return; }
        this.renderJoinByUrl(code, room);
      },

      async renderJoinByUrl(roomId, preloadedRoom = null) {
        const room = preloadedRoom || (await DB.getRoom(roomId));
        const app = document.getElementById("app");
        document.getElementById("top-bar").classList.add("hidden");

        if (!room) {
          app.innerHTML = `
            <div class="party-card max-w-md mx-auto rounded-3xl p-8 text-center">
              <div class="text-5xl mb-3">🔍</div>
              <h2 class="text-xl font-black mb-2">找不到房間 ${escapeHtml(roomId)}</h2>
              <p class="text-sm text-warmdark/70 mb-6">房間可能已結束並清除，或連結代碼有誤。</p>
              <button onclick="App.leaveRoom()" class="w-full py-3 rounded-xl bg-rosecoral text-white font-bold">回到首頁</button>
            </div>
          `;
          return;
        }

        if (isPartyQuiz(room)) {
          const participants = getPartyParticipants(room);
          app.innerHTML = `
            <div class="party-card max-w-md mx-auto w-full rounded-3xl p-6 sm:p-8 text-center animate-pop">
              <div class="inline-block px-3.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold tracking-widest mb-3">
                🎉 多人同樂會・房間 ${escapeHtml(roomId)}
              </div>
              <h2 class="text-2xl font-black text-warmdark mb-1">${escapeHtml(room.meta?.title || "慶生／同樂會默契大考驗")}</h2>
              <p class="text-sm text-warmdark/65 mb-5">目前已有 <b>${participants.length}</b> 位玩家加入！輸入你的稱號馬上進場：</p>

              <div class="text-left mb-5">
                <label class="block text-xs font-bold text-warmdark/75 mb-1.5">🏷️ 你的稱號／暱稱（必填）</label>
                <input id="join-party-name" type="text" maxlength="16"
                  value="${escapeHtml(LiffBridge.profileName || '')}"
                  placeholder="例如：王老師、小明、壽星閨蜜…"
                  onkeydown="if(event.key==='Enter') App.joinPartyQuiz('${roomId}')"
                  class="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-sm font-bold text-warmdark focus:outline-none focus:border-purple-500" />
              </div>

              <button onclick="App.joinPartyQuiz('${roomId}')"
                class="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-rosecoral text-white font-black text-base shadow-lg hover:opacity-95 transition mb-4">
                🎉 加入同樂會搶答 →
              </button>

              <button onclick="App.leaveRoom()" class="text-xs text-warmdark/50 hover:text-rosecoral underline">返回首頁</button>
            </div>
          `;
          return;
        }

        const preset = getPreset(room);
        const p1 = room.players?.p1 || { name: preset.p1Name, joined: false };
        const p2 = room.players?.p2 || { name: preset.p2Name, joined: false };
        const isTwoPhone = room.meta?.mode === "two_phone";

        app.innerHTML = `
          <div class="party-card max-w-md mx-auto w-full rounded-3xl p-6 sm:p-8 text-center animate-pop">
            <div class="inline-block px-3.5 py-1 rounded-full bg-blush text-rosecoral text-xs font-bold tracking-widest mb-3">
              房間 ${escapeHtml(roomId)}
            </div>
            <h2 class="text-2xl font-black text-warmdark mb-1">${escapeHtml(room.meta?.title || preset.title)}</h2>
            <p class="text-sm text-warmdark/65 mb-5">
              ${isTwoPhone ? "房主已邀請你加入雙手機默契派對！輸入你的稱號即可進入：" : "先填寫你的稱號，再選擇玩家座位加入派對："}
            </p>

            <div class="text-left mb-5">
              <label class="block text-xs font-bold text-warmdark/75 mb-1.5">🏷️ 你的稱號／暱稱（可自由填寫）</label>
              <input id="join-custom-name" type="text" maxlength="16"
                value="${escapeHtml(LiffBridge.profileName || '')}"
                placeholder="例如：小明、寶貝、最佳拍檔…（留空沿用預設）"
                class="w-full px-4 py-3 rounded-xl border border-champagne/40 bg-white text-sm font-bold text-warmdark focus:outline-none focus:border-rosecoral" />
            </div>

            <div class="space-y-3 mb-6">
              ${!isTwoPhone ? `
                <button onclick="App.joinAsRole('${roomId}', 'p1')" class="w-full p-4 rounded-2xl border-2 ${p1.joined ? 'border-emerald-300 bg-emerald-50/50' : 'border-champagne/40 bg-white hover:border-rosecoral hover:bg-blush/40'} flex items-center justify-between transition">
                  <div class="flex items-center gap-3 text-left">
                    <span class="text-3xl">${preset.p1Emoji}</span>
                    <div>
                      <div class="font-bold text-warmdark">${escapeHtml(p1.name)}（玩家 1）</div>
                      <div class="text-xs text-warmdark/60">${p1.joined ? '已有人加入（點擊可重新連線接管）' : '尚未加入，點擊進入'}</div>
                    </div>
                  </div>
                  <span class="text-sm font-bold text-rosecoral">進入 →</span>
                </button>
              ` : ""}

              <button onclick="App.joinAsRole('${roomId}', 'p2')" class="w-full p-4 rounded-2xl border-2 ${p2.joined ? 'border-emerald-300 bg-emerald-50/50' : 'border-rosecoral/60 bg-blush/30 hover:bg-blush/70'} flex items-center justify-between transition">
                <div class="flex items-center gap-3 text-left">
                  <span class="text-3xl">${preset.p2Emoji}</span>
                  <div>
                    <div class="font-bold text-warmdark">${escapeHtml(p2.name)}（玩家 2）</div>
                    <div class="text-xs text-warmdark/60">${p2.joined ? '已有人加入（點擊可重新連線接管）' : '點擊以玩家 2 身分加入'}</div>
                  </div>
                </div>
                <span class="text-sm font-bold text-rosecoral">進入 →</span>
              </button>
            </div>

            <button onclick="App.leaveRoom()" class="text-xs text-warmdark/50 hover:text-rosecoral underline">返回首頁</button>
          </div>
        `;
      },

      async joinPartyQuiz(roomId) {
        const name = (document.getElementById("join-party-name")?.value || "").trim();
        if (!name) {
          UI.toast("請先輸入你的稱號／暱稱喔！", "error");
          document.getElementById("join-party-name")?.focus();
          return;
        }
        const pid = generateParticipantId();
        await DB.updatePath(roomId, `players/${pid}`, {
          role: pid,
          name,
          joined: true,
          joinedAt: Date.now()
        });
        SFX.submit();
        this.enterRoom(roomId, pid, false);
      },

      async joinAsRole(roomId, role) {
        const customName = (document.getElementById("join-custom-name")?.value || "").trim();
        const patch = { joined: true };
        if (customName) patch.name = customName;
        await DB.patchPath(roomId, `players/${role}`, patch);
        SFX.submit();
        this.enterRoom(roomId, role, false);
      },

      enterRoom(roomId, role, isHost) {
        State.roomId = roomId;
        State.role = role;
        State.isHost = isHost;
        State.lobbyView = "invite";
        State.renderedViewKey = "";
        State.revealedTriggered = false;
        this.saveSession();

        const url = new URL(window.location.href);
        url.searchParams.set("room", roomId);
        window.history.replaceState({}, "", url.toString());

        document.getElementById("top-bar").classList.remove("hidden");
        document.getElementById("top-room-badge").textContent = roomId;
        document.getElementById("music-bar").classList.toggle("hidden", !isHost);

        if (State.unsub) State.unsub();
        State.unsub = DB.subscribeRoom(roomId, (room) => this.onRoomUpdate(room));
      },

      /* -------------------------------------------------------------------
       * 核心即時同步分發器
       * ------------------------------------------------------------------- */
      onRoomUpdate(room) {
        if (!room) {
          UI.toast("此派對房間已結束並清除資料 💐");
          this.leaveRoom();
          return;
        }
        const prevRoom = State.room;
        State.room = room;

        const roleBadge = document.getElementById("top-role-badge");
        if (roleBadge) {
          if (State.role === "host") roleBadge.textContent = isPartyQuiz(room) ? "🎉 同樂會主控" : "📺 大屏主控";
          else if (isPartyQuiz(room)) roleBadge.textContent = `🙋 ${room.players?.[State.role]?.name || "玩家"}`;
          else if (State.role === "p1") roleBadge.textContent = `${State.isHost ? "👑 " : ""}${room.players?.p1?.name || "玩家 1"}`;
          else roleBadge.textContent = `${room.players?.p2?.name || "玩家 2"}`;
        }

        const status = room.meta?.status || "LOBBY";

        if (!isPartyQuiz(room) && prevRoom?.meta?.status === "ANSWERING" && status === "REVEAL") {
          SFX.celebrate();
          UI.showTransition("10 題作答完畢！", "深呼吸～準備揭曉你們的真實默契 ✨", 2200);
        }

        if (State.isHost) this.hostOrchestrate(room);

        switch (status) {
          case "LOBBY": this.renderLobby(room); break;
          case "CREATING": this.renderCreating(room); break;
          case "ANSWERING": this.renderAnswering(room); break;
          case "REVEAL": this.renderReveal(room); break;
          case "SUMMARY": this.renderSummary(room); break;
          case "SCRATCH": this.renderScratch(room); break;
        }
      },

      async hostOrchestrate(room) {
        const status = room.meta?.status;

        if (status === "CREATING") {
          const p1Ready = room.players?.p1?.readyToPlay;
          const p2Ready = room.players?.p2?.readyToPlay;
          if (p1Ready && p2Ready && (!room.questions || room.questions.length === 0)) {
            const isAboutMe = room.meta?.questionMode === "about_me";
            const d1 = room.players?.p1?.draftQuestions || [];
            const d2 = room.players?.p2?.draftQuestions || [];
            const choicePool = isAboutMe ? ALL_ABOUT_ME_CHOICE : ALL_CHOICE_QUESTIONS;
            const textPool = isAboutMe ? ALL_ABOUT_ME_TEXT : ALL_TEXT_QUESTIONS;

            const normalize = (item, author, fallbackIdx) => {
              const responder = author === "p1" ? "p2" : "p1";
              if (typeof item === "string") {
                return { author, responder, type: "text", text: item, correctAnswer: "" };
              }
              if (item && item.type === "choice") {
                const opts = (item.options || []).filter(Boolean);
                const ci = typeof item.correctIndex === "number" && opts[item.correctIndex] ? item.correctIndex : 0;
                const correctAnswer = item.correctAnswer || (isAboutMe ? (opts[ci] || "") : "");
                return {
                  author,
                  responder,
                  type: "choice",
                  text: item.text || choicePool[fallbackIdx % choicePool.length].text,
                  options: opts,
                  correctAnswer
                };
              }
              return {
                author,
                responder,
                type: "text",
                text: item?.text || textPool[fallbackIdx % textPool.length],
                correctAnswer: item?.correctAnswer || ""
              };
            };

            const rawMerged = [];
            for (let i = 0; i < 5; i++) {
              rawMerged.push(normalize(d1[i], "p1", i));
              rawMerged.push(normalize(d2[i], "p2", i + 5));
            }
            // 「關於我的 5 題」模式隨機混洗，讓兩邊題目完全交錯混合回答
            if (isAboutMe) {
              for (let i = rawMerged.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [rawMerged[i], rawMerged[j]] = [rawMerged[j], rawMerged[i]];
              }
            }
            const merged = rawMerged.map((q, idx) => ({ id: `q_${idx}`, ...q }));

            await DB.updatePath(State.roomId, "questions", merged);
            await DB.patchPath(State.roomId, "meta", {
              status: "ANSWERING",
              currentQuestionIndex: 0,
              timerEndAt: Date.now() + 60000
            });
          }
        }

        if (status === "ANSWERING") {
          const idx = room.meta?.currentQuestionIndex || 0;
          const q = room.questions?.[idx];
          const qId = `q_${idx}`;
          const ans = room.answers?.[qId];

          if (isPartyQuiz(room)) {
            const participants = getPartyParticipants(room);
            const allSubmitted = participants.length > 0 && participants.every(p => ans?.[p.id]?.submitted);
            if (allSubmitted && !State.autoAdvanceLock) {
              State.autoAdvanceLock = true;
              setTimeout(async () => {
                const latest = State.room;
                if (!latest || latest.meta?.status !== "ANSWERING" || latest.meta?.currentQuestionIndex !== idx) {
                  State.autoAdvanceLock = false;
                  return;
                }
                await DB.patchPath(State.roomId, "meta", { status: "REVEAL", revealStep: "JUDGED" });
                State.autoAdvanceLock = false;
              }, 1000);
            }
            return;
          }

          const isAboutMe = room.meta?.questionMode === "about_me";
          const responder = q?.responder || (q?.author === "p1" ? "p2" : "p1");
          const readyToAdvance = isAboutMe
            ? Boolean(ans?.[responder]?.submitted)
            : Boolean(ans?.p1?.submitted && ans?.p2?.submitted);

          if (readyToAdvance && !State.autoAdvanceLock) {
            State.autoAdvanceLock = true;
            setTimeout(async () => {
              const latest = State.room;
              if (!latest || latest.meta?.status !== "ANSWERING" || latest.meta?.currentQuestionIndex !== idx) {
                State.autoAdvanceLock = false;
                return;
              }
              await this.advanceFromAnswering(idx, latest.questions?.length || 10);
              State.autoAdvanceLock = false;
            }, 1300);
          }
        }
      },

      async advanceFromAnswering(currentIdx, totalQuestions) {
        if (isPartyQuiz(State.room)) {
          await DB.patchPath(State.roomId, "meta", { status: "REVEAL", revealStep: "JUDGED" });
          return;
        }
        if (currentIdx + 1 < totalQuestions) {
          await DB.patchPath(State.roomId, "meta", {
            currentQuestionIndex: currentIdx + 1,
            timerEndAt: Date.now() + 60000
          });
        } else {
          await DB.patchPath(State.roomId, "meta", {
            status: "REVEAL",
            currentQuestionIndex: 0,
            revealStep: "HIDDEN"
          });
        }
      },

      /* -------------------------------------------------------------------
       * 階段 1：大廳入口（invite）與 房主秘密設定頁（settings）分離
       * ------------------------------------------------------------------- */
      openLobbySettings() {
        if (!State.isHost || !State.room) return;
        SFX.tick();
        State.lobbyView = "settings";
        this.renderLobby(State.room);
        window.scrollTo({ top: 0, behavior: "smooth" });
      },

      async closeLobbySettings() {
        if (!State.isHost || !State.room) return;
        SFX.submit();
        clearTimeout(this.lobbySaveTimer);
        if (isPartyQuiz(State.room)) {
          await this.savePartySettingsNow();
          State.lobbyView = "invite";
          this.renderLobby(State.room);
          window.scrollTo({ top: 0, behavior: "smooth" });
          UI.toast("🔒 已隱藏題目與秘密設定，可放心讓大家掃碼加入！");
          return;
        }
        const titleEl = document.getElementById("lobby-title-input");
        if (titleEl && State.roomId) {
          const preset = getPreset(State.room);
          const title = titleEl.value.trim() || preset.title;
          const p1Name = document.getElementById("lobby-p1-name")?.value.trim() || preset.p1Name;
          const p2Name = document.getElementById("lobby-p2-name")?.value.trim() || preset.p2Name;
          const punishment = document.getElementById("lobby-punish-input")?.value.trim() || preset.punishment;
          const ytRaw = document.getElementById("lobby-yt-input")?.value.trim() || "";
          const ytId = MusicEngine.parseYouTubeId(ytRaw);
          await DB.patchPath(State.roomId, "meta", { title, punishment, youtubeId: ytId });
          await DB.updatePath(State.roomId, "players/p1/name", p1Name);
          await DB.updatePath(State.roomId, "players/p2/name", p2Name);
        }
        State.lobbyView = "invite";
        this.renderLobby(State.room);
        window.scrollTo({ top: 0, behavior: "smooth" });
        UI.toast("🔒 已隱藏秘密設定，可放心讓對方掃碼加入！");
      },

      renderLobby(room) {
        if (isPartyQuiz(room)) {
          this.renderPartyQuizLobby(room);
          return;
        }
        const hostSubView = State.lobbyView === "settings" ? "settings" : "invite";
        const viewKey = State.isHost ? `LOBBY_HOST_${hostSubView}` : "LOBBY_GUEST";
        const preset = getPreset(room);
        const p1 = room.players?.p1 || {};
        const p2 = room.players?.p2 || {};
        const bothJoined = Boolean(p1.joined && p2.joined);
        const joinedCount = (p1.joined ? 1 : 0) + (p2.joined ? 1 : 0);
        const inviteUrl = LiffBridge.getInviteUrl(State.roomId);
        const qMode = room.meta?.questionMode || "choice";
        const qModeLabel =
          qMode === "about_me" ? "🧠 了解度 PK（關於我的 5 題）" :
          qMode === "choice" ? "☑️ 默契選擇題" :
          qMode === "mixed" ? "🔀 混合自由選" : "✍️ 自由問答題";
        const hasSurprisePhoto = Boolean(State.localPhotoDataUrl || room.scratch?.photoBase64);
        const hasMusic = Boolean(room.meta?.youtubeId);

        if (State.renderedViewKey !== viewKey) {
          State.renderedViewKey = viewKey;
          const app = document.getElementById("app");

          if (!State.isHost) {
            app.innerHTML = `
              <div class="party-card max-w-md mx-auto w-full rounded-3xl p-7 text-center animate-pop">
                <div class="text-5xl mb-3">🥂</div>
                <div id="guest-lobby-mode" class="inline-block px-3 py-1 rounded-full bg-blush text-rosecoral text-xs font-bold mb-2">${qModeLabel}</div>
                <h2 id="guest-lobby-title" class="text-2xl font-black text-warmdark mb-1">${escapeHtml(room.meta?.title)}</h2>
                <p class="text-sm text-warmdark/65 mb-6">已成功連線！等待房主準備完成並開始派對…</p>
                <div id="guest-lobby-players" class="grid grid-cols-2 gap-3 mb-6"></div>
                <div id="guest-lobby-tip" class="p-4 rounded-2xl bg-blush/60 text-xs text-warmdark/75 leading-relaxed">
                  ${qMode === "about_me"
                    ? "🧠 等等雙方會各自提出 <b>5 個關於自己的問題</b>並設定答案，接著混合輪流作答，看看誰更了解對方！"
                    : "💡 等等會先各自秘密出 5 題（支援<b>默契選擇題</b>與<b>自由問答題</b>），想不出題目也能一鍵從內建題庫抽題喔！"}
                </div>
              </div>
            `;
          } else if (hostSubView === "invite") {
            // ===== 獨立頁面 1：純淨邀請入口頁（無任何設定與劇透） =====
            const isTwoPhone = room.meta?.mode === "two_phone";
            app.innerHTML = `
              <div class="w-full max-w-xl mx-auto animate-pop">
                <div class="text-center mb-5">
                  <div class="inline-flex flex-wrap items-center justify-center gap-2 mb-2">
                    <span class="inline-block px-3 py-1 rounded-full bg-blush text-rosecoral text-xs font-bold">
                      ${isTwoPhone ? "📱 雙手機極簡模式（你是房主兼玩家 1）" : "📺 大屏派對模式（主控端）"}
                    </span>
                  </div>
                  <h1 id="invite-party-title" class="text-2xl sm:text-4xl font-black text-warmdark">${escapeHtml(room.meta?.title || preset.title)}</h1>
                  <p class="text-xs sm:text-sm text-warmdark/60 mt-1.5">邀請入口畫面（已隱藏所有秘密設定與驚喜底圖）</p>
                </div>

                <div class="party-card rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center">
                  <p class="text-xs font-bold text-warmdark/60 mb-1">房間代碼</p>
                  <div class="text-4xl sm:text-5xl font-black tracking-[0.22em] text-rosecoral mb-4">${State.roomId}</div>

                  <div class="bg-white p-4 rounded-2xl border border-champagne/30 inline-block shadow-sm mb-3">
                    <div id="lobby-qrcode"></div>
                  </div>
                  <p class="text-xs sm:text-sm text-warmdark/65 mb-4">
                    ${isTwoPhone ? "請夥伴掃描 QR Code，或直接複製連結用 LINE 傳送" : "請兩位玩家用手機掃描 QR Code 加入派對"}
                  </p>

                  ${LiffBridge.isLiffEntry() ? `
                    <button onclick="LiffBridge.shareInvite('${State.roomId}', State.room?.meta?.title)"
                      class="w-full max-w-xs py-3 px-4 rounded-xl bg-[#06C755] text-white font-black text-sm hover:opacity-95 transition shadow-md mb-2.5">
                      💚 用 LINE 傳送邀請卡片給好友
                    </button>
                  ` : ""}

                  <button onclick="App.copyInviteLink()" class="w-full max-w-xs py-2.5 px-4 rounded-xl bg-blush text-rosecoral font-bold text-sm hover:bg-rosecoral hover:text-white transition mb-5">
                    🔗 複製邀請連結
                  </button>

                  <!-- Spoiler-free status badges -->
                  <div id="invite-status-pills" class="flex flex-wrap items-center justify-center gap-2 mb-5"></div>

                  <!-- Players Join Status -->
                  <div id="host-lobby-players" class="w-full grid grid-cols-2 gap-3 mb-5"></div>

                  <button id="btn-start-creating" onclick="App.startCreating()" disabled
                    class="w-full py-4 rounded-2xl font-black text-base shadow-lg transition disabled:opacity-45 disabled:cursor-not-allowed bg-gradient-to-r from-rosecoral to-pink-500 text-white hover:opacity-95">
                    等待雙方加入中…
                  </button>

                  ${!DB.isFirebase() ? `
                    <a href="${inviteUrl}" target="_blank" class="mt-3 inline-block text-xs text-rosecoral underline font-medium">
                      ⚡ 本機測試：點此開新分頁模擬夥伴加入
                    </a>
                  ` : ""}

                  <!-- Separated Settings Page Entry -->
                  <div class="w-full mt-5 pt-4 border-t border-champagne/25 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <span class="text-[11px] text-warmdark/55">想偷放驚喜照片、音樂或修改小約定？</span>
                    <button onclick="App.openLobbySettings()"
                      class="w-full sm:w-auto px-4 py-2 rounded-xl border border-champagne/50 bg-white hover:border-rosecoral hover:text-rosecoral text-xs font-bold text-warmdark transition flex items-center justify-center gap-1.5">
                      ⚙️ 進入房主秘密設定頁
                    </button>
                  </div>
                </div>
              </div>
            `;

            const qrContainer = document.getElementById("lobby-qrcode");
            if (qrContainer && typeof QRCode !== "undefined") {
              new QRCode(qrContainer, {
                text: inviteUrl,
                width: 180,
                height: 180,
                colorDark: "#2D2424",
                colorLight: "#FFFFFF",
                correctLevel: QRCode.CorrectLevel.M
              });
            }
          } else {
            // ===== 獨立頁面 2：房主秘密設定頁（完全與入口分開，保護驚喜） =====
            const isTwoPhone = room.meta?.mode === "two_phone";
            app.innerHTML = `
              <div class="w-full max-w-2xl mx-auto animate-pop">
                <!-- Privacy Banner & Header -->
                <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <button onclick="App.closeLobbySettings()"
                    class="px-3.5 py-2 rounded-xl bg-white border border-champagne/40 text-xs font-bold text-warmdark hover:border-rosecoral hover:text-rosecoral transition">
                    ← 返回邀請入口
                  </button>
                  <span id="settings-join-status" class="px-3 py-1 rounded-full bg-blush text-rosecoral text-xs font-bold">
                    目前連線：${joinedCount} / 2 人
                  </span>
                </div>

                <div class="mb-5 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-left">
                  <span class="text-2xl leading-none">🤫</span>
                  <div>
                    <div class="text-sm font-black text-amber-900">房主秘密設定頁面（防劇透模式）</div>
                    <p class="text-xs text-amber-800/85 mt-0.5 leading-relaxed">
                      請趁對方沒看螢幕時設定驚喜照片、小約定與背景音樂。完成後點擊「返回邀請入口」，所有秘密內容都會隱藏，讓對方掃碼時保有滿滿驚喜！
                    </p>
                  </div>
                </div>

                <div class="party-card rounded-3xl p-6 sm:p-7 space-y-5">
                  <!-- Question Type Mode Picker -->
                  <div>
                    <label class="block text-sm font-bold text-warmdark mb-2">📝 選擇遊玩題組與題型</label>
                    <div id="qmode-pills" class="grid grid-cols-2 gap-2">
                      <button type="button" data-qmode="about_me" onclick="App.setQuestionMode('about_me')" class="px-3 py-2.5 rounded-xl border text-xs font-bold transition text-left">
                        <div>🧠 了解度 PK（關於我的 5 題）</div>
                        <div class="text-[10px] opacity-75 font-normal mt-0.5">各出 5 題考對方，混合回答比誰更懂對方</div>
                      </button>
                      <button type="button" data-qmode="choice" onclick="App.setQuestionMode('choice')" class="px-3 py-2.5 rounded-xl border text-xs font-bold transition text-left">
                        <div>☑️ 默契選擇題</div>
                        <div class="text-[10px] opacity-75 font-normal mt-0.5">雙方同選一題，選一樣直接判答對</div>
                      </button>
                      <button type="button" data-qmode="mixed" onclick="App.setQuestionMode('mixed')" class="px-3 py-2.5 rounded-xl border text-xs font-bold transition text-left">
                        <div>🔀 混合自由選</div>
                        <div class="text-[10px] opacity-75 font-normal mt-0.5">選擇題與問答題自由搭配</div>
                      </button>
                      <button type="button" data-qmode="text" onclick="App.setQuestionMode('text')" class="px-3 py-2.5 rounded-xl border text-xs font-bold transition text-left">
                        <div>✍️ 自由問答題</div>
                        <div class="text-[10px] opacity-75 font-normal mt-0.5">純文字自由作答、翻牌吐槽判定</div>
                      </button>
                    </div>
                  </div>

                  <!-- Surprise Photo Upload -->
                  <div class="p-4 rounded-2xl bg-blush/35 border border-rosecoral/20">
                    <div class="flex items-center justify-between mb-2">
                      <label class="block text-sm font-bold text-warmdark">🎁 上傳終極驚喜照片（刮刮樂底圖）</label>
                      ${State.localPhotoDataUrl ? `
                        <button type="button" onclick="App.clearSurprisePhoto()" class="text-[11px] text-rosecoral underline hover:opacity-80 font-bold">
                          移除照片
                        </button>
                      ` : ""}
                    </div>
                    <div class="flex items-center gap-4">
                      <div id="photo-preview-box" class="w-16 h-16 rounded-2xl bg-white border border-champagne/40 overflow-hidden shrink-0 flex items-center justify-center text-2xl">
                        ${State.localPhotoDataUrl ? `<img src="${State.localPhotoDataUrl}" class="w-full h-full object-cover" />` : "🖼️"}
                      </div>
                      <div class="flex-1">
                        <input id="photo-file-input" type="file" accept="image/*" onchange="App.handlePhotoUpload(event)"
                          class="block w-full text-xs text-warmdark/70 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-rosecoral/10 file:text-rosecoral hover:file:bg-rosecoral/20 cursor-pointer" />
                        <p class="text-[11px] text-warmdark/60 mt-1">
                          照片會自動壓縮並僅於刮開揭曉後提供手機端下載（結束房間即清除）；未上傳將使用內建插畫。
                        </p>
                        <label class="mt-1.5 inline-flex items-center gap-1.5 text-xs text-warmdark/80 cursor-pointer">
                          <input id="chk-sync-photo" type="checkbox" ${State.syncPhotoToGuest ? "checked" : ""} onchange="App.toggleSyncPhoto(this.checked)" class="accent-rosecoral rounded" />
                          <span>允許手機端在揭曉後瀏覽並下載拍立得（結束房間即清除）</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <!-- Background Music -->
                  <div>
                    <label class="block text-sm font-bold text-warmdark mb-1.5">🎵 背景音樂（YouTube 連結，選填）</label>
                    <div class="flex gap-2 mb-1.5">
                      <input id="lobby-yt-input" type="text" placeholder="貼上 YouTube / Shorts / YT Music 網址"
                        value="${room.meta?.youtubeId ? `https://youtu.be/${room.meta.youtubeId}` : ''}"
                        oninput="App.saveLobbyMetaDebounced()"
                        class="flex-1 px-3 py-2 rounded-xl border border-champagne/40 bg-white text-xs sm:text-sm focus:outline-none focus:border-rosecoral" />
                      <button onclick="App.testLobbyMusic()" class="px-3 py-2 rounded-xl bg-champagne/20 text-warmdark font-bold text-xs hover:bg-champagne/35 transition shrink-0">
                        ▶ 試播
                      </button>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                      <button onclick="UI.fillPresetMusic('lobby-yt-input', 0)" class="text-[11px] px-2.5 py-1 rounded-full bg-blush text-rosecoral hover:bg-rosecoral hover:text-white transition">🎹 浪漫鋼琴</button>
                      <button onclick="UI.fillPresetMusic('lobby-yt-input', 1)" class="text-[11px] px-2.5 py-1 rounded-full bg-blush text-rosecoral hover:bg-rosecoral hover:text-white transition">☕ 爵士微醺</button>
                      <button onclick="UI.fillPresetMusic('lobby-yt-input', 2)" class="text-[11px] px-2.5 py-1 rounded-full bg-blush text-rosecoral hover:bg-rosecoral hover:text-white transition">🌙 溫馨弦樂</button>
                    </div>
                  </div>

                  <!-- Party Details -->
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-bold text-warmdark/75 mb-1">派對標題</label>
                      <input id="lobby-title-input" type="text" value="${escapeHtml(room.meta?.title || preset.title)}" oninput="App.saveLobbyMetaDebounced()"
                        class="w-full px-3 py-2 rounded-xl border border-champagne/40 bg-white text-sm focus:outline-none focus:border-rosecoral" />
                    </div>
                    <div>
                      <label class="block text-xs font-bold text-warmdark/75 mb-1">玩家 1 稱號／暱稱</label>
                      <input id="lobby-p1-name" type="text" placeholder="自由輸入稱號" value="${escapeHtml(p1.name || preset.p1Name)}" oninput="App.saveLobbyMetaDebounced()"
                        class="w-full px-3 py-2 rounded-xl border border-champagne/40 bg-white text-sm focus:outline-none focus:border-rosecoral" />
                    </div>
                    <div>
                      <label class="block text-xs font-bold text-warmdark/75 mb-1">玩家 2 稱號／暱稱</label>
                      <input id="lobby-p2-name" type="text" placeholder="自由輸入稱號" value="${escapeHtml(p2.name || preset.p2Name)}" oninput="App.saveLobbyMetaDebounced()"
                        class="w-full px-3 py-2 rounded-xl border border-champagne/40 bg-white text-sm focus:outline-none focus:border-rosecoral" />
                    </div>
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-bold text-warmdark/75 mb-1">🤫 默契未達標的小約定／小懲罰（入口頁會隱藏）</label>
                      <input id="lobby-punish-input" type="text" value="${escapeHtml(room.meta?.punishment || preset.punishment)}" oninput="App.saveLobbyMetaDebounced()"
                        class="w-full px-3 py-2 rounded-xl border border-champagne/40 bg-white text-sm focus:outline-none focus:border-rosecoral" />
                    </div>
                  </div>

                  <button onclick="App.closeLobbySettings()"
                    class="w-full py-3.5 rounded-2xl font-black text-base shadow-lg bg-gradient-to-r from-rosecoral to-pink-500 text-white hover:opacity-95 transition">
                    🔒 完成設定，前往邀請入口（隱藏驚喜） →
                  </button>
                </div>
              </div>
            `;
          }
        }

        // Update active pills styling (when on settings page)
        document.querySelectorAll("#qmode-pills button").forEach(btn => {
          const active = btn.dataset.qmode === qMode;
          btn.className = `px-3 py-2.5 rounded-xl border text-xs font-bold transition text-left ${active ? "bg-rosecoral text-white border-rosecoral shadow-sm" : "bg-white border-champagne/35 text-warmdark/80 hover:border-rosecoral"
            }`;
        });

        const settingsJoinBadge = document.getElementById("settings-join-status");
        if (settingsJoinBadge) {
          settingsJoinBadge.textContent = bothJoined ? "✅ 雙方皆已加入（2 / 2 人）" : `目前連線：${joinedCount} / 2 人`;
        }

        const inviteTitle = document.getElementById("invite-party-title");
        if (inviteTitle) inviteTitle.textContent = room.meta?.title || preset.title;
        const invitePills = document.getElementById("invite-status-pills");
        if (invitePills) {
          invitePills.innerHTML = `
            <span class="px-2.5 py-1 rounded-full bg-cream border border-champagne/35 text-[11px] font-bold text-warmdark/75">${qModeLabel}</span>
            ${hasSurprisePhoto ? `<span class="px-2.5 py-1 rounded-full bg-rose-50 border border-rosecoral/30 text-[11px] font-bold text-rosecoral">🎁 專屬驚喜彩蛋已封存</span>` : ""}
            ${hasMusic ? `<span class="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800">🎵 背景音樂已就緒</span>` : ""}
          `;
        }

        const playerCardsHtml = `
          <div class="p-3 rounded-2xl border ${p1.joined ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-200'}">
            <div class="text-xl mb-0.5">${preset.p1Emoji}</div>
            <div class="font-bold text-sm text-warmdark truncate">${escapeHtml(p1.name || preset.p1Name)}</div>
            <div class="text-[11px] font-medium ${p1.joined ? 'text-emerald-600' : 'text-gray-400'}">${p1.joined ? '✅ 已加入' : '等待掃碼…'}</div>
          </div>
          <div class="p-3 rounded-2xl border ${p2.joined ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-200'}">
            <div class="text-xl mb-0.5">${preset.p2Emoji}</div>
            <div class="font-bold text-sm text-warmdark truncate">${escapeHtml(p2.name || preset.p2Name)}</div>
            <div class="text-[11px] font-medium ${p2.joined ? 'text-emerald-600' : 'text-gray-400'}">${p2.joined ? '✅ 已加入' : '等待掃碼…'}</div>
          </div>
        `;

        const hostPlayers = document.getElementById("host-lobby-players");
        if (hostPlayers) hostPlayers.innerHTML = playerCardsHtml;
        const guestPlayers = document.getElementById("guest-lobby-players");
        if (guestPlayers) guestPlayers.innerHTML = playerCardsHtml;
        const guestTitle = document.getElementById("guest-lobby-title");
        if (guestTitle) guestTitle.textContent = room.meta?.title || preset.title;
        const guestMode = document.getElementById("guest-lobby-mode");
        if (guestMode) guestMode.textContent = qModeLabel;
        const guestTip = document.getElementById("guest-lobby-tip");
        if (guestTip) {
          guestTip.innerHTML = qMode === "about_me"
            ? "🧠 等等雙方會各自提出 <b>5 個關於自己的問題</b>並設定答案，接著混合輪流作答，看看誰更了解對方！"
            : "💡 等等會先各自秘密出 5 題（支援<b>默契選擇題</b>與<b>自由問答題</b>），想不出題目也能一鍵從內建題庫抽題喔！";
        }

        const startBtn = document.getElementById("btn-start-creating");
        if (startBtn) {
          startBtn.disabled = !bothJoined;
          startBtn.textContent = bothJoined ? (qMode === "about_me" ? "🧠 開始出「關於我的 5 題」" : "✨ 開始秘密出題") : "等待雙方加入中…";
        }
      },

      /* -------------------------------------------------------------------
       * 多人同樂會／慶生派對模式：大廳入口 ＋ 獨立秘密出題設定頁
       * ------------------------------------------------------------------- */
      renderPartyQuizLobby(room) {
        const hostSubView = State.lobbyView === "settings" ? "settings" : "invite";
        const viewKey = State.isHost ? `PARTY_LOBBY_HOST_${hostSubView}` : "PARTY_LOBBY_GUEST";
        const participants = getPartyParticipants(room);
        const drafts = Array.isArray(room.partyDrafts) && room.partyDrafts.length > 0
          ? room.partyDrafts
          : [{ text: "", answer: "", distractors: ["", "", ""] }];
        const validQCount = drafts.filter(d => d && d.text?.trim() && d.answer?.trim()).length;
        const inviteUrl = LiffBridge.getInviteUrl(State.roomId);
        const hasSurprisePhoto = Boolean(State.localPhotoDataUrl || room.scratch?.photoBase64);
        const hasMusic = Boolean(room.meta?.youtubeId);
        const qSec = room.meta?.questionSeconds || 30;

        if (State.renderedViewKey !== viewKey) {
          State.renderedViewKey = viewKey;
          const app = document.getElementById("app");

          if (!State.isHost) {
            app.innerHTML = `
              <div class="party-card max-w-md mx-auto w-full rounded-3xl p-7 text-center animate-pop">
                <div class="text-5xl mb-3">🎉</div>
                <div class="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold mb-2">多人同樂會搶答</div>
                <h2 id="party-guest-title" class="text-2xl font-black text-warmdark mb-1">${escapeHtml(room.meta?.title || "慶生／同樂會默契大考驗")}</h2>
                <p class="text-sm text-warmdark/65 mb-5">已成功進場！等待主持人準備完成並開始搶答…</p>
                <div id="party-guest-list" class="flex flex-wrap justify-center gap-2 mb-5"></div>
                <div class="p-4 rounded-2xl bg-purple-50 text-xs text-purple-900/80 leading-relaxed">
                  💡 等等會依序出現選擇題，答對越多題正確率越高，最後會公布全場排行榜喔！
                </div>
              </div>
            `;
          } else if (hostSubView === "invite") {
            app.innerHTML = `
              <div class="w-full max-w-2xl mx-auto animate-pop">
                <div class="text-center mb-5">
                  <span class="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold mb-2">
                    🎉 多人同樂會／慶生派對（1 人出題・多人搶答）
                  </span>
                  <h1 id="party-invite-title" class="text-2xl sm:text-4xl font-black text-warmdark">${escapeHtml(room.meta?.title || "慶生／同樂會默契大考驗")}</h1>
                  <p class="text-xs sm:text-sm text-warmdark/60 mt-1">純淨邀請入口（所有題目與答案皆已隱藏）</p>
                </div>

                <div class="party-card rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center">
                  <p class="text-xs font-bold text-warmdark/60 mb-1">房間代碼</p>
                  <div class="text-4xl sm:text-5xl font-black tracking-[0.22em] text-purple-600 mb-4">${State.roomId}</div>

                  <div class="bg-white p-4 rounded-2xl border border-champagne/30 inline-block shadow-sm mb-3">
                    <div id="lobby-qrcode"></div>
                  </div>
                  <p class="text-xs sm:text-sm text-warmdark/65 mb-4">請現場所有玩家用手機掃描 QR Code 或輸入代碼加入</p>

                  <button onclick="App.copyInviteLink()" class="w-full max-w-xs py-2.5 px-4 rounded-xl bg-blush text-rosecoral font-bold text-sm hover:bg-rosecoral hover:text-white transition mb-5">
                    🔗 複製邀請連結
                  </button>

                  <!-- Status Pills (Spoiler-Free) -->
                  <div id="party-status-pills" class="flex flex-wrap items-center justify-center gap-2 mb-5"></div>

                  <!-- Joined Participants Chips -->
                  <div class="w-full bg-cream/80 border border-champagne/30 rounded-2xl p-4 mb-5">
                    <div id="party-count-label" class="text-xs font-black text-warmdark/70 mb-2.5">目前加入玩家（${participants.length} 人）</div>
                    <div id="party-host-list" class="flex flex-wrap justify-center gap-2 max-h-36 overflow-y-auto"></div>
                  </div>

                  <button id="btn-start-party" onclick="App.startPartyQuiz()" disabled
                    class="w-full py-4 rounded-2xl font-black text-base shadow-lg transition disabled:opacity-45 disabled:cursor-not-allowed bg-gradient-to-r from-purple-500 to-rosecoral text-white hover:opacity-95">
                    請先出題並等待玩家加入…
                  </button>

                  ${!DB.isFirebase() ? `
                    <a href="${inviteUrl}" target="_blank" class="mt-3 inline-block text-xs text-rosecoral underline font-medium">
                      ⚡ 本機測試：點此開新分頁模擬玩家加入
                    </a>
                  ` : ""}

                  <div class="w-full mt-5 pt-4 border-t border-champagne/25 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <span class="text-[11px] text-warmdark/55">出題、設定驚喜照片或調整每題秒數：</span>
                    <button onclick="App.openLobbySettings()"
                      class="w-full sm:w-auto px-4 py-2.5 rounded-xl border-2 border-purple-300 bg-purple-50 hover:bg-purple-600 hover:text-white text-xs font-black text-purple-700 transition">
                      ⚙️ 進入房主秘密出題與設定頁
                    </button>
                  </div>
                </div>
              </div>
            `;

            const qrContainer = document.getElementById("lobby-qrcode");
            if (qrContainer && typeof QRCode !== "undefined") {
              new QRCode(qrContainer, {
                text: inviteUrl,
                width: 180,
                height: 180,
                colorDark: "#2D2424",
                colorLight: "#FFFFFF",
                correctLevel: QRCode.CorrectLevel.M
              });
            }
          } else {
            // ===== 多人同樂會：房主秘密設定與快速出題頁 =====
            app.innerHTML = `
              <div class="w-full max-w-2xl mx-auto animate-pop pb-24">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <button onclick="App.closeLobbySettings()"
                    class="px-3.5 py-2 rounded-xl bg-white border border-champagne/40 text-xs font-bold text-warmdark hover:border-rosecoral hover:text-rosecoral transition">
                    ← 返回邀請入口
                  </button>
                  <span id="party-settings-count" class="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold">
                    目前進場：${participants.length} 位玩家
                  </span>
                </div>

                <div class="mb-5 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-left">
                  <span class="text-2xl leading-none">🤫</span>
                  <div>
                    <div class="text-sm font-black text-amber-900">房主秘密出題與設定頁（防劇透模式）</div>
                    <p class="text-xs text-amber-800/85 mt-0.5 leading-relaxed">
                      只需填寫<b>題目＋正確答案</b>，點一下「✨ 自動生成干擾選項」（或直接留空，開始時自動補齊並打亂 A/B/C/D），超快完成出題！
                    </p>
                  </div>
                </div>

                <!-- Party Meta Settings -->
                <div class="party-card rounded-3xl p-5 sm:p-6 space-y-4 mb-5">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-bold text-warmdark/75 mb-1">🎉 同樂會／慶生標題</label>
                      <input id="party-title-input" type="text" value="${escapeHtml(room.meta?.title || "慶生／同樂會默契大考驗")}"
                        oninput="App.savePartySettingsDebounced()"
                        class="w-full px-3 py-2 rounded-xl border border-champagne/40 bg-white text-sm font-bold focus:outline-none focus:border-purple-500" />
                    </div>
                    <div class="sm:col-span-2">
                      <label class="block text-xs font-bold text-warmdark/75 mb-1">⏱️ 每題作答秒數</label>
                      <div id="party-sec-pills" class="grid grid-cols-4 gap-2">
                        ${[15, 30, 45, 60].map(sec => `
                          <button type="button" data-sec="${sec}" onclick="App.setPartySeconds(${sec})"
                            class="py-2 rounded-xl border text-xs font-bold transition ${qSec === sec ? 'bg-purple-600 text-white border-purple-600' : 'bg-white border-champagne/35 text-warmdark/80'}">
                            ${sec} 秒
                          </button>
                        `).join("")}
                      </div>
                    </div>
                  </div>

                  <!-- Surprise Photo Upload -->
                  <div class="p-3.5 rounded-2xl bg-blush/35 border border-rosecoral/20">
                    <div class="flex items-center justify-between mb-2">
                      <label class="block text-xs font-bold text-warmdark">🎁 終極驚喜合照／彩蛋底圖（選填，揭曉後大家手機都可下載）</label>
                      ${State.localPhotoDataUrl ? `
                        <button type="button" onclick="App.clearSurprisePhoto()" class="text-[11px] text-rosecoral underline font-bold">移除照片</button>
                      ` : ""}
                    </div>
                    <div class="flex items-center gap-3">
                      <div id="photo-preview-box" class="w-14 h-14 rounded-xl bg-white border border-champagne/40 overflow-hidden shrink-0 flex items-center justify-center text-xl">
                        ${State.localPhotoDataUrl ? `<img src="${State.localPhotoDataUrl}" class="w-full h-full object-cover" />` : "🖼️"}
                      </div>
                      <div class="flex-1">
                        <input id="photo-file-input" type="file" accept="image/*" onchange="App.handlePhotoUpload(event)"
                          class="block w-full text-xs text-warmdark/70 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-rosecoral/10 file:text-rosecoral cursor-pointer" />
                      </div>
                    </div>
                  </div>

                  <!-- Background Music -->
                  <div>
                    <label class="block text-xs font-bold text-warmdark/75 mb-1">🎵 背景音樂（YouTube 連結，選填）</label>
                    <div class="flex gap-2">
                      <input id="lobby-yt-input" type="text" placeholder="貼上 YouTube 網址"
                        value="${room.meta?.youtubeId ? `https://youtu.be/${room.meta.youtubeId}` : ''}"
                        oninput="App.savePartySettingsDebounced()"
                        class="flex-1 px-3 py-2 rounded-xl border border-champagne/40 bg-white text-xs focus:outline-none focus:border-purple-500" />
                      <button onclick="App.testLobbyMusic()" class="px-3 py-2 rounded-xl bg-champagne/20 text-warmdark font-bold text-xs shrink-0">▶ 試播</button>
                    </div>
                  </div>
                </div>

                <!-- Fast Question List Editor -->
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h2 class="text-base font-black text-warmdark">📝 出題區（目前 ${drafts.length} 題，最多 15 題）</h2>
                  <div class="flex gap-2">
                    <button type="button" onclick="App.quickFillPartyQuestions()"
                      class="text-xs px-3 py-1.5 rounded-full bg-white border border-purple-300 text-purple-700 font-bold hover:bg-purple-50 transition">
                      ✨ 懶人補滿空白題
                    </button>
                    ${drafts.length < 15 ? `
                      <button type="button" onclick="App.addPartyQuestionSlot()"
                        class="text-xs px-3 py-1.5 rounded-full bg-purple-600 text-white font-bold hover:opacity-90 transition">
                        ➕ 新增一題
                      </button>
                    ` : ""}
                  </div>
                </div>

                <div id="party-drafts-list" class="space-y-4">
                  ${drafts.map((d, i) => {
                    const dist = Array.isArray(d?.distractors) ? d.distractors : ["", "", ""];
                    return `
                      <div class="party-card rounded-2xl p-4">
                        <div class="flex items-center justify-between gap-2 mb-2">
                          <span class="text-xs font-black text-purple-700">第 ${i + 1} 題</span>
                          <div class="flex gap-1.5">
                            <button type="button" onclick="App.randomFillPartyQuestion(${i})"
                              class="text-[11px] px-2.5 py-1 rounded-lg bg-blush text-rosecoral font-bold hover:bg-rosecoral hover:text-white transition">
                              🎲 抽一題靈感
                            </button>
                            ${drafts.length > 1 ? `
                              <button type="button" onclick="App.removePartyQuestionSlot(${i})"
                                class="text-[11px] px-2 py-1 rounded-lg bg-gray-100 text-gray-500 hover:bg-red-100 hover:text-red-600 transition">
                                刪除
                              </button>
                            ` : ""}
                          </div>
                        </div>

                        <textarea id="pq-text-${i}" rows="2" placeholder="輸入題目，例如：今天壽星最愛喝的手搖飲是？"
                          oninput="App.savePartySettingsDebounced()"
                          class="w-full px-3 py-2 rounded-xl border border-champagne/35 bg-white text-sm focus:outline-none focus:border-purple-500 resize-none mb-2.5">${escapeHtml(d?.text || "")}</textarea>

                        <div class="flex flex-col sm:flex-row gap-2 mb-2.5">
                          <div class="flex-1">
                            <label class="block text-[11px] font-bold text-emerald-700 mb-1">✅ 正確答案（必填）</label>
                            <input id="pq-ans-${i}" type="text" value="${escapeHtml(d?.answer || "")}" placeholder="只填正答也可以！"
                              oninput="App.savePartySettingsDebounced()"
                              class="w-full px-3 py-2 rounded-xl border-2 border-emerald-300 bg-emerald-50/40 text-sm font-bold text-warmdark focus:outline-none focus:border-emerald-500" />
                          </div>
                          <div class="flex items-end">
                            <button type="button" id="btn-pq-ai-${i}" onclick="App.autoGenPartyDistractors(${i})"
                              class="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-rosecoral text-white font-bold text-xs shadow hover:opacity-95 transition whitespace-nowrap disabled:opacity-60">
                              🤖 Gemini AI 生成干擾選項
                            </button>
                          </div>
                        </div>

                        <div class="text-[11px] text-warmdark/55 mb-1">干擾選項（選填，留空將在開始時自動生成並打亂順序）：</div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                          ${[0, 1, 2].map(di => `
                            <input id="pq-dist-${i}-${di}" type="text" value="${escapeHtml(dist[di] || "")}"
                              placeholder="干擾選項 ${di + 1}（可留空自動生成）"
                              oninput="App.savePartySettingsDebounced()"
                              class="px-2.5 py-1.5 rounded-lg border border-champagne/35 bg-white text-xs focus:outline-none focus:border-purple-400" />
                          `).join("")}
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>

                <!-- Sticky Bottom Save Button -->
                <div class="fixed bottom-0 left-0 right-0 bg-cream/95 backdrop-blur-md border-t border-champagne/25 p-4 z-30">
                  <div class="max-w-2xl mx-auto">
                    <button onclick="App.closeLobbySettings()"
                      class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-rosecoral text-white font-black text-base shadow-lg hover:opacity-95 transition">
                      🔒 完成設定與出題，前往邀請入口 →
                    </button>
                  </div>
                </div>
              </div>
            `;
          }
        }

        // Dynamic updates
        const chipsHtml = participants.length > 0
          ? participants.map(p => `<span class="px-3 py-1 rounded-full bg-white border border-purple-200 text-warmdark font-bold text-xs shadow-sm">🙋 ${escapeHtml(p.name)}</span>`).join("")
          : `<span class="text-xs text-warmdark/45">還沒有玩家加入，快掃上方 QR Code 吧！</span>`;

        const hostList = document.getElementById("party-host-list");
        if (hostList) hostList.innerHTML = chipsHtml;
        const guestList = document.getElementById("party-guest-list");
        if (guestList) guestList.innerHTML = chipsHtml;
        const countLabel = document.getElementById("party-count-label");
        if (countLabel) countLabel.textContent = `目前加入玩家（${participants.length} 人）`;
        const settingsCount = document.getElementById("party-settings-count");
        if (settingsCount) settingsCount.textContent = `目前進場：${participants.length} 位玩家`;
        const inviteTitle = document.getElementById("party-invite-title");
        if (inviteTitle) inviteTitle.textContent = room.meta?.title || "慶生／同樂會默契大考驗";
        const guestTitle = document.getElementById("party-guest-title");
        if (guestTitle) guestTitle.textContent = room.meta?.title || "慶生／同樂會默契大考驗";

        const pills = document.getElementById("party-status-pills");
        if (pills) {
          pills.innerHTML = `
            <span class="px-2.5 py-1 rounded-full ${validQCount > 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-amber-50 border-amber-200 text-amber-800'} border text-[11px] font-bold">
              📝 已準備 ${validQCount} 道題目
            </span>
            <span class="px-2.5 py-1 rounded-full bg-cream border border-champagne/35 text-[11px] font-bold text-warmdark/75">⏱️ 每題 ${qSec} 秒</span>
            ${hasSurprisePhoto ? `<span class="px-2.5 py-1 rounded-full bg-rose-50 border border-rosecoral/30 text-[11px] font-bold text-rosecoral">🎁 驚喜彩蛋已封存</span>` : ""}
            ${hasMusic ? `<span class="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800">🎵 背景音樂已就緒</span>` : ""}
          `;
        }

        const startBtn = document.getElementById("btn-start-party");
        if (startBtn) {
          const canStart = participants.length >= 1 && validQCount >= 1;
          startBtn.disabled = !canStart;
          startBtn.textContent = !validQCount
            ? "請先進入「秘密出題頁」新增至少 1 題"
            : participants.length === 0
              ? `已備妥 ${validQCount} 題・等待玩家掃碼加入…`
              : `🎉 開始同樂會搶答（${participants.length} 人・共 ${validQCount} 題）`;
        }
      },

      collectPartyDraftsFromDom() {
        const list = document.getElementById("party-drafts-list");
        if (!list) return State.room?.partyDrafts || [];
        const cards = list.children.length;
        const out = [];
        for (let i = 0; i < cards; i++) {
          const text = (document.getElementById(`pq-text-${i}`)?.value || "").trim();
          const answer = (document.getElementById(`pq-ans-${i}`)?.value || "").trim();
          const distractors = [0, 1, 2].map(di => (document.getElementById(`pq-dist-${i}-${di}`)?.value || "").trim());
          out.push({ text, answer, distractors });
        }
        return out;
      },

      savePartySettingsDebounced() {
        clearTimeout(this.lobbySaveTimer);
        this.lobbySaveTimer = setTimeout(() => this.savePartySettingsNow(), 350);
      },

      async savePartySettingsNow() {
        if (!State.roomId || !State.isHost || !isPartyQuiz(State.room)) return;
        const title = document.getElementById("party-title-input")?.value.trim() || State.room?.meta?.title || "慶生／同樂會默契大考驗";
        const ytRaw = document.getElementById("lobby-yt-input")?.value.trim() || "";
        const ytId = MusicEngine.parseYouTubeId(ytRaw);
        const drafts = this.collectPartyDraftsFromDom();
        await DB.patchPath(State.roomId, "meta", { title, youtubeId: ytId });
        if (drafts.length > 0) await DB.updatePath(State.roomId, "partyDrafts", drafts);
      },

      async setPartySeconds(sec) {
        if (!State.roomId || !State.isHost) return;
        SFX.tick();
        await DB.updatePath(State.roomId, "meta/questionSeconds", sec);
        document.querySelectorAll("#party-sec-pills button").forEach(btn => {
          const active = Number(btn.dataset.sec) === sec;
          btn.className = `py-2 rounded-xl border text-xs font-bold transition ${active ? 'bg-purple-600 text-white border-purple-600' : 'bg-white border-champagne/35 text-warmdark/80'}`;
        });
      },

      async autoGenPartyDistractors(idx) {
        const text = (document.getElementById(`pq-text-${idx}`)?.value || "").trim();
        const ans = (document.getElementById(`pq-ans-${idx}`)?.value || "").trim();
        if (!ans) {
          UI.toast("請先填入「正確答案」，再點 AI 生成干擾選項喔！", "error");
          document.getElementById(`pq-ans-${idx}`)?.focus();
          return;
        }
        const btn = document.getElementById(`btn-pq-ai-${idx}`);
        const origLabel = btn ? btn.textContent : "";
        if (btn) { btn.disabled = true; btn.textContent = "🤖 Gemini 生成中…"; }
        const existingDist = [0, 1, 2].map(di => (document.getElementById(`pq-dist-${idx}-${di}`)?.value || "").trim()).filter(Boolean);
        try {
          const { distractors, source } = await fetchAiDistractors(text, ans, existingDist);
          distractors.forEach((g, di) => {
            const el = document.getElementById(`pq-dist-${idx}-${di}`);
            if (el) el.value = g;
          });
          SFX.tick();
          UI.toast(source === "gemini"
            ? "🤖 Gemini AI 已生成 3 個干擾選項（再點一次可換一組）✨"
            : "✨ 已智慧生成 3 個干擾選項（可隨時微調）");
          this.savePartySettingsDebounced();
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = origLabel || "🤖 Gemini AI 生成干擾選項"; }
        }
      },

      randomFillPartyQuestion(idx) {
        const currentTexts = this.collectPartyDraftsFromDom().map(d => d.text);
        const avail = PARTY_QUIZ_BANK.filter(item => !currentTexts.includes(item.text));
        const pool = avail.length > 0 ? avail : PARTY_QUIZ_BANK;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const tEl = document.getElementById(`pq-text-${idx}`);
        const aEl = document.getElementById(`pq-ans-${idx}`);
        if (tEl) tEl.value = pick.text;
        if (aEl) aEl.value = pick.answer;
        pick.distractors.forEach((d, di) => {
          const el = document.getElementById(`pq-dist-${idx}-${di}`);
          if (el) el.value = d;
        });
        SFX.tick();
        this.savePartySettingsDebounced();
      },

      quickFillPartyQuestions() {
        const drafts = this.collectPartyDraftsFromDom();
        let filled = 0;
        drafts.forEach((d, idx) => {
          if (!d.text || !d.answer) {
            this.randomFillPartyQuestion(idx);
            filled++;
          }
        });
        if (filled > 0) UI.toast(`已為你補滿 ${filled} 道同樂會題目 ✨`);
        else UI.toast("所有題目都已經填好囉！");
      },

      async addPartyQuestionSlot() {
        const drafts = this.collectPartyDraftsFromDom();
        if (drafts.length >= 15) return;
        drafts.push({ text: "", answer: "", distractors: ["", "", ""] });
        await DB.updatePath(State.roomId, "partyDrafts", drafts);
        State.renderedViewKey = "";
        this.renderPartyQuizLobby(State.room);
      },

      async removePartyQuestionSlot(idx) {
        const drafts = this.collectPartyDraftsFromDom();
        if (drafts.length <= 1) return;
        drafts.splice(idx, 1);
        await DB.updatePath(State.roomId, "partyDrafts", drafts);
        State.renderedViewKey = "";
        this.renderPartyQuizLobby(State.room);
      },

      async startPartyQuiz() {
        if (!State.isHost || !State.roomId || !isPartyQuiz(State.room)) return;
        const rawDrafts = (State.room.partyDrafts || []).filter(d => d && d.text?.trim() && d.answer?.trim());
        if (rawDrafts.length === 0) {
          UI.toast("請先進入「房主秘密出題頁」至少填寫 1 題喔！", "error");
          return;
        }
        const participants = getPartyParticipants(State.room);
        if (participants.length === 0) {
          UI.toast("至少需要 1 位玩家掃碼加入才能開始喔！", "error");
          return;
        }

        requestWakeLock();
        SFX.submit();

        const startBtn = document.getElementById("btn-start-party");
        if (startBtn) {
          startBtn.disabled = true;
          startBtn.textContent = "🤖 Gemini AI 正在自動補齊干擾選項…";
        }

        const questions = await Promise.all(rawDrafts.map(async (d, idx) => {
          const text = d.text.trim();
          const correctAnswer = d.answer.trim();
          const manualDist = (d.distractors || []).map(x => String(x || "").trim()).filter(x => x && x !== correctAnswer);
          let autoDist = [];
          if (manualDist.length < 3) {
            const res = await fetchAiDistractors(text, correctAnswer, manualDist);
            autoDist = res.distractors;
          }
          const distSet = new Set(manualDist);
          for (const g of autoDist) {
            if (distSet.size >= 3) break;
            if (g !== correctAnswer) distSet.add(g);
          }
          const options = [correctAnswer, ...[...distSet].slice(0, 3)].sort(() => Math.random() - 0.5);
          return { id: `q_${idx}`, author: "host", type: "choice", text, options, correctAnswer };
        }));

        const sec = State.room.meta?.questionSeconds || 30;
        const ytId = State.room.meta?.youtubeId;
        if (ytId) MusicEngine.play(ytId);

        await DB.updatePath(State.roomId, "questions", questions);
        await DB.patchPath(State.roomId, "meta", {
          status: "ANSWERING",
          currentQuestionIndex: 0,
          timerEndAt: Date.now() + sec * 1000,
          revealStep: "HIDDEN"
        });
      },

      async hostEndPartyQuestionNow() {
        if (!State.isHost || !State.roomId) return;
        clearInterval(State.timerInterval);
        await DB.patchPath(State.roomId, "meta", { status: "REVEAL", revealStep: "JUDGED" });
      },

      async setQuestionMode(qMode) {
        if (!State.roomId || !State.isHost) return;
        SFX.tick();
        await DB.updatePath(State.roomId, "meta/questionMode", qMode);
      },

      lobbySaveTimer: null,
      saveLobbyMetaDebounced() {
        clearTimeout(this.lobbySaveTimer);
        this.lobbySaveTimer = setTimeout(async () => {
          if (!State.roomId || !State.isHost) return;
          const preset = getPreset(State.room);
          const title = document.getElementById("lobby-title-input")?.value.trim() || preset.title;
          const p1Name = document.getElementById("lobby-p1-name")?.value.trim() || preset.p1Name;
          const p2Name = document.getElementById("lobby-p2-name")?.value.trim() || preset.p2Name;
          const punishment = document.getElementById("lobby-punish-input")?.value.trim() || preset.punishment;
          const ytRaw = document.getElementById("lobby-yt-input")?.value.trim() || "";
          const ytId = MusicEngine.parseYouTubeId(ytRaw);

          await DB.patchPath(State.roomId, "meta", { title, punishment, youtubeId: ytId });
          await DB.updatePath(State.roomId, "players/p1/name", p1Name);
          await DB.updatePath(State.roomId, "players/p2/name", p2Name);
        }, 300);
      },

      async handlePhotoUpload(ev) {
        const file = ev.target.files?.[0];
        if (!file) return;
        State.localPhotoFile = file;
        const reader = new FileReader();
        reader.onload = async (e) => {
          State.localPhotoDataUrl = e.target.result;
          const box = document.getElementById("photo-preview-box");
          if (box) box.innerHTML = `<img src="${State.localPhotoDataUrl}" class="w-full h-full object-cover" />`;
          UI.toast("驚喜照片已載入（僅存於本機記憶體）✨");

          if (State.syncPhotoToGuest && State.roomId) {
            const compressed = await compressImageToBase64(file);
            await DB.updatePath(State.roomId, "scratch/photoBase64", compressed);
            UI.toast("已同步壓縮版照片給夥伴端 📸");
          }
          // 重新渲染以顯示「移除照片」按鈕
          if (State.lobbyView === "settings" && State.room) {
            State.renderedViewKey = "";
            this.renderLobby(State.room);
          }
        };
        reader.readAsDataURL(file);
      },

      async clearSurprisePhoto() {
        State.localPhotoDataUrl = "";
        State.localPhotoFile = null;
        if (State.roomId) {
          await DB.updatePath(State.roomId, "scratch/photoBase64", "");
        }
        UI.toast("已移除驚喜照片，將改用內建浪漫插畫");
        if (State.lobbyView === "settings" && State.room) {
          State.renderedViewKey = "";
          this.renderLobby(State.room);
        }
      },

      async toggleSyncPhoto(checked) {
        State.syncPhotoToGuest = checked;
        if (!State.roomId) return;
        if (!checked) {
          await DB.updatePath(State.roomId, "scratch/photoBase64", "");
          UI.toast("已關閉同步，照片僅保留於房主手機");
        } else {
          const file = State.localPhotoFile || document.getElementById("photo-file-input")?.files?.[0];
          if (file) {
            const compressed = await compressImageToBase64(file);
            await DB.updatePath(State.roomId, "scratch/photoBase64", compressed);
            UI.toast("已同步壓縮版照片給夥伴端 📸");
          }
        }
      },

      testLobbyMusic() {
        const raw = document.getElementById("lobby-yt-input")?.value.trim() || "";
        const vid = MusicEngine.parseYouTubeId(raw);
        if (!vid) { UI.toast("請先貼上有效的 YouTube 連結或點下方快捷歌單", "error"); return; }
        MusicEngine.play(vid);
        UI.toast("🎵 正在試播背景音樂…");
      },

      copyInviteLink() {
        const url = LiffBridge.getInviteUrl(State.roomId);
        navigator.clipboard?.writeText(url).then(() => {
          UI.toast("已複製邀請連結！快貼到 LINE 給對方吧 💌");
        }).catch(() => prompt("請手動複製下方邀請連結：", url));
      },

      async startCreating() {
        if (!State.isHost || !State.roomId) return;
        requestWakeLock();
        SFX.submit();

        const ytRaw = document.getElementById("lobby-yt-input")?.value.trim() || "";
        const ytId = MusicEngine.parseYouTubeId(ytRaw) || State.room?.meta?.youtubeId;
        if (ytId) {
          await DB.updatePath(State.roomId, "meta/youtubeId", ytId);
          MusicEngine.play(ytId);
        }
        await DB.patchPath(State.roomId, "meta", { status: "CREATING" });
      },

      /* -------------------------------------------------------------------
       * 階段 2：秘密出題（CREATING，支援「默契選擇題」與「自由問答題」）
       * ------------------------------------------------------------------- */
      renderCreating(room) {
        const isBigscreenHost = State.role === "host";
        const viewKey = `CREATING_${isBigscreenHost ? "HOST" : State.role}`;
        const preset = getPreset(room);
        const p1 = room.players?.p1 || {};
        const p2 = room.players?.p2 || {};
        const me = State.role === "p1" ? p1 : p2;

        if (State.renderedViewKey !== viewKey) {
          State.renderedViewKey = viewKey;
          const app = document.getElementById("app");

          if (isBigscreenHost) {
            const isAboutMe = room.meta?.questionMode === "about_me";
            const quote = WAITING_QUOTES[Math.floor(Math.random() * WAITING_QUOTES.length)];
            app.innerHTML = `
              <div class="party-card max-w-3xl mx-auto w-full rounded-3xl p-8 sm:p-12 text-center animate-pop">
                <div class="inline-block px-4 py-1.5 rounded-full bg-blush text-rosecoral font-bold text-sm mb-4">
                  階段 1 / 3・${isAboutMe ? "🧠 了解度 PK 出題中" : "秘密出題中"}
                </div>
                <h1 class="text-3xl sm:text-5xl font-black text-warmdark mb-3">
                  ${isAboutMe ? "請各自出 5 題「關於自己」的問題！" : "請在各自手機上出 5 道題！"}
                </h1>
                <p class="text-base sm:text-xl text-warmdark/65 mb-10">${quote}</p>
                <div id="creating-progress-board" class="space-y-6 text-left max-w-xl mx-auto"></div>
              </div>
            `;
          } else {
            const qMode = room.meta?.questionMode || "choice";
            const isAboutMe = qMode === "about_me";
            const existingDrafts = me.draftQuestions || [];
            // Initialize per-slot types according to room questionMode
            State.draftTypes = [0, 1, 2, 3, 4].map(i => {
              if (existingDrafts[i]?.type) return existingDrafts[i].type;
              if (qMode === "text") return "text";
              if (qMode === "choice" || qMode === "about_me") return "choice";
              return i < 3 ? "choice" : "text";
            });
            State.draftCorrectIndexes = [0, 1, 2, 3, 4].map(i =>
              typeof existingDrafts[i]?.correctIndex === "number" ? existingDrafts[i].correctIndex : 0
            );

            app.innerHTML = `
              <div class="w-full max-w-xl mx-auto animate-pop pb-28">
                <div class="text-center mb-4">
                  <span class="inline-block px-3 py-1 rounded-full bg-blush text-rosecoral text-xs font-bold mb-1.5">
                    ${isAboutMe ? "🧠 了解度 PK・秘密出題階段" : "秘密出題階段"}
                  </span>
                  <h2 class="text-2xl font-black text-warmdark">
                    ${isAboutMe ? "提出 5 個關於「你自己」的問題！" : "出 5 題來測測你們的默契！"}
                  </h2>
                  <p class="text-xs sm:text-sm text-warmdark/65 mt-1">
                    ${isAboutMe
                      ? "請同時勾選或填寫<b>你的標準答案</b>，等等 10 題會混合出題，看誰更了解對方！"
                      : "每題可自由切換<b>選擇題</b>或<b>問答題</b>，也能點 🎲 一鍵抽題"}
                  </p>
                </div>

                <!-- Live Partner Progress Pill -->
                <div id="creating-mini-status" class="party-card rounded-2xl px-4 py-2.5 mb-4 flex items-center justify-between text-xs font-medium"></div>

                <!-- Quick Fill All Button -->
                <div class="flex justify-end mb-3">
                  <button type="button" onclick="App.quickFillAllEmpty()" class="text-xs px-3 py-1.5 rounded-full bg-white border border-champagne/40 text-rosecoral font-bold hover:bg-blush transition shadow-sm">
                    ✨ 懶人一鍵補滿空白題
                  </button>
                </div>

                <!-- 5 Question Inputs -->
                <div id="creating-form" class="space-y-4">
                  ${[0, 1, 2, 3, 4].map(i => {
              const existing = existingDrafts[i];
              const type = State.draftTypes[i];
              const ci = State.draftCorrectIndexes[i] || 0;
              const qText = typeof existing === "string" ? existing : (existing?.text || "");
              const opts = existing?.options || ["", "", "", ""];
              const stdAns = existing?.correctAnswer || "";
              return `
                      <div class="party-card rounded-2xl p-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <div class="flex items-center gap-2">
                            <span class="text-xs font-black text-rosecoral">第 ${i + 1} 題</span>
                            <div class="inline-flex rounded-lg bg-blush/70 p-0.5 text-[11px] font-bold">
                              <button type="button" id="qtype-choice-${i}" onclick="App.setDraftType(${i}, 'choice')"
                                class="px-2 py-1 rounded-md transition ${type === 'choice' ? 'bg-rosecoral text-white shadow-sm' : 'text-warmdark/70'}">
                                ☑️ 選擇題
                              </button>
                              <button type="button" id="qtype-text-${i}" onclick="App.setDraftType(${i}, 'text')"
                                class="px-2 py-1 rounded-md transition ${type === 'text' ? 'bg-rosecoral text-white shadow-sm' : 'text-warmdark/70'}">
                                ✍️ 問答題
                              </button>
                            </div>
                          </div>
                          <div class="flex gap-1.5">
                            <button type="button" onclick="App.randomFillQuestion(${i})" class="text-xs px-2.5 py-1 rounded-lg bg-blush text-rosecoral font-bold hover:bg-rosecoral hover:text-white transition">
                              🎲 抽題
                            </button>
                            <button type="button" onclick="UI.openQBankModal(${i})" class="text-xs px-2.5 py-1 rounded-lg bg-champagne/20 text-warmdark/80 font-medium hover:bg-champagne/35 transition">
                              📚 題庫
                            </button>
                          </div>
                        </div>

                        <textarea id="q-draft-${i}" rows="2" placeholder="${isAboutMe ? '例如：我心情不好時，最容易被哪一招哄好？' : (type === 'choice' ? '例如：如果現在可以馬上出國 5 天，最想去哪裡？' : '例如：對方最常忘記帶出門的東西是什麼？')}"
                          oninput="App.onDraftQuestionInput()"
                          class="w-full px-3 py-2 rounded-xl border border-champagne/35 bg-white text-sm focus:outline-none focus:border-rosecoral resize-none">${escapeHtml(qText)}</textarea>

                        <!-- Choice Options Panel -->
                        <div id="q-options-wrap-${i}" class="mt-2.5 space-y-1.5 ${type === 'choice' ? '' : 'hidden'}">
                          <div class="flex flex-wrap items-center justify-between gap-1">
                            <div class="text-[11px] text-warmdark/60 font-medium">
                              ${isAboutMe ? '設定選項並點左側標記「✅ 正解」（只需填正解即可點右側自動生成其餘選項）：' : '設定選項（至少填寫 2 個選項，最多 4 個）：'}
                            </div>
                            ${isAboutMe ? `
                              <button type="button" id="btn-am-ai-${i}" onclick="App.autoGenAboutMeDistractors(${i})"
                                class="text-[11px] px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 font-bold hover:bg-purple-600 hover:text-white transition disabled:opacity-60">
                                🤖 Gemini AI 生成干擾選項
                              </button>
                            ` : ""}
                          </div>
                          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            ${[0, 1, 2, 3].map(oi => `
                              <div class="flex items-center gap-1.5">
                                ${isAboutMe ? `
                                  <button type="button" id="q-corr-${i}-${oi}" onclick="App.setDraftCorrectIndex(${i}, ${oi})"
                                    title="設為正確答案"
                                    class="px-2 h-7 rounded-md text-[11px] font-black flex items-center justify-center shrink-0 border transition ${ci === oi ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm' : 'bg-blush text-rosecoral border-champagne/30 hover:border-emerald-400'}">
                                    ${ci === oi ? `✓ ${OPTION_LABELS[oi]}` : OPTION_LABELS[oi]}
                                  </button>
                                ` : `
                                  <span class="w-6 h-6 rounded-md bg-blush text-rosecoral text-xs font-black flex items-center justify-center shrink-0">${OPTION_LABELS[oi]}</span>
                                `}
                                <input id="q-opt-${i}-${oi}" type="text" value="${escapeHtml(opts[oi] || '')}"
                                  placeholder="${oi < 2 ? `選項 ${OPTION_LABELS[oi]}（必填）` : `選項 ${OPTION_LABELS[oi]}（選填）`}"
                                  oninput="App.onDraftQuestionInput()"
                                  class="flex-1 px-2.5 py-1.5 rounded-lg border border-champagne/35 bg-white text-xs focus:outline-none focus:border-rosecoral" />
                              </div>
                            `).join("")}
                          </div>
                        </div>

                        <!-- About Me Standard Answer for Text Question -->
                        ${isAboutMe ? `
                          <div id="q-text-ans-wrap-${i}" class="mt-2.5 ${type === 'text' ? '' : 'hidden'}">
                            <label class="block text-[11px] font-bold text-emerald-700 mb-1">✅ 你的標準答案（必填，揭曉時供核對）：</label>
                            <input id="q-text-ans-${i}" type="text" value="${escapeHtml(stdAns)}" placeholder="寫下關於你的正確答案…"
                              oninput="App.onDraftQuestionInput()"
                              class="w-full px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/40 text-xs font-bold text-warmdark focus:outline-none focus:border-emerald-500" />
                          </div>
                        ` : ""}
                      </div>
                    `;
            }).join("")}
                </div>

                <!-- Sticky Bottom Submit Bar -->
                <div class="fixed bottom-0 left-0 right-0 bg-cream/95 backdrop-blur-md border-t border-champagne/25 p-4 z-30">
                  <div class="max-w-xl mx-auto">
                    <button id="btn-lock-questions" onclick="App.lockQuestions()"
                      class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rosecoral to-pink-500 text-white font-black text-base shadow-lg hover:opacity-95 transition">
                      🔒 出題完成，鎖定題目
                    </button>
                  </div>
                </div>
              </div>
            `;
          }
        }

        if (isBigscreenHost) {
          const board = document.getElementById("creating-progress-board");
          if (board) {
            board.innerHTML = [
              { emoji: preset.p1Emoji, p: p1 },
              { emoji: preset.p2Emoji, p: p2 }
            ].map(({ emoji, p }) => {
              const count = Math.min(5, p.questionCount || 0);
              const pct = (count / 5) * 100;
              return `
                <div class="bg-white rounded-2xl p-5 border border-champagne/25 shadow-sm">
                  <div class="flex items-center justify-between mb-2">
                    <div class="text-xl font-bold flex items-center gap-2">
                      <span>${emoji}</span><span>${escapeHtml(p.name)}</span>
                    </div>
                    <div class="text-base font-black ${p.readyToPlay ? 'text-emerald-600' : 'text-rosecoral'}">
                      ${p.readyToPlay ? '✅ 已鎖定完成！' : `${count} / 5 題`}
                    </div>
                  </div>
                  <div class="w-full h-4 bg-blush rounded-full overflow-hidden">
                    <div class="h-full rounded-full transition-all duration-500 ${p.readyToPlay ? 'bg-emerald-500' : 'bg-gradient-to-r from-rosecoral to-champagne'}" style="width:${pct}%"></div>
                  </div>
                </div>
              `;
            }).join("");
          }
        } else {
          const mini = document.getElementById("creating-mini-status");
          if (mini) {
            const partner = State.role === "p1" ? p2 : p1;
            mini.innerHTML = `
              <span>${escapeHtml(me.name)}：<b>${me.readyToPlay ? "✅ 已鎖定" : `${me.questionCount || 0}/5`}</b></span>
              <span class="text-warmdark/65">${escapeHtml(partner.name)}：<b>${partner.readyToPlay ? "✅ 已完成等待中" : `出題中 (${partner.questionCount || 0}/5)`}</b></span>
            `;
          }
          const lockBtn = document.getElementById("btn-lock-questions");
          if (lockBtn && me.readyToPlay) {
            lockBtn.disabled = true;
            lockBtn.className = "w-full py-3.5 rounded-2xl bg-emerald-500 text-white font-black text-base shadow";
            lockBtn.textContent = "✅ 已鎖定！等待夥伴出題完成…";
            document.querySelectorAll("#creating-form textarea, #creating-form input, #creating-form button").forEach(el => {
              el.disabled = true;
            });
          }
        }
      },

      setDraftType(idx, type) {
        State.draftTypes[idx] = type;
        const btnC = document.getElementById(`qtype-choice-${idx}`);
        const btnT = document.getElementById(`qtype-text-${idx}`);
        const wrap = document.getElementById(`q-options-wrap-${idx}`);
        const textAnsWrap = document.getElementById(`q-text-ans-wrap-${idx}`);
        const ta = document.getElementById(`q-draft-${idx}`);
        const isAboutMe = State.room?.meta?.questionMode === "about_me";

        if (btnC) btnC.className = `px-2 py-1 rounded-md transition ${type === 'choice' ? 'bg-rosecoral text-white shadow-sm' : 'text-warmdark/70'}`;
        if (btnT) btnT.className = `px-2 py-1 rounded-md transition ${type === 'text' ? 'bg-rosecoral text-white shadow-sm' : 'text-warmdark/70'}`;
        if (wrap) wrap.classList.toggle("hidden", type !== "choice");
        if (textAnsWrap) textAnsWrap.classList.toggle("hidden", type !== "text");
        if (ta) ta.placeholder = isAboutMe
          ? "例如：我心情不好時，最容易被哪一招哄好？"
          : (type === "choice" ? "例如：如果現在可以馬上出國 5 天，最想去哪裡？" : "例如：對方最常忘記帶出門的東西是什麼？");
        SFX.tick();
        this.onDraftQuestionInput();
      },

      setDraftCorrectIndex(qIdx, optIdx) {
        State.draftCorrectIndexes[qIdx] = optIdx;
        for (let oi = 0; oi < 4; oi++) {
          const btn = document.getElementById(`q-corr-${qIdx}-${oi}`);
          if (!btn) continue;
          const active = oi === optIdx;
          btn.className = `px-2 h-7 rounded-md text-[11px] font-black flex items-center justify-center shrink-0 border transition ${active ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm' : 'bg-blush text-rosecoral border-champagne/30 hover:border-emerald-400'}`;
          btn.textContent = active ? `✓ ${OPTION_LABELS[oi]}` : OPTION_LABELS[oi];
        }
        SFX.tick();
        this.onDraftQuestionInput();
      },

      async autoGenAboutMeDistractors(qIdx) {
        const text = (document.getElementById(`q-draft-${qIdx}`)?.value || "").trim();
        const ci = State.draftCorrectIndexes[qIdx] || 0;
        const ans = (document.getElementById(`q-opt-${qIdx}-${ci}`)?.value || "").trim();
        if (!ans) {
          UI.toast(`請先在已標記「✓ ${OPTION_LABELS[ci]}」的欄位填入正確答案喔！`, "error");
          document.getElementById(`q-opt-${qIdx}-${ci}`)?.focus();
          return;
        }
        const btn = document.getElementById(`btn-am-ai-${qIdx}`);
        const origLabel = btn ? btn.textContent : "";
        if (btn) { btn.disabled = true; btn.textContent = "🤖 生成中…"; }
        const existingOther = [0, 1, 2, 3]
          .filter(oi => oi !== ci)
          .map(oi => (document.getElementById(`q-opt-${qIdx}-${oi}`)?.value || "").trim())
          .filter(Boolean);
        try {
          const { distractors, source } = await fetchAiDistractors(text, ans, existingOther);
          let gIdx = 0;
          for (let oi = 0; oi < 4; oi++) {
            if (oi === ci) continue;
            const el = document.getElementById(`q-opt-${qIdx}-${oi}`);
            if (el && distractors[gIdx]) el.value = distractors[gIdx++];
          }
          SFX.tick();
          UI.toast(source === "gemini"
            ? "🤖 Gemini AI 已依正解生成 3 個干擾選項 ✨"
            : "✨ 已依正解自動補齊 3 個干擾選項！");
          this.onDraftQuestionInput();
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = origLabel || "🤖 Gemini AI 生成干擾選項"; }
        }
      },

      getCurrentDraftObjects() {
        const isAboutMe = State.room?.meta?.questionMode === "about_me";
        const res = [];
        for (let i = 0; i < 5; i++) {
          const type = State.draftTypes[i] || "choice";
          const text = (document.getElementById(`q-draft-${i}`)?.value || "").trim();
          const rawOpts = [0, 1, 2, 3].map(oi => (document.getElementById(`q-opt-${i}-${oi}`)?.value || "").trim());
          const options = rawOpts.filter(Boolean);
          const ci = State.draftCorrectIndexes[i] || 0;
          const correctAnswer = type === "choice"
            ? (isAboutMe ? (rawOpts[ci] || "") : "")
            : (document.getElementById(`q-text-ans-${i}`)?.value || "").trim();
          const filteredCorrectIdx = type === "choice" ? Math.max(0, options.indexOf(rawOpts[ci])) : 0;
          res.push({ type, text, options, correctIndex: filteredCorrectIdx, correctAnswer });
        }
        return res;
      },

      randomFillQuestion(idx) {
        const type = State.draftTypes[idx] || "choice";
        const isAboutMe = State.room?.meta?.questionMode === "about_me";
        const usedTexts = this.getCurrentDraftObjects().map(d => d.text);

        if (type === "choice") {
          const src = isAboutMe ? ALL_ABOUT_ME_CHOICE : ALL_CHOICE_QUESTIONS;
          const avail = src.filter(item => !usedTexts.includes(item.text));
          const pool = avail.length > 0 ? avail : src;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          this.fillChoiceSlot(idx, pick.text, pick.options);
          if (isAboutMe) this.setDraftCorrectIndex(idx, 0);
        } else {
          const src = isAboutMe ? ALL_ABOUT_ME_TEXT : ALL_TEXT_QUESTIONS;
          const avail = src.filter(q => !usedTexts.includes(q));
          const pool = avail.length > 0 ? avail : src;
          const pick = pool[Math.floor(Math.random() * pool.length)];
          const el = document.getElementById(`q-draft-${idx}`);
          if (el) el.value = pick;
        }
        SFX.tick();
        this.onDraftQuestionInput();
      },

      quickFillAllEmpty() {
        const drafts = this.getCurrentDraftObjects();
        let filled = 0;
        drafts.forEach((d, idx) => {
          const isValid = d.type === "choice" ? (d.text && d.options.length >= 2) : Boolean(d.text);
          if (!isValid) {
            this.randomFillQuestion(idx);
            filled++;
          }
        });
        if (filled > 0) UI.toast(`已為你隨機補滿 ${filled} 道題目 ✨`);
        else UI.toast("5 道題目都已經填好囉！");
      },

      fillChoiceSlot(idx, text, options) {
        if (State.draftTypes[idx] !== "choice") this.setDraftType(idx, "choice");
        const ta = document.getElementById(`q-draft-${idx}`);
        if (ta) ta.value = text;
        for (let oi = 0; oi < 4; oi++) {
          const optEl = document.getElementById(`q-opt-${idx}-${oi}`);
          if (optEl) optEl.value = options[oi] || "";
        }
      },

      pickChoiceFromQBank(gi, ii) {
        const isAboutMe = State.room?.meta?.questionMode === "about_me";
        const bank = isAboutMe ? ABOUT_ME_CHOICE_BANK : CHOICE_QUESTION_BANK;
        const item = bank[gi]?.items?.[ii];
        if (item) {
          this.fillChoiceSlot(State.activeQBankTargetIndex, item.text, item.options);
          if (isAboutMe) this.setDraftCorrectIndex(State.activeQBankTargetIndex, 0);
          SFX.tick();
          this.onDraftQuestionInput();
        }
        UI.closeQBankModal();
      },

      pickTextFromQBank(text) {
        const idx = State.activeQBankTargetIndex;
        if (State.draftTypes[idx] !== "text") this.setDraftType(idx, "text");
        const el = document.getElementById(`q-draft-${idx}`);
        if (el) el.value = text;
        SFX.tick();
        this.onDraftQuestionInput();
        UI.closeQBankModal();
      },

      draftTimer: null,
      onDraftQuestionInput() {
        clearTimeout(this.draftTimer);
        this.draftTimer = setTimeout(async () => {
          if (!State.roomId || State.role === "host") return;
          const drafts = this.getCurrentDraftObjects();
          const count = drafts.filter(d => d.type === "choice" ? (d.text && d.options.length >= 2) : Boolean(d.text)).length;
          await DB.updatePath(State.roomId, `players/${State.role}/questionCount`, count);
        }, 250);
      },

      async lockQuestions() {
        const isAboutMe = State.room?.meta?.questionMode === "about_me";
        const drafts = this.getCurrentDraftObjects();
        for (let i = 0; i < 5; i++) {
          const d = drafts[i];
          if (!d.text) {
            UI.toast(`第 ${i + 1} 題還沒填寫題目喔！（可點 🎲 抽題）`, "error");
            document.getElementById(`q-draft-${i}`)?.focus();
            return;
          }
          if (d.type === "choice" && d.options.length < 2) {
            UI.toast(`第 ${i + 1} 題是選擇題，請至少填寫 2 個選項！`, "error");
            document.getElementById(`q-opt-${i}-0`)?.focus();
            return;
          }
          if (isAboutMe && d.type === "choice" && !d.correctAnswer) {
            UI.toast(`第 ${i + 1} 題請點選一個非空白的選項作為「你的正確答案」喔！`, "error");
            return;
          }
          if (isAboutMe && d.type === "text" && !d.correctAnswer) {
            UI.toast(`第 ${i + 1} 題請填寫「你的標準答案」喔！`, "error");
            document.getElementById(`q-text-ans-${i}`)?.focus();
            return;
          }
        }
        SFX.submit();
        await DB.patchPath(State.roomId, `players/${State.role}`, {
          draftQuestions: drafts,
          questionCount: 5,
          readyToPlay: true
        });
      },

      /* -------------------------------------------------------------------
       * 階段 3：限時同步盲答（ANSWERING，支援選擇題點選＆問答題輸入）
       * ------------------------------------------------------------------- */
      renderAnswering(room) {
        if (isPartyQuiz(room)) {
          this.renderPartyQuizAnswering(room);
          return;
        }
        const idx = room.meta?.currentQuestionIndex || 0;
        const questions = room.questions || [];
        const q = questions[idx];
        if (!q) return;

        const preset = getPreset(room);
        const isBigscreenHost = State.role === "host";
        const isAboutMe = room.meta?.questionMode === "about_me";
        const isChoice = q.type === "choice" && Array.isArray(q.options) && q.options.length >= 2;
        const viewKey = `ANSWERING_${idx}_${State.role}`;
        const p1 = room.players?.p1 || {};
        const p2 = room.players?.p2 || {};
        const ans = room.answers?.[q.id] || {};
        const myAns = State.role !== "host" ? ans[State.role] : null;
        const authorName = q.author === "p1" ? p1.name : p2.name;
        const responder = q.responder || (q.author === "p1" ? "p2" : "p1");
        const responderName = responder === "p1" ? p1.name : p2.name;
        const isMyOwnAboutMeQ = isAboutMe && State.role === q.author;

        if (State.renderedViewKey !== viewKey) {
          State.renderedViewKey = viewKey;
          State.lastTickSec = -1;
          State.timeoutSubmitLock = false;
          State.selectedChoiceOption = "";
          const app = document.getElementById("app");

          if (isBigscreenHost) {
            app.innerHTML = `
              <div class="w-full max-w-4xl mx-auto text-center animate-pop">
                <div class="flex flex-wrap items-center justify-center gap-2.5 mb-5">
                  <span class="px-4 py-1.5 rounded-full bg-rosecoral text-white font-black text-base shadow">第 ${idx + 1} / ${questions.length} 題</span>
                  <span class="px-4 py-1.5 rounded-full bg-blush text-rosecoral font-bold text-sm">
                    ${isAboutMe ? "🧠 了解度 PK" : (isChoice ? "☑️ 默契選擇題" : "✍️ 自由問答題")}
                  </span>
                  <span class="px-4 py-1.5 rounded-full bg-white border border-champagne/40 text-warmdark/80 font-bold text-sm">
                    ${isAboutMe ? `關於 ${escapeHtml(authorName)} 的問題 → 請 ${escapeHtml(responderName)} 作答！` : `出題者：${escapeHtml(authorName)}`}
                  </span>
                </div>

                <!-- Big Question Card -->
                <div class="party-card rounded-[2rem] p-7 sm:p-10 mb-7">
                  <h1 class="text-3xl sm:text-5xl font-black text-warmdark leading-snug ${isChoice ? 'mb-6' : ''}">
                    ${escapeHtml(q.text)}
                  </h1>
                  ${isChoice ? `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-3xl mx-auto">
                      ${q.options.map((opt, oi) => `
                        <div class="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-cream border border-champagne/35">
                          <span class="w-9 h-9 rounded-xl bg-rosecoral text-white font-black text-lg flex items-center justify-center shrink-0">${OPTION_LABELS[oi]}</span>
                          <span class="text-lg sm:text-xl font-bold text-warmdark">${escapeHtml(opt)}</span>
                        </div>
                      `).join("")}
                    </div>
                  ` : ""}
                </div>

                <!-- Circular Timer & Player Status Lights -->
                <div class="flex flex-col sm:flex-row items-center justify-center gap-8">
                  <div id="ans-status-p1" class="party-card rounded-3xl px-7 py-5 min-w-[180px]"></div>
                  <div class="relative w-36 h-36 flex items-center justify-center shrink-0">
                    <svg class="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#FCEAE8" stroke-width="10"></circle>
                      <circle id="timer-ring" cx="60" cy="60" r="52" fill="none" stroke="#E85D75" stroke-width="10"
                        stroke-linecap="round" stroke-dasharray="326.73" stroke-dashoffset="0" style="transition: stroke-dashoffset 0.25s linear;"></circle>
                    </svg>
                    <div id="timer-num" class="absolute text-4xl font-black text-warmdark">60</div>
                  </div>
                  <div id="ans-status-p2" class="party-card rounded-3xl px-7 py-5 min-w-[180px]"></div>
                </div>
              </div>
            `;
          } else {
            app.innerHTML = `
              <div class="w-full max-w-lg mx-auto animate-pop">
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-1.5">
                    <span class="px-3 py-1 rounded-full bg-rosecoral text-white font-bold text-xs">第 ${idx + 1} / ${questions.length} 題</span>
                    <span class="px-2.5 py-1 rounded-full bg-blush text-rosecoral font-bold text-[11px]">${isChoice ? "☑️ 選擇題" : "✍️ 問答題"}</span>
                  </div>
                  <span id="timer-num" class="text-lg font-black text-rosecoral tabular-nums">60s</span>
                </div>
                <div class="w-full h-2.5 bg-blush rounded-full overflow-hidden mb-5">
                  <div id="timer-bar" class="h-full bg-gradient-to-r from-rosecoral to-champagne transition-all duration-200" style="width:100%"></div>
                </div>

                <div class="party-card rounded-3xl p-6 mb-4 text-center">
                  <div class="text-[11px] font-bold text-champagne mb-1.5">
                    ${isAboutMe ? `🧠 關於 ${escapeHtml(authorName)} 的問題（由 ${escapeHtml(responderName)} 作答）` : `出題者：${escapeHtml(authorName)}`}
                  </div>
                  <h2 class="text-xl sm:text-2xl font-black text-warmdark leading-relaxed">${escapeHtml(q.text)}</h2>
                </div>

                <div id="mobile-ans-status" class="flex justify-center gap-2.5 mb-4 text-xs"></div>

                <div id="answer-input-area" class="party-card rounded-3xl p-5">
                  ${isMyOwnAboutMeQ ? `
                    <div class="text-center py-4">
                      <div class="text-4xl mb-2">🤫</div>
                      <div class="font-black text-rosecoral text-lg mb-1">這是你出的「關於我」題目！</div>
                      <p class="text-xs text-warmdark/65 mb-3">等待 <b>${escapeHtml(responderName)}</b> 猜出你的答案，別不小心劇透囉～</p>
                      <div class="text-xs text-warmdark/70 bg-emerald-50 border border-emerald-200 rounded-xl p-3 inline-block max-w-full">
                        你的標準答案：<b class="text-emerald-700">${escapeHtml(q.correctAnswer || "—")}</b>
                      </div>
                    </div>
                  ` : isChoice ? `
                    <p class="text-xs font-bold text-warmdark/70 mb-3">
                      ${isAboutMe ? `猜猜看 ${escapeHtml(authorName)} 的正確答案是哪一個？` : "選出最符合你心意的選項，看看你們有沒有默契！"}
                    </p>
                    <div id="choice-options-grid" class="space-y-2.5 mb-4">
                      ${q.options.map((opt, oi) => `
                        <button type="button" data-opt-index="${oi}" onclick="App.selectChoiceOption(${oi})"
                          class="choice-opt-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-champagne/35 bg-white hover:border-rosecoral flex items-center gap-3 transition">
                          <span class="w-8 h-8 rounded-xl bg-blush text-rosecoral font-black text-sm flex items-center justify-center shrink-0">${OPTION_LABELS[oi]}</span>
                          <span class="font-bold text-warmdark text-sm sm:text-base">${escapeHtml(opt)}</span>
                        </button>
                      `).join("")}
                    </div>
                    <button id="btn-submit-answer" onclick="App.submitAnswer(false)"
                      class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rosecoral to-pink-500 text-white font-black text-base shadow-lg hover:opacity-95 transition">
                      ✅ 鎖定這個選項
                    </button>
                  ` : `
                    <label class="block text-xs font-bold text-warmdark/70 mb-2">
                      ${isAboutMe ? `寫下你猜測 ${escapeHtml(authorName)} 的答案（送出後即鎖定）：` : "寫下你的答案（送出後即鎖定）："}
                    </label>
                    <textarea id="my-answer-input" rows="3" placeholder="快輸入你的第一直覺答案…"
                      class="w-full px-4 py-3 rounded-2xl border border-champagne/40 bg-white text-base focus:outline-none focus:border-rosecoral resize-none mb-4"></textarea>
                    <button id="btn-submit-answer" onclick="App.submitAnswer(false)"
                      class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rosecoral to-pink-500 text-white font-black text-base shadow-lg hover:opacity-95 transition">
                      ✅ 送出答案
                    </button>
                  `}
                </div>
              </div>
            `;
          }

          this.startQuestionTimer(room.meta?.timerEndAt || Date.now() + 60000, q.id, idx, questions.length);
        }

        const p1Done = Boolean(ans.p1?.submitted);
        const p2Done = Boolean(ans.p2?.submitted);
        const p1StatusText = isAboutMe && q.author === "p1" ? "出題者（免作答）🤫" : (p1Done ? "已鎖定 ✅" : "思考中… 💭");
        const p2StatusText = isAboutMe && q.author === "p2" ? "出題者（免作答）🤫" : (p2Done ? "已鎖定 ✅" : "思考中… 💭");
        const p1StatusDone = (isAboutMe && q.author === "p1") || p1Done;
        const p2StatusDone = (isAboutMe && q.author === "p2") || p2Done;

        if (isBigscreenHost) {
          const s1 = document.getElementById("ans-status-p1");
          const s2 = document.getElementById("ans-status-p2");
          if (s1) {
            s1.innerHTML = `
              <div class="text-3xl mb-1">${preset.p1Emoji}</div>
              <div class="font-bold text-lg text-warmdark">${escapeHtml(p1.name)}</div>
              <div class="mt-1.5 text-sm font-bold ${p1StatusDone ? 'text-emerald-600' : 'text-amber-600'}">${p1StatusText}</div>
            `;
          }
          if (s2) {
            s2.innerHTML = `
              <div class="text-3xl mb-1">${preset.p2Emoji}</div>
              <div class="font-bold text-lg text-warmdark">${escapeHtml(p2.name)}</div>
              <div class="mt-1.5 text-sm font-bold ${p2StatusDone ? 'text-emerald-600' : 'text-amber-600'}">${p2StatusText}</div>
            `;
          }
        } else {
          const ms = document.getElementById("mobile-ans-status");
          if (ms) {
            ms.innerHTML = `
              <span class="px-3 py-1 rounded-full ${p1StatusDone ? 'bg-emerald-100 text-emerald-700' : 'bg-white border border-champagne/30 text-warmdark/70'} font-bold">
                ${preset.p1Emoji} ${escapeHtml(p1.name)}：${p1StatusText}
              </span>
              <span class="px-3 py-1 rounded-full ${p2StatusDone ? 'bg-emerald-100 text-emerald-700' : 'bg-white border border-champagne/30 text-warmdark/70'} font-bold">
                ${preset.p2Emoji} ${escapeHtml(p2.name)}：${p2StatusText}
              </span>
            `;
          }
          if (!isMyOwnAboutMeQ && myAns?.submitted) {
            const area = document.getElementById("answer-input-area");
            if (area && !area.dataset.locked) {
              area.dataset.locked = "1";
              area.innerHTML = `
                <div class="text-center py-4">
                  <div class="text-4xl mb-2">🔒</div>
                  <div class="font-black text-emerald-600 text-lg mb-1">答案已鎖定！</div>
                  <div class="text-sm font-bold text-warmdark bg-cream rounded-xl p-3 border border-champagne/30 inline-block max-w-full break-words">
                    「${escapeHtml(myAns.text)}」
                  </div>
                  <p class="text-xs text-warmdark/55 mt-3">等待對方送出後自動進入下一題…</p>
                </div>
              `;
            }
          }
        }
      },

      selectChoiceOption(optIndex) {
        const idx = State.room?.meta?.currentQuestionIndex || 0;
        const q = State.room?.questions?.[idx];
        if (!q || !q.options?.[optIndex]) return;
        State.selectedChoiceOption = q.options[optIndex];
        SFX.tick();

        document.querySelectorAll(".choice-opt-btn").forEach((btn, i) => {
          const selected = i === optIndex;
          btn.className = `choice-opt-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 flex items-center gap-3 transition ${selected
              ? "border-rosecoral bg-blush/70 shadow-md scale-[1.01]"
              : "border-champagne/35 bg-white hover:border-rosecoral"
            }`;
        });
      },

      startQuestionTimer(timerEndAt, qId, idx, totalQuestions) {
        clearInterval(State.timerInterval);
        const totalMs = (isPartyQuiz(State.room) ? (State.room?.meta?.questionSeconds || 30) : 60) * 1000;
        const circumference = 326.73;

        const update = () => {
          const remainMs = Math.max(0, timerEndAt - Date.now());
          const sec = Math.ceil(remainMs / 1000);
          const ratio = remainMs / totalMs;

          const numEl = document.getElementById("timer-num");
          if (numEl) {
            numEl.textContent = State.role === "host" ? `${sec}` : `${sec}s`;
            numEl.classList.toggle("timer-urgent", sec <= 10 && sec > 0);
          }
          const ringEl = document.getElementById("timer-ring");
          if (ringEl) ringEl.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
          const barEl = document.getElementById("timer-bar");
          if (barEl) barEl.style.width = `${Math.max(0, ratio * 100)}%`;

          if (sec <= 10 && sec > 0 && sec !== State.lastTickSec) {
            State.lastTickSec = sec;
            SFX.tick();
          }

          if (remainMs <= 0) {
            clearInterval(State.timerInterval);
            if (!State.timeoutSubmitLock) {
              State.timeoutSubmitLock = true;
              if (isPartyQuiz(State.room)) {
                if (State.isHost) {
                  setTimeout(async () => {
                    const latest = State.room;
                    if (latest?.meta?.status === "ANSWERING" && latest?.meta?.currentQuestionIndex === idx) {
                      await DB.patchPath(State.roomId, "meta", { status: "REVEAL", revealStep: "JUDGED" });
                    }
                  }, 700);
                }
                return;
              }
              const isAboutMe = State.room?.meta?.questionMode === "about_me";
              const qCur = State.room?.questions?.[idx];
              const responder = qCur?.responder || (qCur?.author === "p1" ? "p2" : "p1");
              if (State.role !== "host" && (!isAboutMe || State.role === responder)) {
                const existing = State.room?.answers?.[qId]?.[State.role];
                if (!existing?.submitted) this.submitAnswer(true);
              }
              if (State.isHost) {
                setTimeout(async () => {
                  const latest = State.room;
                  if (latest?.meta?.status === "ANSWERING" && latest?.meta?.currentQuestionIndex === idx) {
                    const curAns = latest.answers?.[qId] || {};
                    if (isAboutMe) {
                      if (!curAns[responder]?.submitted) {
                        await DB.updatePath(State.roomId, `answers/${qId}/${responder}`, { text: "（來不及作答💦）", submitted: true });
                      }
                    } else {
                      if (!curAns.p1?.submitted) await DB.updatePath(State.roomId, `answers/${qId}/p1`, { text: "（來不及作答💦）", submitted: true });
                      if (!curAns.p2?.submitted) await DB.updatePath(State.roomId, `answers/${qId}/p2`, { text: "（來不及作答💦）", submitted: true });
                    }
                    await this.advanceFromAnswering(idx, totalQuestions);
                  }
                }, 900);
              }
            }
          }
        };

        update();
        State.timerInterval = setInterval(update, 200);
      },

      async submitAnswer(isTimeout = false) {
        if (!State.roomId || State.role === "host") return;
        const idx = State.room?.meta?.currentQuestionIndex || 0;
        const q = State.room?.questions?.[idx];
        const qId = `q_${idx}`;
        const isChoice = q?.type === "choice" && Array.isArray(q.options) && q.options.length >= 2;

        let raw = "";
        if (isChoice) {
          raw = State.selectedChoiceOption || "";
          if (!raw && !isTimeout) {
            UI.toast("請先點選一個選項再鎖定喔！", "error");
            return;
          }
        } else {
          raw = (document.getElementById("my-answer-input")?.value || "").trim();
          if (!raw && !isTimeout) {
            UI.toast("請輸入答案再送出喔！", "error");
            return;
          }
        }

        const finalText = raw || "（來不及作答💦）";
        if (!isTimeout) SFX.submit();
        await DB.updatePath(State.roomId, `answers/${qId}/${State.role}`, {
          text: finalText,
          submitted: true
        });
      },

      /* -------------------------------------------------------------------
       * 階段 4：逐題揭曉與判定（REVEAL：選擇題翻牌即直接顯示是否正確）
       * ------------------------------------------------------------------- */
      renderReveal(room) {
        if (isPartyQuiz(room)) {
          this.renderPartyQuizReveal(room);
          return;
        }
        clearInterval(State.timerInterval);
        const idx = room.meta?.currentQuestionIndex || 0;
        const questions = room.questions || [];
        const q = questions[idx];
        if (!q) return;

        const preset = getPreset(room);
        const isAboutMe = room.meta?.questionMode === "about_me";
        const step = room.meta?.revealStep || "HIDDEN";
        const viewKey = `REVEAL_${idx}_${step}_${State.isHost}`;
        const p1 = room.players?.p1 || {};
        const p2 = room.players?.p2 || {};
        const ans = room.answers?.[q.id] || {};
        const judgment = room.judgments?.[q.id];
        const score = computeScore(room);
        const pk = isAboutMe ? computeAboutMeScores(room) : null;
        const authorName = q.author === "p1" ? p1.name : p2.name;
        const authorEmoji = q.author === "p1" ? preset.p1Emoji : preset.p2Emoji;
        const responder = q.responder || (q.author === "p1" ? "p2" : "p1");
        const responderName = responder === "p1" ? p1.name : p2.name;
        const responderEmoji = responder === "p1" ? preset.p1Emoji : preset.p2Emoji;
        const isChoice = q.type === "choice";
        const exactChoiceMatch = isAboutMe
          ? Boolean(isChoice && q.correctAnswer && ans[responder]?.text === q.correctAnswer)
          : Boolean(
              isChoice &&
              ans.p1?.text &&
              ans.p2?.text &&
              ans.p1.text === ans.p2.text &&
              ans.p1.text !== "（來不及作答💦）"
            );

        if (State.renderedViewKey !== viewKey) {
          const prevKey = State.renderedViewKey;
          State.renderedViewKey = viewKey;

          if (prevKey.startsWith(`REVEAL_${idx}_HIDDEN`) && step === "SHOWN") {
            SFX.flip();
          } else if (
            (prevKey.startsWith(`REVEAL_${idx}_SHOWN`) || prevKey.startsWith(`REVEAL_${idx}_HIDDEN`)) &&
            step === "JUDGED"
          ) {
            if (prevKey.startsWith(`REVEAL_${idx}_HIDDEN`)) SFX.flip();
            if (judgment === true) {
              SFX.match();
              confetti({ particleCount: 55, spread: 70, origin: { y: 0.65 }, colors: ["#E85D75", "#D4A373", "#FF9EAA", "#FFFFFF"] });
            } else {
              SFX.miss();
            }
          }

          const isFlipped = step === "SHOWN" || step === "JUDGED";
          const isLast = idx + 1 >= questions.length;

          const cards = isAboutMe
            ? [
                {
                  emoji: authorEmoji,
                  frontTitle: `${authorName} 的標準答案`,
                  backLabel: `${authorEmoji} ${authorName} 的標準答案`,
                  text: q.correctAnswer || "（未設定）",
                  highlight: isFlipped ? "border-emerald-400 bg-emerald-50/35" : ""
                },
                {
                  emoji: responderEmoji,
                  frontTitle: `${responderName} 的回答`,
                  backLabel: `${responderEmoji} ${responderName} ${isChoice ? "選擇了" : "回答"}`,
                  text: ans[responder]?.text || "（未作答）",
                  highlight: isFlipped && step === "JUDGED"
                    ? (judgment ? "border-emerald-400 bg-emerald-50/40" : "border-rose-300 bg-rose-50/40")
                    : ""
                }
              ]
            : [
                {
                  emoji: preset.p1Emoji,
                  frontTitle: `${p1.name} 的答案`,
                  backLabel: `${preset.p1Emoji} ${p1.name} ${isChoice ? "選擇了" : "回答"}`,
                  text: ans.p1?.text || "（未作答）",
                  highlight: isFlipped && step === "JUDGED" && isChoice
                    ? (judgment ? "border-emerald-400 bg-emerald-50/40" : "border-rose-300 bg-rose-50/40")
                    : ""
                },
                {
                  emoji: preset.p2Emoji,
                  frontTitle: `${p2.name} 的答案`,
                  backLabel: `${preset.p2Emoji} ${p2.name} ${isChoice ? "選擇了" : "回答"}`,
                  text: ans.p2?.text || "（未作答）",
                  highlight: isFlipped && step === "JUDGED" && isChoice
                    ? (judgment ? "border-emerald-400 bg-emerald-50/40" : "border-rose-300 bg-rose-50/40")
                    : ""
                }
              ];

          const app = document.getElementById("app");
          app.innerHTML = `
            <div class="w-full max-w-4xl mx-auto text-center">
              <div class="flex flex-wrap items-center justify-center gap-2.5 mb-4">
                <span class="px-3.5 py-1 rounded-full bg-warmdark text-white font-bold text-xs sm:text-sm">第 ${idx + 1} / ${questions.length} 題揭曉</span>
                <span class="px-3.5 py-1 rounded-full bg-blush text-rosecoral font-bold text-xs sm:text-sm">
                  ${isAboutMe ? "🧠 了解度 PK" : (isChoice ? "☑️ 默契選擇題" : "✍️ 自由問答題")}
                </span>
                <span class="px-3.5 py-1 rounded-full bg-white border border-champagne/40 text-warmdark/80 font-bold text-xs sm:text-sm">
                  ${isAboutMe ? `關於 ${escapeHtml(authorName)}・${escapeHtml(responderName)} 作答` : `出題者：${escapeHtml(authorName)}`}
                </span>
                ${isAboutMe ? `
                  <span class="px-3.5 py-1 rounded-full bg-rosecoral/15 text-rosecoral font-black text-xs sm:text-sm ${step === 'JUDGED' && judgment ? 'animate-pop' : ''}">
                    🏆 ${escapeHtml(p1.name)} ${pk.p1Correct}/${pk.p1Total}  VS  ${escapeHtml(p2.name)} ${pk.p2Correct}/${pk.p2Total}
                  </span>
                ` : `
                  <span class="px-3.5 py-1 rounded-full bg-rosecoral/15 text-rosecoral font-black text-xs sm:text-sm ${step === 'JUDGED' && judgment ? 'animate-pop' : ''}">
                    ❤️ 目前默契：${score} 分
                  </span>
                `}
              </div>

              <div class="party-card rounded-3xl p-6 sm:p-8 mb-6">
                <h2 class="text-2xl sm:text-4xl font-black text-warmdark leading-snug">${escapeHtml(q.text)}</h2>
              </div>

              <!-- 3D Flip Cards -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                ${cards.map(item => `
                  <div class="flip-scene">
                    <div class="flip-card ${isFlipped ? 'is-flipped' : ''}">
                      <div class="flip-face flip-front">
                        <div class="text-4xl mb-2">${item.emoji}</div>
                        <div class="text-lg font-black mb-1">${escapeHtml(item.frontTitle)}</div>
                        <div class="text-xs opacity-75 tracking-widest">✨ 準備翻牌 ✨</div>
                      </div>
                      <div class="flip-face flip-back ${item.highlight}">
                        <div class="text-xs font-bold text-champagne uppercase tracking-wider mb-2">${escapeHtml(item.backLabel)}</div>
                        <div class="text-2xl sm:text-3xl font-black text-warmdark break-words max-w-full leading-snug">
                          ${escapeHtml(item.text)}
                        </div>
                      </div>
                    </div>
                  </div>
                `).join("")}
              </div>

              <!-- Judgment Result Banner (Choice auto-judged immediately on flip!) -->
              ${step === "JUDGED" ? `
                <div class="mb-6 animate-pop">
                  ${judgment ? `
                    <div class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-white font-black text-lg shadow-lg">
                      ${isAboutMe
                        ? `✅ 正確！${escapeHtml(responderName)} 答對了（+1 分）`
                        : (isChoice ? "✅ 正確！兩人選到完全一樣的答案（+1 分）" : "❤️ 默契一致！總分 +1")}
                    </div>
                  ` : `
                    <div class="inline-flex flex-col items-center gap-1.5">
                      <div class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-100 border border-rose-300 text-rose-800 font-black text-lg">
                        ${isAboutMe
                          ? `❌ 錯誤！${escapeHtml(responderName)} 沒猜中（+0 分）`
                          : (isChoice ? "❌ 錯誤！兩人選擇不一致（+0 分）" : "😂 差太遠啦！這題 +0")}
                      </div>
                      ${isAboutMe && q.correctAnswer ? `
                        <div class="text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 px-4 py-1 rounded-full border border-emerald-200">
                          正確答案：${escapeHtml(q.correctAnswer)}
                        </div>
                      ` : ""}
                    </div>
                  `}
                </div>
              ` : ""}

              <!-- Host Controls vs Guest Hint -->
              ${State.isHost ? `
                <div class="flex flex-wrap items-center justify-center gap-3">
                  ${step === "HIDDEN" ? `
                    <button onclick="App.revealFlip()" class="px-10 py-4 rounded-2xl bg-gradient-to-r from-rosecoral to-pink-500 text-white font-black text-lg shadow-xl hover:scale-[1.02] transition">
                      ✨ 翻牌揭曉${isChoice ? "（自動判定對錯）" : ""}
                    </button>
                  ` : ""}

                  ${step === "SHOWN" ? `
                    <button onclick="App.judgeAnswer(true)" class="flex-1 sm:flex-none px-8 py-4 rounded-2xl bg-emerald-500 text-white font-black text-lg shadow-lg hover:scale-[1.02] transition">
                      ${isAboutMe ? "✅ 答對了 (+1)" : "❤️ 默契一致 (+1)"}
                    </button>
                    <button onclick="App.judgeAnswer(false)" class="flex-1 sm:flex-none px-8 py-4 rounded-2xl bg-white border-2 border-champagne/60 text-warmdark font-black text-lg shadow hover:bg-blush transition">
                      ${isAboutMe ? "❌ 沒猜中 (+0)" : "😂 差太遠了 (+0)"}
                    </button>
                  ` : ""}

                  ${step === "JUDGED" ? `
                    <button onclick="App.nextRevealQuestion()" class="px-10 py-4 rounded-2xl bg-warmdark text-white font-black text-lg shadow-xl hover:bg-rosecoral transition">
                      ${isLast ? (isAboutMe ? "🏆 查看了解度 PK 結果" : "📊 查看最終默契報告") : "下一題 ➔"}
                    </button>
                  ` : ""}
                </div>
              ` : `
                <p class="text-xs sm:text-sm text-warmdark/55 font-medium">
                  ${step === "HIDDEN" ? "等待主控端翻牌揭曉…" : step === "SHOWN" ? "核對答案中，等待主控端判定結果！" : "等待主控端進入下一題…"}
                </p>
              `}
            </div>
          `;
        }
      },

      async revealFlip() {
        const room = State.room;
        const idx = room?.meta?.currentQuestionIndex || 0;
        const q = room?.questions?.[idx];
        // 選擇題有明確對錯標準：翻牌直接自動判定並顯示是否正確
        if (q && q.type === "choice") {
          const isAboutMe = room.meta?.questionMode === "about_me";
          const ans = room.answers?.[q.id] || {};
          const responder = q.responder || (q.author === "p1" ? "p2" : "p1");
          const isCorrect = isAboutMe
            ? Boolean(q.correctAnswer && ans[responder]?.text === q.correctAnswer)
            : Boolean(
                ans.p1?.text &&
                ans.p2?.text &&
                ans.p1.text === ans.p2.text &&
                ans.p1.text !== "（來不及作答💦）"
              );
          await DB.updatePath(State.roomId, `judgments/${q.id}`, isCorrect);
          await DB.updatePath(State.roomId, "meta/revealStep", "JUDGED");
          return;
        }
        await DB.updatePath(State.roomId, "meta/revealStep", "SHOWN");
      },

      async judgeAnswer(isMatch) {
        const idx = State.room?.meta?.currentQuestionIndex || 0;
        const qId = `q_${idx}`;
        await DB.updatePath(State.roomId, `judgments/${qId}`, isMatch);
        await DB.updatePath(State.roomId, "meta/revealStep", "JUDGED");
      },

      async nextRevealQuestion() {
        const idx = State.room?.meta?.currentQuestionIndex || 0;
        const total = State.room?.questions?.length || 10;
        if (isPartyQuiz(State.room)) {
          if (idx + 1 < total) {
            const sec = State.room?.meta?.questionSeconds || 30;
            await DB.patchPath(State.roomId, "meta", {
              status: "ANSWERING",
              currentQuestionIndex: idx + 1,
              timerEndAt: Date.now() + sec * 1000,
              revealStep: "HIDDEN"
            });
          } else {
            SFX.celebrate();
            await DB.updatePath(State.roomId, "meta/status", "SUMMARY");
          }
          return;
        }
        if (idx + 1 < total) {
          await DB.patchPath(State.roomId, "meta", { currentQuestionIndex: idx + 1, revealStep: "HIDDEN" });
        } else {
          SFX.celebrate();
          await DB.updatePath(State.roomId, "meta/status", "SUMMARY");
        }
      },

      /* -------------------------------------------------------------------
       * 階段 5：默契總結／了解度 PK 總結（SUMMARY）
       * ------------------------------------------------------------------- */
      renderSummary(room) {
        if (isPartyQuiz(room)) {
          this.renderPartyQuizSummary(room);
          return;
        }
        const viewKey = `SUMMARY_${State.isHost}`;
        if (State.renderedViewKey === viewKey) return;
        State.renderedViewKey = viewKey;

        const preset = getPreset(room);
        const isAboutMe = room.meta?.questionMode === "about_me";
        const score = computeScore(room);
        const total = room.questions?.length || 10;
        const tier = getScoreTier(score);
        const p1 = room.players?.p1 || {};
        const p2 = room.players?.p2 || {};
        const questions = room.questions || [];
        const pk = isAboutMe ? computeAboutMeScores(room) : null;

        let pkHeadline = "";
        let pkDesc = "";
        if (isAboutMe) {
          if (pk.p1Correct > pk.p2Correct) {
            pkHeadline = `🏆 ${p1.name} 更了解 ${p2.name}！`;
            pkDesc = `${p1.name} 答對 ${pk.p1Correct}/${pk.p1Total} 題勝出！${p2.name} 今晚要記得兌現小約定喔 😏`;
          } else if (pk.p2Correct > pk.p1Correct) {
            pkHeadline = `🏆 ${p2.name} 更了解 ${p1.name}！`;
            pkDesc = `${p2.name} 答對 ${pk.p2Correct}/${pk.p2Total} 題勝出！${p1.name} 今晚要記得兌現小約定喔 😏`;
          } else {
            pkHeadline = "🤝 平手！你們對彼此一樣了解！";
            pkDesc = `雙方都答對 ${pk.p1Correct}/${pk.p1Total} 題，根本是雙向奔赴的最佳拍檔 ✨`;
          }
        }

        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 }, colors: ["#E85D75", "#D4A373", "#FFD6E0"] });

        const app = document.getElementById("app");
        app.innerHTML = `
          <div class="w-full max-w-3xl mx-auto text-center animate-pop">
            <div class="party-card rounded-[2rem] p-7 sm:p-10 mb-6">
              ${isAboutMe ? `
                <div class="inline-block px-4 py-1 rounded-full bg-blush text-rosecoral font-bold text-sm mb-4">🧠 了解度 PK 最終結果</div>
                <div class="grid grid-cols-2 gap-3 sm:gap-5 max-w-lg mx-auto mb-5">
                  <div class="p-4 sm:p-5 rounded-2xl border-2 ${pk.p1Correct >= pk.p2Correct ? 'border-rosecoral bg-blush/50 shadow-md' : 'border-champagne/30 bg-white'}">
                    <div class="text-xs font-bold text-warmdark/65 mb-1">${preset.p1Emoji} ${escapeHtml(p1.name)} 了解 ${escapeHtml(p2.name)}</div>
                    <div class="text-4xl sm:text-5xl font-black text-rosecoral">${pk.p1Correct} <span class="text-lg text-warmdark/40">/ ${pk.p1Total}</span></div>
                  </div>
                  <div class="p-4 sm:p-5 rounded-2xl border-2 ${pk.p2Correct >= pk.p1Correct ? 'border-rosecoral bg-blush/50 shadow-md' : 'border-champagne/30 bg-white'}">
                    <div class="text-xs font-bold text-warmdark/65 mb-1">${preset.p2Emoji} ${escapeHtml(p2.name)} 了解 ${escapeHtml(p1.name)}</div>
                    <div class="text-4xl sm:text-5xl font-black text-rosecoral">${pk.p2Correct} <span class="text-lg text-warmdark/40">/ ${pk.p2Total}</span></div>
                  </div>
                </div>
                <h1 class="text-2xl sm:text-4xl font-black text-rosecoral mb-2">${escapeHtml(pkHeadline)}</h1>
                <p class="text-sm sm:text-base text-warmdark/75 max-w-xl mx-auto leading-relaxed mb-6">${escapeHtml(pkDesc)}</p>
              ` : `
                <div class="inline-block px-4 py-1 rounded-full bg-blush text-rosecoral font-bold text-sm mb-3">${tier.badge}</div>
                <div class="text-6xl sm:text-7xl font-black text-rosecoral mb-2">${score} <span class="text-2xl text-warmdark/40">/ ${total}</span></div>
                <h1 class="text-3xl sm:text-4xl font-black ${tier.color} mb-3">${tier.title}</h1>
                <p class="text-sm sm:text-lg text-warmdark/75 max-w-xl mx-auto leading-relaxed mb-6">${tier.desc}</p>
              `}

              <div class="bg-gradient-to-r from-blush to-amber-50 border border-champagne/40 rounded-2xl p-5 max-w-lg mx-auto mb-6">
                <div class="text-xs font-bold text-champagne uppercase tracking-widest mb-1">💌 今晚專屬小約定／懲罰</div>
                <div class="text-lg sm:text-xl font-black text-warmdark">${escapeHtml(room.meta?.punishment || preset.punishment)}</div>
                ${!isAboutMe && score <= 2 ? `<div class="text-xs text-rosecoral font-bold mt-1">⚡ 平行宇宙成就觸發：小懲罰直接加倍！</div>` : ""}
              </div>

              ${State.isHost ? `
                <button onclick="App.goToScratch()" class="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-rosecoral to-amber-500 text-white font-black text-lg shadow-xl hover:scale-[1.02] transition">
                  🎁 開啟派對終極驚喜
                </button>
              ` : `
                <p class="text-sm text-rosecoral font-bold animate-pulse">🎁 準備好迎接主控端開啟終極驚喜了嗎…</p>
              `}
            </div>

            <details class="party-card rounded-3xl p-5 text-left">
              <summary class="cursor-pointer font-bold text-warmdark flex items-center justify-between list-none">
                <span>📋 點此回顧 10 題完整對照清單</span>
                <span class="text-xs text-rosecoral">展開 / 收合 ▼</span>
              </summary>
              <div class="mt-4 space-y-3">
                ${questions.map((q, i) => {
          const ans = room.answers?.[q.id] || {};
          const ok = Boolean(room.judgments?.[q.id]);
          const authorName = q.author === "p1" ? p1.name : p2.name;
          const responder = q.responder || (q.author === "p1" ? "p2" : "p1");
          const responderName = responder === "p1" ? p1.name : p2.name;
          return `
                    <div class="p-3.5 rounded-2xl bg-cream border border-champagne/25">
                      <div class="flex items-start justify-between gap-2 mb-2">
                        <div class="font-bold text-sm text-warmdark">
                          <span class="text-xs text-rosecoral mr-1">${q.type === 'choice' ? '[選擇]' : '[問答]'}</span>
                          Q${i + 1}. ${escapeHtml(q.text)}
                        </div>
                        <span class="shrink-0 text-xs font-bold px-2.5 py-0.5 rounded-full ${ok ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                          ${ok ? '✅ 答對' : '❌ 答錯'}
                        </span>
                      </div>
                      ${isAboutMe ? `
                        <div class="grid grid-cols-2 gap-2 text-xs">
                          <div class="bg-emerald-50/60 rounded-xl p-2.5 border border-emerald-200/70">
                            <span class="text-emerald-700 block mb-0.5">${escapeHtml(authorName)} 的標準答案</span>
                            <span class="font-bold text-warmdark">${escapeHtml(q.correctAnswer || "—")}</span>
                          </div>
                          <div class="bg-white rounded-xl p-2.5 border border-champagne/20">
                            <span class="text-warmdark/50 block mb-0.5">${escapeHtml(responderName)} 的回答</span>
                            <span class="font-bold text-warmdark">${escapeHtml(ans[responder]?.text || "—")}</span>
                          </div>
                        </div>
                      ` : `
                        <div class="grid grid-cols-2 gap-2 text-xs">
                          <div class="bg-white rounded-xl p-2.5 border border-champagne/20">
                            <span class="text-warmdark/50 block mb-0.5">${preset.p1Emoji} ${escapeHtml(p1.name)}</span>
                            <span class="font-bold text-warmdark">${escapeHtml(ans.p1?.text || "—")}</span>
                          </div>
                          <div class="bg-white rounded-xl p-2.5 border border-champagne/20">
                            <span class="text-warmdark/50 block mb-0.5">${preset.p2Emoji} ${escapeHtml(p2.name)}</span>
                            <span class="font-bold text-warmdark">${escapeHtml(ans.p2?.text || "—")}</span>
                          </div>
                        </div>
                      `}
                    </div>
                  `;
        }).join("")}
              </div>
            </details>
          </div>
        `;
      },

      /* -------------------------------------------------------------------
       * 多人同樂會：作答 / 逐題揭曉（投票統計＋正確率） / 最終多人排行榜
       * ------------------------------------------------------------------- */
      renderPartyQuizAnswering(room) {
        const idx = room.meta?.currentQuestionIndex || 0;
        const questions = room.questions || [];
        const q = questions[idx];
        if (!q) return;

        const viewKey = `PARTY_ANS_${idx}_${State.isHost ? "HOST" : State.role}`;
        const participants = getPartyParticipants(room);
        const ans = room.answers?.[q.id] || {};
        const answeredCount = participants.filter(p => ans[p.id]?.submitted).length;
        const myAns = !State.isHost ? ans[State.role] : null;
        const sec = room.meta?.questionSeconds || 30;

        if (State.renderedViewKey !== viewKey) {
          State.renderedViewKey = viewKey;
          State.lastTickSec = -1;
          State.timeoutSubmitLock = false;
          State.selectedChoiceOption = "";
          const app = document.getElementById("app");

          if (State.isHost) {
            app.innerHTML = `
              <div class="w-full max-w-4xl mx-auto text-center animate-pop">
                <div class="flex flex-wrap items-center justify-center gap-2.5 mb-5">
                  <span class="px-4 py-1.5 rounded-full bg-purple-600 text-white font-black text-base shadow">第 ${idx + 1} / ${questions.length} 題</span>
                  <span class="px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 font-bold text-sm">🎉 多人搶答中</span>
                  <span id="party-ans-counter" class="px-4 py-1.5 rounded-full bg-white border border-purple-200 text-warmdark font-black text-sm">
                    已作答：${answeredCount} / ${participants.length} 人
                  </span>
                </div>

                <div class="party-card rounded-[2rem] p-7 sm:p-10 mb-6">
                  <h1 class="text-3xl sm:text-5xl font-black text-warmdark leading-snug mb-6">${escapeHtml(q.text)}</h1>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-3xl mx-auto">
                    ${(q.options || []).map((opt, oi) => `
                      <div class="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-cream border border-champagne/35">
                        <span class="w-9 h-9 rounded-xl bg-purple-600 text-white font-black text-lg flex items-center justify-center shrink-0">${OPTION_LABELS[oi]}</span>
                        <span class="text-lg sm:text-xl font-bold text-warmdark">${escapeHtml(opt)}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>

                <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <div class="relative w-32 h-32 flex items-center justify-center shrink-0">
                    <svg class="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#F3E8FF" stroke-width="10"></circle>
                      <circle id="timer-ring" cx="60" cy="60" r="52" fill="none" stroke="#9333EA" stroke-width="10"
                        stroke-linecap="round" stroke-dasharray="326.73" stroke-dashoffset="0" style="transition: stroke-dashoffset 0.25s linear;"></circle>
                    </svg>
                    <div id="timer-num" class="absolute text-4xl font-black text-warmdark">${sec}</div>
                  </div>
                  <button onclick="App.hostEndPartyQuestionNow()"
                    class="px-6 py-3.5 rounded-2xl bg-warmdark text-white font-bold text-sm hover:bg-purple-600 transition shadow-lg">
                    ⏭️ 立刻結束作答並揭曉答案
                  </button>
                </div>
              </div>
            `;
          } else {
            app.innerHTML = `
              <div class="w-full max-w-lg mx-auto animate-pop">
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-1.5">
                    <span class="px-3 py-1 rounded-full bg-purple-600 text-white font-bold text-xs">第 ${idx + 1} / ${questions.length} 題</span>
                    <span id="party-mobile-counter" class="px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 font-bold text-[11px]">
                      ${answeredCount}/${participants.length} 人已答
                    </span>
                  </div>
                  <span id="timer-num" class="text-lg font-black text-purple-600 tabular-nums">${sec}s</span>
                </div>
                <div class="w-full h-2.5 bg-purple-100 rounded-full overflow-hidden mb-5">
                  <div id="timer-bar" class="h-full bg-gradient-to-r from-purple-500 to-rosecoral transition-all duration-200" style="width:100%"></div>
                </div>

                <div class="party-card rounded-3xl p-6 mb-4 text-center">
                  <h2 class="text-xl sm:text-2xl font-black text-warmdark leading-relaxed">${escapeHtml(q.text)}</h2>
                </div>

                <div id="answer-input-area" class="party-card rounded-3xl p-5">
                  <p class="text-xs font-bold text-warmdark/70 mb-3">選出你認為的正確答案！</p>
                  <div id="choice-options-grid" class="space-y-2.5 mb-4">
                    ${(q.options || []).map((opt, oi) => `
                      <button type="button" data-opt-index="${oi}" onclick="App.selectChoiceOption(${oi})"
                        class="choice-opt-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-champagne/35 bg-white hover:border-purple-500 flex items-center gap-3 transition">
                        <span class="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 font-black text-sm flex items-center justify-center shrink-0">${OPTION_LABELS[oi]}</span>
                        <span class="font-bold text-warmdark text-sm sm:text-base">${escapeHtml(opt)}</span>
                      </button>
                    `).join("")}
                  </div>
                  <button id="btn-submit-answer" onclick="App.submitAnswer(false)"
                    class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-rosecoral text-white font-black text-base shadow-lg hover:opacity-95 transition">
                    ✅ 鎖定這個選項
                  </button>
                </div>
              </div>
            `;
          }

          this.startQuestionTimer(room.meta?.timerEndAt || Date.now() + sec * 1000, q.id, idx, questions.length);
        }

        const hc = document.getElementById("party-ans-counter");
        if (hc) hc.textContent = `已作答：${answeredCount} / ${participants.length} 人`;
        const mc = document.getElementById("party-mobile-counter");
        if (mc) mc.textContent = `${answeredCount}/${participants.length} 人已答`;

        if (!State.isHost && myAns?.submitted) {
          const area = document.getElementById("answer-input-area");
          if (area && !area.dataset.locked) {
            area.dataset.locked = "1";
            area.innerHTML = `
              <div class="text-center py-4">
                <div class="text-4xl mb-2">🔒</div>
                <div class="font-black text-emerald-600 text-lg mb-1">答案已鎖定！</div>
                <div class="text-sm font-bold text-warmdark bg-cream rounded-xl p-3 border border-champagne/30 inline-block max-w-full break-words">
                  「${escapeHtml(myAns.text)}」
                </div>
                <p class="text-xs text-warmdark/55 mt-3">等待大家作答完畢或倒數結束即刻揭曉…</p>
              </div>
            `;
          }
        }
      },

      renderPartyQuizReveal(room) {
        clearInterval(State.timerInterval);
        const idx = room.meta?.currentQuestionIndex || 0;
        const questions = room.questions || [];
        const q = questions[idx];
        if (!q) return;

        const viewKey = `PARTY_REVEAL_${idx}_${State.isHost ? "HOST" : State.role}`;
        if (State.renderedViewKey === viewKey) return;
        State.renderedViewKey = viewKey;

        const participants = getPartyParticipants(room);
        const ans = room.answers?.[q.id] || {};
        const totalPlayers = Math.max(1, participants.length);
        const correctCount = participants.filter(p => ans[p.id]?.text === q.correctAnswer).length;
        const qAccuracy = Math.round((correctCount / totalPlayers) * 100);
        const leaderboard = computePartyLeaderboard(room, idx);
        const myRankObj = !State.isHost ? leaderboard.find(p => p.id === State.role) : null;
        const myAnsText = !State.isHost ? (ans[State.role]?.text || "") : "";
        const iWasRight = !State.isHost && myAnsText && myAnsText === q.correctAnswer;
        const isLast = idx + 1 >= questions.length;

        if (State.isHost) {
          SFX.match();
          confetti({ particleCount: 45, spread: 70, origin: { y: 0.65 }, colors: ["#9333EA", "#E85D75", "#10B981"] });
        } else if (iWasRight) {
          SFX.match();
          confetti({ particleCount: 55, spread: 70, origin: { y: 0.65 }, colors: ["#10B981", "#E85D75", "#F59E0B"] });
        } else {
          SFX.miss();
        }

        const app = document.getElementById("app");
        app.innerHTML = `
          <div class="w-full max-w-4xl mx-auto text-center animate-pop">
            <div class="flex flex-wrap items-center justify-center gap-2 mb-4">
              <span class="px-3.5 py-1 rounded-full bg-warmdark text-white font-bold text-xs sm:text-sm">第 ${idx + 1} / ${questions.length} 題揭曉</span>
              <span class="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-black text-xs sm:text-sm">
                🎯 本題全場答對率：${qAccuracy}%（${correctCount} / ${participants.length} 人）
              </span>
            </div>

            <div class="party-card rounded-3xl p-5 sm:p-7 mb-5">
              <h2 class="text-xl sm:text-3xl font-black text-warmdark mb-4">${escapeHtml(q.text)}</h2>

              ${!State.isHost ? `
                <div class="mb-4 inline-flex flex-col items-center gap-1">
                  <div class="px-5 py-2.5 rounded-full font-black text-base shadow ${iWasRight ? 'bg-emerald-500 text-white' : 'bg-rose-100 text-rose-800 border border-rose-300'}">
                    ${iWasRight ? "🎉 你答對了！" : (myAnsText ? `❌ 差一點！你選了「${escapeHtml(myAnsText)}」` : "⏰ 本題未作答")}
                  </div>
                  ${myRankObj ? `
                    <div class="text-xs font-bold text-purple-700 mt-1">
                      你的目前戰績：答對 ${myRankObj.correct} / ${idx + 1} 題（正確率 ${myRankObj.accuracy}%）
                    </div>
                  ` : ""}
                </div>
              ` : ""}

              <!-- Option Vote Distribution Bar Chart -->
              <div class="space-y-2.5 text-left max-w-2xl mx-auto">
                ${(q.options || []).map((opt, oi) => {
                  const isCorrect = opt === q.correctAnswer;
                  const count = participants.filter(p => ans[p.id]?.text === opt).length;
                  const pct = Math.round((count / totalPlayers) * 100);
                  return `
                    <div class="p-3 rounded-2xl border-2 ${isCorrect ? 'border-emerald-400 bg-emerald-50/70' : 'border-champagne/25 bg-white'}">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <div class="flex items-center gap-2 font-bold text-sm sm:text-base text-warmdark">
                          <span class="w-7 h-7 rounded-lg ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-blush text-warmdark/70'} font-black text-xs flex items-center justify-center shrink-0">
                            ${isCorrect ? "✓" : OPTION_LABELS[oi]}
                          </span>
                          <span>${escapeHtml(opt)}</span>
                          ${isCorrect ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500 text-white font-black">正確答案</span>` : ""}
                        </div>
                        <span class="text-xs font-black ${isCorrect ? 'text-emerald-700' : 'text-warmdark/60'} shrink-0">${count} 人 (${pct}%)</span>
                      </div>
                      <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div class="h-full rounded-full transition-all duration-500 ${isCorrect ? 'bg-emerald-500' : 'bg-purple-300'}" style="width:${pct}%"></div>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Live Top 5 Leaderboard -->
            <div class="party-card rounded-3xl p-5 mb-5 text-left max-w-2xl mx-auto">
              <div class="text-xs font-black text-purple-700 mb-3">🏆 目前即時排行榜（依答對率）</div>
              <div class="space-y-2">
                ${leaderboard.slice(0, 5).map((p, rIdx) => {
                  const medal = rIdx === 0 ? "🥇" : rIdx === 1 ? "🥈" : rIdx === 2 ? "🥉" : `#${rIdx + 1}`;
                  return `
                    <div class="flex items-center justify-between px-3.5 py-2 rounded-xl ${p.id === State.role ? 'bg-purple-50 border border-purple-300' : 'bg-cream/80'}">
                      <div class="flex items-center gap-2.5 font-bold text-sm text-warmdark">
                        <span class="w-6 text-center">${medal}</span>
                        <span>${escapeHtml(p.name)}</span>
                      </div>
                      <div class="text-xs font-black text-purple-700">
                        ${p.correct}/${idx + 1} 題・<span class="text-rosecoral">${p.accuracy}%</span>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            ${State.isHost ? `
              <button onclick="App.nextRevealQuestion()"
                class="px-10 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-rosecoral text-white font-black text-lg shadow-xl hover:scale-[1.02] transition">
                ${isLast ? "🏆 查看最終多人正確率排行榜" : "下一題 ➔"}
              </button>
            ` : `
              <p class="text-xs sm:text-sm text-warmdark/55 font-medium">等待主持人進入下一題…</p>
            `}
          </div>
        `;
      },

      renderPartyQuizSummary(room) {
        const viewKey = `PARTY_SUMMARY_${State.isHost}`;
        if (State.renderedViewKey === viewKey) return;
        State.renderedViewKey = viewKey;

        const leaderboard = computePartyLeaderboard(room);
        const totalQs = (room.questions || []).length || 1;
        const avgAcc = leaderboard.length > 0
          ? Math.round(leaderboard.reduce((sum, p) => sum + p.accuracy, 0) / leaderboard.length)
          : 0;
        const topPlayer = leaderboard[0];

        confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 }, colors: ["#9333EA", "#E85D75", "#F59E0B", "#10B981"] });

        const app = document.getElementById("app");
        app.innerHTML = `
          <div class="w-full max-w-3xl mx-auto text-center animate-pop">
            <div class="party-card rounded-[2rem] p-6 sm:p-9 mb-6">
              <div class="inline-block px-4 py-1 rounded-full bg-purple-100 text-purple-700 font-bold text-sm mb-3">
                🏆 ${escapeHtml(room.meta?.title || "同樂會")}・最終排行榜
              </div>
              ${topPlayer ? `
                <h1 class="text-2xl sm:text-4xl font-black text-warmdark mb-1.5">
                  👑 冠軍：${escapeHtml(topPlayer.name)}（正確率 ${topPlayer.accuracy}%）
                </h1>
              ` : ""}
              <p class="text-xs sm:text-sm text-warmdark/65 mb-6">
                共 ${leaderboard.length} 位玩家參與・共 ${totalQs} 題・全場平均正確率 <b class="text-purple-700">${avgAcc}%</b>
              </p>

              <!-- Full Multi-player Accuracy Leaderboard -->
              <div class="space-y-2.5 text-left mb-6">
                ${leaderboard.map((p, rIdx) => {
                  const medal = rIdx === 0 ? "🥇" : rIdx === 1 ? "🥈" : rIdx === 2 ? "🥉" : `${rIdx + 1}`;
                  return `
                    <div class="p-3.5 rounded-2xl border ${rIdx === 0 ? 'border-amber-300 bg-amber-50/60 shadow-sm' : (p.id === State.role ? 'border-purple-300 bg-purple-50/60' : 'border-champagne/30 bg-white')}">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <div class="flex items-center gap-2.5">
                          <span class="w-7 h-7 rounded-full ${rIdx < 3 ? 'bg-white shadow-sm text-base' : 'bg-cream text-xs font-black text-warmdark/60'} flex items-center justify-center shrink-0">${medal}</span>
                          <span class="font-black text-sm sm:text-base text-warmdark">${escapeHtml(p.name)}</span>
                        </div>
                        <div class="text-right">
                          <span class="text-base sm:text-lg font-black text-purple-700">${p.accuracy}%</span>
                          <span class="text-xs text-warmdark/55 ml-1">(${p.correct}/${totalQs} 題)</span>
                        </div>
                      </div>
                      <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div class="h-full rounded-full ${rIdx === 0 ? 'bg-gradient-to-r from-amber-400 to-rosecoral' : 'bg-gradient-to-r from-purple-500 to-rosecoral'}" style="width:${p.accuracy}%"></div>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>

              ${State.isHost ? `
                <button onclick="App.goToScratch()" class="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-rosecoral text-white font-black text-lg shadow-xl hover:scale-[1.02] transition">
                  🎁 開啟同樂會終極驚喜刮刮樂
                </button>
              ` : `
                <p class="text-sm text-purple-700 font-bold animate-pulse">🎁 等待主持人開啟終極驚喜彩蛋…</p>
              `}
            </div>
          </div>
        `;
      },

      async goToScratch() {
        SFX.flip();
        await DB.updatePath(State.roomId, "meta/status", "SCRATCH");
      },

      /* -------------------------------------------------------------------
       * 階段 6：終極驚喜刮刮樂與華麗動畫（SCRATCH）
       * ------------------------------------------------------------------- */
      getSurprisePhotoSrc(room) {
        if (State.localPhotoDataUrl) return State.localPhotoDataUrl;
        if (room.scratch?.photoBase64) return room.scratch.photoBase64;
        const preset = getPreset(room);
        if (isPartyQuiz(room)) {
          const count = getPartyParticipants(room).length;
          return getDefaultPartyImage(room.meta?.title || "同樂會派對", `共 ${count} 位夥伴一起同樂`);
        }
        const p1 = room.players?.p1?.name || preset.p1Name;
        const p2 = room.players?.p2?.name || preset.p2Name;
        return getDefaultPartyImage(room.meta?.title || preset.title, `${p1} & ${p2}`);
      },

      renderScratch(room) {
        const revealed = Boolean(room.scratch?.revealed);
        const canSeePhoto = State.isHost || revealed;
        const viewKey = `SCRATCH_${State.isHost}_${canSeePhoto}`;
        const preset = getPreset(room);

        if (State.renderedViewKey !== viewKey) {
          State.renderedViewKey = viewKey;
          const app = document.getElementById("app");
          const photoSrc = this.getSurprisePhotoSrc(room);
          const title = room.meta?.title || preset.title;
          const p1 = room.players?.p1?.name || preset.p1Name;
          const p2 = room.players?.p2?.name || preset.p2Name;
          const isAboutMe = room.meta?.questionMode === "about_me";
          const isParty = isPartyQuiz(room);
          const score = computeScore(room);
          const pk = isAboutMe ? computeAboutMeScores(room) : null;
          const partyLb = isParty ? computePartyLeaderboard(room) : null;
          const partyAvg = isParty && partyLb.length > 0
            ? Math.round(partyLb.reduce((s, x) => s + x.accuracy, 0) / partyLb.length)
            : 0;
          const scoreLine = isParty
            ? `共 ${partyLb.length} 位玩家同樂・全場平均正確率 ${partyAvg}%`
            : isAboutMe
              ? `${escapeHtml(p1)} (${pk.p1Correct}/${pk.p1Total}) VS ${escapeHtml(p2)} (${pk.p2Correct}/${pk.p2Total})`
              : `${escapeHtml(p1)} ♥ ${escapeHtml(p2)}・默契指數 ${score}/10`;

          if (!canSeePhoto) {
            app.innerHTML = `
              <div class="party-card max-w-md mx-auto w-full rounded-3xl p-8 text-center animate-pop">
                <div id="guest-scratch-icon" class="text-6xl mb-4">✨</div>
                <h2 id="guest-scratch-title" class="text-2xl font-black text-warmdark mb-2">
                  快湊到主畫面一起刮開驚喜！
                </h2>
                <p id="guest-scratch-sub" class="text-sm text-warmdark/70 leading-relaxed">
                  等主畫面把金箔刮開後，你的手機也會同步放煙火並出現紀念拍立得供下載保存喔 🎇
                </p>
              </div>
            `;
          } else {
            app.innerHTML = `
              <div class="w-full max-w-2xl mx-auto text-center animate-pop">
                <div class="mb-4">
                  <span class="inline-block px-3.5 py-1 rounded-full bg-blush text-rosecoral text-xs font-bold mb-1.5">
                    🎁 終極驚喜刮刮樂
                  </span>
                  <h2 id="scratch-heading" class="text-2xl sm:text-3xl font-black text-warmdark">
                    ${revealed ? "🎉 驚喜揭曉！快下載紀念拍立得 ✨" : "用手指或滑鼠刮開專屬回憶 ✨"}
                  </h2>
                </div>

                <div class="flex justify-center mb-6">
                  <div id="polaroid-box" class="polaroid-frame w-full max-w-md ${revealed ? 'revealed' : ''}">
                    <div class="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-blush select-none">
                      <img id="surprise-img" src="${photoSrc}" alt="Party Surprise Photo" class="w-full h-full object-cover" />
                      ${State.isHost && !revealed ? `
                        <canvas id="scratch-canvas" class="absolute inset-0 w-full h-full"></canvas>
                        <button id="btn-reveal-all" onclick="App.triggerScratchReveal()"
                          class="absolute bottom-2.5 right-2.5 z-20 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur text-[11px] font-bold text-warmdark shadow hover:bg-white transition">
                          ✨ 一鍵全開
                        </button>
                      ` : ""}
                    </div>
                    <div id="polaroid-caption" class="pt-4 text-center transition-opacity duration-1000 ${revealed ? 'opacity-100' : 'opacity-30'}">
                      <div class="font-hand text-2xl sm:text-3xl font-bold text-warmdark">${escapeHtml(title)}</div>
                      <div class="text-xs text-warmdark/60 mt-0.5">${scoreLine}・${new Date().toLocaleDateString('zh-TW')}</div>
                    </div>
                  </div>
                </div>

                <div id="scratch-actions" class="${revealed ? 'flex' : 'hidden'} flex-wrap items-center justify-center gap-3 animate-pop">
                  <button onclick="App.downloadPolaroid()" class="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rosecoral to-pink-500 text-white font-black text-sm sm:text-base shadow-lg hover:opacity-95 transition">
                    📸 保存紀念拍立得圖片
                  </button>
                  ${State.isHost ? `
                    <button onclick="App.destroyRoom()" class="px-6 py-3.5 rounded-2xl bg-white border border-champagne/50 text-warmdark/80 font-bold text-sm sm:text-base hover:text-rosecoral hover:border-rosecoral transition">
                      🗑️ 結束派對並清除房間資料
                    </button>
                  ` : ""}
                </div>
              </div>
            `;

            if (State.isHost && !revealed) this.initScratchCanvas();
          }
        }

        if (revealed && !State.revealedTriggered) {
          State.revealedTriggered = true;
          this.playGrandCelebration();

          const canvas = document.getElementById("scratch-canvas");
          if (canvas) { canvas.style.opacity = "0"; canvas.style.pointerEvents = "none"; }
          document.getElementById("btn-reveal-all")?.remove();
          document.getElementById("polaroid-box")?.classList.add("revealed");
          const cap = document.getElementById("polaroid-caption");
          if (cap) cap.classList.replace("opacity-30", "opacity-100");
          const heading = document.getElementById("scratch-heading");
          if (heading) heading.textContent = "🎉 驚喜揭曉！默契大成功 ✨";
          const actions = document.getElementById("scratch-actions");
          if (actions) { actions.classList.remove("hidden"); actions.classList.add("flex"); }

          const gIcon = document.getElementById("guest-scratch-icon");
          if (gIcon) gIcon.textContent = "🎆";
          const gTitle = document.getElementById("guest-scratch-title");
          if (gTitle) gTitle.textContent = `${room.meta?.title || "默契派對"} 圓滿成功！`;
        }
      },

      initScratchCanvas() {
        const canvas = document.getElementById("scratch-canvas");
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(300, Math.round(rect.width));
        const h = Math.max(225, Math.round(rect.height));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });

        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, "#EED2C4");
        grad.addColorStop(0.35, "#D4A373");
        grad.addColorStop(0.65, "#E8B8A8");
        grad.addColorStop(1, "#C9936B");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 160; i++) {
          ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.35)" : "rgba(255,235,220,0.22)";
          ctx.beginPath();
          ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2.2 + 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "center";
        ctx.font = "bold 24px 'Noto Sans TC', sans-serif";
        ctx.fillText("刮開我們的專屬回憶 ✨", w / 2, h / 2 - 4);
        ctx.font = "500 14px 'Noto Sans TC', sans-serif";
        ctx.fillStyle = "rgba(255,255,255,0.88)";
        ctx.fillText("滑動刮除金箔塗層", w / 2, h / 2 + 26);

        let isDrawing = false;
        let lastCheck = 0;

        const getPos = (e) => {
          const r = canvas.getBoundingClientRect();
          return {
            x: ((e.clientX - r.left) / r.width) * canvas.width,
            y: ((e.clientY - r.top) / r.height) * canvas.height
          };
        };

        const scratchAt = (x, y) => {
          ctx.globalCompositeOperation = "destination-out";
          ctx.beginPath();
          ctx.arc(x, y, Math.max(24, w * 0.065), 0, Math.PI * 2);
          ctx.fill();
          SFX.scratch();
        };

        const checkProgress = () => {
          if (State.room?.scratch?.revealed) return;
          const imgData = ctx.getImageData(0, 0, w, h).data;
          let transparent = 0, sampled = 0;
          for (let i = 3; i < imgData.length; i += 64) {
            sampled++;
            if (imgData[i] < 128) transparent++;
          }
          if (transparent / sampled >= 0.65) this.triggerScratchReveal();
        };

        canvas.addEventListener("pointerdown", (e) => {
          isDrawing = true;
          canvas.setPointerCapture(e.pointerId);
          const { x, y } = getPos(e);
          scratchAt(x, y);
        });
        canvas.addEventListener("pointermove", (e) => {
          if (!isDrawing) return;
          const { x, y } = getPos(e);
          scratchAt(x, y);
          const now = Date.now();
          if (now - lastCheck > 300) { lastCheck = now; checkProgress(); }
        });
        canvas.addEventListener("pointerup", () => {
          if (!isDrawing) return;
          isDrawing = false;
          checkProgress();
        });
      },

      async triggerScratchReveal() {
        if (!State.roomId || State.room?.scratch?.revealed) return;
        await DB.updatePath(State.roomId, "scratch/revealed", true);
      },

      playGrandCelebration() {
        SFX.celebrate();
        const colors = ["#E85D75", "#D4A373", "#FF9EAA", "#FFE5EC", "#F4A261"];
        const fire = (delay, originX, angle) => {
          setTimeout(() => {
            confetti({ particleCount: 65, angle, spread: 68, origin: { x: originX, y: 0.65 }, colors });
          }, delay);
        };
        fire(0, 0.2, 60);
        fire(180, 0.8, 120);
        fire(550, 0.5, 90);
        fire(1050, 0.25, 65);
        fire(1250, 0.75, 115);
      },

      downloadPolaroid() {
        const room = State.room;
        if (!room) return;
        const imgEl = document.getElementById("surprise-img");
        if (!imgEl) return;

        const out = document.createElement("canvas");
        out.width = 1080;
        out.height = 1320;
        const ctx = out.getContext("2d");

        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, out.width, out.height);
        ctx.strokeStyle = "#EFE6DF";
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, out.width - 8, out.height - 8);

        const frameX = 60, frameY = 60, frameW = 960, frameH = 900;
        const iw = imgEl.naturalWidth || 900;
        const ih = imgEl.naturalHeight || 675;
        const scale = Math.max(frameW / iw, frameH / ih);
        const sw = frameW / scale, sh = frameH / scale;
        ctx.drawImage(imgEl, (iw - sw) / 2, (ih - sh) / 2, sw, sh, frameX, frameY, frameW, frameH);

        const preset = getPreset(room);
        const isAboutMe = room.meta?.questionMode === "about_me";
        const isParty = isPartyQuiz(room);
        const title = room.meta?.title || preset.title;
        const p1 = room.players?.p1?.name || preset.p1Name;
        const p2 = room.players?.p2?.name || preset.p2Name;
        const score = computeScore(room);
        const pk = isAboutMe ? computeAboutMeScores(room) : null;
        const partyLb = isParty ? computePartyLeaderboard(room) : null;
        const partyAvg = isParty && partyLb.length > 0
          ? Math.round(partyLb.reduce((s, x) => s + x.accuracy, 0) / partyLb.length)
          : 0;
        const dateStr = new Date().toLocaleDateString("zh-TW");

        ctx.fillStyle = "#2D2424";
        ctx.textAlign = "center";
        ctx.font = "bold 54px 'Noto Sans TC', serif";
        ctx.fillText(title, 540, 1085);

        ctx.fillStyle = "#E85D75";
        ctx.font = "bold 36px 'Noto Sans TC', sans-serif";
        ctx.fillText(
          isParty
            ? `同樂會 ${partyLb.length} 人參與  ｜  平均正確率 ${partyAvg}%`
            : isAboutMe
              ? `${p1} (${pk.p1Correct}/${pk.p1Total})  VS  ${p2} (${pk.p2Correct}/${pk.p2Total})`
              : `${p1} ♥ ${p2}  ｜  默契指數 ${score} / 10`,
          540,
          1165
        );

        ctx.fillStyle = "#9C8478";
        ctx.font = "500 28px 'Noto Sans TC', sans-serif";
        ctx.fillText(dateStr, 540, 1235);

        const dataUrl = out.toDataURL("image/png");
        const filename = `默契派對拍立得_${dateStr.replace(/\//g, "-")}.png`;
        this._lastPolaroidDataUrl = dataUrl;
        this._lastPolaroidFilename = filename;

        const isMobileOrInApp = /iPhone|iPad|iPod|Android|Line/i.test(navigator.userAgent);
        if (isMobileOrInApp) {
          const previewImg = document.getElementById("polaroid-preview-img");
          const dlLink = document.getElementById("btn-polaroid-dl");
          const shareBtn = document.getElementById("btn-polaroid-share");
          if (previewImg) previewImg.src = dataUrl;
          if (dlLink) { dlLink.href = dataUrl; dlLink.download = filename; }
          if (shareBtn) {
            shareBtn.classList.toggle("hidden", !navigator.share);
          }
          document.getElementById("polaroid-save-modal")?.classList.remove("hidden");
          UI.toast("📸 拍立得已生成，可長按圖片或點分享存進相簿！");
          return;
        }

        const link = document.createElement("a");
        link.download = filename;
        link.href = dataUrl;
        link.click();
        UI.toast("📸 紀念拍立得已下載保存！");
      },

      async sharePolaroidFile() {
        if (!this._lastPolaroidDataUrl || !navigator.share) return;
        try {
          const res = await fetch(this._lastPolaroidDataUrl);
          const blob = await res.blob();
          const file = new File([blob], this._lastPolaroidFilename || "polaroid.png", { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: "雙人默契派對紀念拍立得" });
            return;
          }
        } catch (e) {
          if (e?.name === "AbortError") return;
        }
        UI.toast("請長按圖片選擇「儲存圖片」即可保存至相簿 📸");
      },

      async destroyRoom() {
        if (!confirm("確定要結束派對並從資料庫徹底清除此房間資料嗎？")) return;
        const id = State.roomId;
        await DB.deleteRoom(id);
        UI.toast("房間資料已清除，感謝遊玩 💐");
        this.leaveRoom();
      }
    };

    window.addEventListener("DOMContentLoaded", async () => {
      await DB.init();
      await LiffBridge.init();
      App.init();
    });
  