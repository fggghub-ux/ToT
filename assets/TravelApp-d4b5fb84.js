import { r as k, j as s, R as vs } from "./vendor-react-95fb27ea.js";
import {
    a as ns,
    ks as G,
    kt as ds,
    cE as K,
    c as J,
    ku as hs,
    kv as P,
    kw as gs,
    kx as Hs,
    f as js,
    ky as Ls,
    kz as ps,
    dH as X,
    kA as U,
    bg as Ms,
    A as Os,
    cn as qs,
    kB as _s,
    kC as Js,
    kD as bs,
    kE as Qs,
    kF as Vs,
    kG as Ws,
    kH as rs,
    kI as Ys,
    kJ as Rs,
    kK as Us,
    kL as us,
    kM as Gs,
    kN as fs,
    kO as xs,
    kP as ks,
    kQ as Ks,
    kR as cs,
    kS as os,
    kT as Ts,
    kU as Xs,
    kV as Zs,
    kW as se,
    kX as ee,
    kY as te,
    kZ as Q,
    k_ as ae,
    k$ as ne,
    a3 as le,
    l0 as As,
    aK as ie,
    l1 as de,
    l2 as re,
} from "./app-8da4ef6d.js";
import {
    u as O,
    A as V,
    T as ts,
    g as ce,
    I as oe,
    a as he,
    L as me,
    s as xe,
    m as Ps,
    b as ve,
    S as ls,
    R as ge,
    c as je,
    V as pe,
    d as ue,
    P as fe,
    e as Es,
    f as ys,
    h as Bs,
    i as as,
    j as ye,
    k as Ne,
    l as be,
    n as ke,
    o as Te,
} from "./Live-eec69f5e.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-icons-9b064e5e.js";
import "./vendor-leaflet-2a0c090c.js";
const Se = (e) => {
    try {
        window.dispatchEvent(
            new CustomEvent("litot:request-reply", { detail: { charId: e } }),
        );
    } catch {}
};
function we({ char: e, onDone: t, onCancel: n }) {
    const { state: h, update: v, patchChar: a } = O(),
        p = ns(),
        [c, o] = k.useState(0),
        [l, x] = k.useState(() => {
            var m;
            return ((m = h.travel) == null ? void 0 : m.lastOrigin) || "";
        }),
        [g, f] = k.useState(null),
        [C, j] = k.useState(""),
        [N, S] = k.useState(() => {
            var m, w;
            return (
                ((w = (m = h.travel) == null ? void 0 : m.suggest) == null
                    ? void 0
                    : w[e.id]) || []
            );
        }),
        [u, M] = k.useState(4),
        [A, z] = k.useState(() => G(ds(), 7)),
        [W, R] = k.useState("normal"),
        [$, D] = k.useState("real"),
        [T, I] = k.useState(""),
        d = K(`travel-suggest-${e.id}`),
        i = J(e),
        r = () =>
            d
                .run(async (m) => {
                    const w = await ce(
                        h,
                        e,
                        { days: u, month: `${Number(A.split("-")[1])}月` },
                        m,
                    );
                    return (
                        v((L) => ({
                            suggest: { ...(L.suggest || {}), [e.id]: w },
                        })),
                        S(w),
                        w
                    );
                })
                .then((m) => {
                    m != null &&
                        m.error &&
                        p(m.error.message || String(m.error), "error");
                }),
        b = g || (C.trim() ? { name: C.trim(), en: "" } : null),
        E = [!0, !!b, !!A && u > 0, !0][c],
        y = (m) => {
            const w = {
                ...Hs({
                    charId: e.id,
                    dest: {
                        ...b,
                        look: b.look || hs(b.name, (b.tags || []).join(" ")),
                    },
                    origin: l.trim(),
                    startDate: $ === "real" ? A : ds(),
                    days: u,
                    pace: W,
                    timeMode: $,
                }),
                status: m ? "invited" : "planning",
            };
            if (
                (g != null && g.quote && (w.destQuote = g.quote),
                g != null && g.img && (w.cover = { img: g.img }),
                m)
            ) {
                const L = js("m_");
                ((w.invite = { msgId: L, status: "pending", at: Date.now() }),
                    a(e.id, (H) => ({
                        messages: [
                            ...(H.messages || []),
                            {
                                id: L,
                                role: "user",
                                type: "travel_invite_card",
                                content: "",
                                createdAt: Date.now(),
                                status: "pending",
                                tripId: w.id,
                                dest: w.dest.name,
                                en: w.dest.en,
                                origin: w.origin.name,
                                startDate: w.startDate,
                                days: u,
                                timeMode: $,
                                note: T.trim().slice(0, 80),
                            },
                        ],
                    })));
            }
            (v((L) => ({ trips: [w, ...L.trips], lastOrigin: l.trim() })),
                m && Se(e.id),
                t(w.id, m));
        };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsxs("div", {
                className: "tv-scroll",
                style: { paddingBottom: "calc(var(--sab, 0px) + 170px)" },
                children: [
                    s.jsxs("div", {
                        className: "tv-row",
                        children: [
                            s.jsxs("span", {
                                className: "tv-k",
                                children: [
                                    "Step ",
                                    c + 1,
                                    " / 4 · ",
                                    ["Who", "Where", "When", "Invite"][c],
                                ],
                            }),
                            s.jsx("button", {
                                className: "tv-s",
                                onClick: c === 0 ? n : () => o(c - 1),
                                children: c === 0 ? "取消" : "上一步",
                            }),
                        ],
                    }),
                    s.jsx("div", {
                        className: "tv-steps",
                        children: [0, 1, 2, 3].map((m) =>
                            s.jsx("i", { className: m <= c ? "on" : "" }, m),
                        ),
                    }),
                    c === 0 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("div", {
                                    className: "tv-h",
                                    style: { marginTop: 16 },
                                    children: "同行者",
                                }),
                                s.jsx("div", {
                                    className: "tv-s",
                                    children: "本次旅行的同行者与出发地。",
                                }),
                                s.jsxs("div", {
                                    className: "tv-card",
                                    style: {
                                        marginTop: 16,
                                        padding: "4px 16px",
                                    },
                                    children: [
                                        s.jsxs("div", {
                                            className: "tv-field",
                                            children: [
                                                s.jsx("span", {
                                                    children: "同行者",
                                                }),
                                                s.jsxs("span", {
                                                    style: {
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 8,
                                                    },
                                                    children: [
                                                        s.jsx(V, { char: e }),
                                                        i,
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsxs("div", {
                                            className: "tv-field",
                                            children: [
                                                s.jsx("span", {
                                                    children: "出发地",
                                                }),
                                                s.jsx("input", {
                                                    value: l,
                                                    onChange: (m) =>
                                                        x(m.target.value),
                                                    placeholder: "城市名称",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                s.jsx("div", {
                                    className: "tv-s",
                                    style: { marginTop: 10, lineHeight: 1.7 },
                                    children:
                                        "出发地用于安排往返交通与自驾路线；留空时由他依据你们所在的城市确定。",
                                }),
                            ],
                        }),
                    c === 1 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsxs("div", {
                                    className: "tv-row",
                                    style: { marginTop: 16 },
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-h",
                                            children: "目的地",
                                        }),
                                        s.jsx("button", {
                                            className: "tv-chip",
                                            onClick: d.busy ? d.stop : r,
                                            children: d.busy
                                                ? s.jsxs(s.Fragment, {
                                                      children: [
                                                          s.jsx("span", {
                                                              className:
                                                                  "tv-spin",
                                                              style: {
                                                                  width: 10,
                                                                  height: 10,
                                                                  marginRight: 6,
                                                              },
                                                          }),
                                                          "停止",
                                                      ],
                                                  })
                                                : N.length
                                                  ? "重新推荐"
                                                  : `请${i}推荐`,
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    className: "tv-s",
                                    children: [
                                        i,
                                        "依据人设、聊天与记忆推荐，也可以自行填写。",
                                    ],
                                }),
                                N.map((m, w) =>
                                    s.jsxs(
                                        "button",
                                        {
                                            className: `tv-opt tv-press${(g == null ? void 0 : g.name) === m.name ? " on" : ""}`,
                                            style: {
                                                marginTop: 12,
                                                display: "flex",
                                                gap: 12,
                                            },
                                            onClick: () => {
                                                (f(m),
                                                    j(""),
                                                    m.days && M(m.days));
                                            },
                                            children: [
                                                s.jsx(ts, {
                                                    cat: "dest",
                                                    k: `sug${w}`,
                                                    place: `${m.name} ${m.en || ""}`,
                                                    look:
                                                        m.look ||
                                                        hs(
                                                            m.name,
                                                            m.tags.join(" "),
                                                        ),
                                                    img: m.img,
                                                    desc: `${m.name}的风景${m.tags.length ? `，${m.tags.join("、")}` : ""}`,
                                                    onChange: (L) => {
                                                        const H = N.map(
                                                            (q, Y) =>
                                                                Y === w
                                                                    ? {
                                                                          ...q,
                                                                          ...L,
                                                                      }
                                                                    : q,
                                                        );
                                                        (S(H),
                                                            v((q) => ({
                                                                suggest: {
                                                                    ...(q.suggest ||
                                                                        {}),
                                                                    [e.id]: H,
                                                                },
                                                            })));
                                                    },
                                                    style: {
                                                        width: 70,
                                                        height: 84,
                                                        borderRadius: 12,
                                                        flex: "none",
                                                    },
                                                }),
                                                s.jsxs("span", {
                                                    style: {
                                                        flex: 1,
                                                        minWidth: 0,
                                                    },
                                                    children: [
                                                        s.jsxs("span", {
                                                            className: "tv-row",
                                                            children: [
                                                                s.jsx("b", {
                                                                    style: {
                                                                        fontSize: 15,
                                                                    },
                                                                    children:
                                                                        m.name,
                                                                }),
                                                                (g == null
                                                                    ? void 0
                                                                    : g.name) ===
                                                                    m.name &&
                                                                    s.jsx(
                                                                        "span",
                                                                        {
                                                                            className:
                                                                                "tv-chip",
                                                                            style: {
                                                                                height: 19,
                                                                            },
                                                                            children:
                                                                                "已选",
                                                                        },
                                                                    ),
                                                            ],
                                                        }),
                                                        s.jsxs("span", {
                                                            className: "tv-s",
                                                            style: {
                                                                display:
                                                                    "block",
                                                                marginTop: 2,
                                                            },
                                                            children: [
                                                                m.days,
                                                                " 天",
                                                                m.tags.length
                                                                    ? ` · ${m.tags.join(" · ")}`
                                                                    : "",
                                                            ],
                                                        }),
                                                        m.quote &&
                                                            s.jsxs("span", {
                                                                className:
                                                                    "tv-quote",
                                                                style: {
                                                                    display:
                                                                        "block",
                                                                },
                                                                children: [
                                                                    "「",
                                                                    m.quote,
                                                                    "」",
                                                                ],
                                                            }),
                                                    ],
                                                }),
                                            ],
                                        },
                                        m.name,
                                    ),
                                ),
                                s.jsx("div", {
                                    className: "tv-card",
                                    style: {
                                        marginTop: 12,
                                        padding: "4px 16px",
                                    },
                                    children: s.jsxs("div", {
                                        className: "tv-field",
                                        children: [
                                            s.jsx("span", {
                                                children: "自行填写",
                                            }),
                                            s.jsx("input", {
                                                value: C,
                                                onChange: (m) => {
                                                    (j(m.target.value),
                                                        f(null));
                                                },
                                                placeholder: "城市或地区",
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                    c === 2 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("div", {
                                    className: "tv-h",
                                    style: { marginTop: 16 },
                                    children: "日期与天数",
                                }),
                                s.jsx("div", {
                                    className: "tv-s",
                                    children:
                                        "现实时间按真实日期出发；虚拟时间可立即出发，旅途按自己的时钟进行。",
                                }),
                                s.jsxs("div", {
                                    className: "tv-mode",
                                    children: [
                                        s.jsx("button", {
                                            className: $ === "real" ? "on" : "",
                                            onClick: () => D("real"),
                                            children: "现实时间",
                                        }),
                                        s.jsx("button", {
                                            className:
                                                $ === "virtual" ? "on" : "",
                                            onClick: () => D("virtual"),
                                            children: "虚拟时间",
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    className: "tv-card",
                                    style: {
                                        marginTop: 12,
                                        padding: "4px 16px",
                                    },
                                    children: [
                                        $ === "real" &&
                                            s.jsxs("div", {
                                                className: "tv-field",
                                                children: [
                                                    s.jsx("span", {
                                                        children: "出发日期",
                                                    }),
                                                    s.jsx("input", {
                                                        type: "date",
                                                        value: A,
                                                        min: ds(),
                                                        onChange: (m) =>
                                                            z(m.target.value),
                                                    }),
                                                ],
                                            }),
                                        s.jsxs("div", {
                                            className: "tv-field",
                                            children: [
                                                s.jsx("span", {
                                                    children: "天数",
                                                }),
                                                s.jsxs("span", {
                                                    style: {
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 14,
                                                    },
                                                    children: [
                                                        s.jsx("button", {
                                                            className:
                                                                "tv-round",
                                                            style: {
                                                                width: 28,
                                                                height: 28,
                                                            },
                                                            onClick: () =>
                                                                M(
                                                                    Math.max(
                                                                        1,
                                                                        u - 1,
                                                                    ),
                                                                ),
                                                            children: "−",
                                                        }),
                                                        s.jsxs("b", {
                                                            className: "tn",
                                                            style: {
                                                                minWidth: 48,
                                                                textAlign:
                                                                    "center",
                                                            },
                                                            children: [
                                                                u,
                                                                " 天",
                                                            ],
                                                        }),
                                                        s.jsx("button", {
                                                            className:
                                                                "tv-round",
                                                            style: {
                                                                width: 28,
                                                                height: 28,
                                                            },
                                                            onClick: () =>
                                                                M(
                                                                    Math.min(
                                                                        10,
                                                                        u + 1,
                                                                    ),
                                                                ),
                                                            children: "＋",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        $ === "real" &&
                                            s.jsxs("div", {
                                                className: "tv-field",
                                                children: [
                                                    s.jsx("span", {
                                                        children: "日期",
                                                    }),
                                                    s.jsxs("span", {
                                                        className: "tn",
                                                        children: [
                                                            P(A),
                                                            " — ",
                                                            P(G(A, u - 1)),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                                s.jsx("div", {
                                    className: "tv-label",
                                    children: s.jsx("b", { children: "节奏" }),
                                }),
                                s.jsx("div", {
                                    className: "tv-seg2",
                                    children: Object.entries(gs).map(([m, w]) =>
                                        s.jsx(
                                            "button",
                                            {
                                                className: W === m ? "on" : "",
                                                onClick: () => R(m),
                                                children: w,
                                            },
                                            m,
                                        ),
                                    ),
                                }),
                            ],
                        }),
                    c === 3 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("div", {
                                    className: "tv-h",
                                    style: { marginTop: 16 },
                                    children: "发送邀请",
                                }),
                                s.jsxs("div", {
                                    className: "tv-s",
                                    children: [
                                        "邀请以卡片形式发送至聊天，",
                                        i,
                                        "将在聊天中回应。",
                                    ],
                                }),
                                s.jsxs("div", {
                                    className: "tv-voucher dark",
                                    style: { marginTop: 16 },
                                    children: [
                                        s.jsxs("div", {
                                            className: "vh",
                                            children: [
                                                s.jsxs("div", {
                                                    children: [
                                                        s.jsx("div", {
                                                            className: "tv-k",
                                                            children:
                                                                "Invitation",
                                                        }),
                                                        s.jsx("b", {
                                                            children:
                                                                b == null
                                                                    ? void 0
                                                                    : b.name,
                                                        }),
                                                    ],
                                                }),
                                                s.jsx("span", {
                                                    className: "tv-s tn",
                                                    children:
                                                        $ === "real"
                                                            ? P(A)
                                                            : "随时出发",
                                                }),
                                            ],
                                        }),
                                        s.jsxs("div", {
                                            className: "vb",
                                            children: [
                                                s.jsxs("span", {
                                                    children: [
                                                        l.trim()
                                                            ? `${l.trim()} 出发 · `
                                                            : "",
                                                        u,
                                                        " 天 · ",
                                                        gs[W],
                                                    ],
                                                }),
                                                s.jsxs("span", {
                                                    children: [i, " · 我"],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    className: "tv-label",
                                    children: [
                                        s.jsx("b", { children: "附言" }),
                                        s.jsx("span", {
                                            className: "tv-k",
                                            children: "Optional",
                                        }),
                                    ],
                                }),
                                s.jsx("textarea", {
                                    className: "tv-area",
                                    value: T,
                                    onChange: (m) => I(m.target.value),
                                    maxLength: 80,
                                    placeholder: "写给他的一句话（可选）",
                                }),
                            ],
                        }),
                ],
            }),
            s.jsxs("div", {
                className: "tv-foot",
                style: { bottom: "calc(var(--sab, 0px) + 86px)" },
                children: [
                    c < 3 &&
                        s.jsx("button", {
                            className: "tv-btn",
                            disabled: !E,
                            onClick: () => o(c + 1),
                            children: [
                                "下一步 · 目的地",
                                "下一步 · 日期与天数",
                                "下一步 · 发送邀请",
                            ][c],
                        }),
                    c === 3 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("button", {
                                    className: "tv-btn ghost",
                                    style: { flex: 1 },
                                    onClick: () => y(!1),
                                    children: "直接规划",
                                }),
                                s.jsx("button", {
                                    className: "tv-btn",
                                    style: { flex: 1.4 },
                                    onClick: () => y(!0),
                                    children: "发送邀请",
                                }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
const Ds = "M 30 132 C 110 18, 250 18, 330 132",
    Ce = (e) => 1 - Math.pow(1 - e, 3) * (1 - e * 0.2),
    $e = (e) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2);
function Ie({ mode: e }) {
    return e === "train"
        ? s.jsxs("g", {
              children: [
                  s.jsx("rect", {
                      x: "-11",
                      y: "-7",
                      width: "22",
                      height: "14",
                      rx: "4",
                      fill: "currentColor",
                  }),
                  s.jsx("rect", {
                      x: "-7",
                      y: "-4",
                      width: "5",
                      height: "4",
                      rx: "1",
                      fill: "#fff",
                  }),
                  s.jsx("rect", {
                      x: "2",
                      y: "-4",
                      width: "5",
                      height: "4",
                      rx: "1",
                      fill: "#fff",
                  }),
              ],
          })
        : e === "drive"
          ? s.jsxs("g", {
                children: [
                    s.jsx("rect", {
                        x: "-11",
                        y: "-5",
                        width: "22",
                        height: "9",
                        rx: "3.5",
                        fill: "currentColor",
                    }),
                    s.jsx("path", {
                        d: "M-6 -5 -3 -9h7l3 4",
                        fill: "currentColor",
                    }),
                    s.jsx("circle", {
                        cx: "-6",
                        cy: "5",
                        r: "2.4",
                        fill: "currentColor",
                        stroke: "#fff",
                        strokeWidth: "1.2",
                    }),
                    s.jsx("circle", {
                        cx: "6",
                        cy: "5",
                        r: "2.4",
                        fill: "currentColor",
                        stroke: "#fff",
                        strokeWidth: "1.2",
                    }),
                ],
            })
          : s.jsx("path", {
                d: "M12 0c0-1.3-1-2-2.2-2H3.4L-3.4-11h-3l3.6 9h-5.6l-2.2-3.2h-2.2l1.4 5.2-1.4 5.2h2.2l2.2-3.2h5.6L-6.8 11h3L3.4 2h6.4C11 2 12 1.3 12 0Z",
                fill: "currentColor",
            });
}
function Me({ trip: e, onDone: t }) {
    var M, A, z, W, R;
    const n = k.useRef(null),
        [h, v] = k.useState(0),
        [a, p] = k.useState(!1),
        c = k.useRef(!1),
        o = Ls(e),
        l = ((M = e.transport) == null ? void 0 : M.mode) || "flight",
        x =
            (o == null ? void 0 : o.from) ||
            ((A = e.origin) == null ? void 0 : A.name) ||
            "出发地",
        g =
            (o == null ? void 0 : o.to) ||
            ((z = e.dest) == null ? void 0 : z.name) ||
            "目的地",
        f = () => {
            c.current ||
                ((c.current = !0),
                p(!0),
                setTimeout(() => (t == null ? void 0 : t()), 420));
        };
    k.useEffect(() => {
        let $ = !1;
        try {
            $ = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        } catch {}
        if ($) {
            v(1);
            const i = setTimeout(f, 900);
            return () => clearTimeout(i);
        }
        const D = 2200,
            T = performance.now() + 450;
        let I = 0;
        const d = (i) => {
            const r = Math.max(0, Math.min(1, (i - T) / D));
            (v(r), r < 1 ? (I = requestAnimationFrame(d)) : setTimeout(f, 650));
        };
        return ((I = requestAnimationFrame(d)), () => cancelAnimationFrame(I));
    }, []);
    const C = l === "flight" ? $e(h) : Ce(h);
    let j = { x: 30, y: 132, a: 0 },
        N = 0;
    const S = n.current;
    if (S) {
        N = S.getTotalLength();
        const $ = S.getPointAtLength(C * N),
            D = S.getPointAtLength(Math.min(N, C * N + 1));
        j = {
            x: $.x,
            y: $.y,
            a: (Math.atan2(D.y - $.y, D.x - $.x) * 180) / Math.PI,
        };
    }
    const u =
        h <= 0
            ? l === "flight"
                ? "正在登机"
                : l === "train"
                  ? "正在检票"
                  : "准备出发"
            : h < 1
              ? l === "flight"
                  ? "已起飞"
                  : "途中"
              : `已抵达${g}`;
    return s.jsxs("div", {
        className: `tv-depart${a ? " out" : ""}`,
        onClick: f,
        role: "presentation",
        children: [
            s.jsxs("div", {
                className: "tv-depart-top",
                children: [
                    s.jsxs("span", {
                        className: "tv-k",
                        children: [
                            "Departure · ",
                            ((W = ps) == null ? void 0 : W[l]) || "",
                        ],
                    }),
                    s.jsx("b", {
                        className: "tn",
                        children:
                            (o == null ? void 0 : o.code) ||
                            e.title ||
                            ((R = e.dest) == null ? void 0 : R.name),
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "tv-depart-route",
                children: [
                    s.jsxs("div", {
                        className: "end",
                        children: [
                            s.jsx("span", {
                                className: "code tn",
                                children:
                                    (o == null ? void 0 : o.fromCode) || "",
                            }),
                            s.jsx("b", { children: x }),
                            s.jsx("span", {
                                className: "tm tn",
                                children: (o == null ? void 0 : o.dep) || "",
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "end r",
                        children: [
                            s.jsx("span", {
                                className: "code tn",
                                children: (o == null ? void 0 : o.toCode) || "",
                            }),
                            s.jsx("b", { children: g }),
                            s.jsx("span", {
                                className: "tm tn",
                                children: (o == null ? void 0 : o.arr) || "",
                            }),
                        ],
                    }),
                ],
            }),
            s.jsxs("svg", {
                className: "tv-depart-arc",
                viewBox: "0 0 360 150",
                "aria-hidden": !0,
                children: [
                    s.jsx("path", {
                        ref: n,
                        d: Ds,
                        fill: "none",
                        stroke: "currentColor",
                        strokeOpacity: ".22",
                        strokeWidth: "1.2",
                        strokeDasharray: "2 5",
                        strokeLinecap: "round",
                    }),
                    N > 0 &&
                        s.jsx("path", {
                            d: Ds,
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.4",
                            strokeLinecap: "round",
                            strokeDasharray: `${C * N} ${N}`,
                        }),
                    s.jsx("circle", {
                        cx: "30",
                        cy: "132",
                        r: "3.5",
                        fill: "currentColor",
                    }),
                    s.jsx("circle", {
                        cx: "330",
                        cy: "132",
                        r: "3.5",
                        fill: h >= 1 ? "currentColor" : "#fff",
                        stroke: "currentColor",
                        strokeWidth: "1.2",
                    }),
                    s.jsx("g", {
                        transform: `translate(${j.x} ${j.y}) rotate(${j.a})`,
                        children: s.jsx(Ie, { mode: l }),
                    }),
                ],
            }),
            s.jsx("div", { className: "tv-depart-status", children: u }, u),
            s.jsx("div", {
                className: "tv-depart-bar",
                children: s.jsx("i", { style: { transform: `scaleX(${C})` } }),
            }),
            s.jsx("div", { className: "tv-depart-skip", children: "轻点跳过" }),
        ],
    });
}
const Ae = {
    draft: "草稿",
    invited: "等待回应",
    declined: "未接受",
    planning: "规划中",
    ready: "已出票",
    ongoing: "进行中",
    done: "已结束",
};
function De({
    trip: e,
    char: t,
    liveAt: n = null,
    onOpenChat: h,
    onJournal: v,
    onDeleted: a,
}) {
    var Z, ss, es, Ss, ws, Cs, $s, Is;
    const { state: p, putTrip: c, update: o, patchChar: l } = O(),
        x = ns(),
        g = (((Z = e.plan) == null ? void 0 : Z.days) || []).length > 0,
        f =
            e.status === "ready" ||
            e.status === "ongoing" ||
            e.status === "done",
        C = ((ss = e.transport) == null ? void 0 : ss.mode) === "drive",
        j = [
            ...(f ? [["today", "今日"]] : []),
            ["plan", "行程"],
            ["stay", "住宿"],
            ["go", "出行"],
            ...(C ? [["road", "路书"]] : []),
            ["wallet", "票夹"],
        ],
        [N, S] = k.useState(f ? "today" : "plan"),
        [u, M] = k.useState(!1),
        [A, z] = k.useState(!1),
        [W, R] = k.useState(!1),
        [$, D] = k.useState(n);
    k.useEffect(() => {
        n && D(n);
    }, [n]);
    const [T, I] = k.useState(() => e.status === "ongoing" && !e.departShown),
        d = () => I(!0),
        i = () => {
            (I(!1),
                c(e.id, (F) => ({
                    departShown: Date.now(),
                    ...(F.status === "ready"
                        ? { status: "ongoing", clock: { day: 1, time: "" } }
                        : null),
                })),
                S("today"));
        },
        r = K(`travel-plan-${e.id}`),
        [b, E] = k.useState(!1),
        y = () => {
            var B;
            c(e.id, { status: "done", endedAt: Date.now() });
            const F = _s(e).some((_) => _.who === "me" || _.who === "char")
                ? xe({
                      state: p,
                      trip: e,
                      char: t,
                      putTrip: c,
                      patchChar: l,
                  }).catch(() => null)
                : Promise.resolve(null);
            e.timeMode === "virtual" && !((B = e.memory) != null && B.merged)
                ? ((m.current = F), E(!0))
                : v();
        },
        m = vs.useRef(null),
        w = async () => {
            await m.current;
            const F = Js(L.current).trips.find((_) => _.id === e.id) || e,
                B = Ps({ trip: F, char: t, putTrip: c, patchChar: l });
            x(B ? `已接入主线：${B} 条旅行记忆` : "这次旅行还没有记忆可以接入");
        },
        L = vs.useRef(p);
    L.current = p;
    const H = J(t),
        q = X(p.me) === "我" ? "我" : X(p.me);
    k.useEffect(() => {
        e.status === "ready" &&
            e.timeMode === "real" &&
            U(e) <= 0 &&
            (c(e.id, { status: "ongoing" }), e.departShown || I(!0));
    }, [e.status]);
    const Y = () =>
            r
                .run(
                    async (F) => {
                        const B = await ve(p, t, e, F);
                        return (
                            c(e.id, (_) => ({
                                ...bs(_, B),
                                status:
                                    _.status === "draft"
                                        ? "planning"
                                        : _.status,
                            })),
                            !0
                        );
                    },
                    {
                        label: "行程方案",
                        done: () => ({
                            title: "旅行 · 行程方案已生成",
                            text: "点这里查看",
                            app: "travel",
                            target: { tripId: e.id },
                        }),
                    },
                )
                .then((F) => {
                    F != null &&
                        F.error &&
                        x(F.error.message || String(F.error), "error");
                }),
        is = () => {
            if (!g) return;
            c(e.id, (B) => ({
                status:
                    B.timeMode === "real" && U(B) <= 0 ? "ongoing" : "ready",
                issuedAt: Date.now(),
            }));
            const F = Qs(e);
            (F.length &&
                l(t.id, (B) => ({
                    scheduleItems: [
                        ...(B.scheduleItems || []).filter(
                            (_) => !String(_.id).startsWith(`trip:${e.id}:`),
                        ),
                        ...F.map(Vs),
                    ],
                })),
                S("wallet"),
                x("已出票，凭证已存入票夹", "success"),
                e.timeMode === "real" && U(e) <= 0 && I(!0));
        };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsxs("div", {
                className: "tv-scroll",
                children: [
                    s.jsxs("div", {
                        className: "tv-row",
                        children: [
                            s.jsxs("span", {
                                className: "tv-k",
                                children: [
                                    Ae[e.status] || "",
                                    " · ",
                                    ((es = e.dest) == null ? void 0 : es.en) ||
                                        ((Ss = e.dest) == null
                                            ? void 0
                                            : Ss.name),
                                ],
                            }),
                            s.jsx("button", {
                                className: "tv-press",
                                onClick: () => M(!0),
                                "aria-label": "更多",
                                children: s.jsx(oe, {}),
                            }),
                        ],
                    }),
                    s.jsx("div", {
                        className: "tv-h",
                        children:
                            e.title ||
                            ((ws = e.dest) == null ? void 0 : ws.name) ||
                            "未命名的旅行",
                    }),
                    s.jsxs("div", {
                        className: "tv-s tn",
                        children: [
                            e.timeMode === "real"
                                ? `${P(e.startDate)} — ${P(G(e.startDate, e.days - 1))}`
                                : "虚拟时间",
                            " · ",
                            e.days,
                            " 天 · ",
                            gs[e.pace] || "",
                            (Cs = e.origin) != null && Cs.name
                                ? ` · ${e.origin.name}出发`
                                : "",
                        ],
                    }),
                    e.invite &&
                        s.jsx(Fe, {
                            trip: e,
                            name: H,
                            onOpenChat: () => (h == null ? void 0 : h(t.id)),
                        }),
                    g &&
                        s.jsx("div", {
                            className: "tv-tabs",
                            children: j.map(([F, B]) =>
                                s.jsx(
                                    "button",
                                    {
                                        className: N === F ? "on" : "",
                                        onClick: () => S(F),
                                        children: B,
                                    },
                                    F,
                                ),
                            ),
                        }),
                    g
                        ? s.jsxs(s.Fragment, {
                              children: [
                                  N === "today" &&
                                      s.jsx(Oe, {
                                          trip: e,
                                          char: t,
                                          onScene: D,
                                          onJournal: v,
                                          onDepart: d,
                                          onEnd: y,
                                      }),
                                  N === "plan" &&
                                      s.jsx(ze, {
                                          trip: e,
                                          char: t,
                                          busy: r.busy,
                                          onStop: r.stop,
                                      }),
                                  N === "stay" &&
                                      s.jsx(We, { trip: e, name: H }),
                                  N === "go" &&
                                      s.jsx(Pe, {
                                          trip: e,
                                          char: t,
                                          name: H,
                                          meName: q,
                                      }),
                                  N === "road" &&
                                      s.jsx(Ee, {
                                          trip: e,
                                          name: H,
                                          meName: q,
                                      }),
                                  N === "wallet" &&
                                      s.jsx(Be, {
                                          trip: e,
                                          name: H,
                                          meName: q,
                                      }),
                              ],
                          })
                        : s.jsxs("div", {
                              className: "tv-card",
                              style: {
                                  marginTop: 18,
                                  padding: "22px 18px",
                                  textAlign: "center",
                              },
                              children: [
                                  s.jsx("div", {
                                      style: { fontSize: 14, fontWeight: 600 },
                                      children: "行程尚未生成",
                                  }),
                                  s.jsxs("div", {
                                      className: "tv-s",
                                      style: { marginTop: 6, lineHeight: 1.7 },
                                      children: [
                                          H,
                                          "将一次给出每日行程、住宿与出行方案、各站附近的餐厅与店铺、行李清单与预算。",
                                      ],
                                  }),
                                  e.destQuote &&
                                      s.jsxs("div", {
                                          className: "tv-quote",
                                          style: { textAlign: "left" },
                                          children: ["「", e.destQuote, "」"],
                                      }),
                                  s.jsx("button", {
                                      className: "tv-btn",
                                      style: { marginTop: 16 },
                                      onClick: r.busy ? r.stop : Y,
                                      children: r.busy
                                          ? s.jsxs(s.Fragment, {
                                                children: [
                                                    s.jsx("span", {
                                                        className: "tv-spin",
                                                    }),
                                                    "正在规划 · 停止",
                                                ],
                                            })
                                          : "生成行程",
                                  }),
                              ],
                          }),
                    g &&
                        !f &&
                        (N === "go" || N === "wallet") &&
                        s.jsx("button", {
                            className: "tv-btn",
                            style: { marginTop: 20 },
                            onClick: is,
                            children: "出票 · 确认全部预订",
                        }),
                ],
            }),
            T && s.jsx(Me, { trip: e, onDone: i }),
            s.jsx(Ms, {
                open: b,
                onClose: () => {
                    (E(!1), v());
                },
                title: "这段旅行的记忆接入主线吗",
                message: `接入后，${H}会把这几天当作真的过过：线上聊天、线下、日程都会记得。不接入的话，它只作为一段独立的旅行保存在这里，之后在现场设置或手账里也能再接入。`,
                cancelLabel: "暂不接入",
                confirm: {
                    label: "接入主线",
                    onClick: () => {
                        w();
                    },
                },
            }),
            $ &&
                ($.album
                    ? s.jsx(he, { trip: e, char: t, onClose: () => D(null) })
                    : s.jsx(me, {
                          trip: e,
                          char: t,
                          at: $,
                          onClose: () => D(null),
                          onMove: D,
                      })),
            s.jsx(Os, {
                open: u,
                onClose: () => M(!1),
                title: e.title || (($s = e.dest) == null ? void 0 : $s.name),
                actions: [
                    ...(g ? [{ label: "重新生成行程", onClick: Y }] : []),
                    ...(e.status === "ongoing"
                        ? [{ label: "结束旅行", onClick: y }]
                        : []),
                    ...(e.status === "ready" && e.timeMode === "virtual"
                        ? [{ label: "出发", onClick: d }]
                        : []),
                    { label: "修改名称", onClick: () => z(!0) },
                    {
                        label:
                            e.timeMode === "real"
                                ? "改为虚拟时间"
                                : "改为现实时间",
                        onClick: () =>
                            c(e.id, (F) => ({
                                timeMode:
                                    F.timeMode === "real" ? "virtual" : "real",
                                ...(F.timeMode === "virtual" && U(F) < 0
                                    ? { startDate: ds() }
                                    : null),
                            })),
                    },
                    {
                        label: "删除这次旅行",
                        destructive: !0,
                        onClick: () => R(!0),
                    },
                ],
            }),
            s.jsx(qs, {
                open: A,
                onClose: () => z(!1),
                title: "旅行名称",
                value: e.title || "",
                placeholder:
                    ((Is = e.dest) == null ? void 0 : Is.name) || "名称",
                maxLength: 16,
                confirmLabel: "保存",
                onSave: (F) => c(e.id, { title: F }),
            }),
            s.jsx(Ms, {
                open: W,
                onClose: () => R(!1),
                title: "删除这次旅行？",
                message: "行程、现场记录与手账将一并删除，且无法恢复。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (o((F) => ({
                            trips: F.trips.filter((B) => B.id !== e.id),
                        })),
                            l(t.id, (F) => ({
                                scheduleItems: (F.scheduleItems || []).filter(
                                    (B) =>
                                        !String(B.id).startsWith(
                                            `trip:${e.id}:`,
                                        ),
                                ),
                            })),
                            a());
                    },
                },
            }),
        ],
    });
}
function Fe({ trip: e, name: t, onOpenChat: n }) {
    var a;
    const h = (a = e.invite) == null ? void 0 : a.status,
        v =
            h === "accepted"
                ? `${t}已接受邀请`
                : h === "rejected"
                  ? `${t}没有接受这次邀请`
                  : `邀请已发送，等待${t}回应`;
    return s.jsx("button", {
        className: "tv-voucher tv-press",
        style: {
            marginTop: 12,
            display: "block",
            width: "100%",
            textAlign: "left",
        },
        onClick: n,
        children: s.jsxs("div", {
            className: "vb",
            style: { padding: "10px 14px" },
            children: [
                s.jsx("span", {
                    style: { color: "var(--tv-ink)" },
                    children: v,
                }),
                s.jsx("span", { children: "前往聊天 ›" }),
            ],
        }),
    });
}
function ze({ trip: e, char: t, busy: n, onStop: h }) {
    var $, D, T, I;
    const { state: v, putTrip: a } = O(),
        p = ns(),
        [c, o] = k.useState(1),
        [l, x] = k.useState(null),
        [g, f] = k.useState(!1),
        [C, j] = k.useState(""),
        N = K(`travel-adjust-${e.id}`),
        S =
            (($ = e.plan.days.find((d) => d.day === c)) == null
                ? void 0
                : $.items) || [],
        u = J(t),
        M = (e.packing || []).filter((d) => d.done).length,
        A = (e.packing || []).filter((d) => d.by === "char").length,
        z = () => {
            const d = C.trim();
            (f(!1),
                N.run(
                    async (i) => {
                        const r = await Es(v, t, e, d, i);
                        return (
                            a(e.id, (b) => ({
                                ...bs(b, r),
                                adjustQuote: String(r.quote || "").slice(
                                    0,
                                    120,
                                ),
                            })),
                            !0
                        );
                    },
                    {
                        label: "调整行程",
                        done: () => ({
                            title: `旅行 · ${u}调整了行程`,
                            text: "点这里查看",
                            app: "travel",
                            target: { tripId: e.id },
                        }),
                    },
                ).then((i) => {
                    i != null && i.error
                        ? p(i.error.message || String(i.error), "error")
                        : j("");
                }));
        },
        W = (d) => {
            (a(e.id, (i) => ({
                plan: {
                    days: i.plan.days.map((b) => {
                        if (b.day !== (d.day || c))
                            return {
                                ...b,
                                items: b.items.filter(
                                    (m) =>
                                        m.id !== d.id || b.day === (d.day || c),
                                ),
                            };
                        const E = b.items.some((m) => m.id === d.id),
                            y = ee({ ...d, by: d.by || "me" }, "me");
                        return {
                            ...b,
                            items: te(
                                E
                                    ? b.items.map((m) =>
                                          m.id === d.id
                                              ? { ...m, ...y, id: m.id }
                                              : m,
                                      )
                                    : [...b.items, y],
                            ),
                        };
                    }),
                },
            })),
                x(null));
        },
        R = (d) => {
            (a(e.id, (i) => ({
                plan: {
                    days: i.plan.days.map((r) => ({
                        ...r,
                        items: r.items.filter((b) => b.id !== d.id),
                    })),
                },
            })),
                x(null));
        };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx("div", {
                className: "tv-days",
                children: e.plan.days.map((d) =>
                    s.jsxs(
                        "button",
                        {
                            className: `tv-chip${d.day === c ? " on" : ""}`,
                            onClick: () => o(d.day),
                            children: ["DAY ", d.day],
                        },
                        d.day,
                    ),
                ),
            }),
            e.adjustQuote &&
                s.jsxs("div", {
                    className: "tv-quote",
                    children: ["「", e.adjustQuote, "」"],
                }),
            s.jsx("div", {
                className: "tv-card",
                style: { marginTop: 12, padding: "6px 16px 10px" },
                children: s.jsxs("div", {
                    className: "tv-tl",
                    children: [
                        S.map((d) =>
                            s.jsxs(
                                "button",
                                {
                                    className: `it${d.auto ? " auto" : ""}${d.status === "cancelled" ? " off" : ""}`,
                                    style: {
                                        display: "block",
                                        width: "100%",
                                        textAlign: "left",
                                    },
                                    onClick: () => x(d),
                                    children: [
                                        s.jsxs("div", {
                                            className: "tv-row",
                                            children: [
                                                s.jsx("b", {
                                                    children: d.title,
                                                }),
                                                s.jsx("span", {
                                                    className: "tm tn",
                                                    children: d.time,
                                                }),
                                            ],
                                        }),
                                        d.note &&
                                            s.jsx("div", {
                                                className: "tv-s",
                                                style: { marginTop: 2 },
                                                children: d.note,
                                            }),
                                        d.quote &&
                                            s.jsxs("div", {
                                                className: "tv-quote",
                                                children: ["「", d.quote, "」"],
                                            }),
                                    ],
                                },
                                d.id,
                            ),
                        ),
                        s.jsx("button", {
                            className: "it",
                            style: {
                                display: "block",
                                width: "100%",
                                textAlign: "left",
                                opacity: 0.5,
                            },
                            onClick: () => {
                                var d;
                                return x({
                                    new: !0,
                                    day: c,
                                    time: Ws(
                                        (rs(
                                            (d = S[S.length - 1]) == null
                                                ? void 0
                                                : d.time,
                                        ) ?? 540) + 60,
                                    ),
                                    kind: "sight",
                                    title: "",
                                });
                            },
                            children: s.jsx("span", {
                                style: { fontSize: 12.5 },
                                children: "＋ 新增一项",
                            }),
                        }),
                    ],
                }),
            }),
            s.jsxs("div", {
                className: "tv-stats",
                children: [
                    s.jsxs("div", {
                        children: [
                            s.jsx("span", {
                                className: "tv-k",
                                children: "Budget",
                            }),
                            s.jsxs("b", {
                                className: "tn",
                                children: [
                                    "¥ ",
                                    Number(
                                        ((D = e.budget) == null
                                            ? void 0
                                            : D.total) || 0,
                                    ).toLocaleString(),
                                ],
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        children: [
                            s.jsx("span", {
                                className: "tv-k",
                                children: "Packing",
                            }),
                            s.jsxs("b", {
                                className: "tn",
                                children: [M, " / ", (e.packing || []).length],
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        children: [
                            s.jsx("span", {
                                className: "tv-k",
                                children: "Payer",
                            }),
                            s.jsx("b", {
                                children:
                                    { char: u, me: "我", split: "AA" }[
                                        (T = e.budget) == null
                                            ? void 0
                                            : T.payer
                                    ] || "AA",
                            }),
                        ],
                    }),
                ],
            }),
            ((I = e.budget) == null ? void 0 : I.note) &&
                s.jsx("div", {
                    className: "tv-s",
                    style: { marginTop: 6, padding: "0 2px" },
                    children: e.budget.note,
                }),
            (e.packing || []).length > 0 &&
                s.jsxs("div", {
                    className: "tv-card",
                    style: { marginTop: 12, padding: "10px 16px" },
                    children: [
                        s.jsxs("div", {
                            className: "tv-row",
                            children: [
                                s.jsx("span", {
                                    style: { fontSize: 12.5, fontWeight: 600 },
                                    children: "行李清单",
                                }),
                                A > 0 &&
                                    s.jsxs("span", {
                                        className: "tv-k",
                                        children: [u, "补充 ", A, " 项"],
                                    }),
                            ],
                        }),
                        s.jsx("div", {
                            style: { marginTop: 6 },
                            children: e.packing.map((d) =>
                                s.jsxs(
                                    "button",
                                    {
                                        className: `tv-check${d.done ? " on" : ""}`,
                                        onClick: () =>
                                            a(e.id, (i) => ({
                                                packing: i.packing.map((r) =>
                                                    r.id === d.id
                                                        ? {
                                                              ...r,
                                                              done: !r.done,
                                                          }
                                                        : r,
                                                ),
                                            })),
                                        children: [
                                            s.jsx("i", {
                                                children: d.done ? "✓" : "",
                                            }),
                                            s.jsx("span", { children: d.text }),
                                            s.jsx("span", {
                                                className: "tv-s",
                                                children: [
                                                    d.note,
                                                    d.by === "char"
                                                        ? `${u}补充`
                                                        : "",
                                                ]
                                                    .filter(Boolean)
                                                    .join(" · "),
                                            }),
                                        ],
                                    },
                                    d.id,
                                ),
                            ),
                        }),
                    ],
                }),
            s.jsxs("div", {
                style: { display: "flex", gap: 8, marginTop: 16 },
                children: [
                    s.jsx("button", {
                        className: "tv-btn ghost",
                        style: { flex: 1 },
                        onClick: N.busy ? N.stop : () => f(!0),
                        children: N.busy
                            ? s.jsxs(s.Fragment, {
                                  children: [
                                      s.jsx("span", { className: "tv-spin" }),
                                      "调整中 · 停止",
                                  ],
                              })
                            : `请${u}调整`,
                    }),
                    n &&
                        s.jsxs("button", {
                            className: "tv-btn ghost",
                            style: { flex: 1 },
                            onClick: h,
                            children: [
                                s.jsx("span", { className: "tv-spin" }),
                                "停止",
                            ],
                        }),
                ],
            }),
            s.jsxs(ls, {
                open: g,
                onClose: () => f(!1),
                children: [
                    s.jsxs("h3", { children: ["请", u, "调整"] }),
                    s.jsx("div", {
                        className: "tv-s",
                        style: { marginTop: 6, lineHeight: 1.7 },
                        children:
                            "你在行程中做的修改会一并交给他参考，他只返回需要变动的部分。",
                    }),
                    s.jsx("textarea", {
                        className: "tv-area",
                        style: { marginTop: 12 },
                        value: C,
                        onChange: (d) => j(d.target.value),
                        placeholder: "希望调整的内容（可选）",
                    }),
                    s.jsx("button", {
                        className: "tv-btn",
                        style: { marginTop: 14 },
                        onClick: z,
                        children: "发送",
                    }),
                ],
            }),
            s.jsx(Le, {
                item: l,
                days: e.plan.days.length,
                onClose: () => x(null),
                onSave: W,
                onRemove: R,
                onToggle: (d) => {
                    (a(
                        e.id,
                        (i) =>
                            Ys(
                                i,
                                {
                                    op:
                                        d.status === "cancelled"
                                            ? "restore"
                                            : "cancel",
                                    target: d.id,
                                },
                                "me",
                            ).trip,
                    ),
                        x(null));
                },
            }),
        ],
    });
}
function Le({
    item: e,
    days: t,
    onClose: n,
    onSave: h,
    onRemove: v,
    onToggle: a,
}) {
    const [p, c] = k.useState(e);
    if ((k.useEffect(() => c(e), [e]), !e || !p)) return null;
    const o = (l, x) => c((g) => ({ ...g, [l]: x }));
    return s.jsxs(ls, {
        open: !0,
        onClose: n,
        children: [
            s.jsx("h3", { children: e.new ? "新增一项" : "编辑" }),
            s.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 12,
                    padding: "2px 16px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: [
                    s.jsxs("div", {
                        className: "tv-field",
                        children: [
                            s.jsx("span", { children: "名称" }),
                            s.jsx("input", {
                                value: p.title || "",
                                onChange: (l) => o("title", l.target.value),
                                placeholder: "地点或安排",
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "tv-field",
                        children: [
                            s.jsx("span", { children: "时间" }),
                            s.jsx("input", {
                                type: "time",
                                value: p.time || "10:00",
                                onChange: (l) => o("time", l.target.value),
                            }),
                        ],
                    }),
                    e.new &&
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "日期" }),
                                s.jsx("select", {
                                    value: p.day,
                                    onChange: (l) =>
                                        o("day", Number(l.target.value)),
                                    children: Array.from(
                                        { length: t },
                                        (l, x) =>
                                            s.jsxs(
                                                "option",
                                                {
                                                    value: x + 1,
                                                    children: [
                                                        "第 ",
                                                        x + 1,
                                                        " 天",
                                                    ],
                                                },
                                                x,
                                            ),
                                    ),
                                }),
                            ],
                        }),
                    s.jsxs("div", {
                        className: "tv-field",
                        children: [
                            s.jsx("span", { children: "类型" }),
                            s.jsx("select", {
                                value: p.kind || "sight",
                                onChange: (l) => o("kind", l.target.value),
                                children: [
                                    "sight",
                                    "meal",
                                    "shop",
                                    "free",
                                    "stay",
                                    "transit",
                                ].map((l) =>
                                    s.jsx(
                                        "option",
                                        { value: l, children: Rs[l] },
                                        l,
                                    ),
                                ),
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "tv-field",
                        children: [
                            s.jsx("span", { children: "备注" }),
                            s.jsx("input", {
                                value: p.note || "",
                                onChange: (l) => o("note", l.target.value),
                                placeholder: "可选",
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx("button", {
                className: "tv-btn",
                style: { marginTop: 14 },
                disabled: !String(p.title || "").trim(),
                onClick: () => h({ ...p, place: p.place || p.title }),
                children: "保存",
            }),
            !e.new &&
                s.jsxs("div", {
                    style: { display: "flex", gap: 8, marginTop: 8 },
                    children: [
                        s.jsx("button", {
                            className: "tv-btn ghost",
                            style: { flex: 1 },
                            onClick: () => a(e),
                            children:
                                e.status === "cancelled"
                                    ? "恢复"
                                    : "取消这一项",
                        }),
                        !e.auto &&
                            s.jsx("button", {
                                className: "tv-btn ghost",
                                style: { flex: 1 },
                                onClick: () => v(e),
                                children: "删除",
                            }),
                    ],
                }),
        ],
    });
}
function We({ trip: e, name: t }) {
    const { putTrip: n } = O(),
        h = Us(e);
    if (!(e.stays || []).length)
        return s.jsx("div", {
            className: "tv-empty",
            children: "本次行程没有住宿方案。",
        });
    const v = Math.max(1, e.days - 1);
    return s.jsxs(s.Fragment, {
        children: [
            s.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 14 },
                children: [
                    s.jsxs("span", {
                        className: "tv-k",
                        children: ["Stay · ", v, " nights"],
                    }),
                    s.jsxs("span", {
                        className: "tv-s tn",
                        children: [
                            P(e.startDate),
                            " — ",
                            P(G(e.startDate, e.days - 1)),
                        ],
                    }),
                ],
            }),
            s.jsx("div", {
                style: { marginTop: 10 },
                children: e.stays.map((a, p) => {
                    const c = a.id === e.stayId;
                    return s.jsxs(
                        "div",
                        {
                            role: "button",
                            className: `tv-opt tv-press${c ? " on" : ""}`,
                            style: c
                                ? null
                                : {
                                      display: "flex",
                                      gap: 12,
                                      alignItems: "center",
                                  },
                            onClick: () =>
                                n(e.id, (o) => us({ ...o, stayId: a.id })),
                            children: [
                                c
                                    ? s.jsx(ts, {
                                          cat: "stay",
                                          k: e.id,
                                          base: p,
                                          img: a.img,
                                          shift: a.shift,
                                          editable: !0,
                                          auto: [
                                              "ready",
                                              "ongoing",
                                              "done",
                                          ].includes(e.status),
                                          desc: `${a.name}，${[a.room, a.desc].filter(Boolean).join("，")}，住宿房间`,
                                          style: {
                                              height: 150,
                                              borderRadius: 12,
                                              marginBottom: 10,
                                          },
                                          onChange: (o) =>
                                              n(e.id, (l) => ({
                                                  stays: l.stays.map((x) =>
                                                      x.id === a.id
                                                          ? { ...x, ...o }
                                                          : x,
                                                  ),
                                              })),
                                      })
                                    : s.jsx(ts, {
                                          cat: "stay",
                                          k: e.id,
                                          base: p,
                                          img: a.img,
                                          shift: a.shift,
                                          desc: `${a.name}，${[a.room, a.desc].filter(Boolean).join("，")}，住宿房间`,
                                          style: {
                                              width: 56,
                                              height: 56,
                                              borderRadius: 10,
                                              flex: "none",
                                          },
                                          onChange: (o) =>
                                              n(e.id, (l) => ({
                                                  stays: l.stays.map((x) =>
                                                      x.id === a.id
                                                          ? { ...x, ...o }
                                                          : x,
                                                  ),
                                              })),
                                      }),
                                s.jsxs("span", {
                                    style: {
                                        display: "block",
                                        flex: 1,
                                        minWidth: 0,
                                    },
                                    children: [
                                        s.jsxs("span", {
                                            className: "tv-row",
                                            children: [
                                                s.jsx("b", {
                                                    style: { fontSize: 14 },
                                                    children: a.name,
                                                }),
                                                s.jsxs("span", {
                                                    className: "tn",
                                                    style: {
                                                        fontSize: 13,
                                                        fontWeight: 600,
                                                    },
                                                    children: [
                                                        "¥",
                                                        a.price.toLocaleString(),
                                                        s.jsx("span", {
                                                            className: "tv-s",
                                                            children: "/晚",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsx("span", {
                                            className: "tv-s",
                                            style: {
                                                display: "block",
                                                marginTop: 3,
                                            },
                                            children: [
                                                a.room,
                                                a.breakfast,
                                                a.area,
                                            ]
                                                .filter(Boolean)
                                                .join(" · "),
                                        }),
                                        c &&
                                            a.quote &&
                                            s.jsxs("span", {
                                                className: "tv-quote",
                                                style: { display: "block" },
                                                children: ["「", a.quote, "」"],
                                            }),
                                    ],
                                }),
                            ],
                        },
                        a.id,
                    );
                }),
            }),
            h &&
                s.jsxs("div", {
                    className: "tv-card",
                    style: { marginTop: 12, padding: "2px 16px" },
                    children: [
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "房型" }),
                                s.jsx("b", { children: h.room || "—" }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "早餐" }),
                                s.jsx("span", { children: h.breakfast || "—" }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "合计" }),
                                s.jsxs("span", {
                                    className: "tn",
                                    children: [
                                        "¥",
                                        (h.price * v).toLocaleString(),
                                        " · ",
                                        v,
                                        " 晚",
                                    ],
                                }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "付款" }),
                                s.jsx(Re, { trip: e, name: t }),
                            ],
                        }),
                    ],
                }),
            s.jsx("div", {
                className: "tv-s",
                style: { marginTop: 10, lineHeight: 1.7 },
                children: "入住、每晚回到住处与退房会自动成为行程中的时段。",
            }),
        ],
    });
}
function Re({ trip: e, name: t }) {
    var h;
    const { putTrip: n } = O();
    return s.jsxs("select", {
        value: ((h = e.budget) == null ? void 0 : h.payer) || "split",
        onChange: (v) =>
            n(e.id, (a) => ({
                budget: { ...a.budget, payer: v.target.value },
            })),
        children: [
            s.jsxs("option", { value: "char", children: [t, "支付"] }),
            s.jsx("option", { value: "me", children: "我支付" }),
            s.jsx("option", { value: "split", children: "AA" }),
        ],
    });
}
const Fs = [
    ["train", "改坐火车"],
    ["drive", "改为自驾"],
    ["flight", "改坐飞机"],
    ["other", "换一班"],
    ["free", "自行填写"],
];
function Pe({ trip: e, char: t, name: n, meName: h }) {
    var M, A, z, W, R, $, D;
    const { state: v, putTrip: a } = O(),
        p = ns(),
        [c, o] = k.useState(!1),
        [l, x] = k.useState(""),
        g = K(`travel-adjust-${e.id}`),
        f = ((M = e.transport) == null ? void 0 : M.mode) || "flight",
        C =
            ((z = (A = e.transport) == null ? void 0 : A.options) == null
                ? void 0
                : z[f]) || [],
        j = Ls(e),
        N = Gs(e),
        S = (T) =>
            a(e.id, (I) => {
                var i, r, b;
                const d =
                    ((i = I.transport.options) == null ? void 0 : i[T]) || [];
                return us({
                    ...I,
                    transport: {
                        ...I.transport,
                        mode: T,
                        goId:
                            ((r = d.find((E) => E.dir === "go")) == null
                                ? void 0
                                : r.id) || null,
                        retId:
                            ((b = d.find((E) => E.dir === "ret")) == null
                                ? void 0
                                : b.id) || null,
                    },
                });
            }),
        u = (T) => {
            var d;
            const I =
                T === "free"
                    ? l.trim()
                    : T === "other"
                      ? "想换一班（去程或返程）"
                      : `我想${(d = Fs.find((i) => i[0] === T)) == null ? void 0 : d[1]}${l.trim() ? `：${l.trim()}` : ""}`;
            I &&
                (o(!1),
                g
                    .run(
                        async (i) => {
                            const r = await Es(
                                v,
                                t,
                                e,
                                `关于出行方式：${I}`,
                                i,
                            );
                            return (
                                a(e.id, (b) => ({
                                    ...bs(b, r),
                                    goQuote: String(r.quote || "").slice(
                                        0,
                                        120,
                                    ),
                                })),
                                !0
                            );
                        },
                        {
                            label: "出行方案",
                            done: () => ({
                                title: `旅行 · ${n}回复了出行修改`,
                                text: "点这里查看",
                                app: "travel",
                                target: { tripId: e.id },
                            }),
                        },
                    )
                    .then((i) => {
                        i != null && i.error
                            ? p(i.error.message || String(i.error), "error")
                            : x("");
                    }));
        };
    return s.jsxs(s.Fragment, {
        children: [
            s.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 14 },
                children: [
                    s.jsx("span", {
                        className: "tv-k",
                        children: "Getting there",
                    }),
                    s.jsx("span", { className: "tv-s", children: "往返" }),
                ],
            }),
            s.jsx("div", {
                className: "tv-mode",
                children: ["flight", "train", "drive"].map((T) =>
                    s.jsx(
                        "button",
                        {
                            className: f === T ? "on" : "",
                            onClick: () => S(T),
                            children: ps[T],
                        },
                        T,
                    ),
                ),
            }),
            f !== "drive" &&
                !C.length &&
                s.jsxs("div", {
                    className: "tv-empty",
                    style: { padding: "22px 0" },
                    children: ["暂无", ps[f], "班次，可以向", n, "提出修改。"],
                }),
            f !== "drive" &&
                ["go", "ret"].map((T) => {
                    const I = C.filter((i) => i.dir === T);
                    if (!I.length) return null;
                    const d = T === "go" ? e.transport.goId : e.transport.retId;
                    return s.jsxs(
                        "div",
                        {
                            children: [
                                s.jsxs("div", {
                                    className: "tv-label",
                                    children: [
                                        s.jsx("b", {
                                            children:
                                                T === "go" ? "去程" : "返程",
                                        }),
                                        s.jsx("span", {
                                            className: "tv-k tn",
                                            children: P(
                                                T === "go"
                                                    ? e.startDate
                                                    : fs(e, e.days),
                                            ),
                                        }),
                                    ],
                                }),
                                I.map((i) =>
                                    s.jsx(
                                        "button",
                                        {
                                            className: `tv-opt tv-press${d === i.id ? " on" : ""}`,
                                            onClick: () =>
                                                a(e.id, (r) =>
                                                    us({
                                                        ...r,
                                                        transport: {
                                                            ...r.transport,
                                                            [T === "go"
                                                                ? "goId"
                                                                : "retId"]:
                                                                i.id,
                                                        },
                                                    }),
                                                ),
                                            children: s.jsxs("span", {
                                                className: "tv-row",
                                                children: [
                                                    s.jsxs("span", {
                                                        children: [
                                                            s.jsxs("span", {
                                                                className: "tn",
                                                                style: {
                                                                    fontSize: 17,
                                                                    fontWeight: 600,
                                                                    color:
                                                                        d ===
                                                                        i.id
                                                                            ? "var(--tv-ink)"
                                                                            : "var(--tv-ink2)",
                                                                },
                                                                children: [
                                                                    i.dep,
                                                                    " → ",
                                                                    i.arr,
                                                                ],
                                                            }),
                                                            s.jsx("span", {
                                                                className:
                                                                    "tv-s",
                                                                style: {
                                                                    display:
                                                                        "block",
                                                                },
                                                                children: [
                                                                    i.code,
                                                                    i.from &&
                                                                    i.to
                                                                        ? `${i.from} → ${i.to}`
                                                                        : "",
                                                                    i.dur,
                                                                ]
                                                                    .filter(
                                                                        Boolean,
                                                                    )
                                                                    .join(
                                                                        " · ",
                                                                    ),
                                                            }),
                                                        ],
                                                    }),
                                                    s.jsxs("span", {
                                                        className: "tn",
                                                        style: {
                                                            fontSize: 13,
                                                            fontWeight: 600,
                                                        },
                                                        children: [
                                                            "¥",
                                                            xs(
                                                                e,
                                                                i,
                                                            ).toLocaleString(),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        },
                                        i.id,
                                    ),
                                ),
                            ],
                        },
                        T,
                    );
                }),
            f === "drive" &&
                s.jsxs("div", {
                    className: "tv-card",
                    style: { marginTop: 12, padding: "2px 16px" },
                    children: [
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "路线" }),
                                s.jsx("span", {
                                    children:
                                        ((W = e.transport) == null
                                            ? void 0
                                            : W.road) ||
                                        `${((R = e.origin) == null ? void 0 : R.name) || "出发地"} → ${($ = e.dest) == null ? void 0 : $.name}`,
                                }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "全程" }),
                                s.jsxs("span", {
                                    className: "tn",
                                    children: [ks(e).km, " km（往返）"],
                                }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "路书" }),
                                s.jsx("span", {
                                    className: "tv-s",
                                    children: "见「路书」",
                                }),
                            ],
                        }),
                    ],
                }),
            (e.goQuote || ((D = e.transport) == null ? void 0 : D.quote)) &&
                s.jsxs("div", {
                    className: "tv-quote",
                    style: { marginTop: 12 },
                    children: ["「", e.goQuote || e.transport.quote, "」"],
                }),
            s.jsx("button", {
                className: "tv-voucher tv-press",
                style: {
                    marginTop: 10,
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                },
                onClick: g.busy ? g.stop : () => o(!0),
                children: s.jsxs("div", {
                    className: "vb",
                    style: { padding: "11px 14px" },
                    children: [
                        s.jsx("span", {
                            style: { color: "var(--tv-ink)", fontWeight: 600 },
                            children: g.busy
                                ? `${n}正在考虑 · 停止`
                                : "提出修改",
                        }),
                        s.jsxs("span", {
                            className: "tv-k",
                            children: ["To ", n],
                        }),
                    ],
                }),
            }),
            f !== "drive" &&
                C.length > 0 &&
                s.jsxs(s.Fragment, {
                    children: [
                        s.jsxs("div", {
                            className: "tv-label",
                            children: [
                                s.jsx("b", {
                                    children: f === "train" ? "座席" : "舱位",
                                }),
                                s.jsx("span", {
                                    className: "tv-k",
                                    children:
                                        f === "train" ? "Seat class" : "Cabin",
                                }),
                            ],
                        }),
                        s.jsx("div", {
                            className: "tv-seg2",
                            children: Ks[f].map(([T, I]) =>
                                s.jsx(
                                    "button",
                                    {
                                        className: cs(e).key === T ? "on" : "",
                                        onClick: () =>
                                            a(e.id, (d) => ({
                                                transport: {
                                                    ...d.transport,
                                                    cabin: {
                                                        ...(d.transport.cabin ||
                                                            {}),
                                                        [f]: T,
                                                    },
                                                },
                                            })),
                                        children: I,
                                    },
                                    T,
                                ),
                            ),
                        }),
                    ],
                }),
            f !== "drive" &&
                s.jsxs("div", {
                    className: "tv-card",
                    style: { marginTop: 12, padding: "2px 16px" },
                    children: [
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "乘客" }),
                                s.jsxs("span", { children: [n, " · ", h] }),
                            ],
                        }),
                        j &&
                            s.jsxs("div", {
                                className: "tv-field",
                                children: [
                                    s.jsx("span", { children: "去程座位" }),
                                    s.jsxs("span", {
                                        className: "tn",
                                        children: [
                                            cs(e).label,
                                            " · ",
                                            os(e, j).seats,
                                        ],
                                    }),
                                ],
                            }),
                        N &&
                            s.jsxs("div", {
                                className: "tv-field",
                                children: [
                                    s.jsx("span", { children: "返程座位" }),
                                    s.jsxs("span", {
                                        className: "tn",
                                        children: [
                                            cs(e).label,
                                            " · ",
                                            os(e, N).seats,
                                        ],
                                    }),
                                ],
                            }),
                        f === "flight" &&
                            s.jsxs("div", {
                                className: "tv-field",
                                children: [
                                    s.jsx("span", { children: "托运行李" }),
                                    s.jsxs("span", {
                                        className: "tn",
                                        children: [
                                            "每人 ",
                                            os(e, j || N || {}).bag,
                                        ],
                                    }),
                                ],
                            }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "返程" }),
                                s.jsx("span", {
                                    className: "tn",
                                    children: N
                                        ? `${P(fs(e, e.days))} · ${N.dep}`
                                        : "—",
                                }),
                            ],
                        }),
                        j &&
                            N &&
                            s.jsxs("div", {
                                className: "tv-field",
                                children: [
                                    s.jsx("span", { children: "票价" }),
                                    s.jsxs("span", {
                                        className: "tn",
                                        children: [
                                            "¥",
                                            (
                                                (xs(e, j) + xs(e, N)) *
                                                2
                                            ).toLocaleString(),
                                            " · 两人往返",
                                        ],
                                    }),
                                ],
                            }),
                    ],
                }),
            s.jsxs(ls, {
                open: c,
                onClose: () => o(!1),
                children: [
                    s.jsxs("h3", { children: ["向", n, "提出修改"] }),
                    s.jsx("div", {
                        className: "tv-s",
                        style: { marginTop: 6, lineHeight: 1.7 },
                        children:
                            "他会依据你的提议给出新的方案，也可能有自己的考虑。",
                    }),
                    s.jsx("textarea", {
                        className: "tv-area",
                        style: { marginTop: 12, minHeight: 64 },
                        value: l,
                        onChange: (T) => x(T.target.value),
                        placeholder: "补充说明（可选）",
                    }),
                    s.jsx("div", {
                        className: "tv-grid3",
                        style: { marginTop: 12 },
                        children: Fs.filter(([T]) => T !== f).map(([T, I]) =>
                            s.jsx(
                                "button",
                                {
                                    onClick: () => u(T),
                                    disabled: T === "free" && !l.trim(),
                                    children: I,
                                },
                                T,
                            ),
                        ),
                    }),
                ],
            }),
        ],
    });
}
function Ee({ trip: e, name: t, meName: n }) {
    var c, o;
    const { putTrip: h } = O(),
        v = k.useMemo(() => ks(e), [e.plan, e.origin, e.transport]),
        a = Ts(e),
        p =
            e.status === "ongoing" || e.status === "done"
                ? v.legs.filter((l) => l.day < a.day || a.after).length
                : 0;
    return s.jsxs(s.Fragment, {
        children: [
            s.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 14 },
                children: [
                    s.jsxs("span", {
                        className: "tv-k",
                        children: [
                            "Road book · ",
                            ((c = e.dest) == null ? void 0 : c.en) ||
                                ((o = e.dest) == null ? void 0 : o.name),
                        ],
                    }),
                    s.jsx("span", { className: "tv-chip", children: "自驾" }),
                ],
            }),
            s.jsxs("div", {
                className: "tv-card",
                style: { marginTop: 10, padding: 12 },
                children: [
                    s.jsx(ge, { rb: v, doneLegs: p }),
                    s.jsxs("div", {
                        className: "tv-row",
                        style: { fontSize: 11.5, marginTop: 8 },
                        children: [
                            s.jsxs("span", {
                                className: "tn",
                                children: [
                                    s.jsxs("b", { children: [v.km, " km"] }),
                                    " · 全程",
                                ],
                            }),
                            s.jsxs("span", {
                                className: "tv-s tn",
                                children: ["Day 1 → Day ", e.days],
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx("div", {
                className: "tv-card",
                style: { marginTop: 10, padding: "2px 14px" },
                children: s.jsx(je, { rb: v, charName: t, meName: n }),
            }),
            s.jsx("div", {
                className: "tv-label",
                children: s.jsx("b", { children: "驾驶安排" }),
            }),
            s.jsx("div", {
                className: "tv-card",
                style: { padding: "2px 16px" },
                children: Array.from({ length: e.days }, (l, x) =>
                    String(x + 1),
                ).map((l) =>
                    s.jsxs(
                        "div",
                        {
                            className: "tv-field",
                            children: [
                                s.jsxs("span", { children: ["第 ", l, " 天"] }),
                                s.jsx("span", {
                                    className: "tv-seg2",
                                    style: { width: 150 },
                                    children: [
                                        ["char", t.slice(0, 4)],
                                        ["me", n.slice(0, 4)],
                                    ].map(([x, g]) => {
                                        var f, C;
                                        return s.jsx(
                                            "button",
                                            {
                                                className:
                                                    (((C =
                                                        (f = e.transport) ==
                                                        null
                                                            ? void 0
                                                            : f.drivers) == null
                                                        ? void 0
                                                        : C[l]) || "char") === x
                                                        ? "on"
                                                        : "",
                                                onClick: () =>
                                                    h(e.id, (j) => ({
                                                        transport: {
                                                            ...j.transport,
                                                            drivers: {
                                                                ...(j.transport
                                                                    .drivers ||
                                                                    {}),
                                                                [l]: x,
                                                            },
                                                        },
                                                    })),
                                                children: g,
                                            },
                                            x,
                                        );
                                    }),
                                }),
                            ],
                        },
                        l,
                    ),
                ),
            }),
            s.jsx("div", {
                className: "tv-s",
                style: { marginTop: 10, lineHeight: 1.7 },
                children:
                    "路书由行程站点生成：修改行程、在现场调整计划后，路线与里程同步重算。实线为已完成的路段，虚线为未完成的路段。",
            }),
        ],
    });
}
function Be({ trip: e, name: t, meName: n }) {
    var p, c;
    const [h, v] = k.useState(null),
        a = Xs(e, n, t);
    return s.jsxs(s.Fragment, {
        children: [
            s.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 14 },
                children: [
                    s.jsxs("span", {
                        className: "tv-k",
                        children: [
                            "Wallet · ",
                            ((p = e.dest) == null ? void 0 : p.en) ||
                                ((c = e.dest) == null ? void 0 : c.name),
                        ],
                    }),
                    s.jsxs("span", {
                        className: "tv-s",
                        children: [a.length, " 张"],
                    }),
                ],
            }),
            s.jsxs("div", {
                style: { marginTop: 10 },
                children: [
                    a.map((o) =>
                        s.jsx(
                            pe,
                            { v: o, onClick: () => (o.leg ? v(o) : null) },
                            o.id,
                        ),
                    ),
                    !a.length &&
                        s.jsx("div", {
                            className: "tv-empty",
                            children: "确认住宿与出行后，凭证将存入这里。",
                        }),
                ],
            }),
            e.status === "planning" ||
            e.status === "invited" ||
            e.status === "draft"
                ? s.jsx("div", {
                      className: "tv-s",
                      style: { marginTop: 10 },
                      children: "出票后凭证生效。",
                  })
                : null,
            h &&
                s.jsx(ue, {
                    children: s.jsx(He, {
                        v: h,
                        trip: e,
                        name: t,
                        meName: n,
                        onClose: () => v(null),
                    }),
                }),
        ],
    });
}
function He({ v: e, trip: t, name: n, meName: h, onClose: v }) {
    var x;
    const a = e.leg,
        p = cs(t),
        c = os(t, a),
        o = ((x = t.transport) == null ? void 0 : x.mode) === "train",
        l = U(t);
    return s.jsx("div", {
        className: "tv-live tv-dark",
        style: { zIndex: 40 },
        children: s.jsxs("div", {
            className: "tv-livebody",
            style: { paddingTop: "calc(var(--sat, 0px) + 16px)" },
            children: [
                s.jsxs("div", {
                    className: "tv-row",
                    children: [
                        s.jsxs("span", {
                            className: "tv-k",
                            children: ["Boarding · ", a.code],
                        }),
                        s.jsx("button", {
                            className: "tv-k",
                            onClick: v,
                            style: { color: "#f2f2f0" },
                            children: "关闭",
                        }),
                    ],
                }),
                s.jsx("div", {
                    className: "tv-h",
                    style: { color: "#fff" },
                    children: e.ret
                        ? "Return trip."
                        : l > 0 && t.timeMode === "real"
                          ? s.jsxs(s.Fragment, {
                                children: [
                                    "Board in ",
                                    s.jsx("span", {
                                        className: "tn",
                                        children: l,
                                    }),
                                    " days.",
                                ],
                            })
                          : "Board today.",
                }),
                s.jsxs("div", {
                    className: "tv-s",
                    children: [P(e.date), " · ", a.from, " → ", a.to],
                }),
                s.jsxs("div", {
                    className: "tv-pass",
                    children: [
                        s.jsxs("div", {
                            className: "tv-row",
                            children: [
                                s.jsxs("div", {
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: "From",
                                        }),
                                        s.jsx("div", {
                                            className: "code tn",
                                            children:
                                                a.fromCode ||
                                                a.from.slice(0, 3),
                                        }),
                                        s.jsx("div", {
                                            className: "tv-s tn",
                                            children: a.dep,
                                        }),
                                    ],
                                }),
                                s.jsx("div", {
                                    style: {
                                        flex: 1,
                                        margin: "0 12px",
                                        borderTop: "1px dashed rgba(0,0,0,.3)",
                                    },
                                }),
                                s.jsxs("div", {
                                    style: { textAlign: "right" },
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: "To",
                                        }),
                                        s.jsx("div", {
                                            className: "code tn",
                                            children:
                                                a.toCode || a.to.slice(0, 3),
                                        }),
                                        s.jsx("div", {
                                            className: "tv-s tn",
                                            children: a.arr,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        s.jsx("div", {
                            className: "tv-line",
                            style: { margin: "16px 0" },
                        }),
                        s.jsxs("div", {
                            className: "tv-row",
                            children: [
                                s.jsxs("div", {
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: "Passengers",
                                        }),
                                        s.jsxs("div", {
                                            style: {
                                                fontSize: 13,
                                                fontWeight: 600,
                                                marginTop: 3,
                                            },
                                            children: [n, " · ", h],
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    style: { textAlign: "right" },
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: "Class",
                                        }),
                                        s.jsx("div", {
                                            style: {
                                                fontSize: 13,
                                                fontWeight: 600,
                                                marginTop: 3,
                                            },
                                            children: p.label,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-pass-grid",
                            children: [
                                s.jsxs("div", {
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: "Seats",
                                        }),
                                        s.jsx("b", {
                                            className: "tn",
                                            children: c.seats,
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: "Gate",
                                        }),
                                        s.jsx("b", {
                                            className: "tn",
                                            children: c.gate,
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    children: [
                                        s.jsx("div", {
                                            className: "tv-k",
                                            children: o
                                                ? "Check-in"
                                                : "Boarding",
                                        }),
                                        s.jsx("b", {
                                            className: "tn",
                                            children: c.board,
                                        }),
                                    ],
                                }),
                                c.bag
                                    ? s.jsxs("div", {
                                          children: [
                                              s.jsx("div", {
                                                  className: "tv-k",
                                                  children: "Baggage",
                                              }),
                                              s.jsx("b", {
                                                  className: "tn",
                                                  children: c.bag,
                                              }),
                                          ],
                                      })
                                    : s.jsxs("div", {
                                          children: [
                                              s.jsx("div", {
                                                  className: "tv-k",
                                                  children: "Train",
                                              }),
                                              s.jsx("b", {
                                                  className: "tn",
                                                  children: a.code,
                                              }),
                                          ],
                                      }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "cut",
                            children: [s.jsx("i", {}), s.jsx("i", {})],
                        }),
                        s.jsxs("div", {
                            className: "tv-row",
                            style: { alignItems: "flex-start" },
                            children: [
                                s.jsx("svg", {
                                    width: "78",
                                    height: "78",
                                    viewBox: "0 0 7 7",
                                    shapeRendering: "crispEdges",
                                    children: s.jsxs("g", {
                                        fill: "#141414",
                                        children: [
                                            s.jsx("rect", {
                                                x: "0",
                                                y: "0",
                                                width: "3",
                                                height: "3",
                                            }),
                                            s.jsx("rect", {
                                                x: "4",
                                                y: "0",
                                                width: "3",
                                                height: "3",
                                            }),
                                            s.jsx("rect", {
                                                x: "0",
                                                y: "4",
                                                width: "3",
                                                height: "3",
                                            }),
                                            s.jsx("rect", {
                                                x: "1",
                                                y: "1",
                                                width: "1",
                                                height: "1",
                                                fill: "#f4f4f2",
                                            }),
                                            s.jsx("rect", {
                                                x: "5",
                                                y: "1",
                                                width: "1",
                                                height: "1",
                                                fill: "#f4f4f2",
                                            }),
                                            s.jsx("rect", {
                                                x: "1",
                                                y: "5",
                                                width: "1",
                                                height: "1",
                                                fill: "#f4f4f2",
                                            }),
                                            s.jsx("rect", {
                                                x: "4",
                                                y: "4",
                                                width: "1",
                                                height: "1",
                                            }),
                                            s.jsx("rect", {
                                                x: "6",
                                                y: "5",
                                                width: "1",
                                                height: "1",
                                            }),
                                            s.jsx("rect", {
                                                x: "5",
                                                y: "6",
                                                width: "1",
                                                height: "1",
                                            }),
                                            s.jsx("rect", {
                                                x: "3",
                                                y: "3",
                                                width: "1",
                                                height: "1",
                                            }),
                                        ],
                                    }),
                                }),
                                t.voucherNote &&
                                    s.jsxs("div", {
                                        style: { textAlign: "right" },
                                        children: [
                                            s.jsx("div", {
                                                className: "tv-k",
                                                children: "Note",
                                            }),
                                            s.jsxs("div", {
                                                style: {
                                                    fontSize: 12,
                                                    lineHeight: 1.6,
                                                    marginTop: 4,
                                                    maxWidth: 170,
                                                },
                                                children: [
                                                    "「",
                                                    t.voucherNote,
                                                    "」",
                                                ],
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                    ],
                }),
                s.jsx("div", {
                    className: "tv-row",
                    style: { marginTop: 16 },
                    children: s.jsxs("div", {
                        children: [
                            s.jsx("div", {
                                className: "tv-k",
                                children: "Packing",
                            }),
                            s.jsxs("div", {
                                className: "tn",
                                style: {
                                    fontSize: 14,
                                    fontWeight: 600,
                                    color: "#fff",
                                },
                                children: [
                                    (t.packing || []).filter((g) => g.done)
                                        .length,
                                    " / ",
                                    (t.packing || []).length,
                                ],
                            }),
                        ],
                    }),
                }),
            ],
        }),
    });
}
function Oe({
    trip: e,
    char: t,
    onScene: n,
    onJournal: h,
    onDepart: v,
    onEnd: a,
}) {
    const { putTrip: p } = O(),
        c = Ts(e),
        [o, l] = k.useState(Math.min(e.days, c.day)),
        [x, g] = k.useState(!1),
        f = Zs(e, o),
        C = J(t),
        j = e.status === "ready",
        N = o === e.days,
        S = (e.log || [])
            .filter((u) => !u.undone)
            .slice(-3)
            .reverse();
    return s.jsxs(s.Fragment, {
        children: [
            s.jsx("div", {
                className: "tv-days",
                children: e.plan.days.map((u) =>
                    s.jsxs(
                        "button",
                        {
                            className: `tv-chip${u.day === o ? " on" : ""}`,
                            onClick: () => l(u.day),
                            children: ["DAY ", u.day],
                        },
                        u.day,
                    ),
                ),
            }),
            s.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 12 },
                children: [
                    s.jsxs("span", {
                        className: "tv-k tn",
                        children: [
                            "Day ",
                            o,
                            " · ",
                            e.timeMode === "real" ? P(fs(e, o)) : "virtual",
                            N ? " · Last day" : "",
                        ],
                    }),
                    !j &&
                        o === c.day &&
                        !c.after &&
                        s.jsx("span", {
                            className: "tv-chip",
                            children: "● 进行中",
                        }),
                ],
            }),
            j &&
                s.jsxs("div", {
                    className: "tv-card",
                    style: { marginTop: 10, padding: "14px 16px" },
                    children: [
                        s.jsxs("div", {
                            className: "tv-row",
                            children: [
                                s.jsx("span", {
                                    style: { fontSize: 13, fontWeight: 600 },
                                    children:
                                        e.timeMode === "real"
                                            ? `距离出发还有 ${Math.max(0, U(e))} 天`
                                            : "准备就绪",
                                }),
                                e.timeMode === "virtual" &&
                                    s.jsx("button", {
                                        className: "tv-chip on",
                                        onClick: v,
                                        children: "出发",
                                    }),
                            ],
                        }),
                        s.jsx("div", {
                            className: "tv-s",
                            style: { marginTop: 4, lineHeight: 1.7 },
                            children: "出发前也可以进入任意时段的现场。",
                        }),
                    ],
                }),
            s.jsxs("div", {
                className: "tv-card",
                style: { marginTop: 10, padding: "2px 12px" },
                children: [
                    s.jsx("button", {
                        className: "tv-gap",
                        onClick: () => n({ day: o, gapAfter: null }),
                        children: "此刻 · 自由时间",
                    }),
                    f.map(({ item: u, state: M }, A) => {
                        var z;
                        return s.jsxs(
                            vs.Fragment,
                            {
                                children: [
                                    s.jsxs("button", {
                                        className: `tv-seg ${M}`,
                                        onClick: () =>
                                            n({ day: o, itemId: u.id }),
                                        children: [
                                            s.jsxs("span", {
                                                className: "tm tn",
                                                children: [
                                                    u.time,
                                                    M === "now" &&
                                                        s.jsx("i", {
                                                            className: "nowk",
                                                            children: "NOW",
                                                        }),
                                                ],
                                            }),
                                            s.jsxs("div", {
                                                children: [
                                                    s.jsx("div", {
                                                        className: "ti",
                                                        children: u.title,
                                                    }),
                                                    s.jsxs("div", {
                                                        className: "ty",
                                                        children: [
                                                            Rs[u.kind],
                                                            u.voucherId
                                                                ? " · 已预约"
                                                                : "",
                                                            (
                                                                ((z =
                                                                    e.scenes) ==
                                                                null
                                                                    ? void 0
                                                                    : z[
                                                                          `${o}:${u.id}`
                                                                      ]) || []
                                                            ).length
                                                                ? ` · ${e.scenes[`${o}:${u.id}`].length} 段`
                                                                : "",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            s.jsx("span", {
                                                className: "go",
                                                children:
                                                    M === "done"
                                                        ? "回看 ›"
                                                        : M === "now"
                                                          ? "进入现场"
                                                          : "进入 ›",
                                            }),
                                        ],
                                    }),
                                    A < f.length - 1 &&
                                        (rs(f[A + 1].item.time) ?? 0) -
                                            (rs(u.time) ?? 0) >=
                                            90 &&
                                        s.jsxs("button", {
                                            className: "tv-gap",
                                            onClick: () =>
                                                n({ day: o, gapAfter: u.id }),
                                            children: [
                                                Ws((rs(u.time) ?? 0) + 60),
                                                " · 空档",
                                            ],
                                        }),
                                ],
                            },
                            u.id,
                        );
                    }),
                ],
            }),
            S.length > 0 &&
                s.jsx("div", {
                    className: "tv-card",
                    style: { marginTop: 10, padding: "4px 14px" },
                    children: S.map((u) =>
                        s.jsxs(
                            "div",
                            {
                                className: "tv-change",
                                children: [
                                    s.jsxs("span", {
                                        children: [
                                            s.jsx("b", {
                                                children:
                                                    u.by === "char"
                                                        ? C
                                                        : u.by === "scene"
                                                          ? "实际"
                                                          : "我",
                                            }),
                                            u.desc,
                                        ],
                                    }),
                                    s.jsx("button", {
                                        className: "tv-s",
                                        onClick: () =>
                                            p(e.id, (M) => se(M, u.id)),
                                        children: "撤销",
                                    }),
                                ],
                            },
                            u.id,
                        ),
                    ),
                }),
            s.jsxs("div", {
                style: { display: "flex", gap: 8, marginTop: 12 },
                children: [
                    s.jsxs("button", {
                        className: "tv-card tv-press",
                        style: {
                            flex: 1,
                            padding: "11px 0",
                            textAlign: "center",
                        },
                        onClick: () => g(!0),
                        children: [
                            s.jsx("div", {
                                style: { fontSize: 12.5, fontWeight: 600 },
                                children: "修改计划",
                            }),
                            s.jsx("div", {
                                className: "tv-k",
                                style: { marginTop: 3 },
                                children: "Edit",
                            }),
                        ],
                    }),
                    s.jsxs("button", {
                        className: "tv-card tv-press",
                        style: {
                            flex: 1,
                            padding: "11px 0",
                            textAlign: "center",
                        },
                        onClick: () => n({ day: o, album: !0 }),
                        children: [
                            s.jsx("div", {
                                style: { fontSize: 12.5, fontWeight: 600 },
                                children: "本次相册",
                            }),
                            s.jsxs("div", {
                                className: "tv-k tn",
                                style: { marginTop: 3 },
                                children: [(e.photos || []).length, " Photos"],
                            }),
                        ],
                    }),
                    e.status === "ongoing" &&
                        N &&
                        s.jsxs("button", {
                            className: "tv-card tv-press",
                            style: {
                                flex: 1,
                                padding: "11px 0",
                                textAlign: "center",
                            },
                            onClick: a,
                            children: [
                                s.jsx("div", {
                                    style: { fontSize: 12.5, fontWeight: 600 },
                                    children: "到家",
                                }),
                                s.jsx("div", {
                                    className: "tv-k",
                                    style: { marginTop: 3 },
                                    children: "Journal",
                                }),
                            ],
                        }),
                ],
            }),
            e.status === "done" &&
                s.jsx("button", {
                    className: "tv-btn",
                    style: { marginTop: 16 },
                    onClick: h,
                    children: "查看手账",
                }),
            s.jsx(fe, {
                open: x,
                trip: e,
                char: t,
                day: o,
                onClose: () => g(!1),
            }),
        ],
    });
}
function qe(e) {
    const t = String(e || "").replace("#", ""),
        n =
            t.length === 3
                ? t
                      .split("")
                      .map((p) => p + p)
                      .join("")
                : t,
        [h, v, a] = [0, 2, 4].map((p) => parseInt(n.slice(p, p + 2), 16) || 0);
    return (h * 299 + v * 587 + a * 114) / 1e3 < 110;
}
const ms = [
        {
            id: "minimal",
            name: "极简",
            sub: "米白 · 细线",
            layout: "minimal",
            bg: "#f7f7f5",
            paper: "#ffffff",
            ink: "#141414",
            ink2: "#5c5c5a",
            accent: "#141414",
            font: "sans",
            titleFont: "sans",
            decor: "rule",
            radius: 16,
            tilt: -1.2,
            grain: 0,
            photoFilter: "none",
        },
        {
            id: "film",
            name: "胶片",
            sub: "暗房 · 底片条",
            layout: "film",
            bg: "#151515",
            paper: "#0d0d0d",
            ink: "#f2f2f0",
            ink2: "#a4a4a0",
            accent: "#f2f2f0",
            font: "sans",
            titleFont: "sans",
            decor: "perforation",
            radius: 3,
            tilt: 0,
            grain: 0,
            photoFilter: "film",
        },
        {
            id: "magazine",
            name: "杂志",
            sub: "衬线 · 编辑排版",
            layout: "magazine",
            bg: "#ffffff",
            paper: "#ffffff",
            ink: "#141414",
            ink2: "#5c5c5a",
            accent: "#141414",
            font: "serif",
            titleFont: "serif",
            decor: "rule",
            radius: 0,
            tilt: 0,
            grain: 0,
            photoFilter: "none",
        },
    ],
    _e = {
        film: "saturate(.82) contrast(.94) brightness(1.03) sepia(.14)",
        none: "none",
        grayscale: "grayscale(1) brightness(.82)",
        warm: "sepia(.25) saturate(1.1)",
        cool: "saturate(.8) hue-rotate(-8deg) brightness(1.02)",
        fade: "contrast(.86) brightness(1.06) saturate(.8)",
    };
function Je({ trips: e, char: t, onOpen: n }) {
    const { tv: h } = O();
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [
            s.jsx("div", { className: "tv-k", children: "Journal" }),
            s.jsx("div", { className: "tv-h", children: "手账" }),
            s.jsx("div", {
                className: "tv-s",
                children:
                    "旅行结束后整理为手账，可选择模板，或由 AI 按你填写的方向生成模板。",
            }),
            !e.length &&
                s.jsx("div", {
                    className: "tv-empty",
                    children: "还没有完成的旅行。到家后，手账会出现在这里。",
                }),
            s.jsx("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 10,
                    marginTop: 16,
                },
                children: e.map((v) => {
                    var p, c, o, l;
                    const a =
                        [...ms, ...h.templates].find((x) => {
                            var g;
                            return (
                                x.id ===
                                ((g = v.journal) == null ? void 0 : g.tpl)
                            );
                        }) || ms[0];
                    return s.jsxs(
                        "button",
                        {
                            className: "tv-tpl tv-press",
                            onClick: () => n(v),
                            children: [
                                s.jsxs("div", {
                                    className: "pv",
                                    style: {
                                        background: a.bg,
                                        color: a.ink,
                                        fontFamily: Q[a.titleFont],
                                    },
                                    children: [
                                        s.jsx("div", {
                                            style: {
                                                fontSize: 8,
                                                letterSpacing: ".24em",
                                                opacity: 0.6,
                                            },
                                            children:
                                                ((p = v.dest) == null
                                                    ? void 0
                                                    : p.en) ||
                                                ((c = v.dest) == null
                                                    ? void 0
                                                    : c.name),
                                        }),
                                        s.jsx("div", {
                                            style: {
                                                fontSize: 15,
                                                fontWeight: 600,
                                                marginTop: 6,
                                                lineHeight: 1.25,
                                            },
                                            children:
                                                v.title ||
                                                ((o = v.dest) == null
                                                    ? void 0
                                                    : o.name),
                                        }),
                                    ],
                                }),
                                s.jsxs("div", {
                                    className: "nm",
                                    children: [
                                        (l = v.dest) == null ? void 0 : l.name,
                                        s.jsxs("small", {
                                            className: "tn",
                                            children: [
                                                P(v.startDate),
                                                " · ",
                                                v.days,
                                                " 天",
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        },
                        v.id,
                    );
                }),
            }),
        ],
    });
}
function Qe({ tripId: e, char: t, onBack: n }) {
    var T, I, d;
    const { state: h, tv: v, putTrip: a, update: p, patchChar: c } = O(),
        o = ns(),
        l = v.trips.find((i) => i.id === e),
        [x, g] = k.useState(!1),
        [f, C] = k.useState(""),
        j = K(`travel-journal-${e}`),
        N = K("travel-template");
    if (!l) return null;
    const S = l.journal || {},
        u = [...ms, ...v.templates],
        M = u.find((i) => i.id === S.tpl) || ms[0],
        A = J(t),
        z = X(h.me) === "我" ? "我" : X(h.me),
        W = (i) => {
            var y, m;
            if (
                !(i != null && i.diary) &&
                !((i == null ? void 0 : i.memories) || []).length
            )
                return [];
            const r = Date.now(),
                b = Date.parse(G(l.startDate, l.days - 1)) || r,
                E = [
                    ...(i.diary
                        ? [
                              {
                                  id: js("d_"),
                                  at: b,
                                  text: `[旅行 · ${(y = l.dest) == null ? void 0 : y.name}] ${String(i.diary).slice(0, 600)}`,
                                  weight: 4,
                                  keywords: [
                                      (m = l.dest) == null ? void 0 : m.name,
                                      "旅行",
                                  ].filter(Boolean),
                                  sourceEventIds: [`travel:${l.id}`],
                                  createdAt: r,
                              },
                          ]
                        : []),
                    ...(i.memories || []).slice(0, 5).map((w) => {
                        var L;
                        return {
                            id: js("d_"),
                            at: b,
                            text: String(w).slice(0, 160),
                            weight: 3,
                            keywords: [
                                (L = l.dest) == null ? void 0 : L.name,
                            ].filter(Boolean),
                            sourceEventIds: [`travel:${l.id}`],
                            createdAt: r,
                        };
                    }),
                ];
            return (
                c(t.id, (w) => ({
                    diary: [...(w.diary || []), ...E].slice(-400),
                })),
                Ps({ trip: l, char: t, putTrip: a, patchChar: c }),
                E.map((w) => w.id)
            );
        },
        R = () => {
            const i = new Set(S.memoryIds || []);
            (c(t.id, (r) => ({
                diary: (r.diary || []).filter((b) => !i.has(b.id)),
            })),
                a(l.id, (r) => ({
                    journal: { ...r.journal, memoryIds: [], writeMemory: !1 },
                })),
                l.timeMode !== "real" &&
                    ye({ trip: l, char: t, putTrip: a, patchChar: c }));
        },
        $ = (i) =>
            j
                .run(
                    async (r) => {
                        const b = await Ne(h, t, l, { writeMemory: i }, r),
                            E = i ? W(b) : [];
                        return (
                            a(l.id, (y) => {
                                var m, w;
                                return {
                                    journal: {
                                        ...(y.journal || {}),
                                        postcard: String(
                                            b.postcard ||
                                                ((m = y.journal) == null
                                                    ? void 0
                                                    : m.postcard) ||
                                                "",
                                        ).slice(0, 300),
                                        diary: String(b.diary || "").slice(
                                            0,
                                            800,
                                        ),
                                        memories: (b.memories || []).slice(
                                            0,
                                            5,
                                        ),
                                        writeMemory: i,
                                        memoryIds: [
                                            ...(((w = y.journal) == null
                                                ? void 0
                                                : w.memoryIds) || []),
                                            ...E,
                                        ],
                                        at: Date.now(),
                                    },
                                };
                            }),
                            !0
                        );
                    },
                    {
                        label: "旅行手账",
                        done: () => ({
                            title: "旅行 · 手账已整理",
                            text: "点这里查看",
                            app: "travel",
                            target: { tripId: l.id },
                        }),
                    },
                )
                .then((r) => {
                    r != null &&
                        r.error &&
                        o(r.error.message || String(r.error), "error");
                }),
        D = () =>
            N.run(
                async (i) => {
                    const r = await be(h, f, i);
                    return (
                        p((b) => ({ templates: [...b.templates, r] })),
                        a(l.id, (b) => ({
                            journal: { ...(b.journal || {}), tpl: r.id },
                        })),
                        C(""),
                        r
                    );
                },
                { label: "手账模板" },
            ).then((i) => {
                i != null &&
                    i.error &&
                    o(i.error.message || String(i.error), "error");
            });
    return s.jsxs("div", {
        className: `tv-live tv-jv${qe(M.bg) ? " dark" : ""}`,
        style: { zIndex: 6, background: M.bg, "--jv-bg": M.bg },
        children: [
            s.jsxs("div", {
                className: "tv-livebar",
                children: [
                    s.jsx("button", {
                        className: "tv-press",
                        onClick: n,
                        "aria-label": "返回",
                        style: { display: "flex" },
                        children: s.jsx(ys, { size: 18 }),
                    }),
                    s.jsxs("div", {
                        style: { flex: 1 },
                        children: [
                            s.jsx("div", {
                                className: "ttl",
                                children:
                                    l.title ||
                                    ((T = l.dest) == null ? void 0 : T.name),
                            }),
                            s.jsxs("div", {
                                className: "tv-s",
                                children: ["旅行手账 · ", M.name],
                            }),
                        ],
                    }),
                    s.jsx("button", {
                        className: "tv-chip",
                        onClick: () => g(!0),
                        children: "模板",
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "tv-livebody",
                style: { padding: 0 },
                children: [
                    s.jsx(Ue, { trip: l, tpl: M, name: A, meName: z, char: t }),
                    s.jsxs("div", {
                        style: {
                            padding: "16px 18px calc(var(--sab, 0px) + 28px)",
                        },
                        children: [
                            !S.postcard &&
                                s.jsx("button", {
                                    className: "tv-btn",
                                    onClick: j.busy
                                        ? j.stop
                                        : () => $(!!S.writeMemoryWanted),
                                    children: j.busy
                                        ? s.jsxs(s.Fragment, {
                                              children: [
                                                  s.jsx("span", {
                                                      className: "tv-spin",
                                                  }),
                                                  "整理中 · 停止",
                                              ],
                                          })
                                        : `整理手账 · ${A}写明信片`,
                                }),
                            s.jsx("div", {
                                className: "tv-card",
                                style: { marginTop: 12, padding: "12px 16px" },
                                children: s.jsxs("div", {
                                    className: "tv-row",
                                    children: [
                                        s.jsxs("div", {
                                            children: [
                                                s.jsx("div", {
                                                    style: {
                                                        fontSize: 13,
                                                        fontWeight: 600,
                                                    },
                                                    children: "写入记忆",
                                                }),
                                                s.jsx("div", {
                                                    className: "tv-s",
                                                    style: { marginTop: 2 },
                                                    children:
                                                        (I = S.memoryIds) !=
                                                            null && I.length
                                                            ? `已写入 ${S.memoryIds.length} 条，${A}之后会记得`
                                                            : "这次旅行的记忆库按天接入主线，另整理一篇日记；关闭时仅作为一段独立的旅行保存在这里",
                                                }),
                                            ],
                                        }),
                                        s.jsx(Bs, {
                                            on: !!(
                                                ((d = S.memoryIds) != null &&
                                                    d.length) ||
                                                S.writeMemoryWanted
                                            ),
                                            onChange: (i) => {
                                                var r;
                                                if (!i) {
                                                    ((r = S.memoryIds) !=
                                                        null &&
                                                        r.length &&
                                                        R(),
                                                        a(l.id, (b) => ({
                                                            journal: {
                                                                ...(b.journal ||
                                                                    {}),
                                                                writeMemoryWanted:
                                                                    !1,
                                                            },
                                                        })));
                                                    return;
                                                }
                                                (a(l.id, (b) => ({
                                                    journal: {
                                                        ...(b.journal || {}),
                                                        writeMemoryWanted: !0,
                                                    },
                                                })),
                                                    S.postcard && $(!0));
                                            },
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            s.jsxs(ls, {
                open: x,
                onClose: () => g(!1),
                children: [
                    s.jsxs("div", {
                        className: "tv-row",
                        children: [
                            s.jsx("h3", { children: "手账模板" }),
                            s.jsxs("span", {
                                className: "tv-s",
                                children: [u.length, " 套"],
                            }),
                        ],
                    }),
                    s.jsx("div", {
                        className: "tv-tpls",
                        style: { marginTop: 12 },
                        children: u.map((i) =>
                            s.jsxs(
                                "button",
                                {
                                    className: `tv-tpl${i.id === M.id ? " on" : ""}`,
                                    onClick: () =>
                                        a(l.id, (r) => ({
                                            journal: {
                                                ...(r.journal || {}),
                                                tpl: i.id,
                                            },
                                        })),
                                    children: [
                                        s.jsx(Ve, { t: i }),
                                        s.jsxs("div", {
                                            className: "nm",
                                            children: [
                                                i.name,
                                                s.jsx("small", {
                                                    children:
                                                        i.sub ||
                                                        (i.ai ? "AI 生成" : ""),
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                i.id,
                            ),
                        ),
                    }),
                    s.jsxs("div", {
                        className: "tv-card",
                        style: {
                            marginTop: 12,
                            padding: "12px 14px",
                            boxShadow: "0 0 0 .5px var(--tv-line)",
                        },
                        children: [
                            s.jsx("div", {
                                className: "tv-k",
                                children: "AI 生成 · Direction",
                            }),
                            s.jsx("textarea", {
                                className: "tv-area",
                                style: { marginTop: 8, minHeight: 64 },
                                value: f,
                                onChange: (i) => C(i.target.value),
                                placeholder:
                                    "想要的方向，例如材质、色调、版式与氛围",
                            }),
                            s.jsxs("div", {
                                className: "tv-row",
                                style: { marginTop: 8 },
                                children: [
                                    s.jsx("span", {
                                        className: "tv-s",
                                        children:
                                            "生成后保存为模板，可用于其他旅行",
                                    }),
                                    s.jsx("button", {
                                        className: "tv-chip on",
                                        disabled: !f.trim() && !N.busy,
                                        onClick: N.busy ? N.stop : D,
                                        children: N.busy ? "停止" : "生成",
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Ve({ t: e }) {
    const t = Q[e.titleFont];
    return e.layout === "film"
        ? s.jsxs("div", {
              className: "pv",
              style: { background: e.bg },
              children: [
                  s.jsx("div", {
                      style: { display: "flex", gap: 3, marginTop: 6 },
                      children: [0, 1, 2, 3].map((n) =>
                          s.jsx(
                              "i",
                              {
                                  style: {
                                      flex: 1,
                                      height: 34,
                                      background: "#3a3a3a",
                                      borderRadius: 2,
                                      boxShadow: `0 0 0 2px ${e.bg}`,
                                  },
                              },
                              n,
                          ),
                      ),
                  }),
                  s.jsx("div", {
                      style: {
                          height: 4,
                          width: "60%",
                          background: e.ink,
                          borderRadius: 2,
                          marginTop: 10,
                          opacity: 0.9,
                      },
                  }),
              ],
          })
        : e.layout === "magazine"
          ? s.jsxs("div", {
                className: "pv",
                style: { background: e.bg, fontFamily: t },
                children: [
                    s.jsx("div", {
                        style: { fontSize: 15, lineHeight: 1, color: e.ink },
                        children: "Journal",
                    }),
                    s.jsx("div", {
                        style: {
                            height: 0.5,
                            background: e.ink,
                            margin: "6px 0",
                        },
                    }),
                    s.jsxs("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 4,
                        },
                        children: [
                            s.jsx("i", {
                                style: { height: 34, background: "#d6d6d2" },
                            }),
                            s.jsx("div", {
                                children: [1, 1, 0.7].map((n, h) =>
                                    s.jsx(
                                        "div",
                                        {
                                            style: {
                                                height: 3,
                                                width: `${n * 100}%`,
                                                background: e.ink2,
                                                opacity: 0.5,
                                                marginBottom: 3,
                                            },
                                        },
                                        h,
                                    ),
                                ),
                            }),
                        ],
                    }),
                ],
            })
          : e.layout === "collage"
            ? s.jsxs("div", {
                  className: "pv",
                  style: { background: e.bg },
                  children: [
                      s.jsx("i", {
                          style: {
                              position: "absolute",
                              left: 12,
                              top: 12,
                              width: 42,
                              height: 50,
                              background: e.paper,
                              boxShadow: "0 2px 6px rgba(0,0,0,.15)",
                              transform: "rotate(-6deg)",
                          },
                      }),
                      s.jsx("i", {
                          style: {
                              position: "absolute",
                              left: 44,
                              top: 22,
                              width: 46,
                              height: 54,
                              background: e.paper,
                              boxShadow: "0 2px 6px rgba(0,0,0,.15)",
                              transform: "rotate(5deg)",
                          },
                      }),
                      s.jsx("i", {
                          style: {
                              position: "absolute",
                              left: 58,
                              top: 16,
                              width: 22,
                              height: 8,
                              background: e.accent,
                              opacity: 0.5,
                              transform: "rotate(5deg)",
                          },
                      }),
                  ],
              })
            : s.jsxs("div", {
                  className: "pv",
                  style: { background: e.bg },
                  children: [
                      s.jsx("div", {
                          style: {
                              height: 5,
                              width: "46%",
                              background: e.ink,
                              borderRadius: 2,
                          },
                      }),
                      s.jsxs("div", {
                          style: {
                              display: "grid",
                              gridTemplateColumns: "1.4fr 1fr",
                              gap: 3,
                              marginTop: 8,
                              height: 52,
                          },
                          children: [
                              s.jsx("i", {
                                  style: {
                                      background: "#cfcfcb",
                                      borderRadius: Math.min(4, e.radius),
                                  },
                              }),
                              s.jsx("i", {
                                  style: {
                                      background: "#dadad6",
                                      borderRadius: Math.min(4, e.radius),
                                  },
                              }),
                          ],
                      }),
                  ],
              });
}
function Ye(e, t) {
    return k.useMemo(() => {
        var x, g, f, C;
        const n = (((x = e.plan) == null ? void 0 : x.days) || [])
                .flatMap((j) => j.items)
                .filter((j) => !j.auto && j.status !== "cancelled"),
            h = e.photos || [],
            v =
                ((g = e.transport) == null ? void 0 : g.mode) === "drive"
                    ? ks(e).km
                    : null,
            a = ae(e),
            p = Object.values(e.scenes || {})
                .flat()
                .filter((j) => j.who === "char")
                .sort((j, N) => j.at - N.at),
            c =
                (((f = p[0]) == null ? void 0 : f.text) || "")
                    .split(/\n+/)
                    .find((j) => j.length > 30 && !/^[「“"]/.test(j)) || "",
            o =
                (((C = p[p.length - 1]) == null ? void 0 : C.text) || "")
                    .split(/\n+/)
                    .find((j) => j.length > 30 && !/^[「“"]/.test(j)) || "",
            l = e.souvenirs || [];
        return {
            stops: n,
            photos: h,
            km: v,
            excerpts: a,
            para: c,
            para2: o !== c ? o : "",
            gifts: l,
        };
    }, [e, t]);
}
function Ue({ trip: e, tpl: t, name: n, meName: h, char: v }) {
    var N, S, u, M, A, z, W, R, $, D, T, I, d, i, r, b, E;
    const a = Ye(e, v),
        p = e.journal || {},
        c = {
            background: t.bg,
            color: t.ink,
            fontFamily: Q[t.font],
            padding: "18px 18px 26px",
            "--j-ink2": t.ink2,
            "--j-paper": t.paper,
            "--j-r": `${t.radius}px`,
            position: "relative",
        };
    let o = 0;
    const l = (y, m, w = {}) => {
            var q, Y, is, Z, ss, es;
            const L = o++,
                H = {
                    height: m,
                    borderRadius: t.radius,
                    filter: _e[t.photoFilter] || "none",
                    ...w,
                };
            return y != null && y.ref
                ? s.jsx(ke, { src: y.ref, style: H }, y.id)
                : s.jsx(
                      ts,
                      {
                          cat: "dest",
                          k: e.id,
                          place: `${((q = e.dest) == null ? void 0 : q.name) || ""} ${((Y = e.dest) == null ? void 0 : Y.en) || ""}`,
                          look:
                              ((is = e.dest) == null ? void 0 : is.look) ||
                              hs(
                                  (Z = e.dest) == null ? void 0 : Z.name,
                                  e.title,
                              ),
                          img:
                              L === 0
                                  ? (ss = e.cover) == null
                                      ? void 0
                                      : ss.img
                                  : null,
                          shift:
                              (((es = e.cover) == null ? void 0 : es.shift) ||
                                  0) + L,
                          style: H,
                      },
                      `g${L}`,
                  );
        },
        x = `${P(e.startDate)} — ${P(G(e.startDate, e.days - 1))}`,
        g = (y) =>
            s.jsx("div", {
                style: {
                    fontSize: 9,
                    letterSpacing: ".28em",
                    textTransform: "uppercase",
                    color: t.ink2,
                    fontFamily: Q.sans,
                },
                children: y,
            }),
        f =
            p.postcard &&
            s.jsxs("div", {
                style: {
                    marginTop: 16,
                    padding: 16,
                    background: t.paper,
                    borderRadius: t.radius,
                    transform: `rotate(${t.tilt}deg)`,
                    boxShadow:
                        t.layout === "film"
                            ? "none"
                            : "0 0 0 .5px rgba(0,0,0,.1), 0 8px 20px -14px rgba(0,0,0,.3)",
                    borderTop:
                        t.layout === "film" ? `.5px solid ${t.ink2}` : "none",
                },
                children: [
                    s.jsxs("div", {
                        className: "tv-row",
                        children: [
                            g(
                                `${t.layout === "film" ? "Last frame" : "Postcard"} · from ${n}`,
                            ),
                            s.jsx("span", {
                                style: { color: t.ink },
                                children: s.jsx(as, {
                                    en: (N = e.dest) == null ? void 0 : N.en,
                                    name:
                                        (S = e.dest) == null ? void 0 : S.name,
                                    date: e.startDate,
                                    size: 40,
                                }),
                            }),
                        ],
                    }),
                    s.jsx("div", {
                        style: {
                            fontSize: 13,
                            lineHeight: 1.85,
                            marginTop: 8,
                            color: t.ink2,
                        },
                        children: p.postcard,
                    }),
                ],
            }),
        C =
            a.gifts.length > 0 &&
            s.jsxs("div", {
                style: { marginTop: 16 },
                children: [
                    g("Souvenirs"),
                    a.gifts.map((y) =>
                        s.jsxs(
                            "div",
                            {
                                style: {
                                    padding: "10px 0",
                                    borderBottom: `.5px solid ${t.ink2}33`,
                                    fontSize: 12.5,
                                },
                                children: [
                                    s.jsxs("div", {
                                        className: "tv-row",
                                        children: [
                                            s.jsx("span", { children: y.name }),
                                            s.jsxs("span", {
                                                style: {
                                                    color: t.ink2,
                                                    fontSize: 11,
                                                },
                                                children: [
                                                    y.by === "char"
                                                        ? `${n}买的`
                                                        : "你买的",
                                                    y.for === "her"
                                                        ? " · 送给你"
                                                        : y.for === "char"
                                                          ? ` · 送给${n}`
                                                          : y.for === "both"
                                                            ? " · 一对"
                                                            : "",
                                                ],
                                            }),
                                        ],
                                    }),
                                    y.card &&
                                        s.jsxs("div", {
                                            style: {
                                                marginTop: 4,
                                                color: t.ink2,
                                                fontSize: 12,
                                                lineHeight: 1.7,
                                            },
                                            children: ["附卡：", y.card],
                                        }),
                                ],
                            },
                            y.id,
                        ),
                    ),
                ],
            }),
        j = (y) =>
            s.jsxs(
                "div",
                {
                    children: [
                        g(`${y.time} · ${y.where}`),
                        s.jsx("div", {
                            style: {
                                marginTop: 6,
                                fontSize: 13,
                                lineHeight: 1.6,
                                paddingLeft: 10,
                                boxShadow: `inset 1.5px 0 0 ${t.layout === "film" ? "#5a5a58" : "#c4c4c0"}`,
                                color: t.ink2,
                            },
                            children: y.me,
                        }),
                        s.jsx("div", {
                            style: {
                                marginTop: 4,
                                fontSize: 13,
                                lineHeight: 1.6,
                                paddingLeft: 10,
                                boxShadow: `inset 1.5px 0 0 ${t.ink}`,
                                color: t.ink,
                            },
                            children: y.him,
                        }),
                    ],
                },
                `${y.where}${y.time}`,
            );
    if (t.layout === "film") {
        const y = s.jsx("div", {
                style: {
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0 4px",
                },
                children: Array.from({ length: 12 }, (w, L) =>
                    s.jsx(
                        "i",
                        {
                            style: {
                                width: 6,
                                height: 4,
                                background: "#2c2c2c",
                                borderRadius: 1,
                            },
                        },
                        L,
                    ),
                ),
            }),
            m = [
                ...a.photos,
                ...a.stops
                    .filter((w) => !a.photos.some((L) => L.where === w.title))
                    .map((w) => ({ id: w.id, ref: null, where: w.title })),
            ]
                .concat([{ id: "f0" }, { id: "f1" }, { id: "f2" }])
                .slice(0, Math.max(3, Math.min(6, a.photos.length)));
        return s.jsxs("div", {
            style: c,
            children: [
                g(
                    `Roll 01 · ${((u = e.dest) == null ? void 0 : u.en) || ((M = e.dest) == null ? void 0 : M.name)} · ${String(Math.max(a.photos.length, 1)).padStart(2, "0")} EXP`,
                ),
                s.jsx("div", {
                    style: {
                        fontSize: 26,
                        fontWeight: 300,
                        letterSpacing: ".02em",
                        marginTop: 6,
                        fontFamily: Q[t.titleFont],
                    },
                    children:
                        e.title || ((A = e.dest) == null ? void 0 : A.name),
                }),
                s.jsxs("div", {
                    style: { fontSize: 11.5, color: t.ink2 },
                    className: "tn",
                    children: [
                        x,
                        " · ",
                        a.stops.length,
                        " stops · ",
                        a.photos.length,
                        " photos",
                    ],
                }),
                s.jsxs("div", {
                    style: {
                        marginTop: 14,
                        background: t.paper,
                        padding: "8px 6px",
                        borderRadius: 4,
                    },
                    children: [
                        y,
                        s.jsx("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: "repeat(3,1fr)",
                                gap: 4,
                                margin: "6px 0",
                            },
                            children: m.slice(0, 6).map((w) => l(w, 84)),
                        }),
                        y,
                        s.jsx("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: "repeat(3,1fr)",
                                gap: 4,
                                marginTop: 4,
                                fontSize: 8.5,
                                color: "#8a8a87",
                                letterSpacing: ".1em",
                            },
                            className: "tn",
                            children: m
                                .slice(0, 3)
                                .map((w, L) =>
                                    s.jsxs(
                                        "span",
                                        {
                                            children: [
                                                String(L + 1).padStart(2, "0"),
                                                " · ",
                                                (w.where || "").slice(0, 5),
                                            ],
                                        },
                                        L,
                                    ),
                                ),
                        }),
                    ],
                }),
                s.jsx("div", {
                    style: {
                        marginTop: 18,
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                    },
                    children: a.excerpts.map(j),
                }),
                f,
                C,
            ],
        });
    }
    if (t.layout === "magazine") {
        const y = a.excerpts[0];
        return s.jsxs("div", {
            style: { ...c, fontFamily: Q[t.font] },
            children: [
                s.jsxs("div", {
                    className: "tv-row",
                    children: [
                        g(
                            `Issue ${String(e.startDate).slice(5, 7)} · ${((z = e.dest) == null ? void 0 : z.country) || "Travel"}`,
                        ),
                        g(((W = e.dest) == null ? void 0 : W.en) || ""),
                    ],
                }),
                s.jsx("div", {
                    style: {
                        fontSize: 44,
                        lineHeight: 0.95,
                        marginTop: 12,
                        letterSpacing: "-.02em",
                        fontFamily: Q[t.titleFont],
                    },
                    children: (
                        ((R = e.dest) == null ? void 0 : R.en) ||
                        (($ = e.dest) == null ? void 0 : $.name) ||
                        ""
                    )
                        .toLowerCase()
                        .replace(/^./, (m) => m.toUpperCase()),
                }),
                s.jsxs("div", {
                    style: { fontSize: 13, marginTop: 8, color: t.ink2 },
                    children: [
                        e.title || "",
                        " —— ",
                        (D = e.dest) == null ? void 0 : D.name,
                        e.days,
                        "日",
                    ],
                }),
                s.jsx("div", {
                    style: { height: 0.5, background: t.ink, margin: "14px 0" },
                }),
                s.jsxs("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "1.1fr 1fr",
                        gap: 12,
                    },
                    children: [
                        l(a.photos[0], 168),
                        s.jsx("div", {
                            style: {
                                fontSize: 12,
                                lineHeight: 1.8,
                                color: t.ink2,
                            },
                            children: a.para
                                ? s.jsxs(s.Fragment, {
                                      children: [
                                          s.jsx("span", {
                                              style: {
                                                  float: "left",
                                                  fontSize: 34,
                                                  lineHeight: 0.9,
                                                  margin: "2px 5px 0 0",
                                                  color: t.ink,
                                              },
                                              children: a.para[0],
                                          }),
                                          a.para.slice(1, 120),
                                      ],
                                  })
                                : `${((T = e.dest) == null ? void 0 : T.name) || ""}，${e.days} 天。`,
                        }),
                    ],
                }),
                y &&
                    s.jsxs("div", {
                        style: {
                            margin: "16px 0",
                            padding: "12px 0",
                            borderTop: `.5px solid ${t.ink}33`,
                            borderBottom: `.5px solid ${t.ink}33`,
                            textAlign: "center",
                        },
                        children: [
                            s.jsxs("div", {
                                style: { fontSize: 16, lineHeight: 1.5 },
                                children: ["“", y.him, "”"],
                            }),
                            s.jsx("div", {
                                style: { marginTop: 5 },
                                children: g(`— ${n} · ${y.where} · ${y.time}`),
                            }),
                        ],
                    }),
                s.jsxs("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "1fr 1.1fr",
                        gap: 12,
                    },
                    children: [
                        s.jsx("div", {
                            style: {
                                fontSize: 12,
                                lineHeight: 1.8,
                                color: t.ink2,
                            },
                            children: (a.para2 || p.postcard || "").slice(
                                0,
                                110,
                            ),
                        }),
                        l(a.photos[1], 124),
                    ],
                }),
                f,
                C,
                s.jsxs("div", {
                    className: "tv-row",
                    style: { marginTop: 16 },
                    children: [g("P. 01"), g("LiToT Travel")],
                }),
            ],
        });
    }
    return t.layout === "collage"
        ? s.jsxs("div", {
              style: c,
              children: [
                  g(
                      `Journal · ${((I = e.dest) == null ? void 0 : I.en) || ((d = e.dest) == null ? void 0 : d.name)} · ${x}`,
                  ),
                  s.jsx("div", {
                      style: {
                          fontSize: 26,
                          fontWeight: 600,
                          marginTop: 6,
                          fontFamily: Q[t.titleFont],
                      },
                      children:
                          e.title || ((i = e.dest) == null ? void 0 : i.name),
                  }),
                  s.jsx("div", {
                      style: {
                          position: "relative",
                          height: 250,
                          marginTop: 14,
                      },
                      children: [0, 1, 2].map((y) =>
                          s.jsxs(
                              "div",
                              {
                                  style: {
                                      position: "absolute",
                                      left: ["2%", "38%", "16%"][y],
                                      top: [0, 20, 120][y],
                                      width: "52%",
                                      padding: 8,
                                      paddingBottom: 22,
                                      background: t.paper,
                                      boxShadow:
                                          "0 4px 14px -6px rgba(0,0,0,.3)",
                                      transform: `rotate(${[-4, 5, -1][y] + t.tilt}deg)`,
                                  },
                                  children: [
                                      l(a.photos[y], 100, {
                                          borderRadius: Math.min(t.radius, 4),
                                      }),
                                      t.decor === "tape" &&
                                          s.jsx("i", {
                                              style: {
                                                  position: "absolute",
                                                  top: -7,
                                                  left: "35%",
                                                  width: 50,
                                                  height: 14,
                                                  background: t.accent,
                                                  opacity: 0.45,
                                              },
                                          }),
                                  ],
                              },
                              y,
                          ),
                      ),
                  }),
                  s.jsx("div", {
                      style: {
                          marginTop: 6,
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                      },
                      children: a.excerpts.map(j),
                  }),
                  f,
                  C,
              ],
          })
        : s.jsxs("div", {
              style: c,
              children: [
                  g(
                      `Journal · ${((r = e.dest) == null ? void 0 : r.en) || ((b = e.dest) == null ? void 0 : b.name)} · ${x}`,
                  ),
                  s.jsx("div", {
                      style: {
                          fontSize: 26,
                          fontWeight: 600,
                          marginTop: 6,
                          fontFamily: Q[t.titleFont],
                      },
                      children:
                          e.title || ((E = e.dest) == null ? void 0 : E.name),
                  }),
                  s.jsx("div", {
                      className: "tv-row",
                      style: { marginTop: 12 },
                      children: [
                          [e.days, "Days"],
                          [a.stops.length, "Stops"],
                          [a.photos.length, "Photos"],
                          ...(a.km != null ? [[a.km, "Km"]] : []),
                      ].map(([y, m]) =>
                          s.jsxs(
                              "div",
                              {
                                  children: [
                                      s.jsx("div", {
                                          className: "tn",
                                          style: {
                                              fontSize: 18,
                                              fontWeight: 600,
                                          },
                                          children: y,
                                      }),
                                      g(m),
                                  ],
                              },
                              m,
                          ),
                      ),
                  }),
                  s.jsxs("div", {
                      style: {
                          display: "grid",
                          gridTemplateColumns: "1.4fr 1fr",
                          gridTemplateRows: "70px 70px",
                          gap: 6,
                          marginTop: 14,
                      },
                      children: [
                          l(a.photos[0], "100%", { gridRow: "span 2" }),
                          l(a.photos[1], "100%"),
                          l(a.photos[2], "100%"),
                      ],
                  }),
                  f,
                  a.excerpts.length > 0 &&
                      s.jsx("div", {
                          style: {
                              marginTop: 16,
                              padding: "4px 14px",
                              background: t.paper,
                              borderRadius: t.radius,
                              boxShadow: "0 0 0 .5px rgba(0,0,0,.1)",
                          },
                          children: a.excerpts.map((y) =>
                              s.jsxs(
                                  "div",
                                  {
                                      className: "tv-dlg",
                                      children: [
                                          s.jsxs("div", {
                                              className: "where",
                                              children: [
                                                  y.where,
                                                  s.jsxs("small", {
                                                      className: "tn",
                                                      children: [
                                                          "DAY ",
                                                          y.day,
                                                          " · ",
                                                          y.time,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          s.jsxs("div", {
                                              children: [
                                                  s.jsxs("div", {
                                                      className: "tv-say mine",
                                                      children: [
                                                          s.jsx("i", {
                                                              children: h.slice(
                                                                  0,
                                                                  1,
                                                              ),
                                                          }),
                                                          y.me,
                                                      ],
                                                  }),
                                                  s.jsxs("div", {
                                                      className: "tv-say his",
                                                      children: [
                                                          s.jsx("i", {
                                                              children: n.slice(
                                                                  0,
                                                                  1,
                                                              ),
                                                          }),
                                                          y.him,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  },
                                  `${y.where}${y.time}`,
                              ),
                          ),
                      }),
                  C,
              ],
          });
}
const Ns = ["draft", "invited", "planning", "ready", "ongoing"];
function ct({ onBack: e, onOpenChat: t, launch: n }) {
    const { state: h, tv: v, update: a, putTrip: p } = O(),
        c = h.characters || [],
        [o, l] = k.useState(() => {
            var r;
            return (
                (n == null ? void 0 : n.charId) ||
                v.charId ||
                h.activeCharId ||
                ((r = c[0]) == null ? void 0 : r.id) ||
                null
            );
        }),
        x = c.find((r) => r.id === o) || c[0] || null,
        [g, f] = k.useState("home"),
        [C, j] = k.useState(null),
        [N, S] = k.useState(null),
        [u, M] = k.useState(!1),
        [A, z] = k.useState(!1),
        [W, R] = k.useState(null);
    k.useEffect(() => {
        if (!(n != null && n.tripId)) return;
        const r = v.trips.find((b) => b.id === n.tripId);
        r && (l(r.charId), j(r.id), f("plan"), R(n.live ? ne(r) : null));
    }, [n == null ? void 0 : n.at]);
    const $ = k.useMemo(
            () =>
                v.trips
                    .filter((r) => r.charId === (x == null ? void 0 : x.id))
                    .sort((r, b) => b.createdAt - r.createdAt),
            [v.trips, x == null ? void 0 : x.id],
        ),
        D =
            $.find((r) => r.status === "ongoing") ||
            $.filter((r) => Ns.includes(r.status)).sort((r, b) =>
                String(r.startDate).localeCompare(String(b.startDate)),
            )[0] ||
            null,
        T = $.filter((r) => r.status === "done"),
        I = C ? $.find((r) => r.id === C) : null,
        d = (r) => {
            (l(r), a(() => ({ charId: r })), j(null));
        },
        i = (r) => {
            (j(null), S(null), r === "plan" && D && j(D.id), f(r));
        };
    return x
        ? s.jsxs("div", {
              className: "tv",
              children: [
                  s.jsxs("div", {
                      className: "tv-top",
                      children: [
                          s.jsx("button", {
                              className: "tv-round tv-press",
                              onClick: e,
                              "aria-label": "返回",
                              children: s.jsx(ys, {}),
                          }),
                          s.jsx("span", { style: { flex: 1 } }),
                          s.jsx("button", {
                              className: "tv-round tv-press",
                              style: { marginRight: 10 },
                              onClick: () => z(!0),
                              "aria-label": "旅行设置",
                              children: s.jsxs("svg", {
                                  width: "17",
                                  height: "17",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "1.5",
                                  strokeLinecap: "round",
                                  children: [
                                      s.jsx("path", {
                                          d: "M4 7h10M18 7h2M4 17h4M12 17h8",
                                      }),
                                      s.jsx("circle", {
                                          cx: "16",
                                          cy: "7",
                                          r: "2",
                                      }),
                                      s.jsx("circle", {
                                          cx: "10",
                                          cy: "17",
                                          r: "2",
                                      }),
                                  ],
                              }),
                          }),
                          s.jsxs("button", {
                              className: "tv-press",
                              onClick: () => M(!0),
                              "aria-label": "切换同行者",
                              style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 8,
                              },
                              children: [
                                  s.jsx("span", {
                                      className: "tv-s",
                                      children: J(x),
                                  }),
                                  s.jsxs("span", {
                                      className: "tv-avs",
                                      children: [
                                          s.jsx(V, { char: x }),
                                          s.jsx(V, { me: h.me }),
                                      ],
                                  }),
                              ],
                          }),
                      ],
                  }),
                  g === "home" &&
                      s.jsx(Ke, {
                          state: h,
                          char: x,
                          current: D,
                          done: T,
                          trips: $,
                          putTrip: p,
                          onOpen: (r) => {
                              (j(r.id), f("plan"));
                          },
                          onNew: () => f("new"),
                          onJournal: (r) => {
                              (S(r.id), f("journal"));
                          },
                      }),
                  g === "plan" &&
                      (I
                          ? s.jsx(
                                De,
                                {
                                    trip: I,
                                    char: x,
                                    liveAt: W,
                                    onOpenChat: t,
                                    onJournal: () => {
                                        (S(I.id), f("journal"));
                                    },
                                    onDeleted: () => {
                                        (j(null), f("home"));
                                    },
                                },
                                I.id,
                            )
                          : s.jsx(Ze, {
                                trips: $,
                                onOpen: (r) => j(r.id),
                                onNew: () => f("new"),
                            })),
                  g === "new" &&
                      s.jsx(we, {
                          char: x,
                          onDone: (r, b) => {
                              (j(r), f("plan"), b && (t == null || t(x.id)));
                          },
                          onCancel: () => f("home"),
                      }),
                  g === "journal" &&
                      (N
                          ? s.jsx(Qe, {
                                tripId: N,
                                char: x,
                                onBack: () => S(null),
                            })
                          : s.jsx(Je, {
                                trips: T,
                                char: x,
                                onOpen: (r) => S(r.id),
                            })),
                  g === "passport" &&
                      s.jsx(st, { trips: $, char: x, me: h.me }),
                  s.jsx(Te, { tab: g, onTab: i }),
                  s.jsx(et, { open: A, onClose: () => z(!1) }),
                  s.jsx(Ge, {
                      open: u,
                      chars: c,
                      current: x,
                      me: h.me,
                      trips: v.trips,
                      onClose: () => M(!1),
                      onPick: (r) => {
                          (d(r), M(!1));
                      },
                  }),
              ],
          })
        : s.jsxs("div", {
              className: "tv",
              children: [
                  s.jsx("div", {
                      className: "tv-top",
                      children: s.jsx("button", {
                          className: "tv-round tv-press",
                          onClick: e,
                          "aria-label": "返回",
                          children: s.jsx(ys, {}),
                      }),
                  }),
                  s.jsxs("div", {
                      className: "tv-empty-full",
                      children: [
                          s.jsx("span", {
                              className: "tv-empty-ic",
                              children: s.jsx("svg", {
                                  width: "26",
                                  height: "26",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "1.4",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round",
                                  children: s.jsx("path", {
                                      d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
                                  }),
                              }),
                          }),
                          s.jsx("b", { children: "还没有可以同行的人" }),
                          s.jsx("span", {
                              children:
                                  "在联系人中添加角色后，即可规划一次旅行。",
                          }),
                      ],
                  }),
              ],
          });
}
const zs = 8;
function Ge({
    open: e,
    chars: t,
    current: n,
    me: h,
    trips: v,
    onClose: a,
    onPick: p,
}) {
    const [c, o] = k.useState(!1);
    k.useEffect(() => {
        e || o(!1);
    }, [e]);
    const l = k.useMemo(
            () => t.filter((j) => j.id !== (n == null ? void 0 : n.id)),
            [t, n],
        ),
        x = c ? l : l.slice(0, zs),
        g = (j) => (v || []).filter((N) => N.charId === j.id),
        f = (j) => g(j).some((N) => Ns.includes(N.status)),
        C = (j) => {
            const N = g(j);
            if (N.some((u) => u.status === "ongoing")) return "旅途中";
            if (N.some((u) => Ns.includes(u.status))) return "有安排中的旅行";
            const S = N.filter((u) => u.status === "done").length;
            return S ? `已同行 ${S} 次` : "尚未一起旅行";
        };
    return s.jsx(le, {
        open: e,
        onClose: a,
        noHead: !0,
        maxWidth: 344,
        children: s.jsxs("div", {
            className: "tvp",
            children: [
                s.jsxs("div", {
                    className: "tvp-head",
                    children: [
                        s.jsxs("div", {
                            children: [
                                s.jsxs("div", {
                                    className: "tvp-k",
                                    children: [
                                        "Companion · ",
                                        s.jsx("span", {
                                            className: "tn",
                                            children: t.length,
                                        }),
                                    ],
                                }),
                                s.jsx("div", {
                                    className: "tvp-title",
                                    children: "与谁同行",
                                }),
                            ],
                        }),
                        s.jsx("button", {
                            type: "button",
                            className: "tvp-x",
                            onClick: a,
                            "aria-label": "关闭",
                            children: s.jsx("svg", {
                                width: "13",
                                height: "13",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                children: s.jsx("path", {
                                    d: "M6 6l12 12M18 6 6 18",
                                }),
                            }),
                        }),
                    ],
                }),
                n &&
                    s.jsxs("div", {
                        className: "tvp-cur",
                        children: [
                            s.jsxs("span", {
                                className: "tvp-pair",
                                children: [
                                    s.jsx(V, { char: n }),
                                    s.jsx(V, { me: h }),
                                ],
                            }),
                            s.jsxs("span", {
                                className: "tvp-cur-t",
                                children: [
                                    s.jsx("b", { children: J(n) }),
                                    s.jsx("small", { children: C(n) }),
                                ],
                            }),
                            s.jsx("span", {
                                className: "tvp-tag",
                                children: "当前",
                            }),
                        ],
                    }),
                l.length > 0 &&
                    s.jsxs(s.Fragment, {
                        children: [
                            s.jsxs("div", {
                                className: "tvp-sec",
                                children: [
                                    s.jsx("span", { children: "切换同行者" }),
                                    s.jsx("span", {
                                        className: "tn",
                                        children: l.length,
                                    }),
                                ],
                            }),
                            s.jsx("div", {
                                className: `tvp-grid${c ? " all" : ""}`,
                                children: x.map((j) =>
                                    s.jsxs(
                                        "button",
                                        {
                                            type: "button",
                                            className: "tvp-cell",
                                            onClick: () => p(j.id),
                                            title: C(j),
                                            children: [
                                                s.jsx("span", {
                                                    className: `tvp-ava${f(j) ? " busy" : ""}`,
                                                    children: s.jsx(V, {
                                                        char: j,
                                                    }),
                                                }),
                                                s.jsx("span", {
                                                    className: "tvp-name",
                                                    children: J(j),
                                                }),
                                            ],
                                        },
                                        j.id,
                                    ),
                                ),
                            }),
                            l.length > zs &&
                                s.jsx("button", {
                                    type: "button",
                                    className: "tvp-more",
                                    onClick: () => o((j) => !j),
                                    children: c
                                        ? "收起"
                                        : s.jsxs(s.Fragment, {
                                              children: [
                                                  "展开全部 ",
                                                  s.jsxs("span", {
                                                      className: "tn",
                                                      children: [
                                                          "· ",
                                                          l.length,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                }),
                        ],
                    }),
                s.jsx("p", {
                    className: "tvp-foot",
                    children:
                        "每位同行者拥有各自的旅行记录。黑点表示有安排中的旅行。",
                }),
            ],
        }),
    });
}
function Ke({
    state: e,
    char: t,
    current: n,
    done: h,
    trips: v,
    putTrip: a,
    onOpen: p,
    onNew: c,
    onJournal: o,
}) {
    var N, S, u, M, A, z, W, R, $, D, T, I;
    const l = n ? U(n) : null,
        x = n ? Ts(n) : null,
        g = new Date().getFullYear(),
        f = n
            ? n.status === "ongoing"
                ? `旅途中 · 第 ${x.day} 天`
                : n.status === "invited"
                  ? "邀请已发送，等待回应"
                  : n.status === "declined"
                    ? "邀请未被接受"
                    : n.timeMode === "virtual"
                      ? "准备就绪，可随时出发"
                      : l > 0
                        ? null
                        : "今天出发"
            : "还没有安排中的旅行",
        C = n
            ? (((N = n.plan) == null ? void 0 : N.days) || [])
                  .flatMap((d) => d.items)
                  .filter(
                      (d) =>
                          !d.auto &&
                          d.status !== "cancelled" &&
                          d.kind === "sight",
                  )
                  .slice(0, 4)
            : [],
        j = v.flatMap((d) => d.stamps || []);
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [
            s.jsx("div", {
                className: "tv-row",
                children: s.jsxs("span", {
                    className: "tv-k",
                    children: ["Travel · ", g],
                }),
            }),
            s.jsx("div", { className: "tv-h", children: "旅行" }),
            s.jsx("div", {
                className: "tv-s",
                children:
                    f ||
                    s.jsxs(s.Fragment, {
                        children: [
                            "距离下一次出发还有 ",
                            s.jsx("b", { className: "tn", children: l }),
                            " 天",
                        ],
                    }),
            }),
            n
                ? s.jsxs("div", {
                      className: "tv-card",
                      style: { marginTop: 16, overflow: "hidden" },
                      children: [
                          s.jsx(ts, {
                              cat: "dest",
                              k: n.id,
                              place: `${((S = n.dest) == null ? void 0 : S.name) || ""} ${((u = n.dest) == null ? void 0 : u.en) || ""}`,
                              look:
                                  ((M = n.dest) == null ? void 0 : M.look) ||
                                  hs(
                                      (A = n.dest) == null ? void 0 : A.name,
                                      n.title,
                                  ),
                              img: (z = n.cover) == null ? void 0 : z.img,
                              shift: (W = n.cover) == null ? void 0 : W.shift,
                              editable: !0,
                              auto: ["ready", "ongoing", "done"].includes(
                                  n.status,
                              ),
                              desc: `${((R = n.dest) == null ? void 0 : R.name) || ""}${($ = n.dest) != null && $.country ? `（${n.dest.country}）` : ""}最有代表性的风景，旅行封面`,
                              style: { height: 168 },
                              onChange: (d) =>
                                  a(n.id, (i) => ({
                                      cover: { ...(i.cover || {}), ...d },
                                  })),
                          }),
                          s.jsxs("div", {
                              style: {
                                  position: "relative",
                                  zIndex: 1,
                                  marginTop: -168,
                                  height: 168,
                                  padding: 14,
                                  color: "#fff",
                                  display: "flex",
                                  flexDirection: "column",
                                  justifyContent: "space-between",
                                  pointerEvents: "none",
                                  background:
                                      "linear-gradient(to top, rgba(0,0,0,.42), rgba(0,0,0,0) 58%)",
                              },
                              children: [
                                  s.jsx("span", {
                                      className: "tv-chip",
                                      style: {
                                          color: "#fff",
                                          boxShadow:
                                              "inset 0 0 0 .5px rgba(255,255,255,.6)",
                                          alignSelf: "flex-start",
                                      },
                                      children:
                                          n.status === "ongoing"
                                              ? `DAY ${x.day}`
                                              : n.timeMode === "virtual"
                                                ? "READY"
                                                : `D-${Math.max(0, l)} · ${P(n.startDate)}`,
                                  }),
                                  s.jsxs("div", {
                                      children: [
                                          s.jsx("div", {
                                              style: {
                                                  fontSize: 10,
                                                  letterSpacing: ".24em",
                                                  opacity: 0.85,
                                              },
                                              children: [
                                                  (D = n.dest) == null
                                                      ? void 0
                                                      : D.en,
                                                  (T = n.dest) == null
                                                      ? void 0
                                                      : T.name,
                                              ]
                                                  .filter(Boolean)
                                                  .join(" · "),
                                          }),
                                          s.jsx("div", {
                                              style: {
                                                  fontSize: 21,
                                                  fontWeight: 600,
                                                  marginTop: 4,
                                                  lineHeight: 1.25,
                                              },
                                              children:
                                                  n.title ||
                                                  ((I = n.dest) == null
                                                      ? void 0
                                                      : I.name) ||
                                                  "未命名的旅行",
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          s.jsxs("div", {
                              style: { padding: "12px 16px 16px" },
                              children: [
                                  s.jsxs("div", {
                                      className: "tv-row",
                                      children: [
                                          s.jsxs("span", {
                                              className: "tv-s",
                                              children: [
                                                  n.days,
                                                  " 天 ",
                                                  Math.max(0, n.days - 1),
                                                  " 晚",
                                                  C.length
                                                      ? ` · ${C.length} 站`
                                                      : "",
                                              ],
                                          }),
                                          s.jsxs("span", {
                                              className: "tv-avs",
                                              children: [
                                                  s.jsx(V, { char: t }),
                                                  s.jsx(V, { me: e.me }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  C.length > 0 &&
                                      s.jsx("div", {
                                          className: "tv-route",
                                          children: C.map((d) =>
                                              s.jsxs(
                                                  "div",
                                                  {
                                                      className: `st${d.status === "done" ? " done" : ""}`,
                                                      children: [
                                                          s.jsx("i", {}),
                                                          (
                                                              d.place || d.title
                                                          ).slice(0, 6),
                                                      ],
                                                  },
                                                  d.id,
                                              ),
                                          ),
                                      }),
                                  s.jsx("button", {
                                      className: "tv-btn",
                                      style: { marginTop: 16 },
                                      onClick: () => p(n),
                                      children:
                                          n.status === "ongoing"
                                              ? "进入今日行程"
                                              : "查看行程",
                                  }),
                              ],
                          }),
                      ],
                  })
                : s.jsxs("div", {
                      className: "tv-card",
                      style: {
                          marginTop: 16,
                          padding: "26px 18px",
                          textAlign: "center",
                      },
                      children: [
                          s.jsxs("div", {
                              style: { fontSize: 14, fontWeight: 600 },
                              children: ["与", J(t), "的第一次旅行"],
                          }),
                          s.jsx("div", {
                              className: "tv-s",
                              style: { marginTop: 6, lineHeight: 1.7 },
                              children:
                                  "选择目的地与日期，向他发出邀请。行程、住宿与出行由你们共同决定。",
                          }),
                          s.jsx("button", {
                              className: "tv-btn",
                              style: { marginTop: 16 },
                              onClick: c,
                              children: "发起旅行",
                          }),
                      ],
                  }),
            s.jsxs("div", {
                className: "tv-label",
                children: [
                    s.jsx("b", { children: "护照" }),
                    s.jsxs("span", {
                        className: "tv-k",
                        children: [j.length, " stamps"],
                    }),
                ],
            }),
            s.jsxs("div", {
                style: {
                    display: "flex",
                    gap: 12,
                    overflowX: "auto",
                    padding: "4px 2px 6px",
                },
                children: [
                    j
                        .slice(-6)
                        .map((d, i) =>
                            s.jsx(
                                as,
                                { en: d.en, name: d.name, date: d.date },
                                i,
                            ),
                        ),
                    s.jsx(as, { empty: !0 }),
                ],
            }),
            h.length > 0 &&
                s.jsxs(s.Fragment, {
                    children: [
                        s.jsxs("div", {
                            className: "tv-label",
                            children: [
                                s.jsx("b", { children: "去过的地方" }),
                                s.jsxs("span", {
                                    className: "tv-k",
                                    children: [h.length, " trips"],
                                }),
                            ],
                        }),
                        s.jsx("div", {
                            className: "tv-card",
                            style: { padding: "2px 14px" },
                            children: h.map((d) => {
                                var i, r;
                                return s.jsxs(
                                    "button",
                                    {
                                        className: "tv-seg",
                                        onClick: () => o(d),
                                        children: [
                                            s.jsx("span", {
                                                className: "tm tn",
                                                children: P(d.startDate),
                                            }),
                                            s.jsxs("div", {
                                                children: [
                                                    s.jsx("div", {
                                                        className: "ti",
                                                        children:
                                                            d.title ||
                                                            ((i = d.dest) ==
                                                            null
                                                                ? void 0
                                                                : i.name),
                                                    }),
                                                    s.jsxs("div", {
                                                        className: "ty",
                                                        children: [
                                                            (r = d.dest) == null
                                                                ? void 0
                                                                : r.name,
                                                            " · ",
                                                            d.days,
                                                            " 天",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            s.jsx("span", {
                                                className: "go",
                                                children: "手账 ›",
                                            }),
                                        ],
                                    },
                                    d.id,
                                );
                            }),
                        }),
                    ],
                }),
        ],
    });
}
const Xe = {
    draft: "草稿",
    invited: "等待回应",
    declined: "未接受",
    planning: "规划中",
    ready: "已出票",
    ongoing: "进行中",
    done: "已结束",
};
function Ze({ trips: e, onOpen: t, onNew: n }) {
    return e.length
        ? s.jsxs("div", {
              className: "tv-scroll",
              children: [
                  s.jsx("div", { className: "tv-k", children: "Plans" }),
                  s.jsx("div", { className: "tv-h", children: "行程" }),
                  s.jsx("div", {
                      className: "tv-card",
                      style: { padding: "2px 14px", marginTop: 14 },
                      children: e.map((h) => {
                          var v, a;
                          return s.jsxs(
                              "button",
                              {
                                  className: "tv-seg",
                                  onClick: () => t(h),
                                  children: [
                                      s.jsx("span", {
                                          className: "tm tn",
                                          children: P(h.startDate),
                                      }),
                                      s.jsxs("div", {
                                          children: [
                                              s.jsx("div", {
                                                  className: "ti",
                                                  children:
                                                      h.title ||
                                                      ((v = h.dest) == null
                                                          ? void 0
                                                          : v.name) ||
                                                      "未命名的旅行",
                                              }),
                                              s.jsxs("div", {
                                                  className: "ty",
                                                  children: [
                                                      (a = h.dest) == null
                                                          ? void 0
                                                          : a.name,
                                                      " · ",
                                                      h.days,
                                                      " 天 · ",
                                                      P(h.startDate),
                                                      " — ",
                                                      P(
                                                          G(
                                                              h.startDate,
                                                              h.days - 1,
                                                          ),
                                                      ),
                                                  ],
                                              }),
                                          ],
                                      }),
                                      s.jsxs("span", {
                                          className: "go",
                                          children: [Xe[h.status] || "", " ›"],
                                      }),
                                  ],
                              },
                              h.id,
                          );
                      }),
                  }),
              ],
          })
        : s.jsxs("div", {
              className: "tv-scroll",
              children: [
                  s.jsx("div", { className: "tv-k", children: "Plans" }),
                  s.jsx("div", { className: "tv-h", children: "行程" }),
                  s.jsxs("div", {
                      className: "tv-empty",
                      children: [
                          "还没有行程。",
                          s.jsx("br", {}),
                          s.jsx("button", {
                              className: "tv-chip on",
                              style: { marginTop: 14 },
                              onClick: n,
                              children: "发起旅行",
                          }),
                      ],
                  }),
              ],
          });
}
function st({ trips: e, char: t, me: n }) {
    const h = e.flatMap((a) =>
            (a.stamps || []).map((p) => {
                var c;
                return {
                    ...p,
                    trip: a.title || ((c = a.dest) == null ? void 0 : c.name),
                };
            }),
        ),
        v = new Set(h.map((a) => a.name));
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [
            s.jsx("div", { className: "tv-k", children: "Passport" }),
            s.jsx("div", { className: "tv-h", children: "护照" }),
            s.jsxs("div", {
                className: "tv-s",
                children: [
                    "与",
                    J(t),
                    "到访 ",
                    s.jsx("b", { className: "tn", children: v.size }),
                    " 座城市 · ",
                    X(n) === "我" ? "" : X(n),
                ],
            }),
            s.jsxs("div", {
                className: "tv-card",
                style: { marginTop: 16, padding: 18 },
                children: [
                    s.jsxs("div", {
                        className: "tv-row",
                        children: [
                            s.jsx("span", {
                                className: "tv-k",
                                children: "Stamps",
                            }),
                            s.jsx("span", {
                                className: "tv-k tn",
                                children: h.length,
                            }),
                        ],
                    }),
                    s.jsxs("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(4, 1fr)",
                            gap: 14,
                            marginTop: 16,
                            justifyItems: "center",
                        },
                        children: [
                            h.map((a, p) =>
                                s.jsx(
                                    as,
                                    { en: a.en, name: a.name, date: a.date },
                                    p,
                                ),
                            ),
                            s.jsx(as, { empty: !0 }),
                        ],
                    }),
                    !h.length &&
                        s.jsx("div", {
                            className: "tv-s",
                            style: { marginTop: 14, lineHeight: 1.7 },
                            children:
                                "抵达一座城市后，在旅途现场选择「盖章」，印章将留在这里。",
                        }),
                ],
            }),
        ],
    });
}
function et({ open: e, onClose: t }) {
    const { state: n, update: h } = O(),
        v = As(n),
        a = ie(n, "travel"),
        p = (l) => h((x) => ({ prefs: { ...re, ...(x.prefs || {}), ...l } })),
        [c, o] = k.useState(v.imageStyleText);
    return (
        k.useEffect(() => {
            e && o(As(n).imageStyleText);
        }, [e]),
        s.jsxs(ls, {
            open: e,
            onClose: t,
            children: [
                s.jsx("h3", { children: "旅行设置" }),
                s.jsx("div", {
                    className: "tv-k",
                    style: { marginTop: 16 },
                    children: "生图",
                }),
                s.jsxs("div", {
                    className: "tv-card",
                    style: {
                        marginTop: 6,
                        padding: "2px 14px",
                        boxShadow: "0 0 0 .5px var(--tv-line)",
                    },
                    children: [
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsx("span", { children: "旅行生图" }),
                                s.jsx("span", {
                                    className: "tv-s",
                                    children: a
                                        ? "已开启"
                                        : "未开启（设置 → 生图 → 旅行）",
                                }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "tv-field",
                            children: [
                                s.jsxs("span", {
                                    style: {
                                        color: "var(--tv-ink)",
                                        flex: 1,
                                        minWidth: 0,
                                    },
                                    children: [
                                        "默认生成图片",
                                        s.jsx("div", {
                                            className: "tv-s",
                                            style: { marginTop: 2 },
                                            children:
                                                "出票后为行程封面与预订的住宿生成图片；其余图片可在图片上手动生成",
                                        }),
                                    ],
                                }),
                                s.jsx(Bs, {
                                    on: v.imageAuto,
                                    onChange: (l) => p({ imageAuto: l }),
                                }),
                            ],
                        }),
                    ],
                }),
                s.jsx("div", {
                    className: "tv-k",
                    style: { marginTop: 16 },
                    children: "画面风格",
                }),
                s.jsx("div", {
                    className: "tv-card",
                    style: {
                        marginTop: 6,
                        padding: "2px 12px",
                        boxShadow: "0 0 0 .5px var(--tv-line)",
                    },
                    children: de.map(([l, x, g]) =>
                        s.jsxs(
                            "button",
                            {
                                className: "tv-seg",
                                style: { gridTemplateColumns: "1fr auto" },
                                onClick: () => p({ imageStyle: l }),
                                children: [
                                    s.jsxs("div", {
                                        children: [
                                            s.jsx("div", {
                                                className: "ti",
                                                children: x,
                                            }),
                                            s.jsx("div", {
                                                className: "ty",
                                                style: {
                                                    letterSpacing: 0,
                                                    lineHeight: 1.5,
                                                },
                                                children:
                                                    l === "custom"
                                                        ? "填写你想要的画面风格"
                                                        : g,
                                            }),
                                        ],
                                    }),
                                    s.jsx("span", {
                                        className: `tv-radio${v.imageStyle === l ? " on" : ""}`,
                                    }),
                                ],
                            },
                            l,
                        ),
                    ),
                }),
                v.imageStyle === "custom" &&
                    s.jsx("textarea", {
                        className: "tv-area",
                        style: { marginTop: 8 },
                        value: c,
                        maxLength: 200,
                        onChange: (l) => o(l.target.value),
                        onBlur: () => p({ imageStyleText: c.trim() }),
                        placeholder: "例如胶片相机、色调、颗粒、光线与构图",
                    }),
                s.jsx("div", {
                    className: "tv-s",
                    style: { marginTop: 8, lineHeight: 1.7 },
                    children:
                        "风格用于旅行中生成的所有图片，包括旅途现场的照片。已生成的图片不会改变，可在图片上选择「重新生成」。",
                }),
                s.jsx("button", {
                    className: "tv-btn",
                    style: { marginTop: 14 },
                    onClick: () => {
                        (v.imageStyle === "custom" &&
                            p({ imageStyleText: c.trim() }),
                            t());
                    },
                    children: "完成",
                }),
            ],
        })
    );
}
export { ct as default };
