import { r as x, j as t } from "./vendor-react-95fb27ea.js";
import {
    u as W,
    a as M,
    mt as _,
    dK as j,
    mv as b,
    cn as L,
    pb as G,
    pc as k,
    A as K,
    pd as Z,
    pe as q,
    p as T,
    pf as J,
} from "./app-8da4ef6d.js";
import { bP as Q } from "./vendor-icons-9b064e5e.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const V = [
        [0, "默认"],
        [90, "90%"],
        [110, "110%"],
        [120, "120%"],
        [135, "135%"],
    ],
    O = [
        [0, "默认"],
        [300, "细"],
        [400, "常规"],
        [500, "中等"],
        [600, "粗"],
    ],
    X = [
        ["default", "默认"],
        ["custom", "自定义"],
        ["off", "关闭"],
    ];
function B({ kind: v, title: p, conf: c, setConf: i }) {
    const m = M(),
        o = x.useRef(null),
        d = c.mode || "default",
        f = async (r) => {
            if (!r) return;
            if (
                !/^audio\//.test(r.type) &&
                !/\.(mp3|m4a|aac|wav|caf|ogg)$/i.test(r.name || "")
            ) {
                m("请选择音频文件（mp3、m4a、wav 等）", "error");
                return;
            }
            if (r.size > 3 * 1024 * 1024) {
                m("音频文件请小于 3MB", "error");
                return;
            }
            const u = await T(r, { kind: "audio" });
            if (!u) {
                m("导入失败", "error");
                return;
            }
            (i({ mode: "custom", ref: u, name: r.name || "自定义音频" }),
                m("已导入"));
        };
    return t.jsxs(t.Fragment, {
        children: [
            t.jsx(k, {
                label: p,
                value: d,
                options: X,
                right:
                    d !== "off"
                        ? t.jsxs("button", {
                              className: "mini-btn btn-plain",
                              onClick: () => Z(v, { ...c, mode: d }),
                              children: [
                                  t.jsx(Q, { size: 12, fill: "currentColor" }),
                                  "试听",
                              ],
                          })
                        : null,
                onChange: (r) => {
                    var u;
                    if (r === "custom" && !c.ref) {
                        (u = o.current) == null || u.click();
                        return;
                    }
                    i({ ...c, mode: r });
                },
            }),
            d === "custom" &&
                t.jsx(b, {
                    title: "音频文件",
                    value: c.name || "未选择",
                    onClick: () => {
                        var r;
                        return (r = o.current) == null ? void 0 : r.click();
                    },
                }),
            t.jsx("input", {
                ref: o,
                type: "file",
                accept: "audio/*,.mp3,.m4a,.aac,.wav,.caf",
                onChange: (r) => {
                    var w;
                    const u = (w = r.target.files) == null ? void 0 : w[0];
                    ((r.target.value = ""), f(u));
                },
                style: {
                    position: "absolute",
                    width: 0,
                    height: 0,
                    opacity: 0,
                    pointerEvents: "none",
                },
            }),
        ],
    });
}
function re({ onClose: v }) {
    var F, E, R, $;
    const { state: p, patch: c } = W(),
        i = M(),
        m = x.useRef(null),
        o = ((F = p.ui) == null ? void 0 : F.appFont) || {},
        d = ((E = p.ui) == null ? void 0 : E.sounds) || {},
        f = (e) =>
            c((s) => {
                var n;
                return {
                    ui: {
                        ...s.ui,
                        appFont: {
                            ...(((n = s.ui) == null ? void 0 : n.appFont) ||
                                {}),
                            ...e,
                        },
                    },
                };
            }),
        r = (e, s) =>
            c((n) => {
                var g;
                return {
                    ui: {
                        ...n.ui,
                        sounds: {
                            ...(((g = n.ui) == null ? void 0 : g.sounds) || {}),
                            [e]: s,
                        },
                    },
                };
            }),
        u = async (e) => {
            if (!e) return;
            if (!q(e)) {
                i("请选择字体文件（ttf、otf、woff、woff2）", "error");
                return;
            }
            if (e.size > 25 * 1024 * 1024) {
                i("字体文件请小于 25MB", "error");
                return;
            }
            const s = await T(e, { kind: "font" });
            if (!s) {
                i("导入失败", "error");
                return;
            }
            (f({
                ref: s,
                name: (e.name || "自定义字体").replace(
                    /\.(ttf|otf|woff2?)$/i,
                    "",
                ),
            }),
                i("已应用"));
        },
        [w, C] = x.useState(!1),
        y = /^https?:\/\//i.test(String(o.ref || "")),
        U = async (e) => {
            const s = String(e || "").trim();
            if (!/^https?:\/\/\S+$/i.test(s)) {
                i("请填写以 http:// 或 https:// 开头的链接", "error");
                return;
            }
            i("正在加载字体…");
            const n = await J(s);
            if (!n.ok) {
                i(n.why, "error");
                return;
            }
            (f({ ref: s, name: n.name }), i("已应用"));
        },
        z = Array.isArray((R = p.ui) == null ? void 0 : R.fontPresets)
            ? p.ui.fontPresets
            : [],
        N = (e) =>
            c((s) => {
                var n;
                return {
                    ui: {
                        ...s.ui,
                        fontPresets: e(
                            Array.isArray(
                                (n = s.ui) == null ? void 0 : n.fontPresets,
                            )
                                ? s.ui.fontPresets
                                : [],
                        ),
                    },
                };
            }),
        [a, S] = x.useState(null),
        [l, P] = x.useState(null),
        I = (e) =>
            (e.ref || "") === (o.ref || "") &&
            (Number(e.size) || 0) === (Number(o.size) || 0) &&
            (Number(e.weight) || 0) === (Number(o.weight) || 0),
        D = (e) => {
            const s = String(e || "")
                .trim()
                .slice(0, 20);
            if (!s) return;
            if (a != null && a.id) {
                (N((g) =>
                    g.map((h) => (h.id === a.id ? { ...h, name: s } : h)),
                ),
                    i("已重命名"));
                return;
            }
            const n = {
                id: `fp_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
                name: s,
                ref: o.ref || "",
                fontName: o.name || "",
                size: Number(o.size) || 0,
                weight: Number(o.weight) || 0,
            };
            (N((g) =>
                [
                    n,
                    ...g.filter(
                        (h) =>
                            !(
                                (h.ref || "") === n.ref &&
                                (Number(h.size) || 0) === n.size &&
                                (Number(h.weight) || 0) === n.weight
                            ),
                    ),
                ].slice(0, 30),
            ),
                i("已存成预设"));
        },
        H = (e) => {
            (f({
                ref: e.ref || "",
                name: e.fontName || "",
                size: Number(e.size) || 0,
                weight: Number(e.weight) || 0,
            }),
                i(`已换成「${e.name}」`));
        },
        A = (e) => {
            var s;
            return [
                e.ref ? e.fontName || "自定义字体" : "系统字体",
                Number(e.size) ? `${e.size}%` : "",
                ((s = O.find(([n]) => n === (Number(e.weight) || 0))) == null
                    ? void 0
                    : s[1]) || "",
            ]
                .filter(Boolean)
                .join(" · ");
        };
    return t.jsx(_, {
        title: "字体与声音",
        onClose: v,
        children: t.jsxs("div", {
            className: "pb-8",
            children: [
                t.jsxs("div", {
                    className: "font-preview",
                    children: [
                        t.jsx("small", { children: "预览" }),
                        t.jsx("div", {
                            style: {
                                fontSize: `${17 * ((Number(o.size) || 100) / 100)}px`,
                                fontWeight: Number(o.weight) || void 0,
                                lineHeight: 1.55,
                            },
                            children: "今天也想和你说说话。Aa 0123",
                        }),
                    ],
                }),
                t.jsxs(j, {
                    header: "字体",
                    footer: "支持 ttf、otf、woff、woff2 格式的文件，或填写字体文件、字体样式表的链接。字体文件仅保存在本设备；使用链接时每次打开从该链接加载。字体中缺少的字符使用系统字体显示。",
                    children: [
                        t.jsx(b, {
                            title: "字体",
                            value: o.ref ? o.name || "自定义字体" : "系统字体",
                            onClick: () => {
                                var e;
                                return (e = m.current) == null
                                    ? void 0
                                    : e.click();
                            },
                        }),
                        t.jsx(b, {
                            title: "字体链接",
                            value: y ? "已使用" : "未填写",
                            onClick: () => C(!0),
                        }),
                        o.ref &&
                            t.jsx(b, {
                                title: "恢复系统字体",
                                danger: !0,
                                chevron: !1,
                                onClick: () => f({ ref: "", name: "" }),
                            }),
                        t.jsx(L, {
                            open: w,
                            onClose: () => C(!1),
                            title: "字体链接",
                            label: "链接",
                            value: y ? o.ref : "",
                            placeholder: "https://",
                            maxLength: 600,
                            confirmLabel: "使用",
                            note: "填写字体文件（ttf、otf、woff、woff2）或字体样式表的链接。",
                            onSave: U,
                        }),
                        t.jsx("input", {
                            ref: m,
                            type: "file",
                            accept: G,
                            onChange: (e) => {
                                var n;
                                const s =
                                    (n = e.target.files) == null
                                        ? void 0
                                        : n[0];
                                ((e.target.value = ""), u(s));
                            },
                            style: {
                                position: "absolute",
                                width: 0,
                                height: 0,
                                opacity: 0,
                                pointerEvents: "none",
                            },
                        }),
                    ],
                }),
                t.jsxs(j, {
                    header: "文字",
                    footer: "文字大小作用于聊天消息、聊天输入框、聊天列表和朋友圈正文。正文粗细不影响标题与按钮。",
                    children: [
                        t.jsx(k, {
                            label: "文字大小",
                            value: Number(o.size) || 0,
                            options: V,
                            onChange: (e) => f({ size: e }),
                        }),
                        t.jsx(k, {
                            label: "正文粗细",
                            value: Number(o.weight) || 0,
                            options: O,
                            onChange: (e) => f({ weight: e }),
                        }),
                    ],
                }),
                t.jsxs(j, {
                    header: "字体预设",
                    footer: "预设保存字体、文字大小和正文粗细，点一下即可整套换上。导入的字体文件仅保存在本设备。",
                    children: [
                        t.jsx(b, {
                            title: "＋ 把现在的字体存成预设",
                            onClick: () => S({}),
                        }),
                        z.map((e) =>
                            t.jsx(
                                b,
                                {
                                    title: e.name,
                                    value: I(e) ? "使用中" : A(e),
                                    onClick: () => P(e),
                                },
                                e.id,
                            ),
                        ),
                    ],
                }),
                t.jsx(L, {
                    open: !!a,
                    onClose: () => S(null),
                    title: a != null && a.id ? "重命名预设" : "存成预设",
                    label: "名称",
                    maxLength: 20,
                    value:
                        a != null && a.id
                            ? (($ = z.find((e) => e.id === a.id)) == null
                                  ? void 0
                                  : $.name) || ""
                            : o.ref
                              ? o.name || ""
                              : "系统字体",
                    confirmLabel: "保存",
                    onSave: D,
                }),
                t.jsx(K, {
                    open: !!l,
                    onClose: () => P(null),
                    title: l == null ? void 0 : l.name,
                    message: l ? A(l) : "",
                    actions: l
                        ? [
                              { label: "使用这套字体", onClick: () => H(l) },
                              {
                                  label: "重命名",
                                  onClick: () => S({ id: l.id }),
                              },
                              {
                                  label: "删除预设",
                                  destructive: !0,
                                  onClick: () => {
                                      const e = l.id;
                                      (N((s) => s.filter((n) => n.id !== e)),
                                          i("已删除"));
                                  },
                              },
                          ]
                        : [],
                }),
                t.jsxs(j, {
                    header: "声音",
                    footer: "消息提示音在 App 打开且未停留在该聊天时播放。锁屏和后台的系统通知使用系统提示音，不受此处设置影响。音频文件请小于 3MB。",
                    children: [
                        t.jsx(B, {
                            kind: "msg",
                            title: "消息提示音",
                            conf: d.msg || {},
                            setConf: (e) => r("msg", e),
                        }),
                        t.jsx(B, {
                            kind: "call",
                            title: "来电铃声",
                            conf: d.call || {},
                            setConf: (e) => r("call", e),
                        }),
                    ],
                }),
            ],
        }),
    });
}
export { re as default };
