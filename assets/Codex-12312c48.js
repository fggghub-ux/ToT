import { r as f, j as s, a as ss, R as ce } from "./vendor-react-95fb27ea.js";
import {
    bw as ts,
    bx as ns,
    by as as,
    bz as rs,
    bA as os,
    bB as ls,
    bC as cs,
    bD as is,
    bE as ds,
    f as Be,
    bF as hs,
    bG as us,
    bH as ms,
    bI as ps,
    bJ as xs,
    bK as gs,
    bL as fs,
    bM as bs,
    ax as Le,
    ay as Ue,
    bN as js,
    bO as ie,
    bP as ys,
    bQ as ws,
    c as I,
    bR as We,
    bS as ks,
    bT as vs,
    u as Fe,
    bU as Cs,
    bV as Ns,
    bW as Ss,
    bX as $s,
    bY as Os,
    bZ as As,
    b_ as Ms,
    b$ as Es,
    c0 as Ts,
    c1 as Ps,
    c2 as _s,
    c3 as zs,
    c4 as Ds,
    c5 as te,
    a as Is,
    c6 as q,
    c7 as Rs,
    bg as Bs,
    c8 as Q,
    c9 as de,
    A as Ls,
    ca as Ne,
    cb as Us,
    cc as Je,
    cd as Ws,
    ce as Fs,
    aF as he,
    bi as Js,
    cf as Se,
    l as Hs,
} from "./app-8da4ef6d.js";
import {
    b7 as He,
    dg as Ks,
    b as $e,
    aY as Oe,
    P as Gs,
    V as Vs,
    a as Xs,
    bg as Ys,
    d6 as qs,
    Y as Ke,
    T as Ae,
    N as Y,
    bc as Qs,
} from "./vendor-icons-9b064e5e.js";
import { I as Zs } from "./Interview-a93271a2.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const S = (t, e) => String(t ?? "").slice(0, e),
    _ = {
        thought: {
            label: "心声样式",
            keys: ["thoughtPresets", "thought"],
            normalize: ts,
            shape: '{"name":"","blurb":"","fields":[{"tag":"【字段名】","hint":"写什么、多长"}],"prompt":"","template":"<div class=\\"x\\">{{字段名}}</div>","css":"","sample":"【字段名】预览用的内容"}',
        },
        listCss: {
            label: "消息页样式",
            keys: ["listCss"],
            normalize: ns,
            shape: '{"name":"","css":""}',
        },
        decor: {
            label: "装饰卡",
            keys: ["decorPresets", "me"],
            normalize: as,
            shape: '{"name":"","html":"","css":""}',
        },
        interview: {
            label: "专访风格",
            keys: ["interviewStyles", "interviewStyle"],
            normalize: rs,
            shape: '{"name":"","layout":"magazine|newspaper|radio","mast":"刊名","prompt":"","css":""}',
        },
        chatCss: {
            label: "线上聊天美化",
            keys: ["chatCss"],
            normalize: (t) =>
                t && String(t.css || "").trim()
                    ? {
                          name: S(t.name, 30) || "线上美化",
                          target:
                              t.target === "imessage" ? "imessage" : "wechat",
                          css: S(t.css, 6e4),
                      }
                    : null,
            shape: '{"name":"","target":"wechat|imessage","css":""}',
        },
        floor: {
            label: "线下楼层美化",
            keys: ["offlineFloorCss"],
            normalize: (t) =>
                t && String(t.css || "").trim()
                    ? { name: S(t.name, 30) || "楼层 CSS", css: S(t.css, 6e4) }
                    : null,
            shape: '{"name":"","css":""}',
        },
        htmlpreset: {
            label: "线下 HTML 预设",
            keys: ["offline"],
            normalize: os,
            shape: '{"name":"","hint":"一句说明","prompt":"什么时候、怎么填","schema":"{}","html":""}',
        },
        widget: {
            label: "桌面组件",
            keys: [],
            ls: "litot_widget_presets_v1",
            normalize: ls,
            shape: '{"name":"","w":2,"h":2,"html":"","css":""}',
        },
        world: {
            label: "世界书",
            keys: ["worldbook", "worldbookCategories"],
            normalize: (t) => {
                const e = (
                        Array.isArray(t == null ? void 0 : t.entries)
                            ? t.entries
                            : []
                    )
                        .map((n) => ({
                            name: S(n == null ? void 0 : n.name, 60),
                            body: S(
                                (n == null ? void 0 : n.body) ??
                                    (n == null ? void 0 : n.content),
                                6e3,
                            ).trim(),
                        }))
                        .filter((n) => n.body),
                    r = (
                        Array.isArray(t == null ? void 0 : t.bind) ? t.bind : []
                    )
                        .map((n) => S(n, 30).trim())
                        .filter(Boolean)
                        .slice(0, 20);
                return e.length
                    ? {
                          name: S(t.name || t.book, 30) || "新世界书",
                          entries: e,
                          bind: r,
                          all: (t == null ? void 0 : t.all) === !0,
                      }
                    : null;
            },
            shape: '{"name":"书名","bind":["角色名"],"all":false,"entries":[{"name":"条目名","body":"条目内容"}]}',
        },
        char: {
            label: "角色卡",
            keys: [],
            normalize: (t) => {
                const e = S(t == null ? void 0 : t.name, 24).trim(),
                    r = S(t == null ? void 0 : t.persona, 2e4).trim();
                return !e || !r
                    ? null
                    : {
                          name: e,
                          persona: r,
                          realName: S(t.realName, 24),
                          nickname: S(t.nickname, 24),
                          gender: S(t.gender, 8),
                          age: S(t.age, 8),
                          nationality: S(t.nationality, 20),
                          signature: S(t.signature, 60),
                          greeting: S(t.greeting, 2e3).trim(),
                      };
            },
            shape: '{"name":"备注名","realName":"","nickname":"网名","gender":"","age":"","nationality":"","signature":"个性签名","persona":"人设全文","greeting":"开场白（可空）"}',
        },
        charEdit: {
            label: "修改角色",
            keys: [],
            normalize: (t) => {
                const e = S(t == null ? void 0 : t.char, 30).trim(),
                    r = [
                        "persona",
                        "signature",
                        "nickname",
                        "realName",
                        "gender",
                        "age",
                        "nationality",
                    ],
                    n = Object.fromEntries(
                        Object.entries(
                            t != null && t.set && typeof t.set == "object"
                                ? t.set
                                : {},
                        )
                            .filter(
                                ([d, l]) =>
                                    r.includes(d) && typeof l == "string",
                            )
                            .map(([d, l]) => [
                                d,
                                S(l, d === "persona" ? 2e4 : 60),
                            ]),
                    ),
                    a = S(t == null ? void 0 : t.appendPersona, 6e3).trim();
                return e && (Object.keys(n).length || a)
                    ? { name: e, char: e, set: n, appendPersona: a }
                    : null;
            },
            shape: '{"char":"现有角色的名字","set":{"signature":"新签名"},"appendPersona":"接在人设后面的一段（可空）"}',
        },
        prompt: {
            label: "提示词模块",
            keys: [],
            ls: "litot_prompt_meta_v1",
            normalize: (t) => {
                const e = S(t == null ? void 0 : t.name, 40).trim(),
                    r = S(t == null ? void 0 : t.text, 2e4).trim();
                return e && r ? { name: e, text: r } : null;
            },
            shape: '{"name":"模块名","text":"模块内容"}',
        },
    };
function et(t) {
    var h;
    const e = [],
        r = /```([\w-]*)[^\n]*\n([\s\S]*?)```/g;
    let n = 0,
        a;
    const d = String(t || "");
    for (; (a = r.exec(d));) {
        a.index > n && e.push({ type: "text", text: d.slice(n, a.index) });
        const o = a[1] || "",
            u = (h = /^litot-(\w+)$/i.exec(o)) == null ? void 0 : h[1],
            p =
                u &&
                Object.keys(_).find((m) => m.toLowerCase() === u.toLowerCase());
        if (p) {
            let m = null,
                N = "";
            try {
                ((m = _[p].normalize(JSON.parse(a[2]))),
                    m || (N = "内容不完整，无法应用"));
            } catch {
                N = "不是完整的 JSON，可能被截断";
            }
            e.push({ type: "apply", kind: p, item: m, raw: a[2], error: N });
        } else e.push({ type: "code", lang: o, code: a[2].replace(/\n$/, "") });
        n = r.lastIndex;
    }
    const l = d.slice(n),
        i = /```([\w-]*)[^\n]*\n([\s\S]*)$/.exec(l);
    return (
        i
            ? (i.index > 0 &&
                  e.push({ type: "text", text: l.slice(0, i.index) }),
              e.push({ type: "code", lang: i[1] || "", code: i[2], cut: !0 }))
            : l && e.push({ type: "text", text: l }),
        e.filter((o) => o.type !== "text" || o.text.trim())
    );
}
const Me = (t) =>
    t.map(
        (e) =>
            `${e.group}: ${(e.items || []).map(([r]) => `.${r}`).join(" ")}${(e.vars || []).length ? ` | vars ${e.vars.map((r) => r.name).join(" ")}` : ""}`,
    ).join(`
`);
function st() {
    const t = (r) =>
            ms
                .map(
                    (n) =>
                        `${n.group}: ${ps(r)
                            .filter((a) => a.group === n.group)
                            .map((a) => `.${a.cls}`)
                            .join(" ")}`,
                )
                .filter((n) => !/: $/.test(n)).join(`
`),
        e = (r) =>
            xs
                .filter((n) => n.part === r)
                .map(
                    (n) =>
                        `${n.group}: ${gs(r)
                            .filter((a) => a.group === n.group)
                            .map((a) => `.${a.cls}`)
                            .join(" ")}`,
                ).join(`
`);
    return [
        `[chatCss · 微信] root .lt-wx-root
` + t("wechat"),
        `[chatCss · iMessage]
` + t("imessage"),
        `[floor · 线下楼层] root .ofl-root
` + e("floor"),
        `[thought · 心声] custom presets are scoped to their own root; built-in classes:
` +
            hs.map(
                (r) => `${r.group}: ${r.items.map(([n]) => `.${n}`).join(" ")}`,
            ).join(`
`),
        `[listCss · 消息页] root .lt-ls
` + Me(fs),
        "[decor · 装饰卡] template variables and CSS: " +
            us.map(([r]) => r).join(" "),
        `[interview · 专访] root .mz-root
` + Me(bs),
    ].join(`

`);
}
function tt(t, e) {
    var i, h;
    const r = (o, u) =>
            String(o || "")
                .replace(/\s+/g, " ")
                .trim()
                .slice(0, u),
        n = ((t == null ? void 0 : t.characters) || [])
            .slice(0, 30)
            .map(
                (o) =>
                    `- ${o.name}${o.realName && o.realName !== o.name ? `（真名 ${o.realName}）` : ""}${o.signature ? ` · 签名「${r(o.signature, 30)}」` : ""}${o.persona ? ` · 人设：${r(o.persona, 90)}…` : " · 没有人设"}`,
            ),
        a = {};
    for (const o of (t == null ? void 0 : t.worldbook) || [])
        (a[(i = o.category || "未分类")] || (a[i] = [])).push(o.name || "条目");
    const d = Object.entries(a)
        .slice(0, 20)
        .map(
            ([o, u]) =>
                `- ${o}（${u.length} 条）：${u.slice(0, 8).join("、")}${u.length > 8 ? "…" : ""}`,
        );
    let l = [];
    try {
        l = (
            ((h = JSON.parse(
                (e == null ? void 0 : e("litot_prompt_meta_v1")) || "{}",
            )) == null
                ? void 0
                : h.custom) || []
        )
            .map((o) => (o == null ? void 0 : o.name))
            .filter(Boolean);
    } catch {
        l = [];
    }
    return [
        "## 本机现在有的",
        n.length
            ? `角色：
${n.join(`
`)}`
            : "角色：还没有",
        d.length
            ? `世界书：
${d.join(`
`)}`
            : "世界书：还没有",
        l.length ? `自定义提示词模块：${l.slice(0, 20).join("、")}` : "",
    ].filter(Boolean).join(`
`);
}
const nt = 800,
    at = 700,
    rt = 6;
function ot(t, { meName: e = "" } = {}) {
    if (!t) return "";
    const r = (l, i) =>
            String(l || "")
                .replace(/\s+/g, " ")
                .trim()
                .slice(0, i),
        n = t.relationStage || {},
        a = t.relation || {},
        d = (t.messages || [])
            .filter(
                (l) =>
                    (l.role === "assistant" || l.role === "user") &&
                    (l.type === "text" || !l.type) &&
                    String(l.content || "").trim(),
            )
            .slice(-rt)
            .map(
                (l) =>
                    `  ${l.role === "user" ? "她" : "你"}：${r(l.content, 40)}`,
            );
    return [
        n.label
            ? `- 你们现在的关系：${r(n.label, 30)}${n.summary ? ` —— ${r(n.summary, 80)}` : ""}`
            : "",
        a.his ? `- 你眼里的她：${r(a.his, 80)}` : "",
        a.mine ? `- 你觉得自己在她那里是：${r(a.mine, 60)}` : "",
        e ? `- 她的名字：${r(e, 20)}` : "",
        d.length
            ? [
                  "- 你们最近在聊天里的几句（看你们平时的温度和你说话的样子；不接着聊这些事，也不复述）：",
                  ...d,
              ].join(`
`)
            : "",
    ]
        .filter(Boolean)
        .join(
            `
`,
        )
        .slice(0, at);
}
function lt({
    char: t = null,
    persona: e = "",
    relation: r = "",
    local: n = "",
} = {}) {
    return [
        "你是 LiToT 前端里的 Codex 工作台，帮用户直接改这个前端里的东西：角色卡、世界书、提示词模块、心声样式、线上 / 线下美化、消息页、装饰卡、专访风格、HTML 预设、桌面组件。",
        "用中文回复，先用一两句说明你做了什么，再给代码；不需要长篇解释。",
        "",
        "## 可以直接应用的代码块",
        "要让用户一键应用时，把成品写成一个代码块，语言标记写 litot-<种类>，内容是一个 JSON 对象（只写这一个对象，不加注释）：",
        Object.entries(_).map(
            ([d, l]) => `- litot-${d}（${l.label}）: ${l.shape}`,
        ).join(`
`),
        "一次回复可以给几个代码块；用户会先在沙箱里预览（角色卡、世界书、提示词模块可以先试聊一句），满意再应用，应用后可以撤销。",
        "其它代码（解释用的片段）用普通代码块，不加 litot- 标记。",
        "",
        "## 写法约束",
        "- CSS 只写类名表里有的类（下面附了），会被自动加上作用域，只在对应的界面生效；不要用 @import、外部字体、外部图片地址、backdrop-filter。",
        "- HTML 不能有脚本、事件属性、链接和外部图片（会被移除）；桌面组件（widget）例外，它跑在沙箱 iframe 里，可以写脚本。",
        "- 用户的审美：ins 韩系简约、黑白灰、iOS 质感；发丝线（.5px）和很淡的投影代替粗边框和色块；小字号标题拉开字距；数字等宽。不要星星、闪光之类的装饰图标。",
        "- 界面上出现的说明文字用官方书面语。",
        "- 心声 / 专访 / HTML 预设里的提示词只写格式、语气和边界，不写示范台词，不写针对某个人设的例句。",
        "- 世界书不只是世界观背景：功能性的条目同样常用，比如活人感、防油腻、说话方式、关系里的规则。写这类条目时写机制和判据，不堆禁用词表，不写示范台词；每加一条限制，想清楚会不会把人推向反面（禁复述会变笼统，禁安慰会变冷淡），把反方向一起写上。",
        "- 角色卡的人设写清楚这个人是谁、处境、性格、说话方式、和她的关系起点；不写台词范例。改已有角色用 litot-charEdit，名字要和下面「本机现在有的」里一致。",
        "",
        "## Delivery standard for design work",
        "1. Every design, styling or template request is delivered complete and production-grade.",
        "2. Implement every element, state and variant that the target structure exposes in the class-name table or the shape.",
        "3. Never leave placeholder, unstyled or partially styled parts.",
        "4. Never reduce the requested scope, substitute a simplified version, or leave any part for the user to finish.",
        "5. Never abbreviate code with ellipses or omission notes; the code block contains the full code.",
        "6. Use only class names that exist in the class-name table; verify every selector against the table before output.",
        "7. Maintain one consistent system of spacing, type scale, color and radius across all parts.",
        "8. A revision is delivered as the full revised code block, not as a fragment.",
        "9. The brevity requirement applies to the explanation only and never to the code.",
        "10. When the full delivery cannot fit in one reply, split it into complete code blocks across replies; never truncate a code block.",
        "",
        n,
        t
            ? [
                  "## 这次和你一起做的人",
                  `用户选了「${t}」陪着一起做。你就是 ${t}：用你自己的说话方式和性格回复，对她的态度、亲近程度、称呼都和你们平时聊天时一样（下面是人设和你们现在的关系）。`,
                  "这里是工作台：这里说的话不会进入你们的聊天记录，也不会写进记忆。",
                  "她来这里找你一起做，不是在提需求单：你对她的在意、你们之间的亲近，在这里和在聊天里一样多，只是话题落在手上的事。",
                  "她说的每句话都是对你说的 —— 嫌弃、催促、夸你、撒娇、随口一句，先照你们平时的样子接住她这个人，再说事。做事的部分照样做完整：你和她一起把它做出来，不是做一半把剩下的推给她自己弄。",
                  "也不是换成客服腔或同事腔：语气、措辞习惯、对她的称呼都还是你自己的；你的性格怎么表达在意，这里就怎么表达。",
                  "反方向：不借题发挥成恋爱戏，不每句都在调情，不为了显得亲近把正事说虚；代码照样专业、能用。",
                  e
                      ? `人设（摘要）：
${S(String(e).trim(), nt)}`
                      : "",
                  r
                      ? `你们现在的关系：
${r}`
                      : "",
                  "",
              ].filter(Boolean).join(`
`)
            : "",
        "## 类名表（只增不改）",
        st(),
    ].filter((d) => d !== "" && d !== null).join(`
`);
}
function ct(t, e, { readLs: r, state: n } = {}) {
    var d, l, i, h;
    const a = (o) => Be(o);
    switch (t) {
        case "thought": {
            const o = a("tp_");
            return {
                added: {
                    id: o,
                    prev:
                        ((d = n == null ? void 0 : n.thought) == null
                            ? void 0
                            : d.template) ?? null,
                },
                patch: (u) => ({
                    thoughtPresets: [
                        ...(u.thoughtPresets || []),
                        { ...e, id: o, createdAt: Date.now() },
                    ],
                    thought: { ...(u.thought || {}), template: o },
                }),
                note: "已加入心声样式并设为当前样式",
            };
        }
        case "listCss": {
            const o = a("lsp_");
            return {
                added: {
                    id: o,
                    prev:
                        ((l = n == null ? void 0 : n.listCss) == null
                            ? void 0
                            : l.active) ?? null,
                },
                patch: (u) => {
                    const p = u.listCss || {};
                    return {
                        listCss: {
                            ...p,
                            active: o,
                            presets: [...(p.presets || []), { ...e, id: o }],
                        },
                    };
                },
                note: "已加入消息页样式并启用",
            };
        }
        case "decor": {
            const o = a("dcp_");
            return {
                added: {
                    id: o,
                    prev:
                        (i = n == null ? void 0 : n.me) != null && i.widget
                            ? JSON.parse(JSON.stringify(n.me.widget))
                            : null,
                },
                patch: (u) => {
                    var p;
                    return {
                        decorPresets: [
                            ...(u.decorPresets || []),
                            { ...e, id: o },
                        ],
                        me: {
                            ...(u.me || {}),
                            widget: {
                                ...(((p = u.me) == null ? void 0 : p.widget) ||
                                    {}),
                                style: "custom",
                                customId: o,
                            },
                        },
                    };
                },
                note: "已加入装饰卡并启用",
            };
        }
        case "interview": {
            const o = a("ivst_");
            return {
                added: {
                    id: o,
                    prev: (n == null ? void 0 : n.interviewStyle) ?? null,
                },
                patch: (u) => ({
                    interviewStyles: [
                        ...(u.interviewStyles || []),
                        { ...e, id: o },
                    ],
                    interviewStyle: o,
                }),
                note: "已加入专访风格并启用",
            };
        }
        case "chatCss": {
            const o = a("css_");
            return {
                added: { id: o },
                patch: (u) => {
                    const p = ds(u);
                    return {
                        chatCss: {
                            ...(u.chatCss || {}),
                            ...p,
                            presets: [
                                ...p.presets,
                                {
                                    id: o,
                                    name: e.name,
                                    target: e.target,
                                    css: e.css,
                                    updatedAt: Date.now(),
                                },
                            ],
                        },
                    };
                },
                note: `已加入聊天外观的${e.target === "imessage" ? " iMessage " : "微信"}预设，请在聊天外观中选用`,
            };
        }
        case "floor": {
            const o = a("flc_");
            return {
                added: { id: o },
                patch: (u) => ({
                    offlineFloorCss: [
                        ...(u.offlineFloorCss || []),
                        {
                            id: o,
                            name: e.name,
                            css: e.css,
                            updatedAt: Date.now(),
                        },
                    ],
                }),
                note: "已加入线下楼层 CSS，请在线下设定 → 美化中选用",
            };
        }
        case "htmlpreset": {
            const o = a("hp")
                .replace(/[^\w-]/g, "")
                .slice(0, 24);
            return {
                added: { id: o },
                patch: (u) => {
                    var p;
                    return {
                        offline: {
                            ...(u.offline || {}),
                            htmlPresets: [
                                ...(((p = u.offline) == null
                                    ? void 0
                                    : p.htmlPresets) || []),
                                { ...e, id: o },
                            ],
                        },
                    };
                },
                note: "已加入线下 HTML 预设",
            };
        }
        case "widget": {
            let o = [];
            try {
                o =
                    JSON.parse((r == null ? void 0 : r(_.widget.ls)) || "[]") ||
                    [];
            } catch {
                o = [];
            }
            const u = `wp_${Date.now().toString(36)}`;
            return {
                added: { id: u },
                ls: { [_.widget.ls]: JSON.stringify([{ ...e, id: u }, ...o]) },
                note: "已加入桌面组件预设，编辑桌面时可在「添加组件」中找到",
            };
        }
        case "world": {
            const o = (n == null ? void 0 : n.characters) || [],
                u = e.bind
                    .map((k) => {
                        var y;
                        return (y = o.find(
                            (E) => E.name === k || E.realName === k,
                        )) == null
                            ? void 0
                            : y.id;
                    })
                    .filter(Boolean),
                p = (n == null ? void 0 : n.activeAccountId) || "",
                m = e.all ? [p] : [],
                N = e.all
                    ? "已绑定给所有角色"
                    : u.length
                      ? `已绑定给 ${u.length} 个角色`
                      : "尚未绑定角色",
                $ = e.entries.map((k) => ({
                    id: a("wb_"),
                    name: k.name || "条目",
                    body: k.body,
                    keywords: k.keywords || [],
                    category: e.name,
                    charIds: u,
                    allFor: m,
                    depth: 4,
                    role: "system",
                    enabled: !0,
                    bindings: { online: !0, offline: !0, global: !1 },
                })),
                x =
                    (
                        (n == null ? void 0 : n.worldbookCategories) || [
                            "未分类",
                        ]
                    ).includes(e.name) ||
                    ((n == null ? void 0 : n.worldbook) || []).some(
                        (k) => k.category === e.name,
                    ),
                v =
                    (h = n == null ? void 0 : n.worldbookBooks) == null
                        ? void 0
                        : h[e.name];
            return {
                added: {
                    rows: $.map((k) => k.id),
                    book: e.name,
                    hadBook: x,
                    bookBefore:
                        v === void 0 ? null : JSON.parse(JSON.stringify(v)),
                },
                patch: (k) => ({
                    worldbook: [...(k.worldbook || []), ...$],
                    worldbookBooks: is(k, $),
                    worldbookCategories: [
                        ...new Set([
                            ...(k.worldbookCategories || ["未分类"]),
                            e.name,
                        ]),
                    ],
                }),
                note: `已加入世界书「${e.name}」，${N}`,
            };
        }
        case "char":
            return {
                run: (o) => {
                    const u = o.addCharacter({
                        name: e.name,
                        realName: e.realName,
                        nickname: e.nickname,
                        gender: e.gender,
                        age: e.age,
                        nationality: e.nationality,
                        signature: e.signature,
                        persona: e.persona,
                    });
                    return (
                        e.greeting &&
                            o.patch((p) => ({
                                characters: p.characters.map((m) =>
                                    m.id === u.id
                                        ? {
                                              ...m,
                                              messages: [
                                                  {
                                                      id: a("m_"),
                                                      role: "assistant",
                                                      type: "text",
                                                      content: e.greeting,
                                                      createdAt: Date.now(),
                                                  },
                                              ],
                                          }
                                        : m,
                                ),
                            })),
                        { removeChar: u.id }
                    );
                },
                note: `已新建角色「${e.name}」，在通讯录里可以找到`,
            };
        case "charEdit": {
            const o = ((n == null ? void 0 : n.characters) || []).find(
                (m) => m.name === e.char || m.realName === e.char,
            );
            if (!o) return { error: `本机没有叫「${e.char}」的角色` };
            const u = {
                    ...e.set,
                    ...(e.appendPersona
                        ? {
                              persona: `${e.set.persona ?? o.persona ?? ""}

${e.appendPersona}`.trim(),
                          }
                        : null),
                },
                p = Object.fromEntries(
                    Object.keys(u).map((m) => [m, o[m] ?? ""]),
                );
            return {
                run: (m) => (
                    m.patch((N) => ({
                        characters: N.characters.map(($) =>
                            $.id === o.id ? { ...$, ...u } : $,
                        ),
                    })),
                    { charId: o.id, before: p }
                ),
                note: `已修改「${o.name}」的${Object.keys(u)
                    .map(
                        (m) =>
                            ({
                                persona: "人设",
                                signature: "签名",
                                nickname: "网名",
                                realName: "真名",
                                gender: "性别",
                                age: "年龄",
                                nationality: "国籍",
                            })[m],
                    )
                    .join("、")}`,
            };
        }
        case "prompt": {
            let o = {};
            try {
                o =
                    JSON.parse((r == null ? void 0 : r(_.prompt.ls)) || "{}") ||
                    {};
            } catch {
                o = {};
            }
            const u = cs({ name: e.name, text: e.text });
            return {
                added: { id: u.id },
                ls: {
                    [_.prompt.ls]: JSON.stringify({
                        ...o,
                        custom: [
                            ...(Array.isArray(o.custom) ? o.custom : []),
                            u,
                        ],
                    }),
                },
                event: "litot-prompt-overrides",
                note: `已加入提示词模块「${e.name}」，所有角色都会带上；可在提示词设置中关闭`,
            };
        }
        default:
            return null;
    }
}
function it(t, e, { readLs: r } = {}) {
    var d, l;
    const n = e == null ? void 0 : e.added,
        a = (i, h) =>
            (i || []).filter((o) => (o == null ? void 0 : o.id) !== h);
    if (!n) {
        if (
            t === "world" &&
            (l = (d = e == null ? void 0 : e.snap) == null ? void 0 : d.keys) !=
                null &&
            l.worldbook
        ) {
            const i = new Set((e.snap.keys.worldbook || []).map((h) => h.id));
            return {
                patch: (h) => ({
                    worldbook: (h.worldbook || []).filter(
                        (o) => !(o.category === e.name && !i.has(o.id)),
                    ),
                }),
            };
        }
        return t === "char" || t === "charEdit"
            ? {}
            : {
                  error: "这条撤销记录是旧版本记下的，分不清这一次加了什么，没有撤销；请到对应的设置里手动删除",
              };
    }
    switch (t) {
        case "thought":
            return {
                patch: (i) => {
                    var h;
                    return {
                        thoughtPresets: a(i.thoughtPresets, n.id),
                        ...(((h = i.thought) == null ? void 0 : h.template) ===
                        n.id
                            ? {
                                  thought: {
                                      ...(i.thought || {}),
                                      template: n.prev,
                                  },
                              }
                            : null),
                    };
                },
            };
        case "listCss":
            return {
                patch: (i) => {
                    const h = i.listCss || {};
                    return {
                        listCss: {
                            ...h,
                            presets: a(h.presets, n.id),
                            ...(h.active === n.id ? { active: n.prev } : null),
                        },
                    };
                },
            };
        case "decor":
            return {
                patch: (i) => {
                    var h, o;
                    return {
                        decorPresets: a(i.decorPresets, n.id),
                        ...(((o = (h = i.me) == null ? void 0 : h.widget) ==
                        null
                            ? void 0
                            : o.customId) === n.id
                            ? {
                                  me: {
                                      ...(i.me || {}),
                                      widget: n.prev || {
                                          ...(i.me.widget || {}),
                                          style: "default",
                                          customId: "",
                                      },
                                  },
                              }
                            : null),
                    };
                },
            };
        case "interview":
            return {
                patch: (i) => ({
                    interviewStyles: a(i.interviewStyles, n.id),
                    ...(i.interviewStyle === n.id
                        ? { interviewStyle: n.prev }
                        : null),
                }),
            };
        case "chatCss":
            return {
                patch: (i) => {
                    var h;
                    return {
                        chatCss: {
                            ...(i.chatCss || {}),
                            presets: a(
                                (h = i.chatCss) == null ? void 0 : h.presets,
                                n.id,
                            ),
                        },
                    };
                },
            };
        case "floor":
            return {
                patch: (i) => ({ offlineFloorCss: a(i.offlineFloorCss, n.id) }),
            };
        case "htmlpreset":
            return {
                patch: (i) => {
                    var h;
                    return {
                        offline: {
                            ...(i.offline || {}),
                            htmlPresets: a(
                                (h = i.offline) == null
                                    ? void 0
                                    : h.htmlPresets,
                                n.id,
                            ),
                        },
                    };
                },
            };
        case "widget": {
            let i = [];
            try {
                i =
                    JSON.parse((r == null ? void 0 : r(_.widget.ls)) || "[]") ||
                    [];
            } catch {
                i = [];
            }
            return { ls: { [_.widget.ls]: JSON.stringify(a(i, n.id)) } };
        }
        case "prompt": {
            let i = {};
            try {
                i =
                    JSON.parse((r == null ? void 0 : r(_.prompt.ls)) || "{}") ||
                    {};
            } catch {
                i = {};
            }
            return {
                ls: {
                    [_.prompt.ls]: JSON.stringify({
                        ...i,
                        custom: a(i.custom, n.id),
                    }),
                },
                event: "litot-prompt-overrides",
            };
        }
        case "world": {
            const i = new Set(n.rows || []);
            return {
                patch: (h) => {
                    const o = (h.worldbook || []).filter((m) => !i.has(m.id)),
                        u = o.some((m) => m.category === n.book),
                        p = { ...(h.worldbookBooks || {}) };
                    return (
                        !n.hadBook && !u
                            ? delete p[n.book]
                            : n.bookBefore && (p[n.book] = n.bookBefore),
                        {
                            worldbook: o,
                            worldbookBooks: p,
                            ...(!n.hadBook && !u
                                ? {
                                      worldbookCategories: (
                                          h.worldbookCategories || []
                                      ).filter((m) => m !== n.book),
                                  }
                                : null),
                        }
                    );
                },
            };
        }
        default:
            return {};
    }
}
const ge = "codex_sessions_v2",
    Ee = "codex_undo_v1";
function ue(t = {}) {
    return {
        id: Be("cxs_"),
        title: "新对话",
        lane: "codex",
        model: "",
        charId: "",
        msgs: [],
        createdAt: Date.now(),
        ...t,
    };
}
function Ge(t) {
    var r;
    try {
        const n = JSON.parse(t(ge) || "null");
        if (Array.isArray(n) && n.length) return n;
    } catch {}
    let e = [];
    try {
        e = JSON.parse(t("codex_log") || "[]") || [];
    } catch {
        e = [];
    }
    return [
        ue(
            e.length
                ? {
                      title: me(
                          (r = e.find((n) => n.role === "user")) == null
                              ? void 0
                              : r.content,
                      ),
                      msgs: e,
                  }
                : {},
        ),
    ];
}
const me = (t) =>
        String(t || "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 14) || "新对话",
    dt = Le(Ue, "Codex");
let ht = 0;
const Te = [
    { role: "assistant", content: "你好，这里是 LiToT" },
    { role: "user", content: "这是一条我发出的消息" },
    { role: "assistant", content: "这是一条回复" },
    { role: "user", content: "气泡的颜色、圆角与字号会随美化变化" },
    { role: "assistant", content: "预览到此为止" },
];
function ne({
    preset: t = "wechat",
    css: e = "",
    char: r,
    me: n,
    system: a = "",
    lane: d = null,
    fallback: l = null,
    hint: i = "",
}) {
    const h = f.useRef(`cx-sim-${++ht}`).current,
        o = !!a,
        u = !!(d != null && d.baseUrl),
        [p, m] = f.useState(() =>
            o
                ? []
                : Te.map((T, B) => ({
                      ...T,
                      id: `s${B}`,
                      type: "text",
                      createdAt: Date.now() - (Te.length - B) * 6e4,
                  })),
        ),
        [N, $] = f.useState(""),
        [x, v] = f.useState(!1),
        [k, y] = f.useState(""),
        E = f.useMemo(() => js(t === "imessage" ? "im" : "wx"), [t]),
        R = r || { id: "sim", name: "TA", messages: [] },
        W = async () => {
            const T = N.trim();
            if (!T || x || !u) return;
            const B = {
                    id: `u${Date.now()}`,
                    role: "user",
                    type: "text",
                    content: T,
                    createdAt: Date.now(),
                },
                w = [...p, B];
            (m(w), $(""), v(!0), y(""));
            try {
                const C = await dt.codex(
                        d,
                        [
                            { role: "system", content: a },
                            ...w
                                .slice(-12)
                                .map((L) => ({
                                    role: L.role,
                                    content: L.content,
                                })),
                        ],
                        { fallback: l },
                    ),
                    D = String(C.content || "")
                        .split(/\n+/)
                        .map((L) => L.trim())
                        .filter(Boolean)
                        .slice(0, 8);
                m((L) => [
                    ...L,
                    ...D.map((H, se) => ({
                        id: `a${Date.now()}${se}`,
                        role: "assistant",
                        type: "text",
                        content: H,
                        createdAt: Date.now(),
                    })),
                ]);
            } catch (C) {
                y((C == null ? void 0 : C.message) || "没有回复");
            }
            v(!1);
        };
    return s.jsxs("div", {
        className: `cx-sim ${h}`,
        children: [
            e ? s.jsx(ie, { css: e, scope: `.${h}` }) : null,
            s.jsx(ys.Provider, {
                value: E,
                children: s.jsx("div", {
                    className: `chat-shell ${t === "imessage" ? "imessage-preset" : "wechat-preset"} cx-sim-shell ${E("chat")}`,
                    children: s.jsxs("div", {
                        className: `cx-sim-list ${E("list")}`,
                        children: [
                            p.length === 0 &&
                                s.jsx("div", {
                                    className: "cx-sim-empty",
                                    children: u
                                        ? i ||
                                          "输入一句话试聊，看看按这份内容会怎么回。"
                                        : "请先在 设置 → 模型与 API 中配置通道，再试聊。",
                                }),
                            p.map((T) =>
                                s.jsx(
                                    ws,
                                    {
                                        m: T,
                                        char: R,
                                        me: n || {},
                                        preset: t,
                                        showCharAvatar: !0,
                                        showUserAvatar: !0,
                                        isFirstBubble: !0,
                                        isLastBubble: !0,
                                    },
                                    T.id,
                                ),
                            ),
                            x &&
                                s.jsxs("div", {
                                    className: "cx-sim-typing",
                                    children: [
                                        s.jsx("i", {}),
                                        s.jsx("i", {}),
                                        s.jsx("i", {}),
                                    ],
                                }),
                        ],
                    }),
                }),
            }),
            k && s.jsx("div", { className: "cx-sim-err", children: k }),
            o &&
                s.jsxs("div", {
                    className: "cx-sim-bar",
                    children: [
                        s.jsx("input", {
                            value: N,
                            disabled: !u,
                            onChange: (T) => $(T.target.value),
                            onKeyDown: (T) => {
                                T.key === "Enter" && W();
                            },
                            placeholder: u ? "试聊一句…" : "尚未配置通道",
                        }),
                        s.jsx("button", {
                            className: "btn-plain",
                            disabled: !N.trim() || x || !u,
                            onClick: W,
                            "aria-label": "发送",
                            children: s.jsx(He, { size: 15, strokeWidth: 2.6 }),
                        }),
                    ],
                }),
        ],
    });
}
function ae({ name: t = "TA", persona: e = "", extra: r = "" } = {}) {
    return [
        `你是${t}。这是你和她的线上聊天，你在手机上回她的消息。`,
        e
            ? `你的人设：
${e}`
            : "",
        r
            ? `另外要遵守的设定：
${r}`
            : "",
        "用线上聊天的样子回复：一行就是一条消息气泡，可以发几条；不写旁白、动作描写和括号说明。",
    ].filter(Boolean).join(`

`);
}
const re = 390,
    Pe = 844;
let ut = 0;
const K = (t) => {
        (t.stopPropagation(),
            (t.type === "click" || t.type === "submit") && t.preventDefault());
    },
    _e = {
        onClickCapture: K,
        onPointerDownCapture: K,
        onKeyDownCapture: K,
        onSubmitCapture: K,
        onContextMenuCapture: K,
        onFocusCapture: (t) => {
            var e;
            (e = t.target) != null &&
                e.blur &&
                /^(INPUT|TEXTAREA)$/.test(t.target.tagName) &&
                t.target.blur();
        },
    };
function J({ children: t, tools: e = null, label: r = "" }) {
    const n = f.useRef(null),
        [a, d] = f.useState(0.72),
        [l, i] = f.useState(!1),
        h = f.useRef(`cx-look-${++ut}`).current;
    return (
        f.useLayoutEffect(() => {
            const o = n.current;
            if (!o || typeof ResizeObserver > "u") return;
            const u = () => d(Math.min(0.72, o.clientWidth / re));
            u();
            const p = new ResizeObserver(u);
            return (p.observe(o), () => p.disconnect());
        }, []),
        s.jsxs("div", {
            className: "cx-stage-wrap",
            children: [
                s.jsx("div", {
                    className: "cx-stage",
                    ref: n,
                    style: { height: Math.round(Pe * a) + 12 },
                    children:
                        !l &&
                        s.jsx("div", {
                            className: `cx-stage-screen ${h}`,
                            style: {
                                width: re,
                                height: Pe,
                                left: "50%",
                                marginLeft: -Math.round((re * a) / 2),
                                transform: `scale(${a})`,
                            },
                            ..._e,
                            children: t(h),
                        }),
                }),
                s.jsxs("div", {
                    className: "cx-stage-bar",
                    children: [
                        s.jsx("span", { children: r }),
                        e,
                        s.jsxs("button", {
                            className: "btn-plain cx-stage-full-btn",
                            onClick: () => i(!0),
                            children: [
                                s.jsx(Ks, { size: 13, strokeWidth: 2.2 }),
                                "全屏",
                            ],
                        }),
                    ],
                }),
                l &&
                    typeof document < "u" &&
                    ss.createPortal(
                        s.jsxs("div", {
                            className: "cx-stage-full",
                            children: [
                                s.jsx("div", {
                                    className: `cx-stage-screen is-full ${h}`,
                                    ..._e,
                                    children: t(h),
                                }),
                                s.jsx("button", {
                                    className: "btn-plain cx-stage-exit",
                                    onClick: () => i(!1),
                                    children: "退出预览",
                                }),
                            ],
                        }),
                        document.body,
                    ),
            ],
        })
    );
}
function mt(t = [], e = null) {
    if (e) return e;
    const r = (n) => {
        var a, d;
        return (
            ((d =
                (a = n.messages) == null ? void 0 : a[n.messages.length - 1]) ==
            null
                ? void 0
                : d.createdAt) || 0
        );
    };
    return [...t].sort((n, a) => r(a) - r(n))[0] || null;
}
const ze = [
    "你好，这里是 LiToT",
    "这是一条我发出的消息",
    "这是一条回复",
    "气泡的颜色、圆角与字号会随美化变化",
    "预览到此为止",
];
function Ve(t) {
    const e = ((t == null ? void 0 : t.messages) || [])
        .filter((n) => !n.hidden)
        .slice(-30);
    if (e.length) return e;
    const r = Date.now() - ze.length * 6e4;
    return ze.map((n, a) => ({
        id: `s${a}`,
        role: a % 2 ? "user" : "assistant",
        type: "text",
        content: n,
        createdAt: r + a * 6e4,
    }));
}
const fe = { id: "cx-nobody", name: "TA", messages: [] },
    ee = (t, e) => (e != null && e.meAvatar ? { ...t, avatar: e.meAvatar } : t);
function pt({ item: t, char: e, me: r }) {
    const n = e || fe,
        a = f.useMemo(() => Ve(n), [n]);
    return s.jsx(J, {
        label: `${I(n) || "TA"} 的聊天 · ${t.target === "imessage" ? "iMessage" : "微信"}`,
        children: (d) =>
            s.jsx(We, {
                char: n,
                me: ee(r, n),
                messages: a,
                preset: t.target,
                css: t.css,
                scope: d,
            }),
    });
}
function xt({ item: t, char: e, me: r }) {
    var o;
    const n = e || fe,
        a = f.useMemo(() => Ve(n), [n]),
        [d, l] = f.useState(!0),
        i = f.useMemo(() => {
            const u = (t.fields || []).map((m) => m.tag).filter(Boolean),
                p = (n.innerVoices || [])
                    .filter(
                        (m) =>
                            (m == null ? void 0 : m.text) &&
                            u.some((N) => m.text.includes(N)),
                    )
                    .slice(-8);
            return p.length
                ? p
                : [{ id: "cx-s", at: Date.now(), text: t.sample || ks(t) }];
        }, [n, t]),
        h = ((o = i[0]) == null ? void 0 : o.id) !== "cx-s";
    return s.jsx(J, {
        label: `${I(n) || "TA"} 的心声${h ? "" : " · 内容为样式自带的样例"}`,
        tools: s.jsx("button", {
            className: "btn-plain cx-stage-tool",
            onClick: () => l((u) => !u),
            children: d ? "收起心声" : "打开心声",
        }),
        children: (u) =>
            s.jsx(We, {
                char: n,
                me: ee(r, n),
                messages: a,
                scope: u,
                children: s.jsx(vs, {
                    open: d,
                    entries: i,
                    char: n,
                    me: ee(r, n),
                    fallbackTpl: "notes",
                    draftPreset: t,
                    onClose: () => l(!1),
                }),
            }),
    });
}
function De({ css: t = null, html: e = null, char: r, me: n }) {
    var v, k;
    const { state: a } = Fe(),
        d = r || fe,
        l = f.useMemo(
            () =>
                (a.offlineChat || [])
                    .filter(
                        (y) =>
                            y.charId === d.id && !y.theaterId && !y.chapterId,
                    )
                    .slice(-6),
            [a.offlineChat, d.id],
        ),
        i = Cs(d, a.offlineSchemes || []),
        h = Ns(i, Ss(d.offlineTheme)),
        o = $s(h),
        u =
            ((v = (a.offlineFloorCss || []).find(
                (y) => y.id === d.offlineFloorCss,
            )) == null
                ? void 0
                : v.css) || "",
        p = t ?? u,
        m = f.useMemo(() => {
            const y = Os(a.offline);
            return e ? [...y.filter((E) => E.id !== e.id), e] : y;
        }, [a.offline, e]),
        N = {
            char: I(d) || "TA",
            me:
                (n == null ? void 0 : n.realName) ||
                (n == null ? void 0 : n.nickname) ||
                "我",
        },
        $ = e
            ? s.jsx(As, {
                  block: {
                      kind: "html",
                      type: "preset",
                      preset: e.id,
                      data: Ms(e),
                      ok: !0,
                  },
                  names: N,
                  dark: o,
                  presets: m,
              })
            : null,
        x =
            (k = [...l].reverse().find((y) => y.role === "assistant")) == null
                ? void 0
                : k.id;
    return s.jsx(J, {
        label: l.length
            ? `${N.char} 最近的线下 · ${l.length} 层`
            : "线下 · 样例楼层（还没有线下记录）",
        children: (y) =>
            l.length
                ? s.jsxs(Es, {
                      title: "线下沉浸",
                      className: "ofl-root ofl-look",
                      style: Ts(h),
                      children: [
                          s.jsx(ie, {
                              css: (i == null ? void 0 : i.css) || "",
                              scope: `.${y} .ofl-look`,
                              alias: ".ofl-root",
                          }),
                          s.jsx(ie, {
                              css: p,
                              scope: `.${y} .ofl-look`,
                              alias: ".ofl-root",
                          }),
                          s.jsx("div", {
                              className: "ofl-page",
                              children: l.map((E, R) =>
                                  s.jsx(
                                      Ps,
                                      {
                                          f: E,
                                          idx: R,
                                          char: d,
                                          me: ee(n, d),
                                          dark: o,
                                          htmlPresets: m,
                                          onMenu: () => {},
                                          extra: E.id === x ? $ : null,
                                      },
                                      E.id,
                                  ),
                              ),
                          }),
                      ],
                  })
                : s.jsxs("div", {
                      style: { height: "100%", overflowY: "auto" },
                      children: [
                          s.jsx(_s, {
                              css: p,
                              theme: h,
                              char: d,
                              me: n,
                              scope: `${y}-fl`,
                          }),
                          $ &&
                              s.jsx("div", {
                                  style: { padding: 12 },
                                  children: $,
                              }),
                      ],
                  }),
    });
}
function Ie({ listCss: t = null, decor: e = null }) {
    const r = () => {};
    return s.jsx(J, {
        label: e ? "消息页 · 装饰卡在列表顶部" : "消息页",
        children: (n) =>
            s.jsx(zs, {
                look: { scope: n, listCss: t, decor: e },
                onBack: r,
                onOpenChat: r,
                onOpenAddChar: r,
                onOpenGroup: r,
                onGoContacts: r,
                onGoMe: r,
            }),
    });
}
function gt({ item: t }) {
    const e = f.useMemo(() => ({ widget: t }), [t]),
        r = () => {};
    return s.jsx(J, {
        label: "桌面第一页 · 新组件排在最前",
        children: () =>
            s.jsx(Ds, { look: e, onOpenApp: r, onOpenSystemPage: r }),
    });
}
function ft({ item: t, styleId: e, chars: r = [], char: n }) {
    const a =
            (n && te(n).length ? n : r.find((l) => te(l).length)) ||
            n ||
            r[0] ||
            null,
        d = f.useMemo(() => ({ style: { ...t, id: e } }), [t, e]);
    return a
        ? s.jsx(J, {
              label: te(a).length
                  ? `${I(a)} 的专访`
                  : `${I(a)} · 还没有专访，显示封面`,
              children: () => s.jsx(Zs, { char: a, onBack: () => {}, look: d }),
          })
        : null;
}
const Xe = Le(Ue, "Codex"),
    F = (t) => {
        try {
            return localStorage.getItem(t);
        } catch {
            return null;
        }
    },
    V = (t, e) => {
        try {
            return (
                e === null
                    ? localStorage.removeItem(t)
                    : localStorage.setItem(t, e),
                !0
            );
        } catch {
            return !1;
        }
    },
    pe = [
        ["codex", "Codex 通道"],
        ["chat", "聊天通道"],
        ["memory", "记忆通道"],
        ["insta", "Insta 通道"],
        ["phone", "查手机通道"],
        ["mcp", "工具通道"],
    ],
    bt = [
        [
            "写一张角色卡",
            "帮我写一张角色卡：先问我想要什么样的人，再写人设、网名和签名。",
        ],
        [
            "写一条功能性世界书",
            "写一条世界书：让角色说话更有活人感、不油腻。写机制和判据，不要禁用词表和示范台词，绑定给所有角色。",
        ],
        [
            "设计一套心声样式",
            "设计一套心声样式：像手写便签，黑白灰，字段包括时间、一句话和展开的心里话。",
        ],
        [
            "美化消息页",
            "为消息页做一套样式：留白多、发丝线分隔、圆形头像，分组标题用小号英文并拉开字距。",
        ],
        [
            "制作一张装饰卡",
            "做一张消息页装饰卡：杂志刊头风格，显示昵称、签名和今天的日期。",
        ],
        [
            "调整专访风格",
            "为专访做一套新风格：文艺周刊，暖白纸色，提问更日常。",
        ],
        [
            "线上聊天气泡",
            "为微信模式的聊天做一套美化：气泡更圆润，对方气泡白底加发丝线，我方气泡近黑。",
        ],
    ];
function Z(t, e) {
    var a, d;
    const r = t.api || {};
    if (String(e.lane).startsWith("preset:")) {
        const l = String(e.lane).slice(7),
            i = Je(r.presets, l);
        if (i) {
            const h = Ws(i, { modelName: e.model || "", fromId: l });
            return {
                baseUrl: h.baseUrl,
                apiKey: h.apiKey,
                model: h.model,
                temperature: 0.7,
            };
        }
    }
    const n =
        (a = r[e.lane]) != null && a.baseUrl
            ? r[e.lane]
            : (d = r.codex) != null && d.baseUrl
              ? r.codex
              : r.chat;
    return n ? { ...n, model: e.model || n.model } : null;
}
const G = new Map(),
    xe = "litot:codex-msg",
    oe = "litot:codex-done";
function jt(t, e) {
    const r = Ge(F).map((n) =>
        n.id === t && !n.msgs.some((a) => a.id === e.id)
            ? { ...n, msgs: [...n.msgs, e] }
            : n,
    );
    (V(ge, JSON.stringify(r.map((n) => ({ ...n, msgs: n.msgs.slice(-80) })))),
        window.dispatchEvent(
            new CustomEvent(xe, { detail: { sid: t, msg: e } }),
        ));
}
const Re = (t) => {
    var r;
    const e =
        (r = t == null ? void 0 : t.getBoundingClientRect) == null
            ? void 0
            : r.call(t);
    return e
        ? {
              left: e.left,
              right: e.right,
              top: e.top,
              bottom: e.bottom,
              width: e.width,
              height: e.height,
          }
        : null;
};
function Ye(t) {
    let e = null;
    const r = () => {
        (clearTimeout(e), (e = null));
    };
    return {
        onTouchStart: (n) => {
            r();
            const a = n.currentTarget;
            e = setTimeout(() => {
                ((e = null), t(Re(a)));
            }, 450);
        },
        onTouchMove: r,
        onTouchEnd: r,
        onTouchCancel: r,
        onContextMenu: (n) => {
            (n.preventDefault(), t(Re(n.currentTarget)));
        },
    };
}
const le = 196;
function yt({ anchor: t, items: e, onClose: r }) {
    if ((Fs(!!t, r), !t)) return null;
    const n = window.innerWidth,
        a = window.innerHeight,
        d = e.length * 46,
        l = t.bottom + 8 + d < a - 24,
        i = l ? t.bottom + 8 : Math.max(60, t.top - 8 - d),
        h = t.left + t.width / 2 > n / 2,
        o = Math.max(12, Math.min(n - le - 12, h ? t.right - le : t.left));
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx("button", {
                className: "btn-plain cx-menu-mask",
                "aria-label": "关闭",
                onClick: r,
            }),
            s.jsx("div", {
                className: `cx-menu ${l ? "" : "up"} ${h ? "r" : "l"}`,
                role: "menu",
                style: { top: i, left: o, width: le },
                children: e.map((u) =>
                    s.jsxs(
                        "button",
                        {
                            role: "menuitem",
                            className: `btn-plain cx-menu-i ${u.danger ? "danger" : ""}`,
                            onClick: () => {
                                (r(), u.onClick());
                            },
                            children: [
                                s.jsx("span", { children: u.label }),
                                u.icon,
                            ],
                        },
                        u.label,
                    ),
                ),
            }),
        ],
    });
}
function wt(t, e) {
    var r, n;
    return String(e.lane).startsWith("preset:")
        ? ((n = Je(
              (r = t.api) == null ? void 0 : r.presets,
              String(e.lane).slice(7),
          )) == null
              ? void 0
              : n.name) || "URL 预设"
        : (pe.find(([a]) => a === e.lane) || pe[0])[1].replace(" 通道", "");
}
function zt({ onBack: t }) {
    var we, ke, ve;
    const { state: e, patch: r, addCharacter: n, deleteCharacter: a } = Fe(),
        d = Is(),
        [l, i] = f.useState(() => Ge(F)),
        [h, o] = f.useState(() => l[l.length - 1].id),
        [u, p] = f.useState(""),
        [m, N] = f.useState(() => [...G.keys()][0] || ""),
        [$, x] = f.useState(""),
        [v, k] = f.useState(() => {
            try {
                return JSON.parse(F(Ee) || "[]") || [];
            } catch {
                return [];
            }
        }),
        [y, E] = f.useState(null),
        [R, W] = f.useState(null),
        T = f.useRef(null),
        B = f.useRef(null),
        w = l.find((c) => c.id === h) || l[0],
        C = (e.characters || []).find((c) => c.id === w.charId) || null;
    (f.useEffect(() => {
        V(
            ge,
            JSON.stringify(l.map((c) => ({ ...c, msgs: c.msgs.slice(-80) }))),
        );
    }, [l]),
        f.useEffect(() => {
            V(Ee, JSON.stringify(v.slice(0, 8)));
        }, [v]),
        f.useEffect(() => {
            var c;
            (c = T.current) == null ||
                c.scrollTo({ top: 1e9, behavior: "smooth" });
        }, [w.msgs.length, h, m]));
    const D = (c, g) =>
            i((j) => j.map((b) => (b.id === c ? { ...b, ...g(b) } : b))),
        L = () => {
            const c = ue({ lane: w.lane, model: w.model });
            (i((g) => [...g, c]), o(c.id), p(""));
        },
        H = (c) => {
            if (l.length <= 1) {
                (i([ue({ lane: w.lane, model: w.model })]), o(""));
                return;
            }
            const g = l.findIndex((b) => b.id === c),
                j = l.filter((b) => b.id !== c);
            (i(j), c === h && o(j[Math.max(0, g - 1)].id));
        };
    (f.useEffect(() => {
        l.some((c) => c.id === h) || o(l[l.length - 1].id);
    }, [l, h]),
        f.useEffect(() => {
            const c = (j) => {
                    const { sid: b, msg: P } = j.detail || {};
                    b &&
                        P &&
                        i((z) =>
                            z.map((O) =>
                                O.id === b && !O.msgs.some((A) => A.id === P.id)
                                    ? { ...O, msgs: [...O.msgs, P] }
                                    : O,
                            ),
                        );
                },
                g = (j) => {
                    var P, z;
                    const b = (P = j.detail) == null ? void 0 : P.sid;
                    (N((O) => (O === b ? "" : O)),
                        (z = j.detail) != null &&
                            z.error &&
                            d(j.detail.error, "error"));
                };
            return (
                window.addEventListener(xe, c),
                window.addEventListener(oe, g),
                () => {
                    (window.removeEventListener(xe, c),
                        window.removeEventListener(oe, g));
                }
            );
        }, [d]));
    const se = (c, g) =>
            D(c, (j) => ({ msgs: j.msgs.filter((b) => b.id !== g) })),
        be = async (c) => {
            const g = String(c ?? u).trim();
            if (!g || m) return;
            const j = Z(e, w);
            if (!(j != null && j.baseUrl)) {
                d("请先在 API 设置中配置 Codex 或聊天通道", "error");
                return;
            }
            p("");
            const b = w.id,
                P = {
                    id: `m${Date.now().toString(36)}`,
                    role: "user",
                    content: g,
                    ts: Date.now(),
                },
                z = [...w.msgs, P];
            (D(b, (M) => ({
                msgs: z,
                title: M.named || M.msgs.length ? M.title : me(g),
            })),
                N(b));
            const O = new AbortController();
            G.set(b, O);
            let A = "";
            try {
                const M = lt({
                        char: C ? he(C) : "",
                        persona: (C == null ? void 0 : C.persona) || "",
                        relation: C ? ot(C, { meName: Js(e.me) || "" }) : "",
                        local: tt(e, F),
                    }),
                    U = await Xe.codex(
                        j,
                        [
                            { role: "system", content: M },
                            ...z
                                .slice(-24)
                                .map((Ce) => ({
                                    role: Ce.role,
                                    content: Ce.content,
                                })),
                        ],
                        { signal: O.signal, fallback: e.api.chat },
                    );
                jt(b, {
                    id: `m${Date.now().toString(36)}a`,
                    role: "assistant",
                    content: U.content || "",
                    ts: Date.now(),
                    model: U.model || j.model,
                    as: C ? I(C) : "",
                    usage: U.usage,
                });
            } catch (M) {
                O.signal.aborted || (A = M.message || "请求失败");
            }
            (G.delete(b),
                window.dispatchEvent(
                    new CustomEvent(oe, { detail: { sid: b, error: A } }),
                ));
        },
        qe = () => {
            var c;
            ((c = G.get(m)) == null || c.abort(), G.delete(m), N(""));
        },
        Qe = (c, g, j) => {
            const b = ct(j.kind, j.item, { readLs: F, state: e });
            if (!b) return;
            if (b.error) {
                d(b.error, "error");
                return;
            }
            if (b.ls) {
                for (const [O, A] of Object.entries(b.ls))
                    if (!V(O, A)) {
                        d("本机存储空间不足", "error");
                        return;
                    }
            }
            b.patch && r(b.patch);
            const P = b.run ? b.run({ addCharacter: n, patch: r }) : null;
            b.ls && window.dispatchEvent(new Event(b.event || Se));
            const z = {
                id: `u${Date.now().toString(36)}`,
                at: Date.now(),
                kind: j.kind,
                name: j.item.name || _[j.kind].label,
                added: b.added || null,
                extra: P,
                ref: `${c}:${g}`,
            };
            (k((O) => [z, ...O].slice(0, 8)),
                D(w.id, (O) => ({
                    msgs: O.msgs.map((A) =>
                        A.id === c
                            ? {
                                  ...A,
                                  applied: { ...(A.applied || {}), [g]: z.id },
                              }
                            : A,
                    ),
                })),
                d(b.note));
        },
        je = (c) => {
            var z, O;
            const g = v.find((A) => A.id === c);
            if (!g) {
                d("这条撤销记录已不存在", "error");
                return;
            }
            const j = it(g.kind, g, { readLs: F });
            if (j.error) {
                d(j.error, "error");
                return;
            }
            j.patch && r(j.patch);
            for (const [A, M] of Object.entries(j.ls || {})) V(A, M);
            (j.ls && window.dispatchEvent(new Event(j.event || Se)),
                (z = g.extra) != null && z.removeChar && a(g.extra.removeChar),
                (O = g.extra) != null &&
                    O.charId &&
                    r((A) => ({
                        characters: A.characters.map((M) =>
                            M.id === g.extra.charId
                                ? { ...M, ...g.extra.before }
                                : M,
                        ),
                    })),
                k((A) => A.filter((M) => M.id !== c)));
            const [b, P] = g.ref.split(":");
            (i((A) =>
                A.map((M) => ({
                    ...M,
                    msgs: M.msgs.map((U) =>
                        U.id === b
                            ? {
                                  ...U,
                                  applied: { ...(U.applied || {}), [P]: "" },
                              }
                            : U,
                    ),
                })),
            ),
                d("已撤销，恢复到应用之前"));
        };
    ce.useLayoutEffect(() => {
        var j;
        const c = B.current;
        if (!c) return;
        c.style.height = "auto";
        const g = Math.round(
            (((j = window.visualViewport) == null ? void 0 : j.height) ||
                window.innerHeight) * 0.4,
        );
        ((c.style.height = `${Math.min(c.scrollHeight, g)}px`),
            (c.style.overflowY = c.scrollHeight > g ? "auto" : "hidden"));
    }, [u, h]);
    const ye = m === w.id,
        Ze = {
            lane: Z(e, w),
            fallback: (we = e.api) == null ? void 0 : we.chat,
            preset:
                ((ke = e.ui) == null ? void 0 : ke.chatPreset) === "imessage"
                    ? "imessage"
                    : "wechat",
            chars: e.characters || [],
            testChar: C || (e.characters || [])[0] || null,
            lookChar: mt(e.characters || [], C),
        },
        es = w.msgs.length === 0;
    return s.jsxs("div", {
        className: "cx-root",
        children: [
            s.jsxs("header", {
                className: "cx-top",
                children: [
                    s.jsx("button", {
                        className: "btn-plain cx-ico",
                        onClick: t,
                        "aria-label": "返回",
                        children: s.jsx($e, { size: 22, strokeWidth: 2 }),
                    }),
                    s.jsxs("button", {
                        className: "btn-plain cx-model",
                        onClick: () => x("model"),
                        children: [
                            s.jsxs("span", {
                                className: "cx-model-t",
                                children: [s.jsx(q, { size: 16 }), "Codex"],
                            }),
                            s.jsxs("span", {
                                className: "cx-model-s",
                                children: [
                                    wt(e, w),
                                    " · ",
                                    ((ve = Z(e, w)) == null
                                        ? void 0
                                        : ve.model) || "未配置",
                                    s.jsx(Oe, { size: 12, strokeWidth: 2.4 }),
                                ],
                            }),
                        ],
                    }),
                    s.jsxs("span", {
                        className: "cx-top-r",
                        children: [
                            s.jsx("button", {
                                className: "btn-plain cx-ico",
                                onClick: L,
                                "aria-label": "新窗口",
                                children: s.jsx(Gs, {
                                    size: 20,
                                    strokeWidth: 2,
                                }),
                            }),
                            s.jsx("button", {
                                className: "btn-plain cx-ico",
                                onClick: () => x("more"),
                                "aria-label": "更多",
                                children: s.jsx(Vs, {
                                    size: 20,
                                    strokeWidth: 2,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx("nav", {
                className: "cx-tabs",
                role: "tablist",
                children: l.map((c) =>
                    s.jsxs(
                        "button",
                        {
                            role: "tab",
                            "aria-selected": c.id === w.id,
                            className: `btn-plain cx-tab ${c.id === w.id ? "on" : ""}`,
                            onClick: () =>
                                c.id === w.id ? x("wins") : o(c.id),
                            children: [
                                s.jsx("span", { children: c.title }),
                                m === c.id &&
                                    s.jsx("i", { className: "cx-tab-dot" }),
                                c.id === w.id &&
                                    s.jsx("span", {
                                        className: "cx-tab-x",
                                        role: "button",
                                        "aria-label": "删除此窗口",
                                        onClick: (g) => {
                                            (g.stopPropagation(), H(c.id));
                                        },
                                        children: s.jsx(Xs, {
                                            size: 11,
                                            strokeWidth: 2.6,
                                        }),
                                    }),
                            ],
                        },
                        c.id,
                    ),
                ),
            }),
            s.jsx("main", {
                className: "cx-scroll",
                ref: T,
                children: es
                    ? s.jsxs("div", {
                          className: "cx-empty",
                          children: [
                              C
                                  ? s.jsxs("span", {
                                        className: "cx-empty-pair",
                                        children: [
                                            s.jsx("span", {
                                                className: "cx-empty-mark sm",
                                                children: s.jsx(q, {
                                                    size: 28,
                                                }),
                                            }),
                                            s.jsx(X, { char: C, size: 56 }),
                                        ],
                                    })
                                  : s.jsx("span", {
                                        className: "cx-empty-mark is-alive",
                                        children: s.jsx(Rs, {
                                            size: 58,
                                            alive: !0,
                                        }),
                                    }),
                              "   ",
                              s.jsx("h2", {
                                  children: C
                                      ? `和 ${I(C)} 一起做`
                                      : "需要做些什么？",
                              }),
                              s.jsx("p", {
                                  children: C
                                      ? `${I(C)} 会用自己的语气陪你做。生成的样式先在沙箱中预览，确认后再应用，每次应用都可以撤销。本窗口的对话不会写入你们的聊天记录与记忆。`
                                      : "生成的样式先在沙箱中预览，确认后再应用到本机；每次应用都可以撤销。",
                              }),
                              s.jsx("div", {
                                  className: "cx-sug",
                                  children: bt.map(([c, g]) =>
                                      s.jsxs(
                                          "button",
                                          {
                                              className: "btn-plain",
                                              onClick: () => {
                                                  var j;
                                                  (p(g),
                                                      (j = B.current) == null ||
                                                          j.focus());
                                              },
                                              children: [
                                                  s.jsx("span", {
                                                      children: c,
                                                  }),
                                                  s.jsx($e, {
                                                      size: 14,
                                                      style: {
                                                          transform:
                                                              "rotate(180deg)",
                                                      },
                                                  }),
                                              ],
                                          },
                                          c,
                                      ),
                                  ),
                              }),
                          ],
                      })
                    : s.jsxs("div", {
                          className: "cx-thread",
                          children: [
                              w.msgs.map((c) =>
                                  c.role === "user"
                                      ? s.jsx(
                                            "div",
                                            {
                                                className: "cx-u",
                                                children: s.jsx("div", {
                                                    className: "cx-u-b",
                                                    ...Ye((g) =>
                                                        E({
                                                            ...c,
                                                            __anchor: g,
                                                        }),
                                                    ),
                                                    children: c.content,
                                                }),
                                            },
                                            c.id,
                                        )
                                      : s.jsx(
                                            kt,
                                            {
                                                m: c,
                                                char: C,
                                                me: e.me,
                                                sim: Ze,
                                                onApply: Qe,
                                                onUndo: je,
                                                onHold: (g) =>
                                                    E({ ...c, __anchor: g }),
                                            },
                                            c.id,
                                        ),
                              ),
                              ye &&
                                  s.jsxs("div", {
                                      className: "cx-a",
                                      children: [
                                          s.jsx(X, { char: C }),
                                          s.jsxs("div", {
                                              className: "cx-a-body",
                                              children: [
                                                  s.jsx("div", {
                                                      className: "cx-a-name",
                                                      children: C
                                                          ? I(C)
                                                          : "Codex",
                                                  }),
                                                  s.jsxs("div", {
                                                      className: "cx-thinking",
                                                      children: [
                                                          s.jsx("i", {}),
                                                          s.jsx("i", {}),
                                                          s.jsx("i", {}),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                          ],
                      }),
            }),
            s.jsx("footer", {
                className: "cx-compose",
                children: s.jsxs("div", {
                    className: "cx-box",
                    children: [
                        s.jsx("textarea", {
                            ref: B,
                            rows: 1,
                            value: u,
                            placeholder: "描述你想做的：角色卡、世界书、美化…",
                            onChange: (c) => p(c.target.value),
                            onKeyDown: (c) => {
                                c.key === "Enter" &&
                                    (c.metaKey || c.ctrlKey) &&
                                    (c.preventDefault(), be());
                            },
                        }),
                        s.jsxs("div", {
                            className: "cx-box-bar",
                            children: [
                                s.jsxs("button", {
                                    className: `btn-plain cx-chip ${C ? "on" : ""}`,
                                    onClick: () => x("char"),
                                    children: [
                                        C
                                            ? s.jsx(X, { char: C, size: 18 })
                                            : s.jsx(Ys, {
                                                  size: 14,
                                                  strokeWidth: 2,
                                              }),
                                        C ? `与 ${I(C)} 协作` : "独自工作",
                                        s.jsx(Oe, {
                                            size: 12,
                                            strokeWidth: 2.4,
                                        }),
                                    ],
                                }),
                                ye
                                    ? s.jsx("button", {
                                          className: "btn-plain cx-send stop",
                                          onClick: qe,
                                          "aria-label": "停止",
                                          children: s.jsx(qs, {
                                              size: 12,
                                              fill: "currentColor",
                                          }),
                                      })
                                    : s.jsx("button", {
                                          className: "btn-plain cx-send",
                                          disabled: !u.trim(),
                                          onClick: () => be(),
                                          "aria-label": "发送",
                                          children: s.jsx(He, {
                                              size: 18,
                                              strokeWidth: 2.4,
                                          }),
                                      }),
                            ],
                        }),
                    ],
                }),
            }),
            y &&
                s.jsx(yt, {
                    anchor: y.__anchor,
                    onClose: () => E(null),
                    items: [
                        {
                            label: "复制",
                            icon: s.jsx(Ke, { size: 17, strokeWidth: 1.8 }),
                            onClick: async () => {
                                try {
                                    (await navigator.clipboard.writeText(
                                        String(y.content || ""),
                                    ),
                                        d("已复制"));
                                } catch {}
                            },
                        },
                        {
                            label: "删除",
                            danger: !0,
                            icon: s.jsx(Ae, { size: 17, strokeWidth: 1.8 }),
                            onClick: () => W({ sid: w.id, m: y }),
                        },
                    ],
                }),
            s.jsx(Bs, {
                open: !!R,
                onClose: () => W(null),
                title: "删除这条消息？",
                message:
                    "删除后不可恢复；已经应用的样式不受影响，仍可在撤销记录中撤销。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (R && se(R.sid, R.m.id), W(null));
                    },
                },
            }),
            s.jsx($t, {
                open: $ === "model",
                onClose: () => x(""),
                state: e,
                sess: w,
                onPick: (c) => {
                    D(w.id, () => c);
                },
                toast: d,
            }),
            s.jsx(Q, {
                open: $ === "char",
                onClose: () => x(""),
                title: "协作对象",
                children: s.jsxs("div", {
                    className: "cx-pick",
                    children: [
                        s.jsxs("button", {
                            className: `btn-plain ${w.charId ? "" : "on"}`,
                            onClick: () => {
                                (D(w.id, () => ({ charId: "" })), x(""));
                            },
                            children: [
                                s.jsx("span", {
                                    className: "cx-pick-ava",
                                    children: s.jsx(q, { size: 18 }),
                                }),
                                s.jsxs("span", {
                                    className: "cx-pick-t",
                                    children: [
                                        s.jsx("b", { children: "独自工作" }),
                                        s.jsx("small", {
                                            children: "由 Codex 直接回复",
                                        }),
                                    ],
                                }),
                                !w.charId && s.jsx(Y, { size: 16 }),
                            ],
                        }),
                        (e.characters || []).map((c) =>
                            s.jsxs(
                                "button",
                                {
                                    className: `btn-plain ${w.charId === c.id ? "on" : ""}`,
                                    onClick: () => {
                                        (D(w.id, () => ({ charId: c.id })),
                                            x(""));
                                    },
                                    children: [
                                        s.jsx(X, { char: c, size: 34 }),
                                        s.jsxs("span", {
                                            className: "cx-pick-t",
                                            children: [
                                                s.jsx("b", { children: de(c) }),
                                                s.jsx("small", {
                                                    children:
                                                        "以其语气协作，不写入聊天记录与记忆",
                                                }),
                                            ],
                                        }),
                                        w.charId === c.id &&
                                            s.jsx(Y, { size: 16 }),
                                    ],
                                },
                                c.id,
                            ),
                        ),
                    ],
                }),
            }),
            s.jsx(Ls, {
                open: $ === "more",
                onClose: () => x(""),
                actions: [
                    {
                        label: `撤销记录（${v.length}）`,
                        onClick: () => setTimeout(() => x("undo"), 0),
                    },
                    {
                        label: Ne() ? "退出安全模式" : "进入安全模式",
                        onClick: () => Us(!Ne()),
                    },
                    {
                        label: "管理窗口（重命名、删除）",
                        onClick: () => setTimeout(() => x("wins"), 0),
                    },
                    {
                        label: "清空本窗口",
                        onClick: () =>
                            D(w.id, () => ({
                                msgs: [],
                                title: "新对话",
                                named: !1,
                            })),
                    },
                    {
                        label: "删除本窗口",
                        destructive: !0,
                        onClick: () => H(w.id),
                    },
                ],
            }),
            s.jsx(Q, {
                open: $ === "wins",
                onClose: () => x(""),
                title: "窗口",
                children: s.jsxs("div", {
                    className: "cx-pick",
                    children: [
                        l.map((c) =>
                            s.jsxs(
                                "div",
                                {
                                    className: `cx-win-row ${c.id === w.id ? "on" : ""}`,
                                    children: [
                                        s.jsx("input", {
                                            className: "cx-win-name",
                                            value: c.title,
                                            maxLength: 20,
                                            "aria-label": "窗口名称",
                                            onChange: (g) =>
                                                D(c.id, () => ({
                                                    title: g.target.value,
                                                    named: !0,
                                                })),
                                            onBlur: (g) => {
                                                g.target.value.trim() ||
                                                    D(c.id, (j) => {
                                                        var b;
                                                        return {
                                                            title: me(
                                                                (b =
                                                                    j.msgs.find(
                                                                        (P) =>
                                                                            P.role ===
                                                                            "user",
                                                                    )) == null
                                                                    ? void 0
                                                                    : b.content,
                                                            ),
                                                            named: !1,
                                                        };
                                                    });
                                            },
                                        }),
                                        s.jsx("small", {
                                            children: c.msgs.length
                                                ? `${c.msgs.length} 条`
                                                : "空",
                                        }),
                                        s.jsx("button", {
                                            className: "btn-plain cx-win-del",
                                            onClick: () => H(c.id),
                                            "aria-label": "删除此窗口",
                                            children: s.jsx(Ae, {
                                                size: 15,
                                                strokeWidth: 2,
                                            }),
                                        }),
                                    ],
                                },
                                c.id,
                            ),
                        ),
                        s.jsx("div", {
                            className: "cx-pick-empty",
                            children:
                                "点名称直接修改。删除后该窗口的对话不可恢复；已应用的样式不受影响，仍可在撤销记录中撤销。",
                        }),
                    ],
                }),
            }),
            s.jsx(Q, {
                open: $ === "undo",
                onClose: () => x(""),
                title: "撤销记录",
                children: s.jsxs("div", {
                    className: "cx-pick",
                    children: [
                        !v.length &&
                            s.jsx("div", {
                                className: "cx-pick-empty",
                                children: "暂无可撤销的应用。",
                            }),
                        v.map((c) => {
                            var g;
                            return s.jsxs(
                                "div",
                                {
                                    className: "cx-undo-row",
                                    children: [
                                        s.jsxs("span", {
                                            className: "cx-pick-t",
                                            children: [
                                                s.jsx("b", {
                                                    children: c.name,
                                                }),
                                                s.jsxs("small", {
                                                    children: [
                                                        (g = _[c.kind]) == null
                                                            ? void 0
                                                            : g.label,
                                                        " · ",
                                                        new Date(
                                                            c.at,
                                                        ).toLocaleString(
                                                            "zh-CN",
                                                            {
                                                                month: "numeric",
                                                                day: "numeric",
                                                                hour: "2-digit",
                                                                minute: "2-digit",
                                                            },
                                                        ),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsxs("button", {
                                            className: "btn-plain cx-undo-btn",
                                            onClick: () => je(c.id),
                                            children: [
                                                s.jsx(Qs, {
                                                    size: 13,
                                                    strokeWidth: 2.2,
                                                }),
                                                "撤销",
                                            ],
                                        }),
                                    ],
                                },
                                c.id,
                            );
                        }),
                        s.jsx("div", {
                            className: "cx-pick-empty",
                            children:
                                "保留最近 8 次应用。安全模式会暂停所有自定义样式，不删除数据。",
                        }),
                    ],
                }),
            }),
        ],
    });
}
function X({ char: t, size: e = 26 }) {
    return t
        ? s.jsx("span", {
              className: "cx-ava",
              style: { width: e, height: e },
              children: t.avatar
                  ? s.jsx(Hs, { src: t.avatar, alt: "" })
                  : s.jsx("i", {
                        style: { fontSize: e * 0.42 },
                        children: I(t).slice(0, 1),
                    }),
          })
        : s.jsx("span", {
              className: "cx-ava bunny",
              style: { width: e, height: e },
              children: s.jsx(q, { size: Math.round(e * 0.62) }),
          });
}
function kt({
    m: t,
    char: e,
    me: r,
    sim: n,
    onApply: a,
    onUndo: d,
    onHold: l,
}) {
    const i = f.useMemo(() => et(t.content), [t.content]);
    return s.jsxs("div", {
        className: "cx-a",
        children: [
            s.jsx(X, { char: t.as ? e : null }),
            s.jsxs("div", {
                className: "cx-a-body",
                ...(l ? Ye(l) : null),
                children: [
                    s.jsxs("div", {
                        className: "cx-a-name",
                        children: [
                            t.as || "Codex",
                            t.model
                                ? s.jsx("small", { children: t.model })
                                : null,
                        ],
                    }),
                    i.map((h, o) => {
                        var u;
                        return h.type === "text"
                            ? s.jsx(vt, { text: h.text }, o)
                            : h.type === "code"
                              ? s.jsx(
                                    Ct,
                                    { lang: h.lang, code: h.code, cut: h.cut },
                                    o,
                                )
                              : s.jsx(
                                    Nt,
                                    {
                                        b: h,
                                        char: e,
                                        me: r,
                                        sim: n,
                                        applied:
                                            (u = t.applied) == null
                                                ? void 0
                                                : u[o],
                                        onApply: () => a(t.id, o, h),
                                        onUndo: () => {
                                            var p;
                                            return d(
                                                (p = t.applied) == null
                                                    ? void 0
                                                    : p[o],
                                            );
                                        },
                                    },
                                    o,
                                );
                    }),
                ],
            }),
        ],
    });
}
function vt({ text: t }) {
    const e = String(t)
            .trim()
            .split(/\n{2,}/),
        r = (n) =>
            n
                .split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
                .map((a, d) =>
                    /^\*\*[^*]+\*\*$/.test(a)
                        ? s.jsx("b", { children: a.slice(2, -2) }, d)
                        : /^`[^`]+`$/.test(a)
                          ? s.jsx("code", { children: a.slice(1, -1) }, d)
                          : s.jsx(ce.Fragment, { children: a }, d),
                );
    return s.jsx("div", {
        className: "cx-rich",
        children: e.map((n, a) => {
            const d = n.split(`
`);
            return d.every((l) => /^\s*[-*•]\s+/.test(l))
                ? s.jsx(
                      "ul",
                      {
                          children: d.map((l, i) =>
                              s.jsx(
                                  "li",
                                  {
                                      children: r(
                                          l.replace(/^\s*[-*•]\s+/, ""),
                                      ),
                                  },
                                  i,
                              ),
                          ),
                      },
                      a,
                  )
                : /^#{1,4}\s/.test(n)
                  ? s.jsx("h4", { children: r(n.replace(/^#{1,4}\s+/, "")) }, a)
                  : s.jsx(
                        "p",
                        {
                            children: d.map((l, i) =>
                                s.jsxs(
                                    ce.Fragment,
                                    {
                                        children: [
                                            i > 0 && s.jsx("br", {}),
                                            r(l),
                                        ],
                                    },
                                    i,
                                ),
                            ),
                        },
                        a,
                    );
        }),
    });
}
function Ct({ lang: t, code: e, cut: r }) {
    const [n, a] = f.useState(!1),
        d = async () => {
            try {
                (await navigator.clipboard.writeText(e),
                    a(!0),
                    setTimeout(() => a(!1), 1400));
            } catch {}
        };
    return s.jsxs("div", {
        className: "cx-code",
        children: [
            s.jsxs("div", {
                className: "cx-code-h",
                children: [
                    s.jsxs("span", {
                        children: [t || "code", r ? " · 未完整" : ""],
                    }),
                    s.jsxs("button", {
                        className: "btn-plain",
                        onClick: d,
                        children: [
                            n
                                ? s.jsx(Y, { size: 13 })
                                : s.jsx(Ke, { size: 13 }),
                            n ? "已复制" : "复制",
                        ],
                    }),
                ],
            }),
            s.jsx("pre", { children: e }),
        ],
    });
}
function Nt({
    b: t,
    char: e,
    me: r,
    sim: n,
    applied: a,
    onApply: d,
    onUndo: l,
}) {
    var m;
    const [i, h] = f.useState(!0),
        [o, u] = f.useState(!1),
        p = _[t.kind];
    return s.jsxs("div", {
        className: `cx-card ${a ? "is-applied" : ""}`,
        children: [
            s.jsxs("div", {
                className: "cx-card-h",
                children: [
                    s.jsx("span", {
                        className: "cx-card-k",
                        children: p.label,
                    }),
                    s.jsx("b", {
                        children:
                            ((m = t.item) == null ? void 0 : m.name) ||
                            "未命名",
                    }),
                    !t.error &&
                        s.jsx("button", {
                            className: "btn-plain cx-card-tog",
                            onClick: () => h((N) => !N),
                            children: i ? "收起" : "预览",
                        }),
                ],
            }),
            t.error
                ? s.jsxs("div", {
                      className: "cx-card-err",
                      children: [
                          t.error,
                          s.jsx("pre", { children: t.raw.slice(0, 600) }),
                      ],
                  })
                : s.jsxs(s.Fragment, {
                      children: [
                          i &&
                              s.jsx("div", {
                                  className: "cx-card-pv",
                                  children: s.jsx(St, {
                                      kind: t.kind,
                                      item: t.item,
                                      char: e,
                                      me: r,
                                      sim: n,
                                  }),
                              }),
                          s.jsxs("div", {
                              className: "cx-card-f",
                              children: [
                                  s.jsx("button", {
                                      className: "btn-plain cx-card-code",
                                      onClick: () => u((N) => !N),
                                      children: o ? "隐藏代码" : "查看代码",
                                  }),
                                  a
                                      ? s.jsxs("span", {
                                            className: "cx-card-done",
                                            children: [
                                                s.jsx(Y, {
                                                    size: 14,
                                                    strokeWidth: 2.6,
                                                }),
                                                "已应用",
                                                s.jsx("button", {
                                                    className: "btn-plain",
                                                    onClick: l,
                                                    children: "撤销",
                                                }),
                                            ],
                                        })
                                      : s.jsx("button", {
                                            className: "btn-plain cx-card-go",
                                            onClick: d,
                                            children: "应用",
                                        }),
                              ],
                          }),
                          o &&
                              s.jsx("pre", {
                                  className: "cx-card-src",
                                  children: t.raw.trim(),
                              }),
                      ],
                  }),
        ],
    });
}
function St({ kind: t, item: e, char: r, me: n, sim: a }) {
    const d = f.useMemo(
        () =>
            `cx${Math.abs([...JSON.stringify(e)].reduce((l, i) => (l * 31 + i.charCodeAt(0)) | 0, 7)).toString(36)}`,
        [e],
    );
    switch (t) {
        case "thought":
            return s.jsx(xt, {
                item: { ...e, id: d },
                char: a == null ? void 0 : a.lookChar,
                me: n,
            });
        case "listCss":
            return s.jsx(Ie, { listCss: e.css });
        case "decor":
            return s.jsx(Ie, { decor: { ...e, id: d } });
        case "interview":
            return s.jsx(ft, {
                item: e,
                styleId: d,
                chars: a == null ? void 0 : a.chars,
                char: a == null ? void 0 : a.lookChar,
            });
        case "htmlpreset":
            return s.jsx(De, {
                html: { ...e, id: `${d}-hp` },
                char: a == null ? void 0 : a.lookChar,
                me: n,
            });
        case "widget":
            return s.jsx(gt, { item: e });
        case "chatCss":
            return s.jsx(pt, {
                item: e,
                char: a == null ? void 0 : a.lookChar,
                me: n,
            });
        case "floor":
            return s.jsx(De, {
                css: e.css,
                char: a == null ? void 0 : a.lookChar,
                me: n,
            });
        case "char":
            return s.jsx(ne, {
                preset: a == null ? void 0 : a.preset,
                char: { id: d, name: e.name, avatar: null, messages: [] },
                me: n,
                lane: a == null ? void 0 : a.lane,
                fallback: a == null ? void 0 : a.fallback,
                system: ae({ name: e.name, persona: e.persona }),
                hint: `和「${e.name}」试聊一句，看看人设立不立得住。`,
            });
        case "charEdit": {
            const l = ((a == null ? void 0 : a.chars) || []).find(
                (h) => h.name === e.char || h.realName === e.char,
            );
            if (!l)
                return s.jsxs("div", {
                    className: "cx-pv-note",
                    children: ["本机没有叫「", e.char, "」的角色，应用不了。"],
                });
            const i = `${e.set.persona ?? l.persona ?? ""}${
                e.appendPersona
                    ? `

${e.appendPersona}`
                    : ""
            }`;
            return s.jsx(ne, {
                preset: a == null ? void 0 : a.preset,
                char: l,
                me: n,
                lane: a == null ? void 0 : a.lane,
                fallback: a == null ? void 0 : a.fallback,
                system: ae({ name: he(l), persona: i }),
                hint: `按修改后的样子和「${de(l)}」试聊一句。`,
            });
        }
        case "world":
        case "prompt": {
            const l = a == null ? void 0 : a.testChar,
                i =
                    t === "world"
                        ? e.entries.map(
                              (h) => `【${h.name || "条目"}】
${h.body}`,
                          ).join(`

`)
                        : e.text;
            return s.jsxs(s.Fragment, {
                children: [
                    t === "world" &&
                        s.jsxs("ol", {
                            className: "cx-pv-world",
                            children: [
                                e.entries
                                    .slice(0, 6)
                                    .map((h, o) =>
                                        s.jsxs(
                                            "li",
                                            {
                                                children: [
                                                    s.jsx("b", {
                                                        children:
                                                            h.name ||
                                                            `条目 ${o + 1}`,
                                                    }),
                                                    s.jsx("span", {
                                                        children: h.body.slice(
                                                            0,
                                                            80,
                                                        ),
                                                    }),
                                                ],
                                            },
                                            o,
                                        ),
                                    ),
                                e.entries.length > 6 &&
                                    s.jsxs("li", {
                                        className: "more",
                                        children: [
                                            "另有 ",
                                            e.entries.length - 6,
                                            " 条",
                                        ],
                                    }),
                            ],
                        }),
                    l
                        ? s.jsx(ne, {
                              preset: a == null ? void 0 : a.preset,
                              char: l,
                              me: n,
                              lane: a == null ? void 0 : a.lane,
                              fallback: a == null ? void 0 : a.fallback,
                              system: ae({
                                  name: he(l),
                                  persona: l.persona,
                                  extra: i,
                              }),
                              hint: `用「${de(l)}」带上这份${t === "world" ? "世界书" : "提示词模块"}试聊一句。`,
                          })
                        : s.jsx("div", {
                              className: "cx-pv-note",
                              children:
                                  "本机还没有角色，建一个角色后可以试聊。",
                          }),
                ],
            });
        }
        default:
            return null;
    }
}
function $t({ open: t, onClose: e, state: r, sess: n, onPick: a, toast: d }) {
    const [l, i] = f.useState({}),
        [h, o] = f.useState(""),
        [u, p] = f.useState(""),
        m = r.api || {},
        N = [
            ...pe
                .filter(([x]) => {
                    var v;
                    return (v = m[x]) == null ? void 0 : v.baseUrl;
                })
                .map(([x, v]) => ({ key: x, label: v, model: m[x].model })),
            ...(m.presets || [])
                .filter((x) => x.baseUrl)
                .map((x) => {
                    var v, k;
                    return {
                        key: `preset:${x.id}`,
                        label: x.name || "URL 预设",
                        model:
                            ((k = (v = x.models) == null ? void 0 : v[0]) ==
                            null
                                ? void 0
                                : k.name) || "",
                    };
                }),
        ],
        $ = async (x) => {
            const v = Z(r, { lane: x, model: "" });
            if (v != null && v.baseUrl) {
                o(x);
                try {
                    i((y) => ({ ...y, [x]: [] }));
                    const k = await Xe.listModels(v);
                    i((y) => ({ ...y, [x]: k }));
                } catch (k) {
                    d(k.message, "error");
                }
                o("");
            }
        };
    return s.jsx(Q, {
        open: t,
        onClose: e,
        title: "通道与模型",
        children: s.jsxs("div", {
            className: "cx-pick",
            children: [
                !N.length &&
                    s.jsx("div", {
                        className: "cx-pick-empty",
                        children:
                            "尚未配置任何通道。请先在 设置 → 模型与 API 中填写。",
                    }),
                N.map((x) => {
                    const v = n.lane === x.key,
                        k = l[x.key];
                    return s.jsxs(
                        "div",
                        {
                            className: `cx-lane ${v ? "on" : ""}`,
                            children: [
                                s.jsxs("button", {
                                    className: "btn-plain cx-lane-h",
                                    onClick: () =>
                                        a({ lane: x.key, model: "" }),
                                    children: [
                                        s.jsxs("span", {
                                            className: "cx-pick-t",
                                            children: [
                                                s.jsx("b", {
                                                    children: x.label,
                                                }),
                                                s.jsxs("small", {
                                                    children: [
                                                        "默认模型 ",
                                                        x.model || "—",
                                                    ],
                                                }),
                                            ],
                                        }),
                                        v && s.jsx(Y, { size: 16 }),
                                    ],
                                }),
                                v &&
                                    s.jsxs("div", {
                                        className: "cx-lane-b",
                                        children: [
                                            s.jsxs("div", {
                                                className: "cx-lane-row",
                                                children: [
                                                    s.jsx("input", {
                                                        value: u,
                                                        onChange: (y) =>
                                                            p(y.target.value),
                                                        placeholder:
                                                            n.model ||
                                                            "输入模型名称",
                                                    }),
                                                    s.jsx("button", {
                                                        className: "btn-plain",
                                                        disabled: !u.trim(),
                                                        onClick: () => {
                                                            (a({
                                                                model: u.trim(),
                                                            }),
                                                                p(""),
                                                                e());
                                                        },
                                                        children: "使用",
                                                    }),
                                                    s.jsx("button", {
                                                        className: "btn-plain",
                                                        onClick: () => $(x.key),
                                                        children:
                                                            h === x.key
                                                                ? "获取中…"
                                                                : "获取列表",
                                                    }),
                                                ],
                                            }),
                                            k &&
                                                s.jsxs("div", {
                                                    className: "cx-models",
                                                    children: [
                                                        k.length === 0 &&
                                                            h !== x.key &&
                                                            s.jsx("div", {
                                                                className:
                                                                    "cx-pick-empty",
                                                                children:
                                                                    "没有取到模型。",
                                                            }),
                                                        k.map((y) =>
                                                            s.jsx(
                                                                "button",
                                                                {
                                                                    className: `btn-plain ${(n.model || x.model) === y ? "on" : ""}`,
                                                                    onClick:
                                                                        () => {
                                                                            (a({
                                                                                model: y,
                                                                            }),
                                                                                e());
                                                                        },
                                                                    children: y,
                                                                },
                                                                y,
                                                            ),
                                                        ),
                                                    ],
                                                }),
                                        ],
                                    }),
                            ],
                        },
                        x.key,
                    );
                }),
            ],
        }),
    });
}
export { zt as default };
