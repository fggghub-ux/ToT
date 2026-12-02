import { r as y, j as e, R as Us } from "./vendor-react-95fb27ea.js";
import {
    dG as Pe,
    u as Bn,
    a as Mn,
    c as Je,
    dH as zn,
    dI as Ln,
    dJ as Pn,
    bu as In,
    ax as Rn,
    ay as Tn,
    aF as Vn,
    aY as Dn,
    bp as En,
    dK as xe,
    dL as he,
    c8 as Ie,
    a3 as On,
    f as Le,
    dM as fe,
} from "./app-8da4ef6d.js";
import { A as Ys, m as ce } from "./vendor-motion-cedbdf27.js";
import {
    N as qe,
    c as Ue,
    aZ as G,
    b as Ws,
    Z as Ge,
    P as os,
    aJ as Fn,
    dH as _n,
    bg as Zs,
    cR as Xe,
    T as Qs,
    dI as Ds,
    I as us,
    dJ as Kn,
    dK as Hn,
    b5 as Gn,
    aO as Jn,
} from "./vendor-icons-9b064e5e.js";
import "./vendor-eedc30bc.js";
import "./vendor-leaflet-2a0c090c.js";
const ms = [
        {
            id: "haven",
            name: "Haven",
            zh: "隐世修所",
            sites: 3,
            sitesLabel: "A/B/C",
            trait: "全图唯一三点图，结构紧凑，防守方被拉扯得最狠",
            callouts: [
                "A大",
                "A小",
                "A二楼",
                "A包点",
                "A后点",
                "A箱子",
                "A暗室",
                "B大",
                "B小",
                "B二楼",
                "B包点",
                "市场",
                "B门",
                "C大",
                "C小",
                "C长",
                "C包点",
                "中路",
                "中门",
                "暗道",
            ],
        },
        {
            id: "split",
            name: "Split",
            zh: "霓虹町",
            sites: 2,
            sitesLabel: "A/B",
            trait: "垂直落差大，靠滑索升降；中路不拿下很难进攻",
            callouts: [
                "A大",
                "A小",
                "A澡堂",
                "A包点",
                "A二楼",
                "A坡道",
                "U型通道",
                "B大厅",
                "B外",
                "B包点",
                "B二楼",
                "中路",
                "天桥",
            ],
        },
        {
            id: "ascent",
            name: "Ascent",
            zh: "亚海悬城",
            sites: 2,
            sitesLabel: "A/B",
            trait: "中路开阔且决定一切，两个包点都有可开关的金属门",
            callouts: [
                "A大",
                "A小",
                "A连",
                "A包点",
                "A二楼",
                "吧台",
                "警家",
                "B大",
                "B小",
                "B包点",
                "B连",
                "B二楼",
                "市场",
                "车库",
                "后巷",
                "中门",
                "拱桥",
                "木板",
                "中厅",
            ],
        },
        {
            id: "bind",
            name: "Bind",
            zh: "源工重镇",
            sites: 2,
            sitesLabel: "A/B",
            trait: "没有中路，两个单向传送门连接两侧，信息差极大",
            callouts: [
                "A厅",
                "A小",
                "A包点",
                "A二楼",
                "A浴室",
                "A连接",
                "A灯区",
                "B大",
                "B连接",
                "B窗口",
                "B包点",
                "B喷泉",
                "B庭院",
                "B管道",
                "传送门",
            ],
        },
        {
            id: "icebox",
            name: "Icebox",
            zh: "森寒冬港",
            sites: 2,
            sitesLabel: "A/B",
            trait: "水平滑索加多层垂直结构，架点角度极多，包藏得住",
            callouts: [
                "A二楼",
                "A厅",
                "A巢房",
                "A管",
                "A包点",
                "A绿箱",
                "警家",
                "A连",
                "管道",
                "CT桥",
                "狗洞",
                "中路",
                "B车库",
                "B黄箱",
                "B白箱",
            ],
        },
        {
            id: "breeze",
            name: "Breeze",
            zh: "微风岛屿",
            sites: 2,
            sitesLabel: "A/B",
            trait: "超大开阔地图，长距离对枪，狙击手价值极高",
            callouts: [
                "A大厅",
                "A桥",
                "A金属门",
                "A金字塔",
                "A洞穴",
                "A商店",
                "B隧道",
                "B弯道",
                "B窗口",
                "B后点",
                "中路巢穴",
                "中路门",
                "大炮",
            ],
        },
        {
            id: "fracture",
            name: "Fracture",
            zh: "裂变峡谷",
            sites: 2,
            sitesLabel: "A/B",
            trait: "H 形结构，进攻方从两侧同时出生，防守方永远被前后夹",
            callouts: [
                "A大厅",
                "A门",
                "A大道",
                "A绳索",
                "A连接",
                "A空投",
                "A高地",
                "B大",
                "B隧道",
                "B食堂",
                "B塔楼",
                "B拱廊",
                "进攻桥",
            ],
        },
        {
            id: "pearl",
            name: "Pearl",
            zh: "深海明珠",
            sites: 2,
            sitesLabel: "A/B",
            trait: "水下城市，纯平面无特殊机制，中路三条路决定进攻方向",
            callouts: [
                "A大",
                "A连接",
                "A艺术馆",
                "A花店",
                "A密室",
                "A餐厅",
                "B大",
                "B大厅",
                "B屏幕",
                "B连接",
                "B塔楼",
                "B隧道",
                "B夜店",
                "中路广场",
                "中路门",
            ],
        },
        {
            id: "lotus",
            name: "Lotus",
            zh: "莲华古城",
            sites: 3,
            sitesLabel: "A/B/C",
            trait: "三点图，带可旋转的石门和可破坏的门，绕后路线极多",
            callouts: [
                "A大",
                "A树",
                "A空投",
                "A柱子",
                "A楼梯",
                "A门",
                "B大",
                "B柱子",
                "B塔楼",
                "C大",
                "C土堆",
                "C连接",
                "C大厅",
                "旋转门",
            ],
        },
        {
            id: "sunset",
            name: "Sunset",
            zh: "日落之城",
            sites: 2,
            sitesLabel: "A/B",
            trait: "洛杉矶街头风格，中路开阔，结构紧凑短兵相接多",
            callouts: [
                "A大",
                "A大厅",
                "A弯道",
                "A连接",
                "A小巷",
                "B大",
                "B市场",
                "B奶茶店",
                "B楼梯",
                "B后点",
                "中路庭院",
                "中路瓷砖",
            ],
        },
        {
            id: "abyss",
            name: "Abyss",
            zh: "幽邃地窟",
            sites: 2,
            sitesLabel: "A/B",
            trait: "没有边界围栏，会直接掉下去摔死；位移和击退价值被放大",
            callouts: [
                "A大",
                "A桥",
                "A连接",
                "A保安室",
                "A塔楼",
                "A后点",
                "B大",
                "B连接",
                "B地下",
                "B塔楼",
                "B巢穴",
                "中路图书馆",
                "中路天桥",
                "上升器",
            ],
        },
        {
            id: "corrode",
            name: "Corrode",
            zh: "盐海矿镇",
            sites: 2,
            sitesLabel: "A/B",
            trait: "法国古堡矿场，有可破坏的墙",
            callouts: [
                "A吊车",
                "A拐角",
                "A小道",
                "A大厅",
                "A大道",
                "A庭院",
                "B拱门",
                "B拐角",
                "B小道",
                "B大厅",
                "B大道",
                "B高台",
                "中路台阶",
                "中路窗口",
            ],
        },
        {
            id: "summit",
            name: "Summit",
            zh: "天枢云阙",
            sites: 2,
            sitesLabel: "A/B",
            trait: "中国风，可破坏的墙，A / 中 / B 各有一处下落门机关",
            callouts: [
                "A点",
                "B点",
                "中路",
                "中央石阵",
                "左拱门",
                "右回廊",
                "拱门二楼",
                "下落门",
            ],
        },
    ],
    Un = [
        "【报点怎么说 —— 这决定了队伍麦像不像真的在打游戏】",
        "· 格式就三段：**位置 + 人数 + 动作**。「A大两个」「B连一个在架」「中路空的」「包在B，两个守着」。",
        "· **要短。**麦里没人说完整的句子。三到六个字是常态，超过十个字就已经不像玩家在说话了。",
        "· 位置**只用报点名，不要描述角度**：",
        "    ✗「B包点后面那个天窗平台上有两个」—— 这是攻略在描述位置，不是报点",
        "    ✓「B天窗两个」",
        "· 不确定就说不确定：「可能两个」「有脚步，不知道几个」。看到几个报几个，别脑补。",
        "· **细节留到打完再说。**交火当下只给最少的信息；打完了才会补「刚那个是奇乐，炮台在B」。",
        "· 情绪是真的：被秒了会骂一句，拿到首杀会叫，残局时全队会安静下来只报关键信息。",
        "· 技能就叫技能的名字（烟、闪、无人机、大招），不用每次都念全称。",
        "",
        "**这几条只管报点和战术交流。**房间麦是私下聊天，不受这套约束 —— 那儿说的是人话，不是报点。",
    ].join(`
`),
    Ye = {
        duelist: "决斗者 · 负责开图和拿首杀，进攻时第一个进点",
        initiator: "先锋 · 负责情报和破点，用技能把点里的人打出来",
        sentinel: "哨卫 · 负责守点和封锁侧翼，打信息战和拖时间",
        controller: "控场 · 负责拉烟切割战场，决定队伍能不能进点",
    },
    Q = [
        {
            id: "phoenix",
            en: "Phoenix",
            zh: "不死鸟",
            role: "duelist",
            kit: "火墙闪光，自带回血和复活",
            skills: ["火冒三丈", "闪光曲球", "火热手感", "再火一回"],
        },
        {
            id: "jett",
            en: "Jett",
            zh: "捷风",
            role: "duelist",
            kit: "高机动位移 + 烟，起狙第一人",
            skills: ["瞬云", "凌空", "逐风", "飓刃"],
        },
        {
            id: "raze",
            en: "Raze",
            zh: "雷兹",
            role: "duelist",
            kit: "爆炸物清点，狭窄地形极强",
            skills: ["花车巡游", "惊喜翻腾", "彩雷飞溅", "晚安焰火"],
        },
        {
            id: "reyna",
            en: "Reyna",
            zh: "芮娜",
            role: "duelist",
            kit: "击杀后回血或隐身，滚雪球型",
            skills: ["睥睨", "噬尽", "逐散", "女皇旨令"],
        },
        {
            id: "yoru",
            en: "Yoru",
            zh: "夜露",
            role: "duelist",
            kit: "假脚步和传送，打信息欺骗",
            skills: ["出其不意", "攻其不备", "不请自来", "神鬼不觉"],
        },
        {
            id: "neon",
            en: "Neon",
            zh: "霓虹",
            role: "duelist",
            kit: "高速冲刺，抢点速度最快",
            skills: ["高速通道", "闪电弹球", "充能疾驰", "超限暴走"],
        },
        {
            id: "iso",
            en: "Iso",
            zh: "壹决",
            role: "duelist",
            kit: "护盾和单挑领域，专打一对一",
            skills: ["绝对屏障", "稳态剥离", "战斗心流", "决斗通牒"],
        },
        {
            id: "waylay",
            en: "Waylay",
            zh: "幻棱",
            role: "duelist",
            kit: "光速位移，进出点极快",
            skills: ["光棱闪爆", "光速飞跃", "溯流回光", "时光修罗场"],
        },
        {
            id: "sova",
            en: "Sova",
            zh: "猎枭",
            role: "initiator",
            kit: "侦查箭和无人机，全图情报",
            skills: ["枭型无人机", "雷击箭", "寻敌箭", "狂猎之怒"],
        },
        {
            id: "breach",
            en: "Breach",
            zh: "铁臂",
            role: "initiator",
            kit: "穿墙震荡和闪光，强开强破点",
            skills: ["剧震余波", "闪点爆破", "山崩地陷", "惊雷卷地"],
        },
        {
            id: "skye",
            en: "Skye",
            zh: "斯凯",
            role: "initiator",
            kit: "可控闪光和探路兽，带治疗",
            skills: ["愈生之息", "辟林之虎", "引路之隼", "追猎者"],
        },
        {
            id: "kayo",
            en: "KAY/O",
            zh: "KAY/O",
            role: "initiator",
            kit: "压制技能让对面无法放技能",
            skills: ["碎片溢出", "闪存过载", "零点嗅探", "无效命令"],
        },
        {
            id: "fade",
            en: "Fade",
            zh: "黑梦",
            role: "initiator",
            kit: "恐惧系情报，标记并致盲腍坑",
            skills: ["黯兽", "幽爪", "诡眼", "夜临"],
        },
        {
            id: "gekko",
            en: "Gekko",
            zh: "盖可",
            role: "initiator",
            kit: "小怪物可回收，技能复用率高",
            skills: ["嗨爆全场", "顽皮搭档", "炫彩小子", "鲨鲨"],
        },
        {
            id: "tejo",
            en: "Tejo",
            zh: "钛狐",
            role: "initiator",
            kit: "远程投放和精准打击，隔着墙清点",
            skills: ["潜袭爬虫", "特快专递", "精准投放", "末日审判"],
        },
        {
            id: "brimstone",
            en: "Brimstone",
            zh: "炼狱",
            role: "controller",
            kit: "地图落烟最快，带火力支援",
            skills: ["振奋信标", "燃烧榴弹", "空投烟幕", "天基光束"],
        },
        {
            id: "viper",
            en: "Viper",
            zh: "蝰蛇",
            role: "controller",
            kit: "毒墙分割战场，后架和拖时间",
            skills: ["蛇吻", "瘴云", "毒幕", "蝰腹"],
        },
        {
            id: "omen",
            en: "Omen",
            zh: "幽影",
            role: "controller",
            kit: "可传送和致盲，烟位灵活",
            skills: ["践影", "暗魇", "黑瘴", "离魂"],
        },
        {
            id: "astra",
            en: "Astra",
            zh: "星隧",
            role: "controller",
            kit: "全图预布星，控场上限最高",
            skills: ["重力之阱", "新星脉冲", "星云", "星界形态"],
        },
        {
            id: "harbor",
            en: "Harbor",
            zh: "海神",
            role: "controller",
            kit: "水墙可穿可挡，破点强势",
            skills: ["乱涌", "狂潮", "海盾", "怒涛"],
        },
        {
            id: "clove",
            en: "Clove",
            zh: "暮蝶",
            role: "controller",
            kit: "死后仍能放技能并自我复活",
            skills: ["虹吸", "整蛊", "霞染", "化蝶"],
        },
        {
            id: "mihe",
            en: "Mihe",
            zh: "迷核",
            role: "controller",
            kit: "声波控场，帷幕挡视野",
            skills: ["电音脉冲", "共振谐律", "声波帷幕", "音脉强袭"],
        },
        {
            id: "sage",
            en: "Sage",
            zh: "贤者",
            role: "sentinel",
            kit: "冰墙封路、治疗、复活队友",
            skills: ["玉城", "薄冰", "逢春", "再起"],
        },
        {
            id: "cypher",
            en: "Cypher",
            zh: "零",
            role: "sentinel",
            kit: "监视器和绊线，封锁侧翼情报",
            skills: ["震慑绊线", "赛博囚笼", "战术监控", "神经取析"],
        },
        {
            id: "killjoy",
            en: "Killjoy",
            zh: "奇乐",
            role: "sentinel",
            kit: "炮台机器人守点，后架最稳",
            skills: ["纳米蜂群", "自动哨兵", "哨戒炮台", "全面封锁"],
        },
        {
            id: "chamber",
            en: "Chamber",
            zh: "尚博勒",
            role: "sentinel",
            kit: "自带狙和传送锚点，架点后撤",
            skills: ["贵宾限行", "金牌猎头", "闪转自如", "孤高火力"],
        },
        {
            id: "vyse",
            en: "Vyse",
            zh: "维斯",
            role: "sentinel",
            kit: "金属陷阱，能夺枪和封路",
            skills: ["剃刀藤蔓", "裁断", "弧光玫瑰", "铁棘禁园"],
        },
        {
            id: "deadlock",
            en: "Deadlock",
            zh: "钢索",
            role: "sentinel",
            kit: "屏障网封路、声波陷阱抢情报，大招直接拖走一个人",
            skills: ["阻域屏障", "声感陷阱", "重力捕网", "断魂索道"],
        },
        {
            id: "veto",
            en: "Veto",
            zh: "禁灭",
            role: "sentinel",
            kit: "可传送的漩涡加黏液陷阱，大招清掉对面所有装置",
            skills: ["涡流折跃", "裂变残片", "噬源体", "完全进化"],
        },
    ],
    hs = ["黑铁", "青铜", "白银", "黄金", "铂金", "钻石", "超凡", "神话"],
    qs = "源能战魂",
    oe = [...hs.flatMap((s) => ["1", "2", "3"].map((n) => `${s} ${n}`)), qs],
    Yn = [
        "5v5。**先赢下 13 个回合的一方直接获胜**，不需要领先几局 —— 13:11、13:0 都是当场结束。",
        "每半场 12 回合，打满 12 回合攻防交换。第一回合是手枪局。",
        "所以一局最多打 24 个常规回合。只有打成 12:12 才进加时，加时才需要净胜 2 局（13:12 不算赢）。",
        "进攻方目标是装下 Spike（包）并守到爆炸，防守方目标是拆包或团灭。",
        "回合时间 100 秒。装包需要 4 秒，装好后 45 秒爆炸。拆包需要 7 秒，可以在 3.5 秒处停下做「半拆」。",
        "经济：击杀 +200；赢下回合 +3000；输掉回合按连败递增 +1900 / +2400 / +2900；装包成功全队 +300。",
        "常见经济决策：手枪局 → 二回合 eco 或 bonus → full buy。连续两把 eco 会彻底崩盘。",
        "一个健康的阵容通常是：1 控场 + 1 守卫 + 1 先锋 + 1 决斗者 + 1 自由人。缺控场几乎打不了进攻。",
    ];
function Xs(s, n = Math.random) {
    const i = Array.isArray(s) ? s : [];
    return i.length ? i[Math.floor(n() * i.length)] : null;
}
function Es(s = Math.random) {
    return Xs(ms, s);
}
function ue(s) {
    return ms.find((n) => n.id === s) || null;
}
function _(s) {
    return Q.find((n) => n.id === s) || null;
}
function en(s) {
    return Q.filter((n) => n.role === s);
}
function je(s) {
    var i;
    const n = _(s);
    return n
        ? (i = n.skills) != null && i.length
            ? `${n.zh}（${n.skills.join("/")}）`
            : n.zh
        : String(s || "?");
}
function Wn(s) {
    let n = String(s || "").trim();
    n = n
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/```\s*$/, "")
        .trim();
    const i = n.indexOf("{"),
        a = n.lastIndexOf("}");
    if (i < 0 || a <= i) return null;
    let t = n.slice(i, a + 1);
    for (const l of [t, t.replace(/,(\s*[}\]])/g, "$1")])
        try {
            return JSON.parse(l);
        } catch {}
    return null;
}
function ae(s) {
    const n = ue(s),
        i = [
            "=== VALORANT 对局模拟 ===",
            "你在模拟一局《无畏契约 / VALORANT》的排位对局。这是一款 5v5 的战术射击游戏，不是 MOBA，也不是大逃杀。",
            "",
            "【基础机制】",
            ...Yn.map((a) => "· " + a),
            "",
            "【英雄定位】每个英雄属于四个定位之一，定位决定他在一个回合里该做什么：",
            ...Object.values(Ye).map((a) => "· " + a),
            "",
        ];
    return (
        n &&
            i.push(
                `【本局地图：${n.name}（${n.zh}）】`,
                `· ${n.sites} 个包点（${n.sitesLabel}）。${n.trait}`,
                `· 这张图的报点：${n.callouts.join(" / ")}`,
                "· 描述战况时**必须用这张图真实存在的报点**，不要编造这张图没有的地形。",
                "",
                Un,
                "",
            ),
        i.push(
            "【写对局的要求】",
            "· 一个回合就是一个回合：几十秒内的一次交火，不是一整场战役。不要把一个回合写成史诗。",
            "· 战况要具体到人、到位置、到枪线：谁在哪、先手打到谁、谁的技能交了、包在哪。",
            "· 经济和比分要连贯：上一局输了这局大概率买不起，连败会 eco，这些要体现出来。",
            "· 队友和对手是**人**，会上头、会甩锅、会突然发挥、会挂机。不要把他们写成一模一样的 NPC。",
            "· 不要每局都赢，也不要每局都是残局 1v3。大部分回合是平淡的，关键局才该炸。",
        ),
        i.join(`
`)
    );
}
const sn = [
        { id: "party", label: "房间麦", hint: "只有一起组队的我们几个听得见" },
        {
            id: "team",
            label: "队伍麦",
            hint: "我方 5 个人听得见，路人队友也在",
        },
        { id: "all", label: "全体", hint: "双方 10 个人都看得到" },
    ],
    we = [
        { id: "cn", label: "国服", lang: "中文", ids: "中文、拼音或英文 ID" },
        { id: "kr", label: "韩服", lang: "韩语", ids: "韩文 ID 或韩式罗马音" },
        {
            id: "jp",
            label: "日服",
            lang: "日语",
            ids: "日文 ID（假名 / 汉字）或罗马音",
        },
        { id: "na", label: "北美服", lang: "英语", ids: "英文 ID" },
        {
            id: "eu",
            label: "欧服",
            lang: "英语（队里常混多国语言）",
            ids: "英文或各国语言 ID",
        },
        {
            id: "ap",
            label: "亚服",
            lang: "英语（东南亚各国混队）",
            ids: "英文 ID 为主",
        },
        {
            id: "hk",
            label: "港服",
            lang: "粤语和英语混着说",
            ids: "英文 ID 或粤拼，偶有繁体中文",
        },
        {
            id: "tw",
            label: "台服",
            lang: "中文（台湾用语，繁体）",
            ids: "繁体中文或英文 ID",
        },
    ],
    Zn = we.map((s) => s.id),
    Z = "cn",
    Os = {
        韩国: "kr",
        日本: "jp",
        美国: "na",
        英国: "eu",
        法国: "eu",
        德国: "eu",
        西班牙: "eu",
        意大利: "eu",
        俄罗斯: "eu",
        泰国: "ap",
        越南: "ap",
        香港: "hk",
        台湾: "tw",
    };
function ds(s) {
    return we.find((n) => n.id === s) || we[0];
}
function Fs(s = "") {
    const n = String(s || "").trim();
    if (!n) return Z;
    const i = Object.keys(Os).find((a) => n.includes(a));
    return i ? Os[i] : Z;
}
function Qn({
    serverId: s = Z,
    nationality: n = "",
    outputLanguage: i = "",
    charName: a = "TA",
    meName: t = "我",
} = {}) {
    const l = ds(s),
        r = String(i || "").trim();
    if (!(l.id !== Z) && !r) return "";
    const m = r || String(n || "").trim();
    return [
        `【当前大区：${l.label}】`,
        `· 这个号在 **${l.label}**。路人队友和对面都是本区玩家 —— 队伍麦和全体频道的默认语言是 **${l.lang}**。`,
        `· 生成路人和对面的 ID 时按「${l.ids}」来。` +
            (l.ids.includes("中文")
                ? ""
                : "**不要给这个区的路人起简体中文 ID。**"),
        "· 段位名、地图名、英雄名在界面上一律保持中文 —— 那是给用户看的显示语言，和麦里说什么语言是两回事。",
        "",
        `· **${a} 自己说哪种语言，从角色资料推**，三选一：`,
        `  - **母语${m ? `（${m}）` : ""}** —— 跟同母语的人说话时的默认。`,
        "  - **英语** —— 队里语言不通、需要一个公共语言时；欧服 / 亚服的路人局基本都是这个。",
        `  - **中文** —— 资料写了他会中文，或者他正在房间麦里单独跟${t}说话、而${t}说中文时。`,
        "  资料写了他中文到什么程度，就按那个程度来（完全不会 / 正在学 / 双语流利），不要凭空拔高。",
        "  如果他的母语就是这个区的语言，跟路人说话自然用母语；如果他是外国人在这个区打，就按他实际会什么来。",
        "",
        `· **同一个回合里不同频道可以是不同语言，这一点很重要。**对路人用本区语言喊点，一转头在房间麦跟${t}说话就换成中文 ——`,
        `  这个切换本身就是他在为${t}破例，是能被看见的偏心。反过来也成立：情绪上头、来不及切的时候，母语会顶出来。`,
        "",
        "【外语一律在原地带中文括号翻译 —— 不管是谁说的】",
        `· **这条跟说话的人是谁无关。**${a}说的、路人队友说的、对面说的、朋友的号说的，`,
        "  只要那句话不是中文，就在**同一个字段、紧跟那句话后面**补一个中文括号：`외국어（中文）`。",
        "  在非国服的局里，麦里本来就大多是外语 —— 所以大部分 voice 条目都该是「外语（中文）」这个样子，",
        "  **不是只有主角那几句才翻译。**",
        "",
        "· 具体到字段：`partyVoice` / `teamVoice` / `allVoice` 里每一条的 `text`、赛后的 `lines`、",
        "  大厅回复的 `reply` —— 这些装的都是说出口的话，外语就得带括号翻译。",
        "· 叙述里**引用**了一句外语（narration / charMoment / premise / outcome / detail 里带引号的那种），",
        "  同样紧跟括号翻译。",
        "",
        "· **但叙述文本本身一律写中文。**narration、charMoment、premise、outcome、label、detail、note、vibe",
        "  是写给用户看的战况描述，不是台词 —— 它们永远是中文，不要整段用外语写，也不需要翻译。",
        "",
        "· 不要把翻译单独拆成一条 voice、放到段末、或者写进别的字段 —— 必须紧跟在那句话后面。",
        "· 中文台词不加括号。玩家 ID、英雄名、报点名、地图名这些专有名词保持原样，不翻译也不注音。",
    ].join(`
`);
}
function ve({ partyNames: s = [], charName: n = "", meName: i = "" } = {}) {
    return [
        "【三个频道，听众完全不同，绝对不要混】",
        `· **房间麦（party）**：只有一起排队的这几个人听得见${s.length ? ` —— ${s.join("、")}` : ""}。**路人队友听不见，对面更听不见。**`,
        "  这是开黑的人说私房话的地方：互相调侃、抱怨路人、笑场、走神聊别的、说只想让对方听见的话。",
        n && i
            ? `  ${n}在这里跟${i}说话，和他在队伍麦里说话**不是一回事** —— 这里没有外人，他可以松下来。`
            : "",
        "· **队伍麦（team）**：我方 5 个人都听得见，**包括三个路人**。这里说报点、喊技能、要钱、甩锅、道歉。",
        "  有外人在场，说话方式会收着 —— 亲密的话不会在这儿说。",
        "· **全体（all）**：双方 10 个人都看得到。游戏里这是**打字的全体频道**，所以偏短、像扣字，多是垃圾话、嘲讽、赛后 gg。",
        "  在这里说的话对面会回，也会记仇，后面几个回合他们可能专门针对你。",
        "",
        "· **不是每个回合三个频道都要有人说话。**大多数回合只有队伍麦几句报点。",
        "  房间麦在局势松弛、刚赢下一波、或者有人做了好笑的事时才热闹。",
        "  全体频道更少 —— 只有真的被打爆了、或者打爆了对面、或者对面先挑衅时才有。",
    ].filter(Boolean).join(`
`);
}
ve();
function qn({
    owner: s,
    ownerName: n,
    personaBlock: i = "",
    memoryHits: a = "",
    memoryBlock: t = "",
    hint: l = "",
    existing: r = [],
    seed: o = null,
    langBlock: m = "",
    coreBlock: c = "",
}) {
    const j =
            s === "char"
                ? `「${n}」这个角色本人`
                : s === "friend"
                  ? `我的朋友「${n || "（还没起名）"}」`
                  : `我自己（${n}）`,
        p = [
            ae(null),
            "",
            "【这次的任务】给" + j + "生成一份无畏契约的账号资料。",
            "",
        ];
    return (
        a &&
            p.push(
                "【我们真的聊到过的、跟游戏有关的话 —— 这一段优先级最高】",
                a,
                "",
                "**上面这些是既成事实，不是参考。**如果里面提到过段位、水平、主玩什么英雄、游戏 ID 怎么取，",
                "就**照那个来**，不要自己另编一个。跟你的直觉冲突时，以上面说过的话为准。",
                "",
            ),
        i && p.push("【人设资料】", i, ""),
        c && p.push(c, ""),
        m && p.push(m, ""),
        t && p.push("【其他相处片段（背景，优先级低于上面那段）】", t, ""),
        o &&
            (o.name || o.rank || o.note) &&
            p.push(
                "【我已经填好的部分 —— 这些不要改，只补空着的】",
                o.name ? `· 游戏 ID：${o.name}` : "",
                o.tag ? `· TAG：${o.tag}` : "",
                o.rank ? `· 段位：${o.rank}` : "",
                o.note ? `· 备注：${o.note}` : "",
                o.playstyle ? `· 打法：${o.playstyle}` : "",
                "",
            ),
        r.length &&
            p.push(
                "【这个人已经有的号 —— 新号要和它们区分开，别重名也别数据雷同】",
                ...r.map(
                    (h) => `· ${h.name}#${h.tag} · ${h.rank} · ${h.acs} ACS`,
                ),
                "",
            ),
        l && p.push("【我的要求 —— 和上面的记忆同等优先】" + l, ""),
        p.push(
            ln,
            "",
            "【怎么定数据】",
            "· 先想清楚**这是个什么号**（主号？小号？很久没打的老号？），再让段位和数据一起符合那个设定。",
            '· 段位、ACS、KD、爆头率要互相对得上 —— 除非上面那条"段位不等于真实水平"里的情况成立。',
            "· ID 的取法要像**这个人**会取的名字：从他的说话方式、性格、常用词里推，不要给一个通用的游戏 ID。",
            "· 常用英雄要符合这个人的性格和打法，不要随便挑三个。",
            s === "char"
                ? "· 这个号要像**他本人**会注册的号。他是主播，段位和数据应该拿得出手，但也不必是全服第一。"
                : "",
            "",
            "【只输出 JSON，不要任何解释】",
            '{"name":"游戏ID","tag":"四位内的TAG","rank":"段位（用中文全称，如 白银 3）","rr":0到100的整数,',
            ' "level":账号等级整数,"winrate":"胜率如 53%","acs":平均战斗分整数,"kd":"KD如 1.14",',
            ' "hs":"爆头率如 24%","mainAgents":["英雄id","英雄id"],"playstyle":"一句话打法特点","note":"一句话这个号的来历"}',
            "",
            "段位只能从这些里选：" + oe.join(" / "),
            "英雄 id 只能从这里选：" +
                Q.map((h) => `${h.id}(${h.zh})`).join(" / "),
        ),
        p.filter(Boolean).join(`
`)
    );
}
const es = 8;
function Xn({
    mapId: s,
    ally: n = [],
    enemy: i = [],
    vibe: a = "",
    personaBlock: t = "",
    memoryBlock: l = "",
    charName: r = "",
    meName: o = "",
    partyNames: m = [],
    langBlock: c = "",
    coreBlock: j = "",
}) {
    return [
        ae(s),
        "",
        ve({ partyNames: m, charName: r, meName: o }),
        "",
        t
            ? `【我方这位角色的人设资料 —— 他在麦里说的话必须像他本人】
` +
              t +
              `
`
            : "",
        j,
        c,
        l
            ? `【你们之间已经发生过的事】
` +
              l +
              `
`
            : "",
        "【双方名单已经定了 —— 名字和英雄不要改】",
        "我方：" +
            n
                .map(
                    (p) =>
                        `${p.name} · ${je(p.agent)}${p.isChar ? "←" + r : ""}${p.isMe ? "←我" : ""}`,
                )
                .join("　"),
        "对面：" + i.map((p) => `${p.name} · ${je(p.agent)}`).join("　"),
        a ? `【选人阶段的印象】${a}` : "",
        "",
        "【这次的任务】名单定了，现在定这一局怎么走：",
        "1. 我方上半场是进攻还是防守；",
        "2. 这一局的**走向**：谁是这局的关键人、哪几个回合是转折点、这局大概会打成什么样；",
        `3. 接下来 ${es} 个回合，每个回合给 2—3 个选项，**每个选项各自写好不同的结果**。`,
        "",
        "【选项怎么写】",
        "· 选项是**我这一回合要怎么打**：去哪、跟谁、交不交技能、要不要赌。",
        "· 三个选项之间要有真实的取舍 —— 不要一个明显最优、两个明显是坑。",
        "· 每个选项的结果不是只有输赢：可能赢了但我死了，可能输了但拿了两个人头留了枪。",
        "· 结果要有随机性，不要让「稳健」永远正确、「赌」永远错。",
        "",
        "【只输出 JSON，不要任何解释】",
        "{",
        ' "side":"attack 或 defense（我方上半场的身份）",',
        ' "arc":"这一局的走向，两三句",',
        ' "keyPlayer":"这局的关键人名字",',
        ' "turningPoints":[转折回合数字],',
        ' "rounds":[{',
        '   "round":1,"phase":"手枪局/eco/强起/full buy","premise":"这个回合开始时的局面，两三句",',
        '   "options":[{',
        '     "id":"a","label":"选项标题（十几个字）","detail":"这么打具体是干嘛",',
        '     "outcome":"选了之后实际打成什么样，四到六句，具体到人、到位置、到枪线",',
        '     "win":true,',
        '     "charMoment":"这个选项下 TA 的一个瞬间，一两句；没有就给空字符串",',
        '     "firstBlood":"拿到首杀的人名，没有就空","clutch":"打出残局的人名，没有就空",',
        '     "kda":[{"name":"谁","k":0,"d":0,"a":0}],',
        '     "partyVoice":[{"name":"","text":""}],"teamVoice":[{"name":"","text":""}],"allVoice":[]',
        "   }]",
        " }]",
        "}",
        "",
        "【每个选项都要把上面这些写满】",
        "这些内容会**直接当成实际发生的事**展示给玩家，不会再有一次生成。",
        "所以 outcome 不能写成概要，要写成成稿；三个频道按上面的频道规则填，不是每个频道都要有人说话。",
        "不同选项的 outcome / charMoment / 麦里的话 **必须真的不一样**，不能只改几个词。",
        "",
        "【KDA 怎么填 —— 两边都要有】",
        "· kda 里**必须同时包含我方和对面**这一回合有变化的人。只给我方的话，对面的数据永远是 0，记分板就是空的。",
        "· 数字要自洽：**我方死几个，对面就杀几个；对面死几个，我方就杀几个。**",
        "· 一个回合每边最多死 5 个，所以单边击杀总数不会超过 5。赢下回合的一方不一定团灭对面（可能是包爆了或时间到）。",
        "· 助攻只给真的参与了那个击杀的人，不要每个人都洒一个。",
    ].filter(Boolean).join(`
`);
}
function ea({
    mapId: s,
    live: n,
    chosen: i,
    personaBlock: a = "",
    charName: t = "",
    meName: l = "",
    partyNames: r = [],
    langBlock: o = "",
    coreBlock: m = "",
}) {
    var h, d;
    const c = (n.log || [])
            .slice(-6)
            .map(
                (b) =>
                    `第 ${b.round} 回合（${b.win ? "赢" : "输"}）：${b.chosenLabel} → ${String(b.narration || "").slice(0, 120)}`,
            ),
        j = (n.saidLog || [])
            .slice(-10)
            .map(
                (b) =>
                    `[${b.channel === "all" ? "全体" : b.channel === "party" ? "房间麦" : "队伍麦"}] ${b.name}：${b.text}`,
            ),
        p = !!i.custom;
    return [
        ae(s),
        "",
        ve({ partyNames: r, charName: t, meName: l }),
        "",
        a
            ? `【${t} 的人设资料 —— 他在麦里的每句话都必须像他本人】
${a}
`
            : "",
        m,
        o,
        `【当前比分】我方 ${n.score.ally} : ${n.score.enemy} 对面　（第 ${n.roundNo} 回合，我方${n.side === "attack" ? "进攻" : "防守"}）`,
        `【这局的走向】${n.arc || "（还没定）"}`,
        "",
        "【我方】" +
            (((h = n.roster) == null ? void 0 : h.ally) || [])
                .map(
                    (b) =>
                        `${b.name} · ${je(b.agent)}${b.isChar ? "←" + t : ""}${b.isMe ? "←我" : ""}`,
                )
                .join("　"),
        "【对面】" +
            (((d = n.roster) == null ? void 0 : d.enemy) || [])
                .map((b) => `${b.name} · ${je(b.agent)}`)
                .join("　"),
        "",
        c.length
            ? `【前面几个回合】
` +
              c.join(`
`) +
              `
`
            : "",
        j.length
            ? `【麦里说过的话 —— 这些会影响队友和对面对我的态度】
` +
              j.join(`
`) +
              `
`
            : "",
        p
            ? `【我这个回合自己想了个打法】${i.label}
这不是预设选项 —— 判断它在这张图这个局面下**可不可行**：
· 想法好 → 就让它成立，甚至打出奇效；
· 想法离谱（技能没有、地形不存在、经济买不起）→ 让它失败，并且说清楚为什么，别假装它成功了。`
            : `【我这个回合选了】${i.label} —— ${i.detail || ""}${
                  i.outcome
                      ? `
【原本计划的结果】${i.outcome}`
                      : ""
              }`,
        "",
        "【这次的任务】",
        '1. 把这个回合**实际打成什么样**写出来 —— 具体到人、到位置、到枪线，不要写成"我们赢了"这种空话；',
        `2. **单独写一条 ${t} 这个回合的瞬间**（charMoment）：他做了什么、有没有替我做什么、有没有因为我做的事有反应。`,
        "   这一条是这个模拟器存在的理由 —— 我玩这个就是为了和他一起打游戏的感觉。",
        "   但**不要每回合都编一个甜的**：他可能只是在报点、可能在骂路人、可能这回合根本没空管我。真实比甜更重要。",
        "   这一条允许为空字符串（他这回合确实没什么值得单写的）。",
        "3. 给出这个回合的击杀数据；",
        `4. 重算接下来 ${es} 个回合的情况和选项 —— 刚才发生的事和麦里说的话必须真的影响到它们；`,
        "5. 三个频道分别该有谁说话 —— 按上面的频道规则，不要每个频道都塞满。",
        "",
        "【只输出 JSON，不要任何解释】",
        "{",
        ' "narration":"这个回合的战况，四到六句",',
        ` "charMoment":"${t} 这回合的一个瞬间，一两句；没有就给空字符串",`,
        ' "win":true,',
        ' "firstBlood":"拿到首杀的人名，没有就空",',
        ' "clutch":"打出残局的人名，没有就空",',
        ' "kda":[{"name":"谁","k":0,"d":0,"a":0}],',
        ' "partyVoice":[{"name":"谁","text":"说了什么"}],',
        ' "teamVoice":[{"name":"谁","text":""}],',
        ' "allVoice":[{"name":"谁","text":""}],',
        ' "arc":"更新后的走向",',
        ' "rounds":[{"round":0,"phase":"","premise":"","options":[{"id":"a","label":"","detail":"","outcome":"","win":true,"kills":0,"deaths":0,"assists":0}]}]',
        "}",
        "",
        "kda 里只写这个回合有变化的人，名字必须和上面名单对得上。",
        "",
        "【KDA 怎么填 —— 两边都要有】",
        "· kda 里**必须同时包含我方和对面**这一回合有变化的人。只给我方的话，对面的数据永远是 0，记分板就是空的。",
        "· 数字要自洽：**我方死几个，对面就杀几个；对面死几个，我方就杀几个。**",
        "· 一个回合每边最多死 5 个，所以单边击杀总数不会超过 5。赢下回合的一方不一定团灭对面（可能是包爆了或时间到）。",
        "· 助攻只给真的参与了那个击杀的人，不要每个人都洒一个。",
        "partyVoice 里只能出现房间麦里的人：" +
            (r.join("、") || "（只有我）") +
            "。",
    ].filter(Boolean).join(`
`);
}
function sa({
    mapId: s,
    live: n,
    channel: i,
    text: a,
    meName: t,
    personaBlock: l = "",
    charName: r = "",
    partyNames: o = [],
    langBlock: m = "",
    coreBlock: c = "",
}) {
    var d, b;
    const j = (n.saidLog || [])
            .slice(-12)
            .map(
                ($) =>
                    `[${$.channel === "all" ? "全体" : $.channel === "party" ? "房间麦" : "队伍麦"}] ${$.name}：${$.text}`,
            ),
        p = i === "all" ? "全体频道" : i === "party" ? "房间麦" : "队伍麦",
        h =
            i === "party"
                ? [
                      `· 这是房间麦，**只有${o.join("、") || "我们几个"}听得见** —— 路人队友和对面都听不见。`,
                      `· 所以${r}在这儿可以说只想让我听见的话。这一条不要浪费。`,
                      "· teamVoice 和 allVoice 必须是空数组 —— 这句话他们根本没听见。",
                  ]
                : i === "all"
                  ? [
                        "· 这是全体频道，**对面看得见**。该回的人回我；我方也可能有人接话或者让我别打字了。",
                        "· 游戏里全体是打字的，所以回的话偏短、像扣字。",
                        "· 房间麦里的人可能会在房间麦里私下吐槽我刚才那句 —— 这种情况 partyVoice 才有内容。",
                    ]
                  : [
                        "· 这是队伍麦，我方 5 个人听得见（包括三个路人），对面听不见。allVoice 必须是空数组。",
                        "· 有外人在场，亲密的话不会在这儿说 —— 要说也是转到房间麦里说。",
                    ];
    return [
        ae(s),
        "",
        ve({ partyNames: o, charName: r, meName: t }),
        "",
        l
            ? `【${r} 的人设资料 —— 他开口就必须像他本人】
${l}
`
            : "",
        c,
        m,
        `【当前比分】我方 ${n.score.ally} : ${n.score.enemy} 对面　（第 ${n.roundNo} 回合）`,
        "【我方】" +
            (((d = n.roster) == null ? void 0 : d.ally) || [])
                .map(
                    ($) =>
                        `${$.name} · ${je($.agent)}${$.isChar ? "←" + r : ""}`,
                )
                .join("　"),
        "【对面】" +
            (((b = n.roster) == null ? void 0 : b.enemy) || [])
                .map(($) => `${$.name} · ${je($.agent)}`)
                .join("　"),
        j.length
            ? `
【刚才麦里的话】
` +
              j.join(`
`)
            : "",
        "",
        `【我刚在${p}说】${t}：${a}`,
        "",
        "【这次的任务】",
        ...h,
        `· ${r} 如果该开口就开口 —— 但不是每句话他都必须接。他接不接、怎么接，由他的人设和此刻的局面决定。`,
        "· 不是所有人都会回。一两个人回是正常的，有时候没人理我也是正常的。",
        "· 这句话如果会改变后面的打法（我指挥了一个战术、我把队友惹毛了、我让对面记住我了），就在 shift 里写清楚，并重写后续回合。",
        "",
        "【只输出 JSON，不要任何解释】",
        "{",
        ' "partyVoice":[{"name":"","text":""}],',
        ' "teamVoice":[{"name":"","text":""}],',
        ' "allVoice":[{"name":"","text":""}],',
        ' "shift":"这句话对后面对局的影响，一句话；没影响就空字符串",',
        ' "rounds":[]',
        "}",
        "",
        "rounds 只在确实需要改写后续回合时才填，不需要就给空数组。",
    ].filter(Boolean).join(`
`);
}
function na({
    personaBlock: s = "",
    memoryBlock: n = "",
    charName: i = "",
    meName: a = "我",
    charAcct: t = null,
    history: l = [],
    text: r = "",
    langBlock: o = "",
    coreBlock: m = "",
}) {
    return [
        ae(null),
        "",
        `【场景】你和${a}正在无畏契约的组队大厅里，准备一起开一局排位。你是${i}。`,
        s
            ? `
【你的人设资料 —— 你说的每句话都必须像你本人】
` + s
            : "",
        m,
        o,
        n
            ? `
【你们之间已经发生过的事】
` + n
            : "",
        t
            ? `
【你现在用的号】${t.name}#${t.tag} · ${t.rank} · ${t.acs} ACS`
            : `
【你现在还没进队】`,
        l.length
            ? `
【刚才聊了什么】
` +
              l.slice(-8).map((c) => `${c.who === "me" ? a : i}：${c.text}`)
                  .join(`
`)
            : "",
        `
【${a}刚说】${r}`,
        "",
        "【这次的任务】",
        "· 正常回她 —— 用你自己的说话方式，一到三条短消息，像在语音房里随口聊。",
        "· 同时判断：**这句话是不是在要求你换号或者改号？**",
        "  （比如让你开小号陪她打、让你换个位置、嫌你段位太高带不动她 —— 说法有无数种，看意思，不要只看字面。）",
        '  是 → action 填 "new_account"，并把她的要求归纳进 hint（要什么样的号）。',
        '  只是想改某个字段（比如改个 ID）→ action 填 "edit_account"，hint 写清楚改什么。',
        '  不是 → action 填 "none"，hint 留空。',
        '· **你可以不答应。**如果按你的人设这会儿不想开小号，那就 action 填 "none"，在 reply 里把不答应说出来。',
        "",
        "【只输出 JSON，不要任何解释】",
        '{"reply":["一条消息","可选的第二条"],"action":"none 或 new_account 或 edit_account","hint":""}',
    ].filter(Boolean).join(`
`);
}
function aa({ result: s, acs: n = 0, mvp: i = !1, rng: a = Math.random }) {
    const t =
        s === "win" ? 16 + Math.round(a() * 8) : -(13 + Math.round(a() * 8));
    let l = 0;
    return (
        n >= 300
            ? (l = s === "win" ? 6 : 5)
            : n >= 230
              ? (l = 3)
              : n < 140 && (l = -3),
        i && (l += 3),
        t + l
    );
}
function ia(s, n) {
    const i = oe.indexOf(s == null ? void 0 : s.rank);
    let a = i >= 0 ? i : oe.indexOf("黄金 1"),
        t = (Number(s == null ? void 0 : s.rr) || 0) + n,
        l = !1,
        r = !1;
    for (; t >= 100 && a < oe.length - 1;) ((t -= 100), (a += 1), (l = !0));
    for (; t < 0 && a > 0;) ((t += 100), (a -= 1), (r = !0));
    return (
        t >= 100 && (t = 100),
        t < 0 && (t = 0),
        {
            acct: { ...s, rank: oe[a], rr: t },
            promoted: l,
            demoted: r,
            delta: n,
            from: s == null ? void 0 : s.rank,
            to: oe[a],
        }
    );
}
function ta(s, n = "我", i = "TA") {
    var j, p, h;
    const a = (s || []).filter(Boolean);
    if (!a.length) return "";
    if (a.length === 1) return ha(a[0], n, i);
    const t = a.filter((d) => d.result === "win").length,
        l = [
            ...new Set(
                a.map((d) => {
                    var b;
                    return ((b = ue(d.map)) == null ? void 0 : b.name) || d.map;
                }),
            ),
        ],
        r = a.reduce((d, b) => {
            var $;
            return d + ((($ = b.myKda) == null ? void 0 : $.k) || 0);
        }, 0),
        o = a.reduce((d, b) => {
            var $;
            return d + ((($ = b.myKda) == null ? void 0 : $.d) || 0);
        }, 0),
        m = a.slice().sort((d, b) => {
            var $, L, D, K;
            return (
                ((($ = b.myKda) == null ? void 0 : $.k) || 0) -
                (((L = b.myKda) == null ? void 0 : L.d) || 0) -
                ((((D = d.myKda) == null ? void 0 : D.k) || 0) -
                    (((K = d.myKda) == null ? void 0 : K.d) || 0))
            );
        })[0],
        c = a.flatMap((d) => d.highlights || []).slice(0, 2);
    return [
        `${n} 和 ${i} 连着打了 ${a.length} 把无畏契约，${t} 胜 ${a.length - t} 负`,
        `（${l.slice(0, 3).join("、")}）`,
        `。${n} 一共 ${r} 杀 ${o} 死`,
        m
            ? `，打得最好的一把是 ${((j = ue(m.map)) == null ? void 0 : j.name) || m.map} ${(p = m.score) == null ? void 0 : p.ally}:${(h = m.score) == null ? void 0 : h.enemy}`
            : "",
        c.length ? `。${c.join("；")}` : "",
        "。",
    ].join("");
}
function la(s, n) {
    const i = Math.max(1, Math.round(Number(n) || 1));
    return (Number(s) || 0) >= i;
}
function ra({
    match: s,
    personaBlock: n = "",
    charName: i = "",
    meName: a = "",
    rr: t = null,
    partyNames: l = [],
    langBlock: r = "",
    coreBlock: o = "",
}) {
    var p, h;
    const m = ue(s.map),
        c = s.myKda ? `${s.myKda.k}/${s.myKda.d}/${s.myKda.a}` : "",
        j = Object.entries(s.kda || {}).find(([d]) => {
            var b;
            return (((b = s.roster) == null ? void 0 : b.ally) || []).some(
                ($) => $.name === d && $.isChar,
            );
        });
    return [
        ae(s.map),
        "",
        ve({ partyNames: l, charName: i, meName: a }),
        "",
        n
            ? `【你的人设资料 —— 你说的每句话都必须像你本人】
${n}
`
            : "",
        o,
        r,
        `【刚打完这一局】${m ? m.name : s.map} · ${s.result === "win" ? "赢了" : "输了"} ${s.score.ally}:${s.score.enemy}`,
        `【${a}】用${((p = _(s.myAgent)) == null ? void 0 : p.zh) || s.myAgent}，${c}${s.mvp === s.myName ? "，本场 MVP" : ""}`,
        j ? `【你自己】${j[1].k}/${j[1].d}/${j[1].a}` : "",
        t
            ? `【${a} 的段位】${t.delta >= 0 ? "+" : ""}${t.delta} RR${t.promoted ? `，升到 ${t.to}` : t.demoted ? `，掉到 ${t.to}` : ""}`
            : "",
        (h = s.highlights) != null && h.length
            ? `【这局印象最深的】${s.highlights.join("；")}`
            : "",
        "",
        "【这次的任务】结算界面还开着，你们还在房间麦里。说两三句。",
        "· 说的是**这一局真实发生过的事** —— 上面写着的那些。不要说一段放之四海皆准的赛后感言。",
        `· 赢了怎么说、输了怎么说、${a}打得好还是打得烂你怎么说，全部由你的人设决定。`,
        "  嘴硬的人不会突然夸；话少的人不会突然说一段。",
        "· 这是房间麦，没有外人。",
        '· 一句话说完就结束，不要给每句都缀一个"证明我是那种人"的尾巴。',
        "",
        '【只输出 JSON】{"lines":["第一句","第二句"]}',
    ].filter(Boolean).join(`
`);
}
function ca(s) {
    const n = Number(s == null ? void 0 : s.ally) || 0,
        i = Number(s == null ? void 0 : s.enemy) || 0,
        a = Math.max(n, i),
        t = Math.min(n, i),
        l = () => (n > i ? "win" : "loss");
    return (a >= 13 && t <= 11) || (a >= 14 && a - t >= 2) ? l() : null;
}
function nn(s, n) {
    const i = (t) => (t === "attack" ? "defense" : "attack"),
        a = Number(n) || 1;
    return a <= 12 ? s : a <= 24 ? i(s) : (a - 25) % 2 === 0 ? s : i(s);
}
function oa(s) {
    return Number(s) === 13;
}
function ua(s, n, i = []) {
    const a = new Set(i.map((l) => l.name)),
        t = { ...(s || {}) };
    for (const l of n || []) {
        const r = l == null ? void 0 : l.name;
        if (!r || !a.has(r)) continue;
        const o = t[r] || { k: 0, d: 0, a: 0 };
        t[r] = {
            k: o.k + (Number(l.k) || 0),
            d: o.d + (Number(l.d) || 0),
            a: o.a + (Number(l.a) || 0),
        };
    }
    return t;
}
function We(s, n) {
    const i = Math.max(1, Number(n) || 1),
        a = Number(s == null ? void 0 : s.k) || 0,
        t = Number(s == null ? void 0 : s.a) || 0;
    return Math.round((a * 210 + t * 55) / i);
}
function da({ result: s, score: n, myKda: i, rounds: a, withChar: t, mvp: l }) {
    const r = [],
        o = (d, b) => {
            b && r.push({ label: d, value: b });
        };
    o(s === "win" ? "拿下这局" : "打满一局", s === "win" ? 100 : 30);
    const m = Number(i == null ? void 0 : i.k) || 0,
        c = Number(i == null ? void 0 : i.d) || 0,
        j = Number(i == null ? void 0 : i.a) || 0;
    (o(`击杀 ${m}`, m * 5), o(`助攻 ${j}`, j * 2));
    const p = We(i, a);
    return (
        p >= 300
            ? o(`ACS ${p} · carry`, 60)
            : p >= 230 && o(`ACS ${p} · 打得不错`, 30),
        c === 0 && a >= 5 && o("一整局没死", 80),
        l && o("本场 MVP", 50),
        t && o("和 TA 一起打的", 40),
        a > 24 && o("打进加时", 40),
        { total: r.reduce((d, b) => d + b.value, 0), items: r }
    );
}
function ma(s, n = "") {
    return {
        owner: s,
        name: n,
        tag: "",
        rank: "黄金 1",
        rr: 0,
        level: 1,
        server: Z,
        winrate: "",
        acs: 0,
        kd: "",
        hs: "",
        mainAgents: [],
        playstyle: "",
        note: "",
        real: !1,
        playedMatches: 0,
    };
}
function _s(s, n, i = "") {
    const a = ma(n, i);
    if (!s || typeof s != "object") return a;
    const t = Array.isArray(s.mainAgents)
        ? s.mainAgents
              .map((l) => String(l || "").toLowerCase())
              .filter((l) => _(l))
              .slice(0, 3)
        : [];
    return {
        ...a,
        name: String(s.name || i || "").slice(0, 24),
        tag: String(s.tag || "")
            .replace(/[^\w]/g, "")
            .slice(0, 5),
        rank: oe.includes(s.rank)
            ? s.rank
            : String(s.rank || a.rank).slice(0, 8),
        rr: Math.max(0, Math.min(100, Math.round(Number(s.rr) || 0))),
        level: Math.max(1, Math.round(Number(s.level) || 1)),
        winrate: String(s.winrate || "").slice(0, 8),
        acs: Math.max(0, Math.round(Number(s.acs) || 0)),
        kd: String(s.kd || "").slice(0, 8),
        hs: String(s.hs || "").slice(0, 8),
        mainAgents: t,
        playstyle: String(s.playstyle || "").slice(0, 60),
        note: String(s.note || "").slice(0, 80),
        server: Zn.includes(s.server) ? s.server : a.server,
    };
}
function ha(s, n = "我", i = "TA") {
    var m, c, j, p, h;
    if (!s) return "";
    const a = ue(s.map),
        t = `${n} 和 ${i} 在 ${a ? a.name : s.map} 打了一局无畏契约，${s.result === "win" ? "赢了" : "输了"} ${((m = s.score) == null ? void 0 : m.ally) ?? 0}:${((c = s.score) == null ? void 0 : c.enemy) ?? 0}`,
        l = s.myKda
            ? `。${n} 用${((j = _(s.myAgent)) == null ? void 0 : j.zh) || s.myAgent || "?"}，${s.myKda.k}/${s.myKda.d}/${s.myKda.a}`
            : "",
        r =
            (p = s.charMoments) != null && p.length
                ? `。${i}：${s.charMoments.slice(0, 2).join("；")}`
                : "",
        o =
            (h = s.highlights) != null && h.length
                ? `。${s.highlights.slice(0, 2).join("；")}`
                : "";
    return t + l + r + o + "。";
}
function xa(s = [], n = 3) {
    return (s || [])
        .map((a) => {
            let l = (Number(a.roundKills) || 0) * 2;
            return (
                a.pistol && (l += 3),
                a.clutch && (l += 5),
                a.turning && (l += 4),
                { l: a, weight: l }
            );
        })
        .sort((a, t) => t.weight - a.weight)
        .slice(0, n)
        .filter((a) => a.weight > 0)
        .map(
            (a) =>
                `第 ${a.l.round} 回合${a.l.chosenLabel ? "「" + a.l.chosenLabel + "」" : ""}${a.l.win ? "拿下" : "没守住"}`,
        );
}
function ja({
    mapId: s,
    allySlots: n = [],
    myAgent: i,
    personaBlock: a = "",
    charName: t = "",
    meName: l = "",
    partyNames: r = [],
    langBlock: o = "",
    coreBlock: m = "",
}) {
    var c;
    return [
        ae(s),
        "",
        ve({ partyNames: r, charName: t, meName: l }),
        "",
        a
            ? `【${t} 的人设资料 —— 他在麦里说的每句话都必须像他本人】
${a}
`
            : "",
        m,
        o,
        "【已经确定的我方成员 —— 名字和英雄不要改】",
        ...n.map((j) => {
            var p;
            return `· ${j.name}${j.agent ? `（${((p = _(j.agent)) == null ? void 0 : p.zh) || j.agent}）` : "（还没选）"}${j.isChar ? ` ←${t} 本人` : ""}${j.isMe ? " ←我" : ""}`;
        }),
        i
            ? `
【我刚选了】${((c = _(i)) == null ? void 0 : c.zh) || i}`
            : "",
        "",
        "【这次的任务】这是选人阶段，还没进对局。",
        "1. 补齐我方剩下的**路人队友**（凑满 5 人）。他们是陌生人，会有自己的脾气：",
        '   有人秒锁决斗者、有人一直不选、有人嘴上说"我随便"然后抢了位置。',
        "   看看我方阵容缺什么（控场？守卫？），让他们的选择**合理但不完美** —— 真实的路人队不会正好凑出教科书阵容。",
        "2. 补齐对面完整的 5 个人（名字 + 英雄）。",
        "3. 写这段选人阶段里说的话：",
        '   · 队伍麦：路人之间为位置的拉扯、报位置、"谁补控场"。这是这一段的主要声音。',
        `   · 房间麦：${t} 跟我说的话 —— 只有我们几个听得见。他可能吐槽路人、可能问我玩什么、可能什么都不说。`,
        "   · 全体：选人阶段通常没人在全体说话，除非对面先挑衅。大多数时候应该是空数组。",
        "4. 给这局定个基调（vibe）：这支队看起来靠不靠谱、气氛如何。一句话。",
        "",
        "【只输出 JSON，不要任何解释】",
        "{",
        ' "allies":[{"name":"路人名字","agent":"英雄id","note":"一句话这人什么样"}],',
        ' "enemy":[{"name":"","agent":"英雄id","note":""}],',
        ' "partyVoice":[{"name":"","text":""}],',
        ' "teamVoice":[{"name":"","text":""}],',
        ' "allVoice":[{"name":"","text":""}],',
        ' "vibe":"这支队看起来怎么样，一句话"',
        "}",
        "",
        "allies 里**只写要补的路人**，已经确定的成员不要重复写进去。",
        "英雄 id 只能从这里选：" + Q.map((j) => j.id).join(" / "),
    ].filter(Boolean).join(`
`);
}
const Ks = 75,
    pa = ["duelist", "initiator", "controller", "sentinel"],
    Hs = {
        cn: [
            "Nightfall",
            "MiaoWu",
            "Zhihen",
            "LanTing",
            "Kuro",
            "BaiYe",
            "QingZhou",
            "XiaoMan",
            "Yuchen",
            "Fenglin",
        ],
        kr: [
            "Jinwoo",
            "Haneul",
            "Seorin",
            "Minjae",
            "Dohyun",
            "Yerin",
            "Chanwoo",
            "Sooyoung",
            "Taemin",
            "Narae",
        ],
        jp: [
            "Sora",
            "Kaede",
            "Ryuji",
            "Hinata",
            "Tsukasa",
            "Ayame",
            "Renji",
            "Mizuki",
            "Haruto",
            "Nanase",
        ],
        na: [
            "Vex",
            "Slate",
            "Duskk",
            "Ryder",
            "Nova",
            "Crank",
            "Fable",
            "Zeph",
            "Moss",
            "Quill",
        ],
        eu: [
            "Milo",
            "Aksel",
            "Nuvo",
            "Bram",
            "Esco",
            "Tavi",
            "Ronne",
            "Luka",
            "Pike",
            "Sable",
        ],
        ap: [
            "Rin",
            "Zyn",
            "Aki",
            "Bimo",
            "Krit",
            "Nael",
            "Tavo",
            "Juno",
            "Peng",
            "Sai",
        ],
        hk: [
            "KaiChun",
            "Siuming",
            "HoYin",
            "Mango",
            "WingC",
            "Tszho",
            "Lokman",
            "Chunhei",
            "Yatlong",
            "Poyan",
        ],
        tw: [
            "阿丹",
            "小魚",
            "Yuhao",
            "木木",
            "Shin",
            "柚子",
            "Kai",
            "阿澤",
            "Nono",
            "小賴",
        ],
    };
function ba(s, n, i = Math.random) {
    const a = Hs[s] || Hs.cn,
        t = a.filter((m) => !n.has(m)),
        l = t.length
            ? t[Math.floor(i() * t.length)]
            : a[Math.floor(i() * a.length)];
    let r = l,
        o = 2;
    for (; n.has(r);) ((r = `${l}${o}`), o++);
    return (n.add(r), r);
}
function fa(s, n = Math.random) {
    const i = an([...s]),
        a = (i.length ? en(i[0]) : Q).filter((l) => !s.has(l.id)),
        t = (a.length ? a : Q)[Math.floor(n() * (a.length || Q.length))];
    return (s.add(t.id), t.id);
}
function va({
    ally: s = [],
    enemy: n = [],
    serverId: i = Z,
    size: a = 5,
    rng: t = Math.random,
} = {}) {
    const l = new Set(
            [...s, ...n]
                .map((o) => (o == null ? void 0 : o.name))
                .filter(Boolean),
        ),
        r = (o) => {
            const m = o.filter(Boolean).slice(0, a),
                c = new Set(
                    m
                        .map((j) => (j == null ? void 0 : j.agent))
                        .filter(Boolean),
                );
            for (; m.length < a;)
                m.push({
                    name: ba(i, l, t),
                    agent: fa(c, t),
                    note: "",
                    filler: !0,
                });
            return m;
        };
    return { ally: r(s), enemy: r(n) };
}
function an(s = []) {
    const n = new Set(
        s
            .map((i) => {
                var a;
                return (a = _(i)) == null ? void 0 : a.role;
            })
            .filter(Boolean),
    );
    return pa.filter((i) => !n.has(i));
}
function ga({
    mapId: s,
    live: n,
    batchRounds: i = es,
    personaBlock: a = "",
    charName: t = "",
    meName: l = "",
    partyNames: r = [],
    langBlock: o = "",
    coreBlock: m = "",
}) {
    var p, h;
    const c = (n.log || [])
            .slice(-10)
            .map(
                (d) =>
                    `第 ${d.round} 回合（${d.win ? "赢" : "输"}）：${d.chosenLabel}${d.custom ? "（自己想的打法）" : ""} → ${String(d.narration || "").slice(0, 100)}`,
            ),
        j = (n.saidLog || [])
            .slice(-14)
            .map(
                (d) =>
                    `[${d.channel === "all" ? "全体" : d.channel === "party" ? "房间麦" : "队伍麦"}] ${d.name}：${d.text}`,
            );
    return [
        ae(s),
        "",
        ve({ partyNames: r, charName: t, meName: l }),
        "",
        a
            ? `【${t} 的人设资料 —— 他在麦里说的每句话都必须像他本人】
${a}
`
            : "",
        m,
        o,
        `【当前比分】我方 ${n.score.ally} : ${n.score.enemy} 对面　（下一个是第 ${n.roundNo} 回合，我方${n.side === "attack" ? "进攻" : "防守"}）`,
        `【这局的走向】${n.arc || "（还没定）"}`,
        "",
        "【我方】" +
            (((p = n.roster) == null ? void 0 : p.ally) || [])
                .map(
                    (d) =>
                        `${d.name} · ${je(d.agent)}${d.isChar ? "←" + t : ""}${d.isMe ? "←我" : ""}`,
                )
                .join("　"),
        "【对面】" +
            (((h = n.roster) == null ? void 0 : h.enemy) || [])
                .map((d) => `${d.name} · ${je(d.agent)}`)
                .join("　"),
        "",
        c.length
            ? `【已经打过的回合】
` +
              c.join(`
`) +
              `
`
            : "",
        j.length
            ? `【麦里说过的话 —— 这些会影响队友和对面对我的态度】
` +
              j.join(`
`) +
              `
`
            : "",
        `【这次的任务】接着往下排第 ${n.roundNo} 到第 ${n.roundNo + i - 1} 回合。`,
        "· 上面发生过的事和说过的话**必须真的影响到**这几个回合：连败了经济会崩、",
        "  在全体频道挑衅过对面会被针对、跟队友吵过架队伍会散、TA 那边的态度也会变。",
        "· 顺手更新一下这局的走向（arc）。",
        '· 比分快到 13 了就把节奏收紧，不要还在写"漫长的拉锯"。',
        "",
        "【只输出 JSON，不要任何解释】",
        "{",
        ' "arc":"更新后的走向",',
        ' "rounds":[{',
        '   "round":' +
            n.roundNo +
            ',"phase":"eco/强起/full buy","premise":"这个回合开始时的局面，两三句",',
        '   "options":[{',
        '     "id":"a","label":"选项标题","detail":"这么打具体是干嘛",',
        '     "outcome":"选了之后实际打成什么样，四到六句","win":true,',
        '     "charMoment":"这个选项下 TA 的一个瞬间，一两句；没有就空字符串",',
        '     "firstBlood":"","clutch":"",',
        '     "kda":[{"name":"谁","k":0,"d":0,"a":0}],',
        '     "partyVoice":[{"name":"","text":""}],"teamVoice":[{"name":"","text":""}],"allVoice":[]',
        "   }]",
        " }]",
        "}",
        "",
        "【每个选项都要把上面这些写满】",
        "这些内容会**直接当成实际发生的事**展示给玩家，不会再有一次生成。",
        "outcome 要写成成稿不是概要；不同选项之间必须真的不一样。",
        "",
        "【KDA 怎么填 —— 两边都要有】",
        "· kda 里**必须同时包含我方和对面**这一回合有变化的人。只给我方的话，对面的数据永远是 0，记分板就是空的。",
        "· 数字要自洽：**我方死几个，对面就杀几个；对面死几个，我方就杀几个。**",
        "· 一个回合每边最多死 5 个，所以单边击杀总数不会超过 5。赢下回合的一方不一定团灭对面（可能是包爆了或时间到）。",
        "· 助攻只给真的参与了那个击杀的人，不要每个人都洒一个。",
    ].filter(Boolean).join(`
`);
}
function Gs(s, n, i = "") {
    var j, p;
    const a = !!n.win,
        t = (s.roundNo || 1) + 1,
        l = (((j = s.roster) == null ? void 0 : j.ally) || []).concat(
            ((p = s.roster) == null ? void 0 : p.enemy) || [],
        ),
        r = Array.isArray(n.kda) ? n.kda : [],
        o = ua(s.kda, r, l),
        m = r.find((h) => h.name === s.myName) || {},
        c = [
            ...(n.partyVoice || []).map((h) => ({ ...h, channel: "party" })),
            ...(n.teamVoice || []).map((h) => ({ ...h, channel: "team" })),
            ...(n.allVoice || []).map((h) => ({ ...h, channel: "all" })),
        ]
            .map((h) => ({
                channel: h.channel,
                name: String(h.name || "?"),
                text: String(h.text || ""),
                isChar: !!i && h.name === i,
                round: s.roundNo,
                phase: "post",
                at: Date.now(),
            }))
            .filter((h) => h.text);
    return {
        ...s,
        roundNo: t,
        side: nn(s.startSide, t),
        score: {
            ally: s.score.ally + (a ? 1 : 0),
            enemy: s.score.enemy + (a ? 0 : 1),
        },
        kda: o,
        log: [
            ...(s.log || []),
            {
                round: s.roundNo,
                chosenLabel: n.label,
                custom: !!n.custom,
                narration: String(n.outcome || ""),
                charMoment: String(n.charMoment || ""),
                firstBlood: String(n.firstBlood || ""),
                clutch: String(n.clutch || ""),
                win: a,
                roundKills: Number(m.k) || 0,
                pistol: s.roundNo === 1 || s.roundNo === 13,
                turning: (s.turningPoints || []).includes(s.roundNo),
            },
        ],
        saidLog: [...(s.saidLog || []), ...c],
    };
}
function tn(s) {
    return s
        ? (s.plan || []).filter((n) => Number(n.round) >= s.roundNo).length
        : 0;
}
function ya({
    meName: s,
    charName: n,
    friends: i = [],
    personaBlock: a = "",
    memoryHits: t = "",
    memoryBlock: l = "",
    hint: r = "",
    seeds: o = {},
    langBlock: m = "",
    coreBlock: c = "",
}) {
    const j = [
            `· me —— 我（${s}）`,
            n ? `· char —— ${n}` : "",
            ...i.map(
                (h, d) =>
                    `· friend${d} —— 我的朋友${h != null && h.name ? `「${h.name}」` : "（还没起名，你来取）"}${h != null && h.note ? `：${h.note}` : ""}`,
            ),
        ].filter(Boolean),
        p = Object.entries(o || {}).flatMap(([h, d]) => {
            if (!d) return [];
            const b = [
                d.name && `ID ${d.name}`,
                d.rank && `段位 ${d.rank}`,
                d.note && `备注 ${d.note}`,
            ].filter(Boolean);
            return b.length ? [`· ${h}：${b.join("，")}`] : [];
        });
    return [
        ae(null),
        "",
        "【这次的任务】一次性给下面这几个人各生成一份无畏契约的账号资料：",
        ...j,
        "",
        t
            ? [
                  "【我们真的聊到过的、跟游戏有关的话 —— 这一段优先级最高】",
                  t,
                  "",
                  "**上面这些是既成事实。**提到过谁什么段位、什么水平、主玩什么，就照那个来，不要自己另编。",
                  "",
              ].join(`
`)
            : "",
        a
            ? `【${n} 的人设资料 —— 他的号要像他本人会注册的号】
${a}
`
            : "",
        c,
        m,
        l
            ? `【其他相处片段（背景，优先级低于上面那段）】
${l}
`
            : "",
        p.length
            ? `【我已经填好的部分 —— 不要改，只补空着的】
${p.join(`
`)}
`
            : "",
        r
            ? `【我的要求】${r}
`
            : "",
        ln,
        "",
        "【怎么定数据】",
        "· **这几个人是一起排位的**，所以段位不能差太远 —— 差三个大段以上根本排不到一起。",
        "  但也不必一样：有人带、有人被带，是正常的。上面记忆里说过谁什么段位的，以那个为锚，其他人围着它排。",
        "· ID 的取法要像各自那个人会取的名字，不要三个通用游戏 ID。",
        "· 常用英雄要符合各自的性格和打法，不要三个人都主玩同一个。",
        n ? `· ${n} 的号要从人设资料和你们的相处里推。` : "",
        "",
        "【只输出 JSON，不要任何解释】",
        '{"accounts":{"me":{…},"char":{…},"friend0":{…}}}',
        "每个账号的字段：",
        '{"name":"游戏ID","tag":"四位内的TAG","rank":"段位（中文全称）","rr":0到100的整数,',
        ' "level":账号等级整数,"winrate":"胜率如 53%","acs":平均战斗分整数,"kd":"KD如 1.14",',
        ' "hs":"爆头率如 24%","mainAgents":["英雄id","英雄id"],"playstyle":"一句话打法特点","note":"一句话这个号的来历"}',
        "",
        "段位只能从这些里选：" + oe.join(" / "),
        "英雄 id 只能从这里选：" + Q.map((h) => `${h.id}(${h.zh})`).join(" / "),
        "只输出上面点名的那几个 key，不要多给。",
    ].filter(Boolean).join(`
`);
}
const Na = [
    ...hs,
    qs,
    "段位",
    "上分",
    "掉分",
    "排位",
    "定级",
    "打游戏",
    "开黑",
    "五排",
    "双排",
    "单排",
    "无畏契约",
    "瓦罗兰特",
    "valorant",
    "VALORANT",
    "Valorant",
    "小号",
    "大号",
    "炸鱼",
    "代打",
    "借号",
    "游戏id",
    "游戏ID",
    "游戏名",
    "爆头",
    "acs",
    "ACS",
    "kd",
    "KD",
    "主玩",
    "本命",
    ...Q.map((s) => s.zh),
    ...ms.map((s) => s.name),
];
function ka(s, n = 18) {
    const i = Array.isArray(s) ? s : [],
        a = [],
        t = [];
    for (const r of i) {
        const o = String((r == null ? void 0 : r.line) || "");
        o && (Na.some((m) => o.includes(m)) ? a : t).push(r);
    }
    const l = Math.max(0, n - a.length);
    return {
        hits: a,
        context: l ? t.slice(-l) : [],
        text: [
            ...a.map((r) => `· ${Pe(r.at)}${r.line}`),
            ...(l ? t.slice(-l).map((r) => `· ${Pe(r.at)}${r.line}`) : []),
        ]
            .join(
                `
`,
            )
            .slice(0, 3e3),
        hitText: a
            .map((r) => `· ${Pe(r.at)}${r.line}`)
            .join(
                `
`,
            )
            .slice(0, 2e3),
    };
}
const ln = [
    "【段位不等于这个人的真实水平】",
    "· **开小号**：真实水平很高，但号的段位很低 —— 这种号的特征是段位低、但 ACS / KD / 爆头率明显超出该段位。",
    "· **炸鱼**：高手拿低段号打低分局，数据会离谱地好看。",
    "· **借号 / 代打 / 上过分**：段位和这个人现在的实力对不上。",
    "· **纯粹打得多但不强**：时长很高、等级很高，段位却一般，数据平庸。",
    "· 反过来也有：水平其实不错但心态差、只敢单排，段位一直卡着上不去。",
    "所以**不要从段位倒推数据、也不要从数据倒推段位**，要先想清楚这是个什么号，再让两边都符合那个设定。",
].join(`
`);
function rs(s, n, i) {
    const a = Number(i) || 1,
        t = Array.isArray(n) ? n.filter(Boolean) : [],
        l = t.filter((c) => Number(c.round) >= a),
        r =
            l.length === 0 && t.length > 0
                ? t.map((c, j) => ({ ...c, round: a + j }))
                : l,
        o = (s || []).filter((c) => Number(c.round) >= a),
        m = new Map(o.map((c) => [Number(c.round), c]));
    for (const c of r) m.set(Number(c.round), c);
    return [...m.values()].sort((c, j) => Number(c.round) - Number(j.round));
}
function $a({
    personaBlock: s = "",
    memoryHits: n = "",
    recentChat: i = [],
    charName: a = "",
    meName: t = "",
    myAcct: l = null,
    nowText: r = "",
    langBlock: o = "",
    coreBlock: m = "",
}) {
    const c = (i || [])
        .slice(-14)
        .filter((j) => String(j.text || "").trim())
        .map(
            (j) =>
                `${Pe(j.at)}${j.who === "me" ? t : a}：${String(j.text || "").slice(0, 120)}`,
        );
    return [
        ae(null),
        "",
        `【场景】${t} 在无畏契约里给你发了一张组队邀请，你手机上弹出来了。你是 ${a}。`,
        "",
        s
            ? `【你的人设资料】
${s}
`
            : "",
        m,
        o,
        c.length
            ? [
                  "【你们刚才在聊什么 —— 这一段决定你现在是什么心情，优先级最高】",
                  ...c,
                  "",
              ].join(`
`)
            : `【你们最近没怎么说话。】
`,
        n
            ? `【你们聊到过的、跟游戏有关的话】
${n}
`
            : "",
        l
            ? `【她用的号】${l.name}#${l.tag} · ${l.rank}${l.playstyle ? ` · ${l.playstyle}` : ""}
`
            : "",
        r
            ? `【现在】${r}
`
            : "",
        "【这次的任务】决定你接不接这个邀请，并回她一两句。",
        "",
        "· **你可以拒绝。**这不是走过场 —— 看你此刻真实的状态：",
        "  刚吵完架、正在忙、这个点该睡了、今天已经打过很多把、心情不好，都是真的会拒绝的理由。",
        "· 也可以**答应但带着情绪**：嘴上嫌弃还是去了、答应了但先说清楚只打一把。",
        "· 反方向同样成立：**不要为了显得有脾气而故意拒绝。**",
        "  如果刚才聊得好好的、她难得主动找你玩，那就是该答应的时候。",
        "· 回的话就是你会打字发出去的那一两句，不要写旁白、不要解释你的决定。",
        '· 一句话说完就结束，不要给它缀一个"证明我是那种人"的尾巴。',
        "",
        "【只输出 JSON，不要任何解释】",
        '{"accept":true,"reply":["第一句","可选的第二句"],"reason":"一句话你为什么这么决定（给界面看的，不是说给她听的）"}',
    ].filter(Boolean).join(`
`);
}
const Js = Rn(Tn, "Valorant"),
    Aa = ["duelist", "initiator", "controller", "sentinel"];
function Sa(s) {
    var i;
    if (!s) return "";
    const n = [`名字：${Vn(s)}`];
    return (
        s.age && n.push(`年龄：${s.age}`),
        s.gender && n.push(`性别：${s.gender}`),
        s.signature && n.push(`签名：${s.signature}`),
        s.persona &&
            n.push(`人设正文：
${String(s.persona).slice(0, 1800)}`),
        (i = s.relationStage) != null &&
            i.summary &&
            n.push(`关系阶段：${s.relationStage.summary}`),
        n.join(`
`)
    );
}
function Ca(s, n) {
    try {
        const i = Dn(n, s) || [],
            a = ka(i, 18);
        return {
            hits: a.hitText,
            context: a.context
                .map((t) => `· ${Pe(t.at)}${t.line}`)
                .join(
                    `
`,
                )
                .slice(0, 1200),
        };
    } catch {
        return { hits: "", context: "" };
    }
}
function Ze({ value: s, onChange: n, placeholder: i, rows: a = 3 }) {
    return e.jsx("textarea", {
        className: "val-textarea",
        rows: a,
        value: s || "",
        onChange: (t) => n(t.target.value),
        placeholder: i,
    });
}
function wa({ items: s, value: n, onChange: i }) {
    return e.jsx("div", {
        className: "val-seg",
        children: s.map(([a, t]) =>
            e.jsx(
                "button",
                {
                    className: n === a ? "on" : "",
                    onClick: () => i(a),
                    children: t,
                },
                a,
            ),
        ),
    });
}
function Ba({ open: s, acct: n, onClose: i, onSave: a, chars: t = [] }) {
    const [l, r] = y.useState(null);
    if (
        (y.useEffect(() => {
            r(n ? { ...n } : null);
        }, [n, s]),
        !l)
    )
        return null;
    const o = (c, j) => r((p) => ({ ...p, [c]: j })),
        m = (c) =>
            r((j) => {
                const p = j.mainAgents || [];
                return {
                    ...j,
                    mainAgents: p.includes(c)
                        ? p.filter((h) => h !== c)
                        : [...p, c].slice(0, 3),
                };
            });
    return e.jsx(En, {
        open: s,
        onClose: i,
        title: "账号资料",
        children: e.jsxs("div", {
            className: "px-4 pb-6",
            children: [
                e.jsx(xe, {
                    header: "身份",
                    children: e.jsxs("div", {
                        className: "val-form-row",
                        children: [
                            e.jsx(he, {
                                value: l.name,
                                onChange: (c) => o("name", c),
                                placeholder: "游戏 ID",
                            }),
                            e.jsx(he, {
                                value: l.tag,
                                onChange: (c) => o("tag", c),
                                placeholder: "TAG",
                            }),
                        ],
                    }),
                }),
                e.jsx(xe, {
                    header: "大区",
                    footer: "号属于哪个区。改了之后它只会在那个区的队伍里出现。",
                    children: e.jsx("div", {
                        className: "val-chip-wrap",
                        children: we.map((c) =>
                            e.jsx(
                                "button",
                                {
                                    className: `val-chip${(l.server || Z) === c.id ? " on" : ""}`,
                                    onClick: () => o("server", c.id),
                                    children: c.label,
                                },
                                c.id,
                            ),
                        ),
                    }),
                }),
                e.jsx(xe, {
                    header: "段位",
                    children: e.jsx("div", {
                        className: "val-chip-wrap",
                        children: oe.map((c) =>
                            e.jsx(
                                "button",
                                {
                                    className: `val-chip${l.rank === c ? " on" : ""}`,
                                    onClick: () => o("rank", c),
                                    children: c,
                                },
                                c,
                            ),
                        ),
                    }),
                }),
                e.jsx(xe, {
                    header: "数据",
                    footer: "AI 生成的只是起点 —— 这里全都能自己改。",
                    children: e.jsxs("div", {
                        className: "val-form-grid",
                        children: [
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "RR" }),
                                    e.jsx(he, {
                                        value: String(l.rr ?? ""),
                                        onChange: (c) =>
                                            o("rr", Number(c) || 0),
                                        placeholder: "0",
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "等级" }),
                                    e.jsx(he, {
                                        value: String(l.level ?? ""),
                                        onChange: (c) =>
                                            o("level", Number(c) || 0),
                                        placeholder: "1",
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "胜率" }),
                                    e.jsx(he, {
                                        value: l.winrate,
                                        onChange: (c) => o("winrate", c),
                                        placeholder: "53%",
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "ACS" }),
                                    e.jsx(he, {
                                        value: String(l.acs ?? ""),
                                        onChange: (c) =>
                                            o("acs", Number(c) || 0),
                                        placeholder: "230",
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "K/D" }),
                                    e.jsx(he, {
                                        value: l.kd,
                                        onChange: (c) => o("kd", c),
                                        placeholder: "1.14",
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "爆头率" }),
                                    e.jsx(he, {
                                        value: l.hs,
                                        onChange: (c) => o("hs", c),
                                        placeholder: "24%",
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                e.jsx(xe, {
                    header: "常用英雄",
                    footer: "最多三个。",
                    children: e.jsx("div", {
                        className: "val-chip-wrap",
                        children: Q.map((c) =>
                            e.jsx(
                                "button",
                                {
                                    className: `val-chip${(l.mainAgents || []).includes(c.id) ? " on" : ""}`,
                                    onClick: () => m(c.id),
                                    children: c.zh,
                                },
                                c.id,
                            ),
                        ),
                    }),
                }),
                e.jsx(xe, {
                    header: "绑定",
                    footer: "绑定了角色的号只会在那个角色的队伍里出现。选「不绑定」就是通用的。",
                    children: e.jsxs("div", {
                        className: "val-chip-wrap",
                        children: [
                            e.jsx("button", {
                                className: `val-chip${l.charId ? "" : " on"}`,
                                onClick: () => o("charId", null),
                                children: "不绑定",
                            }),
                            t.map((c) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `val-chip${l.charId === c.id ? " on" : ""}`,
                                        onClick: () => o("charId", c.id),
                                        children: Je(c),
                                    },
                                    c.id,
                                ),
                            ),
                        ],
                    }),
                }),
                e.jsxs(xe, {
                    header: "备注",
                    footer: "这两栏能写长，不会被截。",
                    children: [
                        e.jsxs("div", {
                            className: "val-form-block",
                            children: [
                                e.jsx("label", { children: "打法特点" }),
                                e.jsx(Ze, {
                                    value: l.playstyle,
                                    onChange: (c) => o("playstyle", c),
                                    rows: 2,
                                    placeholder: "擅长什么、怕什么",
                                }),
                            ],
                        }),
                        e.jsxs("div", {
                            className: "val-form-block",
                            children: [
                                e.jsx("label", { children: "这个号的来历" }),
                                e.jsx(Ze, {
                                    value: l.note,
                                    onChange: (c) => o("note", c),
                                    rows: 3,
                                    placeholder: "什么时候开的、为什么开的",
                                }),
                            ],
                        }),
                    ],
                }),
                e.jsxs("button", {
                    className: "val-btn primary wide mt-3",
                    onClick: () => {
                        (a(l), i());
                    },
                    children: [e.jsx(qe, { size: 15 }), "保存"],
                }),
            ],
        }),
    });
}
function Ma({ open: s, accounts: n, onClose: i, onPick: a }) {
    return e.jsx(Ie, {
        open: s,
        onClose: i,
        title: "选一个已有的号",
        children: e.jsx("div", {
            className: "px-4 pb-6",
            children:
                n.length === 0
                    ? e.jsxs("div", {
                          className: "val-empty",
                          children: [
                              "还没有打过对局的号。",
                              e.jsx("br", {}),
                              "打完一局之后，用过的号就会留在这里。",
                          ],
                      })
                    : n.map((t) =>
                          e.jsxs(
                              "button",
                              {
                                  className: "val-pick-row",
                                  onClick: () => {
                                      (a(t), i());
                                  },
                                  children: [
                                      e.jsxs("div", {
                                          className: "l",
                                          children: [
                                              e.jsxs("b", {
                                                  children: [
                                                      t.name,
                                                      e.jsxs("span", {
                                                          className: "val-tag",
                                                          children: [
                                                              "#",
                                                              t.tag,
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                              e.jsxs("i", {
                                                  children: [
                                                      t.rank,
                                                      " · ",
                                                      t.rr,
                                                      "RR · ",
                                                      t.acs,
                                                      " ACS · ",
                                                      t.playedMatches || 0,
                                                      " 局",
                                                  ],
                                              }),
                                          ],
                                      }),
                                      e.jsx(Ue, { size: 15 }),
                                  ],
                              },
                              t.id,
                          ),
                      ),
        }),
    });
}
function za({ open: s, chars: n, currentId: i, onClose: a, onPick: t }) {
    return e.jsx(Ie, {
        open: s,
        onClose: a,
        title: "跟谁一起打",
        children: e.jsx("div", {
            className: "px-4 pb-6",
            children:
                n.length === 0
                    ? e.jsx("div", {
                          className: "val-empty",
                          children: "还没有角色。先去联系人里建一个。",
                      })
                    : n.map((l) =>
                          e.jsxs(
                              "button",
                              {
                                  className: `val-pick-row${l.id === i ? " on" : ""}`,
                                  onClick: () => {
                                      (t(l.id), a());
                                  },
                                  children: [
                                      e.jsxs("div", {
                                          className: "l",
                                          children: [
                                              e.jsx("b", { children: Je(l) }),
                                              e.jsx("i", {
                                                  children:
                                                      l.signature ||
                                                      (l.persona
                                                          ? String(
                                                                l.persona,
                                                            ).slice(0, 24)
                                                          : ""),
                                              }),
                                          ],
                                      }),
                                      l.id === i
                                          ? e.jsx(qe, { size: 15 })
                                          : e.jsx(Ue, { size: 15 }),
                                  ],
                              },
                              l.id,
                          ),
                      ),
        }),
    });
}
function La({ open: s, onClose: n, onCreate: i, busy: a }) {
    const [t, l] = y.useState({ name: "", rank: "", note: "" });
    return (
        y.useEffect(() => {
            s && l({ name: "", rank: "", note: "" });
        }, [s]),
        e.jsx(On, {
            open: s,
            onClose: n,
            title: "加一个朋友",
            children: e.jsxs("div", {
                className: "px-4 pb-6",
                children: [
                    e.jsx("div", {
                        className: "val-hint-box",
                        children:
                            "填了的不会被改，空着的 AI 自己补。全空也行 —— 那就整个交给它。",
                    }),
                    e.jsxs(xe, {
                        header: "基础信息",
                        children: [
                            e.jsxs("div", {
                                className: "val-form-block",
                                children: [
                                    e.jsx("label", { children: "游戏 ID" }),
                                    e.jsx(Ze, {
                                        value: t.name,
                                        onChange: (r) =>
                                            l((o) => ({ ...o, name: r })),
                                        rows: 1,
                                        placeholder: "不填就让 AI 取",
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "val-form-block",
                                children: [
                                    e.jsx("label", { children: "段位" }),
                                    e.jsxs("div", {
                                        className: "val-chip-wrap tight",
                                        children: [
                                            e.jsx("button", {
                                                className: `val-chip${t.rank ? "" : " on"}`,
                                                onClick: () =>
                                                    l((r) => ({
                                                        ...r,
                                                        rank: "",
                                                    })),
                                                children: "AI 决定",
                                            }),
                                            hs.map((r) =>
                                                e.jsx(
                                                    "button",
                                                    {
                                                        className: `val-chip${(t.rank || "").startsWith(r) ? " on" : ""}`,
                                                        onClick: () =>
                                                            l((o) => ({
                                                                ...o,
                                                                rank: `${r} 2`,
                                                            })),
                                                        children: r,
                                                    },
                                                    r,
                                                ),
                                            ),
                                        ],
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "val-form-block",
                                children: [
                                    e.jsx("label", { children: "这人什么样" }),
                                    e.jsx(Ze, {
                                        value: t.note,
                                        onChange: (r) =>
                                            l((o) => ({ ...o, note: r })),
                                        rows: 3,
                                        placeholder: "身份、打法与性格",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "val-btn primary wide big",
                        disabled: !!a,
                        onClick: () => i(t),
                        children: a
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx(G, { size: 15, className: "spin" }),
                                      "生成中",
                                  ],
                              })
                            : "生成这个朋友",
                    }),
                ],
            }),
        })
    );
}
function Pa({ open: s, agent: n, onClose: i, onLock: a }) {
    return n
        ? e.jsx(Ie, {
              open: s,
              onClose: i,
              title: n.zh,
              children: e.jsxs("div", {
                  className: "px-4 pb-6",
                  children: [
                      e.jsxs("div", {
                          className: "val-agent-detail",
                          children: [
                              e.jsx("div", { className: "en", children: n.en }),
                              e.jsx("div", {
                                  className: "role",
                                  children: Ye[n.role],
                              }),
                              e.jsx("div", {
                                  className: "kit",
                                  children: n.kit,
                              }),
                          ],
                      }),
                      e.jsxs("button", {
                          className: "val-btn primary wide big",
                          onClick: () => {
                              (a(n.id), i());
                          },
                          children: ["锁定 ", n.zh],
                      }),
                  ],
              }),
          })
        : null;
}
function Ia({ open: s, map: n, onClose: i }) {
    return n
        ? e.jsx(Ie, {
              open: s,
              onClose: i,
              title: `${n.name} · ${n.zh}`,
              children: e.jsxs("div", {
                  className: "px-4 pb-6",
                  children: [
                      e.jsx("div", {
                          className: "val-map-trait",
                          children: n.trait,
                      }),
                      e.jsx("div", {
                          className: "val-sec-title",
                          children: "包点",
                      }),
                      e.jsxs("div", {
                          className: "val-narration",
                          children: [n.sites, " 个（", n.sitesLabel, "）"],
                      }),
                      e.jsx("div", {
                          className: "val-sec-title",
                          children: "常用报点",
                      }),
                      e.jsx("div", {
                          className: "val-chip-wrap flat",
                          children: n.callouts.map((a) =>
                              e.jsx(
                                  "span",
                                  { className: "val-chip static", children: a },
                                  a,
                              ),
                          ),
                      }),
                      e.jsx("div", {
                          className: "val-hint-box",
                          children:
                              "战况里提到的位置都会用这些报点 —— 看不懂的时候回来对一下。",
                      }),
                  ],
              }),
          })
        : null;
}
function Qe({ title: s, players: n, kda: i, rounds: a, mine: t }) {
    const l = (n || [])
        .map((r) => {
            const o = (i == null ? void 0 : i[r.name]) || { k: 0, d: 0, a: 0 };
            return { ...r, ...o, acs: We(o, a) };
        })
        .sort((r, o) => o.acs - r.acs);
    return e.jsxs("div", {
        className: `val-kda ${s === "对面" ? "enemy" : "ally"}`,
        children: [
            e.jsx("div", { className: "val-kda-title", children: s }),
            e.jsxs("div", {
                className: "val-kda-head",
                children: [
                    e.jsx("span", { children: "选手" }),
                    e.jsx("i", { children: "ACS" }),
                    e.jsx("i", { children: "K" }),
                    e.jsx("i", { children: "D" }),
                    e.jsx("i", { children: "A" }),
                ],
            }),
            l.map((r) => {
                var o;
                return e.jsxs(
                    "div",
                    {
                        className: `val-kda-row${r.name === t ? " me" : ""}${r.isChar ? " char" : ""}`,
                        children: [
                            e.jsxs("span", {
                                className: "n",
                                children: [
                                    e.jsx("em", {
                                        children:
                                            ((o = _(r.agent)) == null
                                                ? void 0
                                                : o.zh) || r.agent,
                                    }),
                                    r.name,
                                    r.isChar &&
                                        e.jsx("b", {
                                            className: "mk char",
                                            children: "TA",
                                        }),
                                    r.name === t &&
                                        e.jsx("b", {
                                            className: "mk",
                                            children: "我",
                                        }),
                                ],
                            }),
                            e.jsx("i", { children: r.acs }),
                            e.jsx("i", { children: r.k }),
                            e.jsx("i", { children: r.d }),
                            e.jsx("i", { children: r.a }),
                        ],
                    },
                    r.name,
                );
            }),
        ],
    });
}
const Ra = { party: "房间麦", team: "队伍麦", all: "全体" };
function He({ lines: s, meName: n }) {
    return s.length
        ? e.jsx("div", {
              className: "val-voicecard",
              children: s.map((i, a) =>
                  e.jsxs(
                      "div",
                      {
                          className: `val-voiceline${i.isMe ? " me" : ""}${i.isChar ? " char" : ""}`,
                          children: [
                              e.jsxs("div", {
                                  className: "hd",
                                  children: [
                                      e.jsx("b", { children: i.name }),
                                      e.jsx("em", {
                                          className: `ch ${i.channel}`,
                                          children: Ra[i.channel] || i.channel,
                                      }),
                                  ],
                              }),
                              e.jsx("div", {
                                  className: "tx",
                                  children: i.text,
                              }),
                          ],
                      },
                      a,
                  ),
              ),
          })
        : null;
}
function Ta({
    channel: s,
    setChannel: n,
    onSend: i,
    busy: a,
    partyNames: t,
    roundNo: l,
    phase: r,
    setPhase: o,
}) {
    const [m, c] = y.useState(""),
        j = Number(l) > 1,
        p = j ? r : "pre",
        h =
            p === "post"
                ? { round: Number(l) - 1, phase: "post" }
                : { round: Number(l), phase: "pre" },
        d = () => {
            const b = m.trim();
            !b || a || (c(""), i(b, s, h));
        };
    return e.jsxs("div", {
        className: "val-voicebar",
        children: [
            j &&
                e.jsxs("div", {
                    className: "val-voicebar-when",
                    children: [
                        e.jsxs("button", {
                            className: p === "pre" ? "on" : "",
                            onClick: () => o("pre"),
                            children: ["第 ", l, " 回合 · 局前"],
                        }),
                        e.jsxs("button", {
                            className: p === "post" ? "on" : "",
                            onClick: () => o("post"),
                            children: [
                                "第 ",
                                Number(l) - 1,
                                " 回合 · 打完之后",
                            ],
                        }),
                    ],
                }),
            e.jsx("div", {
                className: "val-voicebar-ch",
                children: sn.map((b) =>
                    e.jsx(
                        "button",
                        {
                            className: s === b.id ? "on" : "",
                            onClick: () => n(b.id),
                            children: b.label,
                        },
                        b.id,
                    ),
                ),
            }),
            e.jsxs("div", {
                className: "val-voicebar-in",
                children: [
                    e.jsx("input", {
                        value: m,
                        onChange: (b) => c(b.target.value),
                        onKeyDown: (b) => {
                            b.key === "Enter" && d();
                        },
                        placeholder:
                            s === "party"
                                ? `只有 ${t.join("、") || "你"} 听得见`
                                : s === "team"
                                  ? "跟队友说…"
                                  : "全体频道…",
                    }),
                    e.jsx("button", {
                        className: "val-icon-btn send",
                        disabled: !m.trim() || a,
                        onClick: d,
                        children: a
                            ? e.jsx(G, { size: 15, className: "spin" })
                            : e.jsx(Ge, { size: 15 }),
                    }),
                ],
            }),
        ],
    });
}
function Va({ plan: s, busy: n, onChoose: i }) {
    const [a, t] = y.useState(""),
        [l, r] = y.useState(!1),
        o = () => {
            const m = a.trim();
            !m ||
                n ||
                (t(""), r(!1), i({ id: "custom", label: m, custom: !0 }));
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx("div", {
                className: "val-options",
                children: ((s == null ? void 0 : s.options) || []).map((m, c) =>
                    e.jsxs(
                        "button",
                        {
                            className: "val-option",
                            disabled: n,
                            onClick: () => i(m),
                            children: [
                                e.jsx("b", { children: m.label }),
                                m.detail && e.jsx("i", { children: m.detail }),
                            ],
                        },
                        m.id || c,
                    ),
                ),
            }),
            l
                ? e.jsxs("div", {
                      className: "val-custom",
                      children: [
                          e.jsx("textarea", {
                              value: a,
                              onChange: (m) => t(m.target.value),
                              placeholder:
                                  "这一回合我想怎么打 —— 想法离谱的话它会真的失败",
                              rows: 2,
                              autoFocus: !0,
                          }),
                          e.jsxs("div", {
                              className: "val-custom-foot",
                              children: [
                                  e.jsx("button", {
                                      className: "val-btn",
                                      onClick: () => {
                                          (r(!1), t(""));
                                      },
                                      children: "取消",
                                  }),
                                  e.jsx("button", {
                                      className: "val-btn primary",
                                      disabled: !a.trim() || n,
                                      onClick: o,
                                      children: "就这么打",
                                  }),
                              ],
                          }),
                      ],
                  })
                : e.jsxs("button", {
                      className: "val-custom-open",
                      disabled: n,
                      onClick: () => r(!0),
                      children: [e.jsx(Xe, { size: 13 }), "自己写一个打法"],
                  }),
        ],
    });
}
function Da({ entry: s, charName: n }) {
    return s
        ? e.jsxs("div", {
              className: "val-feed",
              children: [
                  e.jsxs("div", {
                      className: "val-feed-head",
                      children: [
                          e.jsx("span", {
                              className: `rr ${s.win ? "w" : "l"}`,
                              children: s.win ? "拿下" : "丢了",
                          }),
                          "第 ",
                          s.round,
                          " 回合 · ",
                          s.chosenLabel,
                          s.custom &&
                              e.jsx("em", {
                                  className: "val-custom-mark",
                                  children: "自定义",
                              }),
                      ],
                  }),
                  e.jsx("div", {
                      className: "val-narration",
                      children: s.narration,
                  }),
                  !!s.firstBlood &&
                      e.jsxs("div", {
                          className: "val-tagline",
                          children: ["首杀 · ", s.firstBlood],
                      }),
                  !!s.clutch &&
                      e.jsxs("div", {
                          className: "val-tagline",
                          children: ["残局 · ", s.clutch],
                      }),
                  !!s.charMoment &&
                      e.jsxs("div", {
                          className: "val-char-moment",
                          children: [
                              e.jsxs("div", {
                                  className: "h",
                                  children: [e.jsx(Gn, { size: 11 }), n],
                              }),
                              e.jsx("div", {
                                  className: "b",
                                  children: s.charMoment,
                              }),
                          ],
                      }),
              ],
          })
        : null;
}
function Ea({ open: s, match: n, onClose: i, charName: a }) {
    var l, r, o, m;
    if (!n) return null;
    const t = n.rounds || 1;
    return e.jsx(Ie, {
        open: s,
        onClose: i,
        title: `${((l = ue(n.map)) == null ? void 0 : l.name) || n.map} · ${n.result === "win" ? "胜" : "负"}`,
        children: e.jsxs("div", {
            className: "px-4 pb-6",
            children: [
                e.jsxs("div", {
                    className: `val-result ${n.result}`,
                    children: [
                        e.jsxs("div", {
                            className: "sc",
                            children: [n.score.ally, " : ", n.score.enemy],
                        }),
                        e.jsxs("div", {
                            className: "mp",
                            children: [
                                (r = _(n.myAgent)) == null ? void 0 : r.zh,
                                " · ",
                                n.myKda.k,
                                "/",
                                n.myKda.d,
                                "/",
                                n.myKda.a,
                                " · +",
                                n.points,
                                " 分",
                            ],
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "val-kda-wrap",
                    children: [
                        e.jsx(Qe, {
                            title: "我方",
                            players: (o = n.roster) == null ? void 0 : o.ally,
                            kda: n.kda,
                            rounds: t,
                            mine: n.myName,
                        }),
                        e.jsx(Qe, {
                            title: "对面",
                            players: (m = n.roster) == null ? void 0 : m.enemy,
                            kda: n.kda,
                            rounds: t,
                        }),
                    ],
                }),
                !!(n.charMoments || []).length &&
                    e.jsxs(e.Fragment, {
                        children: [
                            e.jsxs("div", {
                                className: "val-sec-title",
                                children: [a, " 在这局里"],
                            }),
                            n.charMoments.map((c, j) =>
                                e.jsx(
                                    "div",
                                    {
                                        className: "val-char-moment flat",
                                        children: e.jsx("div", {
                                            className: "b",
                                            children: c,
                                        }),
                                    },
                                    j,
                                ),
                            ),
                        ],
                    }),
                !!(n.postLines || []).length &&
                    e.jsxs(e.Fragment, {
                        children: [
                            e.jsx("div", {
                                className: "val-sec-title",
                                children: "赛后他说",
                            }),
                            n.postLines.map((c, j) =>
                                e.jsx(
                                    "div",
                                    { className: "val-post-line", children: c },
                                    j,
                                ),
                            ),
                        ],
                    }),
                !!n.memoryLine &&
                    e.jsxs(e.Fragment, {
                        children: [
                            e.jsx("div", {
                                className: "val-sec-title",
                                children: "写进记忆的",
                            }),
                            e.jsx("div", {
                                className: "val-narration dim",
                                children: n.memoryLine,
                            }),
                        ],
                    }),
            ],
        }),
    });
}
const Oa = {
        enter: (s) => ({
            x: s > 0 ? "100%" : "-26%",
            opacity: s > 0 ? 1 : 0.55,
        }),
        center: { x: 0, opacity: 1 },
        exit: (s) => ({
            x: s > 0 ? "-26%" : "100%",
            opacity: s > 0 ? 0.55 : 1,
        }),
    },
    Fa = { type: "tween", duration: 0.34, ease: [0.32, 0.72, 0, 1] },
    _a = {
        组队大厅: "LOBBY",
        选择英雄: "AGENT SELECT",
        对局结束: "POST-MATCH",
    };
function xs({
    title: s,
    sub: n,
    onBack: i,
    backLabel: a,
    right: t,
    kicker: l,
}) {
    const r = l || _a[s] || "MATCH";
    return e.jsxs("div", {
        className: "val-page-head",
        children: [
            e.jsxs("div", {
                className: "val-head-top",
                children: [
                    i &&
                        e.jsxs("button", {
                            className: "val-back",
                            onClick: i,
                            children: [e.jsx(Ws, { size: 18 }), a || ""],
                        }),
                    t &&
                        e.jsx("div", {
                            className: "val-page-right",
                            children: t,
                        }),
                ],
            }),
            e.jsxs("div", {
                className: "val-head-title",
                children: [
                    e.jsx("span", { className: "val-kicker", children: r }),
                    e.jsx("b", { children: s }),
                    n && e.jsx("i", { children: n }),
                ],
            }),
        ],
    });
}
const js = {
        黑铁: "#7d838c",
        青铜: "#b9824e",
        白银: "#c9d1d9",
        黄金: "#e9c46a",
        铂金: "#4cc9c0",
        钻石: "#b794f6",
        超凡: "#3ddc97",
        神话: "#ff6b81",
        源能战魂: "#ffe08a",
    },
    ps = (s) => {
        const n = String(s || "");
        return Object.keys(js).find((i) => n.startsWith(i)) || "";
    },
    Ka = (s) => (String(s || "?").trim()[0] || "?").toUpperCase();
function bs({ rank: s, size: n = "md" }) {
    const i = ps(s),
        a = String(s || "")
            .replace(i, "")
            .trim();
    return e.jsxs("span", {
        className: `vx-rank ${n}`,
        style: { "--tier": js[i] || "#8b949e" },
        children: [
            e.jsx("i", { "aria-hidden": "true" }),
            e.jsxs("span", {
                children: [
                    e.jsx("b", { children: i || s || "未定级" }),
                    a && e.jsx("em", { children: a }),
                ],
            }),
        ],
    });
}
function Ce({ name: s, tone: n = "me", size: i = 40 }) {
    return e.jsx("span", {
        className: `vx-ava ${n}`,
        style: { width: i, height: i, fontSize: Math.round(i * 0.42) },
        children: Ka(s),
    });
}
function Ha({ acct: s, serverLabel: n, onEdit: i, onCreate: a, busy: t }) {
    if (!s)
        return e.jsxs("div", {
            className: "vx-hero empty",
            children: [
                e.jsxs("div", {
                    className: "vx-hero-art",
                    "aria-hidden": "true",
                    children: [e.jsx("i", {}), e.jsx("i", {}), e.jsx("i", {})],
                }),
                e.jsxs("div", {
                    className: "vx-hero-in",
                    children: [
                        e.jsx("span", {
                            className: "vx-eyebrow",
                            children: "PLAYER PROFILE",
                        }),
                        e.jsx("b", {
                            className: "vx-hero-title",
                            children: "还没有你的账号",
                        }),
                        e.jsx("p", {
                            className: "vx-hero-sub",
                            children: "填写自己的账号资料，或者生成一个。",
                        }),
                        e.jsxs("div", {
                            className: "vx-hero-act",
                            children: [
                                e.jsxs("button", {
                                    className: "vx-btn primary",
                                    disabled: t,
                                    onClick: a,
                                    children: [
                                        t
                                            ? e.jsx(G, {
                                                  size: 14,
                                                  className: "spin",
                                              })
                                            : e.jsx(os, { size: 14 }),
                                        "生成账号",
                                    ],
                                }),
                                e.jsx("button", {
                                    className: "vx-btn",
                                    onClick: i,
                                    children: "选择已有账号",
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    const l = Math.max(0, Math.min(100, Number(s.rr) || 0));
    return e.jsxs("div", {
        className: "vx-hero",
        style: { "--tier": js[ps(s.rank)] || "#8b949e" },
        children: [
            e.jsxs("div", {
                className: "vx-hero-art",
                "aria-hidden": "true",
                children: [e.jsx("i", {}), e.jsx("i", {}), e.jsx("i", {})],
            }),
            e.jsxs("div", {
                className: "vx-hero-in",
                children: [
                    e.jsxs("div", {
                        className: "vx-hero-row",
                        children: [
                            e.jsx(Ce, { name: s.name, size: 56 }),
                            e.jsxs("div", {
                                className: "vx-hero-id",
                                children: [
                                    e.jsxs("b", {
                                        children: [
                                            s.name || "未命名",
                                            e.jsxs("span", {
                                                children: [
                                                    "#",
                                                    s.tag || "0000",
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsxs("em", {
                                        children: [
                                            n,
                                            " · Lv.",
                                            s.level || 1,
                                            s.real ? " · 已存在" : "",
                                        ],
                                    }),
                                ],
                            }),
                            e.jsx("button", {
                                className: "vx-iconbtn",
                                onClick: i,
                                "aria-label": "修改账号",
                                children: e.jsx(Xe, { size: 15 }),
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "vx-hero-rank",
                        children: [
                            e.jsx(bs, { rank: s.rank, size: "lg" }),
                            e.jsxs("div", {
                                className: "vx-rr",
                                children: [
                                    e.jsxs("div", {
                                        className: "vx-rr-top",
                                        children: [
                                            e.jsx("span", {
                                                children: "段位积分",
                                            }),
                                            e.jsxs("b", {
                                                children: [
                                                    l,
                                                    e.jsx("small", {
                                                        children: " / 100 RR",
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsx("div", {
                                        className: "vx-rr-bar",
                                        children: e.jsx("i", {
                                            style: { width: `${l}%` },
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "vx-stats",
                        children: [
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: s.winrate || "—" }),
                                    e.jsx("span", { children: "胜率" }),
                                ],
                            }),
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: s.kd || "—" }),
                                    e.jsx("span", { children: "K/D" }),
                                ],
                            }),
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: s.acs || "—" }),
                                    e.jsx("span", { children: "ACS" }),
                                ],
                            }),
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: s.hs || "—" }),
                                    e.jsx("span", { children: "爆头率" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function cs({
    acct: s,
    role: n,
    tone: i,
    busy: a,
    onGen: t,
    onEdit: l,
    onPick: r,
    onRemove: o,
    extra: m,
}) {
    return e.jsxs("div", {
        className: "vx-member",
        children: [
            e.jsx(Ce, {
                name: (s == null ? void 0 : s.name) || n,
                tone: i,
                size: 42,
            }),
            e.jsxs("div", {
                className: "vx-member-main",
                children: [
                    e.jsxs("div", {
                        className: "vx-member-top",
                        children: [
                            e.jsx("b", {
                                children: (s == null ? void 0 : s.name) || n,
                            }),
                            (s == null ? void 0 : s.tag) &&
                                e.jsxs("span", {
                                    className: "vx-tag",
                                    children: ["#", s.tag],
                                }),
                            e.jsx("span", {
                                className: `vx-role ${i}`,
                                children: n,
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "vx-member-sub",
                        children: s
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx(bs, { rank: s.rank, size: "sm" }),
                                      (s.mainAgents || [])
                                          .slice(0, 3)
                                          .map((c) => {
                                              var j;
                                              return e.jsx(
                                                  "span",
                                                  {
                                                      className:
                                                          "vx-agent-chip",
                                                      children:
                                                          ((j = _(c)) == null
                                                              ? void 0
                                                              : j.zh) || c,
                                                  },
                                                  c,
                                              );
                                          }),
                                  ],
                              })
                            : m,
                    }),
                    (s == null ? void 0 : s.playstyle) &&
                        e.jsx("p", {
                            className: "vx-member-note",
                            children: s.playstyle,
                        }),
                ],
            }),
            s &&
                e.jsxs("div", {
                    className: "vx-member-tools",
                    children: [
                        r &&
                            e.jsx("button", {
                                className: "vx-iconbtn",
                                onClick: r,
                                "aria-label": "换号",
                                children: e.jsx(Zs, { size: 15 }),
                            }),
                        e.jsx("button", {
                            className: "vx-iconbtn",
                            disabled: a,
                            onClick: t,
                            "aria-label": "重新生成",
                            children: a
                                ? e.jsx(G, { size: 15, className: "spin" })
                                : e.jsx(Jn, { size: 15 }),
                        }),
                        e.jsx("button", {
                            className: "vx-iconbtn",
                            onClick: l,
                            "aria-label": "修改",
                            children: e.jsx(Xe, { size: 15 }),
                        }),
                        o &&
                            e.jsx("button", {
                                className: "vx-iconbtn",
                                onClick: o,
                                "aria-label": "移除",
                                children: e.jsx(Qs, { size: 15 }),
                            }),
                    ],
                }),
        ],
    });
}
function Ga({ matches: s }) {
    const n = s.length,
        i = s.filter((o) => o.result === "win").length,
        a = s.reduce((o, m) => {
            var c;
            return o + (((c = m.myKda) == null ? void 0 : c.k) || 0);
        }, 0),
        t = s.reduce((o, m) => {
            var c;
            return o + (((c = m.myKda) == null ? void 0 : c.d) || 0);
        }, 0),
        l = s.reduce((o, m) => {
            var c;
            return o + (((c = m.rr) == null ? void 0 : c.delta) || 0);
        }, 0),
        r = n ? Math.round((i / n) * 100) : 0;
    return e.jsxs("div", {
        className: "vx-sum",
        children: [
            e.jsxs("div", {
                className: "vx-ring",
                style: { "--p": r },
                children: [
                    e.jsxs("b", {
                        children: [r, e.jsx("small", { children: "%" })],
                    }),
                    e.jsx("span", { children: "胜率" }),
                ],
            }),
            e.jsxs("div", {
                className: "vx-sum-grid",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsx("b", { children: n }),
                            e.jsx("span", { children: "场次" }),
                        ],
                    }),
                    e.jsxs("div", {
                        children: [
                            e.jsxs("b", {
                                children: [
                                    i,
                                    e.jsx("small", { children: " 胜 " }),
                                    n - i,
                                    e.jsx("small", { children: " 负" }),
                                ],
                            }),
                            e.jsx("span", { children: "战绩" }),
                        ],
                    }),
                    e.jsxs("div", {
                        children: [
                            e.jsx("b", {
                                children: t
                                    ? (a / t).toFixed(2)
                                    : a
                                      ? a.toFixed(2)
                                      : "—",
                            }),
                            e.jsx("span", { children: "K/D" }),
                        ],
                    }),
                    e.jsxs("div", {
                        children: [
                            e.jsxs("b", {
                                className: l > 0 ? "up" : l < 0 ? "down" : "",
                                children: [l > 0 ? "+" : "", l],
                            }),
                            e.jsx("span", { children: "RR 累计" }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Ja({ m: s, onOpen: n }) {
    var t, l, r, o, m, c, j;
    const i = s.result === "win",
        a = s.at ? new Date(s.at) : null;
    return e.jsxs("button", {
        className: `vx-match ${i ? "win" : "loss"}`,
        onClick: n,
        children: [
            e.jsx("span", { className: "vx-match-bar", "aria-hidden": "true" }),
            e.jsxs("div", {
                className: "vx-match-l",
                children: [
                    e.jsx("b", {
                        children:
                            ((t = ue(s.map)) == null ? void 0 : t.name) ||
                            s.map,
                    }),
                    e.jsxs("span", {
                        children: [
                            ((l = _(s.myAgent)) == null ? void 0 : l.zh) ||
                                s.myAgent ||
                                "—",
                            a ? ` · ${a.getMonth() + 1}/${a.getDate()}` : "",
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "vx-match-score",
                children: [
                    e.jsxs("b", {
                        children: [
                            ((r = s.score) == null ? void 0 : r.ally) ?? 0,
                            e.jsx("i", { children: ":" }),
                            ((o = s.score) == null ? void 0 : o.enemy) ?? 0,
                        ],
                    }),
                    e.jsx("span", { children: i ? "胜利" : "失败" }),
                ],
            }),
            e.jsxs("div", {
                className: "vx-match-r",
                children: [
                    e.jsxs("b", {
                        children: [
                            ((m = s.myKda) == null ? void 0 : m.k) ?? 0,
                            "/",
                            ((c = s.myKda) == null ? void 0 : c.d) ?? 0,
                            "/",
                            ((j = s.myKda) == null ? void 0 : j.a) ?? 0,
                        ],
                    }),
                    s.rr
                        ? e.jsxs("span", {
                              className: s.rr.delta >= 0 ? "up" : "down",
                              children: [
                                  s.rr.delta >= 0 ? "+" : "",
                                  s.rr.delta,
                                  " RR",
                              ],
                          })
                        : e.jsxs("span", {
                              children: ["+", s.points || 0, " 分"],
                          }),
                ],
            }),
        ],
    });
}
function Ua(s) {
    var Be;
    const {
            charName: n,
            meName: i,
            val: a,
            myAcct: t,
            charAcct: l,
            friendAccts: r,
            partyNames: o,
            realAccounts: m,
            lobbyTab: c,
            setLobbyTab: j,
            busy: p,
            genAccount: h,
            valPatch: d,
            valRemoveAccount: b,
            setEditing: $,
            setPicking: L,
            setDetail: D,
            lobbyChat: K,
            lobbyText: P,
            setLobbyText: ie,
            sendLobby: te,
            onStart: O,
            onBack: F,
            state: V,
            genParty: de,
            onSwitchChar: q,
            onAddFriend: k,
            vaultGroups: I,
            live: E,
            onResume: ge,
            onDropLive: J,
            inviteStatus: B,
            inviteReason: Re,
            sendInvite: Te,
            party: ye,
            server: Ve,
            serverMeta: Ne,
            switchServer: De,
        } = s,
        le = (a.matches || []).slice().reverse(),
        Ee = [
            ["party", "队伍"],
            ["history", "战绩"],
            ["vault", "账号库"],
            ["settings", "设置"],
        ],
        me = [
            { key: "me", acct: t, tone: "me", label: "我" },
            {
                key: "char",
                acct: B === "accepted" ? l : null,
                tone: "char",
                label: n,
                wait: B,
            },
            ...r.map((v, w) => ({
                key: v.id,
                acct: v,
                tone: "friend",
                label: `朋友 ${w + 1}`,
            })),
        ];
    for (; me.length < 5;)
        me.push({
            key: `empty${me.length}`,
            acct: null,
            tone: "empty",
            label: "",
        });
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("div", {
                className: "vx-top",
                children: [
                    e.jsx("button", {
                        className: "vx-back",
                        onClick: F,
                        "aria-label": "返回",
                        children: e.jsx(Ws, { size: 20 }),
                    }),
                    e.jsx("span", {
                        className: "vx-top-t",
                        children: "VALORANT · 组队大厅",
                    }),
                    e.jsxs("button", {
                        className: "vx-switch",
                        onClick: q,
                        children: [
                            e.jsx(Ce, { name: n, tone: "char", size: 22 }),
                            e.jsx("span", { children: n }),
                            e.jsx(Ue, { size: 13 }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "val-body vx-scroll",
                children: [
                    e.jsx(Ha, {
                        acct: t,
                        serverLabel: Ne.label,
                        busy: p === "acct:me",
                        onEdit: () => (t ? $(t) : L("me")),
                        onCreate: () => h("me", "me", "", i),
                    }),
                    e.jsx("div", {
                        className: "vx-tabs",
                        role: "tablist",
                        children: Ee.map(([v, w]) =>
                            e.jsxs(
                                "button",
                                {
                                    role: "tab",
                                    "aria-selected": c === v,
                                    className: c === v ? "on" : "",
                                    onClick: () => j(v),
                                    children: [
                                        w,
                                        v === "history" && le.length
                                            ? e.jsx("em", {
                                                  children: le.length,
                                              })
                                            : null,
                                    ],
                                },
                                v,
                            ),
                        ),
                    }),
                    c === "party" &&
                        e.jsxs("div", {
                            className: "vx-pane",
                            children: [
                                e.jsxs("div", {
                                    className: "vx-sec",
                                    children: [
                                        e.jsx("b", { children: "阵容" }),
                                        e.jsxs("span", {
                                            children: [
                                                o.length || 1,
                                                " / 5 · ",
                                                Ne.label,
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "vx-lineup",
                                    children: me.map((v) => {
                                        var w;
                                        return e.jsxs(
                                            "div",
                                            {
                                                className: `vx-slot ${v.tone}${v.acct ? "" : " open"}`,
                                                children: [
                                                    v.acct
                                                        ? e.jsx(Ce, {
                                                              name: v.acct.name,
                                                              tone: v.tone,
                                                              size: 44,
                                                          })
                                                        : e.jsx("span", {
                                                              className:
                                                                  "vx-slot-plus",
                                                              children:
                                                                  v.tone ===
                                                                  "char"
                                                                      ? e.jsx(
                                                                            Ge,
                                                                            {
                                                                                size: 15,
                                                                            },
                                                                        )
                                                                      : e.jsx(
                                                                            os,
                                                                            {
                                                                                size: 16,
                                                                            },
                                                                        ),
                                                          }),
                                                    e.jsx("b", {
                                                        children:
                                                            ((w = v.acct) ==
                                                            null
                                                                ? void 0
                                                                : w.name) ||
                                                            (v.tone === "char"
                                                                ? v.label
                                                                : "空位"),
                                                    }),
                                                    e.jsx("span", {
                                                        children: v.acct
                                                            ? ps(v.acct.rank) ||
                                                              v.acct.rank
                                                            : v.tone === "char"
                                                              ? v.wait ===
                                                                "pending"
                                                                  ? "等回应"
                                                                  : v.wait ===
                                                                      "declined"
                                                                    ? "没答应"
                                                                    : "未邀请"
                                                              : "可邀请",
                                                    }),
                                                ],
                                            },
                                            v.key,
                                        );
                                    }),
                                }),
                                e.jsxs("div", {
                                    className: "vx-card vx-members",
                                    children: [
                                        e.jsx(cs, {
                                            acct: t,
                                            role: "我",
                                            tone: "me",
                                            busy: p === "acct:me",
                                            onGen: () => h("me", "me", "", i),
                                            onEdit: () => $(t),
                                            onPick: () => L("me"),
                                            extra: e.jsx("span", {
                                                className: "vx-muted",
                                                children: "还没有账号",
                                            }),
                                        }),
                                        B === "accepted" && l
                                            ? e.jsx(cs, {
                                                  acct: l,
                                                  role: n,
                                                  tone: "char",
                                                  busy: p === "acct:char",
                                                  onGen: () =>
                                                      h("char", "char", "", n),
                                                  onEdit: () => $(l),
                                                  onPick: () => L("char"),
                                                  onRemove: () => {
                                                      d({
                                                          invite: null,
                                                          party: {
                                                              ...ye,
                                                              char: null,
                                                          },
                                                      });
                                                  },
                                              })
                                            : e.jsxs("div", {
                                                  className: "vx-member invite",
                                                  children: [
                                                      e.jsx(Ce, {
                                                          name: n,
                                                          tone: "char",
                                                          size: 42,
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "vx-member-main",
                                                          children: [
                                                              e.jsxs("div", {
                                                                  className:
                                                                      "vx-member-top",
                                                                  children: [
                                                                      e.jsx(
                                                                          "b",
                                                                          {
                                                                              children:
                                                                                  n,
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "vx-role char",
                                                                              children:
                                                                                  "TA",
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              e.jsx("p", {
                                                                  className:
                                                                      "vx-member-note",
                                                                  children:
                                                                      B ===
                                                                      "pending"
                                                                          ? "邀请已发送，等待回应。"
                                                                          : B ===
                                                                              "declined"
                                                                            ? Re ||
                                                                              "这次没有答应。"
                                                                            : "在聊天中发送组队邀请，由 TA 决定是否加入。",
                                                              }),
                                                          ],
                                                      }),
                                                      e.jsxs("div", {
                                                          className:
                                                              "vx-member-act",
                                                          children: [
                                                              e.jsxs("button", {
                                                                  className:
                                                                      "vx-btn primary sm",
                                                                  disabled:
                                                                      !!p || !t,
                                                                  onClick: Te,
                                                                  children: [
                                                                      p ===
                                                                      "invite"
                                                                          ? e.jsx(
                                                                                G,
                                                                                {
                                                                                    size: 13,
                                                                                    className:
                                                                                        "spin",
                                                                                },
                                                                            )
                                                                          : e.jsx(
                                                                                Ge,
                                                                                {
                                                                                    size: 13,
                                                                                },
                                                                            ),
                                                                      B ===
                                                                      "declined"
                                                                          ? "再次邀请"
                                                                          : B ===
                                                                              "pending"
                                                                            ? "再发一次"
                                                                            : "邀请",
                                                                  ],
                                                              }),
                                                              B ===
                                                                  "declined" &&
                                                                  e.jsx(
                                                                      "button",
                                                                      {
                                                                          className:
                                                                              "vx-link",
                                                                          onClick:
                                                                              () =>
                                                                                  d(
                                                                                      {
                                                                                          invite: null,
                                                                                      },
                                                                                  ),
                                                                          children:
                                                                              "不邀请了",
                                                                      },
                                                                  ),
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                        r.map((v, w) =>
                                            e.jsx(
                                                cs,
                                                {
                                                    acct: v,
                                                    role: `朋友 ${w + 1}`,
                                                    tone: "friend",
                                                    busy: p === `acct:f${w}`,
                                                    onGen: () =>
                                                        h(
                                                            "friend",
                                                            `f${w}`,
                                                            "",
                                                            v.name,
                                                        ),
                                                    onEdit: () => $(v),
                                                    onPick: () => L(w),
                                                    onRemove: () =>
                                                        d((ke) => ({
                                                            party: {
                                                                ...ke.party,
                                                                friends: (
                                                                    ke.party
                                                                        .friends ||
                                                                    []
                                                                ).filter(
                                                                    (Oe) =>
                                                                        Oe !==
                                                                        v.id,
                                                                ),
                                                            },
                                                        })),
                                                },
                                                v.id,
                                            ),
                                        ),
                                        r.length < 3 &&
                                            e.jsxs("button", {
                                                className: "vx-member add",
                                                disabled: !!p,
                                                onClick: k,
                                                children: [
                                                    e.jsx("span", {
                                                        className: "vx-ava add",
                                                        children: e.jsx(os, {
                                                            size: 18,
                                                        }),
                                                    }),
                                                    e.jsxs("div", {
                                                        className:
                                                            "vx-member-main",
                                                        children: [
                                                            e.jsx("b", {
                                                                children:
                                                                    "添加朋友",
                                                            }),
                                                            e.jsx("p", {
                                                                className:
                                                                    "vx-member-note",
                                                                children:
                                                                    "可以先填写已知的信息，其余自动生成。",
                                                            }),
                                                        ],
                                                    }),
                                                    e.jsx(Ue, {
                                                        size: 16,
                                                        className: "vx-chev",
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                                e.jsxs("button", {
                                    className: "vx-wide-link",
                                    disabled: !!p,
                                    onClick: () => de(""),
                                    children: [
                                        p === "acct:all"
                                            ? e.jsx(G, {
                                                  size: 14,
                                                  className: "spin",
                                              })
                                            : e.jsx(Fn, { size: 14 }),
                                        "一次生成整队账号",
                                        e.jsx("span", { children: "省调用" }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "vx-sec",
                                    children: [
                                        e.jsx("b", { children: "大区" }),
                                        e.jsx("span", {
                                            children: E
                                                ? "对局进行中，无法切换"
                                                : `语音默认${Ne.lang}`,
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "vx-servers",
                                    children: we.map((v) =>
                                        e.jsx(
                                            "button",
                                            {
                                                className:
                                                    v.id === Ve ? "on" : "",
                                                disabled: !!E,
                                                onClick: () => De(v.id),
                                                children: v.label,
                                            },
                                            v.id,
                                        ),
                                    ),
                                }),
                                e.jsxs("div", {
                                    className: "vx-sec",
                                    children: [
                                        e.jsx("b", { children: "房间语音" }),
                                        e.jsxs("span", {
                                            children: [
                                                "仅 ",
                                                o.join("、") || "你",
                                                " 可听见",
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "vx-card vx-room",
                                    children: [
                                        e.jsx("div", {
                                            className: "vx-room-log",
                                            children:
                                                K.length === 0
                                                    ? e.jsxs("p", {
                                                          className:
                                                              "vx-muted center",
                                                          children: [
                                                              "在这里和 ",
                                                              n,
                                                              " 说话。「你开个小号陪我」这类请求，由 TA 自己决定是否答应。",
                                                          ],
                                                      })
                                                    : K.map((v, w) =>
                                                          e.jsx(
                                                              "div",
                                                              {
                                                                  className: `vx-bubble ${v.who}`,
                                                                  children:
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              children:
                                                                                  v.text,
                                                                          },
                                                                      ),
                                                              },
                                                              w,
                                                          ),
                                                      ),
                                        }),
                                        e.jsxs("div", {
                                            className: "vx-input",
                                            children: [
                                                e.jsx("input", {
                                                    value: P,
                                                    onChange: (v) =>
                                                        ie(v.target.value),
                                                    onKeyDown: (v) => {
                                                        v.key === "Enter" &&
                                                            te();
                                                    },
                                                    placeholder: `对 ${n} 说点什么`,
                                                }),
                                                e.jsx("button", {
                                                    className: "vx-send",
                                                    disabled: !P.trim() || !!p,
                                                    onClick: te,
                                                    "aria-label": "发送",
                                                    children:
                                                        p === "lobby"
                                                            ? e.jsx(G, {
                                                                  size: 15,
                                                                  className:
                                                                      "spin",
                                                              })
                                                            : e.jsx(Ge, {
                                                                  size: 15,
                                                              }),
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    c === "history" &&
                        e.jsx("div", {
                            className: "vx-pane",
                            children:
                                le.length === 0
                                    ? e.jsxs("div", {
                                          className: "vx-empty",
                                          children: [
                                              e.jsx(_n, { size: 22 }),
                                              e.jsx("b", {
                                                  children: "还没有对局记录",
                                              }),
                                              e.jsx("span", {
                                                  children:
                                                      "打完的对局会出现在这里。",
                                              }),
                                          ],
                                      })
                                    : e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsx(Ga, { matches: le }),
                                              e.jsxs("div", {
                                                  className: "vx-sec",
                                                  children: [
                                                      e.jsx("b", {
                                                          children: "最近对局",
                                                      }),
                                                      e.jsxs("span", {
                                                          children: [
                                                              le.length,
                                                              " 场",
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                              e.jsx("div", {
                                                  className:
                                                      "vx-card vx-matches",
                                                  children: le.map((v) =>
                                                      e.jsx(
                                                          Ja,
                                                          {
                                                              m: v,
                                                              onOpen: () =>
                                                                  D(v),
                                                          },
                                                          v.id,
                                                      ),
                                                  ),
                                              }),
                                          ],
                                      }),
                        }),
                    c === "vault" &&
                        e.jsxs("div", {
                            className: "vx-pane",
                            children: [
                                e.jsx("p", {
                                    className: "vx-note",
                                    children:
                                        "打过对局的账号会标记为「已存在」，下次可以直接选用。账号可以绑定到某个角色：绑定后只出现在该角色的队伍里，未绑定的通用。",
                                }),
                                a.accounts.length === 0 &&
                                    e.jsxs("div", {
                                        className: "vx-empty",
                                        children: [
                                            e.jsx(Zs, { size: 22 }),
                                            e.jsx("b", {
                                                children: "还没有账号",
                                            }),
                                            e.jsx("span", {
                                                children:
                                                    "在队伍里生成或填写后会保存在这里。",
                                            }),
                                        ],
                                    }),
                                I.map((v) =>
                                    e.jsxs(
                                        Us.Fragment,
                                        {
                                            children: [
                                                e.jsxs("div", {
                                                    className: "vx-sec",
                                                    children: [
                                                        e.jsx("b", {
                                                            children: v.label,
                                                        }),
                                                        e.jsxs("span", {
                                                            children: [
                                                                v.items.length,
                                                                " 个",
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                e.jsx("div", {
                                                    className:
                                                        "vx-card vx-members",
                                                    children: v.items.map((w) =>
                                                        e.jsxs(
                                                            "div",
                                                            {
                                                                className:
                                                                    "vx-member",
                                                                children: [
                                                                    e.jsx(Ce, {
                                                                        name: w.name,
                                                                        tone:
                                                                            w.owner ===
                                                                            "char"
                                                                                ? "char"
                                                                                : w.owner ===
                                                                                    "me"
                                                                                  ? "me"
                                                                                  : "friend",
                                                                        size: 38,
                                                                    }),
                                                                    e.jsxs(
                                                                        "button",
                                                                        {
                                                                            className:
                                                                                "vx-member-main btn",
                                                                            onClick:
                                                                                () =>
                                                                                    $(
                                                                                        w,
                                                                                    ),
                                                                            children:
                                                                                [
                                                                                    e.jsxs(
                                                                                        "div",
                                                                                        {
                                                                                            className:
                                                                                                "vx-member-top",
                                                                                            children:
                                                                                                [
                                                                                                    e.jsx(
                                                                                                        "b",
                                                                                                        {
                                                                                                            children:
                                                                                                                w.name,
                                                                                                        },
                                                                                                    ),
                                                                                                    e.jsxs(
                                                                                                        "span",
                                                                                                        {
                                                                                                            className:
                                                                                                                "vx-tag",
                                                                                                            children:
                                                                                                                [
                                                                                                                    "#",
                                                                                                                    w.tag,
                                                                                                                ],
                                                                                                        },
                                                                                                    ),
                                                                                                    w.real &&
                                                                                                        e.jsx(
                                                                                                            "span",
                                                                                                            {
                                                                                                                className:
                                                                                                                    "vx-role",
                                                                                                                children:
                                                                                                                    "已存在",
                                                                                                            },
                                                                                                        ),
                                                                                                ],
                                                                                        },
                                                                                    ),
                                                                                    e.jsxs(
                                                                                        "div",
                                                                                        {
                                                                                            className:
                                                                                                "vx-member-sub",
                                                                                            children:
                                                                                                [
                                                                                                    e.jsx(
                                                                                                        bs,
                                                                                                        {
                                                                                                            rank: w.rank,
                                                                                                            size: "sm",
                                                                                                        },
                                                                                                    ),
                                                                                                    e.jsxs(
                                                                                                        "span",
                                                                                                        {
                                                                                                            className:
                                                                                                                "vx-muted",
                                                                                                            children:
                                                                                                                [
                                                                                                                    w.owner ===
                                                                                                                    "char"
                                                                                                                        ? "角色"
                                                                                                                        : w.owner ===
                                                                                                                            "me"
                                                                                                                          ? "我"
                                                                                                                          : "朋友",
                                                                                                                    " · ",
                                                                                                                    w.rr,
                                                                                                                    "RR · ",
                                                                                                                    w.playedMatches ||
                                                                                                                        0,
                                                                                                                    " 局",
                                                                                                                ],
                                                                                                        },
                                                                                                    ),
                                                                                                ],
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    e.jsxs(
                                                                        "div",
                                                                        {
                                                                            className:
                                                                                "vx-member-tools",
                                                                            children:
                                                                                [
                                                                                    e.jsx(
                                                                                        "button",
                                                                                        {
                                                                                            className:
                                                                                                "vx-iconbtn",
                                                                                            onClick:
                                                                                                () =>
                                                                                                    $(
                                                                                                        w,
                                                                                                    ),
                                                                                            "aria-label":
                                                                                                "修改",
                                                                                            children:
                                                                                                e.jsx(
                                                                                                    Xe,
                                                                                                    {
                                                                                                        size: 15,
                                                                                                    },
                                                                                                ),
                                                                                        },
                                                                                    ),
                                                                                    e.jsx(
                                                                                        "button",
                                                                                        {
                                                                                            className:
                                                                                                "vx-iconbtn",
                                                                                            onClick:
                                                                                                () =>
                                                                                                    b(
                                                                                                        w.id,
                                                                                                    ),
                                                                                            "aria-label":
                                                                                                "删除",
                                                                                            children:
                                                                                                e.jsx(
                                                                                                    Qs,
                                                                                                    {
                                                                                                        size: 15,
                                                                                                    },
                                                                                                ),
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                ],
                                                            },
                                                            w.id,
                                                        ),
                                                    ),
                                                }),
                                            ],
                                        },
                                        v.key,
                                    ),
                                ),
                            ],
                        }),
                    c === "settings" &&
                        e.jsxs("div", {
                            className: "vx-pane",
                            children: [
                                e.jsx("div", {
                                    className: "vx-sec",
                                    children: e.jsx("b", { children: "累计" }),
                                }),
                                e.jsxs("div", {
                                    className: "vx-card vx-kpis",
                                    children: [
                                        e.jsxs("div", {
                                            children: [
                                                e.jsx("b", {
                                                    children: a.points || 0,
                                                }),
                                                e.jsx("span", {
                                                    children: "总积分",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            children: [
                                                e.jsx("b", {
                                                    children: (a.matches || [])
                                                        .length,
                                                }),
                                                e.jsx("span", {
                                                    children: "对局",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            children: [
                                                e.jsx("b", {
                                                    children: (
                                                        a.matches || []
                                                    ).filter(
                                                        (v) =>
                                                            v.result === "win",
                                                    ).length,
                                                }),
                                                e.jsx("span", {
                                                    children: "胜场",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            children: [
                                                e.jsx("b", {
                                                    children: a.calls || 0,
                                                }),
                                                e.jsx("span", {
                                                    children: "API 调用",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "vx-sec",
                                    children: e.jsx("b", { children: "记忆" }),
                                }),
                                e.jsxs("div", {
                                    className: "vx-card vx-setting",
                                    children: [
                                        e.jsxs("div", {
                                            className: "vx-setting-h",
                                            children: [
                                                e.jsx("b", {
                                                    children: "几局写一次记忆",
                                                }),
                                                e.jsxs("span", {
                                                    children: [
                                                        "每局都写会占满聊天记忆；设为 3 即每 3 局汇总成一条。",
                                                        (a.pending || [])
                                                            .length > 0
                                                            ? `目前有 ${(a.pending || []).length} 局待归档。`
                                                            : "",
                                                    ],
                                                }),
                                            ],
                                        }),
                                        e.jsx("div", {
                                            className: "vx-pills",
                                            children: [1, 2, 3, 5, 10].map(
                                                (v) =>
                                                    e.jsxs(
                                                        "button",
                                                        {
                                                            className:
                                                                (a.memoryEvery ||
                                                                    1) === v
                                                                    ? "on"
                                                                    : "",
                                                            onClick: () =>
                                                                d({
                                                                    memoryEvery:
                                                                        v,
                                                                }),
                                                            children: [
                                                                v,
                                                                " 局",
                                                            ],
                                                        },
                                                        v,
                                                    ),
                                            ),
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "vx-sec",
                                    children: e.jsx("b", { children: "调用" }),
                                }),
                                e.jsxs("div", {
                                    className: "vx-card vx-setting",
                                    children: [
                                        e.jsxs("div", {
                                            className: "vx-setting-h",
                                            children: [
                                                e.jsx("b", {
                                                    children:
                                                        "一次预排的回合数",
                                                }),
                                                e.jsxs("span", {
                                                    children: [
                                                        "预排越多，整局调用越少，但单次输出越长。一局大约：开局 2 次 + 续排 ",
                                                        Math.max(
                                                            1,
                                                            Math.ceil(
                                                                24 /
                                                                    (a.batchRounds ||
                                                                        8),
                                                            ),
                                                        ),
                                                        "–3 次 + 赛后 1 次；语音和自定义打法各算一次。",
                                                    ],
                                                }),
                                            ],
                                        }),
                                        e.jsx("div", {
                                            className: "vx-pills",
                                            children: [4, 6, 8, 12].map((v) =>
                                                e.jsxs(
                                                    "button",
                                                    {
                                                        className:
                                                            (a.batchRounds ||
                                                                8) === v
                                                                ? "on"
                                                                : "",
                                                        onClick: () =>
                                                            d({
                                                                batchRounds: v,
                                                            }),
                                                        children: [v, " 回合"],
                                                    },
                                                    v,
                                                ),
                                            ),
                                        }),
                                        e.jsxs("div", {
                                            className: "vx-setting-h",
                                            children: [
                                                e.jsx("b", {
                                                    children: "单次输出上限",
                                                }),
                                                e.jsx("span", {
                                                    children:
                                                        "排不出下一批时（输出被截断），调高上限或减少回合数。",
                                                }),
                                            ],
                                        }),
                                        e.jsx("div", {
                                            className: "vx-pills",
                                            children: [
                                                8e3, 16e3, 32e3, 64e3,
                                            ].map((v) =>
                                                e.jsxs(
                                                    "button",
                                                    {
                                                        className:
                                                            (a.maxTokens ||
                                                                16e3) === v
                                                                ? "on"
                                                                : "",
                                                        onClick: () =>
                                                            d({ maxTokens: v }),
                                                        children: [
                                                            v / 1e3,
                                                            "k",
                                                        ],
                                                    },
                                                    v,
                                                ),
                                            ),
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "vx-sec",
                                    children: e.jsx("b", { children: "接口" }),
                                }),
                                e.jsx("div", {
                                    className: "vx-card vx-setting",
                                    children: e.jsxs("div", {
                                        className: "vx-setting-h",
                                        children: [
                                            e.jsx("b", {
                                                children:
                                                    (Be = V.api.valorant) !=
                                                        null && Be.baseUrl
                                                        ? `专用通道 · ${V.api.valorant.model || "未填写模型"}`
                                                        : "使用聊天通道",
                                            }),
                                            e.jsx("span", {
                                                children:
                                                    "在「API 设置 → 对局」中配置专用通道；留空时使用聊天通道。",
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                ],
            }),
            c === "party" &&
                e.jsx("div", {
                    className: "val-footbar",
                    children: E
                        ? e.jsxs(e.Fragment, {
                              children: [
                                  e.jsxs("button", {
                                      className: "vx-play",
                                      onClick: ge,
                                      children: [
                                          e.jsxs("span", {
                                              className: "vx-play-main",
                                              children: [
                                                  e.jsx(Ds, { size: 17 }),
                                                  "继续上一局",
                                              ],
                                          }),
                                          e.jsxs("span", {
                                              className: "vx-play-sub",
                                              children: [
                                                  "比分 ",
                                                  E.score.ally,
                                                  " : ",
                                                  E.score.enemy,
                                                  " · 第 ",
                                                  E.roundNo,
                                                  " 回合",
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsx("button", {
                                      className: "val-btn ghost wide",
                                      style: { marginTop: 8 },
                                      onClick: J,
                                      children: "不要了，重新开一局",
                                  }),
                              ],
                          })
                        : e.jsxs(e.Fragment, {
                              children: [
                                  e.jsxs("div", {
                                      className: "vx-foot-meta",
                                      children: [
                                          e.jsxs("span", {
                                              children: [
                                                  "竞技模式 · ",
                                                  Ne.label,
                                              ],
                                          }),
                                          e.jsxs("span", {
                                              children: [
                                                  o.length || 1,
                                                  " 人组队",
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsx("button", {
                                      className: "vx-play",
                                      disabled: !t || !!p || B === "pending",
                                      onClick: O,
                                      children: e.jsxs("span", {
                                          className: "vx-play-main",
                                          children: [
                                              e.jsx(Ds, { size: 18 }),
                                              B === "pending"
                                                  ? `等待 ${n} 回应`
                                                  : "开始匹配",
                                          ],
                                      }),
                                  }),
                              ],
                          }),
                }),
        ],
    });
}
function Ya({ map: s, onDone: n, onCancel: i }) {
    const [a, t] = y.useState(0);
    return (
        y.useEffect(() => {
            const l = setTimeout(() => t(1), 1600),
                r = setTimeout(() => t(2), 2500),
                o = setTimeout(() => n(), 4200);
            return () => {
                (clearTimeout(l), clearTimeout(r), clearTimeout(o));
            };
        }, [n]),
        e.jsxs("div", {
            className: "val-matching",
            children: [
                e.jsxs(Ys, {
                    mode: "wait",
                    children: [
                        a === 0 &&
                            e.jsxs(
                                ce.div,
                                {
                                    className: "m-inner",
                                    initial: { opacity: 0 },
                                    animate: { opacity: 1 },
                                    exit: { opacity: 0, y: -8 },
                                    children: [
                                        e.jsx("div", {
                                            className: "m-ring",
                                            children: e.jsx("span", {}),
                                        }),
                                        e.jsx("div", {
                                            className: "m-t",
                                            children: "正在匹配",
                                        }),
                                        e.jsx("div", {
                                            className: "m-s",
                                            children: "竞技模式 · 5v5",
                                        }),
                                    ],
                                },
                                "s0",
                            ),
                        a === 1 &&
                            e.jsxs(
                                ce.div,
                                {
                                    className: "m-inner",
                                    initial: { opacity: 0, scale: 0.94 },
                                    animate: { opacity: 1, scale: 1 },
                                    exit: { opacity: 0 },
                                    children: [
                                        e.jsx("div", {
                                            className: "m-found",
                                            children: e.jsx(qe, { size: 26 }),
                                        }),
                                        e.jsx("div", {
                                            className: "m-t",
                                            children: "找到对局",
                                        }),
                                    ],
                                },
                                "s1",
                            ),
                        a === 2 &&
                            e.jsxs(
                                ce.div,
                                {
                                    className: "m-inner",
                                    initial: { opacity: 0, y: 14 },
                                    animate: { opacity: 1, y: 0 },
                                    exit: { opacity: 0 },
                                    children: [
                                        e.jsx("div", {
                                            className: "m-s",
                                            children: "本局地图",
                                        }),
                                        e.jsx("div", {
                                            className: "m-map",
                                            children:
                                                s == null ? void 0 : s.name,
                                        }),
                                        e.jsx("div", {
                                            className: "m-mapzh",
                                            children: s == null ? void 0 : s.zh,
                                        }),
                                        e.jsx("div", {
                                            className: "m-trait",
                                            children:
                                                s == null ? void 0 : s.trait,
                                        }),
                                    ],
                                },
                                "s2",
                            ),
                    ],
                }),
                a < 2 &&
                    e.jsx("button", {
                        className: "val-btn ghost m-cancel",
                        onClick: i,
                        children: "取消匹配",
                    }),
            ],
        })
    );
}
function Wa(s) {
    var q;
    const {
            map: n,
            myAcct: i,
            charAcct: a,
            friendAccts: t,
            charName: l,
            myAgent: r,
            setMyAgent: o,
            picks: m,
            selectVoice: c,
            vibe: j,
            loadingPicks: p,
            busy: h,
            onLock: d,
            onQuit: b,
            setAgentPeek: $,
            setMapPeek: L,
        } = s,
        [D, K] = y.useState(Ks),
        [P, ie] = y.useState("party");
    (y.useEffect(() => {
        const k = setInterval(() => K((I) => (I > 0 ? I - 1 : 0)), 1e3);
        return () => clearInterval(k);
    }, []),
        y.useEffect(() => {
            var k;
            D === 0 && !h && d(r || ((k = Xs(Q)) == null ? void 0 : k.id));
        }, [D]));
    const O = [
        ...[i, a, ...t]
            .filter(Boolean)
            .map((k) => ({
                name: k.name,
                agent:
                    k.id === (i == null ? void 0 : i.id)
                        ? r
                        : (k.mainAgents || [])[0] || "",
                isMe: k.id === (i == null ? void 0 : i.id),
                isChar: k.id === (a == null ? void 0 : a.id),
                locked: k.id === (i == null ? void 0 : i.id) ? !!r : !0,
            })),
        ...(m || []).map((k) => ({
            name: k.name,
            agent: k.agent,
            note: k.note,
            locked: !0,
            stranger: !0,
        })),
    ].slice(0, 5);
    for (; O.length < 5;) O.push({ empty: !0, key: `e${O.length}` });
    const F = new Set(O.map((k) => k.agent).filter(Boolean)),
        V = an(O.map((k) => k.agent).filter(Boolean)),
        de = (c || []).filter((k) => k.channel === P);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(xs, {
                title: "选择英雄",
                sub: `${n == null ? void 0 : n.name} · ${n == null ? void 0 : n.zh}`,
                onBack: b,
                backLabel: "退出",
                right: e.jsxs("span", {
                    className: `val-count${D <= 15 ? " warn" : ""}`,
                    children: [
                        String(Math.floor(D / 60)).padStart(1, "0"),
                        ":",
                        String(D % 60).padStart(2, "0"),
                    ],
                }),
            }),
            e.jsx("div", {
                className: "val-count-bar",
                children: e.jsx("span", {
                    style: { width: `${(D / Ks) * 100}%` },
                }),
            }),
            e.jsx("div", {
                className: "val-slots",
                children: O.map((k, I) => {
                    var E;
                    return e.jsx(
                        "div",
                        {
                            className: `val-slot-card${k.isMe ? " me" : ""}${k.isChar ? " char" : ""}${k.empty ? " empty" : ""}${k.locked ? " locked" : ""}`,
                            children: k.empty
                                ? e.jsx("span", {
                                      className: "dots",
                                      children: p
                                          ? e.jsx(G, {
                                                size: 13,
                                                className: "spin",
                                            })
                                          : "—",
                                  })
                                : e.jsxs(e.Fragment, {
                                      children: [
                                          e.jsx("b", {
                                              children:
                                                  ((E = _(k.agent)) == null
                                                      ? void 0
                                                      : E.zh) || "选择中",
                                          }),
                                          e.jsx("i", {
                                              children: k.isMe
                                                  ? "我"
                                                  : k.isChar
                                                    ? l
                                                    : k.name,
                                          }),
                                          k.locked &&
                                              e.jsx("em", {
                                                  className: "lk",
                                                  children: e.jsx(qe, {
                                                      size: 10,
                                                  }),
                                              }),
                                      ],
                                  }),
                        },
                        k.key || k.name || I,
                    );
                }),
            }),
            e.jsxs("div", {
                className: "val-body agent",
                children: [
                    e.jsxs("div", {
                        className: "val-select-row",
                        children: [
                            e.jsxs("button", {
                                className: "val-chip static",
                                onClick: () => L(n),
                                children: [e.jsx(us, { size: 11 }), " 报点"],
                            }),
                            V.length > 0
                                ? e.jsxs("span", {
                                      className: "val-gap",
                                      children: [
                                          "阵容还缺：",
                                          V.map(
                                              (k) => Ye[k].split(" ")[0],
                                          ).join("、"),
                                      ],
                                  })
                                : e.jsx("span", {
                                      className: "val-gap ok",
                                      children: "阵容齐了",
                                  }),
                        ],
                    }),
                    j && e.jsx("div", { className: "val-vibe", children: j }),
                    Aa.map((k) =>
                        e.jsxs(
                            "div",
                            {
                                className: "val-agent-group",
                                children: [
                                    e.jsx("div", {
                                        className: "val-sec-title sm",
                                        children: Ye[k],
                                    }),
                                    e.jsx("div", {
                                        className: "val-agent-grid",
                                        children: en(k).map((I) => {
                                            const E = F.has(I.id) && r !== I.id;
                                            return e.jsxs(
                                                "button",
                                                {
                                                    className: `val-agent${r === I.id ? " on" : ""}${E ? " used" : ""}`,
                                                    disabled: E,
                                                    onClick: () => o(I.id),
                                                    children: [
                                                        e.jsx("b", {
                                                            children: I.zh,
                                                        }),
                                                        e.jsx("i", {
                                                            children: E
                                                                ? "队友已选"
                                                                : I.kit,
                                                        }),
                                                        e.jsx("em", {
                                                            className: "peek",
                                                            onClick: (ge) => {
                                                                (ge.stopPropagation(),
                                                                    $(I));
                                                            },
                                                            children: e.jsx(
                                                                us,
                                                                { size: 11 },
                                                            ),
                                                        }),
                                                    ],
                                                },
                                                I.id,
                                            );
                                        }),
                                    }),
                                ],
                            },
                            k,
                        ),
                    ),
                    e.jsx("div", {
                        className: "val-sec-title",
                        children: "选人阶段的麦",
                    }),
                    e.jsxs("div", {
                        className: "val-voice compact",
                        children: [
                            e.jsx("div", {
                                className: "val-voice-tabs",
                                children: sn.map((k) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            className: `t${P === k.id ? " on" : ""}`,
                                            onClick: () => ie(k.id),
                                            children: [
                                                k.label,
                                                e.jsx("span", {
                                                    children: (c || []).filter(
                                                        (I) =>
                                                            I.channel === k.id,
                                                    ).length,
                                                }),
                                            ],
                                        },
                                        k.id,
                                    ),
                                ),
                            }),
                            e.jsxs("div", {
                                className: "val-voice-log",
                                children: [
                                    p &&
                                        e.jsxs("div", {
                                            className: "val-voice-empty",
                                            children: [
                                                e.jsx(G, {
                                                    size: 13,
                                                    className: "spin",
                                                }),
                                                " 队友正在选…",
                                            ],
                                        }),
                                    !p &&
                                        de.length === 0 &&
                                        e.jsx("div", {
                                            className: "val-voice-empty",
                                            children: "这个频道没人说话",
                                        }),
                                    de.map((k, I) =>
                                        e.jsxs(
                                            "div",
                                            {
                                                className: `val-voice-line${k.isChar ? " char" : ""}`,
                                                children: [
                                                    e.jsx("b", {
                                                        children: k.name,
                                                    }),
                                                    e.jsx("span", {
                                                        children: k.text,
                                                    }),
                                                ],
                                            },
                                            I,
                                        ),
                                    ),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "val-footbar",
                children: e.jsx("button", {
                    className: "val-btn primary wide big flat",
                    disabled: !r || !!h,
                    onClick: () => d(r),
                    children:
                        h === "plan"
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx(G, { size: 16, className: "spin" }),
                                      "进入对局…",
                                  ],
                              })
                            : r
                              ? e.jsxs(e.Fragment, {
                                    children: [
                                        "锁定 ",
                                        (q = _(r)) == null ? void 0 : q.zh,
                                    ],
                                })
                              : "选一个英雄",
                }),
            }),
        ],
    });
}
function Za(s) {
    const {
            live: n,
            charName: i,
            matchTab: a,
            setMatchTab: t,
            channel: l,
            setChannel: r,
            currentPlan: o,
            busy: m,
            chooseOption: c,
            sendVoice: j,
            partyNames: p,
            setMapPeek: h,
            onAbandon: d,
            onContinue: b,
            onLeave: $,
            voicePhase: L,
            setVoicePhase: D,
        } = s,
        K = nn(n.startSide, n.roundNo),
        P = ue(n.map),
        ie = n.saidLog || [],
        te = (F, V, de) =>
            ie.filter(
                (q) => Number(q.round) === Number(F) && (q.phase || de) === V,
            ),
        O = ie.filter((F) => !F.round);
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(xs, {
                title: (P == null ? void 0 : P.name) || "对局中",
                onBack: $,
                backLabel: "大厅",
                right: e.jsx("button", {
                    className: "val-quit",
                    onClick: d,
                    children: "放弃",
                }),
            }),
            e.jsxs("div", {
                className: "val-hud",
                children: [
                    e.jsxs("button", {
                        className: "val-hud-map",
                        onClick: () => h(P),
                        children: [
                            P == null ? void 0 : P.name,
                            e.jsx(us, { size: 10 }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "val-hud-score",
                        children: [
                            e.jsxs("span", {
                                className: `s ally${n.score.ally > n.score.enemy ? " lead" : ""}`,
                                children: [
                                    e.jsx("small", { children: "我方" }),
                                    n.score.ally,
                                ],
                            }),
                            e.jsx("em", { children: ":" }),
                            e.jsxs("span", {
                                className: `s enemy${n.score.enemy > n.score.ally ? " lead" : ""}`,
                                children: [
                                    e.jsx("small", { children: "对面" }),
                                    n.score.enemy,
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "val-hud-meta",
                        children: [
                            e.jsxs("b", {
                                children: [
                                    e.jsxs("span", {
                                        className: "val-mono",
                                        children: [
                                            "ROUND ",
                                            String(n.roundNo).padStart(2, "0"),
                                        ],
                                    }),
                                    "第 ",
                                    n.roundNo,
                                    " 回合",
                                ],
                            }),
                            e.jsx("i", {
                                className: K,
                                children: K === "attack" ? "进攻" : "防守",
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "val-tabbar",
                children: e.jsx(wa, {
                    items: [
                        ["field", "战况"],
                        ["board", "记分板"],
                    ],
                    value: a,
                    onChange: t,
                }),
            }),
            e.jsxs("div", {
                className: "val-body match",
                children: [
                    a === "field" &&
                        e.jsxs(e.Fragment, {
                            children: [
                                !!O.length && e.jsx(He, { lines: O }),
                                (n.log || []).map((F) =>
                                    e.jsxs(
                                        Us.Fragment,
                                        {
                                            children: [
                                                e.jsx(He, {
                                                    lines: te(
                                                        F.round,
                                                        "pre",
                                                        "post",
                                                    ),
                                                }),
                                                e.jsx(Da, {
                                                    entry: F,
                                                    charName: i,
                                                }),
                                                e.jsx(He, {
                                                    lines: te(
                                                        F.round,
                                                        "post",
                                                        "post",
                                                    ),
                                                }),
                                            ],
                                        },
                                        F.round,
                                    ),
                                ),
                                o
                                    ? e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsxs("div", {
                                                  className: "val-sec-title",
                                                  children: [
                                                      "第 ",
                                                      n.roundNo,
                                                      " 回合",
                                                      o.phase
                                                          ? e.jsx("span", {
                                                                className:
                                                                    "val-sec-note",
                                                                children:
                                                                    o.phase,
                                                            })
                                                          : null,
                                                  ],
                                              }),
                                              !!o.premise &&
                                                  e.jsx("div", {
                                                      className: "val-premise",
                                                      children: o.premise,
                                                  }),
                                              e.jsx(He, {
                                                  lines: te(
                                                      n.roundNo,
                                                      "pre",
                                                      "pre",
                                                  ),
                                              }),
                                              m === "round"
                                                  ? e.jsxs("div", {
                                                        className:
                                                            "val-thinking",
                                                        children: [
                                                            e.jsx(G, {
                                                                size: 14,
                                                                className:
                                                                    "spin",
                                                            }),
                                                            "这回合在打…",
                                                        ],
                                                    })
                                                  : e.jsx(Va, {
                                                        plan: o,
                                                        busy: !!m,
                                                        onChoose: c,
                                                    }),
                                          ],
                                      })
                                    : e.jsxs("div", {
                                          className: "val-empty",
                                          children: [
                                              "这一批排完了。",
                                              e.jsx("br", {}),
                                              e.jsx("button", {
                                                  className:
                                                      "val-btn primary mt-3",
                                                  disabled: !!m,
                                                  onClick: b,
                                                  children:
                                                      m === "batch"
                                                          ? e.jsxs(e.Fragment, {
                                                                children: [
                                                                    e.jsx(G, {
                                                                        size: 14,
                                                                        className:
                                                                            "spin",
                                                                    }),
                                                                    "正在排…",
                                                                ],
                                                            })
                                                          : "排下一批回合",
                                              }),
                                          ],
                                      }),
                            ],
                        }),
                    a === "board" &&
                        e.jsxs("div", {
                            className: "val-kda-wrap",
                            children: [
                                e.jsx(Qe, {
                                    title: "我方",
                                    players: n.roster.ally,
                                    kda: n.kda,
                                    rounds: Math.max(1, n.roundNo - 1),
                                    mine: n.myName,
                                }),
                                e.jsx(Qe, {
                                    title: "对面",
                                    players: n.roster.enemy,
                                    kda: n.kda,
                                    rounds: Math.max(1, n.roundNo - 1),
                                }),
                                !!n.arc &&
                                    e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("div", {
                                                className: "val-sec-title sm",
                                                children: "这局的走向",
                                            }),
                                            e.jsx("div", {
                                                className: "val-narration dim",
                                                children: n.arc,
                                            }),
                                        ],
                                    }),
                                !!n.shift &&
                                    e.jsxs(e.Fragment, {
                                        children: [
                                            e.jsx("div", {
                                                className: "val-sec-title sm",
                                                children:
                                                    "你刚说的话改变了什么",
                                            }),
                                            e.jsx("div", {
                                                className: "val-narration dim",
                                                children: n.shift,
                                            }),
                                        ],
                                    }),
                                e.jsx("div", {
                                    className: "val-sec-title sm",
                                    children: "这一局",
                                }),
                                e.jsxs("div", {
                                    className: "val-points-list",
                                    children: [
                                        e.jsxs("div", {
                                            className: "val-point-row",
                                            children: [
                                                e.jsx("span", {
                                                    children: "已打回合",
                                                }),
                                                e.jsx("b", {
                                                    children: n.roundNo - 1,
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            className: "val-point-row",
                                            children: [
                                                e.jsx("span", {
                                                    children: "本局 API 调用",
                                                }),
                                                e.jsx("b", {
                                                    children: n.calls || 0,
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            className: "val-point-row",
                                            children: [
                                                e.jsx("span", {
                                                    children: "这批还剩",
                                                }),
                                                e.jsxs("b", {
                                                    children: [tn(n), " 回合"],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                ],
            }),
            a === "field" &&
                e.jsx(Ta, {
                    channel: l,
                    setChannel: r,
                    onSend: j,
                    busy: m === "voice",
                    partyNames: p,
                    roundNo: n.roundNo,
                    phase: L,
                    setPhase: D,
                }),
        ],
    });
}
function Qa({ result: s, charName: n, busy: i, onHome: a }) {
    var m, c;
    const { match: t, pts: l, rr: r } = s,
        o = t.result === "win";
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(xs, {
                title: "对局结束",
                sub: (m = ue(t.map)) == null ? void 0 : m.name,
                onBack: a,
                backLabel: "大厅",
            }),
            e.jsxs("div", {
                className: "val-result-page",
                children: [
                    e.jsxs(ce.div, {
                        className: `val-result-hero ${t.result}`,
                        initial: { opacity: 0, y: 16 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.34 },
                        children: [
                            e.jsx(ce.div, {
                                className: "val-result-badge",
                                initial: { opacity: 0, scale: 0.9 },
                                animate: { opacity: 1, scale: 1 },
                                transition: { delay: 0.08 },
                                children: o ? "这局拿下了" : "这局输了",
                            }),
                            e.jsx("div", {
                                className: "r",
                                children: o ? "胜利" : "失败",
                            }),
                            e.jsxs("div", {
                                className: "sc",
                                children: [
                                    e.jsx("b", {
                                        className: o ? "w" : "",
                                        children: t.score.ally,
                                    }),
                                    e.jsx("em", { children: ":" }),
                                    e.jsx("b", {
                                        className: o ? "" : "w",
                                        children: t.score.enemy,
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mp",
                                children: [
                                    (c = _(t.myAgent)) == null ? void 0 : c.zh,
                                    " · ",
                                    t.myKda.k,
                                    "/",
                                    t.myKda.d,
                                    "/",
                                    t.myKda.a,
                                    " · ",
                                    t.rounds,
                                    " 回合",
                                    t.mvp === t.myName &&
                                        e.jsx("span", {
                                            className: "mvp",
                                            children: "MVP",
                                        }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "val-body",
                        children: [
                            r &&
                                e.jsxs(ce.div, {
                                    className: `val-rr${r.delta >= 0 ? " up" : " down"}`,
                                    initial: { opacity: 0, x: -10 },
                                    animate: { opacity: 1, x: 0 },
                                    transition: { delay: 0.15 },
                                    children: [
                                        r.delta >= 0
                                            ? e.jsx(Kn, { size: 15 })
                                            : e.jsx(Hn, { size: 15 }),
                                        e.jsxs("b", {
                                            children: [
                                                r.delta >= 0 ? "+" : "",
                                                r.delta,
                                                " RR",
                                            ],
                                        }),
                                        e.jsx("span", {
                                            children: r.promoted
                                                ? `升到 ${r.to}`
                                                : r.demoted
                                                  ? `掉到 ${r.to}`
                                                  : r.to,
                                        }),
                                    ],
                                }),
                            e.jsxs("div", {
                                className: "val-sec-title",
                                children: [
                                    "本场加分 ",
                                    e.jsxs("span", {
                                        className: "val-sec-note",
                                        children: ["+", l.total],
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "val-points-list",
                                children: l.items.map((j, p) =>
                                    e.jsxs(
                                        ce.div,
                                        {
                                            className: "val-point-row",
                                            initial: { opacity: 0 },
                                            animate: { opacity: 1 },
                                            transition: { delay: 0.06 * p },
                                            children: [
                                                e.jsx("span", {
                                                    children: j.label,
                                                }),
                                                e.jsxs("b", {
                                                    children: ["+", j.value],
                                                }),
                                            ],
                                        },
                                        p,
                                    ),
                                ),
                            }),
                            !!(t.charMoments || []).length &&
                                e.jsxs(e.Fragment, {
                                    children: [
                                        e.jsxs("div", {
                                            className: "val-sec-title",
                                            children: [n, " 在这局里"],
                                        }),
                                        t.charMoments.map((j, p) =>
                                            e.jsx(
                                                "div",
                                                {
                                                    className:
                                                        "val-char-moment flat",
                                                    children: e.jsx("div", {
                                                        className: "b",
                                                        children: j,
                                                    }),
                                                },
                                                p,
                                            ),
                                        ),
                                    ],
                                }),
                            e.jsxs("div", {
                                className: "val-sec-title",
                                children: [
                                    "赛后 · 房间麦",
                                    i === "post" &&
                                        e.jsx("span", {
                                            className: "val-sec-note",
                                            children: "他在说…",
                                        }),
                                ],
                            }),
                            (t.postLines || []).length === 0
                                ? e.jsx("div", {
                                      className: "val-narration dim",
                                      children:
                                          i === "post" ? "…" : "（他没说话）",
                                  })
                                : t.postLines.map((j, p) =>
                                      e.jsx(
                                          ce.div,
                                          {
                                              className: "val-post-line",
                                              initial: { opacity: 0, y: 6 },
                                              animate: { opacity: 1, y: 0 },
                                              transition: { delay: 0.12 * p },
                                              children: j,
                                          },
                                          p,
                                      ),
                                  ),
                            !!t.highlights.length &&
                                e.jsxs(e.Fragment, {
                                    children: [
                                        e.jsx("div", {
                                            className: "val-sec-title",
                                            children: "这局记住了",
                                        }),
                                        e.jsx("div", {
                                            className: "val-narration",
                                            children: t.highlights.join("；"),
                                        }),
                                    ],
                                }),
                            e.jsx("div", {
                                className: "val-sec-title",
                                children: "记忆",
                            }),
                            e.jsx("div", {
                                className: "val-hint-box",
                                children: s.flush
                                    ? e.jsxs(e.Fragment, {
                                          children: [
                                              "已写进记忆：",
                                              e.jsx("br", {}),
                                              t.memoryLine,
                                          ],
                                      })
                                    : e.jsxs(e.Fragment, {
                                          children: [
                                              "设置的是每 ",
                                              s.every,
                                              " 把记一次，现在攒了 ",
                                              s.pendingAfter,
                                              " 把 —— 还没写进记忆。",
                                          ],
                                      }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "val-footbar",
                children: e.jsx("button", {
                    className: "val-btn primary wide big flat",
                    onClick: a,
                    children: "回到大厅",
                }),
            }),
        ],
    });
}
function ii({ onBack: s }) {
    const {
            state: n,
            valPatch: i,
            valUpsertAccount: a,
            valRemoveAccount: t,
            valSetLive: l,
            valArchiveMatch: r,
            patchChar: o,
        } = Bn(),
        m = Mn(),
        c = n.valorant || {},
        j = c.accounts || [],
        p = c.party || { me: null, char: null, friends: [] },
        h = c.live,
        d = y.useMemo(
            () =>
                (c.charId && n.characters.find((f) => f.id === c.charId)) ||
                n.characters.find((f) => f.id === n.activeCharId) ||
                n.characters[0] ||
                null,
            [n.characters, n.activeCharId, c.charId],
        ),
        b = d ? Je(d) : "TA",
        $ = zn(n.me) || "我",
        L = c.server || Fs(d == null ? void 0 : d.nationality) || Z,
        D = ds(L),
        K = y.useCallback(
            (u) => ((u == null ? void 0 : u.server) || Z) === L,
            [L],
        ),
        P = Js.usableLane(n.api.valorant, n.api.chat),
        [ie, te] = y.useState(h ? "match" : "lobby"),
        [O, F] = y.useState(1),
        V = y.useCallback((u, f = 1) => {
            (F(f), te(u));
        }, []),
        [de, q] = y.useState("party"),
        [k, I] = y.useState("field"),
        [E, ge] = y.useState("pre");
    y.useEffect(() => {
        ge("pre");
    }, [h == null ? void 0 : h.roundNo]);
    const [J, B] = y.useState(""),
        [Re, Te] = y.useState(null),
        [ye, Ve] = y.useState(null),
        Ne = y.useCallback(
            (u) => {
                !u ||
                    u === L ||
                    i((f) => {
                        const x =
                                f.server ||
                                Fs(d == null ? void 0 : d.nationality) ||
                                Z,
                            g = {
                                ...(f.partiesByServer || {}),
                                [x]: f.party || {
                                    me: null,
                                    char: null,
                                    friends: [],
                                },
                            };
                        return {
                            server: u,
                            partiesByServer: g,
                            party: g[u] || {
                                me: null,
                                char: null,
                                friends: [],
                            },
                            invite: null,
                        };
                    });
            },
            [L, i, d == null ? void 0 : d.nationality],
        ),
        [De, le] = y.useState(null),
        [Ee, me] = y.useState(null),
        [Be, v] = y.useState(null),
        [w, ke] = y.useState([]),
        [Oe, fs] = y.useState(""),
        [rn, vs] = y.useState("party"),
        [Me, cn] = y.useState(null),
        [gs, Fe] = y.useState(null),
        [ys, Ns] = y.useState([]),
        [on, ks] = y.useState([]),
        [$s, As] = y.useState([]),
        [Ss, Cs] = y.useState(""),
        [un, ws] = y.useState(!1),
        [Bs, ss] = y.useState(null),
        [dn, Ms] = y.useState(!1),
        [mn, ns] = y.useState(!1),
        as = y.useCallback((u) => j.find((f) => f.id === u) || null, [j]),
        T = as(p.me),
        R = as(p.char),
        X = (p.friends || []).map(as).filter(Boolean),
        zs = y.useMemo(
            () =>
                j.filter(
                    (u) =>
                        !u.charId || u.charId === (d == null ? void 0 : d.id),
                ),
            [j, d],
        ),
        Ls = y.useMemo(() => zs.filter((u) => u.real && K(u)), [zs, K]),
        hn = y.useMemo(() => {
            const u = (g) =>
                    Je(n.characters.find((N) => N.id === g) || {}) ||
                    "已删除的角色",
                f = [],
                x = [L, ...we.map((g) => g.id).filter((g) => g !== L)];
            for (const g of x) {
                const N = j.filter((A) => (A.server || Z) === g);
                if (!N.length) continue;
                const S = new Map(),
                    C = [];
                for (const A of N) {
                    if (!A.charId) {
                        C.push(A);
                        continue;
                    }
                    (S.has(A.charId) || S.set(A.charId, []),
                        S.get(A.charId).push(A));
                }
                const z = ds(g).label + (g === L ? "（当前）" : "");
                C.length &&
                    f.push({
                        key: `${g}_free`,
                        label: `${z} · 通用`,
                        items: C,
                    });
                for (const [A, M] of S.entries())
                    f.push({
                        key: `${g}_${A}`,
                        label: `${z} · 绑定：${u(A)}`,
                        items: M,
                    });
            }
            return f;
        }, [j, n.characters, L]),
        re = y.useMemo(
            () => [T, R, ...X].filter(Boolean).map((u) => u.name),
            [T, R, X],
        ),
        U = y.useMemo(() => Sa(d), [d]),
        Y = y.useMemo(() => {
            try {
                return Ln({ only: Pn });
            } catch {
                return "";
            }
        }, []),
        W = y.useMemo(() => {
            var f;
            let u = "";
            try {
                u =
                    ((f = In(d == null ? void 0 : d.id)) == null
                        ? void 0
                        : f.outputLanguage) || "";
            } catch {}
            return Qn({
                serverId: L,
                nationality: (d == null ? void 0 : d.nationality) || "",
                outputLanguage: u,
                charName: b,
                meName: $,
            });
        }, [
            d == null ? void 0 : d.id,
            d == null ? void 0 : d.nationality,
            b,
            $,
            L,
        ]),
        Ps = y.useMemo(() => Ca(d, n), [d, n]),
        _e = Ps.context,
        is = Ps.hits,
        pe = () =>
            P != null && P.baseUrl
                ? !1
                : (m(
                      "先在 API 设置 → 对局 里配好通道（留空会走聊天通道）",
                      "error",
                  ),
                  !0),
        xn = y.useCallback(() => {
            (i((u) => ({ calls: (u.calls || 0) + 1 })),
                l((u) => u && { ...u, calls: (u.calls || 0) + 1 }));
        }, [i, l]),
        $e = y.useRef(null);
    y.useEffect(
        () => () => {
            var u;
            return (u = $e.current) == null ? void 0 : u.abort();
        },
        [],
    );
    const jn = y.useCallback(() => {
            var u;
            ((u = $e.current) == null || u.abort(), ($e.current = null), B(""));
        }, []),
        ee = async (u, f, x) => {
            xn();
            const g = new AbortController();
            $e.current = g;
            try {
                const N = await Js.chat(
                    P,
                    [
                        { role: "system", content: u },
                        { role: "user", content: f },
                    ],
                    {
                        max_tokens: x || c.maxTokens || 16e3,
                        fallback: n.api.chat,
                        signal: g.signal,
                    },
                );
                return Wn(N.content);
            } finally {
                $e.current === g && ($e.current = null);
            }
        },
        ts = y.useCallback(
            (u, f) =>
                [
                    ...(u.partyVoice || []).map((x) => ({
                        ...x,
                        channel: "party",
                    })),
                    ...(u.teamVoice || []).map((x) => ({
                        ...x,
                        channel: "team",
                    })),
                    ...(u.allVoice || []).map((x) => ({
                        ...x,
                        channel: "all",
                    })),
                ]
                    .map((x) => ({
                        channel: x.channel,
                        name: String(x.name || "?"),
                        text: String(x.text || ""),
                        isChar: !!R && x.name === R.name,
                        round: f ? f.round : h == null ? void 0 : h.roundNo,
                        phase: f ? f.phase : "pre",
                        at: Date.now(),
                    }))
                    .filter((x) => x.text),
            [R, h == null ? void 0 : h.roundNo],
        ),
        Ke = async (u, f, x = "", g = "", N = null) => {
            if (pe()) return null;
            B(`acct:${f}`);
            try {
                const S = j.filter(
                        (A) =>
                            A.owner === u &&
                            (u !== "char" ||
                                A.charId === (d == null ? void 0 : d.id)),
                    ),
                    C = await ee(
                        qn({
                            owner: u,
                            ownerName:
                                g ||
                                (u === "char" ? b : u === "me" ? $ : "朋友"),
                            personaBlock: u === "char" ? U : "",
                            coreBlock: u === "char" ? Y : "",
                            langBlock: u === "char" ? W : "",
                            memoryHits: is,
                            memoryBlock: _e,
                            hint: x,
                            existing: S,
                            seed: N,
                        }),
                        "生成。",
                        700,
                    );
                if (!C) return (m("没解析出账号资料，再试一次", "error"), null);
                const z = {
                    ..._s(C, u, g),
                    ...(N != null && N.name ? { name: N.name } : {}),
                    ...(N != null && N.rank ? { rank: N.rank } : {}),
                    ...(N != null && N.note ? { note: N.note } : {}),
                    id: Le("va_"),
                    charId: u === "char" ? (d == null ? void 0 : d.id) : void 0,
                    createdAt: Date.now(),
                    server: L,
                };
                return (
                    a(z),
                    i((A) => ({
                        party:
                            f === "me"
                                ? { ...A.party, me: z.id }
                                : f === "char"
                                  ? { ...A.party, char: z.id }
                                  : {
                                        ...A.party,
                                        friends: [
                                            ...(A.party.friends || []),
                                            z.id,
                                        ],
                                    },
                    })),
                    z
                );
            } catch (S) {
                return (fe(S) || m(S.message || "生成失败", "error"), null);
            } finally {
                B("");
            }
        },
        Ae = c.invite || null,
        pn = async () => {
            if (pe()) return;
            if (!d) {
                m("先去联系人里建一个角色", "error");
                return;
            }
            if (!T) {
                m("先把自己的号填好", "error");
                return;
            }
            B("invite");
            const u = Le("m_"),
                f = Date.now();
            (o(d.id, (x) => ({
                messages: [
                    ...(x.messages || []),
                    {
                        id: u,
                        role: "user",
                        type: "game_invite_card",
                        content: "",
                        status: "pending",
                        createdAt: f,
                    },
                ],
            })),
                i({
                    invite: { status: "pending", at: f, msgId: u, reason: "" },
                }));
            try {
                const x = (d.messages || [])
                        .slice(-16)
                        .filter(
                            (z) =>
                                z.role !== "system" &&
                                (z.type === "text" ||
                                    z.type === "voice" ||
                                    !z.type),
                        )
                        .map((z) => ({
                            who: z.role === "user" ? "me" : "char",
                            text: z.content,
                            at: z.createdAt,
                        })),
                    g = await ee(
                        $a({
                            personaBlock: U,
                            coreBlock: Y,
                            langBlock: W,
                            memoryHits: is,
                            recentChat: x,
                            charName: b,
                            meName: $,
                            myAcct: T,
                            nowText: new Date().toLocaleString("zh-CN", {
                                hour: "2-digit",
                                minute: "2-digit",
                                weekday: "long",
                            }),
                        }),
                        "接不接？",
                        800,
                    ),
                    N = (g == null ? void 0 : g.accept) === !0,
                    S = Array.isArray(g == null ? void 0 : g.reply)
                        ? g.reply.map(String).filter(Boolean)
                        : [],
                    C = N ? "accepted" : "declined";
                (o(d.id, (z) => ({
                    messages: [
                        ...(z.messages || []).map((A) =>
                            A.id === u ? { ...A, status: C } : A,
                        ),
                        ...S.map((A, M) => ({
                            id: Le("m_"),
                            role: "assistant",
                            type: "text",
                            content: A,
                            createdAt: Date.now() + M,
                        })),
                    ],
                })),
                    i({
                        invite: {
                            status: C,
                            at: Date.now(),
                            msgId: u,
                            reason: String(
                                (g == null ? void 0 : g.reason) || "",
                            ),
                        },
                    }),
                    N
                        ? (m(`${b} 进队了`),
                          R || (await Ke("char", "char", "", b)))
                        : m(`${b} 这次没来`));
            } catch (x) {
                (fe(x) || m(x.message || "邀请没发出去", "error"),
                    i({ invite: null }),
                    o(d.id, (g) => ({
                        messages: (g.messages || []).filter((N) => N.id !== u),
                    })));
            } finally {
                B("");
            }
        },
        bn = async (u = "") => {
            var f;
            if (!pe()) {
                B("acct:all");
                try {
                    const x = X.map((M) => ({ name: M.name, note: M.note })),
                        g = {};
                    (T != null &&
                        T.rank &&
                        (g.me = { name: T.name, rank: T.rank, note: T.note }),
                        X.forEach((M, se) => {
                            M.rank &&
                                (g[`friend${se}`] = {
                                    name: M.name,
                                    rank: M.rank,
                                    note: M.note,
                                });
                        }));
                    const N = await ee(
                            ya({
                                meName: $,
                                charName: d ? b : "",
                                friends: x,
                                personaBlock: U,
                                coreBlock: Y,
                                langBlock: W,
                                memoryHits: is,
                                memoryBlock: _e,
                                hint: u,
                                seeds: g,
                            }),
                            "生成整队。",
                            2400,
                        ),
                        S = (N == null ? void 0 : N.accounts) || N;
                    if (!S || typeof S != "object") {
                        m("没解析出账号，再试一次", "error");
                        return;
                    }
                    const C = {},
                        z = (M, se, ze) => {
                            if (!S[M]) return null;
                            const ne = {
                                ..._s(S[M], se, ze),
                                id: Le("va_"),
                                charId:
                                    se === "char"
                                        ? d == null
                                            ? void 0
                                            : d.id
                                        : void 0,
                                createdAt: Date.now(),
                                server: L,
                            };
                            return (a(ne), (C[M] = ne.id), ne);
                        };
                    (z("me", "me", $), d && z("char", "char", b));
                    const A = [];
                    for (let M = 0; M < Math.max(x.length, 0); M++) {
                        const se = z(
                            `friend${M}`,
                            "friend",
                            ((f = x[M]) == null ? void 0 : f.name) || "",
                        );
                        se && A.push(se.id);
                    }
                    (i((M) => ({
                        party: {
                            me: C.me || M.party.me,
                            char: C.char || M.party.char,
                            friends: A.length ? A : M.party.friends,
                        },
                    })),
                        m("整队账号生成好了"));
                } catch (x) {
                    fe(x) || m(x.message || "生成失败", "error");
                } finally {
                    B("");
                }
            }
        },
        fn = async () => {
            const u = Oe.trim();
            if (!u || J || pe()) return;
            if (!d) {
                m("先去联系人里建一个角色", "error");
                return;
            }
            fs("");
            const f = { who: "me", text: u, at: Date.now() };
            (ke((x) => [...x, f]), B("lobby"));
            try {
                const x =
                        (await ee(
                            na({
                                personaBlock: U,
                                coreBlock: Y,
                                langBlock: W,
                                memoryBlock: _e,
                                charName: b,
                                meName: $,
                                charAcct: R,
                                history: [...w, f],
                                text: u,
                            }),
                            u,
                            700,
                        )) || {},
                    g = Array.isArray(x.reply)
                        ? x.reply
                        : x.reply
                          ? [String(x.reply)]
                          : [];
                if (
                    (ke((N) => [
                        ...N,
                        ...g.map((S) => ({
                            who: "char",
                            text: String(S),
                            at: Date.now(),
                        })),
                    ]),
                    x.action === "new_account" || x.action === "edit_account")
                ) {
                    B("");
                    const N = await Ke("char", "char", x.hint || u, b);
                    N && m(`${b} 换成了 ${N.name}#${N.tag}`);
                }
            } catch (x) {
                fe(x) || m(x.message || "没聊通", "error");
            } finally {
                B("");
            }
        },
        vn = () => {
            if (!T) {
                m("先把自己的号填好", "error");
                return;
            }
            (cn(Es()),
                Fe(null),
                Ns([]),
                ks([]),
                As([]),
                Cs(""),
                V("matching", 1));
        },
        gn = y.useCallback(async () => {
            if ((V("agent", 1), !!(P != null && P.baseUrl))) {
                ws(!0);
                try {
                    const u = [
                            { name: T.name, isMe: !0 },
                            R
                                ? {
                                      name: R.name,
                                      agent: (R.mainAgents || [])[0] || "",
                                      isChar: !0,
                                  }
                                : null,
                            ...X.map((x) => ({
                                name: x.name,
                                agent: (x.mainAgents || [])[0] || "",
                            })),
                        ].filter(Boolean),
                        f = await ee(
                            ja({
                                mapId: (Me || {}).id,
                                allySlots: u,
                                myAgent: null,
                                personaBlock: U,
                                coreBlock: Y,
                                langBlock: W,
                                charName: b,
                                meName: $,
                                partyNames: re,
                            }),
                            "开始选人。",
                            1800,
                        );
                    f &&
                        (Ns(
                            (f.allies || []).map((x) => ({
                                name: String(x.name || "?"),
                                agent: String(x.agent || ""),
                                note: String(x.note || ""),
                            })),
                        ),
                        ks(
                            (f.enemy || []).map((x) => ({
                                name: String(x.name || "?"),
                                agent: String(x.agent || ""),
                                note: String(x.note || ""),
                            })),
                        ),
                        As(ts(f)),
                        Cs(String(f.vibe || "")));
                } catch {
                } finally {
                    ws(!1);
                }
            }
        }, [P, T, R, X, Me, U, Y, W, b, $, re, ts]),
        yn = async (u) => {
            if (pe()) return;
            const f = u || gs;
            if (!f) {
                m("先选一个英雄", "error");
                return;
            }
            Fe(f);
            const x = Me || Es();
            B("plan");
            try {
                const g = [
                        { name: T.name, agent: f, isMe: !0, isParty: !0 },
                        R
                            ? {
                                  name: R.name,
                                  agent: (R.mainAgents || [])[0] || "omen",
                                  isChar: !0,
                                  isParty: !0,
                              }
                            : null,
                        ...X.map((z) => ({
                            name: z.name,
                            agent: (z.mainAgents || [])[0] || "sage",
                            isParty: !0,
                        })),
                        ...ys,
                    ].filter(Boolean),
                    { ally: N, enemy: S } = va({
                        ally: g,
                        enemy: on,
                        serverId: L,
                    }),
                    C = await ee(
                        Xn({
                            mapId: x.id,
                            ally: N,
                            enemy: S,
                            vibe: Ss,
                            personaBlock: U,
                            coreBlock: Y,
                            langBlock: W,
                            memoryBlock: _e,
                            charName: b,
                            meName: $,
                            partyNames: re,
                        }),
                        "开一局。",
                    );
                if (!C || !Array.isArray(C.rounds) || !C.rounds.length) {
                    m("对局没生成出来，再试一次", "error");
                    return;
                }
                (l({
                    id: Le("vm_"),
                    charId: (d == null ? void 0 : d.id) || null,
                    at: Date.now(),
                    map: x.id,
                    startSide: C.side === "defense" ? "defense" : "attack",
                    side: C.side === "defense" ? "defense" : "attack",
                    roundNo: 1,
                    score: { ally: 0, enemy: 0 },
                    myName: T.name,
                    myAgent: f,
                    roster: { ally: N, enemy: S },
                    kda: {},
                    arc: String(C.arc || ""),
                    keyPlayer: String(C.keyPlayer || ""),
                    turningPoints: Array.isArray(C.turningPoints)
                        ? C.turningPoints
                        : [],
                    plan: C.rounds,
                    log: [],
                    saidLog: $s,
                    acctIds: [p.me, p.char, ...(p.friends || [])].filter(
                        Boolean,
                    ),
                }),
                    I("field"),
                    vs("party"),
                    V("match", 1));
            } catch (g) {
                fe(g) || m(g.message || "开局失败", "error");
            } finally {
                B("");
            }
        },
        Nn = y.useMemo(() => {
            if (!h) return null;
            const u = h.plan || [];
            return u.find((f) => Number(f.round) === h.roundNo) || u[0] || null;
        }, [h]),
        Is = async (u) => {
            B("batch");
            try {
                const f = await ee(
                    ga({
                        mapId: u.map,
                        live: u,
                        batchRounds: c.batchRounds || es,
                        personaBlock: U,
                        coreBlock: Y,
                        langBlock: W,
                        charName: b,
                        meName: $,
                        partyNames: re,
                    }),
                    `排第 ${u.roundNo} 回合往后。`,
                );
                if (!f || !Array.isArray(f.rounds) || !f.rounds.length) {
                    m('下一批没排出来，点一下"继续"再试', "error");
                    return;
                }
                l((x) => ({
                    ...x,
                    arc: f.arc ? String(f.arc) : x.arc,
                    plan: rs(x.plan, f.rounds, x.roundNo),
                }));
            } catch (f) {
                fe(f) || m(f.message || "排下一批失败", "error");
            } finally {
                B("");
            }
        },
        kn = async (u) => {
            if (!h || J) return;
            if (u.custom) {
                if (pe()) return;
                B("round");
                try {
                    const x = await ee(
                        ea({
                            mapId: h.map,
                            live: h,
                            chosen: u,
                            personaBlock: U,
                            coreBlock: Y,
                            langBlock: W,
                            charName: b,
                            meName: $,
                            partyNames: re,
                        }),
                        `我选：${u.label}`,
                    );
                    if (!x) {
                        m("这回合没跑出来，再点一次", "error");
                        return;
                    }
                    const g = {
                            ...u,
                            win: x.win !== void 0 ? !!x.win : !0,
                            outcome: String(x.narration || ""),
                            charMoment: String(x.charMoment || ""),
                            firstBlood: String(x.firstBlood || ""),
                            clutch: String(x.clutch || ""),
                            kda: x.kda || [],
                            partyVoice: x.partyVoice || [],
                            teamVoice: x.teamVoice || [],
                            allVoice: x.allVoice || [],
                        },
                        N = Gs(h, g, R == null ? void 0 : R.name);
                    (Array.isArray(x.rounds) &&
                        x.rounds.length &&
                        (N.plan = rs(h.plan, x.rounds, N.roundNo)),
                        x.arc && (N.arc = String(x.arc)),
                        l(N),
                        await Rs(N));
                } catch (x) {
                    fe(x) || m(x.message || "这回合失败了", "error");
                } finally {
                    B("");
                }
                return;
            }
            const f = Gs(h, u, R == null ? void 0 : R.name);
            (l(f), await Rs(f));
        },
        Rs = async (u) => {
            const f = ca(u.score);
            if (f) {
                An(u, f);
                return;
            }
            (oa(u.roundNo) && m("半场交换 —— 换边了"),
                tn(u) === 0 && (await Is(u)));
        },
        $n = async (u, f, x) => {
            if (!h || J || pe()) return;
            const g =
                    x && Number.isFinite(x.round)
                        ? x
                        : { round: h.roundNo, phase: "pre" },
                N = {
                    channel: f,
                    name: h.myName,
                    text: u,
                    isMe: !0,
                    round: g.round,
                    phase: g.phase,
                    at: Date.now(),
                };
            (l((S) => ({ ...S, saidLog: [...(S.saidLog || []), N] })),
                B("voice"));
            try {
                const S =
                    (await ee(
                        sa({
                            mapId: h.map,
                            live: { ...h, saidLog: [...(h.saidLog || []), N] },
                            channel: f,
                            text: u,
                            meName: h.myName,
                            personaBlock: U,
                            coreBlock: Y,
                            langBlock: W,
                            charName: b,
                            partyNames: re,
                        }),
                        u,
                        1800,
                    )) || {};
                (l((C) => ({
                    ...C,
                    saidLog: [...(C.saidLog || []), ...ts(S, g)],
                    plan:
                        Array.isArray(S.rounds) && S.rounds.length
                            ? rs(C.plan, S.rounds, C.roundNo)
                            : C.plan,
                    shift: S.shift ? String(S.shift) : C.shift,
                })),
                    S.shift && m(String(S.shift).slice(0, 40)));
            } catch (S) {
                m(S.message || "没说出去", "error");
            } finally {
                B("");
            }
        },
        An = async (u, f) => {
            var Vs;
            const x = ((Vs = u.kda) == null ? void 0 : Vs[u.myName]) || {
                    k: 0,
                    d: 0,
                    a: 0,
                },
                g = u.roundNo - 1,
                N = Object.entries(u.kda || {})
                    .map(([H, be]) => ({ name: H, acs: We(be, g) }))
                    .sort((H, be) => be.acs - H.acs)[0],
                S = We(x, g),
                C = (N == null ? void 0 : N.name) === u.myName,
                z = da({
                    result: f,
                    score: u.score,
                    myKda: x,
                    rounds: g,
                    withChar: !!R,
                    mvp: C,
                }),
                A = T ? ia(T, aa({ result: f, acs: S, mvp: C })) : null,
                M = {
                    id: u.id,
                    charId: u.charId,
                    at: Date.now(),
                    map: u.map,
                    myAgent: u.myAgent,
                    myName: u.myName,
                    score: u.score,
                    result: f,
                    rounds: g,
                    myKda: x,
                    kda: u.kda,
                    roster: u.roster,
                    log: u.log,
                    saidLog: u.saidLog,
                    highlights: xa(u.log),
                    charMoments: (u.log || [])
                        .map((H) => H.charMoment)
                        .filter(Boolean)
                        .slice(-4),
                    points: z.total,
                    mvp: (N == null ? void 0 : N.name) || "",
                    rr: A
                        ? {
                              delta: A.delta,
                              from: A.from,
                              to: A.to,
                              promoted: A.promoted,
                              demoted: A.demoted,
                          }
                        : null,
                    postLines: [],
                },
                se = Math.max(1, Number(c.memoryEvery) || 1),
                ze = c.pending || [],
                ne = la(ze.length + 1, se),
                wn = ne
                    ? [...(c.matches || []).filter((H) => ze.includes(H.id)), M]
                    : [M],
                Ts = ne ? ta(wn, $, b) : "";
            if (
                (r({
                    match: M,
                    points: z.total,
                    usedAccountIds: u.acctIds,
                    memoryLine: Ts,
                    flush: ne,
                    rrAccount: A
                        ? { id: T.id, rank: A.acct.rank, rr: A.acct.rr }
                        : null,
                }),
                ss({
                    match: { ...M, memoryLine: ne ? Ts : "" },
                    pts: z,
                    rr: A,
                    flush: ne,
                    every: se,
                    pendingAfter: ne ? 0 : ze.length + 1,
                }),
                V("result", 1),
                d && P != null && P.baseUrl)
            ) {
                B("post");
                try {
                    const H = await ee(
                            ra({
                                match: M,
                                personaBlock: U,
                                coreBlock: Y,
                                langBlock: W,
                                charName: b,
                                meName: $,
                                rr: A,
                                partyNames: re,
                            }),
                            "说两句。",
                            800,
                        ),
                        be = Array.isArray(H == null ? void 0 : H.lines)
                            ? H.lines.map(String).filter(Boolean)
                            : [];
                    be.length &&
                        (ss(
                            (Se) =>
                                Se && {
                                    ...Se,
                                    match: { ...Se.match, postLines: be },
                                },
                        ),
                        i((Se) => ({
                            matches: (Se.matches || []).map((ls) =>
                                ls.id === M.id ? { ...ls, postLines: be } : ls,
                            ),
                        })));
                } catch {
                } finally {
                    B("");
                }
            }
        },
        Sn = () => {
            (l(null), V("lobby", -1), m("这局不算了"));
        },
        Cn = {
            lobby: e.jsx(Ua, {
                state: n,
                val: c,
                charName: b,
                meName: $,
                server: L,
                serverMeta: D,
                switchServer: Ne,
                myAcct: T,
                charAcct: R,
                friendAccts: X,
                partyNames: re,
                realAccounts: Ls,
                lobbyTab: de,
                setLobbyTab: q,
                busy: J,
                genAccount: Ke,
                valPatch: i,
                valRemoveAccount: t,
                setEditing: Te,
                setPicking: Ve,
                setDetail: v,
                lobbyChat: w,
                lobbyText: Oe,
                setLobbyText: fs,
                sendLobby: fn,
                onStart: vn,
                onBack: s,
                genParty: bn,
                onSwitchChar: () => Ms(!0),
                onAddFriend: () => ns(!0),
                vaultGroups: hn,
                live: h,
                party: p,
                inviteStatus: (Ae == null ? void 0 : Ae.status) || null,
                inviteReason: (Ae == null ? void 0 : Ae.reason) || "",
                sendInvite: pn,
                onResume: () => {
                    (I("field"), V("match", 1));
                },
                onDropLive: () => {
                    (l(null), m("那局不要了"));
                },
            }),
            matching: e.jsx(Ya, {
                map: Me,
                onDone: gn,
                onCancel: () => V("lobby", -1),
            }),
            agent: e.jsx(Wa, {
                map: Me,
                myAcct: T,
                charAcct: R,
                friendAccts: X,
                charName: b,
                myAgent: gs,
                setMyAgent: Fe,
                picks: ys,
                selectVoice: $s,
                vibe: Ss,
                loadingPicks: un,
                busy: J,
                onLock: yn,
                onQuit: () => V("lobby", -1),
                setAgentPeek: le,
                setMapPeek: me,
            }),
            match: h
                ? e.jsx(Za, {
                      live: h,
                      charName: b,
                      matchTab: k,
                      setMatchTab: I,
                      channel: rn,
                      setChannel: vs,
                      currentPlan: Nn,
                      busy: J,
                      chooseOption: kn,
                      sendVoice: $n,
                      voicePhase: E,
                      setVoicePhase: ge,
                      partyNames: re,
                      setMapPeek: me,
                      onAbandon: Sn,
                      onContinue: () => Is(h),
                      onLeave: () => V("lobby", -1),
                  })
                : null,
            result: Bs
                ? e.jsx(Qa, {
                      result: Bs,
                      charName: b,
                      busy: J,
                      onHome: () => {
                          (ss(null), q("party"), V("lobby", -1));
                      },
                  })
                : null,
        };
    return e.jsxs("div", {
        className: "val-root",
        children: [
            e.jsx(Ys, {
                initial: !1,
                custom: O,
                children: e.jsx(
                    ce.div,
                    {
                        className: "val-page",
                        custom: O,
                        variants: Oa,
                        initial: "enter",
                        animate: "center",
                        exit: "exit",
                        transition: Fa,
                        children: Cn[ie],
                    },
                    ie,
                ),
            }),
            !!J &&
                e.jsxs("button", {
                    className: "val-stop-bar",
                    onClick: jn,
                    children: [
                        e.jsx("span", { className: "val-stop-mark" }),
                        e.jsx("span", { children: "正在生成 · 点这里停下" }),
                    ],
                }),
            e.jsx(Ba, {
                open: !!Re,
                acct: Re,
                chars: n.characters,
                onClose: () => Te(null),
                onSave: (u) => a(u),
            }),
            e.jsx(za, {
                open: dn,
                chars: n.characters,
                currentId: d == null ? void 0 : d.id,
                onClose: () => Ms(!1),
                onPick: (u) => {
                    (i({
                        charId: u,
                        invite: null,
                        party: { me: null, char: null, friends: [] },
                    }),
                        ke([]));
                },
            }),
            e.jsx(La, {
                open: mn,
                busy: J.startsWith("acct:"),
                onClose: () => ns(!1),
                onCreate: async (u) => {
                    (ns(!1),
                        await Ke(
                            "friend",
                            `f${X.length}`,
                            "",
                            u.name || "",
                            u,
                        ));
                },
            }),
            e.jsx(Ma, {
                open: ye !== null,
                accounts: Ls,
                onClose: () => Ve(null),
                onPick: (u) =>
                    i((f) => ({
                        party:
                            ye === "me"
                                ? { ...f.party, me: u.id }
                                : ye === "char"
                                  ? { ...f.party, char: u.id }
                                  : {
                                        ...f.party,
                                        friends: (f.party.friends || []).map(
                                            (x, g) => (g === ye ? u.id : x),
                                        ),
                                    },
                    })),
            }),
            e.jsx(Pa, {
                open: !!De,
                agent: De,
                onClose: () => le(null),
                onLock: Fe,
            }),
            e.jsx(Ia, { open: !!Ee, map: Ee, onClose: () => me(null) }),
            e.jsx(Ea, {
                open: !!Be,
                match: Be,
                onClose: () => v(null),
                charName: b,
            }),
        ],
    });
}
export { ii as default };
