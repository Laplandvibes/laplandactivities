import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: '先缴费办许可，再下竿',
    maksu: {
      nimi: '国家渔业管理费',
      kenelle: '使用拟饵钓鱼、年满 18 岁并且在 1959 年或之后出生的人需要缴纳。',
      hinnat: [['6 €', '一天'], ['16 €', '一周'], ['47 €', '一年']],
      nappi: '缴纳管理费', hinta: '6 € 起',
    },
    lupa: {
      nimi: '钓鱼许可',
      kenelle: '在急流、三文鱼河流钓鱼，或使用多根鱼竿，还需要许可。',
      hinnat: [['15 €', '伊纳里湖'], ['20 €', '托尔尼奥河'], ['25 €', '伊瓦洛河']],
      nappi: '购买许可', hinta: '价格因地而异',
    },
    vapaaOtsikko: '哪些人不用缴费',
    vapaa: ['用一根鱼竿饵钓或冰钓的人', '未满 18 岁的人', '1958 年或之前出生的人'],
  },
  mitat: {
    otsikko: '拉普兰各种鱼的最小尺寸',
    johdanto: '在拉普兰，从下颌尖量到尾鳍末端。鱼不够长就要放回。南北以北纬 67 度为界。',
    raja: [['北部', '伊纳里、乌茨约基、索丹屈莱、基蒂莱和科拉里'], ['南部', '罗瓦涅米、凯米耶尔维、佩洛、托尔尼奥和拉努阿']],
    eiMittaa: '无最小尺寸', rauhoitettu: '禁渔期', eiRauhoitusta: '全年可钓',
    lajit: {
      lohi: { nimi: '三文鱼', mitat: [{ cm: 50, missa: '托尔尼奥河和 Simojoki' }, { cm: 60, missa: '一般限制' }], rauhoitus: '河流中 9 月 1 日–11 月 30 日', lisa: '2026 年夏季，泰诺河禁钓三文鱼。' },
      taimen: { nimi: '鳟鱼', mitat: [{ cm: 50, missa: '北部' }, { cm: 60, missa: '南部' }], rauhoitus: '河流中 9 月 1 日–11 月 30 日', lisa: '如果脂鳍已被剪掉，50 厘米即可。在托尔尼奥河，鳟鱼一律放回。' },
      harjus: { nimi: '茴鱼', mitat: [{ cm: 30, missa: '北部' }, { cm: 35, missa: '南部' }], rauhoitus: '南部 4 月 1 日–5 月 31 日', lisa: '托尔尼奥河全河为 35 厘米，禁渔期相同。' },
      nieria: { nimi: '北极红点鲑', mitat: [{ cm: 45, missa: '伊纳里湖' }], rauhoitus: '', lisa: '拉普兰其他地方没有统一的最小尺寸。' },
      kuha: { nimi: '梭鲈', mitat: [{ cm: 42, missa: '芬兰全国' }], rauhoitus: '', lisa: '湖里和海上的尺寸相同。' },
      siika: { nimi: '白鲑', mitat: [], rauhoitus: '流入大海的河流中 9 月 1 日–11 月 30 日', lisa: '托尔尼奥河就是这样的河流。' },
      hauki: { nimi: '狗鱼', mitat: [], rauhoitus: '', lisa: '仍请查看当地的限制。' },
      ahven: { nimi: '鲈鱼', mitat: [], rauhoitus: '', lisa: '在伊纳里湖冰钓时很受欢迎。' },
    },
    muistaOtsikko: '出发前的三件事',
    muista: [
      { otsikko: '当地限制可能更严格', teksti: '请在地图上查看您要去的河流或湖泊有哪些规定。', linkki: '打开地图' },
      { otsikko: '三文鱼和鳟鱼要报告', teksti: '请在 14 天内报告，放回的鱼也要报告。', linkki: '打开 Omakala' },
      { otsikko: '不要放回粉红三文鱼', teksti: '这种外来鱼在奇数年份游入泰诺河，2027 年也会来。', linkki: '辨认粉红三文鱼' },
    ],
  },
  joet: {
    otsikko: '三文鱼和茴鱼河流',
    johdanto: '托尔尼奥河和泰诺河的夏季规定每年春天确定。其他河流的规定通常不变。',
    tornio: {
      nimi: '托尔尼奥河', merkki: '2027 年夏季规定将在春天公布',
      teksti: '2026 年夏季，6 月 8 日至 8 月 25 日可以钓三文鱼。2027 年的许可预计 4 月左右开售。',
      luvut: [['1 条', '每天三文鱼'], ['2 条', '整个夏季三文鱼'], ['50 厘米', '三文鱼最小尺寸'], ['20 €', '一天的许可']],
      saannot: [
        ['每周禁钓', '周日 19:00 至周一 19:00 不能钓三文鱼。'],
        ['8 月 16–25 日', '只能用毛钩或拟饵，并用无倒刺鱼钩。超过 65 厘米的三文鱼要放回。'],
        ['鳟鱼', '一律放回。'],
        ['茴鱼', '至少 35 厘米。4 月 1 日至 5 月 31 日禁钓。'],
      ],
      lupa: '查看许可和规定',
    },
    teno: {
      nimi: '泰诺河', merkki: '2027 年夏季规定尚未确定',
      teksti: '泰诺河的三文鱼大量减少，芬兰和挪威在 2021 年禁止了三文鱼垂钓。2026 年夏季仍然禁钓，新规定每年春天商定。',
      luvut: [['2021 年', '开始禁钓三文鱼'], ['20 €', '2026 年一天的许可'], ['10 €', '2026 年未成年许可']],
      kohdat: [
        ['2026 年夏季', '可以在岸边用毛钩钓茴鱼、白鲑和鳟鱼，时间为 6 月 10 日至 8 月 10 日，部分河段到 8 月 20 日。'],
        ['2027 年许可', '尚未开售。芬兰的许可只在 tenonkalaluvat.fi 出售。'],
      ],
      saannot: '查看泰诺河规定', kauppa: '泰诺河许可网店',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: '茴鱼和鳟鱼', teksti: '这条河从埃农泰基厄流到罗瓦涅米，长 300 公里。许可每天 10 €。', nappi: '查看许可' },
      ivalojoki: { nimi: '伊瓦洛河', kalat: '茴鱼和鳟鱼', teksti: '上游 6 月 17 日至 8 月 31 日可以钓鱼，周一除外。许可每天 25 €。', nappi: '购买许可' },
      simojoki: { nimi: 'Simojoki', kalat: '三文鱼和鳟鱼', teksti: '每天可以留一条三文鱼。夏季周一 19:00 至周二 19:00 禁钓。', nappi: '购买许可' },
      eramaa: { nimi: '荒野中的河流', kalat: '茴鱼和鳟鱼', teksti: 'Lutto 和 Suomujoki 在国家公园里。需要步行前往，只能用毛钩钓鱼。', nappi: '购买许可' },
    },
    majoitus: '{paikka}的住宿',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: '冰钓不需要许可',
      teksti: '只要带上冰钻、短鱼竿和坐具。急流和禁区内不能冰钓。',
      luvut: [['0 €', '人人免费'], ['1 根竿', '无需许可'], ['4 个月', '最佳时间']],
      jaaOtsikko: '冰够结实吗？',
      jaa: '请自己测量冰的厚度。避开河口、急流和水库，不要独自上冰。',
      nappi: '预订有向导的冰钓',
    },
    jarvet: {
      otsikko: '湖泊',
      teksti: '用一根鱼竿和拟饵，只需缴纳管理费。饵钓免费。',
      paikat: [['伊纳里湖', '有茴鱼、鲈鱼、白鲑和北极红点鲑。湖大风大，请跟向导一起去。'], ['Ounasjärvi', '在赫塔村的岸边可以钓到鲈鱼、白鲑和茴鱼。'], ['列维的湖泊', '离酒店近，适合入门。']],
      nappi: '查看钓鱼行程',
    },
  },
  norja: {
    otsikko: '挪威的帝王蟹和海钓',
    rapuOtsikko: '跟向导捕帝王蟹',
    rapu: '游客不能自己捕帝王蟹。行程由持有许可的公司组织。从萨利色尔卡有前往希尔克内斯的行程。',
    rapuNappi: '查看帝王蟹行程', veneNappi: '夏季乘船行程',
    turska: { nimi: '鳕鱼', mitat: [{ cm: 44, missa: '外海' }, { cm: 55, missa: '近岸' }], teksti: '以离岸四海里为界。' },
    pallas: { nimi: '大西洋大比目鱼', mitat: [{ cm: 84, missa: '所有海域' }], teksti: '超过 2 米的要放回。' },
    koti: { otsikko: '从挪威带鱼回家', luku: '10 公斤', selite: '每年两次', johdanto: '符合以下条件才能带走', ehdot: ['跟注册公司一起钓的鱼', '有该公司给海关的证明', '年满 12 岁'] },
    meri: '在海上用鱼竿和手线钓鱼免费。请离养鱼场 100 米以上，并穿上救生衣。',
  },
  matka: {
    otsikko: '车和装备',
    auto: [['RVN', '罗瓦涅米', '托尔尼奥河和 Simojoki'], ['KTT', '基蒂莱', '穆奥尼奥河和 Ounasjoki'], ['IVL', '伊瓦洛', '伊纳里、泰诺河和希尔克内斯']],
    autoNappi: '租车', autoVinkki: '河流离机场很远。如果开车去挪威，请提前告知租车公司。',
    kesa: '夏季装备', kesaLista: ['涉水裤', '驱蚊剂', '鱼竿和拟饵', '卷尺'],
    talvi: '冬季装备', talviLista: ['冰钻和坐具', '短鱼竿和冰钓饵', '保暖衣物', '保温杯'],
  },
  lisaa: { otsikko: '阅读更多', retket: '所有钓鱼行程', vedet: '拉普兰的河流与湖泊', norja: '挪威北部' },
  lahteet: {
    otsikko: '来源', tarkistettu: '2027 年 1 月 1 日核对。规定可能在年中变化，钓鱼前请阅读许可的条件。',
    lista: ['国家渔业管理费，Eräluvat', '钓鱼许可，Eräluvat', '最小尺寸和禁渔期，Eräluvat', '渔业法令，Finlex', '各河流最小尺寸，芬兰休闲渔业组织', '托尔尼奥河规定 2026，芬兰政府', '托尔尼奥河许可区，Eräluvat', '泰诺河决定 2026，芬兰政府', '泰诺河钓鱼规则，泰诺河渔业区', '伊瓦洛河许可区，Eräluvat', '伊纳里湖许可区，Eräluvat', 'Ounasjoki 许可，Ounasjoki 渔业区', 'Simojoki 规定，Simojoki', '渔获报告，芬兰政府', '粉红三文鱼，Vieraslajit', '海钓，挪威渔业局', '带鱼出境，挪威渔业局', '帝王蟹，挪威渔业局', '海鱼尺寸，挪威法规', '带鱼出境，挪威海关'],
  },
  paikat: { Pello: '佩洛', Nuorgam: '努奥尔加姆', Rovaniemi: '罗瓦涅米', Inari: '伊纳里', Kemi: '凯米', 'Saariselkä': '萨利色尔卡' },
  mainoslinkki: '广告链接',
  kuvat: { pilkki: '冰面上手持短鱼竿的钓鱼人', jarvi: '秋天伊纳里湖码头边的渔船', rapu: '挪威台面上的帝王蟹', tornio: '托尔尼奥河 Kukkolankoski 急流边的钓鱼人', teno: '乌茨约基的泰诺河与山丘', piirros: '图画' },
};

export default uusi;
