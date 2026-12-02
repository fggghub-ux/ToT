import { j as e, r as f, R as fs } from "./vendor-react-95fb27ea.js";
import {
    ge as Zt,
    gf as Ne,
    gg as Yt,
    gh as H,
    gi as Un,
    gj as Jt,
    gk as Vt,
    gl as Qt,
    f as Z,
    gm as _s,
    gn as ea,
    go as sa,
    aF as $e,
    cz as na,
    cg as Ds,
    dy as ta,
    gp as Kn,
    gq as qn,
    gr as aa,
    gs as Fs,
    gt as ra,
    cf as gn,
    gu as Gn,
    gv as Zn,
    o as Bs,
    gw as ns,
    gx as We,
    gy as ca,
    gz as Yn,
    gA as ia,
    gB as la,
    bE as Hs,
    gC as ts,
    gD as Ws,
    gE as oa,
    gF as da,
    gG as Jn,
    gH as Vn,
    gI as Qn,
    bA as js,
    bB as ps,
    gJ as et,
    gK as ma,
    gL as Us,
    bz as Ks,
    by as qs,
    bx as Gs,
    dx as Zs,
    bw as Ys,
    gM as Js,
    gN as ha,
    gO as ua,
    gP as xa,
    gQ as fa,
    d6 as ja,
    gR as ne,
    gS as pa,
    gT as ga,
    gU as Qe,
    gV as as,
    gW as ba,
    gX as ka,
    gY as st,
    gZ as Ts,
    g_ as Na,
    g$ as ya,
    h0 as nt,
    h1 as va,
    h2 as wa,
    h3 as Rs,
    h4 as $a,
    h5 as Sa,
    h6 as Ca,
    h7 as Xa,
    h8 as Pa,
    h9 as J,
    ha as bn,
    hb as Ma,
    hc as tt,
    u as Vs,
    hd as Ta,
    l as at,
    c6 as Ra,
    he as qe,
    a as Ea,
    hf as za,
    hg as La,
    a0 as Aa,
    hh as rt,
    hi as Ia,
    hj as Oa,
    hk as _a,
    hl as rs,
    hm as te,
    hn as $s,
    ho as Ss,
    hp as kn,
    hq as Nn,
    hr as Da,
    hs as Fa,
    ht as Ba,
    hu as ct,
    hv as Ha,
    hw as Wa,
    hx as Ua,
    hy as cs,
    hz as de,
    hA as is,
    hB as Ka,
    hC as gs,
    hD as me,
    hE as se,
    hF as qa,
    hG as Es,
    hH as it,
    hI as ls,
    hJ as Ga,
    hK as _e,
    hL as yn,
    hM as lt,
    hN as Za,
    hO as Ya,
    hP as ot,
    hQ as dt,
    hR as Ja,
    hS as Va,
    hT as Qa,
    hU as er,
    hV as vn,
    hW as sr,
    hX as nr,
    hY as tr,
} from "./app-8da4ef6d.js";
import {
    a7 as pe,
    dq as Qs,
    ef as mt,
    eg as ht,
    eh as bs,
    ce as Ue,
    cm as ut,
    ac as en,
    da as xt,
    av as ar,
    ei as rr,
    ad as ft,
    ds as sn,
    a4 as nn,
    ej as jt,
    $ as wn,
    cf as pt,
    ek as ks,
    dE as os,
    el as cr,
    em as ir,
    en as gt,
    dp as lr,
    eo as or,
    ep as De,
    eq as dr,
    er as $n,
    es as mr,
    et as hr,
    cG as Cs,
    aT as Xs,
    eu as bt,
} from "./vendor-icons-9b064e5e.js";
import { _ as ds, u as ur, a as xr } from "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const Te = [
        ["like", "喜欢"],
        ["thanks", "感谢"],
        ["more", "催更"],
        ["love", "表白"],
        ["flower", "送花"],
    ],
    kt =
        "M0 3.2C-3.6 0.4 -6 -2.2 -4.3 -4.6C-3 -6.4 -0.9 -6 0 -4C0.9 -6 3 -6.4 4.3 -4.6C6 -2.2 3.6 0.4 0 3.2Z",
    Ps = ({
        x: s,
        y: n,
        s: t = 1,
        r = 0,
        fill: c,
        stroke: a,
        sw: i = 2.2,
        className: l = "",
    }) =>
        e.jsx("g", {
            className: l,
            transform: `translate(${s} ${n}) rotate(${r}) scale(${t})`,
            children: e.jsx("path", {
                d: kt,
                fill: c,
                stroke: a,
                strokeWidth: a ? i / t : 0,
                strokeLinejoin: "round",
            }),
        }),
    Y = Zt,
    fr = "#e6e6e3",
    Je = "#3a3a38",
    Sn = 0.56,
    jr = `translate(${50 - 60 * Sn} 4.8) scale(${Sn})`;
function pr({ eyes: s = "dot" }) {
    return e.jsxs("g", {
        transform: jr,
        children: [
            e.jsxs("g", {
                fill: Y,
                stroke: Y,
                strokeWidth: "6.4",
                strokeLinejoin: "round",
                children: [
                    e.jsx("g", {
                        className: "bx-earl",
                        children: e.jsx("path", { d: Ne.earL }),
                    }),
                    e.jsx("g", {
                        className: "bx-earr",
                        children: e.jsx("path", { d: Ne.earR }),
                    }),
                    e.jsx("path", { d: Ne.head }),
                ],
            }),
            e.jsxs("g", {
                fill: "#fff",
                children: [
                    e.jsx("g", {
                        className: "bx-earl",
                        children: e.jsx("path", { d: Ne.earL }),
                    }),
                    e.jsx("g", {
                        className: "bx-earr",
                        children: e.jsx("path", { d: Ne.earR }),
                    }),
                ],
            }),
            e.jsx("path", { d: Ne.head, fill: "#fff" }),
            s === "dot"
                ? e.jsxs(e.Fragment, {
                      children: [
                          e.jsx("ellipse", {
                              cx: "44",
                              cy: "88",
                              rx: "3.1",
                              ry: "3.3",
                              fill: Y,
                          }),
                          e.jsx("ellipse", {
                              cx: "76",
                              cy: "88",
                              rx: "3.1",
                              ry: "3.3",
                              fill: Y,
                          }),
                      ],
                  })
                : e.jsx("path", {
                      d: "M39.6 89.4q4.4-4.6 8.8 0M71.6 89.4q4.4-4.6 8.8 0",
                      fill: "none",
                      stroke: Y,
                      strokeWidth: "3",
                      strokeLinecap: "round",
                  }),
            e.jsx("path", {
                d: Ne.mouth,
                fill: "none",
                stroke: Y,
                strokeWidth: "3",
                strokeLinecap: "round",
            }),
        ],
    });
}
function Fe({ bow: s = !1, eyes: n = "dot", front: t = null, back: r = null }) {
    return e.jsx("g", {
        transform: "translate(0 12)",
        children: e.jsxs("g", {
            className: "bx-body",
            children: [
                r,
                e.jsx("g", {
                    className: "bx-head",
                    transform: s ? "rotate(-8 50 64)" : void 0,
                    children: e.jsx(pr, { eyes: n }),
                }),
                t,
            ],
        }),
    });
}
const fe = ({ x: s, y: n, r: t = 0 }) =>
        e.jsx("ellipse", {
            cx: s,
            cy: n,
            rx: "3.5",
            ry: "2.9",
            transform: t ? `rotate(${t} ${s} ${n})` : void 0,
            fill: "#fff",
            stroke: Y,
            strokeWidth: "1.8",
        }),
    Cn = {
        like: () =>
            e.jsx(Fe, {
                front: e.jsxs("g", {
                    className: "bx-act bx-beat",
                    children: [
                        e.jsx(Ps, { x: 50, y: 74.5, s: 1.7, fill: Je }),
                        e.jsx(fe, { x: 41.6, y: 75, r: -20 }),
                        e.jsx(fe, { x: 58.4, y: 75, r: 20 }),
                    ],
                }),
            }),
        thanks: () =>
            e.jsx(Fe, {
                bow: !0,
                eyes: "happy",
                front: e.jsxs("g", {
                    className: "bx-act",
                    children: [
                        e.jsx(fe, { x: 46.8, y: 72.5, r: -25 }),
                        e.jsx(fe, { x: 53.2, y: 72.5, r: 25 }),
                        e.jsx("path", {
                            d: "M73 26q3 2 2 6M78 32q2.4 1.6 1.6 4.8",
                            fill: "none",
                            stroke: Y,
                            strokeWidth: "1.6",
                            strokeLinecap: "round",
                        }),
                    ],
                }),
            }),
        more: () =>
            e.jsx(Fe, {
                front: e.jsxs("g", {
                    className: "bx-act bx-wave",
                    children: [
                        e.jsx("path", {
                            d: "M66.6 84L71.6 42",
                            stroke: Y,
                            strokeWidth: "1.9",
                            strokeLinecap: "round",
                        }),
                        e.jsx("circle", {
                            cx: "72.6",
                            cy: "33.6",
                            r: "11",
                            fill: Je,
                        }),
                        e.jsx("text", {
                            x: "72.6",
                            y: "38",
                            textAnchor: "middle",
                            fontSize: "12.5",
                            fontWeight: "700",
                            fill: "#fff",
                            fontFamily:
                                "-apple-system, 'PingFang SC', sans-serif",
                            children: "更",
                        }),
                        e.jsx(fe, { x: 66.4, y: 70, r: 10 }),
                    ],
                }),
            }),
        love: () =>
            e.jsx(Fe, {
                front: e.jsxs("g", {
                    className: "bx-act",
                    children: [
                        e.jsxs("g", {
                            className: "bx-letter",
                            children: [
                                e.jsx("rect", {
                                    x: "39.5",
                                    y: "67",
                                    width: "21",
                                    height: "14.5",
                                    rx: "2",
                                    fill: "#fff",
                                    stroke: Y,
                                    strokeWidth: "1.8",
                                }),
                                e.jsx("path", {
                                    d: "M40 67.8L50 75.6l10-7.8",
                                    fill: "none",
                                    stroke: Y,
                                    strokeWidth: "1.6",
                                    strokeLinejoin: "round",
                                }),
                                e.jsx(Ps, { x: 50, y: 76.4, s: 0.6, fill: Je }),
                            ],
                        }),
                        e.jsx(fe, { x: 40, y: 75.5, r: -15 }),
                        e.jsx(fe, { x: 60, y: 75.5, r: 15 }),
                        e.jsx("g", {
                            className: "bx-heartfloat",
                            children: e.jsx(Ps, {
                                x: 75,
                                y: 24,
                                s: 1,
                                r: 12,
                                fill: Je,
                            }),
                        }),
                    ],
                }),
            }),
        flower: () =>
            e.jsx(Fe, {
                front: e.jsxs("g", {
                    className: "bx-act bx-give",
                    children: [
                        e.jsx("path", {
                            d: "M68.6 50.5L73.4 58M64.6 50L66.4 60",
                            stroke: Y,
                            strokeWidth: "1.6",
                            strokeLinecap: "round",
                        }),
                        e.jsx("path", {
                            d: "M71.6 44.6c-2.6-4.6 0-7.8 2.4-5.2 2-3.2 5.4-1.6 4 3.2-1 3.4-5.4 4.6-6.4 2z",
                            fill: fr,
                            stroke: Y,
                            strokeWidth: "1.6",
                            strokeLinejoin: "round",
                        }),
                        e.jsx("path", {
                            d: "M60.6 44c-1.6-4.8 1.4-7.4 3.4-4.4 2.4-2.8 5.4-.6 3.4 3.8-1.4 3.2-6 3.4-6.8.6z",
                            fill: "#fff",
                            stroke: Y,
                            strokeWidth: "1.6",
                            strokeLinejoin: "round",
                        }),
                        e.jsx("path", {
                            d: "M60 56.5L74.5 54.5L69 74.5Z",
                            fill: "#fff",
                            stroke: Y,
                            strokeWidth: "1.7",
                            strokeLinejoin: "round",
                        }),
                        e.jsx(fe, { x: 66, y: 69, r: 10 }),
                    ],
                }),
            }),
    };
function es({ kind: s, size: n = 40 }) {
    const t = Cn[s] || Cn.like;
    return e.jsx("svg", {
        className: `bx bx-${s}`,
        width: n,
        height: n,
        viewBox: "0 0 100 100",
        "aria-hidden": "true",
        children: e.jsx(t, {}),
    });
}
const gr = {
    like: "heart",
    love: "heart",
    flower: "petal",
    thanks: "dot",
    more: "bang",
};
function Nt({ kind: s }) {
    const n = gr[s];
    return e.jsx("span", {
        className: "bx-burst",
        "aria-hidden": "true",
        children: [-1, 0, 1].map((t, r) => {
            const c = {
                "--dx": `${t * 16}px`,
                "--rot": `${t * 18}deg`,
                "--d": `${r * 60}ms`,
            };
            return n === "heart"
                ? e.jsx(
                      "svg",
                      {
                          className: "bx-pt",
                          style: c,
                          viewBox: "-7 -7 14 11",
                          width: "11",
                          height: "9",
                          children: e.jsx("path", {
                              d: kt,
                              fill: "currentColor",
                          }),
                      },
                      r,
                  )
                : n === "petal"
                  ? e.jsx(
                        "svg",
                        {
                            className: "bx-pt",
                            style: c,
                            viewBox: "0 0 10 14",
                            width: "8",
                            height: "11",
                            children: e.jsx("path", {
                                d: "M5 0C10 3.5 10 10.5 5 14C0 10.5 0 3.5 5 0Z",
                                fill: "currentColor",
                            }),
                        },
                        r,
                    )
                  : n === "bang"
                    ? e.jsx(
                          "span",
                          {
                              className: "bx-pt bx-pt-t",
                              style: c,
                              children: "!",
                          },
                          r,
                      )
                    : e.jsx(
                          "span",
                          { className: "bx-pt bx-pt-dot", style: c },
                          r,
                      );
        }),
    });
}
function yt() {
    const [s, n] = f.useState(0),
        t = f.useRef(null);
    return (
        f.useEffect(() => () => clearTimeout(t.current), []),
        [
            s,
            () => {
                (n((c) => c + 1),
                    clearTimeout(t.current),
                    (t.current = setTimeout(() => n(0), 1100)));
            },
        ]
    );
}
function br({ kind: s, label: n, on: t, count: r, onToggle: c }) {
    const [a, i] = yt();
    return e.jsxs("button", {
        type: "button",
        className: `bxc ${t ? "on" : ""} ${a ? "popping" : ""}`,
        "aria-pressed": t,
        "aria-label": n,
        onClick: (l) => {
            (l.stopPropagation(), t || i(), c == null || c());
        },
        children: [
            e.jsxs(
                "span",
                {
                    className: "bxc-stage",
                    children: [
                        e.jsx(es, { kind: s, size: 44 }),
                        a > 0 && e.jsx(Nt, { kind: s }),
                    ],
                },
                a,
            ),
            e.jsx("span", { className: "bxc-label", children: n }),
            e.jsx("em", { className: "bxc-n", children: r > 0 ? r : "" }),
        ],
    });
}
function kr({
    reactions: s = {},
    mine: n = [],
    onToggle: t,
    full: r = !1,
    extra: c = null,
    legacy: a = null,
}) {
    const i = new Set(n);
    return r
        ? e.jsxs("div", {
              className: "bxbar full",
              onClick: (l) => l.stopPropagation(),
              children: [
                  e.jsx("div", {
                      className: "bxc-row",
                      children: Te.map(([l, h]) =>
                          e.jsx(
                              br,
                              {
                                  kind: l,
                                  label: h,
                                  on: i.has(l),
                                  count: s[l] || 0,
                                  onToggle: () => (t == null ? void 0 : t(l)),
                              },
                              l,
                          ),
                      ),
                  }),
                  a,
              ],
          })
        : e.jsx(Nr, {
              reactions: s,
              mineSet: i,
              onToggle: t,
              extra: c,
              legacy: a,
          });
}
function Nr({ reactions: s, mineSet: n, onToggle: t, extra: r, legacy: c }) {
    var z, P;
    const [a, i] = f.useState(!1),
        [l, h] = f.useState(""),
        [o, u] = f.useState(""),
        [m, x] = yt(),
        d = f.useRef(null);
    f.useEffect(() => {
        if (!a) return;
        const X = (b) => {
            var N;
            ((N = d.current) != null && N.contains(b.target)) || i(!1);
        };
        return (
            document.addEventListener("pointerdown", X, !0),
            () => document.removeEventListener("pointerdown", X, !0)
        );
    }, [a]);
    const j = Te.reduce((X, [b]) => X + (s[b] || 0), 0),
        g = Te.filter(([X]) => s[X] > 0)
            .sort((X, b) => s[b[0]] - s[X[0]])
            .slice(0, 3),
        w = Te.filter(([X]) => n.has(X)),
        v =
            o && n.has(o)
                ? o
                : ((z = w[w.length - 1]) == null ? void 0 : z[0]) || "",
        $ = (X) => {
            const b = !n.has(X);
            (i(!1), h(""), b && (u(X), x()), t == null || t(X));
        };
    return e.jsxs("div", {
        className: "bxbar",
        ref: d,
        onClick: (X) => X.stopPropagation(),
        children: [
            j > 0 &&
                e.jsxs("span", {
                    className: "bxsum",
                    "aria-label": `${j} 人表态`,
                    children: [
                        e.jsx("span", {
                            className: "bxsum-stack",
                            children: g.map(([X]) =>
                                e.jsx(
                                    "i",
                                    {
                                        children: e.jsx(es, {
                                            kind: X,
                                            size: 20,
                                        }),
                                    },
                                    X,
                                ),
                            ),
                        }),
                        e.jsx("b", { children: j }),
                    ],
                }),
            e.jsxs("span", {
                className: "bxpill-wrap",
                children: [
                    e.jsxs("button", {
                        type: "button",
                        className: `bxpill ${v ? "on" : ""} ${m ? "popping" : ""}`,
                        onClick: () => i((X) => !X),
                        "aria-expanded": a,
                        children: [
                            e.jsxs(
                                "span",
                                {
                                    className: "bxpill-ic",
                                    children: [
                                        e.jsx(es, {
                                            kind: v || "like",
                                            size: 22,
                                        }),
                                        m > 0 && v && e.jsx(Nt, { kind: v }),
                                    ],
                                },
                                m,
                            ),
                            v
                                ? (P = Te.find(([X]) => X === v)) == null
                                    ? void 0
                                    : P[1]
                                : "表态",
                        ],
                    }),
                    a &&
                        e.jsx("span", {
                            className: "bxtray",
                            role: "menu",
                            onPointerLeave: () => h(""),
                            children: Te.map(([X, b], N) =>
                                e.jsxs(
                                    "button",
                                    {
                                        type: "button",
                                        role: "menuitemcheckbox",
                                        "aria-checked": n.has(X),
                                        "aria-label": b,
                                        className: `bxtray-i ${l === X ? "hot" : ""} ${n.has(X) ? "on" : ""}`,
                                        style: { "--i": N },
                                        onPointerEnter: () => h(X),
                                        onPointerDown: () => h(X),
                                        onClick: () => $(X),
                                        children: [
                                            e.jsx("span", {
                                                className: "bxtray-tip",
                                                children: b,
                                            }),
                                            e.jsx(es, { kind: X, size: 38 }),
                                        ],
                                    },
                                    X,
                                ),
                            ),
                        }),
                ],
            }),
            c,
            r && e.jsx("span", { className: "bxbar-r", children: r }),
        ],
    });
}
const vt = () => (Ws() ? va().mine.filter((s) => s && !s.overlayOf) : wa()),
    tn = (s) => (Ws() ? ha(s) || ua(s) : xa(s)),
    yr = (s) => (Ws() ? oa(s) : da(s)),
    q = (s) => new TextEncoder().encode(s),
    wt = (s) => new TextDecoder().decode(s),
    $t = (s) => s.category || "未分类";
function vr(s) {
    let n = "";
    for (let t = 0; t < s.length; t += 32768)
        n += String.fromCharCode.apply(null, s.subarray(t, t + 32768));
    return btoa(n);
}
function wr(s) {
    var r, c;
    const n = (a) => (Array.isArray(a) ? a : []),
        t = {};
    for (const a of n(s == null ? void 0 : s.worldbook))
        (t[(r = $t(a))] || (t[r] = [])).push(a);
    return [
        {
            kind: "chatCss",
            items: Hs(s).presets.map((a) => ({
                id: a.id,
                name: a.name || "未命名美化",
                sub: a.target === "imessage" ? "iMessage" : "微信",
            })),
        },
        {
            kind: "offline",
            items: [
                ...n(s == null ? void 0 : s.offlineSchemes).map((a) => ({
                    id: a.id,
                    name: a.name || "未命名线下美化",
                    sub: "美化方案",
                })),
                ...n(s == null ? void 0 : s.offlineFloorCss).map((a) => ({
                    id: `floor:${a.id}`,
                    name: a.name || "未命名楼层 CSS",
                    sub: "楼层 CSS",
                })),
            ],
        },
        {
            kind: "status",
            items: n(s == null ? void 0 : s.offlineStatusPresets)
                .filter((a) => !a.builtin)
                .map((a) => ({ id: a.id, name: a.name || "未命名状态栏" })),
        },
        {
            kind: "thought",
            items: n(s == null ? void 0 : s.thoughtPresets).map((a) => ({
                id: a.id,
                name: a.name || "未命名心声",
            })),
        },
        {
            kind: "stickers",
            items: Sr(s).map(([a, i]) => ({
                id: `cat:${a}`,
                name: a,
                sub: `${i} 张`,
            })),
        },
        {
            kind: "char",
            items: n(s == null ? void 0 : s.characters).map((a) => ({
                id: a.id,
                name: $e(a) || "未命名角色",
                sub: a.signature || "",
                avatar: a.avatar || "",
            })),
        },
        {
            kind: "world",
            items: Object.entries(t).map(([a, i]) => ({
                id: `book:${a}`,
                name: a,
                sub: `${i.length} 条 · ${$r(s, i)}`,
            })),
        },
        {
            kind: "xpreset",
            items: n((c = Ds(s)) == null ? void 0 : c.presets).map((a) => ({
                id: a.id,
                name: a.name || "未命名预设",
            })),
        },
        {
            kind: "promptset",
            items: Xt(vt).map((a) => ({ id: a.id, name: a.name, sub: ms(a) })),
        },
        {
            kind: "thinkchain",
            items: n(s == null ? void 0 : s.thinkChainPresets).map((a) => ({
                id: a.id,
                name: a.name || "未命名思维链",
                sub: a.desc || "",
            })),
        },
        {
            kind: "imagepreset",
            items: n(Bs(s).presets).map((a) => ({
                id: a.id,
                name: a.name,
                sub: a.kind === "nai" ? "NAI" : "GPT",
            })),
        },
        {
            kind: "novelpreset",
            items: Ct(s).map((a) => ({
                id: a.id,
                name: a.name,
                sub: St[a.type],
            })),
        },
        {
            kind: "listCss",
            items: Jn(s).presets.map((a) => ({ id: a.id, name: a.name })),
        },
        {
            kind: "decor",
            items: Vn(s).own.map((a) => ({ id: a.id, name: a.name })),
        },
        {
            kind: "interview",
            items: Qn(s).own.map((a) => ({
                id: a.id,
                name: a.name,
                sub: a.mast,
            })),
        },
        {
            kind: "htmlpreset",
            items: Pt(s).map((a) => ({
                id: a.id,
                name: a.name,
                sub: a.builtin ? "改过的内置" : "",
            })),
        },
        {
            kind: "desktop",
            items: Fs().map((a) => ({ id: a.id, name: a.name || "我的桌面" })),
        },
        {
            kind: "widget",
            items: an().map((a) => ({
                id: a.id,
                name: a.name || "未命名组件",
                sub: a.w && a.h ? `${a.w}×${a.h}` : "",
            })),
        },
    ].filter((a) => a.items.length);
}
function $r(s, n) {
    if (
        n.some(
            (c) =>
                (c.allFor || []).length ||
                (!c.allFor && !(c.charIds || []).length),
        )
    )
        return "绑定给所有角色";
    const r = [...new Set(n.flatMap((c) => c.charIds || []))]
        .map((c) =>
            ((s == null ? void 0 : s.characters) || []).find((a) => a.id === c),
        )
        .filter(Boolean)
        .map((c) => $e(c));
    return r.length
        ? `绑定给${r.slice(0, 2).join("、")}${r.length > 2 ? ` 等 ${r.length} 人` : ""}`
        : "仅自己使用";
}
const St = { world: "世界观", style: "文风", scene: "剧场情境" };
function Ct(s) {
    const n = Un(s);
    return [
        ...n.worlds.map((t) => ({ ...t, type: "world" })),
        ...n.styles.map((t) => ({ ...t, type: "style" })),
        ...n.scenes.map((t) => ({ ...t, type: "scene" })),
    ];
}
const Xt = (s) => {
        try {
            return s() || [];
        } catch {
            return [];
        }
    },
    ms = (s) =>
        Array.isArray(s == null ? void 0 : s.groups)
            ? [
                  `${s.groups.filter((n) => !(n != null && n.marker)).length} 个板块`,
                  `${s.groups.reduce((n, t) => n + (t.items || []).length, 0)} 个模块`,
              ].join(" · ")
            : [
                  `关了 ${Object.values(s.table || {}).filter((n) => n.off).length} 个`,
                  `改了 ${Object.values(s.table || {}).filter((n) => n.text).length} 个`,
                  (s.custom || []).length ? `${s.custom.length} 个自建` : "",
              ]
                  .filter(Boolean)
                  .join(" · ");
function Sr(s) {
    var t;
    const n = new Map();
    for (const r of Array.isArray(
        (t = s == null ? void 0 : s.gallery) == null ? void 0 : t.stickers,
    )
        ? s.gallery.stickers
        : []) {
        const c = r.category || "未分类";
        n.set(c, (n.get(c) || 0) + 1);
    }
    return [...n.entries()];
}
function Pt(s) {
    var n;
    return (
        Array.isArray(
            (n = s == null ? void 0 : s.offline) == null
                ? void 0
                : n.htmlPresets,
        )
            ? s.offline.htmlPresets
            : []
    )
        .map(js)
        .filter(Boolean)
        .map((t) =>
            Zn.some((r) => r.id === t.id) ? { ...t, builtin: !0 } : t,
        );
}
function an() {
    try {
        return (JSON.parse(localStorage.getItem(Gn) || "[]") || []).filter(
            (s) => ps(s),
        );
    } catch {
        return [];
    }
}
function Mt(s, n) {
    var c, a;
    if (n === "none") return null;
    if (n) {
        const i = ts(s).find((l) => l.id === n);
        return i ? { id: i.id, name: i.name || "头像框", frames: et(i) } : null;
    }
    const t = (c = s == null ? void 0 : s.ui) == null ? void 0 : c.avatarFrame,
        r = ma(s, (s == null ? void 0 : s.ui) || {});
    return r
        ? typeof t == "string"
            ? {
                  id: t,
                  name:
                      ((a = ts(s).find((i) => i.id === t)) == null
                          ? void 0
                          : a.name) || "头像框",
                  frames: r,
              }
            : {
                  id: null,
                  name: (t == null ? void 0 : t.name) || "临时修改",
                  frames: r,
              }
        : null;
}
async function Cr(s, n, t, r = {}) {
    var i, l, h;
    const c = (o) => (Array.isArray(o) ? o : []),
        a = (o, u, m, x) => ({
            kind: n,
            name: o,
            summary: u,
            mime: m,
            data: vr(x),
            size: x.length,
        });
    switch (n) {
        case "chatCss": {
            const o = Hs(s).presets.find((g) => g.id === t);
            if (!o) break;
            const u = Mt(s, r.frameId),
                m = u
                    ? await ka(
                          u.frames,
                          (
                              await ds(
                                  () =>
                                      import("./app-8da4ef6d.js").then(
                                          (g) => g.pg,
                                      ),
                                  [
                                      "assets/app-8da4ef6d.js",
                                      "assets/vendor-react-95fb27ea.js",
                                      "assets/vendor-eedc30bc.js",
                                      "assets/vendor-motion-cedbdf27.js",
                                      "assets/vendor-icons-9b064e5e.js",
                                      "assets/vendor-leaflet-2a0c090c.js",
                                      "assets/vendor-leaflet-4d8e306f.css",
                                      "assets/index-00c0b99e.css",
                                  ],
                              )
                          ).toDataUrl,
                      )
                    : null,
                { frames: x, ...d } = o,
                j = [
                    o.target === "imessage" ? "iMessage 预设" : "微信预设",
                    u ? `附带头像框「${u.name}」` : "",
                ]
                    .filter(Boolean)
                    .join(" · ");
            return {
                ...a(o.name, j, "text/css", q(st({ ...d, frames: m }))),
                opts: { frameId: u ? u.id : "none" },
            };
        }
        case "offline": {
            if (String(t).startsWith("floor:")) {
                const d = c(s.offlineFloorCss).find(
                    (g) => g.id === String(t).slice(6),
                );
                if (!d) break;
                const j = {
                    name: d.name,
                    floorCss: { name: d.name, css: d.css },
                };
                return a(d.name, as(j), "application/json", q(Qe(j)));
            }
            const o = c(s.offlineSchemes).find((d) => d.id === t);
            if (!o) break;
            const u = ba(s.offlineStatusPresets),
                m = c(o.status),
                x = {
                    name: o.name,
                    scheme: !0,
                    globalCss: o.css,
                    theme: o.theme,
                    statusMode: o.statusMode,
                    statusBuiltin: m.filter(
                        (d) =>
                            /^sb_/.test(d) &&
                            u.some((j) => j.id === d && j.builtin),
                    ),
                    statusPresets: u.filter(
                        (d) => !d.builtin && m.includes(d.id),
                    ),
                };
            return a(o.name, as(x), "application/json", q(Qe(x)));
        }
        case "status": {
            const o = c(s.offlineStatusPresets).find(
                (m) => m.id === t && !m.builtin,
            );
            if (!o) break;
            const u = { name: o.name, statusPresets: [o] };
            return a(o.name, "状态栏预设", "application/json", q(Qe(u)));
        }
        case "promptset": {
            const o = Xt(vt).find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                ms(o),
                "application/json",
                q(ne("promptset", o.name, [o], tn)),
            );
        }
        case "thinkchain": {
            const o = c(s.thinkChainPresets).find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                "思维链预设",
                "application/json",
                q(
                    ne(
                        "thinkchain",
                        o.name,
                        [
                            {
                                id: o.id,
                                name: o.name,
                                prompt: o.prompt,
                                ...(o.desc ? { desc: o.desc } : null),
                            },
                        ],
                        ns,
                    ),
                ),
            );
        }
        case "imagepreset": {
            const o = c(Bs(s).presets).find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                o.kind === "nai" ? "NAI 生图预设" : "GPT 生图预设",
                "application/json",
                q(ne("imagepreset", o.name, [o], Js)),
            );
        }
        case "listCss": {
            const o = Jn(s).presets.find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                "消息页样式",
                "application/json",
                q(ne("listcss", o.name, [o], Gs)),
            );
        }
        case "decor": {
            const o = Vn(s).own.find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                "自定义装饰卡",
                "application/json",
                q(ne("decor", o.name, [o], qs)),
            );
        }
        case "interview": {
            const o = Qn(s).own.find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                o.mast ? `专访风格 · ${o.mast}` : "专访风格",
                "application/json",
                q(ne("interview", o.name, [o], Ks)),
            );
        }
        case "novelpreset": {
            const o = Ct(s).find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                `${St[o.type]}预设`,
                "application/json",
                q(ne("novelpreset", o.name, [o], Us)),
            );
        }
        case "htmlpreset": {
            const o = Pt(s).find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                o.hint || "HTML 卡片",
                "application/json",
                q(ne("htmlpreset", o.name, [o], js)),
            );
        }
        case "widget": {
            const o = an().find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name || "桌面组件",
                o.w && o.h ? `${o.w}×${o.h}` : "自定义组件",
                "application/json",
                q(ne("widget", o.name, [o], ps)),
            );
        }
        case "desktop": {
            const o = Fs().find((x) => x.id === t);
            if (!o) break;
            const u = await ga(o.name, o.config),
                m = Object.keys(u.assets).length;
            return a(
                o.name || "我的桌面",
                `${(((i = o.config) == null ? void 0 : i.pages) || []).length} 页${m ? ` · 带 ${m} 张图` : ""}`,
                "application/json",
                q(JSON.stringify(u)),
            );
        }
        case "stickers": {
            const o = String(t).replace(/^cat:/, ""),
                u = pa(
                    (l = s == null ? void 0 : s.gallery) == null
                        ? void 0
                        : l.stickers,
                    { cats: [o] },
                );
            if (!u.length) break;
            const m = await ds(
                    () => import("./app-8da4ef6d.js").then((j) => j.ph),
                    [
                        "assets/app-8da4ef6d.js",
                        "assets/vendor-react-95fb27ea.js",
                        "assets/vendor-eedc30bc.js",
                        "assets/vendor-motion-cedbdf27.js",
                        "assets/vendor-icons-9b064e5e.js",
                        "assets/vendor-leaflet-2a0c090c.js",
                        "assets/vendor-leaflet-4d8e306f.css",
                        "assets/index-00c0b99e.css",
                    ],
                ),
                x = await m.exportRows(u),
                d = await m.packPngBytes(o, x, m.bindingsByName(s, [o]));
            return a(o, `${x.length} 张表情`, "image/png", d);
        }
        case "thought": {
            const o = c(s.thoughtPresets).find((u) => u.id === t);
            if (!o) break;
            return a(
                o.name,
                `${c(o.fields).length} 个字段`,
                "application/json",
                q(ne("thought", o.name, [o], Ys)),
            );
        }
        case "xpreset": {
            const o = c((h = Ds(s)) == null ? void 0 : h.presets).find(
                    (m) => m.id === t,
                ),
                u = o && ja(o);
            if (!u) break;
            return a(
                o.name,
                `${u.cast.length} 个角色位 · ${u.npcs.length} 个 NPC 号`,
                "application/json",
                q(ne("xpreset", o.name, [u], Zs)),
            );
        }
        case "char": {
            const o = c(s.characters).find((j) => j.id === t);
            if (!o) break;
            const u = { ...o, ...(r.edits || {}) },
                m = String(u.persona || u.description || "").length,
                x = c(s.worldbook).filter((j) =>
                    (r.worldbookIds || []).includes(j.id),
                ),
                d = [
                    m
                        ? `人设 ${m >= 1e3 ? `${(m / 1e3).toFixed(1)}k` : m} 字`
                        : "角色卡",
                    x.length ? `世界书 ${x.length} 条` : "",
                ]
                    .filter(Boolean)
                    .join(" · ");
            return {
                ...a(
                    $e(u),
                    d,
                    "image/png",
                    await fa(s, u, { worldbook: x, avatar: r.avatar }),
                ),
                opts: r,
            };
        }
        case "world": {
            const o = String(t).replace(/^book:/, ""),
                u = c(s.worldbook)
                    .filter((m) => $t(m) === o)
                    .map(({ id: m, charIds: x, allFor: d, ...j }) => ({
                        ...j,
                        category: o,
                    }));
            if (!u.length) break;
            return a(
                o,
                `${u.length} 条`,
                "application/json",
                q(JSON.stringify(u, null, 2)),
            );
        }
    }
    throw new Error("这份内容在本机找不到了");
}
async function Xn(s, n, { state: t, patch: r, addCharacter: c, patchChar: a }) {
    var l, h, o, u;
    const i = () => wt(n);
    switch (s.kind) {
        case "chatCss": {
            const m = Yn(i(), { filename: `${s.name}.css` }),
                x = ia(m.css) || m.target || "wechat",
                d = m.frames
                    ? await la(
                          m.frames,
                          (
                              await ds(
                                  () =>
                                      import("./app-8da4ef6d.js").then(
                                          (g) => g.pg,
                                      ),
                                  [
                                      "assets/app-8da4ef6d.js",
                                      "assets/vendor-react-95fb27ea.js",
                                      "assets/vendor-eedc30bc.js",
                                      "assets/vendor-motion-cedbdf27.js",
                                      "assets/vendor-icons-9b064e5e.js",
                                      "assets/vendor-leaflet-2a0c090c.js",
                                      "assets/vendor-leaflet-4d8e306f.css",
                                      "assets/index-00c0b99e.css",
                                  ],
                              )
                          ).putDataUrl,
                      )
                    : null,
                j = m.name || s.name || "导入的头像框";
            return (
                r((g) => {
                    const w = Hs(g);
                    return {
                        chatCss: {
                            ...(g.chatCss || {}),
                            ...w,
                            presets: [
                                ...w.presets,
                                {
                                    id: Z("css_"),
                                    name: m.name || s.name,
                                    target: x,
                                    css: m.css,
                                    updatedAt: Date.now(),
                                    ...(m.look ? { look: m.look } : null),
                                },
                            ],
                        },
                        ...(d
                            ? {
                                  avatarFramePresets: [
                                      ...ts(g),
                                      {
                                          id: Z("afp_"),
                                          name: j,
                                          ...d,
                                          updatedAt: Date.now(),
                                      },
                                  ],
                              }
                            : null),
                    };
                }),
                `已加到聊天外观的${x === "imessage" ? " iMessage " : "微信"}预设里${d ? `；附带的头像框存进了头像框库：「${j}」` : ""}`
            );
        }
        case "offline": {
            const m = We(i()),
                x = m.statusPresets.map(() => Z("sbp_")),
                d = m.floorCss ? Z("flc_") : null,
                j = m.scheme ? Z("ofs_") : null;
            return (
                r((g) => ({
                    ...(x.length
                        ? {
                              offlineStatusPresets: [
                                  ...(g.offlineStatusPresets || []),
                                  ...m.statusPresets.map((w, v) => ({
                                      ...w,
                                      id: x[v],
                                      createdAt: Date.now(),
                                  })),
                              ],
                          }
                        : {}),
                    ...(d
                        ? {
                              offlineFloorCss: [
                                  ...(g.offlineFloorCss || []),
                                  {
                                      id: d,
                                      name: m.floorCss.name,
                                      css: m.floorCss.css,
                                      updatedAt: Date.now(),
                                  },
                              ],
                          }
                        : {}),
                    ...(j
                        ? {
                              offlineSchemes: [
                                  ...(g.offlineSchemes || []),
                                  {
                                      ...ca({
                                          name: m.name,
                                          css: m.globalCss,
                                          theme: m.theme,
                                          status: [...m.statusBuiltin, ...x],
                                          statusMode: m.statusMode,
                                      }),
                                      id: j,
                                      createdAt: Date.now(),
                                  },
                              ],
                          }
                        : {}),
                })),
                "已加到线下美化库，在某个人的线下设置里选用"
            );
        }
        case "status": {
            const m = We(i());
            if (!m.statusPresets.length) throw new Error("里面没有状态栏预设");
            return (
                r((x) => ({
                    offlineStatusPresets: [
                        ...(x.offlineStatusPresets || []),
                        ...m.statusPresets.map((d) => ({
                            ...d,
                            id: Z("sbp_"),
                            createdAt: Date.now(),
                        })),
                    ],
                })),
                "已加到状态栏预设里，在某个人的线下设置里选用"
            );
        }
        case "promptset": {
            const { items: m } = H(i(), {
                wantKind: "promptset",
                normalize: tn,
            });
            return (yr(m), "已加到提示词预设里，在设置 → 提示词里点一下应用");
        }
        case "thinkchain": {
            const { items: m } = H(i(), {
                    wantKind: "thinkchain",
                    normalize: ns,
                }),
                x = m
                    .map((d) => ns(d))
                    .filter(Boolean)
                    .map((d) => ({
                        ...d,
                        id: Z("tc_"),
                        createdAt: Date.now(),
                    }));
            return (
                r((d) => ({
                    thinkChainPresets: [
                        ...(d.thinkChainPresets || []),
                        ...x,
                    ].slice(-50),
                })),
                "已加到思考链预设里，在聊天设置 → 思考链预设里选用"
            );
        }
        case "imagepreset": {
            const { items: m } = H(i(), {
                wantKind: "imagepreset",
                normalize: Js,
            });
            return (
                r((x) => {
                    const d = Bs(x),
                        j = [
                            ...(d.presets || []),
                            ...m.map((g) => ({
                                ...g,
                                kind: g.kind || "gpt",
                                id: Z("ip_"),
                            })),
                        ];
                    return {
                        api: {
                            ...x.api,
                            image: { ...d, presets: j.slice(-50) },
                        },
                    };
                }),
                "已加到生图预设里，在设置 → 模型与 API → 生图里选用"
            );
        }
        case "htmlpreset": {
            const { items: m } = H(i(), {
                wantKind: "htmlpreset",
                normalize: js,
            });
            return (
                r((x) => {
                    var j;
                    const d = [
                        ...(((j = x.offline) == null
                            ? void 0
                            : j.htmlPresets) || []),
                    ];
                    for (const g of m) {
                        const w = Zn.find(($) => $.name === g.name),
                            v = w
                                ? w.id
                                : `hp${Math.random().toString(36).slice(2, 8)}`;
                        d.splice(0, d.length, ...d.filter(($) => $.id !== v), {
                            ...g,
                            id: v,
                        });
                    }
                    return {
                        offline: { ...(x.offline || {}), htmlPresets: d },
                    };
                }),
                "已加到线下 HTML 预设里"
            );
        }
        case "widget": {
            const { items: m } = H(i(), { wantKind: "widget", normalize: ps }),
                x = [
                    ...m.map((d) => ({
                        ...d,
                        id: `wp_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
                    })),
                    ...an(),
                ];
            try {
                localStorage.setItem(Gn, JSON.stringify(x));
            } catch {
                throw new Error("本机存不下了");
            }
            return (
                window.dispatchEvent(new Event(gn)),
                "已加到桌面组件预设里，编辑桌面时「添加组件」能找到"
            );
        }
        case "desktop": {
            const m = await aa(JSON.parse(i()), s.name),
                x = [
                    ...Fs(),
                    {
                        id: `dp_${Date.now().toString(36)}`,
                        name: m.name,
                        config: m.config,
                    },
                ];
            try {
                localStorage.setItem(ra, JSON.stringify(x));
            } catch {
                throw new Error("本机存不下了（桌面预设里的图片比较大）");
            }
            return (
                window.dispatchEvent(new Event(gn)),
                "已存成桌面预设，在设置 → 墙纸与桌面里点一下就能用"
            );
        }
        case "stickers": {
            const m = Kn(qn(n, null)),
                x = await ds(
                    () => import("./app-8da4ef6d.js").then((j) => j.ph),
                    [
                        "assets/app-8da4ef6d.js",
                        "assets/vendor-react-95fb27ea.js",
                        "assets/vendor-eedc30bc.js",
                        "assets/vendor-motion-cedbdf27.js",
                        "assets/vendor-icons-9b064e5e.js",
                        "assets/vendor-leaflet-2a0c090c.js",
                        "assets/vendor-leaflet-4d8e306f.css",
                        "assets/index-00c0b99e.css",
                    ],
                ),
                d = await x.rowsToStickers(
                    m.rows,
                    ((l = t == null ? void 0 : t.gallery) == null
                        ? void 0
                        : l.stickers) || [],
                );
            return d.length
                ? (r((j) => {
                      var g;
                      return {
                          gallery: {
                              ...(j.gallery || {}),
                              stickers: [
                                  ...(((g = j.gallery) == null
                                      ? void 0
                                      : g.stickers) || []),
                                  ...d.map((w) => ({ id: Z("st_"), ...w })),
                              ],
                          },
                          stickerBindings: x.mergeBindings(j, m.bindings),
                      };
                  }),
                  `已加到相册 · 表情包「${[...new Set(d.map((j) => j.category))].join("、")}」，共 ${d.length} 张`)
                : "这些表情已经都在相册里了";
        }
        case "thought": {
            const { items: m } = H(i(), { wantKind: "thought", normalize: Ys });
            return (
                r((x) => ({
                    thoughtPresets: [
                        ...(x.thoughtPresets || []),
                        ...m.map((d) => ({
                            ...d,
                            id: Z("tp_"),
                            createdAt: Date.now(),
                        })),
                    ],
                })),
                "已加到心声预设里"
            );
        }
        case "xpreset": {
            const { items: m } = H(i(), { wantKind: "xpreset", normalize: Zs }),
                x = (t.characters || []).filter((d) => na(d));
            return (
                r((d) => {
                    const j = Ds(d);
                    return {
                        x: {
                            ...j,
                            presets: ta(j.presets, m, { pool: x, nameOf: $e }),
                        },
                    };
                }),
                x.length
                    ? "已加到 X 论坛预设里，角色位已经对上本机的人"
                    : "已加到 X 论坛预设里，角色位进预设里选人"
            );
        }
        case "char": {
            const m = await sa(
                    new File([n], `${s.name}.card.png`, { type: "image/png" }),
                    { tavern: !1 },
                ),
                x =
                    m.greeting &&
                    !String(
                        ((h = m.char) == null ? void 0 : h.persona) || "",
                    ).includes(m.greeting)
                        ? [
                              ((o = m.char) == null ? void 0 : o.persona) || "",
                              `【开场白】
${m.greeting}`,
                          ].filter(Boolean).join(`

`)
                        : (u = m.char) == null
                          ? void 0
                          : u.persona,
                d = c({
                    ...m.char,
                    ...(x ? { persona: x } : null),
                    ...(m.avatar ? { avatar: m.avatar } : null),
                    friend: {
                        status: "none",
                        removedBy: null,
                        met: !1,
                        since: 0,
                        updatedAt: Date.now(),
                        log: [],
                    },
                });
            if (m.book) {
                const j = m.book.bookName;
                r((g) => ({
                    worldbook: [
                        ...(g.worldbook || []),
                        ...m.book.entries.map((w) => ({
                            id: Z("wb_"),
                            name: w.name,
                            body: w.body,
                            category: w.category || j,
                            charIds: [d.id],
                            depth: w.depth ?? 4,
                            role: "system",
                            enabled: w.enabled !== !1,
                            bindings: { online: !0, offline: !0, global: !1 },
                        })),
                    ],
                    worldbookCategories: [
                        ...new Set([
                            ...(g.worldbookCategories || ["未分类"]),
                            ...m.book.entries.map((w) => w.category || j),
                        ]),
                    ],
                }));
            }
            return `已添加到联系人「${$e(d) || s.name}」，去 LiToT 按号添加好友后就能聊天`;
        }
        case "world": {
            const m = _s(`${s.name}.json`, JSON.parse(i()), {
                tavern: await ea(),
            });
            if (!m.entries.length)
                throw new Error("这本世界书里没有能用的条目");
            const x = m.entries.map((j) => ({
                    id: Z("wb_"),
                    name: j.name,
                    body: j.body,
                    category: j.category || m.bookName,
                    charIds: [],
                    allFor: [],
                    depth: j.depth ?? 4,
                    role: "system",
                    enabled: j.enabled !== !1,
                    bindings: j.bindings || {
                        online: !0,
                        offline: !0,
                        global: !1,
                    },
                })),
                d = [...new Set(x.map((j) => j.category))];
            return (
                r((j) => ({
                    worldbook: [...(j.worldbook || []), ...x],
                    worldbookCategories: [
                        ...new Set([
                            ...(j.worldbookCategories || ["未分类"]),
                            ...d,
                        ]),
                    ],
                })),
                `已导入世界书「${m.bookName}」${x.length} 条，还没绑定给任何人`
            );
        }
        case "listCss": {
            const { items: m } = H(i(), { wantKind: "listcss", normalize: Gs });
            return (
                r((x) => {
                    const d = x.listCss || {};
                    return {
                        listCss: {
                            ...d,
                            presets: [
                                ...(d.presets || []),
                                ...m.map((j) => ({ ...j, id: Z("lsp_") })),
                            ],
                        },
                    };
                }),
                "已加到消息页样式里，在 消息 → 我 → 装饰 中选用"
            );
        }
        case "decor": {
            const { items: m } = H(i(), { wantKind: "decor", normalize: qs });
            return (
                r((x) => ({
                    decorPresets: [
                        ...(x.decorPresets || []),
                        ...m.map((d) => ({ ...d, id: Z("dcp_") })),
                    ],
                })),
                "已加到装饰卡样式里，在 消息 → 我 → 装饰 中选用"
            );
        }
        case "interview": {
            const { items: m } = H(i(), {
                wantKind: "interview",
                normalize: Ks,
            });
            return (
                r((x) => ({
                    interviewStyles: [
                        ...(x.interviewStyles || []),
                        ...m.map((d) => ({ ...d, id: Z("ivst_") })),
                    ],
                })),
                "已加到专访风格里，在 关系 → 专访 → 风格 中选用"
            );
        }
        case "novelpreset": {
            const { items: m } = H(i(), {
                    wantKind: "novelpreset",
                    normalize: Us,
                }),
                x = (d) => ({ ...d, id: void 0 });
            return (
                r((d) => {
                    const j = Un(d);
                    return {
                        novel: {
                            ...(d.novel || {}),
                            ...j,
                            worlds: [
                                ...j.worlds,
                                ...m
                                    .filter((g) => g.type === "world")
                                    .map((g) => Jt(x(g)))
                                    .filter(Boolean),
                            ],
                            styles: [
                                ...j.styles,
                                ...m
                                    .filter((g) => g.type === "style")
                                    .map((g) => Vt(x(g)))
                                    .filter(Boolean),
                            ],
                            scenes: [
                                ...j.scenes,
                                ...m
                                    .filter((g) => g.type === "scene")
                                    .map((g) => Qt(x(g)))
                                    .filter(Boolean),
                            ],
                        },
                    };
                }),
                "已加到阅读 → 同人 → 预设里，新建同人或剧场时可以选用"
            );
        }
        case "cast":
            throw new Error("群像卡要先预览再导入");
        default:
            return (
                await Yt(n, s.name, s.mime || "application/octet-stream", {
                    fx: !1,
                }),
                "已下载"
            );
    }
}
const W = (s, n) => {
        const t = String(s || "")
            .replace(/\s+/g, " ")
            .trim();
        return t.length > n ? `${t.slice(0, n)}…` : t;
    },
    ce = (s, n = 14) => {
        const t = String(s || "").split(`
`);
        return (
            t.slice(0, n).join(`
`) +
            (t.length > n
                ? `
…（还有 ${t.length - n} 行）`
                : "")
        );
    };
function Xr(s, n) {
    var t, r, c;
    try {
        const a = () => wt(n);
        switch (s.kind) {
            case "char": {
                const { char: i, greeting: l, book: h } = ya(nt(n));
                return {
                    rows: [
                        i.signature && { t: "签名", s: W(i.signature, 60) },
                        i.persona && { t: "人设", s: W(i.persona, 160) },
                        l && { t: "开场白", s: W(l, 80) },
                        ((t = i.greetings) == null ? void 0 : t.length) > 0 && {
                            t: "开场白",
                            s: `${i.greetings.length} 条 · ${W(i.greetings[0].text, 60)}`,
                        },
                        h && {
                            t: "附带世界书",
                            s: `${h.entries.length} 条 · 导入后只绑给他`,
                        },
                    ].filter(Boolean),
                };
            }
            case "cast": {
                const i = Ts(a()),
                    l = (h) => {
                        var o;
                        return $e(
                            (o = i.chars.find((u) => u.key === h)) == null
                                ? void 0
                                : o.char,
                        );
                    };
                return {
                    tags: [
                        `${i.chars.length} 个人`,
                        `${i.bonds.length} 条关系`,
                        ...(i.entries.length
                            ? [`${i.entries.length} 条世界书`]
                            : []),
                    ],
                    rows: [
                        ...i.chars.map((h) => ({
                            t: $e(h.char),
                            s: W(h.char.signature || h.char.persona, 60) || "—",
                        })),
                        ...i.bonds.map((h) => ({
                            t: `${l(h.a)} × ${l(h.b)}`,
                            s: `${h.label ? `${h.label} · ` : ""}${Na(h.tension)} ${h.tension} · ${l(h.a)}${h.aKnows ? "知道" : "不知道"} / ${l(h.b)}${h.bKnows ? "知道" : "不知道"}`,
                        })),
                    ],
                };
            }
            case "world": {
                const i = _s(`${s.name}.json`, JSON.parse(a()));
                return {
                    rows: i.entries
                        .slice(0, 8)
                        .map((l) => ({ t: l.name, s: W(l.body, 60) })),
                    note:
                        i.entries.length > 8
                            ? `还有 ${i.entries.length - 8} 条`
                            : "",
                };
            }
            case "chatCss": {
                const i = Yn(a()),
                    l = (i.css.match(/\{/g) || []).length;
                return {
                    tags: [
                        i.target === "imessage" ? "iMessage" : "微信",
                        `${l} 条规则`,
                        ...(et(i.frames) ? ["附带头像框"] : []),
                    ],
                    code: ce(i.css),
                };
            }
            case "offline": {
                const i = We(a());
                return {
                    tags: as(i).split(" · ").filter(Boolean),
                    code: i.globalCss
                        ? ce(i.globalCss)
                        : i.floorCss
                          ? ce(i.floorCss.css)
                          : "",
                };
            }
            case "status": {
                const i = We(a());
                return {
                    tags: [`${i.statusPresets.length} 套状态栏`],
                    rows: i.statusPresets.map((l) => ({
                        t: l.name,
                        s: W(l.desc || l.hint || "", 60) || "—",
                    })),
                };
            }
            case "promptset": {
                const { items: i } = H(a(), { normalize: tn }),
                    l = i[0];
                return Array.isArray(l == null ? void 0 : l.groups)
                    ? {
                          tags: ms(l).split(" · "),
                          rows: l.groups
                              .filter((h) => !(h != null && h.marker))
                              .slice(0, 8)
                              .map((h) => ({
                                  t: h.title,
                                  s:
                                      (h.items || [])
                                          .map((o) => o.name)
                                          .join("、")
                                          .slice(0, 80) || "—",
                              })),
                      }
                    : {
                          tags: ms(l).split(" · "),
                          rows: [
                              l.desc && { t: "说明", s: W(l.desc, 120) },
                              ...(l.custom || [])
                                  .slice(0, 6)
                                  .map((h) => ({
                                      t: `自建 · ${h.name || h.title || "模块"}`,
                                      s: W(h.text || h.body || "", 80),
                                  })),
                          ].filter(Boolean),
                      };
            }
            case "thinkchain": {
                const { items: i } = H(a(), { normalize: ns }),
                    l = i[0];
                return {
                    tags: ["思维链"],
                    rows: [
                        l.desc && { t: "说明", s: W(l.desc, 120) },
                        { t: "这一步想什么", s: W(l.prompt, 400) },
                    ].filter(Boolean),
                };
            }
            case "imagepreset": {
                const { items: i } = H(a(), { normalize: Js }),
                    l = i[0],
                    h = [
                        ["gptPositive", "GPT 正面"],
                        ["gptNegative", "GPT 负面"],
                        ["naiPositive", "NAI 正面"],
                        ["naiNegative", "NAI 负面"],
                        ["naiArtists", "画师串"],
                        ["lookRules", "外貌规则"],
                        ["briefRules", "画面规则"],
                    ];
                return {
                    tags: [
                        l.kind === "nai" ? "NAI" : "GPT",
                        ...((r = l.vibes) != null && r.length
                            ? [`${l.vibes.length} 张参考图`]
                            : []),
                    ],
                    rows: h
                        .filter(([o]) => l[o])
                        .map(([o, u]) => ({ t: u, s: W(l[o], 100) })),
                };
            }
            case "listCss": {
                const { items: i } = H(a(), { normalize: Gs });
                return { tags: ["消息页样式"], code: ce(i[0].css, 12) };
            }
            case "decor": {
                const { items: i } = H(a(), { normalize: qs });
                return { tags: ["自定义装饰卡"], code: ce(i[0].html, 12) };
            }
            case "interview": {
                const { items: i } = H(a(), { normalize: Ks }),
                    l = i[0];
                return {
                    tags: ["专访风格", ...(l.mast ? [l.mast] : [])],
                    rows: [
                        l.prompt && { t: "风格提示词", s: W(l.prompt, 160) },
                    ].filter(Boolean),
                    code: l.css ? ce(l.css, 8) : void 0,
                };
            }
            case "novelpreset": {
                const { items: i } = H(a(), { normalize: Us }),
                    l = i[0];
                return l.type === "style"
                    ? {
                          tags: ["文风"],
                          rows: [{ t: "写法", s: W(l.rules, 160) }],
                      }
                    : l.type === "scene"
                      ? {
                            tags: ["剧场情境"],
                            rows: [
                                { t: "情境", s: W(l.premise, 120) },
                                l.play && { t: "互动方式", s: W(l.play, 80) },
                            ].filter(Boolean),
                        }
                      : {
                            tags: ["世界观", ...(l.tags || []).slice(0, 3)],
                            rows: [
                                { t: "世界设定", s: W(l.world, 160) },
                                l.roles && {
                                    t: "人设映射",
                                    s: W(l.roles, 100),
                                },
                                l.hooks && { t: "常见开端", s: W(l.hooks, 80) },
                            ].filter(Boolean),
                        };
            }
            case "htmlpreset": {
                const { items: i } = H(a(), { normalize: js }),
                    l = i[0];
                return {
                    rows: [
                        l.hint && { t: "说明", s: l.hint },
                        l.prompt && { t: "给 TA 的写法", s: W(l.prompt, 100) },
                    ].filter(Boolean),
                    code: ce(l.html, 12),
                };
            }
            case "widget": {
                const { items: i } = H(a(), { normalize: ps }),
                    l = i[0];
                return {
                    tags: [l.w && l.h ? `${l.w}×${l.h}` : "自定义组件"],
                    code: ce(l.html || l.css || "", 12),
                };
            }
            case "desktop": {
                const i = JSON.parse(a()),
                    l = ((c = i.config) == null ? void 0 : c.pages) || [];
                return {
                    tags: [
                        `${l.length} 页`,
                        `${Object.keys(i.assets || {}).length} 张图`,
                    ],
                    rows: l.map((h, o) => ({
                        t: `第 ${o + 1} 页`,
                        s: `${h.filter((u) => String(u).startsWith("app:")).length} 个应用 · ${h.filter((u) => String(u).startsWith("widget:")).length} 个组件`,
                    })),
                };
            }
            case "stickers": {
                const i = Kn(qn(n, null)),
                    l = [...new Set(i.rows.map((h) => h.category))];
                return {
                    tags: [`${i.rows.length} 张`, ...l.slice(0, 3)],
                    rows: i.rows
                        .slice(0, 8)
                        .map((h) => ({ t: h.name, s: h.note || h.category })),
                };
            }
            case "thought": {
                const { items: i } = H(a(), { normalize: Ys });
                return {
                    rows: i[0].fields.map((l) => ({
                        t: l.tag,
                        s: l.hint || "—",
                    })),
                };
            }
            case "xpreset": {
                const { items: i } = H(a(), { normalize: Zs }),
                    l = i[0];
                return {
                    rows: [
                        l.world && { t: "世界观", s: W(l.world, 120) },
                        ...l.cast.map((h) => ({
                            t: `角色位 · ${h.slot || "未命名"}`,
                            s: W(h.role, 60) || "导入后自动对上本机的人",
                        })),
                        l.npcs.length && {
                            t: "NPC 号",
                            s: l.npcs
                                .map((h) => h.name || `@${h.handle}`)
                                .join("、"),
                        },
                    ].filter(Boolean),
                };
            }
            default: {
                if (s.mime === "image/png") return null;
                const i = n instanceof Uint8Array ? n : new Uint8Array(n);
                if (i[0] === 80 && i[1] === 75) {
                    const o = ur(i, {
                            filter: (x) => x.name === "word/document.xml",
                        }),
                        u = o["word/document.xml"]
                            ? xr(o["word/document.xml"])
                            : "";
                    if (!u) return null;
                    const m = u
                        .replace(
                            /<\/w:p>/g,
                            `
`,
                        )
                        .replace(/<w:tab\/>/g, "	")
                        .replace(/<[^>]+>/g, "")
                        .replace(/&lt;/g, "<")
                        .replace(/&gt;/g, ">")
                        .replace(/&quot;/g, '"')
                        .replace(/&apos;/g, "'")
                        .replace(/&amp;/g, "&")
                        .split(
                            `
`,
                        )
                        .map((x) => x.trim())
                        .filter(Boolean).join(`
`);
                    return m ? { tags: ["Word 文档"], code: ce(m, 24) } : null;
                }
                const l = a();
                return (l.match(/[\uFFFD\u0000-\u0008\u000E-\u001F]/g) || [])
                    .length > Math.max(4, l.length * 0.01)
                    ? null
                    : { code: ce(l) };
            }
        }
    } catch {
        return null;
    }
}
const Pr = 1280,
    Pn = 480;
async function Ms(s, n, t) {
    const r = Math.min(1, n / Math.max(s.naturalWidth, s.naturalHeight)),
        c = Math.max(1, Math.round(s.naturalWidth * r)),
        a = Math.max(1, Math.round(s.naturalHeight * r)),
        i = document.createElement("canvas");
    ((i.width = c), (i.height = a));
    const l = i.getContext("2d");
    return (
        (l.fillStyle = "#fff"),
        l.fillRect(0, 0, c, a),
        l.drawImage(s, 0, 0, c, a),
        { dataUrl: i.toDataURL("image/jpeg", t), w: c, h: a }
    );
}
const rn = (s) =>
        new Promise((n, t) => {
            const r = new FileReader();
            ((r.onload = () => n(r.result)),
                (r.onerror = t),
                r.readAsDataURL(s));
        }),
    cn = (s) =>
        new Promise((n, t) => {
            const r = new Image();
            ((r.onload = () => n(r)),
                (r.onerror = () => t(new Error("这张图片打不开"))),
                (r.src = s));
        });
async function Mr(s) {
    const n = await rn(s),
        t = await cn(n);
    if (s.type === "image/gif") {
        if (s.size > 600 * 1024) throw new Error("动图太大了（超过 600 KB）");
        const a = await Ms(t, Pn, 0.7);
        return {
            full: n,
            thumb: a.dataUrl,
            w: t.naturalWidth,
            h: t.naturalHeight,
            preview: n,
        };
    }
    const r = await Ms(t, Pr, 0.82),
        c = await Ms(t, Pn, 0.7);
    return {
        full: r.dataUrl,
        thumb: c.dataUrl,
        w: r.w,
        h: r.h,
        preview: c.dataUrl,
    };
}
async function Tr(s) {
    const n = await cn(await rn(s)),
        t = 1080,
        r = 360,
        c = Math.max(t / n.naturalWidth, r / n.naturalHeight),
        a = t / c,
        i = r / c,
        l = document.createElement("canvas");
    ((l.width = t), (l.height = r));
    const h = l.getContext("2d");
    return (
        (h.fillStyle = "#fff"),
        h.fillRect(0, 0, t, r),
        h.drawImage(
            n,
            (n.naturalWidth - a) / 2,
            (n.naturalHeight - i) / 2,
            a,
            i,
            0,
            0,
            t,
            r,
        ),
        l.toDataURL("image/jpeg", 0.82)
    );
}
async function Rr(s) {
    const n = await cn(await rn(s)),
        t = 256,
        r = Math.min(n.naturalWidth, n.naturalHeight),
        c = document.createElement("canvas");
    ((c.width = t), (c.height = t));
    const a = c.getContext("2d");
    return (
        (a.fillStyle = "#fff"),
        a.fillRect(0, 0, t, t),
        a.drawImage(
            n,
            (n.naturalWidth - r) / 2,
            (n.naturalHeight - r) / 2,
            r,
            r,
            0,
            0,
            t,
            t,
        ),
        c.toDataURL("image/jpeg", 0.85)
    );
}
const Er = { listcss: "listCss" },
    ve = (s) => new TextEncoder().encode(s),
    zr = (s) => new TextDecoder().decode(s),
    Tt = (s) =>
        String(s || "")
            .replace(/\.(json|txt|css|png|html?)$/i, "")
            .trim();
function je(s, n, t, r, c) {
    return !J[s] || s === "file"
        ? null
        : {
              kind: s,
              name: String(n || J[s].label).slice(0, 40),
              summary: t || "",
              mime: r,
              bytes: c,
          };
}
function Rt(s, n) {
    const t = H(s),
        r = Er[t.kind] || t.kind;
    return je(
        r,
        t.name || n,
        t.items.length > 1
            ? `${t.items.length} 份 · ${bn[t.kind] || ""}`
            : bn[t.kind] || "",
        "application/json",
        ve(s),
    );
}
function Et(s, n) {
    var c;
    const t = Qe(s);
    if (!t) return null;
    const r =
        !s.scheme &&
        !s.floorCss &&
        ((c = s.statusPresets) == null ? void 0 : c.length);
    return je(
        r ? "status" : "offline",
        s.name || n,
        as(s),
        "application/json",
        ve(t),
    );
}
function zt(s, n = "") {
    var a, i;
    const t = String(s || "").trim(),
        r = Tt(n);
    if (!t) return null;
    if (/^\s*\/\*\s*litot-chat-preset/.test(t))
        return je(
            "chatCss",
            ((a = /name="([^"]*)"/.exec(t)) == null ? void 0 : a[1]) || r,
            /target=imessage/.test(t) ? "iMessage 预设" : "微信预设",
            "text/css",
            ve(t),
        );
    if (!/^[[{]/.test(t)) return null;
    let c;
    try {
        c = JSON.parse(t);
    } catch {
        return null;
    }
    try {
        if ((c == null ? void 0 : c.format) === "litot-pack") return Rt(t, r);
    } catch {
        return null;
    }
    try {
        if ((c == null ? void 0 : c.format) === "litot-cast")
            return je(
                "cast",
                c.name || r,
                `${(c.chars || []).length} 个人 · ${(c.bonds || []).length} 条关系`,
                "application/json",
                ve(t),
            );
    } catch {}
    if ((c == null ? void 0 : c.format) === "litot-desktop-preset" && c.config)
        return je(
            "desktop",
            c.name || r,
            `${(c.config.pages || []).length} 页`,
            "application/json",
            ve(t),
        );
    if (
        c &&
        !Array.isArray(c) &&
        (c.format === Ma ||
            c.litotStatusPreset ||
            (Array.isArray(c.fields) && c.fields.length))
    )
        try {
            return Et(We(t, { filename: n }), r);
        } catch {
            return null;
        }
    try {
        const l = _s(n || `${r}.json`, c);
        if ((i = l == null ? void 0 : l.entries) != null && i.length)
            return je(
                "world",
                l.bookName || r,
                `${l.entries.length} 条`,
                "application/json",
                ve(t),
            );
    } catch {}
    return null;
}
function ln(s, n = null, t = "") {
    const r = Tt(t);
    try {
        const c = Rs(s) && $a(s, "litot-desktop");
        if (c) {
            const a = zt(Sa(c), r);
            if (a) return a;
        }
    } catch {}
    try {
        return Rt(Ca(s, n), r);
    } catch {}
    try {
        const c = Xa(s, n);
        return je(
            "chatCss",
            c.name || r,
            c.target === "imessage" ? "iMessage 预设" : "微信预设",
            "text/css",
            ve(st(c)),
        );
    } catch {}
    try {
        return Et(Pa(s, { filename: t, imageData: n }), r);
    } catch {}
    if (Rs(s))
        try {
            const c = nt(s),
                a = (c == null ? void 0 : c.data) || c,
                i = String(
                    (a == null ? void 0 : a.description) ||
                        (a == null ? void 0 : a.persona) ||
                        "",
                ).length;
            return je(
                "char",
                (a == null ? void 0 : a.name) || r,
                i
                    ? `人设 ${i >= 1e3 ? `${(i / 1e3).toFixed(1)}k` : i} 字`
                    : "角色卡",
                "image/png",
                s,
            );
        } catch {}
    return null;
}
function Lt(s, { name: n = "", mime: t = "", imageData: r = null } = {}) {
    if (Rs(s) || /^image\//.test(t)) return ln(s, r, n);
    try {
        return zt(zr(s), n);
    } catch {
        return null;
    }
}
function Mn(s, n) {
    let t = "";
    for (let r = 0; r < s.bytes.length; r += 32768)
        t += String.fromCharCode.apply(null, s.bytes.subarray(r, r + 32768));
    return {
        localId: n,
        kind: s.kind,
        name: s.name,
        summary: s.summary,
        mime: s.mime,
        data: btoa(t),
        size: s.bytes.length,
    };
}
const Tn = 3;
function Lr({ it: s, kind: n }) {
    return n !== "char"
        ? null
        : e.jsx("span", {
              className: "cmp-av",
              children: s.avatar
                  ? e.jsx(at, { src: s.avatar, alt: "" })
                  : (s.name || "·").slice(0, 1),
          });
}
function Ar({
    groups: s,
    picked: n,
    limit: t = 3,
    onToggle: r,
    onCast: c,
    onBack: a,
}) {
    const [i, l] = f.useState(""),
        [h, o] = f.useState(""),
        [u, m] = f.useState({}),
        x = f.useMemo(() => {
            const d = i.trim().toLowerCase();
            return s
                .filter((j) => !h || j.kind === h)
                .map((j) => ({
                    ...j,
                    items: d
                        ? j.items.filter((g) =>
                              `${g.name}${g.sub || ""}`
                                  .toLowerCase()
                                  .includes(d),
                          )
                        : j.items,
                }))
                .filter((j) => j.items.length);
        }, [s, i, h]);
    return e.jsxs("div", {
        className: "cm-layer cmp",
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsxs("button", {
                        className: "cm-back",
                        onClick: a,
                        children: [
                            e.jsx(pe, { size: 22, weight: "bold" }),
                            "返回",
                        ],
                    }),
                    e.jsx("b", { children: "选择内容" }),
                    e.jsx("span", {
                        className: "cm-nav-r",
                        children: e.jsxs("span", {
                            className: "cmp-count",
                            children: ["已选 ", n.length],
                        }),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "cm-scroll",
                children: [
                    e.jsxs("div", {
                        className: "cmp-search",
                        children: [
                            e.jsx(Qs, { size: 16 }),
                            e.jsx("input", {
                                value: i,
                                onChange: (d) => l(d.target.value),
                                placeholder: "搜索名称",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "cmp-chips",
                        children: [
                            e.jsx("button", {
                                className: h ? "" : "on",
                                onClick: () => o(""),
                                children: "全部",
                            }),
                            s.map((d) => {
                                var j;
                                return e.jsxs(
                                    "button",
                                    {
                                        className: h === d.kind ? "on" : "",
                                        onClick: () =>
                                            o(d.kind === h ? "" : d.kind),
                                        children: [
                                            (j = J[d.kind]) == null
                                                ? void 0
                                                : j.label,
                                            e.jsx("i", {
                                                children: d.items.length,
                                            }),
                                        ],
                                    },
                                    d.kind,
                                );
                            }),
                        ],
                    }),
                    !h &&
                        !i &&
                        e.jsxs("div", {
                            className: "cmp-grp",
                            children: [
                                e.jsx("div", {
                                    className: "cmp-grp-h",
                                    children: e.jsx("b", { children: "CAST" }),
                                }),
                                e.jsx("div", {
                                    className: "cmp-blk",
                                    children: e.jsxs("button", {
                                        className: "cmp-row plain",
                                        onClick: c,
                                        children: [
                                            e.jsxs("span", {
                                                className: "cmp-t",
                                                children: [
                                                    e.jsx("b", {
                                                        children: "群像卡",
                                                    }),
                                                    e.jsx("small", {
                                                        children:
                                                            "选几个人，连同他们之间的关系一起打包",
                                                    }),
                                                ],
                                            }),
                                            e.jsx(mt, { size: 20 }),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                    x.map((d) => {
                        var w;
                        const j = u[d.kind] || !!i || !!h,
                            g = j ? d.items : d.items.slice(0, Tn);
                        return e.jsxs(
                            "div",
                            {
                                className: "cmp-grp",
                                children: [
                                    e.jsxs("div", {
                                        className: "cmp-grp-h",
                                        children: [
                                            e.jsxs("b", {
                                                children: [
                                                    tt[d.kind] ||
                                                        ((w = J[d.kind]) == null
                                                            ? void 0
                                                            : w.label),
                                                    e.jsx("i", {
                                                        children:
                                                            d.items.length,
                                                    }),
                                                ],
                                            }),
                                            u[d.kind] &&
                                                !i &&
                                                !h &&
                                                e.jsx("button", {
                                                    onClick: () =>
                                                        m((v) => ({
                                                            ...v,
                                                            [d.kind]: !1,
                                                        })),
                                                    children: "收起",
                                                }),
                                        ],
                                    }),
                                    e.jsxs("div", {
                                        className: "cmp-blk",
                                        children: [
                                            g.map((v) => {
                                                const $ = n.includes(v.id);
                                                return e.jsxs(
                                                    "button",
                                                    {
                                                        className: `cmp-row${d.kind === "char" ? "" : " plain"}`,
                                                        onClick: () =>
                                                            r(d.kind, v),
                                                        disabled:
                                                            !$ && n.length >= t,
                                                        children: [
                                                            e.jsx(Lr, {
                                                                it: v,
                                                                kind: d.kind,
                                                            }),
                                                            e.jsxs("span", {
                                                                className:
                                                                    "cmp-t",
                                                                children: [
                                                                    e.jsx("b", {
                                                                        children:
                                                                            v.name,
                                                                    }),
                                                                    v.sub
                                                                        ? e.jsx(
                                                                              "small",
                                                                              {
                                                                                  children:
                                                                                      v.sub,
                                                                              },
                                                                          )
                                                                        : null,
                                                                ],
                                                            }),
                                                            e.jsx("span", {
                                                                className: `cmp-dot${$ ? " on" : ""}`,
                                                            }),
                                                        ],
                                                    },
                                                    v.id,
                                                );
                                            }),
                                            !j &&
                                                d.items.length > Tn &&
                                                e.jsxs("button", {
                                                    className: "cmp-more",
                                                    onClick: () =>
                                                        m((v) => ({
                                                            ...v,
                                                            [d.kind]: !0,
                                                        })),
                                                    children: [
                                                        "展开全部 ",
                                                        d.items.length,
                                                        " 个",
                                                    ],
                                                }),
                                        ],
                                    }),
                                ],
                            },
                            d.kind,
                        );
                    }),
                    !x.length &&
                        e.jsx("div", {
                            className: "cmp-empty",
                            children: i
                                ? "没有找到。"
                                : "本机还没有可以分享的内容。",
                        }),
                ],
            }),
            e.jsxs("footer", {
                className: "cmp-foot",
                children: [
                    e.jsxs("span", {
                        children: [
                            "已选 ",
                            e.jsx("b", { children: n.length }),
                            " / ",
                            t,
                        ],
                    }),
                    e.jsx("button", {
                        className: "cmp-done",
                        onClick: a,
                        children: "完成",
                    }),
                ],
            }),
        ],
    });
}
const Ir = (s) =>
    new Promise((n, t) => {
        const r = new FileReader();
        ((r.onload = () => n(r.result)), (r.onerror = t), r.readAsDataURL(s));
    });
function Or({ charId: s, initial: n = null, onDone: t, onBack: r }) {
    const { state: c } = Vs(),
        a = (c.characters || []).find((b) => b.id === s),
        i = f.useMemo(() => (a ? Ta(c, a) : []), [c, a]),
        [l, h] = f.useState(
            () =>
                (n == null ? void 0 : n.edits) || {
                    name:
                        (a == null ? void 0 : a.realName) ||
                        (a == null ? void 0 : a.name) ||
                        "",
                    signature: (a == null ? void 0 : a.signature) || "",
                    persona: (a == null ? void 0 : a.persona) || "",
                },
        ),
        [o, u] = f.useState(() => (n == null ? void 0 : n.worldbookIds) || []),
        [m, x] = f.useState(
            () => !!((n == null ? void 0 : n.worldbookIds) || []).length,
        ),
        [d, j] = f.useState(
            () =>
                (n == null ? void 0 : n.avatarMode) ||
                (a != null && a.avatar ? "current" : "miffy"),
        ),
        [g, w] = f.useState(() => (n == null ? void 0 : n.avatarData) || ""),
        [v, $] = f.useState(""),
        z = f.useRef(null);
    if (!a) return null;
    const P = () => {
            const b = m ? o : [];
            t({
                edits: {
                    realName: l.name,
                    name: l.name,
                    signature: l.signature,
                    persona: l.persona,
                },
                worldbookIds: b,
                avatar: d === "miffy" ? null : d === "custom" ? g : void 0,
                avatarMode: d,
                avatarData: g,
            });
        },
        X = (b) =>
            u((N) => (N.includes(b) ? N.filter((T) => T !== b) : [...N, b]));
    return e.jsxs("div", {
        className: "cm-layer cmp",
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsxs("button", {
                        className: "cm-back",
                        onClick: r,
                        children: [
                            e.jsx(pe, { size: 22, weight: "bold" }),
                            "返回",
                        ],
                    }),
                    e.jsx("b", { children: "编辑分享内容" }),
                    e.jsx("span", {
                        className: "cm-nav-r",
                        children: e.jsx("button", {
                            className: "cmp-nav-done",
                            onClick: P,
                            children: "完成",
                        }),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "cm-scroll",
                children: [
                    e.jsx("div", { className: "cmp-lbl", children: "头像" }),
                    e.jsxs("div", {
                        className: "cmp-blk cmp-avs",
                        children: [
                            e.jsxs("button", {
                                className: d === "current" ? "on" : "",
                                disabled: !a.avatar,
                                onClick: () => j("current"),
                                children: [
                                    e.jsx("span", {
                                        className: "cmp-sq",
                                        children: a.avatar
                                            ? e.jsx(at, {
                                                  src: a.avatar,
                                                  alt: "",
                                              })
                                            : "—",
                                    }),
                                    "当前头像",
                                ],
                            }),
                            e.jsxs("button", {
                                className: d === "miffy" ? "on" : "",
                                onClick: () => j("miffy"),
                                children: [
                                    e.jsx("span", {
                                        className: "cmp-sq",
                                        children: e.jsx(Ra, { size: 34 }),
                                    }),
                                    "小兔",
                                ],
                            }),
                            e.jsxs("button", {
                                className: d === "custom" ? "on" : "",
                                onClick: () => {
                                    var b;
                                    return (b = z.current) == null
                                        ? void 0
                                        : b.click();
                                },
                                children: [
                                    e.jsx("span", {
                                        className: "cmp-sq",
                                        children: g
                                            ? e.jsx("img", { src: g, alt: "" })
                                            : e.jsx("i", { children: "+" }),
                                    }),
                                    "选择图片",
                                ],
                            }),
                        ],
                    }),
                    e.jsx("p", {
                        className: "cmp-hint",
                        children: "分享出去的头像。本机角色的头像不受影响。",
                    }),
                    e.jsx("div", {
                        className: "cmp-lbl",
                        children: "基础内容",
                    }),
                    e.jsx("div", {
                        className: "cmp-blk",
                        children: [
                            ["name", "名字"],
                            ["signature", "签名"],
                            ["persona", "人设"],
                        ].map(([b, N]) =>
                            e.jsxs(
                                "div",
                                {
                                    className: "cmp-field",
                                    children: [
                                        e.jsxs("button", {
                                            className: "cmp-kv",
                                            onClick: () => $(v === b ? "" : b),
                                            children: [
                                                e.jsx("span", { children: N }),
                                                e.jsx("em", {
                                                    children:
                                                        b === "persona"
                                                            ? `${String(l.persona || "").length} 字`
                                                            : l[b] || "未填写",
                                                }),
                                                e.jsx("i", {
                                                    children:
                                                        v === b
                                                            ? "收起"
                                                            : "修改",
                                                }),
                                            ],
                                        }),
                                        v === b &&
                                            (b === "persona"
                                                ? e.jsx("textarea", {
                                                      rows: 8,
                                                      value: l.persona,
                                                      onChange: (T) =>
                                                          h((M) => ({
                                                              ...M,
                                                              persona:
                                                                  T.target
                                                                      .value,
                                                          })),
                                                  })
                                                : e.jsx("input", {
                                                      value: l[b],
                                                      maxLength:
                                                          b === "name"
                                                              ? 40
                                                              : 80,
                                                      onChange: (T) =>
                                                          h((M) => ({
                                                              ...M,
                                                              [b]: T.target
                                                                  .value,
                                                          })),
                                                  })),
                                    ],
                                },
                                b,
                            ),
                        ),
                    }),
                    e.jsx("p", {
                        className: "cmp-hint",
                        children: "修改只影响分享出去的这一份。",
                    }),
                    e.jsx("div", {
                        className: "cmp-lbl",
                        children: "附加内容（可选）",
                    }),
                    e.jsxs("div", {
                        className: "cmp-blk",
                        children: [
                            e.jsxs("button", {
                                className: "cmp-kv",
                                onClick: () => x((b) => !b),
                                disabled: !i.length,
                                children: [
                                    e.jsx("span", { children: "绑定的世界书" }),
                                    e.jsx("em", {
                                        children: i.length
                                            ? m
                                                ? `${o.length} / ${i.length} 条`
                                                : `${i.length} 条`
                                            : "没有绑定",
                                    }),
                                    e.jsx("i", {
                                        className: `cmp-tog${m && i.length ? " on" : ""}`,
                                    }),
                                ],
                            }),
                            m &&
                                i.map((b) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            className: "cmp-sub",
                                            onClick: () => X(b.id),
                                            children: [
                                                e.jsx("i", {
                                                    className: `cmp-check${o.includes(b.id) ? " on" : ""}`,
                                                }),
                                                e.jsx("span", {
                                                    children:
                                                        b.name || "未命名条目",
                                                }),
                                                e.jsxs("em", {
                                                    children: [
                                                        String(b.body || "")
                                                            .length,
                                                        " 字",
                                                    ],
                                                }),
                                            ],
                                        },
                                        b.id,
                                    ),
                                ),
                        ],
                    }),
                    e.jsx("p", {
                        className: "cmp-hint",
                        children: "关系、聊天记录和记忆不会分享。",
                    }),
                ],
            }),
            e.jsx("input", {
                ref: z,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: async (b) => {
                    var T;
                    const N = (T = b.target.files) == null ? void 0 : T[0];
                    ((b.target.value = ""), N && (w(await Ir(N)), j("custom")));
                },
            }),
        ],
    });
}
const _r = () => qe("/v1/community/titles/me"),
    Dr = () => qe("/v1/community/titles/checkin", { method: "POST", body: {} }),
    Fr = (s) =>
        qe("/v1/community/titles/draw", { method: "POST", body: { n: s } }),
    At = (s) =>
        qe("/v1/community/titles/wear", { method: "POST", body: { id: s } }),
    Br = (s) =>
        qe("/v1/community/titles/exchange", {
            method: "POST",
            body: { id: s },
        }),
    ss = 36,
    Hr = { R: 1, SR: 5, SSR: 20 },
    ye = { SR: 60, SSR: 240 },
    Rn = "#5a5a5a";
function Wr(s, n, t) {
    const r = (a) =>
            `L${a} 0 C${a + 1.4} 0 ${a + 2} -2 ${a + 2.8} -4.6 C${a + 3.3} -6.6 ${a + 4.6} -7.1 ${a + 5.6} -5.8 C${a + 6.6} -4.6 ${a + 7.6} -2 ${a + 8.6} -.5 C${a + 9.1} 0 ${a + 9.8} 0 ${a + 10.8} 0`,
        c = (a) =>
            `L${a} 0 C${a + 1} 0 ${a + 1.7} 0 ${a + 2.2} -.5 C${a + 3.2} -2 ${a + 4.2} -4.6 ${a + 5.2} -5.8 C${a + 6.2} -7.1 ${a + 7.5} -6.6 ${a + 8} -4.6 C${a + 8.8} -2 ${a + 9.4} 0 ${a + 10.8} 0`;
    return `M${t} 0 ${r(2.6)} ${c(s - 13.4)} L${s - t} 0 Q${s} 0 ${s} ${t} L${s} ${n - t} Q${s} ${n} ${s - t} ${n} L${t} ${n} Q0 ${n} 0 ${n - t} L0 ${t} Q0 0 ${t} 0Z`;
}
function Ur(s, n) {
    const t = (i) => {
            const l = Math.max(2, Math.round(i / 6));
            return { n: l, s: i / l };
        },
        r = t(s - 6),
        c = t(n - 4);
    let a = "M3 2";
    for (let i = 0; i < r.n; i++)
        a += ` a${r.s / 2} ${(r.s / 2) * 0.75} 0 0 1 ${r.s} 0`;
    for (let i = 0; i < c.n; i++)
        a += ` a${(c.s / 2) * 0.8} ${c.s / 2} 0 0 1 0 ${c.s}`;
    for (let i = 0; i < r.n; i++)
        a += ` a${r.s / 2} ${(r.s / 2) * 0.75} 0 0 1 ${-r.s} 0`;
    for (let i = 0; i < c.n; i++)
        a += ` a${(c.s / 2) * 0.8} ${c.s / 2} 0 0 1 0 ${-c.s}`;
    return a + "Z";
}
const on = [
        ".....X...X.....",
        "....XXX.XXX....",
        "...X..XXX..X...",
        "...X..XX...X...",
        "...X...X...X...",
        "...X...X..XX...",
        "...XX..X..X....",
        "..XXX.....XX...",
        ".XX.........X..",
        ".X...........X.",
        "X............XX",
        "X...XX...XX..XX",
        "X.....XXX....XX",
        ".X....XXX....X.",
        "..XX......XXX..",
        "....XXXXXXX....",
    ],
    Kr = [
        ".....X...X.....",
        "....XXX.XXX....",
        "...X..XXX..X...",
        "...X..XX...X...",
        "...X...X...X...",
        "...X...X..XX...",
        "...XX..X..X....",
        "..XXX.....XX...",
        ".XX.........X..",
        ".X...........X.",
        "X............XX",
        "X............XX",
        "X.....XXX....XX",
        ".X....XXX....X.",
        "..XX......XXX..",
        "....XXXXXXX....",
    ],
    En = (s, n, t, r = "") => {
        let c = "";
        return (
            s.forEach((a, i) =>
                [...a].forEach((l, h) => {
                    l === "X" &&
                        (c += `<circle cx="${(h * n + n / 2).toFixed(2)}" cy="${(i * n + n / 2).toFixed(2)}" r="${(n * 0.36).toFixed(2)}"/>`);
                }),
            ),
            `<svg class="${r}" width="${(s[0].length * n).toFixed(1)}" height="${(s.length * n).toFixed(1)}" fill="${t}">${c}</svg>`
        );
    };
let zs = 0;
function qr(s) {
    const n = s.dataset.x,
        t = 10;
    (n === "dotbun" &&
        ((s.style.marginRight = "4px"),
        s.insertAdjacentHTML(
            "afterbegin",
            `<span class="db">${En(on, 0.88, "#4a4a4a", "op")}${En(Kr, 0.88, "#4a4a4a", "cl")}</span>`,
        )),
        n === "cat" &&
            ((s.style.marginTop = "8px"), (s.style.padding = "1px 12px 0")),
        n === "think" && (s.style.marginRight = "9px"),
        n === "gloss" &&
            ((s.style.marginBottom = "4px"), (s.style.padding = "1px 10px 0")),
        n === "cloud" && (s.style.padding = "1px 11px 0"));
    const r = s.offsetWidth,
        c = s.offsetHeight,
        a = "g" + zs++,
        i = `stroke="${Rn}" stroke-width=".9" stroke-linejoin="round"`;
    let l = "",
        h = "";
    if (
        (n === "dotbun" &&
            (l = `<rect x="${t}" y="${t}" width="${r}" height="${c}" rx="2" fill="#fff" stroke="#cfcfd3" stroke-width=".9"/>`),
        n === "cloud" &&
            ((h = `<radialGradient id="${a}"><stop offset="0" stop-color="#efd0e2"/><stop offset=".65" stop-color="#f8ebf2"/><stop offset="1" stop-color="#fff"/></radialGradient>`),
            (l = `<path transform="translate(${t} ${t})" d="${Ur(r, c)}" fill="#fff" ${i}/><ellipse class="glow" cx="${t + r / 2}" cy="${t + c / 2}" rx="${r / 2.8}" ry="${c / 2.6}" fill="url(#${a})"/>`)),
        n === "think" &&
            (l = `<rect x="${t}" y="${t}" width="${r}" height="${c}" rx="${c / 2}" fill="#fff" ${i}/><ellipse cx="${t + r + 3}" cy="${t + c - 0.5}" rx="2.4" ry="1.7" fill="#fff" ${i}/><ellipse cx="${t + r + 7}" cy="${t + c + 2.5}" rx="1.4" ry="1" fill="#fff" ${i}/>`),
        n === "cat" &&
            (l = `<path transform="translate(${t} ${t})" d="${Wr(r, c, 5)}" fill="#fff" ${i}/><path transform="translate(${t} ${t})" d="M5.4 -1.1 7.2 -4.7 9.2 -1.1ZM${r - 5.6} -1.1 ${r - 7.6} -4.7 ${r - 9.6} -1.1Z" fill="#f3e2e8" stroke="#f3e2e8" stroke-width=".8" stroke-linejoin="round"/>`),
        n === "gloss" &&
            ((h = `<radialGradient id="${a}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".75" stop-color="#f4f4f6"/><stop offset="1" stop-color="#dcdce0"/></radialGradient>`),
            (l = `<path transform="translate(${t} ${t})" d="M${c / 2} 0H${r - c / 2}A${c / 2} ${c / 2} 0 0 1 ${r - c / 2} ${c}H8.5L5.5 ${c + 4}L5.8 ${c - 0.2}A${c / 2} ${c / 2} 0 0 1 ${c / 2} 0Z" fill="url(#${a})" stroke="#c9c9cd" stroke-width=".7" stroke-linejoin="round"/><path transform="translate(${t} ${t})" d="M${c / 2 - 1} 3.2Q${r / 2} 1.6 ${r - c / 2 + 1} 3.2" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/>`)),
        s.insertAdjacentHTML(
            "afterbegin",
            `<svg class="bg" width="${r + 2 * t}" height="${c + 2 * t}"><defs>${h}</defs>${l}</svg>`,
        ),
        n === "dotbun")
    ) {
        s.insertAdjacentHTML(
            "beforeend",
            '<span class="ab bowsw" style="right:-10px;top:-8px"><svg width="20" height="17" viewBox="0 0 40 34"><path d="M19 11C15 6 8 3 5 6 2.5 8.5 6 12.5 12 12.8 15 13 17.5 12 19 11M19 11C22 7.5 28 5.5 30.5 7.5 32.5 9.5 28.5 12.5 24 12.6 21.5 12.7 20 11.8 19 11M18.6 12.4C17 16 14 18 13.5 21.5 13 25 15.5 27 13 31M20.4 12.6C22 15.5 25.5 17 25 20.5 24.6 23.5 21.8 24.5 23.5 28.5 24.3 30.3 26 31 27 32" fill="none" stroke="#bcadb1" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 11C15 6 8 3 5 6 2.5 8.5 6 12.5 12 12.8 15 13 17.5 12 19 11M19 11C22 7.5 28 5.5 30.5 7.5 32.5 9.5 28.5 12.5 24 12.6 21.5 12.7 20 11.8 19 11M18.6 12.4C17 16 14 18 13.5 21.5 13 25 15.5 27 13 31M20.4 12.6C22 15.5 25.5 17 25 20.5 24.6 23.5 21.8 24.5 23.5 28.5 24.3 30.3 26 31 27 32" fill="none" stroke="#fbf3f5" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 10.3C19.6 9.5 21.2 10.4 20.7 11.9 20.2 13.2 18.3 13 17.9 11.8 17.7 11.1 17.8 10.6 18 10.3Z" fill="#f7eef0" stroke="#bcadb1" stroke-width="1"/></svg></span>',
        );
        const o = s.querySelector(".db"),
            u = setInterval(
                () => {
                    if (!o.isConnected) {
                        clearInterval(u);
                        return;
                    }
                    (o.classList.add("bl"),
                        setTimeout(() => o.classList.remove("bl"), 160));
                },
                2600 + Math.random() * 1400,
            );
    }
    (n === "cat" &&
        s.insertAdjacentHTML(
            "beforeend",
            `<span class="ab hit" style="right:-9px;top:-9px"><svg width="9" height="8"><path d="M1 6.4 3 4.4M4.6 3.4 4.9.8M6.2 5 8.6 3.4" stroke="${Rn}" stroke-width=".9" stroke-linecap="round"/></svg></span>`,
        ),
        n === "think" &&
            s.insertAdjacentHTML(
                "beforeend",
                `<span class="ab dots" style="right:4px;top:-5px;display:flex;gap:1.5px">${'<i style="width:1.6px;height:1.6px;border-radius:50%;background:#9a9a9f;display:block"></i>'.repeat(3)}</span>`,
            ));
}
function Gr(s = "") {
    const n = "#b54a3f",
        t = "Songti SC,STSong,serif",
        r = [..."每日一签"]
            .map(
                (c, a) =>
                    `<text x="${23 + a * 15.3}" y="30.5" text-anchor="middle" font-family="${t}" font-weight="600" font-size="13.5" fill="${n}">${c}</text>`,
            )
            .join("");
    return `<svg viewBox="0 0 92 50"><defs><filter id="pmk${zs}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="${Qr(s) % 40}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.15 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="c"/><feTurbulence type="fractalNoise" baseFrequency=".07" seed="5" result="w"/><feDisplacementMap in="c" in2="w" scale="1.6"/></filter></defs><g filter="url(#pmk${zs++})"><ellipse cx="46" cy="25" rx="43" ry="22.5" fill="none" stroke="${n}" stroke-width="2.2"/><ellipse cx="46" cy="25" rx="39.2" ry="19" fill="none" stroke="${n}" stroke-width=".7"/>${r}</g></svg>`;
}
const zn = {
        大吉: "大顺",
        中吉: "可期",
        小吉: "渐好",
        吉: "平安",
        末吉: "守心",
    },
    we = [
        { id: "s1", n: "ovo", r: "SSR", k: "sx", x: "dotbun", m: 1 },
        { id: "s2", n: "owo", r: "SSR", k: "sx", x: "cloud", m: 1 },
        { id: "s3", n: "ˊ-ω-ˋ", r: "SSR", k: "sx", x: "think", m: 1 },
        { id: "s4", n: "(♯｀∧´)", r: "SSR", k: "sx", x: "cat", m: 1 },
        { id: "s5", n: "ㅎㅎ", r: "SSR", k: "sx", x: "gloss" },
        { id: "a1", n: "坏情绪", r: "SR", c: "ear" },
        { id: "a2", n: "老公奴", r: "SR", c: "pxh" },
        { id: "a3", n: "老婆奴", r: "SR", c: "pxh" },
        { id: "a4", n: "Puppy", r: "SR", c: "dog" },
        { id: "a5", n: "家有一犬", r: "SR", c: "paw" },
        { id: "a6", n: "再厉害点保护你", r: "SR", c: "cld" },
        { id: "a7", n: "对我好疏远是怎么啦", r: "SR", c: "cld" },
        { id: "b1", n: "路过一下", r: "R", c: "bub" },
        { id: "b2", n: "小透明", r: "R", c: "chk" },
        { id: "b3", n: "狗大王", r: "R", c: "soft" },
        { id: "b4", n: "勿扰模式", r: "R", c: "chk on" },
        { id: "b5", n: "白开水", r: "R", c: "bub" },
        { id: "b6", n: "薄荷水", r: "R", c: "soft" },
        { id: "b7", n: "唤水剑", r: "R", c: "soft" },
        { id: "b8", n: "摸鱼区区长", r: "R", c: "zz" },
    ],
    It = {
        text: {
            name: "文本类",
            sub: "世界书 · 提示词 · 人设",
            tiers: [
                ["寸心知", 3, 0],
                ["笔生花", 10, 150],
                ["惊风雨", 25, 1e3],
            ],
            src: [
                ["寸心知", "杜甫《偶题》：「文章千古事，得失寸心知。」"],
                [
                    "笔生花",
                    "《开元天宝遗事》：李白「梦所用之笔头上生花，后天才赡逸」。",
                ],
                [
                    "惊风雨",
                    "杜甫《寄李十二白二十韵》：「笔落惊风雨，诗成泣鬼神。」",
                ],
            ],
        },
        art: {
            name: "美化类",
            sub: "聊天美化 · 主题 · 小组件",
            tiers: [
                ["总相宜", 3, 0],
                ["有无中", 10, 150],
                ["玉生烟", 25, 1e3],
            ],
            src: [
                ["总相宜", "苏轼《饮湖上初晴后雨》：「淡妆浓抹总相宜。」"],
                ["有无中", "王维《汉江临泛》：「江流天地外，山色有无中。」"],
                ["玉生烟", "李商隐《锦瑟》：「蓝田日暖玉生烟。」"],
            ],
        },
    },
    Ln = [
        ["大吉", ["长风破浪会有时", "直挂云帆济沧海"]],
        ["中吉", ["行到水穷处", "坐看云起时"]],
        ["小吉", ["晚来天欲雪", "能饮一杯无"]],
        ["吉", ["海内存知己", "天涯若比邻"]],
        ["中吉", ["山重水复疑无路", "柳暗花明又一村"]],
        ["末吉", ["莫愁前路无知己", "天下谁人不识君"]],
    ],
    An = [
        "回一条拖了很久的消息",
        "把房间收拾出一角",
        "早点睡",
        "给喜欢的角色写一段",
        "出门走一小会儿",
        "换一套新的聊天美化",
    ],
    In = [
        "熬夜改同一句话",
        "和自己较劲",
        "空腹喝咖啡",
        "一直刷手机",
        "把话憋着",
    ],
    On = ["雾灰", "燕麦", "米白", "银灰", "墨色"],
    _n = ["旧耳机", "一杯热水", "便利贴", "围巾", "一颗糖"],
    Ee = Object.fromEntries(we.map((s) => [s.id, s])),
    Be = (s) =>
        String(s).replace(
            /[&<>]/g,
            (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[n],
        ),
    Zr = (s) => !/[一-鿿]/.test(s);
function dn(s, { foil: n = !1 } = {}) {
    const t = Zr(s.n)
        ? `<span class="k${n ? " foil" : ""}">${Be(s.n)}</span>`
        : n
          ? `<span class="foil">${Be(s.n)}</span>`
          : Be(s.n);
    return s.k === "sx"
        ? `<span class="sx" data-x="${s.x}">${t}</span>`
        : s.c === "pxh"
          ? `<span class="t pxh"><i></i>${t}</span>`
          : s.c === "paw"
            ? `<span class="t paw">${t}<svg viewBox="0 0 10 10"><circle cx="2" cy="4" r="1.3"/><circle cx="4" cy="2" r="1.3"/><circle cx="6.5" cy="2" r="1.3"/><circle cx="8.3" cy="4.2" r="1.3"/><ellipse cx="5.2" cy="7" rx="2.6" ry="2.2"/></svg></span>`
            : s.c === "zz"
              ? `<span class="t zz">${t}<i>zZ</i></span>`
              : `<span class="t ${s.c}">${t}</span>`;
}
const Yr = (s) => /^[\u4e00-\u9fff]+$/.test(s);
function Re(s, { foil: n = !1, back: t = !1 } = {}) {
    const r = t ? "back" : s.r.toLowerCase() === "r" ? "" : s.r.toLowerCase(),
        c = !Yr(s.n),
        a = t ? "?" : s.n,
        i =
            c || t
                ? `<span${n ? ' class="foil"' : ""}>${Be(a)}</span>`
                : `<span>${[...a].map((l) => `<i${n ? ' class="foil"' : ""}>${Be(l)}</i>`).join("")}</span>`;
    return `<i class="vt ${r} ${c || t ? "kao" : ""}"><b>${i}<u>${t ? "" : s.r}</u></b></i>`;
}
function Ot(s, n) {
    const t = It[s].tiers[n];
    return `<span class="w${n ? " w" + (n + 1) : ""}">${t[0]}</span>`;
}
function Jr(s) {
    const n = String(s || "");
    if (!n) return "";
    const t = n.match(/^p:(text|art):([0-2])$/);
    if (t) return Ot(t[1], +t[2]);
    const r = Ee[n.replace(/\*$/, "")];
    return r ? dn(r, { foil: n.endsWith("*") }) : "";
}
function mn(s) {
    s &&
        s.querySelectorAll(".sx:not([data-done])").forEach((n) => {
            ((n.dataset.done = 1), qr(n));
        });
}
const Dn = [
        ".....X..X..X.....",
        "....X.X.X.X.X....",
        "....X.X.X.X.X....",
        "....X.X.X.X.X....",
        "..XXXXXXXXXXXXX..",
        "..X...........X..",
        "..X...........X..",
        "..X.XXXXXXXXX.X..",
        "..X...........X..",
        "..X...........X..",
        "..X...........X..",
        "..X...........X..",
        "..X...........X..",
        "...X.........X...",
        "....XXXXXXXXX....",
    ],
    Vr = [
        "........X........",
        "........X........",
        "........X........",
        "........X........",
        ".....X..X..X.....",
        "....X.X...X.X....",
        "....X.X...X.X....",
        "....X.X...X.X....",
        "..XXXXXXXXXXXXX..",
        "..X...........X..",
        "..X.XXXXXXXXX.X..",
        "..X...........X..",
        "..X...........X..",
        "...X.........X...",
        "....XXXXXXXXX....",
    ],
    He = (s, n, t = "#4a4a4a") => {
        let r = "";
        return (
            s.forEach((c, a) =>
                [...c].forEach((i, l) => {
                    i === "X" &&
                        (r += `<circle cx="${l * n + n / 2}" cy="${a * n + n / 2}" r="${n * 0.34}"/>`);
                }),
            ),
            `<svg width="${s[0].length * n}" height="${s.length * n}" fill="${t}">${r}</svg>`
        );
    },
    Qr = (s) => [...s].reduce((n, t) => (n * 31 + t.charCodeAt(0)) >>> 0, 7);
function ec(s) {
    const n = Number(s == null ? void 0 : s.seed) >>> 0,
        t = Ln[n % Ln.length];
    return {
        no: (s == null ? void 0 : s.no) || 1 + (n % 64),
        lv: t[0],
        vs: t[1],
        yi: An[n % An.length],
        ji: In[(n >>> 3) % In.length],
        color: On[(n >>> 5) % On.length],
        item: _n[(n >>> 7) % _n.length],
        hour: `${String(9 + (n % 13)).padStart(2, "0")}:00`,
    };
}
const sc = (s) =>
    s.n === 1
        ? ["NEW", `${s.rarity} · 第一期`]
        : s.n === 3
          ? ["珍藏版", `第 ${s.n} 张 · 字变成了银色烫印`]
          : s.n < 3
            ? [`第 ${s.n} 张`, `再 ${3 - s.n} 张成珍藏`]
            : [`第 ${s.n} 张`, `换成碎片 +${Hr[s.rarity]}`];
const Ls = () => {
        const s = new Date();
        return `${s.getFullYear()}-${s.getMonth() + 1}-${s.getDate()}`;
    },
    Fn = "litot_fortune_pop_v1",
    nc = () =>
        typeof matchMedia == "function" &&
        matchMedia("(prefers-reduced-motion: reduce)").matches,
    Bn = {
        no_tickets: "签不够了",
        profile_required: "先设置社区资料（昵称）再戴称呼",
        not_owned: "还没有这个称呼",
        not_reached: "还没达成",
        no_shards: "碎片不够",
    },
    Ke = (s) => {
        var n;
        return (
            Bn[s == null ? void 0 : s.message] ||
            Bn[
                (n = s == null ? void 0 : s.payload) == null ? void 0 : n.error
            ] ||
            ((s == null ? void 0 : s.status) === 429
                ? "操作太频繁，歇一会儿"
                : "网络不太好，稍后再试")
        );
    };
function Ns({ code: s }) {
    const n = f.useRef(null),
        t = Jr(s);
    return (
        f.useLayoutEffect(() => {
            n.current && ((n.current.innerHTML = t), mn(n.current));
        }, [t]),
        t ? e.jsx("span", { className: "ttg", ref: n }) : null
    );
}
function hs({ html: s, className: n = "", tag: t = "span", ...r }) {
    const c = f.useRef(null);
    return (
        f.useLayoutEffect(() => {
            c.current && ((c.current.innerHTML = s), mn(c.current));
        }, [s]),
        e.jsx(t, { ref: c, className: n, ...r })
    );
}
function tc(s) {
    const [n, t] = f.useState(null),
        r = f.useCallback(
            () =>
                _r()
                    .then(t)
                    .catch(() => {}),
            [],
        );
    return (
        f.useEffect(() => {
            s && r();
        }, [s, r]),
        [n, t, r]
    );
}
function ac(s) {
    var n;
    if (!s || ((n = s.state) != null && n.checkedToday)) return !1;
    try {
        if (localStorage.getItem(Fn) === Ls()) return !1;
        localStorage.setItem(Fn, Ls());
    } catch {}
    return !0;
}
function ys({ title: s, onBack: n, right: t, children: r, className: c = "" }) {
    return e.jsxs("div", {
        className: `cm-layer ttp ${c}`,
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsxs("button", {
                        className: "cm-back",
                        onClick: n,
                        children: [
                            e.jsx(pe, { size: 22, weight: "bold" }),
                            "返回",
                        ],
                    }),
                    e.jsx("b", { children: s }),
                    e.jsx("span", { className: "cm-nav-r", children: t }),
                ],
            }),
            e.jsx("div", {
                className: "cm-scroll",
                children: e.jsx("div", { className: "tt-col", children: r }),
            }),
        ],
    });
}
const Hn = "日一二三四五六";
function _t({ st: s, todayAt: n, checked: t, streak: r, small: c = !1 }) {
    const a = new Date();
    return e.jsxs("div", {
        className: c ? "nws sk" : "stamps sk",
        children: [
            [0, 1, 2, 3, 4, 5, 6].map((i) => {
                const l = i === n,
                    h = i < s,
                    o = new Date(
                        a.getFullYear(),
                        a.getMonth(),
                        a.getDate() + (i - n),
                    );
                return e.jsx(
                    "span",
                    {
                        className: `${h ? "on" : ""}${l ? " today" : ""}`,
                        "aria-label": `周${Hn[o.getDay()]}${l ? "，今天" : ""}${h ? "，已签" : ""}`,
                        children: Hn[o.getDay()],
                    },
                    i,
                );
            }),
            !c &&
                e.jsxs("small", {
                    children: [
                        e.jsxs("b", { children: ["连签 ", r, " 天"] }),
                        t ? "今天已签" : "今天还没签",
                    ],
                }),
        ],
    });
}
function rc({ t: s, onOpen: n }) {
    const t = s == null ? void 0 : s.state,
        r = s ? Object.keys(s.owned || {}).length : 0;
    return e.jsxs("div", {
        className: "ttp rows",
        children: [
            e.jsxs("div", {
                className: "grp",
                children: [
                    e.jsxs("button", {
                        className: "row",
                        onClick: () => n("fortune"),
                        children: [
                            e.jsx("span", {
                                className: "ico",
                                children: e.jsxs("svg", {
                                    viewBox: "0 0 24 24",
                                    children: [
                                        e.jsx("path", {
                                            d: "M9 10.5V4.5M12 10.5V3M15 10.5V5.5",
                                        }),
                                        e.jsx("path", {
                                            d: "M6 10.5h12l-1.4 9.2a1.5 1.5 0 0 1-1.5 1.3H8.9a1.5 1.5 0 0 1-1.5-1.3z",
                                        }),
                                    ],
                                }),
                            }),
                            e.jsx("span", {
                                className: "lbl",
                                children: "今日运势",
                            }),
                            e.jsx("em", {
                                children: t
                                    ? t.checkedToday
                                        ? "已抽"
                                        : e.jsxs(e.Fragment, {
                                              children: [
                                                  e.jsx("i", {}),
                                                  "未抽",
                                              ],
                                          })
                                    : "",
                            }),
                            e.jsx("svg", {
                                className: "chev",
                                viewBox: "0 0 8 13",
                                children: e.jsx("path", {
                                    d: "M1.5 1.5 6.5 6.5 1.5 11.5",
                                }),
                            }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: "row",
                        onClick: () => n("draw"),
                        children: [
                            e.jsx("span", {
                                className: "ico",
                                children: e.jsxs("svg", {
                                    viewBox: "0 0 24 24",
                                    children: [
                                        e.jsx("path", {
                                            d: "M3.5 12 8 6.5h12.5v11H8z",
                                        }),
                                        e.jsx("circle", {
                                            cx: "9.3",
                                            cy: "12",
                                            r: "1.2",
                                        }),
                                        e.jsx("path", { d: "M12.5 12h5" }),
                                    ],
                                }),
                            }),
                            e.jsx("span", {
                                className: "lbl",
                                children: "抽称呼",
                            }),
                            e.jsx("em", {
                                children: t ? `签 × ${t.tickets}` : "",
                            }),
                            e.jsx("svg", {
                                className: "chev",
                                viewBox: "0 0 8 13",
                                children: e.jsx("path", {
                                    d: "M1.5 1.5 6.5 6.5 1.5 11.5",
                                }),
                            }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: "row",
                        onClick: () => n("mine"),
                        children: [
                            e.jsx("span", {
                                className: "ico",
                                children: e.jsxs("svg", {
                                    viewBox: "0 0 24 24",
                                    children: [
                                        e.jsx("rect", {
                                            x: "4",
                                            y: "5",
                                            width: "16",
                                            height: "14",
                                            rx: "2",
                                        }),
                                        e.jsx("path", { d: "M8 10h8M8 14h5" }),
                                    ],
                                }),
                            }),
                            e.jsx("span", {
                                className: "lbl",
                                children: "我的称呼",
                            }),
                            e.jsx("em", {
                                children: s ? `${r} / ${we.length}` : "",
                            }),
                            e.jsx("svg", {
                                className: "chev",
                                viewBox: "0 0 8 13",
                                children: e.jsx("path", {
                                    d: "M1.5 1.5 6.5 6.5 1.5 11.5",
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "gfoot",
                children: "每天看一次运势就算签到，得到 1 张签。",
            }),
        ],
    });
}
const cc = [
        "Jan.",
        "Feb.",
        "Mar.",
        "Apr.",
        "May",
        "Jun.",
        "Jul.",
        "Aug.",
        "Sep.",
        "Oct.",
        "Nov.",
        "Dec.",
    ],
    ic = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
function lc({ t: s, setT: n, onBack: t, onDraw: r, toast: c }) {
    var P, X, b;
    const a = new Date(),
        i =
            !!((P = s == null ? void 0 : s.state) != null && P.checkedToday) &&
            !!(s != null && s.fortune),
        [l, h] = f.useState(i ? "shown" : "idle"),
        o = f.useRef(null),
        u = f.useRef(null),
        m = f.useRef([]),
        x = (N, T) => m.current.push(setTimeout(N, T));
    (f.useEffect(() => () => m.current.forEach(clearTimeout), []),
        f.useEffect(() => {
            i && l === "idle" && h("shown");
        }, [i, l]));
    const d = s != null && s.fortune ? ec(s.fortune) : null,
        j =
            ((X = s == null ? void 0 : s.state) == null ? void 0 : X.streak) ||
            0,
        g = !!((b = s == null ? void 0 : s.state) != null && b.checkedToday),
        w = g ? ((j - 1) % 7) + 1 : j % 7,
        v = g ? w - 1 : w,
        $ = f.useCallback(async () => {
            if (l !== "idle") return;
            h("shaking");
            const N = o.current,
                T = Dr().catch((A) => {
                    var U;
                    return (U = A == null ? void 0 : A.payload) != null &&
                        U.fortune
                        ? A.payload
                        : Promise.reject(A);
                }),
                M = nc();
            N &&
                !M &&
                (N.classList.remove("idle"),
                N.classList.add("fast"),
                x(() => {
                    (N.classList.remove("fast"), (N.innerHTML = He(Vr, 7)));
                }, 900),
                x(() => {
                    N.style.opacity = 0;
                }, 1400));
            try {
                const [A] = await Promise.all([
                    T,
                    new Promise((U) => setTimeout(U, M ? 0 : 1750)),
                ]);
                (n((U) => ({
                    ...(U || {}),
                    state: A.state,
                    fortune: A.fortune,
                })),
                    A.gained > 1 &&
                        (c == null ||
                            c(`连续 7 天，多得 ${A.gained - 1} 张签`)),
                    h(M ? "shown" : "anim"),
                    navigator.vibrate && navigator.vibrate(18));
            } catch (A) {
                (c == null || c(Ke(A), "error"),
                    h("idle"),
                    N &&
                        ((N.style.opacity = ""),
                        (N.className = "tube idle"),
                        (N.innerHTML = He(Dn, 7))));
            }
        }, [l, n, c]);
    (f.useEffect(() => {
        if (l !== "idle") return;
        let N = 0;
        const T = (M) => {
            const A = M.accelerationIncludingGravity;
            if (!A) return;
            Math.abs(A.x) + Math.abs(A.y) + Math.abs(A.z) > 32 &&
                Date.now() - N > 2e3 &&
                ((N = Date.now()), $());
        };
        return (
            window.addEventListener("devicemotion", T),
            () => window.removeEventListener("devicemotion", T)
        );
    }, [l, $]),
        f.useLayoutEffect(() => {
            const N = u.current;
            if (!N || !d) return;
            const T = [...N.querySelectorAll(".lv span")],
                M = N.querySelector(".seal"),
                A = [...N.querySelectorAll(".blk")],
                U = N.querySelector(".redmark");
            if (l === "shown") {
                (T.forEach((B) => B.classList.add("in")),
                    M == null || M.classList.add("in"),
                    A.forEach((B) => B.classList.add("in")),
                    U && (U.className = "redmark still"));
                return;
            }
            if (l !== "anim") return;
            const ae = N.querySelector(".slip");
            (ae == null || ae.classList.add("unroll"),
                T.forEach((B, ge) =>
                    x(() => B.classList.add("in"), 600 + ge * 220),
                ));
            const V = 600 + T.length * 220;
            (x(() => (M == null ? void 0 : M.classList.add("in")), V + 100),
                A.forEach((B, ge) =>
                    x(() => B.classList.add("in"), V + 450 + ge * 140),
                ),
                x(
                    () => {
                        U && (U.className = "redmark on");
                        const B = N.querySelector(".side");
                        (B == null || B.classList.remove("thud"),
                            B == null || B.offsetWidth,
                            B == null || B.classList.add("thud"),
                            navigator.vibrate && navigator.vibrate(22));
                    },
                    V + 450 + A.length * 140 + 250,
                ),
                x(() => h("shown"), V + 1600));
        }, [l]));
    const z = l === "anim" || l === "shown";
    return e.jsxs(ys, {
        title: "今日运势",
        onBack: t,
        right: e.jsx("span", {
            className: "mono-r",
            children: z && d ? `NO.${d.no}` : "NO.—",
        }),
        children: [
            e.jsxs("div", {
                className: "date",
                children: [
                    e.jsxs("b", {
                        children: [cc[a.getMonth()], " ", a.getDate()],
                    }),
                    e.jsxs("span", {
                        children: [
                            ic[a.getDay()],
                            e.jsx("br", {}),
                            a.getFullYear(),
                        ],
                    }),
                ],
            }),
            e.jsx(_t, { st: w, todayAt: v, checked: g, streak: j }),
            !z &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsxs("div", {
                            className: "stage",
                            onClick: $,
                            children: [
                                e.jsx("span", {
                                    className: "cn tl",
                                    children: "DAILY",
                                }),
                                e.jsx("span", {
                                    className: "cn tr",
                                    children: "( ˘ᵕ˘ )",
                                }),
                                e.jsx("span", {
                                    className: "cn bl",
                                    children: "FORTUNE",
                                }),
                                e.jsxs("span", {
                                    className: "cn br",
                                    children: [
                                        a.getMonth() + 1,
                                        "·",
                                        a.getDate(),
                                    ],
                                }),
                                e.jsx("span", {
                                    className: "tube idle",
                                    ref: o,
                                    dangerouslySetInnerHTML: {
                                        __html: He(Dn, 7),
                                    },
                                }),
                            ],
                        }),
                        e.jsx("div", {
                            className: "hint",
                            children: "TAP BELOW · OR SHAKE YOUR PHONE",
                        }),
                    ],
                }),
            z &&
                d &&
                e.jsxs("div", {
                    className: "res on",
                    ref: u,
                    children: [
                        e.jsxs("div", {
                            className: "slip",
                            children: [
                                e.jsxs("span", {
                                    className: "no",
                                    children: ["NO.", d.no],
                                }),
                                e.jsx("span", {
                                    className: "lv",
                                    children: [...d.lv].map((N, T) =>
                                        e.jsx("span", { children: N }, T),
                                    ),
                                }),
                                e.jsx("span", { className: "dv" }),
                                e.jsx("span", {
                                    className: "vs",
                                    children: d.vs.map((N, T) =>
                                        e.jsx(
                                            "span",
                                            {
                                                children: [...N].map((M, A) =>
                                                    e.jsx(
                                                        "i",
                                                        {
                                                            style: {
                                                                fontStyle:
                                                                    "normal",
                                                            },
                                                            children: M,
                                                        },
                                                        A,
                                                    ),
                                                ),
                                            },
                                            T,
                                        ),
                                    ),
                                }),
                                e.jsxs("span", {
                                    className: "seal",
                                    children: [
                                        (zn[d.lv] || "可期")[0],
                                        e.jsx("br", {}),
                                        (zn[d.lv] || "可期")[1],
                                    ],
                                }),
                            ],
                        }),
                        e.jsxs("div", {
                            className: "side",
                            style: { position: "relative" },
                            children: [
                                e.jsx("span", {
                                    className: "redmark",
                                    dangerouslySetInnerHTML: {
                                        __html: Gr(s.fortune.day || Ls()),
                                    },
                                }),
                                e.jsxs("div", {
                                    className: "blk",
                                    children: [
                                        e.jsx("small", { children: "宜" }),
                                        e.jsx("p", { children: d.yi }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "blk",
                                    children: [
                                        e.jsx("small", { children: "忌" }),
                                        e.jsx("p", { children: d.ji }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "blk",
                                    children: [
                                        e.jsx("small", { children: "LUCKY" }),
                                        e.jsxs("dl", {
                                            className: "luck",
                                            children: [
                                                e.jsx("dt", { children: "色" }),
                                                e.jsx("dd", {
                                                    children: d.color,
                                                }),
                                                e.jsx("dt", { children: "物" }),
                                                e.jsx("dd", {
                                                    children: d.item,
                                                }),
                                                e.jsx("dt", { children: "时" }),
                                                e.jsx("dd", {
                                                    children: d.hour,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "blk",
                                    style: {
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    },
                                    children: [
                                        e.jsx("small", {
                                            style: { margin: 0 },
                                            children: "得到",
                                        }),
                                        e.jsxs("span", {
                                            className: "chit",
                                            children: [
                                                e.jsx("s", { children: "签" }),
                                                e.jsxs("span", {
                                                    children: [
                                                        "+1 · 共 ",
                                                        s.state.tickets,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            e.jsx("div", {
                className: "bottom",
                children: z
                    ? e.jsxs(e.Fragment, {
                          children: [
                              e.jsxs("div", {
                                  className: "btns",
                                  children: [
                                      e.jsx("button", {
                                          className: "btn o",
                                          onClick: () =>
                                              c == null
                                                  ? void 0
                                                  : c("长按截图就能存下来"),
                                          children: "存图",
                                      }),
                                      e.jsx("button", {
                                          className: "btn",
                                          onClick: r,
                                          children: "去抽称呼",
                                      }),
                                  ],
                              }),
                              e.jsx("span", {
                                  className: "sub",
                                  children: "明天 0 点刷新",
                              }),
                          ],
                      })
                    : e.jsxs(e.Fragment, {
                          children: [
                              e.jsx("button", {
                                  className: "btn",
                                  disabled: l !== "idle" || !s,
                                  onClick: $,
                                  children: "摇 一 签",
                              }),
                              e.jsx("span", {
                                  className: "sub",
                                  children: "抽完得到 1 张签，可以用来抽称呼",
                              }),
                          ],
                      }),
            }),
        ],
    });
}
const oc = ["s2", "a1", "b3", "s4", "a5", "b6"];
function dc({
    t: s,
    setT: n,
    onBack: t,
    onMine: r,
    onRules: c,
    onWorn: a,
    toast: i,
}) {
    const l = s == null ? void 0 : s.state,
        [h, o] = f.useState(null),
        [u, m] = f.useState(!1),
        x = s ? Object.keys(s.owned || {}).length : 0,
        d = async (g) => {
            if (!(u || !l || l.tickets < g)) {
                m(!0);
                try {
                    const w = await Fr(g);
                    (n((v) => {
                        const $ = { ...((v == null ? void 0 : v.owned) || {}) };
                        return (
                            w.results.forEach((z) => {
                                $[z.id] = Math.max($[z.id] || 0, z.n);
                            }),
                            { ...(v || {}), state: w.state, owned: $ }
                        );
                    }),
                        o({ results: w.results, n: g, key: Date.now() }));
                } catch (w) {
                    i == null || i(Ke(w), "error");
                } finally {
                    m(!1);
                }
            }
        },
        j = l ? l.pity : 0;
    return e.jsxs(ys, {
        title: "抽称呼",
        onBack: t,
        right: e.jsxs("span", {
            className: "mono-r",
            children: ["签 × ", (l == null ? void 0 : l.tickets) ?? "—"],
        }),
        children: [
            e.jsxs("div", {
                className: "poolhead",
                children: [
                    e.jsx("span", {
                        className: "bun",
                        dangerouslySetInnerHTML: { __html: He(on, 3.2) },
                    }),
                    e.jsxs("span", {
                        children: [
                            e.jsxs("small", {
                                children: ["POOL 01 · ", we.length, " TITLES"],
                            }),
                            e.jsx("b", { children: "Vol. I" }),
                            e.jsx("span", {
                                className: "d",
                                children: "一期两个月",
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "rack",
                children: [
                    e.jsx("span", { className: "ln" }),
                    e.jsx("div", {
                        className: "hgs",
                        children: oc.map((g, w) =>
                            e.jsx(
                                hs,
                                {
                                    className: "hg",
                                    style: {
                                        "--l": `${10 + (w % 2) * 8}px`,
                                        animationDelay: `${-w * 0.7}s`,
                                    },
                                    html: Re(Ee[g]),
                                },
                                g,
                            ),
                        ),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "rates",
                children: [
                    e.jsxs("span", {
                        children: [
                            e.jsx("small", { children: "SSR" }),
                            e.jsx("b", { children: "1%" }),
                        ],
                    }),
                    e.jsxs("span", {
                        children: [
                            e.jsx("small", { children: "SR" }),
                            e.jsx("b", { children: "10%" }),
                        ],
                    }),
                    e.jsxs("span", {
                        children: [
                            e.jsx("small", { children: "R" }),
                            e.jsx("b", { children: "89%" }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "pity",
                children: [
                    e.jsx("span", { children: "PITY" }),
                    e.jsx("span", {
                        className: "track",
                        children: e.jsx("b", {
                            style: {
                                width: `${Math.min(100, (j / ss) * 100)}%`,
                            },
                        }),
                    }),
                    e.jsxs("span", { children: [j, " / ", ss] }),
                ],
            }),
            e.jsxs("button", {
                className: "more",
                onClick: r,
                children: [
                    e.jsxs("span", {
                        children: ["这一期 ", we.length, " 个 · 已有 ", x],
                    }),
                    e.jsx("i", { children: "›" }),
                ],
            }),
            e.jsx("div", {
                className: "rh",
                style: { paddingTop: 12 },
                children: e.jsx("button", {
                    className: "sub",
                    style: { margin: 0 },
                    onClick: c,
                    children: e.jsx("u", { children: "规则与概率" }),
                }),
            }),
            e.jsxs("div", {
                className: "bottom",
                children: [
                    e.jsxs("div", {
                        className: "btns",
                        children: [
                            e.jsxs("button", {
                                className: "btn o",
                                disabled: u || !l || l.tickets < 1,
                                onClick: () => d(1),
                                children: [
                                    "抽一次 ",
                                    e.jsx("small", { children: "×1" }),
                                ],
                            }),
                            e.jsxs("button", {
                                className: "btn",
                                disabled: u || !l || l.tickets < 10,
                                onClick: () => d(10),
                                children: [
                                    "十 连 ",
                                    e.jsx("small", { children: "×10" }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        className: "sub",
                        children: [
                            "十连至少一个 SR · ",
                            ss,
                            " 次内必出 SSR · 每天看运势得签",
                        ],
                    }),
                ],
            }),
            h &&
                e.jsx(
                    mc,
                    {
                        results: h.results,
                        canAgain: ((l == null ? void 0 : l.tickets) || 0) >= 1,
                        myName: s == null ? void 0 : s.myName,
                        onClose: () => o(null),
                        onAgain: () => {
                            (o(null), d(1));
                        },
                        onWear: async (g) => {
                            try {
                                const w = await At(g);
                                (n((v) => ({ ...(v || {}), title: w.title })),
                                    a == null || a(w.title),
                                    i == null || i("已戴上"));
                            } catch (w) {
                                i == null || i(Ke(w), "error");
                            }
                            o(null);
                        },
                    },
                    h.key,
                ),
        ],
    });
}
function mc({
    results: s,
    canAgain: n,
    myName: t,
    onClose: r,
    onAgain: c,
    onWear: a,
}) {
    const i = s.length === 1,
        l = f.useRef(null),
        [h, o] = f.useState(!1),
        [u, m] = f.useState(!1),
        [x, d] = f.useState(!1),
        j = f.useRef([]),
        g = (b, N) => j.current.push(setTimeout(b, N));
    f.useEffect(() => () => j.current.forEach(clearTimeout), []);
    const w = s
        .slice()
        .sort(
            (b, N) =>
                ["R", "SR", "SSR"].indexOf(N.rarity) -
                ["R", "SR", "SSR"].indexOf(b.rarity),
        )[0];
    f.useLayoutEffect(() => {
        const b = l.current;
        if (b)
            if ((mn(b), i)) {
                const N = s[0],
                    T = b.querySelector(".face.front .bmz"),
                    M = b.querySelector(".flip");
                (M.style.setProperty(
                    "--fw",
                    `${Math.max(T.offsetWidth * 1.7, 40)}px`,
                ),
                    M.style.setProperty("--fh", `${T.offsetHeight * 1.7}px`),
                    b
                        .querySelector(".verdict")
                        .style.setProperty(
                            "--vt",
                            `${30 + 60 + T.offsetHeight * 1.7 + 30}px`,
                        ),
                    g(() => {
                        var A;
                        if (
                            (N.rarity === "SR" && M.classList.add("glint"),
                            N.rarity === "SSR")
                        ) {
                            (o(!0),
                                (A = b.querySelector(".ripple")) == null ||
                                    A.classList.add("go"));
                            const U = b.querySelector(".card3d");
                            (U.classList.remove("drop"),
                                U.classList.add("shake"));
                        }
                    }, 1e3),
                    g(
                        () => {
                            (M.classList.add("done"), g(() => d(!0), 550));
                        },
                        N.rarity === "R" ? 1150 : 1700,
                    ));
            } else
                (b.querySelectorAll(".ten .flip").forEach((N) => {
                    const T = N.querySelector(".face.front .vt"),
                        M = N.querySelector(".face.back .vt");
                    (N.style.setProperty(
                        "--fw",
                        `${Math.max(T.offsetWidth, 36)}px`,
                    ),
                        N.style.setProperty(
                            "--fh",
                            `${Math.max(T.offsetHeight, M.offsetHeight)}px`,
                        ),
                        (M.style.width = `${T.offsetWidth}px`),
                        (M.style.height = `${T.offsetHeight}px`));
                }),
                    requestAnimationFrame(() =>
                        b.querySelectorAll(".slot").forEach((N) => {
                            ((N.style.opacity = 1),
                                (N.style.transform = "none"));
                        }),
                    ));
    }, []);
    const v = (b) => {
            var M, A;
            if (!b || b.classList.contains("done")) return;
            const N = s[+b.dataset.i];
            (N.rarity === "SSR"
                ? ((A = (M = b.parentElement).animate) == null ||
                      A.call(
                          M,
                          [
                              { transform: "rotate(-6deg)" },
                              { transform: "rotate(6deg)" },
                              { transform: "rotate(0)" },
                          ],
                          { duration: 360 },
                      ),
                  g(() => b.classList.add("done"), 380))
                : b.classList.add("done"),
                l.current.querySelectorAll(".ten .flip:not(.done)").length <=
                    (N.rarity === "SSR" ? 1 : 0) &&
                    g(() => {
                        (w.rarity === "SSR" && o(!0), m(!0));
                    }, 600));
        },
        $ = () => {
            [...l.current.querySelectorAll(".ten .flip:not(.done)")].forEach(
                (b, N) => g(() => v(b), N * 140),
            );
        },
        z = () => {
            (j.current.forEach(clearTimeout),
                (j.current = []),
                l.current
                    .querySelectorAll(".flip")
                    .forEach((b) => b.classList.add("done")),
                w.rarity === "SSR" && o(!0),
                i ? d(!0) : m(!0));
        },
        P = i ? sc(s[0]) : null,
        X = Ee[s[0].id];
    return e.jsxs("div", {
        className: `ov on ${h ? "dark" : ""}`,
        children: [
            e.jsxs("div", {
                className: "top",
                children: [
                    e.jsxs("span", { children: ["DRAW · ", s.length] }),
                    e.jsx("button", { onClick: z, children: "跳过 ›" }),
                ],
            }),
            e.jsxs("div", {
                className: "area",
                ref: l,
                children: [
                    e.jsx("span", { className: "ln" }),
                    i
                        ? e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("span", { className: "ripple" }),
                                  e.jsx("div", {
                                      className: "card3d drop",
                                      children: e.jsx("div", {
                                          className: "flip",
                                          children: e.jsxs("div", {
                                              className: "in",
                                              children: [
                                                  e.jsx("div", {
                                                      className: "face back",
                                                      children: e.jsx("span", {
                                                          className: "bmz",
                                                          style: { zoom: 1.7 },
                                                          dangerouslySetInnerHTML:
                                                              {
                                                                  __html: Re(
                                                                      X,
                                                                      {
                                                                          back: !0,
                                                                      },
                                                                  ),
                                                              },
                                                      }),
                                                  }),
                                                  e.jsx("div", {
                                                      className: "face front",
                                                      children: e.jsx("span", {
                                                          className: "bmz",
                                                          style: { zoom: 1.7 },
                                                          dangerouslySetInnerHTML:
                                                              {
                                                                  __html: Re(
                                                                      X,
                                                                      {
                                                                          foil:
                                                                              s[0]
                                                                                  .n >=
                                                                              3,
                                                                      },
                                                                  ),
                                                              },
                                                      }),
                                                  }),
                                              ],
                                          }),
                                      }),
                                  }),
                                  e.jsxs("div", {
                                      className: `verdict ${x ? "on" : ""}`,
                                      children: [
                                          e.jsx("b", { children: P[0] }),
                                          e.jsx("span", { children: P[1] }),
                                          e.jsxs("div", {
                                              className: "pv",
                                              style: {
                                                  position: "static",
                                                  marginTop: 22,
                                                  flexDirection: "column",
                                                  gap: 8,
                                              },
                                              children: [
                                                  e.jsx("small", {
                                                      children: "戴上是这样",
                                                  }),
                                                  e.jsxs("span", {
                                                      className: "nmx",
                                                      children: [
                                                          e.jsx("b", {
                                                              children:
                                                                  t || "我",
                                                          }),
                                                          e.jsx(hs, {
                                                              html: dn(X, {
                                                                  foil:
                                                                      s[0].n >=
                                                                      3,
                                                              }),
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              ],
                          })
                        : e.jsx("div", {
                              className: "ten",
                              children: s.map((b, N) => {
                                  const T = Ee[b.id];
                                  return e.jsxs(
                                      fs.Fragment,
                                      {
                                          children: [
                                              N === 5 &&
                                                  e.jsx("span", {
                                                      className: "row2",
                                                  }),
                                              e.jsxs("div", {
                                                  className: "slot",
                                                  style: {
                                                      opacity: 0,
                                                      transform:
                                                          "translateY(-30px)",
                                                      transition: `.4s ${N * 0.08}s`,
                                                  },
                                                  children: [
                                                      e.jsx("div", {
                                                          className: "flip",
                                                          "data-i": N,
                                                          onClick: (M) =>
                                                              v(
                                                                  M.currentTarget,
                                                              ),
                                                          children: e.jsxs(
                                                              "div",
                                                              {
                                                                  className:
                                                                      "in",
                                                                  children: [
                                                                      e.jsx(
                                                                          "div",
                                                                          {
                                                                              className:
                                                                                  "face back",
                                                                              dangerouslySetInnerHTML:
                                                                                  {
                                                                                      __html: Re(
                                                                                          T,
                                                                                          {
                                                                                              back: !0,
                                                                                          },
                                                                                      ),
                                                                                  },
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "div",
                                                                          {
                                                                              className:
                                                                                  "face front",
                                                                              dangerouslySetInnerHTML:
                                                                                  {
                                                                                      __html: Re(
                                                                                          T,
                                                                                          {
                                                                                              foil:
                                                                                                  b.n >=
                                                                                                  3,
                                                                                          },
                                                                                      ),
                                                                                  },
                                                                          },
                                                                      ),
                                                                  ],
                                                              },
                                                          ),
                                                      }),
                                                      e.jsx("em", {
                                                          className: "tg10",
                                                          children:
                                                              b.n === 1
                                                                  ? "NEW"
                                                                  : b.n === 3
                                                                    ? "珍藏"
                                                                    : `×${b.n}`,
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      },
                                      N,
                                  );
                              }),
                          }),
                ],
            }),
            e.jsxs("div", {
                className: "bottom",
                children: [
                    i &&
                        x &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsxs("div", {
                                    className: "btns",
                                    children: [
                                        e.jsxs("button", {
                                            className: "btn o",
                                            disabled: !n,
                                            onClick: c,
                                            children: [
                                                "再抽一次 ",
                                                e.jsx("small", {
                                                    children: "×1",
                                                }),
                                            ],
                                        }),
                                        e.jsx("button", {
                                            className: "btn",
                                            onClick: () => a(s[0].id),
                                            children: "戴 上",
                                        }),
                                    ],
                                }),
                                e.jsx("span", {
                                    className: "sub",
                                    children: e.jsx("u", {
                                        onClick: r,
                                        children: "收下",
                                    }),
                                }),
                            ],
                        }),
                    !i &&
                        !u &&
                        e.jsxs(e.Fragment, {
                            children: [
                                e.jsx("button", {
                                    className: "btn",
                                    onClick: $,
                                    children: "全 部 翻 开",
                                }),
                                e.jsx("span", {
                                    className: "sub",
                                    children: "点一张翻一张",
                                }),
                            ],
                        }),
                    !i &&
                        u &&
                        e.jsxs("div", {
                            className: "btns",
                            children: [
                                e.jsx("button", {
                                    className: "btn o",
                                    onClick: r,
                                    children: "收 下",
                                }),
                                e.jsxs("button", {
                                    className: "btn",
                                    onClick: () => a(w.id),
                                    children: ["戴上「", Ee[w.id].n, "」"],
                                }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
function hc({ t: s, setT: n, onBack: t, onWorn: r, toast: c }) {
    var w;
    const [a, i] = f.useState("draw"),
        l = (s == null ? void 0 : s.owned) || {},
        [h, o] = f.useState(() => Object.keys(l)[0] || we[0].id),
        u = async (v) => {
            try {
                const $ = await At(v);
                (n((z) => ({ ...(z || {}), title: $.title })),
                    r == null || r($.title),
                    c == null || c(v ? "已戴上" : "已摘下"));
            } catch ($) {
                c == null || c(Ke($), "error");
            }
        },
        m = (s == null ? void 0 : s.title) || "",
        x = m.replace(/\*$/, ""),
        d =
            ((w = s == null ? void 0 : s.state) == null ? void 0 : w.shards) ||
            0,
        j = Ee[h],
        g = l[h] || 0;
    return e.jsxs(ys, {
        title: "我的称呼",
        onBack: t,
        right: e.jsxs("span", {
            className: "mono-r",
            children: [Object.keys(l).length, " / ", we.length],
        }),
        children: [
            e.jsxs("div", {
                className: "wear",
                children: [
                    e.jsx("small", { children: "WEARING" }),
                    m
                        ? e.jsx(Ns, { code: m })
                        : e.jsx("span", {
                              style: { fontSize: 12, color: "#9a9a9a" },
                              children: "没有戴",
                          }),
                    m &&
                        e.jsx("button", {
                            onClick: () => u(""),
                            children: "摘下",
                        }),
                ],
            }),
            e.jsx("div", {
                className: "seg",
                children: [
                    ["draw", "抽签"],
                    ["text", "文本"],
                    ["art", "美化"],
                ].map(([v, $]) =>
                    e.jsx(
                        "button",
                        {
                            className: a === v ? "on" : "",
                            onClick: () => i(v),
                            children: $,
                        },
                        v,
                    ),
                ),
            }),
            a === "draw"
                ? e.jsxs(e.Fragment, {
                      children: [
                          e.jsxs("div", {
                              className: "wearpv",
                              children: [
                                  e.jsx("small", { children: "戴上的样子" }),
                                  e.jsx("b", {
                                      children:
                                          (s == null ? void 0 : s.myName) ||
                                          "我",
                                  }),
                                  e.jsx(hs, { html: dn(j, { foil: g >= 3 }) }),
                                  g
                                      ? x === h
                                          ? e.jsx("span", {
                                                className: "act on",
                                                children: "戴着",
                                            })
                                          : e.jsx("button", {
                                                className: "act",
                                                onClick: () => u(h),
                                                children: "戴上",
                                            })
                                      : e.jsx("span", {
                                            className: "act",
                                            style: {
                                                color: "#c8c8c8",
                                                textDecoration: "none",
                                            },
                                            children: "未获得",
                                        }),
                              ],
                          }),
                          ["SSR", "SR", "R"].map((v) => {
                              const $ = we.filter((z) => z.r === v);
                              return e.jsxs(
                                  fs.Fragment,
                                  {
                                      children: [
                                          e.jsxs("div", {
                                              className: "grp-h",
                                              children: [
                                                  e.jsx("span", {
                                                      children: v,
                                                  }),
                                                  e.jsxs("span", {
                                                      children: [
                                                          $.filter(
                                                              (z) => l[z.id],
                                                          ).length,
                                                          " / ",
                                                          $.length,
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          e.jsx("div", {
                                              className: "bmgrid",
                                              children: $.map((z) => {
                                                  const P = l[z.id] || 0;
                                                  return e.jsxs(
                                                      "button",
                                                      {
                                                          className: `bmcell ${P ? "" : "lock"} ${z.id === h ? "sel" : ""}`,
                                                          onClick: () =>
                                                              o(z.id),
                                                          children: [
                                                              e.jsx("span", {
                                                                  dangerouslySetInnerHTML:
                                                                      {
                                                                          __html: Re(
                                                                              z,
                                                                              {
                                                                                  foil:
                                                                                      P >=
                                                                                      3,
                                                                              },
                                                                          ),
                                                                      },
                                                              }),
                                                              e.jsx("span", {
                                                                  className:
                                                                      "cnt",
                                                                  children: P
                                                                      ? P >= 3
                                                                          ? `珍藏 ×${P}`
                                                                          : `×${P}`
                                                                      : "—",
                                                              }),
                                                          ],
                                                      },
                                                      z.id,
                                                  );
                                              }),
                                          }),
                                      ],
                                  },
                                  v,
                              );
                          }),
                          e.jsxs("div", {
                              className: "shards",
                              children: [
                                  e.jsx("span", { children: "SHARDS" }),
                                  e.jsx("span", {
                                      className: "track",
                                      children: e.jsx("b", {
                                          style: {
                                              width: `${Math.min(100, (d / ye.SR) * 100)}%`,
                                          },
                                      }),
                                  }),
                                  e.jsxs("span", {
                                      children: [d, " / ", ye.SR],
                                  }),
                              ],
                          }),
                          e.jsx("div", {
                              className: "xch",
                              children:
                                  j && ye[j.r]
                                      ? e.jsxs("button", {
                                            className: "btn o",
                                            disabled: d < ye[j.r],
                                            onClick: async () => {
                                                try {
                                                    const v = await Br(h);
                                                    (n(($) => ({
                                                        ...($ || {}),
                                                        state: v.state,
                                                        owned: v.owned,
                                                    })),
                                                        c == null ||
                                                            c(
                                                                `换到了「${j.n}」`,
                                                            ));
                                                } catch (v) {
                                                    c == null ||
                                                        c(Ke(v), "error");
                                                }
                                            },
                                            children: [
                                                "用 ",
                                                ye[j.r],
                                                " 片碎片换「",
                                                j.n,
                                                "」",
                                            ],
                                        })
                                      : e.jsx("span", {
                                            className: "sub",
                                            style: { marginTop: 0 },
                                            children:
                                                "选一个 SR 或 SSR，可以用碎片换",
                                        }),
                          }),
                      ],
                  })
                : (() => {
                      var z;
                      const v = It[a],
                          $ = ((z = s == null ? void 0 : s.prod) == null
                              ? void 0
                              : z[a]) || { posts: 0, imports: 0, tier: 0 };
                      return e.jsxs(e.Fragment, {
                          children: [
                              e.jsxs("div", {
                                  className: "grp-h",
                                  children: [
                                      e.jsx("span", { children: v.name }),
                                      e.jsx("span", { children: v.sub }),
                                  ],
                              }),
                              e.jsx("div", {
                                  className: "lst",
                                  children: v.tiers.map(([P, X, b], N) => {
                                      const T = $.tier >= N + 1,
                                          M = `p:${a}:${N}`;
                                      return e.jsxs(
                                          "div",
                                          {
                                              className: `tier ${T ? "" : "lock"}`,
                                              children: [
                                                  e.jsx(hs, { html: Ot(a, N) }),
                                                  e.jsxs("span", {
                                                      className: "need",
                                                      children: [
                                                          "发布 ",
                                                          X,
                                                          " 件",
                                                          b
                                                              ? ` · 被导入 ${b} 次`
                                                              : "",
                                                      ],
                                                  }),
                                                  T
                                                      ? m === M
                                                          ? e.jsx("span", {
                                                                className:
                                                                    "act on",
                                                                children:
                                                                    "戴着",
                                                            })
                                                          : e.jsx("button", {
                                                                className:
                                                                    "act",
                                                                onClick: () =>
                                                                    u(M),
                                                                children:
                                                                    "戴上",
                                                            })
                                                      : e.jsx("span", {
                                                            className: "act",
                                                            style: {
                                                                color: "#c8c8c8",
                                                                textDecoration:
                                                                    "none",
                                                            },
                                                            children: "未达成",
                                                        }),
                                                  !T &&
                                                      e.jsxs("span", {
                                                          className: "pp",
                                                          children: [
                                                              e.jsxs("span", {
                                                                  children: [
                                                                      e.jsx(
                                                                          "i",
                                                                          {
                                                                              children:
                                                                                  "发布",
                                                                          },
                                                                      ),
                                                                      e.jsx(
                                                                          "span",
                                                                          {
                                                                              className:
                                                                                  "track",
                                                                              children:
                                                                                  e.jsx(
                                                                                      "b",
                                                                                      {
                                                                                          style: {
                                                                                              width: `${Math.min(100, ($.posts / X) * 100)}%`,
                                                                                          },
                                                                                      },
                                                                                  ),
                                                                          },
                                                                      ),
                                                                      e.jsxs(
                                                                          "em",
                                                                          {
                                                                              children:
                                                                                  [
                                                                                      $.posts,
                                                                                      "/",
                                                                                      X,
                                                                                  ],
                                                                          },
                                                                      ),
                                                                  ],
                                                              }),
                                                              b
                                                                  ? e.jsxs(
                                                                        "span",
                                                                        {
                                                                            children:
                                                                                [
                                                                                    e.jsx(
                                                                                        "i",
                                                                                        {
                                                                                            children:
                                                                                                "导入",
                                                                                        },
                                                                                    ),
                                                                                    e.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            className:
                                                                                                "track",
                                                                                            children:
                                                                                                e.jsx(
                                                                                                    "b",
                                                                                                    {
                                                                                                        style: {
                                                                                                            width: `${Math.min(100, ($.imports / b) * 100)}%`,
                                                                                                        },
                                                                                                    },
                                                                                                ),
                                                                                        },
                                                                                    ),
                                                                                    e.jsxs(
                                                                                        "em",
                                                                                        {
                                                                                            children:
                                                                                                [
                                                                                                    $.imports,
                                                                                                    "/",
                                                                                                    b,
                                                                                                ],
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    )
                                                                  : null,
                                                          ],
                                                      }),
                                              ],
                                          },
                                          P,
                                      );
                                  }),
                              }),
                              e.jsxs("div", {
                                  className: "grp-h",
                                  children: [
                                      e.jsx("span", { children: "// 出处" }),
                                      e.jsx("span", {}),
                                  ],
                              }),
                              e.jsx("div", {
                                  className: "src",
                                  children: v.src.map(([P, X]) =>
                                      e.jsxs(
                                          "p",
                                          {
                                              children: [
                                                  e.jsx("b", { children: P }),
                                                  X,
                                              ],
                                          },
                                          P,
                                      ),
                                  ),
                              }),
                          ],
                      });
                  })(),
        ],
    });
}
function uc({ onBack: s }) {
    return e.jsxs(ys, {
        title: "规则",
        onBack: s,
        right: e.jsx("span", { className: "mono-r", children: "POOL 01" }),
        children: [
            e.jsxs("div", {
                className: "rh",
                children: [
                    e.jsx("small", { children: "( how it works )" }),
                    e.jsxs("h2", {
                        children: [
                            e.jsx("span", {
                                className: "hl",
                                children: "一期",
                            }),
                            "两个月",
                        ],
                    }),
                ],
            }),
            e.jsxs("ul", {
                className: "rules",
                children: [
                    e.jsxs("li", {
                        children: [
                            e.jsx("span", { className: "n", children: "01." }),
                            e.jsx("b", { children: "签从哪来" }),
                            e.jsx("p", {
                                children:
                                    "每天看一次运势就算签到，得 1 张；连续每满 7 天再得 2 张。不能买，新用户不送。一个月约 38 张。",
                            }),
                        ],
                    }),
                    e.jsxs("li", {
                        children: [
                            e.jsx("span", { className: "n", children: "02." }),
                            e.jsx("b", { children: "概率" }),
                            e.jsx("p", {
                                children:
                                    "SSR 1% · SR 10% · R 89%。每次都从整个池子里抽，可以重复。",
                            }),
                        ],
                    }),
                    e.jsxs("li", {
                        children: [
                            e.jsx("span", { className: "n", children: "03." }),
                            e.jsx("b", { children: "保底" }),
                            e.jsxs("p", {
                                children: [
                                    "十连至少一个 SR；",
                                    ss,
                                    " 次内必出 SSR，没用完的带到下一期。每天都来，第一个月一定能出一个 SSR。",
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("li", {
                        children: [
                            e.jsx("span", { className: "n", children: "04." }),
                            e.jsx("b", { children: "重复的" }),
                            e.jsxs("p", {
                                children: [
                                    "同一个集到 3 张变珍藏版（字变银色烫印）；再多的换碎片：R 1、SR 5、SSR 20。",
                                    ye.SR,
                                    " 片换指定 SR，",
                                    ye.SSR,
                                    " 片换指定 SSR。",
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("li", {
                        children: [
                            e.jsx("span", { className: "n", children: "05." }),
                            e.jsx("b", { children: "产出类称呼" }),
                            e.jsx("p", {
                                children:
                                    "不在签筒里。发布世界书、提示词、人设，或发布美化，按发布数和被导入数解锁三档。",
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function xc({ t: s, onGo: n, onClose: t }) {
    var h;
    const [r, c] = f.useState(!1);
    f.useEffect(() => {
        const o = setTimeout(() => c(!0), 400);
        return () => clearTimeout(o);
    }, []);
    const a = new Date(),
        i =
            ((h = s == null ? void 0 : s.state) == null ? void 0 : h.streak) ||
            0,
        l = i % 7;
    return e.jsx("div", {
        className: `ttp nwv ${r ? "on" : ""}`,
        role: "dialog",
        "aria-modal": "true",
        children: e.jsxs("div", {
            className: "nww",
            children: [
                e.jsxs("div", {
                    className: "nwb",
                    children: [
                        e.jsx("button", {
                            className: "x",
                            onClick: t,
                            "aria-label": "关闭",
                            children: "×",
                        }),
                        e.jsxs("span", {
                            className: "tt",
                            children: [
                                e.jsx("span", { children: "daily fortune" }),
                                e.jsx("em", { children: "( ˘ᵕ˘ )" }),
                            ],
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "nwh",
                    children: [
                        e.jsxs("span", {
                            className: "no",
                            children: [
                                "NO. ",
                                a.getMonth() + 1,
                                "·",
                                a.getDate(),
                            ],
                        }),
                        e.jsx("span", {
                            className: "bn",
                            dangerouslySetInnerHTML: { __html: He(on, 3) },
                        }),
                        e.jsx("span", {
                            className: "tg",
                            children: "shake me",
                        }),
                    ],
                }),
                e.jsx("div", { className: "nwd" }),
                e.jsxs("div", {
                    className: "nwt",
                    children: [
                        e.jsx("small", { children: "( today )" }),
                        e.jsxs("h2", {
                            children: [
                                e.jsx("mark", { children: "今天" }),
                                "还没抽签",
                            ],
                        }),
                        e.jsxs("p", {
                            children: [
                                "每天看一次运势就算签到，得到 1 张签。已经连续 ",
                                i,
                                " 天",
                                l === 6
                                    ? "，今天抽完再多得 2 张"
                                    : `，再 ${6 - l} 天多得 2 张`,
                                "。",
                            ],
                        }),
                    ],
                }),
                e.jsx(_t, {
                    small: !0,
                    st: l,
                    todayAt: l,
                    checked: !1,
                    streak: i,
                }),
                e.jsxs("div", {
                    className: "nwf",
                    children: [
                        e.jsx("button", {
                            className: "btn",
                            onClick: n,
                            children: "去 抽 签",
                        }),
                        e.jsx("span", {
                            className: "sub",
                            onClick: t,
                            children: e.jsx("u", { children: "今天先不了" }),
                        }),
                    ],
                }),
            ],
        }),
    });
}
const fc = (s) =>
        s &&
        s.length > 8 &&
        s[0] === 137 &&
        s[1] === 80 &&
        s[2] === 78 &&
        s[3] === 71,
    Me = (s) =>
        function ({ size: t = 24 }) {
            return e.jsx("svg", {
                width: t,
                height: t,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: s,
            });
        },
    hn = {
        style: Me(
            e.jsxs(e.Fragment, {
                children: [
                    e.jsx("path", {
                        d: "M12 3.6c2.7 3.1 4.4 5.5 4.4 7.7a4.4 4.4 0 0 1-8.8 0c0-2.2 1.7-4.6 4.4-7.7Z",
                    }),
                    e.jsx("path", {
                        d: "M4 19.2c1.6-1.2 3.2-1.2 4.8 0s3.2 1.2 4.8 0 3.2-1.2 4.8 0",
                    }),
                ],
            }),
        ),
        desktop: Me(
            e.jsxs(e.Fragment, {
                children: [
                    e.jsx("rect", {
                        x: "5.5",
                        y: "2.8",
                        width: "13",
                        height: "18.4",
                        rx: "3.2",
                    }),
                    e.jsx("rect", {
                        x: "8.4",
                        y: "6.2",
                        width: "2.8",
                        height: "2.8",
                        rx: ".9",
                    }),
                    e.jsx("rect", {
                        x: "12.8",
                        y: "6.2",
                        width: "2.8",
                        height: "2.8",
                        rx: ".9",
                    }),
                    e.jsx("rect", {
                        x: "8.4",
                        y: "10.6",
                        width: "2.8",
                        height: "2.8",
                        rx: ".9",
                    }),
                    e.jsx("rect", {
                        x: "12.8",
                        y: "10.6",
                        width: "2.8",
                        height: "2.8",
                        rx: ".9",
                    }),
                    e.jsx("path", { d: "M10.8 18h2.4" }),
                ],
            }),
        ),
        html: Me(
            e.jsxs(e.Fragment, {
                children: [
                    e.jsx("path", { d: "m8 7.5-4.5 4.5L8 16.5" }),
                    e.jsx("path", { d: "m16 7.5 4.5 4.5-4.5 4.5" }),
                    e.jsx("path", { d: "m13.4 5.5-2.8 13" }),
                ],
            }),
        ),
        char: Me(
            e.jsxs(e.Fragment, {
                children: [
                    e.jsx("rect", {
                        x: "5",
                        y: "3",
                        width: "14",
                        height: "18",
                        rx: "3",
                    }),
                    e.jsx("circle", { cx: "12", cy: "9.2", r: "2.5" }),
                    e.jsx("path", {
                        d: "M8.6 15c.8-1.5 2-2.2 3.4-2.2s2.6.7 3.4 2.2",
                    }),
                    e.jsx("path", { d: "M9.5 18h5" }),
                ],
            }),
        ),
        world: Me(
            e.jsxs(e.Fragment, {
                children: [
                    e.jsx("path", {
                        d: "M12 6.4C10.3 5 8 4.4 4 4.5v13.8c4-.1 6.3.5 8 1.9",
                    }),
                    e.jsx("path", {
                        d: "M12 6.4c1.7-1.4 4-2 8-1.9v13.8c-4-.1-6.3.5-8 1.9",
                    }),
                    e.jsx("path", { d: "M12 6.4v13.8" }),
                ],
            }),
        ),
        preset: Me(
            e.jsxs(e.Fragment, {
                children: [
                    e.jsx("path", { d: "M4 7h16M4 12h16M4 17h16" }),
                    e.jsx("circle", {
                        cx: "9",
                        cy: "7",
                        r: "1.9",
                        fill: "var(--cc,#fff)",
                    }),
                    e.jsx("circle", {
                        cx: "15.5",
                        cy: "12",
                        r: "1.9",
                        fill: "var(--cc,#fff)",
                    }),
                    e.jsx("circle", {
                        cx: "7.5",
                        cy: "17",
                        r: "1.9",
                        fill: "var(--cc,#fff)",
                    }),
                ],
            }),
        ),
    },
    jc = {
        style: "STYLE",
        desktop: "DESKTOP",
        html: "HTML",
        char: "CHARACTER",
        world: "WORLDBOOK",
        preset: "PRESET",
    },
    us = {
        stickers: or,
        chatCss: De,
        offline: De,
        status: dr,
        thought: De,
        desktop: $n,
        widget: $n,
        htmlpreset: mr,
        char: hr,
        cast: mt,
        world: Cs,
        xpreset: Xs,
        promptset: Xs,
        thinkchain: Xs,
        imagepreset: os,
        novelpreset: Cs,
        listCss: De,
        decor: De,
        interview: Cs,
        file: ks,
    },
    Dt = (s) =>
        [cs(s.kind).name, is(s.kind, s.sub)].filter(Boolean).join(" · "),
    As = (s) =>
        Object.values((s == null ? void 0 : s.reactions) || {}).reduce(
            (n, t) => n + t,
            0,
        ),
    ie = (s) => s.stopPropagation();
async function xs(s, n, t) {
    var a;
    const r = new File([s], n, { type: t || "application/octet-stream" });
    if (
        Ua() &&
        (a = navigator.canShare) != null &&
        a.call(navigator, { files: [r] })
    )
        try {
            return (await navigator.share({ files: [r] }), "ok");
        } catch (i) {
            if ((i == null ? void 0 : i.name) === "AbortError") return "cancel";
            if ((i == null ? void 0 : i.name) === "NotAllowedError")
                return "tap";
        }
    const c = document.createElement("a");
    return (
        (c.href = URL.createObjectURL(r)),
        (c.download = n),
        c.click(),
        setTimeout(() => URL.revokeObjectURL(c.href), 4e3),
        "ok"
    );
}
const Is = (s) =>
        ({
            "image/png": "png",
            "image/jpeg": "jpg",
            "image/webp": "webp",
            "image/gif": "gif",
            "application/json": "json",
            "text/css": "css",
            "text/html": "html",
        })[s] || "txt",
    pc = (s) =>
        /\.[a-z0-9]{2,5}$/i.test(s.name) ? s.name : `${s.name}.${Is(s.mime)}`;
function Ge({ user: s, size: n = 40, onClick: t }) {
    const r = (s == null ? void 0 : s.name) || "?";
    return e.jsx("span", {
        className: `cm-av ${t ? "tap" : ""}`,
        style: { width: n, height: n, fontSize: n * 0.4 },
        onClick: t
            ? (c) => {
                  (ie(c), t());
              }
            : void 0,
        children:
            s != null && s.avatar
                ? e.jsx("img", {
                      src: s.avatar.startsWith("data:")
                          ? s.avatar
                          : me(s.avatar),
                      alt: "",
                  })
                : String(r).slice(0, 1),
    });
}
const un = ({ author: s }) =>
        s != null && s.retired
            ? e.jsx("i", { className: "cm-retired", children: "已停用" })
            : null,
    gc = ({ p: s }) => {
        var n;
        return s.sensitive
            ? e.jsx("i", {
                  className: `cm-sens-tag s-${s.sensitive}`,
                  children: (n = gs[s.sensitive]) == null ? void 0 : n.tag,
              })
            : null;
    },
    bc = (s, n) =>
        !!s.sensitive && !s.isMine && !n.showSensitive && !n.revealed.has(s.id);
function Ft({ p: s, ax: n, children: t }) {
    if (!bc(s, n)) return t;
    const r = gs[s.sensitive];
    return e.jsxs("div", {
        className: "cm-gate",
        onClick: (c) => {
            (ie(c), n.askReveal(s));
        },
        children: [
            e.jsx("div", {
                className: "cm-gate-blur",
                "aria-hidden": "true",
                children: t,
            }),
            e.jsxs("div", {
                className: "cm-gate-cover",
                children: [
                    e.jsx("span", {
                        className: "cm-gate-ic",
                        children: e.jsx(xt, { size: 20 }),
                    }),
                    e.jsx("b", { children: r.title }),
                    e.jsx("span", { children: "成人向或深渊题材，确认后查看" }),
                    e.jsx("button", {
                        className: "cm-pill",
                        children: "点击查看",
                    }),
                ],
            }),
        ],
    });
}
function he({ icon: s = rr, title: n, sub: t, action: r }) {
    return e.jsxs("div", {
        className: "cm-empty",
        children: [
            e.jsx("span", {
                className: "cm-empty-ic",
                children: e.jsx(s, { size: 28 }),
            }),
            e.jsx("b", { children: n }),
            t && e.jsx("span", { children: t }),
            r,
        ],
    });
}
const Bt = ({ n: s = 3 }) =>
    e.jsx(e.Fragment, {
        children: Array.from({ length: s }, (n, t) =>
            e.jsxs(
                "div",
                {
                    className: "cm-skel",
                    children: [
                        e.jsx("span", { className: "cm-skel-av" }),
                        e.jsxs("div", {
                            children: [
                                e.jsx("span", { style: { width: "42%" } }),
                                e.jsx("span", { style: { width: "92%" } }),
                                e.jsx("span", { style: { width: "70%" } }),
                                e.jsx("span", { className: "blk" }),
                            ],
                        }),
                    ],
                },
                t,
            ),
        ),
    });
function Ht({ list: s, onView: n, p: t }) {
    if (!(s != null && s.length)) return null;
    const r =
        s.length === 1 && s[0].w > 0 && s[0].h > 0
            ? {
                  aspectRatio: Math.min(
                      16 / 9,
                      Math.max(4 / 5, s[0].w / s[0].h),
                  ),
              }
            : void 0;
    return e.jsx("div", {
        className: `cm-imgs n${Math.min(s.length, 4)}`,
        onClick: ie,
        children: s
            .slice(0, 4)
            .map((c, a) =>
                e.jsx(
                    "span",
                    {
                        className: "cm-img",
                        style: r,
                        onClick: () => (n == null ? void 0 : n(s, a, t)),
                        children: e.jsx("img", {
                            src: c.preview || me(c.thumb || c.key),
                            alt: "",
                            loading: "lazy",
                        }),
                    },
                    c.key || a,
                ),
            ),
    });
}
const Ve = new Map();
function kc(s) {
    return (
        Ve.has(s.key) ||
            Ve.set(
                s.key,
                rs(s)
                    .then(async (n) => {
                        var r;
                        const t =
                            (r = s.mime) != null && r.startsWith("image/")
                                ? await ls(n, s.mime).catch(() => null)
                                : null;
                        return {
                            bytes: n,
                            sniffed: Lt(n, {
                                name: s.name,
                                mime: s.mime,
                                imageData: t,
                            }),
                        };
                    })
                    .catch(
                        () => (
                            Ve.delete(s.key),
                            { bytes: null, sniffed: null }
                        ),
                    ),
            ),
        Ve.get(s.key)
    );
}
function Nc(s) {
    const [n, t] = f.useState(null);
    return (
        f.useEffect(() => {
            if (s.kind !== "file" || !s.key) return;
            let r = !0;
            return (
                kc(s).then((c) => {
                    r && t(c);
                }),
                () => {
                    r = !1;
                }
            );
        }, [s.key, s.kind]),
        n
    );
}
function Wt({ p: s, att: n, ax: t }) {
    var x, d, j;
    const r = us[n.kind] || ks,
        c = `${s.id}:${n.id}`,
        a = t.busy === c,
        i = Nc(n),
        l = n.kind === "file",
        h = l ? (i == null ? void 0 : i.sniffed) : null,
        o = !l || !!h,
        u = o && t.imported.has(c),
        m = h
            ? `${(x = J[h.kind]) == null ? void 0 : x.label} · 可导入`
            : (d = J[n.kind]) == null
              ? void 0
              : d.label;
    return e.jsxs("div", {
        className: "cm-att",
        onClick: ie,
        children: [
            e.jsxs("span", {
                className: "cm-att-rc",
                "aria-hidden": "true",
                children: [
                    e.jsx("span", { children: "RECEIPT" }),
                    e.jsx("span", {
                        children:
                            tt[(h == null ? void 0 : h.kind) || n.kind] ||
                            "FILE",
                    }),
                    e.jsx("span", { children: n.size ? se(n.size) : "" }),
                ],
            }),
            n.kind === "char" && n.key
                ? e.jsx("span", {
                      className: "cm-att-card",
                      children: e.jsx("img", {
                          src: me(n.key),
                          alt: "",
                          loading: "lazy",
                      }),
                  })
                : e.jsx("span", {
                      className: "cm-att-ic",
                      children: fs.createElement((h && us[h.kind]) || r, {
                          size: 20,
                      }),
                  }),
            e.jsxs("span", {
                className: "cm-att-t",
                children: [
                    e.jsx("b", { children: n.name }),
                    e.jsx("small", {
                        children: [m, n.summary, n.size ? se(n.size) : ""]
                            .filter(Boolean)
                            .join(" · "),
                    }),
                ],
            }),
            e.jsxs("span", {
                className: "cm-att-acts",
                children: [
                    e.jsx("button", {
                        className: "cm-pill ghost",
                        disabled: a,
                        onClick: () =>
                            t.saveAtt(
                                s,
                                n,
                                (i == null ? void 0 : i.bytes) || null,
                            ),
                        children: "保存",
                    }),
                    l && !i
                        ? e.jsx("button", {
                              className: "cm-pill",
                              disabled: !0,
                              children: "识别中",
                          })
                        : o &&
                          e.jsx("button", {
                              className: `cm-pill ${u ? "ghost" : ""}`,
                              disabled: a,
                              onClick: () =>
                                  h
                                      ? t.importSniffed(s, h, c)
                                      : t.importAtt(s, n),
                              children: a
                                  ? ((j = t.prog) == null ? void 0 : j.key) !==
                                    c
                                      ? "导入中…"
                                      : t.prog.phase === "store"
                                        ? "正在存入…"
                                        : `导入中 ${t.prog.pct}%`
                                  : u
                                    ? e.jsxs(e.Fragment, {
                                          children: [
                                              e.jsx(en, {
                                                  size: 13,
                                                  weight: "bold",
                                              }),
                                              "已导入",
                                          ],
                                      })
                                    : "导入",
                          }),
                ],
            }),
        ],
    });
}
function Ut({ p: s, full: n = !1, ax: t }) {
    const r = ot.filter(([a]) => {
            var i;
            return (((i = s.reactions) == null ? void 0 : i[a]) || 0) > 0;
        }),
        c = r.length
            ? e.jsx("span", {
                  className: "cm-react-legacy",
                  children: r
                      .map(([a, i]) => `${i} ${s.reactions[a]}`)
                      .join(" · "),
              })
            : null;
    return e.jsx(kr, {
        full: n,
        reactions: s.reactions || {},
        mine: s.mine || [],
        onToggle: (a) => t.react(s, a),
        legacy: c,
        extra: n
            ? null
            : e.jsxs(e.Fragment, {
                  children: [
                      s.importCount
                          ? e.jsxs("span", {
                                className: "cm-imp",
                                title: "导入过的人",
                                children: [
                                    e.jsx(Ue, { size: 15 }),
                                    de(s.importCount),
                                ],
                            })
                          : null,
                      e.jsx("button", {
                          className: `cm-save ${s.savedByMe ? "on" : ""}`,
                          onClick: () => t.save(s),
                          "aria-label": "收藏",
                          children: e.jsx(sn, {
                              size: 18,
                              weight: s.savedByMe ? "fill" : "regular",
                          }),
                      }),
                  ],
              }),
    });
}
function yc({ p: s, ax: n, showZone: t = !0 }) {
    return e.jsxs("article", {
        className: "cm-post",
        onClick: () => n.open(s),
        children: [
            e.jsxs("div", {
                className: "cm-post-top",
                children: [
                    e.jsx(Ge, {
                        user: s.author,
                        size: 42,
                        onClick: () => n.user(s.author),
                    }),
                    e.jsxs("div", {
                        className: "cm-post-who",
                        children: [
                            e.jsxs("div", {
                                className: "cm-head",
                                children: [
                                    e.jsx("b", { children: s.author.name }),
                                    e.jsx(Ns, { code: s.author.title }),
                                    e.jsx(un, { author: s.author }),
                                    e.jsx(gc, { p: s }),
                                    e.jsx("span", {
                                        className: "cm-time",
                                        children: dt(s.createdAt),
                                    }),
                                    (s.isMine || n.isAdmin) &&
                                        e.jsx("button", {
                                            className: "cm-more",
                                            onClick: (r) => {
                                                (ie(r), n.menu(s));
                                            },
                                            "aria-label": "更多",
                                            children: e.jsx(ft, {
                                                size: 18,
                                                weight: "bold",
                                            }),
                                        }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "cm-sub",
                                children: [
                                    "@",
                                    s.author.id,
                                    s.editedAt ? " · 已编辑" : "",
                                    t &&
                                        e.jsx("span", {
                                            className: "cm-zone-tag",
                                            children: Dt(s),
                                        }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "cm-post-col",
                children: [
                    e.jsxs(Ft, {
                        p: s,
                        ax: n,
                        children: [
                            s.text &&
                                e.jsx("p", {
                                    className: "cm-text clamp",
                                    children: s.text,
                                }),
                            e.jsx(Ht, { list: s.images, onView: n.view, p: s }),
                            (s.attachments || []).map((r) =>
                                e.jsx(Wt, { p: s, att: r, ax: n }, r.id),
                            ),
                        ],
                    }),
                    e.jsx(Ut, { p: s, ax: n }),
                ],
            }),
        ],
    });
}
function ze(s, n) {
    const [t, r] = f.useState([]),
        [c, a] = f.useState(null),
        [i, l] = f.useState("loading"),
        h = JSON.stringify(s),
        o = f.useCallback(
            async (u = null) => {
                l(u ? "more" : "loading");
                try {
                    const m = await Qa({ ...s, next: u });
                    (n.upsert(m.posts || []),
                        r((x) => [
                            ...(u ? x : []),
                            ...(m.posts || [])
                                .map((d) => d.id)
                                .filter((d) => !u || !x.includes(d)),
                        ]),
                        a(m.next || null),
                        l("ready"));
                } catch (m) {
                    (l("error"), n.toast(te(m), "error"));
                }
            },
            [h],
        );
    return (
        f.useEffect(() => {
            o();
        }, [o]),
        {
            ids: t,
            next: c,
            state: i,
            more: () => c && i === "ready" && o(c),
            reload: () => o(),
            drop: (u) => r((m) => m.filter((x) => x !== u)),
            add: (u) => r((m) => [u, ...m.filter((x) => x !== u)]),
        }
    );
}
function Le({ list: s, ax: n, empty: t, showZone: r }) {
    const c = s.ids.map((i) => n.byId[i]).filter(Boolean),
        a = f.useRef(null);
    return (
        f.useEffect(() => {
            if (!a.current || !s.next) return;
            const i = new IntersectionObserver(
                (l) => {
                    l[0].isIntersecting && s.more();
                },
                { rootMargin: "300px" },
            );
            return (i.observe(a.current), () => i.disconnect());
        }, [s.next, s.state]),
        s.state === "loading"
            ? e.jsx(Bt, {})
            : e.jsxs(e.Fragment, {
                  children: [
                      c.map((i) =>
                          e.jsx(yc, { p: i, ax: n, showZone: r }, i.id),
                      ),
                      s.state === "error" &&
                          e.jsx(he, {
                              icon: bt,
                              title: "没加载出来",
                              sub: "网络不太好",
                              action: e.jsx("button", {
                                  className: "cm-pill ghost",
                                  onClick: s.reload,
                                  children: "重试",
                              }),
                          }),
                      s.state === "ready" && !c.length && t,
                      s.next &&
                          e.jsx("div", {
                              ref: a,
                              className: "cm-more-row",
                              children: s.state === "more" ? "加载中…" : "",
                          }),
                      !s.next &&
                          c.length > 4 &&
                          e.jsx("div", {
                              className: "cm-end",
                              children: "· 到底了 ·",
                          }),
                  ],
              })
    );
}
function vc({ value: s, onChange: n }) {
    return e.jsxs("label", {
        className: "cm-search",
        children: [
            e.jsx(Qs, { size: 17 }),
            e.jsx("input", {
                value: s,
                onChange: (t) => n(t.target.value),
                placeholder: "搜索美化、角色卡、世界书、作者",
                enterKeyHint: "search",
            }),
            s &&
                e.jsx("button", {
                    onClick: () => n(""),
                    "aria-label": "清空",
                    children: e.jsx(bt, { size: 17, weight: "fill" }),
                }),
        ],
    });
}
function wc({ k: s, size: n = "m" }) {
    const t = hn[s];
    return e.jsx("span", {
        className: `cm-glyph ${n}`,
        children: e.jsx(t, { size: n === "l" ? 30 : 22 }),
    });
}
const Wn = {
    style: "Style",
    desktop: "Desktop",
    html: "HTML",
    char: "Character",
    world: "Worldbook",
    preset: "Preset",
};
function $c({ zones: s, onOpen: n }) {
    const t = er(s);
    return e.jsxs("div", {
        className: "cm-index",
        children: [
            e.jsxs("div", {
                className: "cm-index-h",
                children: [
                    e.jsx("small", { children: "INDEX" }),
                    e.jsxs("small", {
                        children: [
                            String(Es.length).padStart(2, "0"),
                            " ZONES",
                        ],
                    }),
                ],
            }),
            Es.map((r, c) => {
                const a = s == null ? void 0 : s[r.k];
                return e.jsxs(
                    "button",
                    {
                        className: "cm-index-row",
                        onClick: () => n(r.k),
                        children: [
                            e.jsx("span", {
                                className: "cm-index-no",
                                children: String(c + 1).padStart(2, "0"),
                            }),
                            e.jsxs("span", {
                                className: "cm-index-t",
                                children: [
                                    e.jsx("b", { children: Wn[r.k] }),
                                    r.name !== Wn[r.k] &&
                                        e.jsx("small", { children: r.name }),
                                ],
                            }),
                            e.jsxs("span", {
                                className: "cm-index-n",
                                children: [
                                    t[r.k]
                                        ? e.jsxs("em", {
                                              children: ["+", t[r.k]],
                                          })
                                        : null,
                                    e.jsx("span", {
                                        children: a ? de(a.posts) : "—",
                                    }),
                                ],
                            }),
                            e.jsx(nn, {
                                size: 13,
                                weight: "bold",
                                className: "cm-index-chev",
                            }),
                        ],
                    },
                    r.k,
                );
            }),
        ],
    });
}
function Sc({ ax: s, feedRef: n }) {
    const [t, r] = f.useState("new"),
        [c, a] = f.useState(""),
        [i, l] = f.useState("");
    f.useEffect(() => {
        const o = setTimeout(() => l(c.trim()), 400);
        return () => clearTimeout(o);
    }, [c]);
    const h = ze(i ? { q: i } : { sort: t }, s);
    return (
        (n.current = h),
        e.jsxs(e.Fragment, {
            children: [
                e.jsxs("div", {
                    className: "cm-hero",
                    children: [
                        e.jsx("h1", { children: "Community" }),
                        e.jsx("p", {
                            children:
                                "大家做的美化、桌面、角色卡和预设，看中了一键导入。",
                        }),
                        e.jsx(vc, { value: c, onChange: a }),
                    ],
                }),
                i
                    ? e.jsxs(e.Fragment, {
                          children: [
                              e.jsxs("div", {
                                  className: "cm-sec",
                                  children: ["搜索「", i, "」"],
                              }),
                              e.jsx(Le, {
                                  list: h,
                                  ax: s,
                                  empty: e.jsx(he, {
                                      icon: Qs,
                                      title: "没搜到",
                                      sub: "换个词试试，比如角色名或者「气泡」",
                                  }),
                              }),
                          ],
                      })
                    : e.jsxs(e.Fragment, {
                          children: [
                              e.jsx($c, { zones: s.zones, onOpen: s.zone }),
                              e.jsxs("div", {
                                  className: "cm-feed-h",
                                  children: [
                                      e.jsx("b", { children: "动态" }),
                                      e.jsx(xn, {
                                          small: !0,
                                          value: t,
                                          onChange: r,
                                          options: [
                                              ["new", "Latest"],
                                              ["hot", "Popular"],
                                          ],
                                      }),
                                  ],
                              }),
                              e.jsx(Le, {
                                  list: h,
                                  ax: s,
                                  empty: e.jsx(he, {
                                      icon: bs,
                                      title: "还没有人分享",
                                      sub: "来发第一条吧",
                                      action: e.jsx("button", {
                                          className: "cm-pill",
                                          onClick: s.compose,
                                          children: "发帖",
                                      }),
                                  }),
                              }),
                          ],
                      }),
            ],
        })
    );
}
function vs({ title: s, back: n = "返回", onBack: t, right: r, children: c }) {
    return e.jsxs("div", {
        className: "cm-layer",
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsxs("button", {
                        className: "cm-back",
                        onClick: t,
                        children: [e.jsx(pe, { size: 22, weight: "bold" }), n],
                    }),
                    e.jsx("b", { children: s }),
                    e.jsx("span", { className: "cm-nav-r", children: r }),
                ],
            }),
            e.jsx("div", { className: "cm-scroll", children: c }),
        ],
    });
}
function Cc({ k: s, ax: n, onBack: t, listRef: r }) {
    var m;
    const c = cs(s),
        a = (m = n.zones) == null ? void 0 : m[s],
        [i, l] = f.useState("new"),
        [h, o] = f.useState(""),
        u = ze({ kind: s, sub: h, sort: i }, n);
    return (
        (r.current = u),
        e.jsxs(vs, {
            title: c.name,
            back: "社区",
            onBack: t,
            right: e.jsx("button", {
                className: "cm-icon",
                onClick: n.compose,
                "aria-label": "发帖",
                children: e.jsx(bs, { size: 22 }),
            }),
            children: [
                e.jsxs("div", {
                    className: "cm-zcard",
                    children: [
                        e.jsxs("div", {
                            className: "cm-zcard-top",
                            children: [
                                e.jsx(wc, { k: s, size: "l" }),
                                e.jsxs("div", {
                                    className: "cm-zcard-t",
                                    children: [
                                        e.jsx("small", { children: jc[s] }),
                                        e.jsx("h2", { children: c.name }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("p", {
                            className: "cm-zcard-desc",
                            children: c.desc,
                        }),
                        e.jsxs("div", {
                            className: "cm-fields",
                            children: [
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("small", { children: "POSTS" }),
                                        e.jsx("b", {
                                            children: de(
                                                (a == null
                                                    ? void 0
                                                    : a.posts) || 0,
                                            ),
                                        }),
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("small", { children: "IMPORTS" }),
                                        e.jsx("b", {
                                            children: de(
                                                (a == null
                                                    ? void 0
                                                    : a.imports) || 0,
                                            ),
                                        }),
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        e.jsx("small", { children: "TODAY" }),
                                        e.jsx("b", {
                                            children:
                                                (a == null
                                                    ? void 0
                                                    : a.today) || 0,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                c.subs.length > 0 &&
                    e.jsx("div", {
                        className: "cm-subs",
                        children: [["", "全部"], ...c.subs].map(([x, d]) => {
                            var j;
                            return e.jsxs(
                                "button",
                                {
                                    className: h === x ? "on" : "",
                                    onClick: () => o(x),
                                    children: [
                                        d,
                                        e.jsx("em", {
                                            children: de(
                                                x
                                                    ? ((j =
                                                          a == null
                                                              ? void 0
                                                              : a.subs) == null
                                                          ? void 0
                                                          : j[x]) || 0
                                                    : (a == null
                                                          ? void 0
                                                          : a.posts) || 0,
                                            ),
                                        }),
                                    ],
                                },
                                x,
                            );
                        }),
                    }),
                e.jsxs("div", {
                    className: "cm-feed-h",
                    children: [
                        e.jsx("b", { children: h ? is(s, h) : "帖子" }),
                        e.jsx(xn, {
                            small: !0,
                            value: i,
                            onChange: l,
                            options: [
                                ["new", "Latest"],
                                ["hot", "Popular"],
                            ],
                        }),
                    ],
                }),
                e.jsx(Le, {
                    list: u,
                    ax: n,
                    showZone: !!c.subs.length && !h,
                    empty: e.jsx(he, {
                        icon: hn[s],
                        title: `「${h ? is(s, h) : c.name}」还没有分享`,
                        sub: "发帖时选这个分区，就会出现在这里",
                    }),
                }),
            ],
        })
    );
}
function Kt({ profile: s, stats: n, quota: t, actions: r }) {
    const c = t ? Math.min(100, (t.used / t.limit) * 100) : 0;
    return e.jsxs("div", {
        className: "cm-card-me",
        children: [
            e.jsx("div", {
                className: `cm-card-banner${s != null && s.cover ? " has-img" : ""}`,
                "aria-hidden": "true",
                children:
                    (s == null ? void 0 : s.cover) &&
                    e.jsx("img", { src: me(s.cover), alt: "" }),
            }),
            e.jsx("div", {
                className: "cm-me-av",
                children: e.jsx(Ge, { user: s || { name: "?" }, size: 84 }),
            }),
            e.jsxs("div", {
                className: "cm-me-t",
                children: [
                    e.jsxs("span", {
                        className: "cm-me-name",
                        children: [
                            e.jsx("b", {
                                children:
                                    (s == null ? void 0 : s.name) ||
                                    "还没设置昵称",
                            }),
                            e.jsx(Ns, { code: s == null ? void 0 : s.title }),
                            e.jsx(un, { author: s }),
                        ],
                    }),
                    e.jsx("span", {
                        className: "cm-me-id",
                        children: s ? `@${s.id}` : "设置昵称后即可发帖",
                    }),
                ],
            }),
            (s == null ? void 0 : s.bio) &&
                e.jsx("p", { className: "cm-me-bio", children: s.bio }),
            e.jsxs("div", {
                className: "cm-fields",
                children: [
                    e.jsxs("span", {
                        children: [
                            e.jsx("small", { children: "POSTS" }),
                            e.jsx("b", {
                                children: de(
                                    (n == null ? void 0 : n.posts) || 0,
                                ),
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        children: [
                            e.jsx("small", { children: "IMPORTS" }),
                            e.jsx("b", {
                                children: de(
                                    (n == null ? void 0 : n.imports) || 0,
                                ),
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        children: [
                            e.jsx("small", { children: "REACTIONS" }),
                            e.jsx("b", {
                                children: de(
                                    (n == null ? void 0 : n.reactions) || 0,
                                ),
                            }),
                        ],
                    }),
                ],
            }),
            t &&
                e.jsxs("div", {
                    className: "cm-me-quota",
                    children: [
                        e.jsxs("div", {
                            children: [
                                e.jsx("small", { children: "STORAGE" }),
                                e.jsxs("span", {
                                    children: [se(t.used), " / ", se(t.limit)],
                                }),
                            ],
                        }),
                        e.jsx("i", {
                            children: e.jsx("b", {
                                style: {
                                    width: `${Math.max(c, t.used ? 1.5 : 0)}%`,
                                },
                            }),
                        }),
                    ],
                }),
            r && e.jsx("div", { className: "cm-me-acts", children: r }),
        ],
    });
}
function xn({ value: s, onChange: n, options: t, small: r = !1 }) {
    const c = Math.max(
        0,
        t.findIndex(([a]) => a === s),
    );
    return e.jsxs("div", {
        className: `cm-switcher ${r ? "sm" : ""}`,
        role: "tablist",
        style: { "--n": t.length, "--i": c },
        children: [
            e.jsx("i", {
                className: "cm-switcher-thumb",
                "aria-hidden": "true",
            }),
            t.map(([a, i, l]) =>
                e.jsxs(
                    "button",
                    {
                        role: "tab",
                        "aria-selected": s === a,
                        className: s === a ? "on" : "",
                        onClick: () => n(a),
                        children: [
                            e.jsx("span", { children: i }),
                            l != null && e.jsx("em", { children: l }),
                        ],
                    },
                    a,
                ),
            ),
        ],
    });
}
function Xc({ u: s, ax: n, onBack: t }) {
    var i, l;
    const [r, c] = f.useState(null);
    f.useEffect(() => {
        Ka(s.id)
            .then(c)
            .catch((h) => n.toast(te(h), "error"));
    }, [s.id]);
    const a = ze({ author: s.id }, n);
    return e.jsxs(vs, {
        title:
            ((i = r == null ? void 0 : r.profile) == null ? void 0 : i.name) ||
            s.name,
        onBack: t,
        children: [
            e.jsx(Kt, {
                profile: (r == null ? void 0 : r.profile) || s,
                stats: r == null ? void 0 : r.stats,
            }),
            ((l = r == null ? void 0 : r.profile) == null
                ? void 0
                : l.retired) &&
                e.jsx("div", {
                    className: "cm-banner",
                    children: "这个账号已停用，分享的内容还在，照样能导入。",
                }),
            e.jsx("div", { className: "cm-sec", children: "TA 的分享" }),
            e.jsx(Le, {
                list: a,
                ax: n,
                empty: e.jsx(he, { title: "还没有分享" }),
            }),
        ],
    });
}
function Pc({ att: s }) {
    var a, i;
    const [n, t] = f.useState(!1),
        [r, c] = f.useState(void 0);
    return (
        f.useEffect(() => {
            !n ||
                r !== void 0 ||
                rs(s)
                    .then((l) => c(Xr(s, l)))
                    .catch(() => c(null));
        }, [n]),
        s.kind === "file" && s.mime === "image/png"
            ? null
            : e.jsxs("div", {
                  className: `cm-pv ${n ? "open" : ""}`,
                  children: [
                      e.jsxs("button", {
                          className: "cm-pv-h",
                          onClick: () => t((l) => !l),
                          children: [
                              e.jsx("span", { children: "里面有什么" }),
                              e.jsx(nn, { size: 14, weight: "bold" }),
                          ],
                      }),
                      n &&
                          (r === void 0
                              ? e.jsxs("div", {
                                    className: "cm-pv-b",
                                    children: [
                                        e.jsx("span", {
                                            className: "cm-skel-line",
                                        }),
                                        e.jsx("span", {
                                            className: "cm-skel-line short",
                                        }),
                                    ],
                                })
                              : r
                                ? e.jsxs("div", {
                                      className: "cm-pv-b",
                                      children: [
                                          ((a = r.tags) == null
                                              ? void 0
                                              : a.length) > 0 &&
                                              e.jsx("div", {
                                                  className: "cm-pv-tags",
                                                  children: r.tags.map((l) =>
                                                      e.jsx(
                                                          "span",
                                                          { children: l },
                                                          l,
                                                      ),
                                                  ),
                                              }),
                                          (i = r.rows) == null
                                              ? void 0
                                              : i.map((l, h) =>
                                                    e.jsxs(
                                                        "div",
                                                        {
                                                            className:
                                                                "cm-pv-row",
                                                            children: [
                                                                e.jsx("b", {
                                                                    children:
                                                                        l.t,
                                                                }),
                                                                e.jsx("span", {
                                                                    children:
                                                                        l.s,
                                                                }),
                                                            ],
                                                        },
                                                        h,
                                                    ),
                                                ),
                                          r.note &&
                                              e.jsx("div", {
                                                  className: "cm-pv-note",
                                                  children: r.note,
                                              }),
                                          r.code &&
                                              e.jsx("pre", {
                                                  className: "cm-code",
                                                  children: r.code,
                                              }),
                                      ],
                                  })
                                : e.jsx("div", {
                                      className: "cm-pv-b muted",
                                      children: "读不出预览，可以直接导入试试",
                                  })),
                  ],
              })
    );
}
function Mc({ p: s, ax: n, onBack: t }) {
    const r = new Date(s.createdAt);
    return e.jsx(vs, {
        title: "帖子",
        back: "返回",
        onBack: t,
        right: e.jsxs(e.Fragment, {
            children: [
                (s.isMine || n.isAdmin) &&
                    e.jsx("button", {
                        className: "cm-icon",
                        onClick: () => n.menu(s),
                        "aria-label": "更多",
                        children: e.jsx(ft, { size: 22, weight: "bold" }),
                    }),
                e.jsx("button", {
                    className: "cm-icon",
                    onClick: () => n.save(s),
                    "aria-label": "收藏",
                    children: e.jsx(sn, {
                        size: 21,
                        weight: s.savedByMe ? "fill" : "regular",
                    }),
                }),
            ],
        }),
        children: e.jsxs("div", {
            className: "cm-detail",
            children: [
                e.jsxs("button", {
                    className: "cm-author",
                    onClick: () => n.user(s.author),
                    children: [
                        e.jsx(Ge, { user: s.author, size: 44 }),
                        e.jsxs("span", {
                            className: "cm-author-t",
                            children: [
                                e.jsxs("span", {
                                    className: "cm-me-name",
                                    children: [
                                        e.jsx("b", { children: s.author.name }),
                                        e.jsx(Ns, { code: s.author.title }),
                                        e.jsx(un, { author: s.author }),
                                    ],
                                }),
                                e.jsxs("small", {
                                    children: [
                                        "@",
                                        s.author.id,
                                        s.author.bio
                                            ? ` · ${s.author.bio}`
                                            : "",
                                    ],
                                }),
                            ],
                        }),
                        e.jsx(nn, { size: 16, className: "cm-chev" }),
                    ],
                }),
                s.sensitive &&
                    e.jsxs("div", {
                        className: `cm-sens-bar s-${s.sensitive}`,
                        children: [
                            e.jsx(jt, { size: 16, weight: "fill" }),
                            gs[s.sensitive].title,
                            s.isMine ? "（你标的，别人会先看到模糊）" : "",
                        ],
                    }),
                e.jsxs(Ft, {
                    p: s,
                    ax: n,
                    children: [
                        s.text &&
                            e.jsx("p", {
                                className: "cm-detail-text",
                                children: s.text,
                            }),
                        e.jsx(Ht, { list: s.images, onView: n.view, p: s }),
                        (s.attachments || []).map((c) =>
                            e.jsxs(
                                "div",
                                {
                                    className: "cm-att-wrap",
                                    children: [
                                        e.jsx(Wt, { p: s, att: c, ax: n }),
                                        e.jsx(Pc, { att: c }),
                                    ],
                                },
                                c.id,
                            ),
                        ),
                    ],
                }),
                e.jsxs("div", {
                    className: "cm-meta",
                    children: [
                        e.jsx("span", {
                            children: `${String(r.getHours()).padStart(2, "0")}:${String(r.getMinutes()).padStart(2, "0")} · ${r.getMonth() + 1}月${r.getDate()}日`,
                        }),
                        s.editedAt
                            ? e.jsx("span", { children: "已编辑" })
                            : null,
                        e.jsx("button", {
                            className: "cm-zone-tag",
                            onClick: () => n.zone(s.kind),
                            children: Dt(s),
                        }),
                        s.importCount
                            ? e.jsxs("span", {
                                  children: [de(s.importCount), " 人导入过"],
                              })
                            : null,
                    ],
                }),
                e.jsx("div", {
                    className: "cm-rights",
                    children:
                        "作品版权归作者所有。导入仅供个人使用，未经作者允许禁止二传、二改和商用。",
                }),
                e.jsx("div", { className: "cm-react-h", children: "表个态" }),
                e.jsx(Ut, { p: s, full: !0, ax: n }),
            ],
        }),
    });
}
function Tc({ onClose: s, onPosted: n, ax: t, profile: r, editing: c = null }) {
    const { state: a } = Vs(),
        [i, l] = f.useState((c == null ? void 0 : c.text) || ""),
        [h, o] = f.useState(() =>
            ((c == null ? void 0 : c.images) || []).map((k) => ({
                ...k,
                kept: !0,
                preview: me(k.thumb || k.key),
            })),
        ),
        [u, m] = f.useState(() =>
            ((c == null ? void 0 : c.attachments) || []).map((k) => ({
                ...k,
                kept: !0,
                localId: k.key,
            })),
        ),
        [x, d] = f.useState((c == null ? void 0 : c.sensitive) || ""),
        [j, g] = f.useState(!1),
        [w, v] = f.useState(!1),
        $ = f.useRef(null),
        z = f.useRef(null),
        P = f.useMemo(() => wr(a), [a]),
        [X, b] = f.useState(!1),
        N = (k) => {
            const C = new TextEncoder().encode(JSON.stringify(k));
            if (C.length > 2 * 1024 * 1024) {
                t.toast(
                    `群像卡太大了（${se(C.length)}），上限 2 MB，少选几个人或不带头像试试`,
                    "error",
                );
                return;
            }
            if (u.length >= 3) {
                t.toast("一条最多挂 3 个附件", "error");
                return;
            }
            let E = "";
            for (let R = 0; R < C.length; R += 32768)
                E += String.fromCharCode.apply(null, C.subarray(R, R + 32768));
            (m((R) => [
                ...R,
                {
                    localId: `cast${Date.now()}`,
                    kind: "cast",
                    name: k.name,
                    summary: `${k.chars.length} 个人 · ${k.bonds.length} 条关系`,
                    mime: "application/json",
                    data: btoa(E),
                    size: C.length,
                },
            ]),
                b(!1));
        },
        [T, M] = f.useState(null),
        [A, U] = f.useState(null),
        ae = ts(a),
        V = Mt(a),
        B = async (k, C, E) => {
            try {
                const R = await Cr(a, k, C, E);
                if (R.size > _e(k))
                    throw new Error(
                        `「${R.name}」太大了（${se(R.size)}），上限 ${se(_e(k))}`,
                    );
                m((_) =>
                    _.some((L) => L.localId === C)
                        ? _.map((L) =>
                              L.localId === C ? { ...R, localId: C } : L,
                          )
                        : [..._, { ...R, localId: C }],
                );
            } catch (R) {
                t.toast(R.message, "error");
            }
        },
        ge = async (k, C) => {
            if (u.some((E) => E.localId === C.id)) {
                m((E) => E.filter((R) => R.localId !== C.id));
                return;
            }
            if (u.length >= 3) {
                t.toast("一条最多挂 3 个附件", "error");
                return;
            }
            if (k === "char") {
                M({ id: C.id, initial: null });
                return;
            }
            B(k, C.id);
        },
        [Se, Ce] = f.useState(() =>
            c ? { zone: c.kind, sub: c.sub || "" } : null,
        ),
        Q = u.map((k) => J[k.kind]).find((k) => (k == null ? void 0 : k.zone)),
        K = Se || (Q ? { zone: Q.zone, sub: Q.sub } : null),
        re = K ? cs(K.zone) : null,
        Ae = (k) => {
            const C = cs(k);
            Ce({
                zone: k,
                sub: C.subs.length
                    ? (Q == null ? void 0 : Q.zone) === k
                        ? Q.sub
                        : (K == null ? void 0 : K.zone) === k
                          ? K.sub
                          : C.subs[0][0]
                    : "",
            });
        },
        [be] = f.useState(() => !rt()),
        [Xe, Ze] = f.useState(!1),
        [Pe, le] = f.useState(!1),
        ws = (i.trim() || h.length || u.length) && !!K && !w && (!be || Xe),
        ke = async () => {
            const k =
                h.reduce(
                    (C, E) =>
                        C +
                        (E.kept
                            ? 0
                            : Math.round(String(E.full || "").length * 0.75) +
                              Math.round(String(E.thumb || "").length * 0.75)),
                    0,
                ) + u.reduce((C, E) => C + (E.kept ? 0 : E.size || 0), 0);
            if (k > vn) {
                t.toast(
                    `这一条的图和附件加起来 ${se(k)}，上限 ${se(vn)}，分两条发试试`,
                    "error",
                );
                return;
            }
            (v(!0), be && ct());
            try {
                const C = {
                        text: i,
                        sensitive: x,
                        zone: K.zone,
                        sub: K.sub,
                        images: h.map(
                            ({
                                kept: R,
                                key: _,
                                full: L,
                                thumb: O,
                                w: G,
                                h: F,
                            }) =>
                                R
                                    ? { key: _ }
                                    : { full: L, thumb: O, w: G, h: F },
                        ),
                        attachments: u.map(
                            ({
                                kept: R,
                                key: _,
                                kind: L,
                                name: O,
                                summary: G,
                                mime: F,
                                data: Ye,
                            }) =>
                                R
                                    ? { key: _ }
                                    : {
                                          kind: L,
                                          name: O,
                                          summary: G,
                                          mime: F,
                                          data: Ye,
                                      },
                        ),
                    },
                    E = c ? await sr(c.id, C) : await nr(C);
                n(E.post, !!c);
            } catch (C) {
                (t.toast(te(C), "error"), v(!1));
            }
        };
    return e.jsxs("div", {
        className: "cm-layer cm-compose",
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsx("button", {
                        className: "cm-back",
                        onClick: s,
                        "aria-label": "取消",
                        children: e.jsx(pe, { size: 22, weight: "bold" }),
                    }),
                    e.jsx("b", { children: c ? "编辑" : "发帖" }),
                    e.jsx("button", {
                        className: "cm-pill",
                        disabled: !ws,
                        onClick: ke,
                        children: w
                            ? c
                                ? "保存中…"
                                : "发布中…"
                            : c
                              ? "保存"
                              : "发布",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "cm-scroll",
                children: [
                    e.jsxs("div", {
                        className: "cm-compose-who",
                        children: [
                            e.jsx(Ge, { user: r, size: 36 }),
                            e.jsxs("span", {
                                children: [
                                    e.jsx("b", {
                                        children: r == null ? void 0 : r.name,
                                    }),
                                    e.jsx("small", {
                                        children: K
                                            ? `发到「${[re.name, is(K.zone, K.sub)].filter(Boolean).join(" · ")}」`
                                            : "选一个分区（挂上附件会自动选好）",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("textarea", {
                        autoFocus: !0,
                        className: "cm-compose-text",
                        value: i,
                        maxLength: 2e3,
                        onChange: (k) => l(k.target.value),
                        placeholder:
                            "介绍一下你分享的东西：做了什么、适合什么样的人设、导入后怎么用",
                    }),
                    e.jsxs("div", {
                        className: "cm-count",
                        children: [i.length, " / 2000"],
                    }),
                    h.length > 0 &&
                        e.jsxs("div", {
                            className: "cm-compose-imgs",
                            children: [
                                h.map((k, C) =>
                                    e.jsxs(
                                        "span",
                                        {
                                            children: [
                                                e.jsx("img", {
                                                    src: k.preview,
                                                    alt: "",
                                                }),
                                                e.jsx("button", {
                                                    onClick: () =>
                                                        o((E) =>
                                                            E.filter(
                                                                (R, _) =>
                                                                    _ !== C,
                                                            ),
                                                        ),
                                                    "aria-label": "移除",
                                                    children: e.jsx(wn, {
                                                        size: 12,
                                                        weight: "bold",
                                                    }),
                                                }),
                                            ],
                                        },
                                        C,
                                    ),
                                ),
                                h.length < 4 &&
                                    e.jsx("button", {
                                        className: "cm-compose-add",
                                        onClick: () => {
                                            var k;
                                            return (k = $.current) == null
                                                ? void 0
                                                : k.click();
                                        },
                                        children: e.jsx(pt, { size: 22 }),
                                    }),
                            ],
                        }),
                    u.map((k) => {
                        var C;
                        return e.jsxs(
                            "div",
                            {
                                className: "cm-att compose",
                                children: [
                                    e.jsx("span", {
                                        className: "cm-att-ic",
                                        children: fs.createElement(
                                            us[k.kind] || ks,
                                            { size: 20 },
                                        ),
                                    }),
                                    e.jsxs("span", {
                                        className: "cm-att-t",
                                        children: [
                                            e.jsx("b", { children: k.name }),
                                            e.jsx("small", {
                                                children: [
                                                    (C = J[k.kind]) == null
                                                        ? void 0
                                                        : C.label,
                                                    k.summary,
                                                    se(k.size),
                                                ]
                                                    .filter(Boolean)
                                                    .join(" · "),
                                            }),
                                        ],
                                    }),
                                    k.kind === "char" &&
                                        !k.kept &&
                                        e.jsx("button", {
                                            className: "cm-att-edit",
                                            onClick: () =>
                                                M({
                                                    id: k.localId,
                                                    initial: k.opts || null,
                                                }),
                                            children: "编辑",
                                        }),
                                    k.kind === "chatCss" &&
                                        !k.kept &&
                                        (ae.length > 0 || V) &&
                                        e.jsx("button", {
                                            className: "cm-att-edit",
                                            onClick: () => U(k.localId),
                                            children: "头像框",
                                        }),
                                    e.jsx("button", {
                                        className: "cm-x",
                                        onClick: () =>
                                            m((E) =>
                                                E.filter(
                                                    (R) =>
                                                        R.localId !== k.localId,
                                                ),
                                            ),
                                        "aria-label": "移除",
                                        children: e.jsx(wn, {
                                            size: 14,
                                            weight: "bold",
                                        }),
                                    }),
                                ],
                            },
                            k.localId,
                        );
                    }),
                    e.jsx(qa, { open: X, onClose: () => b(!1), onPack: N }),
                    e.jsxs("div", {
                        className: "cm-zone-pick",
                        children: [
                            e.jsxs("div", {
                                className: "cm-zone-pick-h",
                                children: [
                                    e.jsx("b", { children: "发到哪个分区" }),
                                    !K && e.jsx("span", { children: "还没选" }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "cm-subs in-compose",
                                children: Es.map((k) => {
                                    const C = hn[k.k];
                                    return e.jsxs(
                                        "button",
                                        {
                                            className:
                                                (K == null
                                                    ? void 0
                                                    : K.zone) === k.k
                                                    ? "on"
                                                    : "",
                                            onClick: () => Ae(k.k),
                                            children: [
                                                e.jsx(C, { size: 14 }),
                                                k.name,
                                            ],
                                        },
                                        k.k,
                                    );
                                }),
                            }),
                            (re == null ? void 0 : re.subs.length) > 0 &&
                                e.jsx("div", {
                                    className: "cm-subs in-compose small",
                                    children: re.subs.map(([k, C]) =>
                                        e.jsx(
                                            "button",
                                            {
                                                className:
                                                    K.sub === k ? "on" : "",
                                                onClick: () =>
                                                    Ce({ zone: re.k, sub: k }),
                                                children: C,
                                            },
                                            k,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: "cm-setting in-compose",
                        onClick: () => d((k) => (k ? "" : "nsfw")),
                        children: [
                            e.jsxs("span", {
                                children: [
                                    e.jsx("b", {
                                        children: "含 NSFW / 深渊内容",
                                    }),
                                    e.jsx("small", {
                                        children: x
                                            ? "别人看到的是模糊的，确认后才能看"
                                            : "成人向，或暗黑、血腥、自伤这类题材请打开；没标的站主可以替你标",
                                    }),
                                ],
                            }),
                            e.jsx("i", {
                                className: `cm-switch ${x ? "on" : ""}`,
                            }),
                        ],
                    }),
                    c &&
                        e.jsx("div", {
                            className: "cm-compose-note warn",
                            children:
                                "保存后整条替换：删掉或换掉的图片、附件会从服务器上删除；换过的附件，导入过的人会重新看到「导入」。",
                        }),
                    be &&
                        e.jsxs("label", {
                            className: "cm-terms-agree",
                            children: [
                                e.jsx("input", {
                                    type: "checkbox",
                                    checked: Xe,
                                    onChange: (k) => Ze(k.target.checked),
                                }),
                                e.jsxs("span", {
                                    children: [
                                        "我确认发布的是本人原创，或已取得原作者授权并注明出处；已阅读并同意",
                                        e.jsxs("button", {
                                            type: "button",
                                            onClick: (k) => {
                                                (k.preventDefault(), le(!0));
                                            },
                                            children: ["《", it, "》"],
                                        }),
                                        "。",
                                    ],
                                }),
                            ],
                        }),
                    e.jsxs("div", {
                        className: "cm-compose-note",
                        children: [
                            "别人看到的是你的社区昵称，看不到登录用户名。角色卡默认只带人设和基本资料；头像、名字可以在编辑页修改，绑定的世界书可以逐条选择是否附带。聊天记录和记忆不会带出去。",
                            e.jsx("br", {}),
                            "发布即确认是本人原创或已获授权；禁止抄袭、洗稿、搬运。",
                            e.jsx("button", {
                                type: "button",
                                className: "cm-terms-link",
                                onClick: () => le(!0),
                                children: "发帖须知",
                            }),
                        ],
                    }),
                ],
            }),
            Pe && e.jsx(Rc, { onBack: () => le(!1) }),
            j &&
                e.jsx(Ar, {
                    groups: P,
                    picked: u.map((k) => k.localId),
                    onToggle: ge,
                    onCast: () => b(!0),
                    onBack: () => g(!1),
                }),
            A &&
                (() => {
                    const k = u.find((R) => R.localId === A),
                        C = k != null && k.opts ? k.opts.frameId : "none",
                        E = (R, _, L) => ({
                            label: R,
                            icon: L ? e.jsx(en, { size: 18 }) : null,
                            run: () => B("chatCss", A, _ ? { frameId: _ } : {}),
                        });
                    return e.jsx(Os, {
                        title: "附带哪一对头像框（对方导入后存进他的头像框库）",
                        onClose: () => U(null),
                        actions: [
                            ...(V && !V.id
                                ? [E(`正在用的：${V.name}`, null, C === null)]
                                : []),
                            ...ae.map((R) =>
                                E(
                                    `${R.name || "头像框"}${(V == null ? void 0 : V.id) === R.id ? "（正在用）" : ""}`,
                                    R.id,
                                    C === R.id,
                                ),
                            ),
                            E("不附带头像框", "none", C === "none"),
                        ],
                    });
                })(),
            T &&
                e.jsx(Or, {
                    charId: T.id,
                    initial: T.initial,
                    onBack: () => M(null),
                    onDone: (k) => {
                        const C = T.id;
                        (M(null), B("char", C, k));
                    },
                }),
            e.jsx("input", {
                ref: $,
                type: "file",
                accept: "image/*",
                multiple: !0,
                hidden: !0,
                onChange: async (k) => {
                    const C = [...(k.target.files || [])].slice(
                        0,
                        4 - h.length,
                    );
                    k.target.value = "";
                    for (const E of C)
                        try {
                            const R = await Mr(E),
                                _ = new Uint8Array(await E.arrayBuffer()),
                                L = ln(
                                    _,
                                    await ls(_, E.type).catch(() => null),
                                    E.name,
                                );
                            (L &&
                                (E.type === "image/png" &&
                                    E.size <= Ga &&
                                    (R.full = await new Promise((O, G) => {
                                        const F = new FileReader();
                                        ((F.onload = () => O(F.result)),
                                            (F.onerror = G),
                                            F.readAsDataURL(E));
                                    })),
                                m((O) =>
                                    O.some(
                                        (G) =>
                                            G.kind === L.kind &&
                                            G.name === L.name,
                                    )
                                        ? O
                                        : O.length >= 3 ||
                                            L.bytes.length > _e(L.kind)
                                          ? (t.toast(
                                                `认出这张图是${J[L.kind].label}，但附件已满或太大，没能挂上`,
                                                "error",
                                            ),
                                            O)
                                          : (t.toast(
                                                `认出是${J[L.kind].label}「${L.name}」，已挂成附件，别人能一键导入`,
                                            ),
                                            [
                                                ...O,
                                                Mn(
                                                    L,
                                                    `img${Date.now()}${Math.random()}`,
                                                ),
                                            ]),
                                )),
                                o((O) => [...O, R].slice(0, 4)));
                        } catch (R) {
                            t.toast(R.message, "error");
                        }
                },
            }),
            e.jsx("input", {
                ref: z,
                type: "file",
                accept: ".json,.txt,.css,.html,.htm,.png,application/json,text/plain,text/css,text/html,image/png",
                hidden: !0,
                onChange: async (k) => {
                    var G;
                    const C = (G = k.target.files) == null ? void 0 : G[0];
                    if (((k.target.value = ""), !C)) return;
                    if (C.size > Math.max(...Object.values(yn), _e("file"))) {
                        t.toast(
                            `文件太大了，上限 ${se(Math.max(...Object.values(yn)))}`,
                            "error",
                        );
                        return;
                    }
                    if (u.length >= 3) {
                        t.toast("一条最多挂 3 个附件", "error");
                        return;
                    }
                    const E = new Uint8Array(await C.arrayBuffer());
                    let R = "";
                    for (let F = 0; F < E.length; F += 32768)
                        R += String.fromCharCode.apply(
                            null,
                            E.subarray(F, F + 32768),
                        );
                    const _ = /\.png$/i.test(C.name)
                            ? "image/png"
                            : /\.css$/i.test(C.name)
                              ? "text/css"
                              : /\.json$/i.test(C.name)
                                ? "application/json"
                                : /\.html?$/i.test(C.name)
                                  ? "text/html"
                                  : "text/plain",
                        L = Lt(E, {
                            name: C.name,
                            mime: _,
                            imageData:
                                _ === "image/png"
                                    ? await ls(E, _).catch(() => null)
                                    : null,
                        }),
                        O = _e(L ? L.kind : "file");
                    if ((L ? L.bytes.length : C.size) > O) {
                        t.toast(
                            `${L ? J[L.kind].label : "文件"}太大了（${se(L ? L.bytes.length : C.size)}），上限 ${se(O)}`,
                            "error",
                        );
                        return;
                    }
                    (L &&
                        t.toast(
                            `认出是${J[L.kind].label}「${L.name}」，别人能一键导入`,
                        ),
                        m((F) => [
                            ...F,
                            L
                                ? Mn(L, `f${Date.now()}`)
                                : {
                                      localId: `f${Date.now()}`,
                                      kind: "file",
                                      name: C.name,
                                      summary: "",
                                      mime: _,
                                      data: btoa(R),
                                      size: C.size,
                                  },
                        ]));
                },
            }),
            e.jsxs("footer", {
                className: "cm-tools",
                children: [
                    e.jsx("button", {
                        onClick: () => {
                            var k;
                            return (k = $.current) == null ? void 0 : k.click();
                        },
                        "aria-label": "图片",
                        disabled: h.length >= 4,
                        children: e.jsx(os, { size: 22 }),
                    }),
                    e.jsx("button", {
                        onClick: () => {
                            var k;
                            return (k = z.current) == null ? void 0 : k.click();
                        },
                        "aria-label": "文件",
                        children: e.jsx(cr, { size: 22 }),
                    }),
                    e.jsx("button", {
                        className: `cm-tools-local ${j ? "on" : ""}`,
                        onClick: () => g(!0),
                        children: "从本机选要分享的内容",
                    }),
                ],
            }),
        ],
    });
}
function Rc({ onBack: s }) {
    return e.jsx(vs, {
        title: it,
        back: "返回",
        onBack: s,
        children: e.jsx("div", {
            className: "cm-terms",
            children: lt.map(([n, t], r) =>
                e.jsxs(
                    "p",
                    {
                        children: [
                            e.jsxs("b", { children: [r + 1, ". ", n] }),
                            t,
                        ],
                    },
                    n,
                ),
            ),
        }),
    });
}
const Ec = new Set(["美化素材", "字体", "付费资源"]);
function zc({ onAgree: s, onLeave: n }) {
    return e.jsx(Za, {
        bar: "community guide",
        kao: "( ˶ˆᗜˆ˵ )",
        no: "NO. 02",
        small: "( community guidelines )",
        title: ["社区", "发帖须知"],
        intro: "进入社区前请先读完。发布即表示你同意以下内容。",
        items: lt,
        isNew: (t) => Ec.has(t),
        marquee: [
            "PLEASE READ",
            "COMMUNITY",
            "ORIGINAL ONLY",
            "NO REPOST",
            "LITOT",
        ],
        okLabel: "我已阅读并同意",
        onOk: s,
        leaveLabel: "不同意，返回桌面",
        onLeave: n,
    });
}
function Lc({ profile: s, first: n, onClose: t, onSaved: r, ax: c }) {
    const [a, i] = f.useState((s == null ? void 0 : s.name) || ""),
        [l, h] = f.useState((s == null ? void 0 : s.bio) || ""),
        [o, u] = f.useState(void 0),
        [m, x] = f.useState(void 0),
        [d, j] = f.useState(!1),
        g = f.useRef(null),
        w = f.useRef(null),
        v = o === void 0 ? (s == null ? void 0 : s.avatar) : o,
        $ = m === void 0 ? (s == null ? void 0 : s.cover) : m,
        z = async () => {
            j(!0);
            try {
                const P = await tr({
                    nickname: a,
                    bio: l,
                    avatar: o,
                    cover: m,
                });
                r(P.profile);
            } catch (P) {
                (c.toast(te(P), "error"), j(!1));
            }
        };
    return e.jsxs("div", {
        className: "cm-layer",
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsx("button", {
                        className: "cm-back",
                        onClick: t,
                        "aria-label": "取消",
                        children: e.jsx(pe, { size: 22, weight: "bold" }),
                    }),
                    e.jsx("b", { children: n ? "设置社区资料" : "编辑资料" }),
                    e.jsx("button", {
                        className: "cm-pill",
                        disabled: !a.trim() || d,
                        onClick: z,
                        children: d ? "保存中…" : "保存",
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "cm-scroll",
                children: [
                    n &&
                        e.jsxs("div", {
                            className: "cm-first",
                            children: [
                                e.jsx("b", {
                                    children: "先给自己起个社区名字",
                                }),
                                e.jsx("span", {
                                    children:
                                        "发帖、表态都用这个名字。和登录账号分开，别人看不到你的登录用户名。",
                                }),
                            ],
                        }),
                    e.jsxs("div", {
                        className: `cm-prof-cover${$ ? " has-img" : ""}`,
                        children: [
                            $ &&
                                e.jsx("img", {
                                    src: $.startsWith("data:") ? $ : me($),
                                    alt: "",
                                }),
                            e.jsxs("span", {
                                className: "cm-prof-cover-acts",
                                children: [
                                    $ &&
                                        e.jsx("button", {
                                            onClick: () => x(null),
                                            children: "移除",
                                        }),
                                    e.jsxs("button", {
                                        onClick: () => {
                                            var P;
                                            return (P = w.current) == null
                                                ? void 0
                                                : P.click();
                                        },
                                        children: [
                                            e.jsx(os, { size: 14 }),
                                            $ ? "更换背景" : "上传背景",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "cm-prof-av on-cover",
                        children: [
                            e.jsxs("button", {
                                onClick: () => {
                                    var P;
                                    return (P = g.current) == null
                                        ? void 0
                                        : P.click();
                                },
                                children: [
                                    e.jsx(Ge, {
                                        user: { name: a || "?", avatar: v },
                                        size: 88,
                                    }),
                                    e.jsx("span", {
                                        className: "cm-prof-cam",
                                        children: e.jsx(os, { size: 14 }),
                                    }),
                                ],
                            }),
                            e.jsxs("span", {
                                className: "cm-prof-btns",
                                children: [
                                    e.jsx("button", {
                                        className: "cm-link",
                                        onClick: () => {
                                            var P;
                                            return (P = g.current) == null
                                                ? void 0
                                                : P.click();
                                        },
                                        children: v ? "换头像" : "选头像",
                                    }),
                                    v &&
                                        e.jsx("button", {
                                            className: "cm-link muted",
                                            onClick: () => u(null),
                                            children: "移除",
                                        }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "cm-form",
                        children: [
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "昵称" }),
                                    e.jsx("input", {
                                        value: a,
                                        maxLength: 20,
                                        onChange: (P) => i(P.target.value),
                                        placeholder: "社区里显示的名字",
                                    }),
                                    e.jsxs("em", {
                                        children: [a.length, "/20"],
                                    }),
                                ],
                            }),
                            e.jsxs("label", {
                                children: [
                                    e.jsx("span", { children: "简介" }),
                                    e.jsx("input", {
                                        value: l,
                                        maxLength: 80,
                                        onChange: (P) => h(P.target.value),
                                        placeholder: "一句话介绍自己（可不填）",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "cm-compose-note",
                        children: [
                            s != null && s.id
                                ? `你的短号是 @${s.id}，不会变。`
                                : "保存后会给你一个随机短号，不会变。",
                            "昵称、头像、背景和简介可随时修改。",
                        ],
                    }),
                ],
            }),
            e.jsx("input", {
                ref: g,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: async (P) => {
                    var b;
                    const X = (b = P.target.files) == null ? void 0 : b[0];
                    if (((P.target.value = ""), X))
                        try {
                            u(await Rr(X));
                        } catch (N) {
                            c.toast(N.message, "error");
                        }
                },
            }),
            e.jsx("input", {
                ref: w,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: async (P) => {
                    var b;
                    const X = (b = P.target.files) == null ? void 0 : b[0];
                    if (((P.target.value = ""), X))
                        try {
                            x(await Tr(X));
                        } catch (N) {
                            c.toast(N.message, "error");
                        }
                },
            }),
        ],
    });
}
function Ac({ ax: s }) {
    const n = ze({ mine: !0 }, s),
        t = n.ids
            .map((r) => s.byId[r])
            .filter((r) => r && (As(r) || r.importCount));
    return n.state === "loading"
        ? e.jsx(Bt, { n: 2 })
        : e.jsxs(e.Fragment, {
              children: [
                  t.length > 0 &&
                      e.jsx("div", {
                          className: "cm-sec",
                          children: "我的分享收到的",
                      }),
                  t.map((r) => {
                      var l, h, o, u, m;
                      const c = As(r),
                          a = (l = r.images) == null ? void 0 : l[0],
                          i =
                              us[
                                  (o =
                                      (h = r.attachments) == null
                                          ? void 0
                                          : h[0]) == null
                                      ? void 0
                                      : o.kind
                              ] || ks;
                      return e.jsxs(
                          "div",
                          {
                              className: "cm-notif",
                              onClick: () => s.open(r),
                              children: [
                                  e.jsx("span", {
                                      className: "cm-notif-ic",
                                      children: c
                                          ? e.jsx(ir, {
                                                size: 18,
                                                weight: "fill",
                                            })
                                          : e.jsx(Ue, {
                                                size: 18,
                                                weight: "bold",
                                            }),
                                  }),
                                  e.jsxs("div", {
                                      children: [
                                          e.jsxs("p", {
                                              children: [
                                                  "「",
                                                  ((m =
                                                      (u = r.attachments) ==
                                                      null
                                                          ? void 0
                                                          : u[0]) == null
                                                      ? void 0
                                                      : m.name) ||
                                                      r.text.slice(0, 14) ||
                                                      "图片",
                                                  "」",
                                              ],
                                          }),
                                          e.jsxs("div", {
                                              className: "cm-notif-chips",
                                              children: [
                                                  r.importCount
                                                      ? e.jsxs("span", {
                                                            className: "strong",
                                                            children: [
                                                                e.jsx(Ue, {
                                                                    size: 13,
                                                                    weight: "bold",
                                                                }),
                                                                r.importCount,
                                                                " 人导入",
                                                            ],
                                                        })
                                                      : null,
                                                  [...Ya, ...ot]
                                                      .filter(([x]) => {
                                                          var d;
                                                          return (d =
                                                              r.reactions) ==
                                                              null
                                                              ? void 0
                                                              : d[x];
                                                      })
                                                      .map(([x, d]) =>
                                                          e.jsxs(
                                                              "span",
                                                              {
                                                                  children: [
                                                                      d,
                                                                      " ",
                                                                      r
                                                                          .reactions[
                                                                          x
                                                                      ],
                                                                  ],
                                                              },
                                                              x,
                                                          ),
                                                      ),
                                              ],
                                          }),
                                          e.jsxs("small", {
                                              children: [
                                                  dt(r.createdAt),
                                                  "发布",
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsx("span", {
                                      className: "cm-notif-th",
                                      children: a
                                          ? e.jsx("img", {
                                                src: me(a.thumb || a.key),
                                                alt: "",
                                            })
                                          : e.jsx(i, { size: 20 }),
                                  }),
                              ],
                          },
                          r.id,
                      );
                  }),
                  n.state === "ready" &&
                      !t.length &&
                      e.jsx(he, {
                          icon: gt,
                          title: "还没有动静",
                          sub: "你分享的东西收到表态或被导入时，会显示在这里",
                      }),
              ],
          });
}
function Ic({ ax: s, me: n, onEdit: t }) {
    const [r, c] = f.useState("mine"),
        a = ze({ mine: !0 }, s),
        i = ze({ saved: !0 }, s);
    s.mineRef.current = a;
    const l = a.ids.map((u) => s.byId[u]).filter(Boolean),
        h = {
            posts: l.length,
            imports: l.reduce((u, m) => u + (m.importCount || 0), 0),
            reactions: l.reduce((u, m) => u + As(m), 0),
        },
        o = i.ids.length;
    return e.jsxs(e.Fragment, {
        children: [
            e.jsx(Kt, {
                profile: n == null ? void 0 : n.profile,
                stats: h,
                quota: s.quota,
                actions: e.jsxs(e.Fragment, {
                    children: [
                        e.jsxs("button", {
                            className: "cm-btn",
                            onClick: t,
                            children: [
                                e.jsx(ut, { size: 13, weight: "bold" }),
                                n != null && n.profile
                                    ? "Edit Profile"
                                    : "Set Up Profile",
                            ],
                        }),
                        e.jsxs("button", {
                            className: "cm-btn k",
                            onClick: s.compose,
                            children: [
                                e.jsx(pt, { size: 13, weight: "bold" }),
                                "New Post",
                            ],
                        }),
                    ],
                }),
            }),
            e.jsx(rc, { t: s.titles, onOpen: s.titlePage }),
            e.jsx("div", {
                className: "cm-seg-wrap",
                children: e.jsx(xn, {
                    value: r,
                    onChange: c,
                    options: [
                        ["mine", "Posts", l.length],
                        ["saved", "Saved", o],
                    ],
                }),
            }),
            r === "mine"
                ? e.jsx(Le, {
                      list: a,
                      ax: s,
                      empty: e.jsx(he, {
                          icon: bs,
                          title: "还没有分享过",
                          sub: "把自己做的美化、角色卡分享出去吧",
                          action: e.jsx("button", {
                              className: "cm-pill",
                              onClick: s.compose,
                              children: "发帖",
                          }),
                      }),
                  })
                : e.jsx(Le, {
                      list: i,
                      ax: s,
                      empty: e.jsx(he, {
                          icon: sn,
                          title: "还没有收藏",
                          sub: "看到喜欢的点右下角的书签",
                      }),
                  }),
        ],
    });
}
function Oc({ list: s, index: n, p: t, ax: r, onClose: c }) {
    var j;
    const [a, i] = f.useState(n),
        [l, h] = f.useState({}),
        o = f.useRef(0),
        u = s[a],
        m = u.key || `local${a}`;
    f.useEffect(() => {
        if (l[m] || !u.key) return;
        let g = !1;
        return (
            (async () => {
                try {
                    const w = await fetch(me(u.key));
                    if (!w.ok) return;
                    const v = w.headers.get("content-type") || "image/jpeg",
                        $ = new Uint8Array(await w.arrayBuffer()),
                        z = ln(
                            $,
                            await ls($, v).catch(() => null),
                            `图片${a + 1}`,
                        );
                    g ||
                        h((P) => ({
                            ...P,
                            [m]: { bytes: $, mime: v, sniffed: z },
                        }));
                } catch {}
            })(),
            () => {
                g = !0;
            }
        );
    }, [m]);
    const x = l[m],
        d = async (g) => {
            if ((ie(g), !x)) {
                r.toast("图片还在加载，稍等一下");
                return;
            }
            (await xs(
                x.bytes,
                `litot-${(t == null ? void 0 : t.id) || "image"}-${a + 1}.${Is(x.mime)}`,
                x.mime,
            )) === "tap" &&
                r.askTap({
                    label: "存图片",
                    run: () =>
                        xs(
                            x.bytes,
                            `litot-${(t == null ? void 0 : t.id) || "image"}-${a + 1}.${Is(x.mime)}`,
                            x.mime,
                        ),
                });
        };
    return e.jsxs("div", {
        className: "cm-viewer",
        onClick: c,
        onTouchStart: (g) => {
            o.current = g.touches[0].clientX;
        },
        onTouchEnd: (g) => {
            const w = g.changedTouches[0].clientX - o.current;
            Math.abs(w) > 50 &&
                (g.stopPropagation(),
                i((v) =>
                    Math.max(0, Math.min(s.length - 1, v + (w < 0 ? 1 : -1))),
                ));
        },
        children: [
            e.jsx("img", { src: u.preview || me(u.key), alt: "" }),
            s.length > 1 &&
                e.jsx("span", {
                    className: "cm-viewer-n",
                    children: s.map((g, w) =>
                        e.jsx("i", { className: w === a ? "on" : "" }, w),
                    ),
                }),
            u.key &&
                e.jsxs("div", {
                    className: "cm-viewer-bar",
                    onClick: ie,
                    children: [
                        e.jsxs("button", {
                            onClick: d,
                            children: [e.jsx(Ue, { size: 18 }), "存图"],
                        }),
                        (x == null ? void 0 : x.sniffed) &&
                            e.jsxs("button", {
                                className: "strong",
                                onClick: (g) => {
                                    (ie(g),
                                        r.importSniffed(
                                            t,
                                            x.sniffed,
                                            `${t == null ? void 0 : t.id}:img:${u.key}`,
                                        ));
                                },
                                children: [
                                    "导入「",
                                    x.sniffed.name,
                                    "」",
                                    e.jsx("small", {
                                        children:
                                            (j = J[x.sniffed.kind]) == null
                                                ? void 0
                                                : j.label,
                                    }),
                                ],
                            }),
                    ],
                }),
        ],
    });
}
function Os({ title: s, actions: n, onClose: t }) {
    return e.jsx("div", {
        className: "cm-sheet-bg",
        onClick: t,
        children: e.jsxs("div", {
            className: "cm-sheet",
            onClick: ie,
            children: [
                e.jsxs("div", {
                    className: "cm-sheet-g",
                    children: [
                        s &&
                            e.jsx("div", {
                                className: "cm-sheet-title",
                                children: s,
                            }),
                        n.map((r) =>
                            e.jsxs(
                                "button",
                                {
                                    className: r.danger ? "danger" : "",
                                    onClick: () => {
                                        (t(), r.run());
                                    },
                                    children: [r.icon, r.label],
                                },
                                r.label,
                            ),
                        ),
                    ],
                }),
                e.jsx("div", {
                    className: "cm-sheet-g",
                    children: e.jsx("button", {
                        className: "cancel",
                        onClick: t,
                        children: "取消",
                    }),
                }),
            ],
        }),
    });
}
function _c({ p: s, onOk: n, onClose: t }) {
    const r = gs[s.sensitive];
    return e.jsx("div", {
        className: "cm-alert-bg",
        onClick: t,
        children: e.jsxs("div", {
            className: "cm-alert",
            onClick: ie,
            role: "alertdialog",
            "aria-label": r.title,
            children: [
                e.jsx("span", {
                    className: `cm-alert-ic s-${s.sensitive}`,
                    children: e.jsx(jt, { size: 22, weight: "fill" }),
                }),
                e.jsx("b", { children: r.title }),
                e.jsx("p", { children: r.desc }),
                e.jsxs("div", {
                    className: "cm-alert-btns",
                    children: [
                        e.jsx("button", { onClick: t, children: "取消" }),
                        e.jsx("button", {
                            className: "strong",
                            onClick: n,
                            children: "我已知晓，查看",
                        }),
                    ],
                }),
            ],
        }),
    });
}
const Dc = [
    ["share", "社区", lr],
    ["inbox", "通知", gt],
    ["me", "我", ht],
];
function qc({ onBack: s }) {
    var pn;
    const n = Ea(),
        t = Vs(),
        [r, c] = f.useState("share"),
        [a, i] = f.useState([]),
        [l, h] = f.useState(!1),
        [o, u] = f.useState(null),
        [m, x] = f.useState({}),
        [d, j] = f.useState(null),
        [g, w] = f.useState(null),
        [v, $] = f.useState(""),
        [z, P] = f.useState(null),
        [X, b] = f.useState(() => za()),
        [N, T] = f.useState(null),
        [M, A] = f.useState(null),
        [U, ae] = f.useState(null),
        [V, B] = f.useState(() => La()),
        ge = !1,
        [Se, Ce] = f.useState(null),
        [Q, K] = f.useState(null),
        [re, Ae] = f.useState(null),
        be = f.useRef(null),
        Xe = f.useRef(null),
        Ze = f.useRef(null),
        Pe = Aa(),
        [le, ws] = f.useState(() => rt()),
        [ke, k] = tc(Pe && le),
        [C, E] = f.useState(!1);
    f.useEffect(() => {
        ke && le && ac(ke) && E(!0);
    }, [!!ke, le]);
    const R = f.useCallback(
            () =>
                Ia()
                    .then(j)
                    .catch(() => {}),
            [],
        ),
        _ = f.useCallback(
            () =>
                Oa()
                    .then((p) => w(p.zones))
                    .catch(() => {}),
            [],
        );
    f.useEffect(() => {
        Pe && (R(), _());
    }, [Pe, R, _]);
    const L = f.useCallback(
            (p) =>
                x((y) => ({
                    ...y,
                    ...Object.fromEntries(p.map((S) => [S.id, S])),
                })),
            [],
        ),
        O = (p, y) => x((S) => (S[p] ? { ...S, [p]: y(S[p]) } : S)),
        G = (p) =>
            i((y) => [...y.filter((S) => !(S.t === p.t && S.id === p.id)), p]),
        F = () => i((p) => p.slice(0, -1)),
        Ye = () => (d != null && d.profile ? h(!0) : u("first")),
        Ie = ke && {
            ...ke,
            myName:
                (pn = d == null ? void 0 : d.profile) == null
                    ? void 0
                    : pn.name,
        },
        fn = (p) => {
            (j((y) =>
                y != null && y.profile
                    ? { ...y, profile: { ...y.profile, title: p } }
                    : y,
            ),
                x((y) =>
                    Object.fromEntries(
                        Object.entries(y).map(([S, I]) => [
                            S,
                            I.isMine
                                ? { ...I, author: { ...I.author, title: p } }
                                : I,
                        ]),
                    ),
                ));
        },
        ee = {
            titles: Ie,
            titlePage: (p) => G({ t: `t-${p}`, id: p }),
            byId: m,
            toast: n,
            upsert: L,
            busy: v,
            prog: z,
            imported: X,
            mineRef: Xe,
            zones: g,
            isAdmin: !!(d != null && d.isAdmin),
            quota: d == null ? void 0 : d.quota,
            revealed: V,
            showSensitive: ge,
            askReveal: (p) => Ce(p),
            open: (p) => p && G({ t: "post", id: p.id }),
            zone: (p) => {
                (g != null && g[p] && _a(p, g[p].posts),
                    G({ t: "zone", id: p }));
            },
            user: (p) =>
                (p == null ? void 0 : p.id) && G({ t: "user", id: p.id, u: p }),
            compose: Ye,
            view: (p, y, S) => T({ list: p, i: y, p: S }),
            askTap: (p) => Ae(p),
            saveAtt: async (p, y, S = null) => {
                const I = `${p.id}:${y.id}`;
                let D = S;
                if (!D) {
                    $(I);
                    try {
                        D = await rs(y);
                    } catch (xe) {
                        (n(te(xe), "error"), $(""));
                        return;
                    }
                    $("");
                }
                const ue = pc(y);
                (await xs(D, ue, y.mime)) === "tap" &&
                    Ae({ label: `存「${ue}」`, run: () => xs(D, ue, y.mime) });
            },
            importSniffed: async (p, y, S) => {
                var I;
                if (!(
                    X.has(S) && !confirm(`「${y.name}」之前导入过，再导一份？`)
                ))
                    try {
                        if (y.kind === "cast") {
                            K({
                                pack: Ts(new TextDecoder().decode(y.bytes)),
                                p,
                                key: S,
                            });
                            return;
                        }
                        const D = await Xn(
                            { kind: y.kind, name: y.name, mime: y.mime },
                            y.bytes,
                            t,
                        );
                        ($s(S), b((oe) => new Set([...oe, S])));
                        const ue = p ? await Ss(p.id).catch(() => null) : null;
                        (ue &&
                            O(p.id, (oe) => ({
                                ...oe,
                                importCount: ue.importCount,
                            })),
                            y.kind === "char"
                                ? kn(y.bytes, { sub: "已添加到联系人" })
                                : Nn(
                                      /^image\/png/.test(y.mime || "")
                                          ? new Blob([y.bytes], {
                                                type: "image/png",
                                            })
                                          : "",
                                      {
                                          title: "Imported",
                                          lines: [
                                              {
                                                  name: y.name,
                                                  meta:
                                                      (I = J[y.kind]) == null
                                                          ? void 0
                                                          : I.label,
                                              },
                                              { name: D },
                                          ],
                                      },
                                  ));
                    } catch (D) {
                        n(te(D), "error");
                    }
            },
            menu: (p) => A(p),
            react: async (p, y) => {
                const S = !(p.mine || []).includes(y);
                O(p.id, (I) => ({
                    ...I,
                    mine: S ? [...I.mine, y] : I.mine.filter((D) => D !== y),
                    reactions: {
                        ...I.reactions,
                        [y]: Math.max(0, (I.reactions[y] || 0) + (S ? 1 : -1)),
                    },
                }));
                try {
                    const I = await Da(p.id, y, S);
                    O(p.id, (D) => ({ ...D, ...I }));
                } catch (I) {
                    (O(p.id, () => p), n(te(I), "error"));
                }
            },
            save: async (p) => {
                const y = !p.savedByMe;
                O(p.id, (S) => ({ ...S, savedByMe: y }));
                try {
                    (await Fa(p.id, y),
                        y && n("已收藏，在「我 → 我收藏的」里"));
                } catch (S) {
                    (O(p.id, () => p), n(te(S), "error"));
                }
            },
            importAtt: async (p, y) => {
                var I;
                const S = `${p.id}:${y.id}`;
                if (!(
                    y.kind !== "file" &&
                    X.has(S) &&
                    !confirm(`「${y.name}」之前导入过，再导一份？`)
                )) {
                    ($(S), P({ key: S, pct: 0 }));
                    try {
                        const D = await rs(y, {
                            onProgress: (oe) => {
                                const xe = Math.floor(oe * 100);
                                P((Oe) =>
                                    (Oe == null ? void 0 : Oe.key) === S &&
                                    Oe.pct === xe
                                        ? Oe
                                        : { key: S, pct: xe },
                                );
                            },
                        });
                        if (y.kind === "cast") {
                            (K({
                                pack: Ts(new TextDecoder().decode(D)),
                                p,
                                key: S,
                            }),
                                $(""),
                                P(null));
                            return;
                        }
                        P({ key: S, phase: "store" });
                        const ue = await Xn(y, D, t);
                        if (y.kind !== "file") {
                            ($s(S), b((xe) => new Set([...xe, S])));
                            const oe = await Ss(p.id).catch(() => null);
                            oe &&
                                O(p.id, (xe) => ({
                                    ...xe,
                                    importCount: oe.importCount,
                                }));
                        }
                        y.kind === "char"
                            ? kn(D, { sub: "已添加到联系人" })
                            : Nn(
                                  fc(D)
                                      ? new Blob([D], { type: "image/png" })
                                      : "",
                                  {
                                      title: "Imported",
                                      lines: [
                                          {
                                              name: y.name,
                                              meta:
                                                  (I = J[y.kind]) == null
                                                      ? void 0
                                                      : I.label,
                                          },
                                          { name: ue },
                                      ],
                                  },
                              );
                    } catch (D) {
                        n(te(D), "error");
                    }
                    ($(""), P(null));
                }
            },
        },
        jn = async (p, y) => {
            try {
                (await Ja(p.id, y),
                    O(p.id, (S) => ({ ...S, sensitive: y })),
                    n(y ? "已标为 NSFW / 深渊" : "已取消标记"));
            } catch (S) {
                n(te(S), "error");
            }
        },
        qt = async (p) => {
            if (
                confirm(
                    p.isMine
                        ? "删除这条分享？图片和附件会一起删掉，已经导入过的人不受影响。"
                        : "以站主身份删除这条分享？",
                )
            )
                try {
                    (await Va(p.id),
                        [be, Xe, Ze].forEach((y) => {
                            var S;
                            return (S = y.current) == null
                                ? void 0
                                : S.drop(p.id);
                        }),
                        x((y) => {
                            const { [p.id]: S, ...I } = y;
                            return I;
                        }),
                        i((y) =>
                            y.filter((S) => !(S.t === "post" && S.id === p.id)),
                        ),
                        R(),
                        _(),
                        n("已删除"));
                } catch (y) {
                    n(te(y), "error");
                }
        };
    if (!Pe)
        return e.jsxs("div", {
            className: "cm-shell",
            children: [
                e.jsxs("header", {
                    className: "cm-nav",
                    children: [
                        e.jsxs("button", {
                            className: "cm-back",
                            onClick: s,
                            children: [
                                e.jsx(pe, { size: 22, weight: "bold" }),
                                "桌面",
                            ],
                        }),
                        e.jsx("b", { children: "社区" }),
                        e.jsx("span", {}),
                    ],
                }),
                e.jsx("div", {
                    className: "cm-body",
                    children: e.jsx(he, {
                        icon: ht,
                        title: "登录之后才能看社区",
                        sub: "在设置里登录账号",
                    }),
                }),
            ],
        });
    const Gt = { share: "", inbox: "通知", me: "我" }[r];
    return e.jsxs("div", {
        className: "cm-shell",
        children: [
            e.jsxs("header", {
                className: "cm-nav",
                children: [
                    e.jsxs("button", {
                        className: "cm-back",
                        onClick: s,
                        children: [
                            e.jsx(pe, { size: 22, weight: "bold" }),
                            "桌面",
                        ],
                    }),
                    e.jsx("b", { children: Gt }),
                    e.jsx("span", {
                        className: "cm-nav-r",
                        children:
                            r === "share"
                                ? e.jsx("button", {
                                      className: "cm-icon",
                                      onClick: Ye,
                                      "aria-label": "发帖",
                                      children: e.jsx(bs, { size: 22 }),
                                  })
                                : null,
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "cm-body",
                children: [
                    r === "share" && e.jsx(Sc, { ax: ee, feedRef: be }),
                    r === "inbox" && e.jsx(Ac, { ax: ee }),
                    r === "me" &&
                        e.jsx(Ic, {
                            ax: ee,
                            me: d,
                            onEdit: () =>
                                u(d != null && d.profile ? "edit" : "first"),
                        }),
                ],
            }),
            e.jsx("nav", {
                className: "cm-tabbar",
                children: Dc.map(([p, y, S]) =>
                    e.jsxs(
                        "button",
                        {
                            className: r === p ? "on" : "",
                            onClick: () => {
                                (c(p), i([]));
                            },
                            children: [
                                e.jsx(S, {
                                    size: 22,
                                    weight: r === p ? "fill" : "regular",
                                }),
                                e.jsx("span", { children: y }),
                            ],
                        },
                        p,
                    ),
                ),
            }),
            a.map((p, y) =>
                e.jsxs(
                    "div",
                    {
                        className: "cm-layer-slot",
                        style: { zIndex: 5 + y },
                        children: [
                            p.t === "post" &&
                                m[p.id] &&
                                e.jsx(Mc, { p: m[p.id], ax: ee, onBack: F }),
                            p.t === "zone" &&
                                e.jsx(Cc, {
                                    k: p.id,
                                    ax: ee,
                                    onBack: F,
                                    listRef: Ze,
                                }),
                            p.t === "user" &&
                                e.jsx(Xc, { u: p.u, ax: ee, onBack: F }),
                            p.t === "t-fortune" &&
                                e.jsx(lc, {
                                    t: Ie,
                                    setT: k,
                                    onBack: F,
                                    toast: n,
                                    onDraw: () => {
                                        (F(), ee.titlePage("draw"));
                                    },
                                }),
                            p.t === "t-draw" &&
                                e.jsx(dc, {
                                    t: Ie,
                                    setT: k,
                                    onBack: F,
                                    toast: n,
                                    onWorn: fn,
                                    onMine: () => ee.titlePage("mine"),
                                    onRules: () => ee.titlePage("rules"),
                                }),
                            p.t === "t-mine" &&
                                e.jsx(hc, {
                                    t: Ie,
                                    setT: k,
                                    onBack: F,
                                    toast: n,
                                    onWorn: fn,
                                }),
                            p.t === "t-rules" && e.jsx(uc, { onBack: F }),
                        ],
                    },
                    `${p.t}:${p.id}`,
                ),
            ),
            (l || U) &&
                e.jsx(Tc, {
                    ax: ee,
                    profile: d == null ? void 0 : d.profile,
                    editing: U,
                    onClose: () => {
                        (h(!1), ae(null));
                    },
                    onPosted: (p, y) => {
                        var S, I;
                        if (
                            (!y && p != null && p.kind && Ba(p.kind),
                            L([p]),
                            R(),
                            _(),
                            y)
                        ) {
                            (ae(null), n("已保存"));
                            return;
                        }
                        ((S = be.current) == null || S.add(p.id),
                            (I = Xe.current) == null || I.add(p.id),
                            h(!1),
                            i([]),
                            c("share"),
                            n("已发布"));
                    },
                }),
            o &&
                e.jsx(Lc, {
                    ax: ee,
                    profile: d == null ? void 0 : d.profile,
                    first: o === "first",
                    onClose: () => u(null),
                    onSaved: (p) => {
                        const y = o === "first" && r === "share";
                        (j((S) => ({ ...(S || {}), profile: p })),
                            x((S) =>
                                Object.fromEntries(
                                    Object.entries(S).map(([I, D]) => [
                                        I,
                                        D.isMine
                                            ? {
                                                  ...D,
                                                  author: { ...D.author, ...p },
                                              }
                                            : D,
                                    ]),
                                ),
                            ),
                            u(null),
                            y && h(!0));
                    },
                }),
            C &&
                le &&
                e.jsx(xc, {
                    t: Ie,
                    onClose: () => E(!1),
                    onGo: () => {
                        (E(!1),
                            c("me"),
                            i([{ t: "t-fortune", id: "fortune" }]));
                    },
                }),
            !le &&
                e.jsx(zc, {
                    onAgree: () => {
                        (ct(), ws(!0));
                    },
                    onLeave: s,
                }),
            N &&
                e.jsx(Oc, {
                    list: N.list,
                    index: N.i,
                    p: N.p,
                    ax: ee,
                    onClose: () => T(null),
                }),
            re &&
                e.jsx(Os, {
                    title: "文件准备好了",
                    onClose: () => Ae(null),
                    actions: [
                        {
                            label: re.label,
                            icon: e.jsx(Ue, { size: 18 }),
                            run: re.run,
                        },
                    ],
                }),
            M &&
                e.jsx(Os, {
                    title: M.isMine ? null : "站主操作",
                    onClose: () => A(null),
                    actions: [
                        ...(M.isMine
                            ? [
                                  {
                                      label: "编辑",
                                      icon: e.jsx(ut, { size: 18 }),
                                      run: () => ae(M),
                                  },
                              ]
                            : []),
                        ...(!M.isMine && ee.isAdmin
                            ? [
                                  M.sensitive
                                      ? {
                                            label: "取消 NSFW / 深渊标记",
                                            icon: e.jsx(en, { size: 18 }),
                                            run: () => jn(M, ""),
                                        }
                                      : {
                                            label: "标为 NSFW / 深渊",
                                            icon: e.jsx(xt, { size: 18 }),
                                            run: () => jn(M, "nsfw"),
                                        },
                              ]
                            : []),
                        {
                            label: "删除这条分享",
                            danger: !0,
                            icon: e.jsx(ar, { size: 18 }),
                            run: () => qt(M),
                        },
                    ],
                }),
            e.jsx(Ha, {
                open: !!Q,
                pack: Q == null ? void 0 : Q.pack,
                onClose: () => K(null),
                onDone: async () => {
                    const { p, key: y } = Q;
                    ($s(y), b((I) => new Set([...I, y])));
                    const S = await Ss(p.id).catch(() => null);
                    S && O(p.id, (I) => ({ ...I, importCount: S.importCount }));
                },
            }),
            Se &&
                e.jsx(_c, {
                    p: Se,
                    onClose: () => Ce(null),
                    onOk: () => {
                        (Wa(Se.id), B((p) => new Set([...p, Se.id])), Ce(null));
                    },
                }),
        ],
    });
}
export { qc as default };
