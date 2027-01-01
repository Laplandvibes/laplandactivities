import type { SectionCopy } from './types'
import uusi from './kalastus/zhCN'

const zhCN: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: '选择您的方式', ice: '冰钓', iceSub: '不花钱，也不需要许可。请带冰钻和短鱼竿。', rivers: '三文鱼与茴鱼河流', riversSub: '需要许可。2026 年夏季，托尔尼奥河可以钓三文鱼，泰诺河不可以。', norway: '海钓与帝王蟹', norwaySub: '在海上可以自己钓鱼。帝王蟹只能跟向导一起捕。' },
    metaTitle: "拉普兰与北冰洋钓鱼指南",
    metaDescription: "冰钓免费，托尔尼奥河等三文鱼河需要许可证，帝王蟹则要在挪威由向导带领捕捞。这里汇总相关规定、费用和官方许可链接，出发前请先查看。",
    verifyBanner: "规定每年都会变化。钓鱼前请核对您自己许可的条款。来源标在文字旁边。",
    readMore: "展开全文",
    hero: {
      eyebrow: "芬兰拉普兰，北极挪威",
      title: "拉普兰与北冰洋钓鱼指南",
      sub: "冰钓免费，也不需要许可。在三文鱼河钓鱼需要许可。帝王蟹在挪威跟向导一起捕。在这里可以看到河流、费用和规定。",
      ctaBook: "预订有向导的冰钓之旅",
      ctaRules: '许可与规定 →',
      trustLine: "信息来自 eräluvat.fi 和 fiskeridir.no 网站，以及芬兰农林部。出发前请核对您所去地点的规定。",
    },
    eyebrows: {
      eco: "鱼类种群",
      freshwater: "河流与湖泊",
      legal: "许可",
      liability: "2026 年规定",
      explore: "了解更多",
    },
    imageAlts: {
      river: '午夜阳光下，拉普兰一条宽阔的三文鱼河',
      ice: '拉普兰结冰湖面上的冰钓洞和冰钻',
      kingCrab: '挪威积雪的峡湾岸边，木码头上的蟹笼',
    },
    eco: {
      title: "鱼群优先",
      lead: "有些河流里三文鱼太少。因此那里禁止钓鱼，或有严格限制。",
      stories: [
        {
          title: "泰诺河的三文鱼太少",
          body: "泰诺河曾是世界上最大的三文鱼河之一。三文鱼大量减少，芬兰和挪威因此在 2021 年禁止钓三文鱼。2026 年夏季仍然禁钓。2027 年夏季的规定尚未确定。2026 年夏季持有许可可以钓茴鱼和白鲑。",
        },
        {
          title: "粉红鲑不属于这里",
          body: "粉红鲑是太平洋的鱼。它在 1950 年代被带到俄罗斯，如今在奇数年洄游进入泰诺河和内特莫河（Näätämö）。在芬兰，它是外来物种。如果钓到粉红鲑，请不要放回水中。请上报渔获。",
        },
        {
          title: "帝王蟹扩散到了挪威",
          body: "帝王蟹从太平洋被带到巴伦支海，并扩散到挪威沿岸。在东部，捕捞受配额限制。在西部可以自由捕捞，以免它继续扩散。",
        },
        {
          title: "托尔尼奥河又有三文鱼了",
          body: "托尔尼奥河没有水坝，自由流淌。因此三文鱼种群已经恢复。2026 年夏季，每人在整个渔季最多可以留两条三文鱼。",
        },
      ],
    },
    firstThings: {
      title: "先要办妥的两件事",
      body1: "如果使用拟饵钓鱼，年满 18 岁，并且在 1959 年或之后出生，就要缴纳国家渔业管理费。2026 年和 2027 年的费用为每年 47 €、每周 16 € 或每天 6 €。其他人无需缴纳。缴费后，可以用一根鱼竿进行拟饵钓鱼。在急流和特别钓点钓鱼，或使用多根鱼竿，还需要另外的许可。",
      body2: "浮漂垂钓和冰钓不需要缴费，也不需要许可。三文鱼河的急流和禁钓区域除外。拉普兰南部和北部的最小尺寸不同。请在地图上核对您的钓鱼地点。",
      feeLink: "缴纳国家渔业管理费，eräluvat.fi",
      mapLink: "在地图上查看限制，kalastusrajoitus.fi",
    },
    rivers: {
      title: "河流",
      lead: "这里有六个地方。数字是 2026 年夏季的，每年都会重新确定。钓鱼前请通过卡片上的链接核对。",
      cards: [
        {
          name: "Tornio–Muonio–Könkämäeno",
          badge: "2027 年规定待定",
          body: "2026 年夏季，泰诺河禁钓三文鱼，而这里可以钓。这条河位于芬兰和瑞典的边界上。佩洛、科拉里、穆奥尼奥和埃农泰基厄都有不错的钓点。2026 年夏季，6 月 8 日至 8 月 25 日可以钓三文鱼，8 月 16 日起规定更严格。",
          crNote: "钓到的鳟鱼请全部放回。钓到两条三文鱼后，请停止钓三文鱼。",
          officialLabel: "购买许可，eräluvat.fi 2502 区",
        },
        {
          name: "Teno / Tana",
          badge: "2027 年规定待定",
          body: "2027 年夏季的规定尚未确定。2026 年夏季禁钓三文鱼，但可以用飞钓方式钓茴鱼、白鲑和鳟鱼。许可每天 20 €。请只在 tenonkalaluvat.fi 购买。",
          crNote: "三文鱼和北极红点鲑不得带走。如果误钓到三文鱼，请立即放回。",
          officialLabel: "购买许可，tenonkalaluvat.fi",
        },
        {
          name: "Ounasjoki",
          badge: "茴鱼与鳟鱼",
          body: "这条河从埃农泰基厄流到罗瓦涅米，全长约 300 公里。这里可以钓到茴鱼和鳟鱼，但没有三文鱼。没有许可，不得在急流中用竿垂钓或冰钓。您需要缴纳国家渔业管理费，并持有森林管理局（Metsähallitus）的许可。",
          crNote: "鳟鱼的禁渔期为 9 月 1 日至 11 月 30 日。在北纬 67 度以南的南部河段，茴鱼的禁渔期为 4 月 1 日至 5 月 31 日。",
          officialLabel: "购买许可，eräluvat.fi（Ounasjoki）",
        },
        {
          name: "Ivalojoki",
          badge: "茴鱼与鳟鱼，周一关闭",
          body: "这条河流入伊纳里湖，这里也有人淘金。2026 年夏季，Toloskoski 与 Appisjokisuu 之间的河段在 6 月 17 日至 8 月 31 日可以钓鱼。每周一禁止钓鱼。",
          crNote: "有脂鳍且不足 50 厘米的鳟鱼，请放回。鳟鱼的禁渔期为 9 月 1 日至 11 月 30 日。",
          officialLabel: "购买许可，eräluvat.fi 1581 区",
        },
        {
          name: "Simojoki",
          badge: "三文鱼与鳟鱼",
          body: "拉普兰南部的一条三文鱼河。每天最多可以带走一条三文鱼，鲑科鱼类合计最多三条。夏季从周一 19:00 到周二 19:00 禁止钓鱼。秋季 9 月 1 日至 11 月 30 日整条河禁钓。",
          crNote: "只带走您要吃的鱼，其余的请放回。",
          officialLabel: "阅读规定，simojoki.com",
        },
        {
          name: "荒野中的河流",
          badge: "茴鱼和鳟鱼",
          body: "卢托河（Lutto）和苏奥穆河（Suomujoki）位于乌尔霍·凯科宁国家公园一带。凯卡洛河（Käkkälö）和珀伊里斯河（Pöyris）位于 Ounasjoki 上游。需要步行前往。这里只允许飞钓，并须持有森林管理局的许可。出发前请核对许可区域。",
          crNote: "鱼很少，长得也慢。请把大部分鱼放回。",
          officialLabel: "购买许可，eräluvat.fi",
        },
      ],
    },
    lakes: {
      title: "湖泊",
      body: "伊纳里湖是芬兰第三大湖。在那里可以钓到茴鱼、鲈鱼和白鲑。北极红点鲑必须至少 45 厘米。湖很大，风也大，请跟向导一起去。更容易的地点是 Ounasjärvi 湖和莱维的湖泊。在这些湖上冰钓都免费。",
    },
    tornioBox: {
      title: "下竿之前了解托尔尼奥三文鱼",
      facts: [
        { value: "6.8–8.25", label: "2026 年夏季三文鱼垂钓，19:00 开始" },
        { value: "1 条", label: "每天可带走的三文鱼条数" },
        { value: "2 条", label: "整个夏季的三文鱼条数" },
        { value: "50 厘米", label: "三文鱼最小尺寸" },
      ],
      items: [
        { label: "已钓到两条三文鱼", text: "当年的三文鱼垂钓就此结束。" },
        { label: "每周禁钓", text: "周日 19:00 至周一 19:00。" },
        { label: "8 月 16–25 日", text: "只能使用毛钩或拟饵，并使用无倒刺鱼钩。超过 65 厘米的三文鱼请立即放回。" },
        { label: "鳟鱼", text: "鳟鱼无论死活，都要放回。" },
        { label: "茴鱼", text: "全河至少 35 厘米。4 月 1 日至 5 月 31 日禁钓。" },
        { label: "乘船垂钓", text: "最多四根鱼竿。禁止使用搭钩。" },
        { label: "渔获报告", text: "请在 14 天内提交报告。放回的鱼也要报告。" },
        { label: "许可", text: "您需要 2502 区的许可，并须缴纳国家渔业管理费。" },
      ],
      verifyLine: "这些规定是为 2026 年夏季制定的，有效期至 2027 年 5 月 31 日。2027 年夏季的规定在春季确定。出行前请在 eräluvat.fi 核对。",
      ctaStay: "查看佩洛的住宿",
    },
    iceFishing: {
      title: "冰钓是最轻松的入门方式",
      body: "冰钓很简单。只需要一根短鱼竿，不用花钱。各个年龄都适合。急流和禁钓区域不得冰钓。如果使用多根鱼竿或渔网，需要许可。在伊纳里湖、Ounasjärvi 湖和莱维的湖泊，可以钓到鲈鱼、白鲑和茴鱼。",
      safetyTitle: "冰面安全吗",
      safetyBody: "河口、急流附近和水库的冰不结实。行走之前请测量冰层厚度。去大湖请跟向导一起。不要独自上冰。",
      cta: "预订有向导的冰钓之旅",
    },
    licenses: {
      title: "执照与许可",
      fee: "2026 年和 2027 年的国家渔业管理费为每年 47 €、每周 16 € 或每天 6 €。年满 18 岁、使用拟饵钓鱼的人需要缴纳。1958 年或之前出生的人无需缴纳。请随身携带收据。",
      freeRights: "浮漂垂钓、冰钓和用串钩钓鲱鱼对所有人免费。在急流和禁钓区域，没有许可不得进行。",
      waterPermits: "缴纳国家渔业管理费后，可以用一根鱼竿进行拟饵钓鱼。在急流和特别钓点钓鱼，或使用多根鱼竿，需要单独的许可。国有水域的许可在 eräluvat.fi。其他地方由当地水域协会（osakaskunta）出售许可。泰诺河和托尔尼奥河各有专门的许可。",
      sizesTitle: "鱼必须有多大",
      sizes: [
        "三文鱼 60 厘米，在波的尼亚湾最北端（Perämeri）的北部为 50 厘米。河流中的禁渔期为 9 月 1 日至 11 月 30 日。",
        "有脂鳍的鳟鱼，北纬 67 度以北为 50 厘米，以南为 60 厘米。海上全面禁捕。",
        "茴鱼，北纬 67 度以北为 30 厘米，以南为 35 厘米。南部的禁渔期为 4 月 1 日至 5 月 31 日。",
        "梭鲈 42 厘米。狗鱼和鲈鱼没有最小尺寸。",
        "北极红点鲑在伊纳里湖为 45 厘米。白鲑没有最小尺寸。",
        "地方主管机构（elinvoimakeskus）可以为某条河流或某个湖泊规定更严格的限制。这时以该限制为准。",
      ],
      alwaysCheck: "请在 kalastusrajoitus.fi 的地图上查看所有限制和地方主管机构的决定。",
    },
    teno: {
      title: "泰诺河详解",
      body: "泰诺河是芬兰和挪威的界河。自 2021 年起禁止钓三文鱼，每年都会重新决定。2027 年夏季尚无决定。出行前请在 tenonkalatalousalue.fi 核对。",
      whatYouCan: "2026 年夏季，6 月 10 日至 8 月 10 日（另行划定的区域至 8 月 20 日）可以用飞钓方式钓茴鱼、白鲑和鳟鱼。许可每天成人 20 €，未满 18 岁 10 €。此外还需要缴纳国家渔业管理费。",
      warnThirdParty: "请只在 tenonkalaluvat.fi 购买许可。在其他地方购买的许可无效。",
    },
    norway: {
      title: "挪威一侧的海钓与帝王蟹",
      seaBody: "在挪威，可以用鱼竿或手线在海上免费钓鱼。不得使用渔网和笼具。不得出售渔获。鳕鱼在远海必须至少 44 厘米，在近岸必须至少 55 厘米。大比目鱼必须至少 84 厘米，超过 2 米的必须放回。请与养鱼场保持 100 米距离，并穿救生衣。",
      exportTitle: "可以把鱼带回家吗",
      exportBody: "您可以在挪威吃掉钓到的鱼。只有跟随注册企业钓鱼，才可以把鱼带回家。限额为 10 公斤，每年两次。纪念级大鱼不能在限额之外另行带走。企业会给您一份过境用的文件。钓鱼者须年满 12 岁。",
      crabTitle: "帝王蟹只能跟向导一起捕",
      crabBody: "游客不得自行捕捞帝王蟹。请向持有许可的企业预订行程。这些企业在希尔克内斯和瓦朗厄尔。向导会告诉您可以捕多大的蟹。",
      cta: "查看帝王蟹行程",
      ribLabel: "夏季乘船行程",
      carNote: "如果开租来的车去挪威，请提前取得租车公司的许可。可能需要为此付费。",
    },
    gettingThere: {
      title: "如何抵达与租车",
      body: "河流离机场很远，所以需要车。去托尔尼奥河，请飞到罗瓦涅米。去科拉里或穆奥尼奥，请飞到基蒂莱。从伊瓦洛可以开车去伊纳里、乌茨约基和希尔克内斯。如果开车去挪威，请告知租车公司。",
      cta: "在罗瓦涅米租车",
    },
    gear: {
      title: "该带些什么",
      body: "夏天需要涉水裤和驱蚊剂。整个夏天水都很冷。冬天需要保暖衣物、冰钻和坐垫。冰钓只要一根短鱼竿、几枚冰钓饵和一个保温杯就够了。",
    },
    season: {
      title: "季节一览",
      rows: [
        { period: "1–4 月", what: "最适合冰钓的时间。" },
        { period: "4–5 月", what: "在拉普兰南部，茴鱼的禁渔期为 4 月 1 日至 5 月 31 日。" },
        { period: "6 月", what: "河流开放。2026 年，托尔尼奥河的三文鱼垂钓于 6 月 8 日开始。泰诺河仍然禁钓三文鱼。" },
        { period: "7 月–8 月中", what: "在托尔尼奥河和 Simojoki 钓三文鱼的最佳时间。" },
        { period: "8 月 16–25 日", what: "在托尔尼奥河只能使用毛钩或拟饵，并使用无倒刺鱼钩。超过 65 厘米的三文鱼要放回。" },
        { period: "9 月 1 日–11 月 30 日", what: "河流中的鳟鱼和三文鱼处于禁渔期。" },
        { period: "来源", what: "日期是 2026 年夏季的，来自 eräluvat.fi、valtioneuvosto.fi 和 simojoki.com。" },
      ],
    },
    faq: {
      title: "拉普兰钓鱼常见问题",
      items: [
        {
          q: "冰钓需要许可吗？",
          a: "不需要，前提是您在普通湖泊上只用一根鱼竿冰钓。急流和禁钓区域不得冰钓。使用渔网或多根鱼竿需要许可。",
        },
        {
          q: "2027 年我能在泰诺河钓三文鱼吗？",
          a: "尚未决定。2026 年夏季禁钓三文鱼，芬兰和挪威是在春季作出这一决定的。出行前请在 tenonkalatalousalue.fi 核对 2027 年的规定。",
        },
        {
          q: "在托尔尼奥河，我能留几条三文鱼？",
          a: "2026 年夏季，每天可以留一条，整个夏季可以留两条。三文鱼必须至少 50 厘米。2027 年的规定请在 eräluvat.fi 核对。",
        },
        {
          q: "我能把在挪威的渔获带回家吗？",
          a: "可以，前提是您跟随注册企业钓鱼。限额为 10 公斤，每年两次。未跟随注册企业、自行钓到的海鱼不得带过边境。",
        },
        {
          q: "我能自己捕捞帝王蟹吗？",
          a: "不能。请向持有许可的企业预订行程。这些企业在希尔克内斯和瓦朗厄尔。",
        },
        {
          q: "谁需要缴纳国家渔业管理费？",
          a: "年满 18 岁、使用拟饵钓鱼的人。2026 年和 2027 年的费用为每年 47 €、每周 16 € 或每天 6 €。1958 年或之前出生的人无需缴纳。",
        },
        {
          q: "在拉普兰哪里可以钓三文鱼？",
          a: "托尔尼奥河和 Simojoki。2026 年夏季，托尔尼奥河在 6 月 8 日至 8 月 25 日可以钓三文鱼，8 月 16 日起规定更严格。泰诺河当时禁钓三文鱼。出行前请核对新规定。",
        },
        {
          q: "为什么各地的最小尺寸不一样？",
          a: "北方的鱼长得更慢。茴鱼在北纬 67 度以北必须至少 30 厘米，以南至少 35 厘米。有脂鳍的鳟鱼在北部必须至少 50 厘米。",
        },
      ],
    },
    crossLinks: [
      {
        title: "所有钓鱼行程",
        blurb: "冰钓、三文鱼和帝王蟹行程。",
      },
      {
        title: "拉普兰的河流与湖泊",
        blurb: "在 LaplandNature 了解自然。",
      },
      {
        title: "挪威北部",
        blurb: "如何前往希尔克内斯。",
      },
    ],
  },
  nav: {
    home: '首页',
    destinations: '目的地',
    categories: '分类',
    about: '关于', fishing: '钓鱼',
    bookCta: '浏览行程',
    bookCtaShort: '浏览行程',
    allDestinations: '全部目的地 →',
    allCategories: '全部分类 →',
  },
  hero: {
    h1: "预订拉普兰的旅游活动与行程。",
    sledLine: "自己驾驭雪橇。",
    eyebrowWinter: "芬兰拉普兰的冬天",
    leadWinter: "哈士奇、雪地摩托、极光和桑拿。行程由本地企业组织。",
    eyebrow: '芬兰拉普兰的夏天',
    lead: "太阳不落的时候，去徒步、划皮划艇、蒸烟熏桑拿。行程由本地企业组织。",
    primaryCta: '浏览行程',
    secondaryCta: '选择目的地',
    stayNearby: '就近住宿',
    stayNearbyDesc: '酒店和小屋',
    rentCar: '租车',
    rentCarDesc: '罗瓦涅米机场取车',
    auroraTours: '极光行程',
    auroraToursDesc: '乘巴士、骑雪地摩托或步行',
    allCategories: '全部分类',
    allCategoriesDesc: '九个主题',
    huskyReindeer: "哈士奇与驯鹿",
    huskyReindeerDesc: "乘雪橇或参观农场",
    snowmobileTours: "雪地摩托",
    snowmobileToursDesc: "向导骑在前面",
    summerAdventures: "夏季探险",
    summerAdventuresDesc: "徒步、皮划艇和钓鱼",
    scrollAria: '滚动到分类',


  },
  summerBand: {
    eyebrow: "夏季行程",
    h2: '夏天在拉普兰可以做什么',
    lead: '6 月和 7 月整夜都是亮的。可以徒步、划皮划艇和钓鱼。9 月有秋色。7 月的行程请提早预订。',
    bookCta: '浏览行程',
    browseCta: '阅读夏季指南',
    imageKicker: '夏季',
    imageH3: '查看夏季行程',
    highlights: [
      { title: '山地徒步', body: '帕拉斯-于拉斯通图里、卡尔胡恩基耶罗斯，以及 Hetta 至帕拉斯的路线。' },
      { title: '皮划艇', body: '在伊纳里湖，夜里也可以划皮划艇。' },
      { title: '钓三文鱼', body: '6 月和 7 月在托尔尼奥河。需要许可。' },
      { title: '夜间行程', body: '太阳不落的时候，可以拍照、散步或骑行。' },
    ],
    gygTitle: '当前热门行程',
    gygEyebrow: '可以立即预订',
  },
  destPicks: {
    kicker: "我们选了这些",
    h2: (n, place) => `我们在${place}核实过的${n}个行程`,
    lede: (date) => `我们于${date}逐一打开各行程的页面，确认仍在销售。价格与可订日期以合作伙伴页面为准，因此不在此处标注。`,
    cta: "查看可订日期",
    disclosure: "如果通过链接预订，我们会获得佣金。您支付的价格不变。",
  },
  hotelsStrip: {
    kicker: '住在哪里',
    h2: "拉普兰住宿",
    lead: "查看玻璃冰屋、小屋和酒店。按您的日期比较价格。",
    compareCta: '比较拉普兰酒店',
    lodging: [
      { name: '玻璃冰屋', blurb: '躺在床上就能看到天空。' },
      { name: '湖边小屋', blurb: '许多小屋有自己的桑拿和码头。' },
      { name: '雪道旁', blurb: '莱维、于拉斯、萨利色尔卡、皮哈和鲁卡。' },
      { name: '城市酒店', blurb: '在罗瓦涅米、凯米和伊瓦洛。' },
      { name: '带烟熏桑拿的小屋', blurb: '桑拿房里又暗又热，蒸汽很柔和。' },
    ],
    comparePrices: '比较价格',
  },
  bookingCta: {
    eyebrow: "由不同公司提供的服务",
    heading: "拉普兰住宿与租车",
    blurb: "小屋在 Lomarengas 预订，车在 DiscoverCars 预订。LaplandVibes 不组织旅行。合同由您与相应公司直接签订。",
    activities: '活动',
    activitiesDesc: '哈士奇、雪地摩托、极光和冰钓。您会立即收到 GetYourGuide 的确认。',
    browseTours: '浏览行程',
    stayNearby: '就近住宿',
    stayNearbyDesc: "玻璃冰屋、小屋和酒店。",
    compareHotels: "比较住宿",
    rentCar: '租车',
    rentCarDesc: '在罗瓦涅米、基蒂莱、伊瓦洛和凯米机场取车。费用包含冬季轮胎。',
    findBestPrice: '比较价格',
    disclaimer: '本页含有合作伙伴链接。如果通过这些链接预订，我们会获得佣金。您支付的价格不变。',
  },
  newsletter: {
    eyebrow: '#LaplandVibes 通讯',
    h2: '告诉您什么时候该预订行程',
    lead: '我们会告诉您什么时候能看到极光，哪些行程最先订满。有消息时，我们会发送通讯。',
    benefits: [
      { title: '极光', body: '哪些月份合适，怎样看预报。' },
      { title: '当前可参加什么', body: '哈士奇、雪地摩托和桑拿什么时候开放。' },
      { title: '新行程', body: '有什么新内容，什么时候可以预订。' },
    ],
    emailPlaceholder: '您的电子邮箱',
    subscribeBtn: '订阅',
    subscribingBtn: '订阅中…',
    successTitle: '请再确认一下订阅。',
    successBody: '我们给您发了一封邮件。请打开邮件并点击链接。',
    alreadyTitle: '您已经订阅',
    alreadyBody: '有消息时，您会收到通讯。',
    footnote: '您可以随时退订。',
    errorFallback: '订阅未成功。请重试。',
  },
  activityCard: {
    findBook: '查看并预订',
    browseTours: '浏览行程',
    planVisit: '了解更多',
  },
  home: {
    metaTitle: "拉普兰旅游活动与行程",
    metaDescription: "在罗瓦涅米、莱维、于拉斯、萨利色尔卡等10个目的地预订雪地摩托、哈士奇雪橇、极光团与烟熏桑拿，还能按季节查看活动。",
    ogTitle: 'LaplandActivities · 精选北极体验',
    categoriesKicker: '可以做什么',
    categoriesH2: '选择您的冒险',
    categoriesLead: "选择一个主题，就能看到行程和建议。",
    activitiesLabel: '项目',
    viewAllCategories: '查看全部分类',
    gygTitle: '评价好的行程',
    gygEyebrow: '当前可订',
    featuredKicker: '我们推荐',
    featuredH2: '顶级体验',
    seeAllTours: '查看全部行程',
    seasonsKicker: '季节',
    seasonsH2: '四季的冒险',
    seasonsLead: '不同的月份可以做不同的事。',
    seasons: [
      { name: '冬季', months: '11月 – 3月', blurb: '雪很多，夜晚很黑。可以骑雪地摩托、乘哈士奇雪橇，也可以去看极光。', temp: '-15至-5°C' },
      { name: '春季', months: '4月 – 5月', blurb: '还有雪，但白天很明亮。可以高山滑雪、越野滑雪，5 月还可以看小驯鹿。', temp: '-5至+5°C' },
      { name: '夏季', months: '6月 – 8月', blurb: '太阳不落。可以徒步、划皮划艇、钓鱼和骑行。', temp: '+10至+25°C' },
      { name: '秋季', months: '9月 – 10月', blurb: '9 月有秋色。可以采浆果和蘑菇，也可以去看当季第一批极光。', temp: '+5至-5°C' },
    ],
    destinationsKicker: '该去哪里',
    destinationsH2: '目的地',
    viewAll: '查看全部',
    activitiesShort: '项目',
  },
  relatedSites: {
    kicker: '我们的其他网站',
    h2: '旅途还需要什么？',
    lead: '在这些网站可以找到住宿和更多信息。',
    links: [
      { pre: '想乘哈士奇雪橇，请阅读', anchor: "哈士奇雪橇指南", post: '。文中比较了各家犬舍和价格。' },
      { pre: '想骑雪地摩托，请查看拉普兰的', anchor: '雪地摩托路线与价格', post: '。' },
      { pre: '想滑雪，请查看', anchor: '在拉普兰哪里滑雪', post: '。' },
      { pre: '想亲近自然，请阅读', anchor: '北极光与国家公园', post: '。' },
      { pre: '参加行程之前，请先查看', anchor: '在拉普兰住哪里', post: '。可以选择冰屋、小屋和酒店。' },
    ],
  },
  faq: {
    kicker: '出行须知',
    h2: '拉普兰活动常见问题',
    lead: '这些是旅行者最常问的问题。',
    items: [
      {
        q: '在拉普兰可以做哪些活动？',
        a: '冬天可以乘哈士奇雪橇和驯鹿雪橇、骑雪地摩托、高山滑雪、冰钓和看极光。夏天可以徒步、划皮划艇、钓鱼和淘金。桑拿和博物馆全年都可以去。',
      },
      {
        q: '什么时候来拉普兰合适？',
        a: '如果想要雪和极光，请在 11 月至次年 3 月来。如果想徒步和划皮划艇，请在 6 月至 8 月来。4 月有雪，光照也很充足。9 月有秋色和极光。',
      },
      {
        q: '拉普兰的活动费用是多少？',
        a: '这取决于行程和时长。短途驯鹿雪橇或巴士行程最便宜。长途哈士奇行程或雪地摩托行程更贵，但费用往往包含连体服、靴子和向导。付款之前可以看到价格。',
      },
      {
        q: '拉普兰的活动适合幼童吗？',
        a: '很多都适合。适合幼童的有短途驯鹿雪橇、哈士奇犬舍、雪坡滑橇和圣诞老人。在雪地摩托行程中，孩子坐在雪橇里，驾驶者有年龄限制。极光行程可能又长又冷。预订前请核对年龄限制。',
      },
      {
        q: '拉普兰的活动需要提前预订吗？',
        a: '建议提前预订。圣诞节、新年以及 2 月和 3 月，哈士奇行程和雪地摩托行程会订满。其他时候，提前几天往往也能找到位置。',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: '拉普兰活动分类',
    metaDescription: '按分类浏览北极活动。冒险、与动物互动、北极光、冬季运动、养生、文化、夏季冒险与美食体验。雪地摩托探险之旅、冰上卡丁车、攀冰、河流漂流和野外生存课程。',
    kicker: '可以做什么',
    h1: '拉普兰活动分类',
    lead: "选择一个主题，就能看到行程和建议。",
    activitiesLabel: '项目',
    exploreAdventures: '查看行程',
    explore: '查看',
    gygTitle: '浏览拉普兰行程',
    gygEyebrow: '覆盖全部分类',
  },
  categoryPage: {
    notFoundH1: '分类未找到',
    backCategories: '← 返回分类',
    allCategoriesNav: '全部分类',
    activitiesCount: (n) => `共${n}项活动`,
    comingSoon: '这个主题下还没有行程。',
    gygTitlePrefix: '热门行程，',
    gygEyebrow: '在 GetYourGuide 预订',
    browseOthers: '查看其他分类',
    allCategoriesLink: '全部分类 →',
  },
  destinationsIndex: {
    metaTitle: '拉普兰与库萨莫目的地',
    metaDescription: '按目的地查看行程与活动。罗瓦涅米、莱维、于拉斯、萨利色尔卡、伊纳里、鲁卡、皮哈-卢奥斯托、凯米耶尔维、波西奥和托尔尼奥，选择您要去的地方。',
    kicker: '该去哪里',
    h1: '目的地',
    lead: '选择一个地点，就能看到在那里可以做什么、怎么去。',
    activitiesLabel: '项目',
    explore: '查看',
    gygTitle: '拉普兰各地可预订的行程',
    gygEyebrow: '覆盖全部目的地',
  },
  destinationPage: {
    notFoundH1: '目的地未找到',
    backDestinations: '← 返回目的地',
    allDestinationsNav: '全部目的地',
    bookActivitiesIn: '浏览行程',
    stayIn: '住在',
    activitiesShort: '项目',
    mustDoKicker: '我们推荐',
    mustDoH2: "编辑推荐",
    localKicker: '出行须知',
    localH2: '本地人的建议',
    operatorsLabel: '组织行程的公司',
    gygTitlePrefix: '可预订的',
    gygTitleSuffix: '行程',
    gygEyebrow: '当前可订',
    allActivitiesKicker: '全部活动',
    thingsToDoIn: '玩转',
    moreSoon: '更多行程即将推出，',
    sleepInPrefix: '住在',
    sleepInBlurb: '玻璃冰屋、小屋和酒店。在 Trip.com 比较价格。',
    compareHotels: "比较住宿",
    driveYourself: '租车',
    driveYourselfBlurb: '路程很长，开车最方便。请在最近的机场比较租车公司。',
    findBestPrice: '比较价格',
    keepExploringKicker: '了解更多',
    otherDestinationsH2: '其他目的地',
    allDestinations: '全部目的地',
    tipsByDestination: {
      rovaniemi: [
        { tip: '请早上去圣诞老人村，那时排队的人较少。', icon: '🎅' },
        { tip: '跨越北极圈是免费的。证书可以在旅游咨询处办理，要几欧元。', icon: '📜' },
      ],
      levi: [
        { tip: 'Hullu Poro 有音乐会，周末人很多。', icon: '🍺' },
        { tip: '许多雪道有照明，所以晚上也可以滑雪。', icon: '⛷️' },
      ],
      yllas: [
        { tip: '村子很小，所以天空很暗。极光看得很清楚。', icon: '✨' },
        { tip: '如果想要安静，请选择 Äkäslompolo。Ylläsjärvi 的夜生活更多。', icon: '🏔️' },
        { tip: '越野滑雪道约有 300 公里。3 月白天很长，适合越野滑雪。', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Kiilopää 的烟熏桑拿在特定时间开放。出发前请查好时间。', icon: '🧖' },
        { tip: '在 Tankavaara 可以淘金。淘到的全部归您。', icon: '🥇' },
        { tip: '国家公园的荒野小屋免费。小屋不能预订。', icon: '🏕️' },
      ],
      inari: [
        { tip: '参观萨米博物馆 Siida，请留出半天。', icon: '🏛️' },
        { tip: '伊纳里湖的游船行程只在 6 月至 9 月有。', icon: '⛵' },
        { tip: '云莓在 7 月底成熟。去 Pielpajärvi 的小路沿途就有。', icon: '🫐' },
      ],
      ruka: [
        { tip: '观熊屋请提前几个月预订。', icon: '🐻' },
        { tip: '小卡尔胡恩基耶罗斯（Pieni Karhunkierros）全长 12 公里。一天就能走完。', icon: '🥾' },
        { tip: '鲁卡早在 10 月就可以滑雪。', icon: '⛷️' },
      ],
      posio: [
        { tip: '1 月至 3 月，里西通图里的树木被厚厚的雪覆盖。', icon: '🌲' },
        { tip: '到 Korouoma 的冰瀑要步行约 3 公里。', icon: '🧊' },
        { tip: '在 Pentik 工厂店可以买到更便宜的餐具。', icon: '🏺' },
      ],
      tornio: [
        { tip: '破冰船 Sampo 只在 12 月至次年 4 月航行。请提早预订。', icon: '🚢' },
        { tip: 'SnowCastle 园区冬天有雪上乐园。室内冰雪厅全年开放。', icon: '❄️' },
        { tip: '在 Green Zone 高尔夫球场，同一轮球会打到芬兰和瑞典两个国家。', icon: '⛳' },
        { tip: '瑞典时间比芬兰晚一小时。请查看商店的营业时间。', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: '冬天有雪地列车开往紫水晶矿。夏天步行前往。', icon: '💎' },
        { tip: 'Isokuru 的台阶只在夏天开放。冬天的路线绕经 Uhriharju。', icon: '🥾' },
        { tip: '皮哈的雪道更大，餐厅也更多。卢奥斯托更安静。', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: '每天有一班夜班火车一直开到凯米耶尔维。', icon: '🚂' },
        { tip: '街道上全年都有大型木雕。', icon: '🪵' },
        { tip: '到皮哈的雪道有 50 公里。', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "我是谁，以及我如何挑选拉普兰行程",
    metaDescription: "我是Vesa Pesola，LaplandActivities的制作者。这里说明拉普兰行程如何上线、如何预订，以及我如何获得佣金。",
    eyebrow: "关于本站",
    h1: "LaplandActivities由谁制作",
    lead: "在本站可以看到在拉普兰能做什么，以及向谁预订行程。",
    whoH2: "我是谁",
    whoBody: "我是Vesa Pesola。拉普兰值得一去，也值得同样出色地推向全世界，所以我在做这个网站。我会到北方去亲眼看看那些地方，最近两次是在7月和10月。本站由我创办的公司LaPeso Oy发布。",
    howH2: "行程是如何收录的",
    howItems: [
      "收录的行程须有具名的运营方，并且确实可以预订。此外，我也展示国家公园等免费的公共景点。",
      "每个行程在收录之前，我都会在运营方或GetYourGuide的页面上核对季节、时长和内容。",
    ],
    earnH2: "我的收入来源",
    earnBody: "您通过我的链接在GetYourGuide、Sembo、Lomarengas、Trip.com或DiscoverCars预订，我会获得佣金。您支付的价格与合作方官网相同。公司也可以购买广告位，广告均有标注。佣金不决定行程的排列顺序。",
    earnLocal: "您通过本站预订当地公司的行程时，由该公司向我支付佣金。",
    notH2: "我不做什么",
    notItems: [
      "我不组织也不销售行程。预订和取消条款由运营方或预订平台规定。",
      "改期或退款不由我决定。请联系您预订时的那一方。",
      "我不会出售您的邮箱地址。电子通讯一键即可退订。",
    ],
    factsH2: "公司信息",
    facts: [
      { label: "出版方", value: "LaPeso Oy" },
      { label: "企业代码（Y-tunnus）", value: "3309136-7" },
      { label: "国家", value: "芬兰" },
      { label: "电子邮件", value: "info@laplandvibes.com" },
    ],
    contactH2: "联系我",
    contactBody: "无论您是旅行者、行程运营方还是合作伙伴，都请发邮件至info@laplandvibes.com。我用芬兰语或英语回复。",
    termsLead: "完整的联盟链接披露和编辑准则见",
    termsLink: "使用条款",
    termsAfter: "。",
    backHome: "返回首页",
    methodLink: "我如何比较行程",
  },
  trust: {
    "toggle": "行程信息与不适合人群",
    "operator": "运营商",
    "price": "价格",
    "duration": "时长",
    "age": "年龄限制",
    "group": "团队人数",
    "notFor": "不适合人群",
    "notStated": "未注明",
    "priceAged": "请到运营商页面查看价格",
    "priceRead": "价格截至{date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "每位成人 {price}（13–99 岁），适用于{from}至{to}期间出发", "range": "每位成人 {price}（13–99 岁），视日期而定，适用于{from}至{to}期间出发" },
      "ruk-husky": { "one": "每人 {price}，适用于{from}至{to}期间出发", "range": "每人 {price}，视日期而定，适用于{from}至{to}期间出发" },
      "yll-snowmobile": { "one": "两人共骑一台雪地摩托时为 {base}。独自驾驶要多付 {extra}" },
      "yll-aurora-hunt": { "one": "基本价 {base}" }
    },
    "source": "于{date}在运营商官网 {host} 查阅。",
    "bookingNote": "点击按钮会打开 GetYourGuide。那里的价格可能与运营商页面上的不同。",
    "methodLink": "我们如何比较",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "全程 4–5 小时，其中骑雪地摩托约 2 小时",
        "age": "至少 6 岁。驾驶者必须年满 18 岁，并持有 B 类驾照。未满 15 岁的人坐在向导的雪橇里。15 岁以上的人，身高至少 140 厘米，才可以作为乘客坐上雪地摩托。未满 18 岁的人须有成人陪同。",
        "group": "最多 8 位客人。两人共骑一台雪地摩托",
        "notFor": [
          "未满 6 岁的儿童",
          "孕妇，以及背部或颈部疼痛的人",
          "没有 B 类驾照或未满 18 岁却想驾驶的人",
          "一定要看到极光的人。运营商不保证能看到",
          "不愿承担损坏费用的人。驾驶者最多为每台雪地摩托支付 950 €。购买附加保障后无需支付"
        ]
      },
      "lev-husky-safari": {
        "duration": "约 3 小时。接送车从莱维中心的 Hissitie 11 出发，并返回那里",
        "age": "至少 4 岁。13 岁起按成人价付费。",
        "group": null,
        "notFor": [
          "未满 4 岁的儿童",
          "想以同样价格独用一架雪橇的人。两人共用一架雪橇，并交换位置。独自驾驭费用更高",
          "想预订当天行程的人。请最晚在前一天 18:00 预订"
        ]
      },
      "ruk-husky": {
        "duration": "2 小时，其中乘坐雪橇约 1 小时",
        "age": "由成人驾驭雪橇。儿童和青少年坐在雪橇里。儿童票适用于 1 至 14 岁",
        "group": "4–10 人",
        "notFor": [
          "体力不足以驾驭雪橇犬的人",
          "想自己驾驭的儿童和青少年",
          "需要行程确保成行的人。如果参加者不足 4 人，行程会取消并退款",
          "没有冬装的人。费用不包含衣物"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 小时，其中驾驶约 4–5 小时",
        "age": "至少 13 岁。驾驶者必须年满 18 岁，并持有 B 类驾照。身高至少 140 厘米的人按成人价付费。",
        "group": "至少 2 位成人。人数上限未注明",
        "notFor": [
          "未满 13 岁的儿童",
          "孕妇，以及背部或关节脆弱的人",
          "没有 B 类驾照或未满 18 岁却想驾驶的人",
          "不愿承担损坏费用的人。最多为每台雪地摩托支付 990 €。购买 20 € 的保险后，最多支付 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 小时，乘大巴约 200 公里",
        "age": null,
        "group": null,
        "notFor": [
          "一定要看到极光的人。运营商不保证能看到",
          "年幼的孩子，因为在户外的时间长，行程结束得也晚。由父母决定"
        ]
      }
    },
    "page": {
      "metaTitle": "我们如何比较拉普兰行程，来源与查阅日期",
      "metaDescription": "经核实的行程，每个数字都来自运营商官网，并注明我们的查阅日期。本页还说明“未注明”的含义、排序如何决定，以及我们如何获得收入。",
      "breadcrumb": "我们如何比较",
      "eyebrow": "我们的做法",
      "h1": "我们如何比较行程",
      "lead": "每个数字旁边，都注明我们在哪里、什么时候查阅。",
      "sections": [
        {
          "q": "这些数字从哪里来？",
          "a": "来自运营商官网，并在所示日期查阅。",
          "body": [
            "我们查看行程由谁组织。然后从该公司自己的网站上查阅价格、时长、年龄限制和团队人数。",
            "网址和日期标在数字旁边。如果在公司网站上找不到某项信息，我们就不写。"
          ]
        },
        {
          "q": "“未注明”是什么意思？",
          "a": "运营商没有在自己的页面上说明这一点。",
          "body": [
            "这时卡片上会显示“未注明”。我们不猜测。",
            "预订前请向该公司询问。"
          ]
        },
        {
          "q": "为什么有时看不到价格？",
          "a": "因为每个价格我们只显示七天。",
          "body": [
            "价格经常变动。一周后，我们会删除这个数字，并引导您前往该公司的网站。",
            "您支付的是 GetYourGuide 上显示的价格。它可能与该公司自己网站上的不同。"
          ]
        },
        {
          "q": "我们如何判断行程不适合哪些人？",
          "a": "我们查阅运营商的条款。",
          "body": [
            "条款会说明年龄限制、驾照、健康状况和团队人数。如果运营商只是建议，我们会注明这是建议。",
            "我们不会添加自己的限制。"
          ]
        },
        {
          "q": "排序是如何决定的？",
          "a": "当季的行程排在最前面。佣金不影响排序。",
          "body": [
            "行程的显示顺序由编辑部决定。",
            "付费卡片会标明为合作伙伴。它的位置始终在第一个行程之后。"
          ]
        },
        {
          "q": "我们如何获得收入？",
          "a": "您通过我们的链接预订时，我们会获得佣金。",
          "body": [
            "佣金由 GetYourGuide 支付。您支付的价格与其他人相同。",
            "佣金不会改变数字，也不会改变我们写的内容。"
          ]
        }
      ],
      "correctionH2": "您的行程信息有误吗？",
      "correctionA": "请告诉我们，我们会对照您自己的页面进行核实。",
      "correctionPre": "请将行程名称、正确信息和您页面的链接发送至 ",
      "correctionPost": "。我们会核实并更正卡片。",
      "correctionForm": "您也可以使用页面底部的“发现错误？”表单。",
      "checkedH2": "信息经过核实的行程",
      "checkedLead": "这些行程的数字都查自运营商自己的网站。",
      "backHome": "返回首页"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo，在芬兰拉普兰边缘负责任地观熊",
    metaDescription: "Bear Kuusamo 在库萨莫以东、拉普兰边缘的边境森林中设有观熊掩体，由向导带队观察野生棕熊。傍晚团与过夜团，5月1日至9月30日。",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "商业合作：Bear Kuusamo",
    anchorWatching: "芬兰观熊体验",
    anchorTour: "芬兰观熊之旅",
    hero: {
      eyebrow: "野生动物，拉普兰边缘",
      title: "Bear Kuusamo，在芬兰拉普兰边缘观熊",
    },
    intro: {
      para1: "在库萨莫以东的边境森林里，北方针叶林一路绵延不断地伸向国界，棕熊在漫长的北国暮色中从林缘走出。Bear Kuusamo 二十多年来一直带旅人走进这份宁静。据该公司介绍，它是鲁卡和库萨莫地区历史最悠久的观熊机构，也是全国最北的一家。",
      para2Pre: "这里提供的是",
      para2Post: "，不是动物园，也不是表演。掩体坐落在一片受保护的森林中，紧邻俄罗斯边界另一侧的帕纳耶尔维国家公园。创始人佩卡·韦泰莱伊宁和他的向导与芬兰林业局（Metsähallitus）及研究人员合作，把食物藏在不断变化的地点，让熊按照天性去觅食和搜寻。熊始终保持野性，不会被驯化；您只是坐在一个安静、位置绝佳的座位上观察它们。",
    },
    hide: {
      title: "在掩体里过一夜",
      body: "七座木质掩体立在林缘，建造时特意把人的声音和气味留在内部。全景窗让观察者清楚地看到空地，摄影者则有专用的相机开口，配有豆袋和视频云台，不必隔着玻璃拍摄。主掩体可供轮椅使用，厕所设在各自独立的房间里。从窗口您可能看到棕熊，春天里有从旁溜过的狼獾、头顶的白尾海雕，还有那些叫声会告诉向导熊已临近的渡鸦。",
    },
    treeCaption: "一只年幼的棕熊在掩体附近爬上一棵松树。",
    ways: {
      title: "两种参加方式",
      eveningLabel: "傍晚团（约4小时，18时至22时）",
      eveningBody: "在向导带领下步行前往掩体，赶上北国傍晚光线最好的时段。",
      overnightLabel: "过夜团",
      overnightBody: "傍晚一直延续到清晨，往往更加精彩。夜间时段通常会出现多得多的熊，从大公熊，到即便盛夏也可能带着幼崽的母熊，而在夏夜里，熊会去游泳。",
      season: "导览和保险已包含在内，季节为5月1日至9月30日。春天会有母熊带着幼崽，仲夏时这里的太阳根本不会落下，因此您可以整夜在明亮中观察和拍摄熊。如果一直没有熊出现，观熊保证（Original Bear Guarantee）会让您免费再来一个傍晚。",
      bookingPre: "最新的价格、日期和空位见",
      bookingLink: "Bear Kuusamo 自己的预订页面",
      bookingPost: "。",
    },
    where: {
      title: "位置",
      pre: "库萨莫位于芬兰东北部，紧贴拉普兰的边界，坐落在环绕奥兰卡国家公园的丘陵与原始森林之间。如果您正在计划",
      post: "，这里是很方便的大本营。可以飞往库萨莫，或从鲁卡驱车过来，一个小时内您就能到达掩体。",
    },
    cta: "直接向 Bear Kuusamo 预订",
    imageAlts: {
      hero: "库萨莫附近林缘一只带着两只幼崽的野生母棕熊。摄影：Piritta Paija / Bear Kuusamo",
      tree: "一只年幼的野生棕熊在 Bear Kuusamo 掩体附近爬上一棵松树。摄影：Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "了解 Bear Kuusamo",
    photoCredit: "摄影：Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "商业合作",
      title: "与 Bear Kuusamo 一起观赏野生棕熊",
      blurb: "鲁卡和库萨莫地区历史最悠久的观熊掩体，位于拉普兰边缘。傍晚团与过夜团，5月1日至9月30日。",
      cta: "阅读指南",
    },
  },
  privacy: {
    metaTitle: '隐私政策',
    metaDescription: 'LaPeso Oy（LaplandActivities）如何处理通讯订阅、访问分析与联盟推广 Cookie 涉及的个人数据。符合 GDPR 与 ePrivacy 要求。',
  },
  terms: {
    metaTitle: '使用条款',
    metaDescription: 'laplandactivities.fi 的使用条款，涵盖内容与授权、联盟链接披露、责任范围与编辑准则。由芬兰 LaPeso Oy 运营。',
  },
  cookie: {
    metaTitle: 'Cookie 政策',
    metaDescription: 'laplandactivities.fi 使用哪些 Cookie、用途以及如何更改同意设置。LaPeso Oy 依据 GDPR 与 ePrivacy 提供的 Cookie 说明。',
  },
  notFound: {
    metaTitle: '404',
    h2: '未找到页面',
    body: '网址有误，或页面已被删除。请从首页查找行程。',
    backCta: '返回首页',
  },
};

// ---------- KOREAN ----------

export default zhCN
