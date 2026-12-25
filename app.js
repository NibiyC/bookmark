// 书签小屋 · GitHub Pages 单页版。保留原项目的公开配置，写权限由 Supabase 控制。
;(() => {
  'use strict'
  const SUPABASE_URL = 'https://bmbkahvhqdhbrzbyonuu.supabase.co'
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtYmthaHZocWRoYnJ6YnlvbnV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwOTY2MTksImV4cCI6MjA5MjY3MjYxOX0.RW09_EOPzuPHNPOdD2yb44iCOSksqkwRr1mBXEMokcE'
  const ADMIN_EMAIL = '2565667747@qq.com'

  // 兼容旧版自定义的拼音、缩写和常用网站别名。
  const PINYIN_PHRASE_ALIASES = new Map(
    Object.entries({
      抖音: 'douyin dy',
      快手: 'kuaishou ks',
      小红书: 'xiaohongshu xhs',
      微博: 'weibo wb',
      微信: 'weixin wx',
      知乎: 'zhihu zh',
      豆瓣: 'douban db',
      百度: 'baidu bd',
      谷歌: 'google gg',
      必应: 'bing by',
      夸克: 'kuake kk',
      搜狗: 'sougou sg',
      神马: 'shenma sm',
      淘宝: 'taobao tb',
      天猫: 'tianmao tm',
      京东: 'jingdong jd',
      拼多多: 'pinduoduo pdd',
      闲鱼: 'xianyu xy',
      美团: 'meituan mt',
      饿了么: 'eleme elm',
      腾讯: 'tengxun tx',
      阿里: 'ali al',
      网易: 'wangyi wy',
      搜狐: 'souhu sh',
      字节: 'zijie zj',
      飞书: 'feishu fs',
      钉钉: 'dingding dd',
      哔哩哔哩: 'bilibili blbl bili',
      哔哩: 'bili bl',
      b站: 'bilibili bzhan bz',
      B站: 'bilibili bzhan bz',
      苹果: 'apple pingguo pg',
      微软: 'microsoft weiruan wr',
      亚马逊: 'amazon yamaxun ymx',
      脸书: 'facebook lianshu ls',
      推特: 'twitter tuite tt',
      油管: 'youtube youguan yg',
      短信: 'duanxin dx',
      设备: 'shebei sb',
      服务: 'fuwu fw',
      平台: 'pingtai pt',
      后台: 'houtai ht',
      系统: 'xitong xt',
      管理: 'guanli gl',
      数据: 'shuju sj',
      代理: 'daili dl',
      节点: 'jiedian jd',
      机场: 'jichang jc',
      飞机: 'feiji fj',
      网络: 'wangluo wl',
      工具: 'gongju gj',
      导航: 'daohang dh',
      收藏: 'shoucang sc',
      书签: 'shuqian sq',
      区块链: 'qukuailian qkl',
      钱包: 'qianbao qb',
      交易: 'jiaoyi jy',
      游戏: 'youxi yx',
      图片: 'tupian tp',
      图标: 'tubiao tb',
      阅读: 'yuedu yd',
      学习: 'xuexi xx',
      设计: 'sheji sj',
      代码: 'daima dm',
      开发: 'kaifa kf',
      登录: 'denglu dl',
      登录页: 'dengluye dly',
    }),
  )

  const PINYIN_CHAR_MAP = {
    一: 'yi',
    乙: 'yi',
    二: 'er',
    三: 'san',
    四: 'si',
    五: 'wu',
    六: 'liu',
    七: 'qi',
    八: 'ba',
    九: 'jiu',
    十: 'shi',
    百: 'bai',
    千: 'qian',
    万: 'wan',
    个: 'ge',
    全: 'quan',
    部: 'bu',
    其: 'qi',
    他: 'ta',
    阿: 'a',
    啊: 'a',
    爱: 'ai',
    安: 'an',
    按: 'an',
    案: 'an',
    奥: 'ao',
    澳: 'ao',
    吧: 'ba',
    巴: 'ba',
    把: 'ba',
    白: 'bai',
    版: 'ban',
    办: 'ban',
    半: 'ban',
    包: 'bao',
    宝: 'bao',
    保: 'bao',
    备: 'bei',
    本: 'ben',
    比: 'bi',
    币: 'bi',
    必: 'bi',
    便: 'bian',
    标: 'biao',
    表: 'biao',
    别: 'bie',
    博: 'bo',
    播: 'bo',
    不: 'bu',
    布: 'bu',
    才: 'cai',
    采: 'cai',
    彩: 'cai',
    菜: 'cai',
    藏: 'cang',
    查: 'cha',
    插: 'cha',
    产: 'chan',
    常: 'chang',
    厂: 'chang',
    长: 'chang',
    超: 'chao',
    车: 'che',
    成: 'cheng',
    程: 'cheng',
    城: 'cheng',
    持: 'chi',
    充: 'chong',
    出: 'chu',
    储: 'chu',
    传: 'chuan',
    创: 'chuang',
    次: 'ci',
    从: 'cong',
    存: 'cun',
    错: 'cuo',
    大: 'da',
    达: 'da',
    代: 'dai',
    单: 'dan',
    导: 'dao',
    到: 'dao',
    德: 'de',
    登: 'deng',
    等: 'deng',
    地: 'di',
    点: 'dian',
    电: 'dian',
    店: 'dian',
    钉: 'ding',
    定: 'ding',
    动: 'dong',
    东: 'dong',
    抖: 'dou',
    豆: 'dou',
    短: 'duan',
    端: 'duan',
    队: 'dui',
    多: 'duo',
    饿: 'e',
    发: 'fa',
    法: 'fa',
    返: 'fan',
    方: 'fang',
    防: 'fang',
    访: 'fang',
    飞: 'fei',
    费: 'fei',
    分: 'fen',
    风: 'feng',
    服: 'fu',
    符: 'fu',
    复: 'fu',
    付: 'fu',
    富: 'fu',
    改: 'gai',
    高: 'gao',
    告: 'gao',
    格: 'ge',
    给: 'gei',
    更: 'geng',
    工: 'gong',
    公: 'gong',
    功: 'gong',
    供: 'gong',
    狗: 'gou',
    购: 'gou',
    谷: 'gu',
    股: 'gu',
    管: 'guan',
    关: 'guan',
    广: 'guang',
    规: 'gui',
    归: 'gui',
    国: 'guo',
    哈: 'ha',
    海: 'hai',
    号: 'hao',
    好: 'hao',
    合: 'he',
    和: 'he',
    黑: 'hei',
    很: 'hen',
    后: 'hou',
    狐: 'hu',
    互: 'hu',
    花: 'hua',
    画: 'hua',
    换: 'huan',
    回: 'hui',
    会: 'hui',
    火: 'huo',
    机: 'ji',
    基: 'ji',
    集: 'ji',
    极: 'ji',
    级: 'ji',
    记: 'ji',
    加: 'jia',
    家: 'jia',
    价: 'jia',
    架: 'jia',
    检: 'jian',
    简: 'jian',
    见: 'jian',
    件: 'jian',
    键: 'jian',
    间: 'jian',
    节: 'jie',
    接: 'jie',
    界: 'jie',
    京: 'jing',
    精: 'jing',
    镜: 'jing',
    久: 'jiu',
    具: 'ju',
    据: 'ju',
    局: 'ju',
    剧: 'ju',
    卷: 'juan',
    觉: 'jue',
    决: 'jue',
    卡: 'ka',
    开: 'kai',
    看: 'kan',
    靠: 'kao',
    科: 'ke',
    可: 'ke',
    客: 'ke',
    空: 'kong',
    口: 'kou',
    快: 'kuai',
    块: 'kuai',
    款: 'kuan',
    况: 'kuang',
    矿: 'kuang',
    来: 'lai',
    蓝: 'lan',
    栏: 'lan',
    览: 'lan',
    老: 'lao',
    了: 'le',
    类: 'lei',
    里: 'li',
    理: 'li',
    立: 'li',
    链: 'lian',
    联: 'lian',
    脸: 'lian',
    量: 'liang',
    聊: 'liao',
    列: 'lie',
    林: 'lin',
    灵: 'ling',
    领: 'ling',
    浏: 'liu',
    流: 'liu',
    录: 'lu',
    路: 'lu',
    络: 'luo',
    码: 'ma',
    买: 'mai',
    卖: 'mai',
    猫: 'mao',
    美: 'mei',
    门: 'men',
    密: 'mi',
    名: 'ming',
    明: 'ming',
    模: 'mo',
    目: 'mu',
    拿: 'na',
    哪: 'na',
    内: 'nei',
    能: 'neng',
    你: 'ni',
    年: 'nian',
    鸟: 'niao',
    牛: 'niu',
    农: 'nong',
    女: 'nv',
    牌: 'pai',
    排: 'pai',
    盘: 'pan',
    跑: 'pao',
    配: 'pei',
    朋: 'peng',
    批: 'pi',
    片: 'pian',
    频: 'pin',
    苹: 'ping',
    平: 'ping',
    评: 'ping',
    拼: 'pin',
    铺: 'pu',
    期: 'qi',
    奇: 'qi',
    企: 'qi',
    器: 'qi',
    启: 'qi',
    气: 'qi',
    钱: 'qian',
    前: 'qian',
    签: 'qian',
    强: 'qiang',
    桥: 'qiao',
    切: 'qie',
    清: 'qing',
    情: 'qing',
    区: 'qu',
    取: 'qu',
    趣: 'qu',
    群: 'qun',
    热: 're',
    人: 'ren',
    任: 'ren',
    日: 'ri',
    入: 'ru',
    软: 'ruan',
    若: 'ruo',
    色: 'se',
    删: 'shan',
    商: 'shang',
    上: 'shang',
    设: 'she',
    社: 'she',
    身: 'shen',
    审: 'shen',
    生: 'sheng',
    声: 'sheng',
    省: 'sheng',
    时: 'shi',
    实: 'shi',
    识: 'shi',
    首: 'shou',
    手: 'shou',
    收: 'shou',
    书: 'shu',
    数: 'shu',
    输: 'shu',
    双: 'shuang',
    水: 'shui',
    说: 'shuo',
    搜: 'sou',
    速: 'su',
    算: 'suan',
    随: 'sui',
    索: 'suo',
    台: 'tai',
    淘: 'tao',
    套: 'tao',
    腾: 'teng',
    提: 'ti',
    体: 'ti',
    天: 'tian',
    条: 'tiao',
    贴: 'tie',
    通: 'tong',
    同: 'tong',
    图: 'tu',
    团: 'tuan',
    推: 'tui',
    外: 'wai',
    网: 'wang',
    微: 'wei',
    为: 'wei',
    未: 'wei',
    文: 'wen',
    问: 'wen',
    我: 'wo',
    无: 'wu',
    物: 'wu',
    西: 'xi',
    息: 'xi',
    习: 'xi',
    系: 'xi',
    细: 'xi',
    下: 'xia',
    先: 'xian',
    闲: 'xian',
    显: 'xian',
    线: 'xian',
    箱: 'xiang',
    项: 'xiang',
    像: 'xiang',
    小: 'xiao',
    效: 'xiao',
    消: 'xiao',
    些: 'xie',
    写: 'xie',
    协: 'xie',
    信: 'xin',
    新: 'xin',
    星: 'xing',
    型: 'xing',
    行: 'xing',
    需: 'xu',
    选: 'xuan',
    学: 'xue',
    讯: 'xun',
    压: 'ya',
    亚: 'ya',
    验: 'yan',
    言: 'yan',
    研: 'yan',
    页: 'ye',
    业: 'ye',
    夜: 'ye',
    易: 'yi',
    已: 'yi',
    以: 'yi',
    义: 'yi',
    音: 'yin',
    应: 'ying',
    用: 'yong',
    优: 'you',
    游: 'you',
    油: 'you',
    有: 'you',
    邮: 'you',
    友: 'you',
    右: 'you',
    于: 'yu',
    语: 'yu',
    域: 'yu',
    预: 'yu',
    源: 'yuan',
    原: 'yuan',
    远: 'yuan',
    月: 'yue',
    阅: 'yue',
    云: 'yun',
    运: 'yun',
    在: 'zai',
    站: 'zhan',
    账: 'zhang',
    找: 'zhao',
    折: 'zhe',
    这: 'zhe',
    真: 'zhen',
    正: 'zheng',
    支: 'zhi',
    知: 'zhi',
    直: 'zhi',
    置: 'zhi',
    智: 'zhi',
    中: 'zhong',
    种: 'zhong',
    众: 'zhong',
    重: 'zhong',
    周: 'zhou',
    主: 'zhu',
    注: 'zhu',
    专: 'zhuan',
    转: 'zhuan',
    装: 'zhuang',
    资: 'zi',
    字: 'zi',
    自: 'zi',
    总: 'zong',
    组: 'zu',
    左: 'zuo',
    作: 'zuo',
  }

  // 图形和文案共用一份定义，菜单、快捷键与手机端使用同一个操作入口。
  const paths = {
    search: 'M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Z',
    all: 'M3 4q0-1 1-1h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1zM14 4q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1zM3 15q0-1 1-1h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1zM14 15q0-1 1-1h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1z',
    book: 'M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0ZM12 6v14',
    mark: 'M5 5q0-2 2-2h10q2 0 2 2v16l-7-4-7 4Z',
    compact:
      'M4 4h2v2H4zM11 4h2v2h-2zM18 4h2v2h-2zM4 11h2v2H4zM11 11h2v2h-2zM18 11h2v2h-2zM4 18h2v2H4zM11 18h2v2h-2zM18 18h2v2h-2z',
    mini: 'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',
    recent: 'M3 11a9 9 0 1 1 2 7M3 5v6h5m4-4v6l3 2',
    star: 'm12 2 3.1 6.35L22 9.4l-5 4.9 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-4.9 6.9-1.05Z',
    heart: 'M12 21 3.7 12.4C-1.5 6.8 6 0 12 6.5 18 0 25.5 6.8 20.3 12.4Z',
    tool: 'M14 3a6 6 0 0 0-6 8L2.7 16.3a3.5 3.5 0 0 0 5 5l5.3-5.4a6 6 0 0 0 8-7L17 13l-5-5 4-4Z',
    link: 'M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2m-3-4a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2',
    ai: 'M10 3Q9 11 2 12q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6m-3-3h6M19 17v4m-2-2h4',
    code: 'M7 6 1 12l6 6m10-12 6 6-6 6M14 4l-4 16',
    image: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 5-6 4 5M8 8h1',
    game: 'M7 6h10q4 0 5 11-1 6-7-1H9q-6 7-7 1Q3 6 7 6Zm-1 5h4m-2-2v4m8-1h.2m2-2h.2',
    'paw-cat': 'M4 9 4 3l5 3q3-1 6 0l5-3v6c6 16-22 16-16 0Zm4 3h.1m7.8 0h.1m-5 3h2',
    'paw-dog':
      'M6 15q6-10 12 0c5 10-5 4-6 4s-11 6-6-4ZM4 8a1.5 2 0 1 0 .01 0M9 3a1.5 2 0 1 0 .01 0M15 3a1.5 2 0 1 0 .01 0M20 8a1.5 2 0 1 0 .01 0',
    moon: 'M21 14A9.4 9.4 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    user: 'M16 8a4 4 0 1 0-8 0 4 4 0 1 0 8 0ZM4 21a8 6 0 0 1 16 0',
    folder: 'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z',
    open: 'M10 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-5m-6-11h7v7m0-7L11 13',
    down: 'm6 9 6 6 6-6',
    up: 'm6 15 6-6 6 6',
    close: 'M6 6l12 12M18 6 6 18',
    add: 'M5 12h14M12 5v14',
    more: 'M5 11a1 1 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0M19 11a1 1 0 1 0 .01 0',
    keyboard:
      'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm2 4h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M8 16h8',
    sort: 'M4 6h16M4 12h11M4 18h6',
    edit: 'm4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Zm10-10 5 5',
    copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
    delete: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7',
    check: 'M4 12l5 5L20 6',
    select: 'M4 4h16v16H4z',
    batch: 'M3 5h11M3 12h8M3 19h7m3-3 3 3 6-8',
    drag: 'M9 5h.1M15 5h.1M9 12h.1M15 12h.1M9 19h.1M15 19h.1',
    sync: 'M21 10a9 9 0 0 0-16-4L3 9m0-6v6h6M3 14a9 9 0 0 0 16 4l2-3m0 6v-6h-6',
    text: 'M4 7V4h16v3M12 4v16m-4 0h8',
    health: 'M2 12h5l3-8 4 16 3-8h5',
    storage: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0Zm0 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
    home: 'm2 11 10-9 10 9m-18-1v11h6v-7h4v7h6V10',
  }
  const groupIcons = {
    'paw-cat': '猫咪',
    'paw-dog': '爪印',
    star: '星星',
    ai: 'AI',
    code: '代码',
    tool: '工具',
    game: '游戏',
    book: '阅读',
    image: '图片',
    link: '链接',
    heart: '喜欢',
  }
  const colors = ['#df537d', '#3872de', '#0a9b82', '#8652e7', '#e48a27', '#308bbc', '#c15ab6', '#729832']
  const densityNames = { comfortable: '舒适', compact: '紧凑', mini: '极简' }
  const labels = {
    'brand.title': ['网站名称', '书签小屋'],
    'brand.subtitle': ['品牌提示', '欢迎来到我的书签小屋'],
    'sidebar.groupTitle': ['分组标题', '分组'],
    'sidebar.tipTitle': ['帮助标题', '使用提示'],
    'sidebar.tipDesc': ['帮助内容', '用快捷键快速查找书签。'],
    'top.allTitle': ['主标题', '全部书签'],
    'top.allSubtitle': ['全部数量', '共 {count} 个收藏'],
    'top.categorySubtitle': ['分组数量', '{count} 个收藏'],
    'top.searchSubtitle': ['结果数量', '匹配 {count} 个结果'],
    'admin.badge': ['管理菜单', '管理工具'],
    'admin.loginButton': ['登录入口', '管理员登录'],
    'admin.logoutButton': ['退出入口', '退出'],
    'admin.textButton': ['文案入口', '页面文案'],
    'search.placeholder': ['搜索提示', '搜索书签名称、拼音或首字母'],
    'search.idle': ['搜索快捷键', 'Ctrl K'],
    'search.found': ['搜索反馈', '找到 {count} 个'],
    'search.empty': ['无结果', '没有找到书签'],
    'bookmark.addButton': ['新增按钮', '新增书签'],
    'bookmark.emptyDesc': ['无简介', '暂无简介'],
    'bookmark.openHint': ['书签悬停提示', '点击打开'],
    'empty.title': ['空列表标题', '还没有书签'],
    'empty.desc': ['空列表说明', '这个分组暂时没有收藏。'],
  }
  const $ = (selector) => document.querySelector(selector)
  const query = $('#query'),
    results = $('#results'),
    scroller = $('#scroll'),
    panel = $('#panel'),
    pop = $('#pop')
  const esc = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  const icon = (key) =>
    key
      ? `<svg aria-hidden="true" class="icon i-${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key] || paths.folder}"/></svg>`
      : ''
  const text = (key, count) => (words[key] || labels[key][1]).replaceAll('{count}', String(count ?? ''))
  const uniq = (list) => [...new Set(list)]
  const num = (v) => (Number.isFinite(+v) ? +v : 0)
  const norm = (value) =>
    String(value ?? '')
      .trim()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
  const compact = (value) => value.replace(/[^\p{L}\p{N}]+/gu, '')
  const reserved = (name) => !name || ['全部', '其他'].includes(name)
  const byOrder = (a, b) => num(a.sort_order) - num(b.sort_order)
  const CACHE = 'bookmark-house-v5-' + new URL(SUPABASE_URL).hostname
  const DENSITY = 'bookmark-card-density-v1'
  function get(key, fallback = '') {
    try {
      return localStorage.getItem(key) ?? fallback
    } catch {
      return fallback
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* 隐私模式下继续使用内存 */
    }
  }
  function stored(key, fallback) {
    try {
      return JSON.parse(get(key)) ?? fallback
    } catch {
      return fallback
    }
  }
  function urlOf(value) {
    const s = String(value ?? '').trim()
    if (!s || /[\x00-\x1f\\]/.test(s)) return ''
    if (/^[a-z][a-z\d+.\-]*:/i.test(s) && !/^https?:\/\//i.test(s) && !/^[\w.-]+:\d+(\/|$)/.test(s)) return ''
    try {
      const u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s.replace(/^\/\//, ''))
      if (u.username || u.password || !['https:', 'http:'].includes(u.protocol)) return ''
      return u.href
    } catch {
      return ''
    }
  }
  const validIcon = (value) => {
    const url = urlOf(value)
    return url.startsWith(SUPABASE_URL + '/storage/v1/object/public/bookmark-icons/') ? url : ''
  }
  function button(action, name, glyph = '', css = '', id = '', extra = '') {
    return `<button type="button" data-do="${action}" data-id="${esc(id)}" class="${css}" ${extra}>${icon(glyph)}${name ? '<span class="cut">' + esc(name) + '</span>' : ''}</button>`
  }
  function square(action, name, glyph, id = '', css = '', extra = '') {
    return button(
      action,
      '',
      glyph,
      'square ' + css,
      id,
      `aria-label="${esc(name)}" title="${esc(name)}" ${extra}`,
    )
  }
  let toastTimer
  function notify(message) {
    const el = panel.open ? $('#error') : $('#notice')
    el.textContent = message
    el.hidden = false
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => ($('#notice').hidden = true), 3500)
  }
  const fail = (message) => {
    throw new Error(message)
  }
  const describe = (err) =>
    err?.name === 'AbortError' || err?.name === 'TimeoutError'
      ? '请求超时，请重试'
      : /Failed to fetch|NetworkError|Load failed/i.test(err?.message)
        ? '网络连接失败，请重试'
        : String(err?.message || err).slice(0, 300)
  let books = [],
    groups = [],
    words = {},
    buckets = new Map(),
    bookMap = new Map(),
    groupMap = new Map()
  let scope = 'all',
    visible = [],
    order = 'default',
    batch = false,
    selected = new Set()
  let historyIds = stored(CACHE + '-recent', [])
  if (!Array.isArray(historyIds)) historyIds = []
  let density = Object.hasOwn(densityNames, get(DENSITY)) ? get(DENSITY) : 'comfortable'
  let admin = false,
    busy = false,
    ready = false,
    fresh = false,
    live = false,
    loading = true
  let dataKey = '',
    revision = 0,
    partial = [],
    lastError = '',
    retryDelay = 3000
  let client,
    sdkTask,
    channel,
    reloadTimer,
    authCounter = 0,
    loadingId = 0
  const badIcons = new Set()
  const B = 'bookmarks',
    C = 'categories',
    L = 'bookmark_categories',
    T = 'site_texts'
  const columns = {
    [B]: 'id,title,url,description,category,is_pinned,is_deleted,deleted_at,is_active,sort_order,created_at,icon_url,icon_status,icon_checked_at,icon_storage_path',
    [C]: 'id,name,icon,sort_order,is_active,created_at',
    [L]: 'bookmark_id,category_id',
    [T]: 'key,value,description',
  }

  // 公开浏览独立于认证组件。所有数据请求都有限时，分页以服务端实际返回条数为准。
  async function request(path, { method = 'GET', body, token, prefer, timeout = 14000 } = {}) {
    const headers = { apikey: SUPABASE_ANON_KEY, Authorization: 'Bearer ' + (token || SUPABASE_ANON_KEY) }
    if (prefer) headers.Prefer = prefer
    if (body !== undefined) headers['Content-Type'] = 'application/json'
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)
    try {
      const res = await fetch(SUPABASE_URL + path, {
        headers,
        method,
        body: JSON.stringify(body),
        signal: controller.signal,
        cache: 'no-store',
      })
      const raw = await res.text()
      let data
      try {
        data = raw ? JSON.parse(raw) : null
      } catch {
        fail('服务器响应格式异常（' + res.status + '）')
      }
      if (!res.ok) {
        const err = new Error(
          data?.message || data?.error_description || data?.error || '请求失败（' + res.status + '）',
        )
        err.code = data?.code
        throw err
      }
      const total = res.headers.get('Content-Range')?.split('/')[1]
      return { data, total: total && total !== '*' ? Number(total) : null }
    } finally {
      clearTimeout(timer)
    }
  }
  async function sessionToken() {
    if (!admin || !client) fail('请先登录管理员')
    const { data, error } = await client.auth.getSession()
    if (error || !data?.session || data.session.user?.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase())
      fail('会话已失效，请重新登录')
    return data.session.access_token
  }
  async function read(table, filter = '', fields = columns[table], privateRead = false, limit = 500) {
    const token = privateRead ? await sessionToken() : null
    const rows = []
    do {
      const path =
        '/rest/v1/' + table + '?select=' + fields + filter + '&limit=' + limit + '&offset=' + rows.length
      const { data, total } = await request(path, { token, prefer: 'count=exact' })
      if (!Array.isArray(data)) fail('无法读取 ' + table)
      rows.push(...data)
      if (limit === 1 || !data.length || (total === null ? data.length < limit : rows.length >= total)) break
    } while (true)
    return rows
  }
  const schemaError = (e) => ['42703', 'PGRST204', 'PGRST205', '42P01'].includes(e.code)
  async function publicData() {
    const warnings = []
    async function table(name, filter, fallback) {
      try {
        return await read(name, filter)
      } catch (e) {
        if (name === B && !schemaError(e)) throw e
        warnings.push(name)
        if (schemaError(e) && fallback) return fallback()
        if (name === B || (ready && !schemaError(e) && name !== T)) throw e
        return []
      }
    }
    const [rows, categories, links, strings] = await Promise.all([
      table(
        B,
        '&is_active=eq.true&or=(is_deleted.is.null,is_deleted.eq.false)&order=sort_order.asc,created_at.desc,id.asc',
        () =>
          read(B, '&is_active=eq.true&order=id.asc', 'id,title,url,description,category,is_active,created_at'),
      ),
      table(C, '&is_active=eq.true&order=sort_order.asc,created_at.asc,id.asc', () =>
        read(C, '&is_active=eq.true&order=id.asc', 'id,name,sort_order,is_active,created_at'),
      ),
      table(L, '&order=bookmark_id.asc,category_id.asc'),
      table(T, '&order=key.asc', () => read(T, '&order=key.asc', 'key,value')),
    ])
    return { rows, categories, links, strings, warnings }
  }
  function status() {
    const sync = $('#sync')
    const ok = fresh && !partial.length
    sync.dataset.state = !fresh && !loading ? 'error' : ok && live ? 'live' : 'wait'
    sync.lastElementChild.textContent = !fresh
      ? loading
        ? '连接中'
        : ready
          ? '离线缓存'
          : '重试连接'
      : partial.length
        ? '部分同步'
        : live
          ? '实时同步'
          : '已读取'
    sync.title =
      (lastError || (partial.length ? '检查 ' + partial.join('、') : live ? '已订阅更新' : '定时同步')) +
      ' · 点击刷新'
  }
  function schedule(delay = 400) {
    clearTimeout(reloadTimer)
    reloadTimer = setTimeout(() => refresh(), delay)
  }
  async function refresh(force = false) {
    if (busy && !force) {
      schedule(1200)
      return
    }
    const ticket = ++loadingId
    loading = true
    status()
    try {
      const data = await publicData()
      if (ticket !== loadingId) return
      partial = data.warnings
      const key = JSON.stringify(data)
      fresh = true
      lastError = ''
      if (!ready || key !== dataKey) {
        install(data)
        dataKey = key
      }
      if (!partial.length) save(CACHE, JSON.stringify({ at: Date.now(), data }))
      retryDelay = 3000
      schedule(partial.length ? 25000 : live ? 300000 : 60000)
      return true
    } catch (e) {
      if (ticket !== loadingId) return
      fresh = false
      lastError = describe(e)
      if (!ready) draw()
      schedule(retryDelay)
      retryDelay = Math.min(45000, retryDelay * 2)
      return false
    } finally {
      if (ticket === loadingId) {
        loading = false
        status()
      }
    }
  }
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = src
      script.crossOrigin = 'anonymous'
      script.integrity = 'sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p'
      const timer = setTimeout(() => script.onerror(), 8500)
      script.onload = () => {
        clearTimeout(timer)
        resolve()
      }
      script.onerror = () => {
        clearTimeout(timer)
        script.remove()
        reject(new Error('登录服务加载失败，请稍后重试'))
      }
      document.head.append(script)
    })
  }
  function setAdmin(value) {
    if (value === admin) return
    admin = value
    if (!admin) {
      batch = false
      selected.clear()
      panel.close()
    }
    hideMenu()
    layout()
    draw()
  }
  async function checkSession() {
    const ticket = ++authCounter
    const { data } = await client.auth.getSession()
    const user = data.session ? (await client.auth.getUser()).data.user : null
    if (ticket === authCounter)
      setAdmin(Boolean(user && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()))
  }
  async function connect() {
    const path = '/@supabase/supabase-js@2.121.0/dist/umd/supabase.js'
    if (!window.supabase?.createClient) {
      await loadScript('https://cdn.jsdelivr.net/npm' + path).catch(() =>
        loadScript('https://unpkg.com' + path),
      )
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    })
    client.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        authCounter++
        setAdmin(false)
      }
      if (['SIGNED_IN', 'USER_UPDATED', 'TOKEN_REFRESHED'].includes(event))
        setTimeout(() => checkSession().catch(() => setAdmin(false)), 0)
    })
    checkSession().catch(() => setAdmin(false))
    channel = client.channel('bookmark-house')
    for (const table of [B, C, L, T])
      channel.on('postgres_changes', { event: '*', schema: 'public', table }, () => schedule())
    channel.subscribe((state) => {
      const previous = live
      live = state === 'SUBSCRIBED'
      if (previous !== live && !loading) schedule(live ? 900 : 15000)
      status()
    })
    return client
  }
  function sdk() {
    if (!sdkTask)
      sdkTask = connect().catch((e) => {
        sdkTask = null
        throw e
      })
    return sdkTask
  }

  // 索引仅在数据变化时建立。关联表优先，旧版仅有 category 的记录仍可浏览和编辑。
  function searchIndex(title) {
    const name = norm(title),
      parts = [name, compact(name)]
    for (const [phrase, alias] of PINYIN_PHRASE_ALIASES) if (title.includes(phrase)) parts.push(alias)
    let full = '',
      first = ''
    for (const c of name) {
      const py = PINYIN_CHAR_MAP[c] || (/[a-z0-9]/.test(c) ? c : '')
      full += py
      first += py[0] || ''
    }
    return parts.join(' ') + ' ' + full + ' ' + first
  }
  function install({ rows, categories, links, strings }) {
    const linked = new Map()
    words = Object.fromEntries(
      strings
        .filter((x) => Object.hasOwn(labels, x.key) && String(x.value ?? '').trim())
        .map((x) => [x.key, String(x.value)]),
    )
    groups = categories
      .filter((g) => g.is_active !== false && !reserved(g.name))
      .sort(byOrder)
      .map((g, i) => ({
        ...g,
        id: String(g.id),
        icon: Object.hasOwn(groupIcons, g.icon) ? g.icon : 'folder',
        color: colors[i % colors.length],
      }))
    groupMap = new Map(groups.map((g) => [g.id, g]))
    const byName = new Map(groups.map((g) => [norm(g.name), g]))
    for (const link of links) {
      const b = String(link.bookmark_id),
        c = String(link.category_id)
      if (!groupMap.has(c)) continue
      if (!linked.has(b)) linked.set(b, new Set())
      linked.get(b).add(c)
    }
    books = rows
      .filter((x) => x.is_active !== false && !x.is_deleted)
      .map((x) => {
        const id = String(x.id),
          title = String(x.title || x.url || '未命名'),
          url = urlOf(x.url)
        const ids = [...(linked.get(id) || [])]
        const assigned = ids.map((k) => groupMap.get(k)).sort(byOrder)
        const fallback = byName.get(norm(x.category))
        if (!assigned.length && fallback) assigned.push(fallback)
        const names = assigned.map((g) => g.name)
        if (!names.length && !reserved(x.category)) names.push(x.category)
        return {
          ...x,
          id,
          title,
          href: url,
          host: url ? new URL(url).hostname.replace(/^www\./, '') : '链接格式无效',
          ids: assigned.map((g) => g.id),
          linked: ids,
          names,
          search: searchIndex(title),
          is_pinned: !!x.is_pinned,
        }
      })
      .sort(
        (a, b) =>
          Number(b.is_pinned) - Number(a.is_pinned) ||
          byOrder(a, b) ||
          String(b.created_at).localeCompare(String(a.created_at)),
      )
    bookMap = new Map(books.map((x) => [x.id, x]))
    buckets = new Map([
      ['all', books],
      ['pins', books.filter((b) => b.is_pinned)],
      ['loose', []],
    ])
    for (const g of groups) buckets.set(g.id, [])
    for (const x of books) {
      if (!x.ids.length) buckets.get('loose').push(x)
      for (const id of x.ids) buckets.get(id).push(x)
    }
    updateRecent()
    if (!buckets.has(scope)) scope = 'all'
    for (const id of selected) if (!bookMap.has(id)) selected.delete(id)
    ready = true
    revision++
    hideMenu()
    layout()
    draw()
  }
  function updateRecent() {
    buckets.set('recent', historyIds.map((k) => bookMap.get(k)).filter(Boolean))
  }
  function remember(id) {
    historyIds = [id, ...historyIds.filter((k) => k !== id)].slice(0, 50)
    save(CACHE + '-recent', JSON.stringify(historyIds))
    updateRecent()
    const count = $('#quick [data-id=recent] small')
    if (count) count.textContent = buckets.get('recent').length
  }
  function filterBooks(source, value) {
    if (!value) return source
    if (/^[a-z0-9\u4e00-\u9fff]+$/i.test(value)) {
      const term = value.toLowerCase()
      return source.filter((x) => x.search.includes(term))
    }
    const q = norm(value),
      short = compact(q)
    return source.filter((x) => x.search.includes(q) || (short && short !== q && x.search.includes(short)))
  }
  function choices() {
    return [
      { id: 'all', name: text('top.allTitle'), icon: 'all' },
      { id: 'pins', name: '置顶收藏', icon: 'star' },
      { id: 'recent', name: '最近访问', icon: 'recent' },
      ...groups,
      ...(buckets.get('loose')?.length ? [{ id: 'loose', name: '未分组', icon: 'folder' }] : []),
    ]
  }
  const scopeName = () => choices().find((g) => g.id === scope)?.name || text('top.allTitle')
  function navItem(g) {
    return `<button class="navItem" data-do="scopeTo" data-id="${esc(g.id)}" ${scope === g.id ? 'aria-current="page"' : ''} title="${esc(g.name)}">
    <span style="color:${g.color || 'inherit'}">${icon(g.icon)}</span><span>${esc(g.name)}</span><small>${buckets.get(g.id)?.length || 0}</small></button>`
  }
  function layout() {
    document.body.classList.toggle('adminView', admin)
    document.body.dataset.density = density
    document.title = $('#brand').textContent = text('brand.title')
    $('.brand').title = text('brand.subtitle')
    $('#groupTitle').textContent = text('sidebar.groupTitle')
    $('#help').innerHTML = icon('keyboard') + '<span>快捷键</span><kbd>?</kbd>'
    query.placeholder = innerWidth < 590 ? '搜索书签' : text('search.placeholder')
    $('#shortcut').textContent = /mac/i.test(navigator.platform) ? '⌘ K' : 'Ctrl K'
    $('#shortcut').title = text('search.idle')
    $('.searchBox [data-svg]').innerHTML = icon('search')
    const nav = choices()
    $('#quick').innerHTML = nav.slice(0, 3).map(navItem).join('')
    $('#groups').innerHTML = nav.slice(3).map(navItem).join('')
    $('#scope').innerHTML =
      '<span>' + esc(scope === 'all' ? '全部分组' : scopeName()) + '</span>' + icon('down')
    $('#groupTools').innerHTML = admin
      ? square('groups', '整理分组', 'edit') + square('newGroup', '新增分组', 'add')
      : ''
    $('#density').innerHTML = Object.entries(densityNames)
      .map(([k, v]) =>
        square('density', v, k === 'comfortable' ? 'all' : k, k, '', `aria-pressed="${density === k}"`),
      )
      .join('')
    $('#theme').innerHTML = icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')
    const loginLabel = text(admin ? 'admin.logoutButton' : 'admin.loginButton')
    $('#account').innerHTML = icon('user') + '<span class="cut">' + esc(loginLabel) + '</span>'
    $('#account').title = loginLabel
    $('#account').ariaLabel = loginLabel
    $('#actions').innerHTML =
      button('open', '一键打开', 'open', '', '', 'aria-label="一键打开当前书签"') +
      (admin
        ? button('tools', '管理', 'more', '', '', 'title="' + esc(text('admin.badge')) + '"') +
          button('add', text('bookmark.addButton').replace(/^[＋+]\s*/, ''), 'add', 'primary')
        : '')
    mobile()
  }
  function mobile() {
    const searching = !!query.value.trim()
    const key = searching ? 'search' : scope === 'all' ? 'home' : 'scope'
    $('#mobile').innerHTML = [
      ['home', '首页', 'home'],
      ['scope', '分组', 'folder'],
      ['search', '搜索', 'search'],
      admin ? ['add', '新增', 'add'] : ['account', '登录', 'user'],
      ['theme', '主题', document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon'],
    ]
      .map(([a, n, i]) => button(a, n, i, '', '', `aria-pressed="${key === a}"`))
      .join('')
  }
  function go(id, reset = false) {
    scope = id
    if (reset) query.value = ''
    layout()
    draw(true)
  }
  function logo(x) {
    const url = validIcon(x.icon_url)
    const first = Array.from(x.title.trim())[0]?.toUpperCase() || '?'
    const img =
      !url || badIcons.has(url)
        ? ''
        : `<img alt="" referrerpolicy="no-referrer" decoding="async" loading="lazy" src="${esc(url)}">`
    return `<span class="logo" aria-hidden="true" data-letter="${esc(first)}">${img || esc(first)}</span>`
  }
  function highlight(x, q) {
    const pos = q ? x.title.toLowerCase().indexOf(q.toLowerCase()) : -1
    const title =
      pos === -1
        ? esc(x.title)
        : esc(x.title.slice(0, pos)) +
          '<mark>' +
          esc(x.title.slice(pos, pos + q.length)) +
          '</mark>' +
          esc(x.title.slice(pos + q.length))
    return { title, caption: x.host + (q && pos < 0 ? ' · 拼音匹配' : '') }
  }
  function card(x, q) {
    const id = esc(x.id)
    const tags = x.names.length ? x.names.slice(0, 2) : ['未分组']
    const chips = tags
      .map(
        (name, i) =>
          `<span class="chip" style="--tag:${groupMap.get(x.ids[i])?.color || 'var(--soft)'}">${esc(name)}</span>`,
      )
      .join('')
    const { title, caption } = highlight(x, q)
    const desc = x.description || text('bookmark.emptyDesc')
    const hint = [x.title, desc, x.names.join(' · '), text('bookmark.openHint')].filter(Boolean).join('\n')
    const link = batch
      ? `data-do="choose" data-id="${id}" role="checkbox" aria-checked="${selected.has(x.id)}" tabindex="0"`
      : x.href
        ? `href="${esc(x.href)}" target="_blank" rel="noopener noreferrer" data-visit="${id}"`
        : 'tabindex="0" data-do="invalid"'
    const menu = batch
      ? square('choose', '选择书签', selected.has(x.id) ? 'check' : 'select', x.id, 'more')
      : square('more', '更多操作 · ' + x.title, 'more', x.id, 'more', 'aria-haspopup="true"')
    return `<article class="card${selected.has(x.id) ? ' selected' : ''}${x.href ? '' : ' disabled'}" data-book="${id}">
    <a class="cardLink" ${link} title="${esc(hint)}">
      <div class="cardHead">${logo(x)}<div class="info">
        <h3 class="${x.title.length > 15 ? 'long' : ''}">${title}</h3>
        <div class="meta">${esc(caption)}</div>
      </div></div>
      <div class="under"><p class="desc">${esc(desc)}</p><div class="tags">${chips}${x.names.length > 2 ? '<small>+' + (x.names.length - 2) + '</small>' : ''}</div></div>
    </a>${menu}</article>`
  }
  // 同一批数据的常用卡片直接复用。批量勾选有独立状态，不参与缓存。
  const cardNodes = new WeakMap()
  function appendCards(grid, items, q) {
    if (!batch && items.every((x) => cardNodes.has(x))) {
      const nodes = items.map((x) => {
        const entry = cardNodes.get(x)
        if (entry.q !== q) {
          const { title, caption } = highlight(x, q)
          entry.el.querySelector('h3').innerHTML = title
          entry.el.querySelector('.meta').textContent = caption
          entry.q = q
        }
        return entry.el
      })
      grid.append(...nodes)
      return
    }
    const start = grid.childElementCount
    grid.insertAdjacentHTML('beforeend', items.map((x) => card(x, q)).join(''))
    if (!batch && start < 96) items.forEach((x, i) => cardNodes.set(x, { el: grid.children[start + i], q }))
  }
  const sections = new Map()
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting && target.isConnected) nextPage(target)
    },
    { root: scroller, rootMargin: '380px' },
  )
  function nextPage(btn) {
    const state = sections.get(btn.dataset.id)
    if (!state || !btn.isConnected) return
    const chunk = state.rows.slice(state.index, state.index + 48)
    appendCards(btn.previousElementSibling, chunk, state.q)
    state.index += chunk.length
    observer.unobserve(btn)
    if (state.index >= state.rows.length) btn.remove()
    else observer.observe(btn)
  }
  const orderNames = { default: '默认排序', newest: '最近添加', name: '名称排序' }
  function section(key, name, glyph, rows, q, sortControl) {
    const reorder = admin && !batch && !q && order === 'default' && scope !== 'recent' && rows.length > 1
    const more = rows.length > 48
    sections.set(key, { rows, q, index: 48 })
    const tools =
      (scope === 'recent' ? button('clearHistory', '清空记录') : '') +
      (reorder ? button('reorder', '整理', 'drag', '', key) : '') +
      (sortControl && scope !== 'recent' ? button('order', orderNames[order], 'sort') : '')
    return `<section><div class="sectionHead">${icon(glyph)}<h2>${esc(name)}</h2><span class="num">${rows.length}</span>
    <div class="tools">${tools}</div></div>
    <div class="grid${key === 'pins' ? ' featured' : ''}"></div>
    ${more ? button('next', '显示更多', '', 'next', key) : ''}</section>`
  }
  function empty(name, desc, action = '', glyph = 'mark') {
    return `<div class="empty">${icon(glyph)}<h3>${esc(name)}</h3><p>${esc(desc)}</p>${action}</div>`
  }
  function draw(reset = false) {
    const q = query.value.trim()
    const source = buckets.get(scope) || []
    visible = filterBooks(source, q)
    if (order !== 'default' && scope !== 'recent') {
      visible = [...visible].sort((a, b) =>
        order === 'name'
          ? a.title.localeCompare(b.title, 'zh-CN')
          : String(b.created_at).localeCompare(String(a.created_at)),
      )
    }
    const count = visible.length
    $('#title').textContent = scopeName()
    $('#count').textContent = !ready
      ? lastError
        ? '暂时无法连接'
        : '正在读取书签…'
      : text(q ? 'top.searchSubtitle' : scope === 'all' ? 'top.allSubtitle' : 'top.categorySubtitle', count)
    $('#shortcut').hidden = !!q
    query.title = q ? text(count ? 'search.found' : 'search.empty', count) : '支持名称、拼音、首字母'
    const open = $('#actions [data-do=open]')
    open.disabled = !count
    open.title = '打开当前结果（' + count + '）'
    observer.disconnect()
    sections.clear()
    const top = reset ? 0 : scroller.scrollTop
    let html = ''
    if (!ready) {
      html = lastError
        ? empty('书签加载失败', lastError, button('sync', '重新连接', 'sync', 'primary'), 'sync')
        : '<div class="sectionHead"></div><div class="grid">' +
          '<div class="skeleton"></div>'.repeat(8) +
          '</div>'
    } else if (!count) {
      html = q
        ? empty(
            text('search.empty'),
            '换个关键词，或切换到全部分组。',
            button('clear', '清空搜索', 'close', 'plain'),
            'search',
          )
        : scope === 'recent'
          ? empty('暂无访问记录', '最近打开的书签仅保存在此浏览器。', '', 'recent')
          : empty(
              text('empty.title'),
              text('empty.desc'),
              admin ? button('add', '新增书签', 'add', 'primary') : '',
            )
    } else {
      const split = !q && scope !== 'recent'
      const pins = split ? visible.filter((x) => x.is_pinned) : []
      const rest = pins.length ? visible.filter((x) => !x.is_pinned) : visible
      if (pins.length) html += section('pins', '置顶收藏', 'star', pins, q, !rest.length)
      if (rest.length)
        html += section(
          'books',
          q ? '搜索结果' : scope === 'recent' ? '最近访问' : '书签列表',
          q ? 'search' : scope === 'recent' ? 'recent' : 'mark',
          rest,
          q,
          true,
        )
    }
    results.innerHTML = html
    const grids = results.querySelectorAll('.grid')
    let i = 0
    for (const state of sections.values()) appendCards(grids[i++], state.rows.slice(0, 48), q)
    for (const btn of results.querySelectorAll('.next')) {
      while (!reset && top && btn.isConnected && btn.offsetTop < top + scroller.clientHeight) nextPage(btn)
      if (btn.isConnected) observer.observe(btn)
    }
    if (!reset || scroller.scrollTop) scroller.scrollTop = top
    batchBar()
    mobile()
  }
  results.addEventListener(
    'load',
    (e) => {
      if (e.target.tagName === 'IMG') e.target.classList.add('loaded')
    },
    true,
  )
  results.addEventListener(
    'error',
    (e) => {
      if (e.target.tagName !== 'IMG') return
      const host = e.target.parentNode
      badIcons.add(e.target.src)
      if (host) host.textContent = host.dataset.letter
    },
    true,
  )

  // 表单使用原生 dialog 的焦点管理。菜单挂在根节点，避免卡片、滚动区裁切。
  let menuAnchor,
    onSubmit,
    dialogRevision,
    dialogClose,
    modalId = 0
  function hideMenu(back = false) {
    if (!pop.hidden && back) menuAnchor?.focus()
    menuAnchor?.setAttribute('aria-expanded', 'false')
    pop.hidden = true
    menuAnchor = null
  }
  function menu(anchor, html) {
    if (menuAnchor === anchor && !pop.hidden) return hideMenu()
    hideMenu()
    menuAnchor = anchor
    anchor.setAttribute('aria-expanded', 'true')
    const box = anchor.getBoundingClientRect()
    pop.innerHTML = html
    pop.hidden = false
    const above =
      box.top > innerHeight - box.bottom && innerHeight - box.bottom < Math.min(385, pop.scrollHeight + 12)
    pop.style.maxHeight = Math.min(560, (above ? box.top : innerHeight - box.bottom) - 16) + 'px'
    pop.style.left = Math.max(8, Math.min(box.right - pop.offsetWidth, innerWidth - 8 - pop.offsetWidth)) + 'px'
    pop.style.top = (above ? box.top - pop.offsetHeight - 6 : box.bottom + 6) + 'px'
    pop.querySelector('button')?.focus({ preventScroll: true })
  }
  function closeButton(name = '取消') {
    return button('close', name, '', 'plain')
  }
  function dialog(title, content, submit = '', handler = null, { wide = false, left = '', after = null } = {}) {
    hideMenu()
    modalId++
    dialogRevision = revision
    onSubmit = handler
    dialogClose = after
    panel.className = wide ? 'wide' : ''
    panel.innerHTML = `<form>
    <div class="dialogHead"><h2 id="panelTitle">${esc(title)}</h2>${square('close', '关闭', 'close')}</div>
    <div class="dialogBody">${content}</div><div id="error" role="alert"></div>
    <div class="dialogFoot">${left}${submit ? closeButton() + '<button type="submit" class="primary">' + esc(submit) + '</button>' : ''}</div>
  </form>`
    if (!panel.open) panel.showModal()
    panel.querySelector('[autofocus]')?.focus()
    return modalId
  }
  function field(name, label, value = '', attr = '', type = 'text') {
    const input =
      type === 'textarea'
        ? `<textarea name="${name}" ${attr}>${esc(value)}</textarea>`
        : `<input type="${type}" name="${name}" value="${esc(value)}" ${attr}>`
    return `<label class="field">${esc(label)}${input}</label>`
  }
  function check(name, label, checked = false) {
    return `<label class="inline"><input type="checkbox" name="${name}" ${checked ? 'checked' : ''}>${esc(label)}</label>`
  }
  function groupFields(ids = []) {
    const boxes = groups
      .map(
        (g) =>
          `<label><input type="checkbox" name="group" value="${esc(g.id)}" ${ids.includes(g.id) ? 'checked' : ''}>${esc(g.name)}</label>`,
      )
      .join('')
    return (
      '<div class="field">分组（可多选）</div><div class="options">' +
      (boxes || '<small>暂时没有分组，将保存到未分组。</small>') +
      '</div>'
    )
  }
  function needAdmin() {
    if (!admin) fail('请先登录管理员')
  }
  function assertFresh() {
    needAdmin()
    if (!fresh || partial.some((t) => t !== T)) fail('书签数据不完整，请先重新同步再修改')
    if (panel.open && dialogRevision !== revision) fail('数据已更新，请关闭后重新打开，避免覆盖新内容')
  }
  function confirmAction(title, desc, ok, handler) {
    dialog(title, '<p>' + esc(desc) + '</p>', ok, handler)
  }
  function login() {
    dialog(
      '管理员登录',
      field('email', '邮箱', '', 'required autofocus autocomplete="username"', 'email') +
        field('password', '密码', '', 'required autocomplete="current-password"', 'password'),
      '登录',
      async (data) => {
        const api = await sdk()
        const { data: result, error } = await api.auth.signInWithPassword({
          email: data.get('email').trim(),
          password: data.get('password'),
        })
        if (error) fail(error.message === 'Invalid login credentials' ? '邮箱或密码不正确' : error.message)
        if (result.user?.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
          await api.auth.signOut({ scope: 'local' })
          fail('此账号没有管理员权限')
        }
        setAdmin(true)
        panel.close()
        notify('已登录管理员')
      },
    )
  }
  async function logout() {
    const { error } = await client.auth.signOut({ scope: 'local' })
    if (error) throw error
    setAdmin(false)
    notify('已退出登录')
  }
  function help() {
    const keys = [
      ['Ctrl / ⌘ K', '搜索书签'],
      ['/', '聚焦搜索'],
      ['T', '切换主题'],
      ['Esc', '关闭弹窗或清空搜索'],
      ['?', '快捷键'],
    ]
    if (admin) keys.push(['N', '新增书签'], ['B', '批量管理'])
    dialog(
      '快捷键',
      '<div>' +
        keys
          .map(
            ([key, title]) =>
              '<div class="row"><span class="grow">' + title + '</span><kbd>' + key + '</kbd></div>',
          )
          .join('') +
        '</div>' +
        '<strong>' +
        esc(text('sidebar.tipTitle')) +
        '</strong><p>' +
        esc(text('sidebar.tipDesc')) +
        '</p><small>最近访问只在本机保存，最多 50 条。可在最近访问中清空。</small>',
    )
  }

  // 写操作不自动重试。检查返回行数，关联变更先补后删，失败时尝试撤回已写步骤。
  const eq = (id) => 'id=eq.' + encodeURIComponent(id)
  const idsFilter = (ids, key = 'id') => key + '=in.(' + ids.map(encodeURIComponent).join(',') + ')'
  const primary = { [B]: 'id', [C]: 'id', [L]: 'bookmark_id,category_id', [T]: 'key' }
  async function write(table, method, body, filter = '', fields = primary[table], expected) {
    const token = await sessionToken()
    const prefer =
      (filter.includes('on_conflict=') ? 'resolution=merge-duplicates,' : '') + 'return=representation'
    const path = '/rest/v1/' + table + '?select=' + fields + (filter ? '&' + filter : '')
    const { data } = await request(path, { method, token, body, prefer })
    if (!Array.isArray(data) || (expected != null && data.length !== expected))
      fail('操作返回条数异常，请检查权限或重新同步')
    return data
  }
  const patch = (table, id, body) => write(table, 'PATCH', body, eq(id), undefined, 1)
  const insert = (table, rows, fields) => write(table, 'POST', rows, '', fields, rows.length)
  const remove = (table, filter, n) => write(table, 'DELETE', undefined, filter, undefined, n)
  async function transaction(run, message, options = {}) {
    if (busy) return
    assertFresh()
    busy = true
    ++loadingId
    clearTimeout(reloadTimer)
    const undo = []
    let result, error
    try {
      result = await run((fn) => undo.push(fn))
    } catch (e) {
      error = describe(e)
      let incomplete = false
      for (const rollback of undo.reverse()) {
        try {
          await rollback()
        } catch {
          incomplete = true
        }
      }
      if (incomplete) error += '。部分更改未能撤回，请检查当前数据'
    }
    let refreshed
    try {
      refreshed = await refresh(true)
    } finally {
      busy = false
    }
    if (error) {
      if (panel.open && !refreshed) error += '。请重新同步后核对'
      fail(error)
    }
    if (panel.open) panel.close()
    if (options.clear) {
      selected.clear()
      batch = false
      draw()
    }
    if (message) notify(refreshed && !partial.length ? message : '写入已完成，等待重新同步')
    return result
  }
  async function chunks(rows, n, fn) {
    for (let i = 0; i < rows.length; i += n) await fn(rows.slice(i, i + n), i)
  }
  async function insertLinks(rows, record) {
    await chunks(rows, 100, async (chunk) => {
      await insert(L, chunk)
      record(async () => {
        const grouped = new Map()
        for (const link of chunk) {
          if (!grouped.has(link.bookmark_id)) grouped.set(link.bookmark_id, [])
          grouped.get(link.bookmark_id).push(link.category_id)
        }
        for (const [id, ids] of grouped)
          await remove(
            L,
            'bookmark_id=eq.' + encodeURIComponent(id) + '&' + idsFilter(ids, 'category_id'),
            ids.length,
          )
      })
    })
  }
  const linkRow = (bookmark_id, category_id) => ({ bookmark_id, category_id })
  // 按同样的更新值合并请求，避免每个书签单独读写。
  function collect(map, key, item) {
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(item)
  }
  async function changeLinks(changes, record, updateCategory = true) {
    const additions = [],
      deletions = new Map(),
      legacy = new Map()
    for (const { x, next } of changes) {
      const category = groupMap.get(next[0])?.name || ''
      if (updateCategory && category !== x.category) collect(legacy, category, x)
      for (const id of next) if (!x.linked.includes(id)) additions.push(linkRow(x.id, id))
      for (const id of x.linked) if (!next.includes(id)) collect(deletions, id, x.id)
    }
    await insertLinks(additions, record)
    for (const [category, items] of legacy) {
      await chunks(items, 60, async (part) => {
        await write(B, 'PATCH', { category }, idsFilter(part.map((x) => x.id)), undefined, part.length)
        record(async () => {
          for (const x of part) await patch(B, x.id, { category: x.category || '' })
        })
      })
    }
    for (const [categoryId, ids] of deletions) {
      await chunks(ids, 60, async (part) => {
        await remove(
          L,
          'category_id=eq.' + encodeURIComponent(categoryId) + '&' + idsFilter(part, 'bookmark_id'),
          part.length,
        )
        record(() =>
          insert(
            L,
            part.map((id) => linkRow(id, categoryId)),
          ),
        )
      })
    }
  }
  function nextOrder(list) {
    return list.reduce((m, x) => Math.max(m, num(x.sort_order)), 0) + 10
  }
  const subset = (obj, keys) => Object.fromEntries(keys.map((k) => [k, obj[k] ?? null]))
  function bookmarkForm(x) {
    assertFresh()
    const defaults = groupMap.has(scope) ? [scope] : []
    dialog(
      x ? '编辑书签' : '新增书签',
      field('title', '名称', x?.title, 'required autofocus maxlength="80"') +
        field('url', '链接', x?.url, 'required placeholder="https://example.com"', 'text') +
        field('desc', '简介', x?.description, 'maxlength="240"', 'textarea') +
        check('pinned', '置顶收藏', x?.is_pinned) +
        groupFields(x?.ids || defaults),
      '保存',
      async (data) => {
        const title = data.get('title').trim(),
          url = urlOf(data.get('url')),
          ids = data.getAll('group')
        if (!title) fail('请输入书签名称')
        if (!url) fail('请填写有效的 HTTP 或 HTTPS 链接')
        const body = {
          title,
          url,
          description: data.get('desc').trim(),
          is_pinned: data.has('pinned'),
          category: groupMap.get(ids[0])?.name || '',
        }
        if (x?.href !== url)
          Object.assign(body, {
            icon_url: null,
            icon_status: 'pending',
            icon_checked_at: null,
            icon_storage_path: null,
          })
        await transaction(
          async (record) => {
            if (x) {
              await patch(B, x.id, body)
              record(() => patch(B, x.id, subset(x, Object.keys(body))))
              await changeLinks([{ x, next: ids }], record, false)
            } else {
              const [created] = await insert(B, [
                { ...body, is_active: true, is_deleted: false, sort_order: nextOrder(books) },
              ])
              record(() => remove(B, eq(created.id), 1))
              await insertLinks(
                ids.map((id) => linkRow(created.id, id)),
                record,
              )
            }
          },
          x ? '书签已更新' : '已新增书签',
        )
      },
    )
  }
  function groupForm(g) {
    assertFresh()
    const options = Object.entries(groupIcons)
      .map(
        ([k, v]) =>
          `<label title="${v}"><input type="radio" name="glyph" aria-label="${v}" value="${k}" ${(g?.icon || 'paw-cat') === k ? 'checked' : ''}>${icon(k)}</label>`,
      )
      .join('')
    dialog(
      g ? '编辑分组' : '新增分组',
      field('name', '分组名称', g?.name, 'required autofocus maxlength="40"') +
        '<div class="field">图标</div><div class="options radioIcons">' +
        options +
        '</div>',
      '保存',
      async (data) => {
        const name = data.get('name').trim(),
          glyph = data.get('glyph') || 'paw-cat'
        if (reserved(name)) fail('请使用其他分组名称')
        if (groups.some((item) => item.id !== g?.id && norm(item.name) === norm(name))) fail('此分组已存在')
        await transaction(async (record) => {
          if (!g) return insert(C, [{ name, icon: glyph, is_active: true, sort_order: nextOrder(groups) }])
          await patch(C, g.id, { name, icon: glyph })
          record(() => patch(C, g.id, { name: g.name, icon: g.icon }))
          if (name !== g.name)
            await write(B, 'PATCH', { category: name }, 'category=eq.' + encodeURIComponent(g.name))
        }, '分组已保存')
      },
      { left: g ? button('deleteGroup', '删除分组', 'delete', 'danger', g.id) : '' },
    )
  }
  function deleteGroup(g) {
    confirmAction('删除分组', '确定删除「' + g.name + '」？书签会保留，其他分组不受影响。', '删除', () =>
      transaction(async (record) => {
        const touched = await write(B, 'PATCH', { category: '' }, 'category=eq.' + encodeURIComponent(g.name))
        record(() =>
          chunks(touched, 60, (part) =>
            write(B, 'PATCH', { category: g.name }, idsFilter(part.map((x) => x.id))),
          ),
        )
        await remove(C, eq(g.id), 1)
      }, '分组已删除'),
    )
  }
  function editText() {
    if (partial.includes(T)) fail('页面文案没有完整加载，请重新同步')
    const entries = Object.entries(labels)
    dialog(
      '页面文案',
      entries.map(([key, [name]]) => field(key, name, text(key, '{count}'), 'maxlength="500"')).join(''),
      '保存',
      async (data) => {
        const rows = entries
          .filter(([k]) => data.get(k).trim() !== text(k, '{count}'))
          .map(([key, [description, fallback]]) => ({
            key,
            value: data.get(key).trim() || fallback,
            description,
          }))
        if (!rows.length) return panel.close()
        await transaction(async () => {
          try {
            await write(T, 'POST', rows, 'on_conflict=key', undefined, rows.length)
          } catch (e) {
            if (e.code !== '42P10') throw e
            for (const row of rows) {
              const updated = await write(T, 'PATCH', row, 'key=eq.' + encodeURIComponent(row.key))
              if (!updated.length) await insert(T, [row])
            }
          }
        }, '页面文案已保存')
      },
      { wide: true },
    )
  }
  function batchBar() {
    const el = $('#batch')
    el.hidden = !batch
    if (!batch) {
      el.innerHTML = ''
      return
    }
    el.innerHTML =
      '<strong>已选 ' +
      selected.size +
      ' 项</strong>' +
      button('chooseAll', '全选当前') +
      button('chooseNone', '清空') +
      button('batchDo', '批量操作', 'batch', 'primary', '', selected.size ? '' : 'disabled') +
      button('batch', '完成')
  }
  function toggleBatch() {
    needAdmin()
    batch = !batch
    selected.clear()
    draw()
  }
  function choose(id) {
    if (!batch || !admin) return
    if (selected.has(id)) selected.delete(id)
    else selected.add(id)
    const cardEl = results.querySelector('[data-book="' + CSS.escape(id) + '"]')
    cardEl.classList.toggle('selected', selected.has(id))
    cardEl.querySelector('.cardLink').setAttribute('aria-checked', selected.has(id))
    cardEl.querySelector('.more').innerHTML = icon(selected.has(id) ? 'check' : 'select')
    batchBar()
  }
  const selection = () => books.filter((x) => selected.has(x.id))
  const batchActions = { append: '添加分组', replace: '替换分组', detach: '移除分组' }
  function batchGroup(mode) {
    const items = selection()
    if (!items.length) fail('请先选择书签')
    dialog(
      batchActions[mode],
      '<p>已选择 ' + items.length + ' 个书签</p>' + groupFields(),
      '确认修改',
      async (data) => {
        const ids = data.getAll('group')
        if (!ids.length) fail('请至少选择一个分组')
        const changes = items.map((x) => ({
          x,
          next:
            mode === 'append'
              ? uniq([...x.ids, ...ids])
              : mode === 'replace'
                ? ids
                : x.ids.filter((id) => !ids.includes(id)),
        }))
        await transaction((record) => changeLinks(changes, record), '已更新 ' + items.length + ' 个书签', {
          clear: true,
        })
      },
    )
  }
  async function multiUpdate(items, body, message, clear = false) {
    if (!items.length) fail('没有选中书签')
    await transaction(
      async (record) =>
        chunks(items, 60, async (part) => {
          await write(B, 'PATCH', body, idsFilter(part.map((x) => x.id)), undefined, part.length)
          record(async () => {
            for (const x of part) await patch(B, x.id, subset(x, Object.keys(body)))
          })
        }),
      message,
      { clear },
    )
  }
  function trashItems(items) {
    confirmAction(
      '移入回收站',
      items.length === 1
        ? '确定删除「' + items[0].title + '」？'
        : '确定删除选中的 ' + items.length + ' 个书签？',
      '移入回收站',
      () =>
        multiUpdate(
          items,
          { is_active: false, is_deleted: true, deleted_at: new Date().toISOString() },
          '已移入回收站',
          batch,
        ),
    )
  }
  let trashRows = []
  async function trash() {
    needAdmin()
    const ticket = dialog('回收站', '<p>正在读取…</p>', '', null, { wide: true })
    const rows = await read(
      B,
      '&is_deleted=eq.true&order=deleted_at.desc,id.asc',
      'id,title,url,deleted_at',
      true,
    )
    if (ticket !== modalId || !panel.open || !admin) return
    trashRows = rows
    const list = rows
      .map(
        (
          x,
        ) => `<div class="row"><div class="grow"><b>${esc(x.title)}</b><div class="cut muted">${esc(x.url)}</div></div>
    ${button('restore', '恢复', '', 'plain', x.id)}${square('purge', '彻底删除', 'delete', x.id, 'danger')}</div>`,
      )
      .join('')
    dialog('回收站 · ' + rows.length, list ? '<div>' + list + '</div>' : '<p>回收站是空的。</p>', '', null, {
      wide: true,
      left: (rows.length ? button('purgeAll', '清空回收站', 'delete', 'danger') : '') + closeButton('关闭'),
    })
  }
  async function restore(id) {
    await transaction(
      () =>
        write(
          B,
          'PATCH',
          { is_active: true, is_deleted: false, deleted_at: null },
          eq(id) + '&is_deleted=eq.true',
          undefined,
          1,
        ),
      '',
    )
    await trash()
  }
  function purge(id) {
    const items = id ? trashRows.filter((x) => String(x.id) === id) : trashRows
    if (!items.length) return
    confirmAction(
      '彻底删除',
      '将永久删除' +
        (id ? '「' + items[0].title + '」' : '这 ' + items.length + ' 个书签') +
        '，此操作无法撤销。',
      '彻底删除',
      async () => {
        await transaction(
          () =>
            chunks(items, 60, (part) =>
              remove(B, idsFilter(part.map((x) => x.id)) + '&is_deleted=eq.true', part.length),
            ),
          '',
        )
        await trash()
      },
    )
  }

  // 只在确认时提交排序。局部分组排序占用原有位置，不把其他分组挤到末尾。
  let draft = [],
    sortingGroups = false,
    dragId = ''
  function ordering(key) {
    assertFresh()
    sortingGroups = key === 'groups'
    const original = sortingGroups ? groups : sections.get(key)?.rows
    if (!original) return
    draft = [...original]
    dragId = ''
    const base = sortingGroups ? groups : books.filter((x) => x.is_pinned === (key === 'pins'))
    dialog(
      sortingGroups ? '整理分组' : '整理书签',
      '<div class="stack" id="draft"></div>',
      '保存排序',
      async () => {
        if (original.every((x, i) => draft[i].id === x.id)) return panel.close()
        const allowed = new Set(original.map((x) => x.id))
        let cursor = 0
        const next = base.map((x) => (allowed.has(x.id) ? draft[cursor++] : x))
        const table = sortingGroups ? C : B
        const distinct = base.every((x, i) => i === 0 || byOrder(x, base[i - 1]) > 0)
        const changed = next
          .map((x, i) => ({ x, sort: distinct ? num(base[i].sort_order) : (i + 1) * 10 }))
          .filter(({ x, sort }) => num(x.sort_order) !== sort)
        await transaction(async (record) => {
          await chunks(changed, 4, async (part) => {
            const writes = await Promise.allSettled(
              part.map(async ({ x, sort }) => {
                await patch(table, x.id, { sort_order: sort })
                record(() => patch(table, x.id, { sort_order: x.sort_order }))
              }),
            )
            const failed = writes.find((x) => x.status === 'rejected')
            if (failed) throw failed.reason
          })
        }, '已保存排序')
      },
      { wide: true, left: sortingGroups ? button('newGroup', '新增分组', 'add') : '' },
    )
    drawDraft()
  }
  function drawDraft() {
    $('#draft').innerHTML = draft
      .map(
        (x, i) => `<div class="row" data-drag="${esc(x.id)}" draggable="true">
    <span class="handle">${icon('drag')}</span>
    <span class="grow cut" title="${esc(x.title || x.name)}">${esc(x.title || x.name)}</span>
    ${sortingGroups ? square('editGroup', '编辑分组', 'edit', x.id) : ''}
    ${square('up', '上移', 'up', x.id, '', i ? '' : 'disabled')}${square('down', '下移', 'down', x.id, '', i === draft.length - 1 ? 'disabled' : '')}</div>`,
      )
      .join('')
  }
  function move(id, target) {
    const from = draft.findIndex((x) => x.id === id)
    const to = typeof target === 'number' ? from + target : draft.findIndex((x) => x.id === target)
    if (from < 0 || to < 0 || to >= draft.length || to === from) return
    draft.splice(to, 0, draft.splice(from, 1)[0])
    drawDraft()
    const dest = $('#draft').children[to]
    dest.scrollIntoView({ block: 'nearest' })
    dest
      .querySelector('[data-do="' + (to < from ? 'up' : 'down') + '"]:enabled')
      ?.focus({ preventScroll: true })
  }
  panel.addEventListener('dragstart', (event) => {
    dragId = event.target.closest('[data-drag]')?.dataset.drag
    if (dragId) event.dataTransfer.setData('text/plain', dragId)
  })
  panel.addEventListener('dragover', (event) => {
    const row = event.target.closest('[data-drag]')
    if (!dragId || !row) return
    event.preventDefault()
    $('#draft .over')?.classList.remove('over')
    row.classList.add('over')
  })
  panel.addEventListener('dragend', () => {
    dragId = ''
    $('#draft .over')?.classList.remove('over')
  })
  panel.addEventListener('drop', (event) => {
    const row = event.target.closest('[data-drag]')
    if (!dragId || !row) return
    event.preventDefault()
    move(dragId, row.dataset.drag)
    dragId = ''
  })

  // 备份、导入预览与批量写入
  function exportFile(csv = false, chosen = false) {
    needAdmin()
    if (!fresh || partial.some((x) => x !== T)) fail('数据尚未完整同步，请重试')
    const list = chosen ? selection() : books
    if (!list.length && chosen) fail('请先选择书签')
    const rows = list.map((x) => ({
      ...subset(x, [
        'title',
        'url',
        'description',
        'is_pinned',
        'sort_order',
        'icon_url',
        'icon_status',
        'icon_storage_path',
        'icon_checked_at',
      ]),
      category: x.names[0] || '',
      categories: x.names,
      category_names: x.names,
    }))
    let content, mime
    if (csv) {
      const cell = (value) => {
        const str = String(value ?? '')
        return '"' + (/^[\s\u0000-\u001f]*[=+@-]/.test(str) ? "'" : '') + str.replaceAll('"', '""') + '"'
      }
      const head = ['title', 'url', 'description', 'categories', 'is_pinned', 'icon_url', 'sort_order']
      content =
        '\ufeff' +
        [head, ...rows.map((x) => head.map((k) => (k === 'categories' ? x.categories.join(' | ') : x[k])))]
          .map((r) => r.map(cell).join(','))
          .join('\r\n')
      mime = 'text/csv'
    } else {
      const names = new Set(rows.flatMap((x) => x.categories))
      const categories = groups
        .filter((g) => !chosen || names.has(g.name))
        .map((g) => subset(g, ['name', 'icon', 'sort_order']))
      content = JSON.stringify(
        {
          app: 'bookmark-hub',
          version: 3,
          exported_at: new Date().toISOString(),
          total: rows.length,
          categories,
          bookmarks: rows,
        },
        null,
        2,
      )
      mime = 'application/json'
    }
    const link = document.createElement('a')
    link.download =
      'bookmarks-' +
      (chosen ? 'selected-' : '') +
      new Date().toISOString().slice(0, 10) +
      (csv ? '.csv' : '.json')
    link.href = URL.createObjectURL(new Blob([content], { type: mime + ';charset=utf-8' }))
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
  function parseFile(raw, name) {
    if (/\.html?$/i.test(name) || /^\s*<!doctype netscape/i.test(raw)) {
      const template = document.createElement('template')
      template.innerHTML = raw
      const bookmarks = [...template.content.querySelectorAll('a[href]')].map((a) => {
        const categories = []
        for (let node = a.parentElement; node; node = node.parentElement) {
          if (node.tagName === 'DL' && node.previousElementSibling?.tagName === 'H3')
            categories.unshift(node.previousElementSibling.textContent.trim())
        }
        return {
          title: a.textContent.trim() || a.getAttribute('href'),
          url: a.getAttribute('href'),
          categories: categories.slice(-2),
        }
      })
      return { bookmarks, categories: [] }
    }
    let obj
    try {
      obj = JSON.parse(raw.replace(/^\ufeff/, ''))
    } catch {
      fail('无法解析 JSON，请检查备份文件')
    }
    if (Array.isArray(obj)) return { bookmarks: obj, categories: [] }
    if (!Array.isArray(obj?.bookmarks)) fail('文件中缺少书签列表')
    return { bookmarks: obj.bookmarks, categories: Array.isArray(obj.categories) ? obj.categories : [] }
  }
  function importPlan(parsed, skip) {
    const known = new Set(books.map((x) => x.href))
    const seen = new Set(),
      items = [],
      names = new Map()
    let invalid = 0,
      dup = 0,
      existing = 0
    function addName(name, meta = {}) {
      if (typeof name !== 'string' || reserved(name.trim())) return
      name = name.trim().slice(0, 40)
      const key = norm(name)
      if (!names.has(key))
        names.set(key, {
          name,
          icon: Object.hasOwn(groupIcons, meta.icon) ? meta.icon : 'paw-cat',
          sort_order: meta.sort_order,
        })
      return key
    }
    for (const g of parsed.categories) if (g) addName(g.name || g, g)
    for (const item of parsed.bookmarks) {
      const url = urlOf(item?.url || item?.href),
        title = String(item?.title || item?.name || '').trim()
      if (!url || !title) {
        invalid++
        continue
      }
      if (seen.has(url)) {
        dup++
        continue
      }
      seen.add(url)
      if (known.has(url)) {
        existing++
        if (skip) continue
      }
      let tags = item.categories ?? item.category_names ?? [item.category]
      if (!Array.isArray(tags)) tags = [tags]
      if (!tags.some(Boolean) && groupMap.has(scope)) tags = [groupMap.get(scope).name]
      const keys = uniq(tags.map((tag) => addName(tag)).filter(Boolean))
      items.push({
        title: title.slice(0, 80),
        url,
        description: String(item.description || item.desc || '').slice(0, 240),
        keys,
        is_pinned: item.is_pinned === true || item.is_pinned === 'true',
        sort_order: item.sort_order,
        icon_url: validIcon(item.icon_url) || null,
        icon_storage_path: typeof item.icon_storage_path === 'string' ? item.icon_storage_path : null,
        icon_checked_at: !isNaN(Date.parse(item.icon_checked_at))
          ? new Date(item.icon_checked_at).toISOString()
          : null,
      })
    }
    const missing = [...names.values()]
      .filter((g) => !groups.some((x) => norm(x.name) === norm(g.name)))
      .sort(byOrder)
    return { items, missing, dup, existing, invalid }
  }
  async function importRows(plan) {
    const { items, missing } = plan
    const byName = new Map(groups.map((g) => [norm(g.name), g]))
    const startGroup = nextOrder(groups),
      startBook = nextOrder(books)
    await transaction(
      async (record) => {
        await chunks(missing, 50, async (part, offset) => {
          const rows = await insert(
            C,
            part.map((g, i) => ({
              ...g,
              is_active: true,
              sort_order:
                groups.length === 0 && Number.isFinite(g.sort_order)
                  ? g.sort_order
                  : startGroup + (offset + i) * 10,
            })),
            'id,name',
          )
          record(() => remove(C, idsFilter(rows.map((x) => x.id)), rows.length))
          for (const g of rows) byName.set(norm(g.name), g)
        })
        await chunks(items, 40, async (part, offset) => {
          const lookup = new Map(part.map((x) => [x.url, x]))
          const rows = part.map(({ keys, ...x }, i) => ({
            ...x,
            category: byName.get(keys[0])?.name || '',
            is_active: true,
            is_deleted: false,
            icon_status: x.icon_url ? 'success' : 'pending',
            icon_storage_path: x.icon_url ? x.icon_storage_path : null,
            sort_order:
              books.length === 0 && Number.isFinite(x.sort_order)
                ? x.sort_order
                : startBook + (offset + i) * 10,
          }))
          const created = await insert(B, rows, 'id,url')
          record(() => remove(B, idsFilter(created.map((x) => x.id)), created.length))
          const pairs = created.flatMap((row) =>
            lookup.get(row.url).keys.map((k) => linkRow(row.id, byName.get(k).id)),
          )
          await insertLinks(pairs, record)
          $('#preview').textContent = '已写入 ' + (offset + rows.length) + ' / ' + items.length
        })
      },
      '已导入 ' + items.length + ' 条书签，新增 ' + missing.length + ' 个分组',
    )
  }
  function backup() {
    needAdmin()
    let parsed,
      plan,
      serial = 0
    const ticket = dialog(
      '导入与导出',
      '<div class="tools">' +
        button('json', '导出 JSON', 'storage', 'plain') +
        button('csv', '导出 CSV', 'mini', 'plain') +
        '</div>' +
        '<label class="field">导入 JSON 备份或浏览器书签 HTML</label><input type="file" class="file" id="file" accept=".json,.html,.htm,application/json,text/html">' +
        check('skip', '跳过已有网址', true) +
        '<div class="preview" id="preview">选择文件后显示预览。</div>',
      '确认导入',
      () => {
        if (!plan) fail('请先选择文件')
        return importRows(plan)
      },
      { wide: true },
    )
    const submit = panel.querySelector('[type=submit]')
    submit.disabled = true
    function preview() {
      if (!parsed) return
      plan = importPlan(parsed, $('[name=skip]').checked)
      const { items, missing, dup, existing, invalid } = plan
      $('#preview').innerHTML =
        `将导入 <b>${items.length}</b> 条，新增 ${missing.length} 个分组<br>文件内重复 ${dup} · 已有 ${existing} · 无效 ${invalid}` +
        items
          .slice(0, 6)
          .map(
            (x) =>
              '<div class="row"><span class="cut grow">' +
              esc(x.title) +
              '</span><small class="cut">' +
              esc(new URL(x.url).hostname) +
              '</small></div>',
          )
          .join('')
      submit.disabled = !items.length && !missing.length
    }
    $('[name=skip]').onchange = preview
    $('#file').onchange = async (e) => {
      const file = e.target.files[0],
        n = ++serial
      plan = parsed = null
      submit.disabled = true
      $('#error').textContent = ''
      $('#preview').textContent = '正在读取…'
      try {
        if (!file) fail('请选择文件')
        if (file.size > 25 * 1024 * 1024) fail('文件超过 25 MB，请分批导入')
        const raw = await file.text()
        if (n !== serial || ticket !== modalId || !panel.open) return
        parsed = parseFile(raw, file.name)
        preview()
      } catch (e) {
        if (n === serial && ticket === modalId) $('#preview').textContent = describe(e)
      }
    }
  }

  // 仅保留现有项目 Storage 图标。链接检测和图标处理均走原有 Edge Functions。
  async function edge(name, body) {
    const token = await sessionToken()
    const { data } = await request('/functions/v1/' + name, {
      method: 'POST',
      token,
      body,
      timeout: name === 'check-bookmark-link' ? 26000 : 45000,
    })
    if (!data) fail('接口没有返回结果')
    return data
  }
  async function repair(x, file) {
    const data = await edge('fetch-bookmark-icon', {
      bookmark_id: x.id,
      url: x.href,
      force: true,
      debug: true,
      ...file,
    })
    const url = validIcon(data.icon_url)
    if (!url || data.ok === false)
      fail(data.message || data.error || data.attempts?.at(-1)?.error || '未返回有效的缓存图标')
    badIcons.delete(url)
    return '已缓存'
  }
  function upload(x) {
    dialog(
      '上传图标',
      '<p>' +
        esc(x.title) +
        '</p><input required class="file" type="file" name="icon" accept=".png,.jpg,.jpeg,.ico,.webp,.svg"><small>PNG、JPG、ICO、WebP 或 SVG，最大 1.5 MB。</small>',
      '上传',
      async (data) => {
        const file = data.get('icon')
        if (!file.size || file.size > 1572864 || !/\.(png|jpe?g|ico|webp|svg)$/i.test(file.name))
          fail('文件类型或大小不符合要求')
        const file_base64 = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result.split(',')[1])
          reader.onerror = () => reject(reader.error)
          reader.readAsDataURL(file)
        })
        cardNodes.delete(x)
        await transaction(
          () =>
            repair(x, {
              mode: 'upload',
              file_name: file.name,
              content_type: file.type || 'application/octet-stream',
              file_base64,
            }),
          '图标已上传',
        )
        draw()
      },
    )
  }
  function iconTools() {
    const missing = books.filter(
      (x) => !validIcon(x.icon_url) || badIcons.has(x.icon_url) || x.icon_status === 'failed',
    )
    dialog(
      '修复图标',
      '<p>共 ' +
        books.length +
        ' 条书签，' +
        missing.length +
        ' 条图标缺失或异常。</p><div class="stack">' +
        button('fixMissing', '修复缺失或异常图标', 'sync') +
        button('fixAll', '重新获取全部图标', 'image') +
        '</div>',
    )
  }
  async function checkLink(x) {
    const r = await edge('check-bookmark-link', { bookmark_id: x.id, title: x.title, url: x.href })
    const name =
      {
        ok: '正常',
        redirect: '跳转',
        blocked: '访问受限',
        not_found: '失效',
        timeout: '超时',
        network_error: '网络错误',
      }[r.status] || '未知'
    const detail = [name, r.http_status || '', r.error || '', r.final_url !== x.href ? r.final_url : '']
      .filter(Boolean)
      .join(' · ')
    if (!['ok', 'redirect'].includes(r.status)) fail(detail)
    return detail
  }
  function runJobs(items, links = false) {
    assertFresh()
    if (!items.length) fail('没有需要处理的书签')
    const title = links ? '检测链接' : '修复图标'
    confirmAction(
      title,
      '将处理 ' + items.length + ' 个书签。' + (links ? '' : '已有图标可能被替换。'),
      '开始',
      async () => {
        let finished = 0,
          ok = 0,
          cursor = 0,
          stopped = false
        const ticket = dialog(
          title,
          '<progress max="' + items.length + '" value="0"></progress><p id="progress"></p><div id="log"></div>',
          '',
          null,
          {
            wide: true,
            left: button('stop', '停止', 'close', 'plain'),
            after: () => {
              stopped = true
            },
          },
        )
        const output = $('#log'),
          counter = $('#progress'),
          meter = $('progress')
        const stop = $('[data-do=stop]')
        stop.onclick = () => {
          stopped = true
          stop.disabled = true
          counter.textContent = '等待已发送的请求完成…'
        }
        async function work() {
          while (!stopped && cursor < items.length && admin && panel.open && modalId === ticket) {
            const x = items[cursor++]
            let label,
              passed = false
            try {
              if (!x.href) fail('链接格式无效')
              label = await (links ? checkLink(x) : repair(x))
              ok++
              passed = true
            } catch (e) {
              label = describe(e)
            }
            meter.value = ++finished
            counter.textContent =
              '已处理 ' + finished + ' / ' + items.length + ' · 成功 ' + ok + ' · 待检查 ' + (finished - ok)
            output.insertAdjacentHTML(
              passed ? 'beforeend' : 'afterbegin',
              '<div class="row"><span class="grow">' +
                esc(x.title) +
                '</span><span class="' +
                (passed ? 'good' : 'bad') +
                '">' +
                esc(label) +
                '</span></div>',
            )
          }
        }
        await Promise.all(Array.from({ length: links ? 3 : 2 }, work))
        if (!links) {
          // 同一 Storage 地址更新后也要清除本地失败标记与占位节点。
          for (const x of items) cardNodes.delete(x)
          if (await refresh()) draw()
        }
        if (panel.open && modalId === ticket) {
          if (stopped) counter.textContent = '已停止，已处理 ' + finished + ' / ' + items.length
          $('.dialogFoot').innerHTML = closeButton('完成')
        }
      },
    )
  }
  async function diagnostics() {
    needAdmin()
    const ticket = dialog('系统检查', '<p>正在检查表字段和连接…</p>', '', null, { wide: true })
    const checks = await Promise.all(
      [B, C, L, T].map(async (table) => {
        try {
          const data = await read(
            table,
            table === T ? '&order=key.asc' : '',
            columns[table],
            true,
            table === T ? 500 : 1,
          )
          if (table === T && new Set(data.map((x) => x.key)).size !== data.length) fail('文案键重复')
          return [table, '可读取', true]
        } catch (e) {
          return [table, describe(e), false]
        }
      }),
    )
    if (ticket !== modalId || !panel.open) return
    checks.push(
      ['实时订阅', live ? '已连接' : '暂未连接，定时同步中', live],
      ['管理员', admin ? '已登录' : '未登录', admin],
    )
    dialog(
      '系统检查',
      '<div>' +
        checks
          .map(
            ([name, note, ok]) =>
              '<div class="row"><span class="grow">' +
              esc(name) +
              '</span><span class="' +
              (ok ? 'good' : 'bad') +
              '">' +
              esc(note) +
              '</span></div>',
          )
          .join('') +
        '</div>',
      '',
      null,
      { wide: true, left: button('health', '重新检查', 'sync', 'plain') },
    )
  }

  // 同一个弹出菜单服务所有卡片。支持键盘、复制、浏览器原生新标签和触摸。
  function cardMenu(anchor, x) {
    const entries = [
      button('copy', '复制链接', 'copy', '', x.id),
      button('detail', '书签详情', 'book', '', x.id),
    ]
    if (admin)
      entries.push(
        button('edit', '编辑书签', 'edit', '', x.id),
        button('pin', x.is_pinned ? '取消置顶' : '置顶', 'star', '', x.id),
        button('fix', '修复图标', 'sync', '', x.id),
        button('upload', '上传图标', 'image', '', x.id),
        button('trashOne', '删除', 'delete', 'danger', x.id),
      )
    menu(anchor, entries.join(''))
  }
  function adminTools(anchor) {
    needAdmin()
    const entries = [
      ['add', '新增书签', 'add'],
      ['groups', '整理分组', 'folder'],
      ['newGroup', '新增分组', 'add'],
      ['batch', batch ? '退出批量' : '批量管理', 'batch'],
      ['backup', '导入与导出', 'storage'],
      ['trash', '回收站', 'delete'],
      ['icons', '修复图标', 'image'],
      ['links', '检测当前链接', 'link'],
      ['text', text('admin.textButton'), 'text'],
      ['health', '系统检查', 'health'],
      ['help', '快捷键', 'keyboard'],
      ['account', text('admin.logoutButton'), 'user'],
    ]
    menu(anchor, entries.map((args) => button(...args)).join(''))
  }
  function batchMenu(anchor) {
    const actions = [
      ['append', '添加分组', 'add'],
      ['replace', '替换分组', 'folder'],
      ['detach', '移除分组', 'close'],
      ['pinMany', '置顶', 'star'],
      ['unpinMany', '取消置顶', 'star'],
      ['fixMany', '修复图标', 'sync'],
      ['chosen', '导出选中', 'storage'],
      ['deleteMany', '删除', 'delete', 'danger'],
    ]
    menu(anchor, actions.map((args) => button(...args)).join(''))
  }
  function openAll() {
    const list = visible.filter((x) => x.href)
    if (!list.length) return notify('当前没有有效链接')
    const run = () => {
      panel.close()
      for (const x of list) window.open(x.href, '_blank', 'noopener,noreferrer')
      for (const x of list.slice(0, 50).reverse()) remember(x.id)
      notify('已请求打开 ' + list.length + ' 个网页。如有拦截，请允许弹出窗口。')
    }
    if (list.length > 12)
      confirmAction('打开当前结果', '即将在新标签页打开 ' + list.length + ' 个网页。', '继续打开', run)
    else run()
  }
  function theme() {
    const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = value
    save('bookmark-theme', value)
    $('#theme').innerHTML = icon(value === 'dark' ? 'sun' : 'moon')
    mobile()
  }
  function focusSearch() {
    query.focus()
    query.select()
  }
  function clearSearch() {
    query.value = ''
    draw(true)
    focusSearch()
  }
  function chooseScope(anchor) {
    if (matchMedia('(max-width:800px)').matches) {
      dialog('选择分组', '<div class="stack">' + choices().map(navItem).join('') + '</div>', '', null, {
        left: admin
          ? button('groups', '整理', 'edit') + button('newGroup', '新增分组', 'add', 'primary')
          : button('help', '使用提示', 'keyboard'),
      })
    } else menu(anchor, choices().map(navItem).join(''))
  }
  async function copy(x) {
    try {
      await navigator.clipboard.writeText(x.href || x.url)
      notify('已复制链接')
    } catch {
      dialog('复制链接', field('copy', '请选中并复制', x.href || x.url, 'readonly autofocus'))
      $('[name=copy]').select()
    }
  }
  const actions = {
    close: () => panel.close(),
    home: () => go('all', true),
    scope: chooseScope,
    scopeTo: (el, id) => {
      panel.close()
      go(id)
    },
    theme,
    search: focusSearch,
    clear: clearSearch,
    help,
    open: openAll,
    invalid: () => notify('链接格式无效，请联系管理员编辑'),
    density: (el, id) => {
      density = id
      save(DENSITY, id)
      layout()
    },
    sync: async () => {
      sdk().catch(() => {})
      if (await refresh()) notify(partial.length ? '部分数据未能读取' : '已刷新')
      else if (lastError) notify(lastError)
    },
    account: () => (admin ? logout() : login()),
    next: nextPage,
    order: (el) =>
      menu(
        el,
        Object.entries(orderNames)
          .map(([id, name]) => button('orderTo', name, id === order ? 'check' : 'sort', '', id))
          .join(''),
      ),
    orderTo: (el, id) => {
      order = id
      draw(true)
    },
    clearHistory: () =>
      confirmAction('清空访问记录', '只清除此浏览器上的访问记录。', '清空', () => {
        historyIds = []
        save(CACHE + '-recent', '[]')
        updateRecent()
        panel.close()
        go('recent')
      }),
    more: (el, id, x) => cardMenu(el, x),
    copy: (el, id, x) => copy(x),
    detail: (el, id, x) =>
      dialog(
        '书签详情',
        '<strong>' +
          esc(x.title) +
          '</strong><p>' +
          esc(x.description || text('bookmark.emptyDesc')) +
          '</p><p>' +
          esc(x.names.join(' · ') || '未分组') +
          '</p><small>' +
          esc(x.url) +
          '</small>',
        '',
        null,
        { left: closeButton('关闭') },
      ),
    tools: adminTools,
    add: () => bookmarkForm(),
    edit: (el, id, x) => bookmarkForm(x),
    newGroup: () => groupForm(),
    editGroup: (el, id) => groupForm(groupMap.get(id)),
    deleteGroup: (el, id) => deleteGroup(groupMap.get(id)),
    groups: () => ordering('groups'),
    reorder: (el, id) => ordering(id),
    up: (el, id) => move(id, -1),
    down: (el, id) => move(id, 1),
    pin: (el, id, x) => multiUpdate([x], { is_pinned: !x.is_pinned }, x.is_pinned ? '已取消置顶' : '已置顶'),
    batch: toggleBatch,
    batchDo: batchMenu,
    choose: (el, id) => choose(id),
    chooseAll: () => {
      visible.forEach((x) => selected.add(x.id))
      draw()
    },
    chooseNone: () => {
      selected.clear()
      draw()
    },
    pinMany: () => multiUpdate(selection(), { is_pinned: true }, '已置顶', true),
    unpinMany: () => multiUpdate(selection(), { is_pinned: false }, '已取消置顶', true),
    append: () => batchGroup('append'),
    replace: () => batchGroup('replace'),
    detach: () => batchGroup('detach'),
    deleteMany: () => trashItems(selection()),
    trashOne: (el, id, x) => trashItems([x]),
    trash,
    restore: (el, id) => restore(id),
    purge: (el, id) => purge(id),
    purgeAll: () => purge(),
    backup,
    json: () => exportFile(),
    csv: () => exportFile(true),
    chosen: () => exportFile(false, true),
    text: editText,
    health: diagnostics,
    links: () => runJobs(visible, true),
    icons: iconTools,
    fix: (el, id, x) => runJobs([x]),
    fixMany: () => runJobs(selection()),
    fixAll: () => runJobs(books),
    fixMissing: () =>
      runJobs(
        books.filter((x) => !validIcon(x.icon_url) || badIcons.has(x.icon_url) || x.icon_status === 'failed'),
      ),
    upload: (el, id, x) => upload(x),
  }
  const publicActions = new Set(
    'close home scope scopeTo theme search clear help open invalid density sync account next order orderTo clearHistory more copy detail'.split(
      ' ',
    ),
  )
  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-do]')
    const visit = event.target.closest('[data-visit]')
    if (visit) remember(visit.dataset.visit)
    if (btn !== menuAnchor) hideMenu()
    if (!btn || busy) return
    const { do: key, id } = btn.dataset
    if (key === 'stop') return
    try {
      if (!publicActions.has(key)) needAdmin()
      await actions[key]?.(btn, id, bookMap.get(id))
    } catch (err) {
      notify(describe(err))
    }
  })
  results.addEventListener('auxclick', (event) => {
    const link = event.target.closest('[data-visit]')
    if (link && event.button === 1) remember(link.dataset.visit)
  })
  panel.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (busy || !onSubmit) return
    const submit = event.target.querySelector('[type=submit]')
    if (!submit || submit.disabled) return
    const fn = onSubmit,
      data = new FormData(event.target)
    submit.disabled = true
    const original = submit.textContent
    submit.textContent = '处理中…'
    $('#error').textContent = ''
    try {
      await fn(data)
    } catch (err) {
      notify(describe(err))
    } finally {
      submit.disabled = false
      submit.textContent = original
    }
  })
  panel.addEventListener('cancel', (e) => {
    if (busy) e.preventDefault()
  })
  panel.addEventListener('close', () => {
    if (panel.open) return
    dialogClose?.()
    onSubmit = dialogClose = null
    panel.replaceChildren()
    modalId++
  })
  panel.addEventListener('click', (e) => {
    if (e.target === panel && !busy) panel.close()
  })
  document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase()
    if (e.isComposing) return
    if (!pop.hidden) {
      if (key === 'escape') {
        e.preventDefault()
        hideMenu(true)
        return
      }
      if (key === 'arrowdown' || key === 'arrowup') {
        const items = [...pop.querySelectorAll('button:enabled')],
          i = items.indexOf(document.activeElement)
        items[(i + (key === 'arrowdown' ? 1 : -1) + items.length) % items.length]?.focus()
        e.preventDefault()
        return
      }
      if (key === 'tab') hideMenu()
    }
    if (panel.open || busy) return
    if (key === 'escape') {
      if (batch) toggleBatch()
      else if (query.value) clearSearch()
      else query.blur()
      return
    }
    if ((e.ctrlKey || e.metaKey) && key === 'k') {
      e.preventDefault()
      focusSearch()
      return
    }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable]'))
      return
    if (e.target.matches('a[role=checkbox],a[data-do=invalid]') && [' ', 'enter'].includes(key)) {
      e.preventDefault()
      e.target.click()
      return
    }
    const fn = {
      '/': focusSearch,
      t: theme,
      '?': help,
      n: admin ? () => bookmarkForm() : null,
      b: admin ? toggleBatch : null,
    }[key]
    if (fn) {
      e.preventDefault()
      try {
        fn()
      } catch (err) {
        notify(describe(err))
      }
    }
  })
  let frame
  query.addEventListener('input', () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => draw(true))
  })
  query.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && !batch) {
      cancelAnimationFrame(frame)
      draw(true)
      if (visible.length === 1) results.querySelector('[data-visit]')?.click()
      else results.querySelector('.cardLink')?.focus()
    }
  })
  scroller.addEventListener('scroll', () => hideMenu(), { passive: true })
  window.addEventListener('resize', () => {
    hideMenu()
    query.placeholder = innerWidth < 590 ? '搜索书签' : text('search.placeholder')
  })
  // 将滚动条宽度计入留白，延迟到下一帧更新，避免触发尺寸观察循环。
  let barWidth = -1
  new ResizeObserver(() => {
    const bar = Math.max(0, scroller.offsetWidth - scroller.clientWidth)
    if (bar === barWidth) return
    barWidth = bar
    requestAnimationFrame(() => scroller.style.setProperty('--bar', barWidth + 'px'))
  }).observe(scroller)
  window.addEventListener('online', () => {
    refresh()
    sdk().catch(() => {})
  })
  window.addEventListener('offline', () => {
    fresh = false
    live = false
    loading = false
    status()
  })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !live) {
      schedule(250)
      sdk().catch(() => {})
    }
  })
  function migrateCache() {
    const old = stored('bookmark-hub-fast-cache-v4')
    if (!old?.savedAt || !Array.isArray(old.bookmarks) || !Array.isArray(old.categories)) return null
    const rows = old.bookmarks
    const links = rows.flatMap((x) =>
      Array.isArray(x.category_ids) ? x.category_ids.map((id) => linkRow(x.id, id)) : [],
    )
    return {
      at: old.savedAt,
      data: { rows, links, categories: old.categories, strings: old.siteTextRows || [] },
    }
  }
  function start() {
    layout()
    const saved = stored(CACHE, null) || migrateCache()
    if (saved?.data && Date.now() - saved.at < 864000000) {
      try {
        install(saved.data)
        dataKey = JSON.stringify(saved.data)
      } catch {
        ready = false
      }
    }
    if (!ready) draw()
    refresh()
    sdk().catch(() => {
      setTimeout(() => sdk().catch(() => {}), 30000)
    })
  }
  start()
})()
