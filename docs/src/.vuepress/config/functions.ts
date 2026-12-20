// 分类页和侧栏共用整篇功能入口；同一文档可从多个分类访问。
export interface FunctionEntry {
  text: string;
  link: string;
  note?: string;
}

export interface FunctionCategory {
  id: string;
  title: string;
  command: string;
  description: string;
  sections: { title: string; items: FunctionEntry[] }[];
  archived?: FunctionEntry[];
}

export function entryLabel(entry: FunctionEntry): string {
  return entry.note ? `${entry.text}（${entry.note}）` : entry.text;
}

export const functionCategories: FunctionCategory[] = [
  {
    id: "touhou",
    title: "☯️东方专区",
    command: "/东方菜单",
    description: "东方角色、符卡与音乐，还有猜谜、图片和同人趣味功能",
    sections: [
      {
        title: "角色与猜谜",
        items: [
          { text: "东方角色百科", link: "/function/touhou/touhou_wiki" },
          { text: "猜东方角色", link: "/function/touhou/touhou_character_guess" },
          { text: "东方猜", link: "/function/touhou/touhou_guess" },
          { text: "猜符卡", link: "/function/touhou/touhou_spellcard_guess" },
          { text: "东方问答", link: "/function/touhou/touhou_quiz" },
        ],
      },
      {
        title: "音乐、符卡与资讯",
        items: [
          { text: "东方符卡功能", link: "/function/touhou/touhou_spellcard" },
          { text: "东方音乐", link: "/function/touhou/touhou_music" },
          { text: "东方同人相关", link: "/function/touhou/touhou_doujin" },
          { text: "东方新闻", link: "/function/touhou/touhou_news" },
          { text: "东方日历", link: "/function/touhou/touhou_date" },
        ],
      },
      {
        title: "图片与趣味",
        items: [
          { text: "随机东方", link: "/function/touhou/random_touhou" },
          { text: "东方表情包", link: "/function/touhou/touhou_sticker" },
          { text: "随机宛图", link: "/function/touhou/random_shion" },
          { text: "HTTP猫猫/fumo", link: "/function/images/httpcat" },
          { text: "东方幻存神签", link: "/function/touhou/touhou_genson_shinju" },
          { text: "车万生草机", link: "/function/touhou/touhou_grass" },
          { text: "随机场景生成器", link: "/function/touhou/random_scene" },
          { text: "云梦都相关", link: "/function/touhou/yunmengdu" },
        ],
      },
    ],
  },
  {
    id: "daily",
    title: "📅日常生活",
    command: "/日常菜单",
    description: "道声早安、看看群聊排行，再挑一点每天都能玩的功能",
    sections: [
      {
        title: "打卡与群聊",
        items: [
          { text: "早晚安", link: "/function/daily/good_morning" },
          { text: "群发言排行", link: "/function/daily/group_social" },
          { text: "词云", link: "/function/daily/wordcloud" },
        ],
      },
      {
        title: "每天来一点",
        items: [
          { text: "每日一句", link: "/function/daily/everyday_en" },
          { text: "读懂世界", link: "/function/daily/60s" },
          { text: "今日猪猪", link: "/function/daily/today_pig" },
          { text: "铜钱中心", link: "/function/daily/coin_center" },
          { text: "今天吃什么", link: "/function/daily/what2eat" },
          { text: "帮你选择", link: "/function/daily/help_choose" },
          { text: "今日运势", link: "/function/fortune/today_luck" },
          { text: "RGB色图生成器", link: "/function/images/rgb" },
          { text: "100%鲜橙汁", link: "/function/query/orange_juice" },
        ],
      },
      {
        title: "日期与假期",
        items: [
          { text: "倒计时相关", link: "/function/daily/countdown" },
          { text: "节假日", link: "/function/daily/holiday" },
        ],
      },
    ],
    archived: [
      { text: "群日程提醒", link: "/function/daily/archive/schedule_reminder" },
    ],
  },
  {
    id: "games",
    title: "🎮互动游戏",
    command: "/游戏菜单",
    description: "叫上群友猜角色、猜卡牌、猜词语，也可以试试扫雷和骰子",
    sections: [
      {
        title: "角色与卡牌猜谜",
        items: [
          { text: "猜东方角色", link: "/function/touhou/touhou_character_guess" },
          { text: "猜符卡", link: "/function/touhou/touhou_spellcard_guess" },
          { text: "东方猜", link: "/function/touhou/touhou_guess" },
          { text: "宝可梦猜剪影", link: "/function/games/pokemon_silhouette" },
          { text: "猜宝可梦", link: "/function/games/pokemonle" },
          { text: "猜洛克精灵", link: "/function/games/rocole" },
          { text: "MC 猜谜", link: "/function/games/mcdle" },
          { text: "PJSK 猜卡面", link: "/function/games/pjsk_guess_card" },
          { text: "邦邦猜卡面", link: "/function/games/bandori_guess_card" },
          { text: "明日方舟猜干员", link: "/function/games/arkguesser" },
          { text: "猜原神角色", link: "/function/games/genshin_character_guess" },
          { text: "猜星铁", link: "/function/games/starrail_character_guess" },
          { text: "猜绝区零", link: "/function/games/zenless_zone_zero_guess" },
          { text: "猜 BA 学生", link: "/function/games/blue_archive_student_guess" },
          { text: "猜鸣潮", link: "/function/games/wuthering_waves_character_guess" },
          { text: "猜重返", link: "/function/games/reverse_1999_character_guess" },
          { text: "猜异环", link: "/function/games/nte_character_guess" },
          { text: "猜阴阳师", link: "/function/games/onmyoji_guess" },
          { text: "猜 FGO", link: "/function/games/fgo_guess" },
          { text: "猜塔卡牌", link: "/function/games/sts_card_guess" },
          { text: "猜以撒", link: "/function/games/isaac_guess" },
          { text: "猜炉石", link: "/function/games/hearthstone_card_guess" },
          { text: "猜游戏王", link: "/function/games/yugioh_card_guess" },
          { text: "猜泰拉", link: "/function/games/terraria_guess" },
        ],
      },
      {
        title: "文字、音乐与数字猜谜",
        items: [
          { text: "东方问答", link: "/function/touhou/touhou_quiz" },
          { text: "猜谜语", link: "/function/games/riddle" },
          { text: "emoji猜成语", link: "/function/games/emoji_idiom" },
          { text: "词影猜成语", link: "/function/games/ciying" },
          { text: "汉兜猜成语", link: "/function/games/handle" },
          { text: "成语接龙", link: "/function/games/idiom_chain" },
          { text: "飞花令", link: "/function/games/feihualing" },
          { text: "谐音梗大作战", link: "/function/games/word_jokes" },
          { text: "数迹猜数字", link: "/function/games/numberle" },
          { text: "Math 猜等式", link: "/function/games/mathle" },
          { text: "Wordle猜单词", link: "/function/games/wordle" },
        ],
      },
      {
        title: "其他玩法",
        items: [
          { text: "扫雷", link: "/function/games/minesweeper" },
          { text: "恶魔轮盘", link: "/function/games/buckshot_roulette" },
          { text: "人生重开模拟器", link: "/function/games/remake" },
          { text: "骰子相关", link: "/function/games/dice" },
          { text: "幻想系统", link: "/function/games/fantasy", note: "尚未开放" },
        ],
      },
    ],
  },
  {
    id: "fortune",
    title: "🔮运势占卜",
    command: "/占卜菜单",
    description: "看看今日运势，抽一张神签或一组塔罗牌吧",
    sections: [
      {
        title: "运势与抽签",
        items: [
          { text: "今日运势", link: "/function/fortune/today_luck" },
          { text: "RGB色图生成器", link: "/function/images/rgb" },
          { text: "东方幻存神签", link: "/function/touhou/touhou_genson_shinju" },
        ],
      },
      {
        title: "塔罗牌",
        items: [
          { text: "塔罗牌相关", link: "/function/fortune/tarot" },
        ],
      },
    ],
  },
  {
    id: "images",
    title: "🖼️图片表情",
    command: "/图片菜单",
    description: "找图片、做表情包，也可以编辑、识别和搜索图片",
    sections: [
      {
        title: "图片与表情包",
        items: [
          { text: "随机东方", link: "/function/touhou/random_touhou" },
          { text: "随机宛图", link: "/function/touhou/random_shion" },
          { text: "东方表情包", link: "/function/touhou/touhou_sticker" },
          { text: "随机表情包", link: "/function/images/random_meme" },
          { text: "表情包搜索器", link: "/function/images/meme_searcher" },
          { text: "HTTP猫猫/fumo", link: "/function/images/httpcat" },
          { text: "emoji 合成", link: "/function/images/emoji_mix" },
        ],
      },
      {
        title: "制作与编辑",
        items: [
          { text: "表情包制作", link: "/function/images/img_meme" },
          { text: "贴纸表情包生成器", link: "/function/images/stickers" },
          { text: "图片简单编辑", link: "/function/images/img_editor" },
          { text: "RGB色图生成器", link: "/function/images/rgb" },
          { text: "图片转链接", link: "/function/images/img2url" },
        ],
      },
      {
        title: "搜索与识别",
        items: [
          { text: "以图搜图", link: "/function/images/img_search" },
          { text: "通用图像识别相关", link: "/function/images/img_recognition" },
          { text: "图片智慧功能", link: "/function/images/img_deeper" },
          { text: "Pixiv 功能", link: "/function/images/pixiv_plugin" },
          { text: "safebooru 功能", link: "/function/images/safebooru" },
        ],
      },
    ],
  },
  {
    id: "entertainment",
    title: "🎈休闲娱乐",
    command: "/娱乐菜单",
    description: "生成一点有趣的文字，听听歌，和幽幽子轻松玩一会儿",
    sections: [
      {
        title: "文字趣味",
        items: [
          { text: "设定生成器系统", link: "/function/entertainment/shindanmaker" },
          { text: "发病语录", link: "/function/entertainment/fabing" },
          { text: "语录相关", link: "/function/entertainment/saying" },
          { text: "一言", link: "/function/entertainment/hitokoto" },
          { text: "诗词相关", link: "/function/entertainment/poem_writer" },
          { text: "词语新解", link: "/function/entertainment/modern_word" },
          { text: "绕口令", link: "/function/entertainment/tongue_twister" },
          { text: "疯狂星期四", link: "/function/entertainment/crazy_thursday" },
          { text: "字符反转", link: "/function/entertainment/char_reverse" },
          { text: "语言相关功能", link: "/function/entertainment/lang_plugin" },
          { text: "其它实用功能", link: "/function/entertainment/useful" },
        ],
      },
      {
        title: "音乐与语音",
        items: [
          { text: "网易云音乐功能", link: "/function/entertainment/ncm_plugin" },
          { text: "点歌相关", link: "/function/entertainment/music" },
          { text: "语音相关", link: "/function/entertainment/voice" },
        ],
      },
      {
        title: "抽卡与聊天",
        items: [
          { text: "抽卡模拟器", link: "/function/entertainment/draw_card" },
          { text: "AI 聊天", link: "/function/entertainment/chatai", note: "尚未开放" },
        ],
      },
    ],
    archived: [
      { text: "Asoul 相关", link: "/function/entertainment/archive/asoul" },
    ],
  },
  {
    id: "query",
    title: "🔎资料查询",
    command: "/查询菜单",
    description: "查游戏图鉴、百科和生活信息，也有翻译、计算等小工具",
    sections: [
      {
        title: "游戏资料",
        items: [
          { text: "Minecraft 功能", link: "/function/query/minecraft" },
          { text: "杀戮尖塔图鉴", link: "/function/query/sts" },
          { text: "以撒道具图鉴", link: "/function/query/isaac" },
          { text: "100%鲜橙汁", link: "/function/query/orange_juice" },
          { text: "Hypixel 查询", link: "/function/query/hypixel" },
          { text: "影之诗相关", link: "/function/query/shadowverse" },
          { text: "游戏王相关", link: "/function/query/ygo" },
          { text: "Steam 功能", link: "/function/query/steam" },
        ],
      },
      {
        title: "百科与平台信息",
        items: [
          { text: "百科相关", link: "/function/query/wiki" },
          { text: "查成语", link: "/function/query/idiom" },
          { text: "反向词典", link: "/function/query/wantwords" },
          { text: "缩写释义", link: "/function/query/shortof" },
          { text: "搜索功能", link: "/function/query/search" },
          { text: "学术相关", link: "/function/query/aminer" },
          { text: "GitHub 相关", link: "/function/query/github" },
          { text: "bilibili 功能", link: "/function/query/bilibili" },
          { text: "帕琪站视频解析", link: "/function/query/patchyvideo" },
          { text: "微博相关", link: "/function/query/weibo" },
          { text: "这是什么？", link: "/function/query/zssm_llm" },
        ],
      },
      {
        title: "生活查询",
        items: [
          { text: "天气", link: "/function/query/weather" },
          { text: "地震监测", link: "/function/query/earthquake" },
          { text: "货币相关", link: "/function/query/exchange_rate" },
          { text: "地图相关", link: "/function/query/maps" },
          { text: "垃圾分类", link: "/function/query/garbage" },
        ],
      },
      {
        title: "语言与计算工具",
        items: [
          { text: "翻译", link: "/function/query/translate" },
          { text: "数学工具", link: "/function/query/math" },
          { text: "化学工具", link: "/function/query/chemical" },
          { text: "运行代码", link: "/function/query/run_code" },
        ],
      },
    ],
  },
  {
    id: "admin",
    title: "⚙️管理设置",
    command: "/管理菜单",
    description: "管理功能开关、推送和群内服务，或绑定跨平台身份",
    sections: [
      {
        title: "功能与服务",
        items: [
          { text: "功能管理（for QQ官方）", link: "/function/admin/plugin_manager_bot" },
          { text: "功能管理", link: "/function/admin/plugin_manager" },
          { text: "任务/主动功能管理", link: "/function/admin/task_manager" },
          { text: "群状态管理", link: "/function/admin/group_manager" },
          { text: "群管理操作", link: "/function/admin/group_action" },
        ],
      },
      {
        title: "账号与使用设置",
        items: [
          { text: "跨平台服务", link: "/function/admin/platform" },
          { text: "使用频率限制", link: "/function/admin/event_limit" },
          { text: "跟踪撤回", link: "/function/admin/follow_delete" },
          { text: "负载均衡相关", link: "/function/admin/load_balance" },
        ],
      },
    ],
    archived: [
      { text: "用户互动操作", link: "/function/admin/user_interaction", note: "已下线" },
      { text: "好友/邀请请求处理", link: "/function/admin/invite_request", note: "群担保已下线" },
    ],
  },
];
