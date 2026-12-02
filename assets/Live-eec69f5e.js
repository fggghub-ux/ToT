import { r as w, j as e, R as Le, a as Ds } from "./vendor-react-95fb27ea.js";
import {
    u as Fs,
    kC as De,
    c as Ie,
    l as He,
    a as Me,
    cE as Ce,
    l0 as rs,
    aK as _e,
    lR as Ze,
    A as Ps,
    l1 as Qe,
    kv as cs,
    lS as Rs,
    lT as Bs,
    lb as Ws,
    lU as ds,
    ax as ze,
    ay as Ke,
    lV as Ls,
    lW as Hs,
    lX as _s,
    lY as zs,
    lI as ms,
    lZ as Ks,
    l_ as Vs,
    aF as fe,
    dH as pe,
    l$ as Js,
    m0 as Us,
    fX as hs,
    lJ as Gs,
    lK as Xs,
    m1 as Ys,
    ey as qs,
    dG as Zs,
    kB as us,
    m2 as Qs,
    m3 as et,
    m4 as xs,
    kN as ne,
    kT as st,
    kV as tt,
    kJ as Fe,
    m5 as K,
    m6 as nt,
    kG as $e,
    kI as ce,
    m7 as Ae,
    m8 as at,
    m9 as lt,
    kH as re,
    ma as es,
    lE as Pe,
    mb as it,
    mc as ot,
    md as rt,
    me as vs,
    lD as fs,
    lC as ps,
    mf as ct,
    mg as dt,
    mh as mt,
    mi as ht,
    mj as ut,
    mk as xt,
    ml as vt,
    mm as ft,
    kW as pt,
    mn as jt,
    mo as yt,
    lF as ss,
    dj as gt,
    mp as bt,
    mq as ts,
    q as Nt,
} from "./app-8da4ef6d.js";
function ae() {
    const { state: s, patch: t, patchChar: n } = Fs(),
        a = De(s),
        r = w.useCallback(
            (c) =>
                t((d) => {
                    const y = De(d);
                    return { travel: { ...y, ...c(y) } };
                }),
            [t],
        ),
        o = w.useCallback(
            (c, d) =>
                r((y) => ({
                    trips: y.trips.map((m) =>
                        m.id === c
                            ? {
                                  ...m,
                                  ...(typeof d == "function" ? d(m) : d),
                                  updatedAt: Date.now(),
                              }
                            : m,
                    ),
                })),
            [r],
        );
    return { state: s, tv: a, update: r, putTrip: o, patch: t, patchChar: n };
}
const Z = (s) =>
        function ({ size: n = 20 }) {
            return e.jsx("svg", {
                width: n,
                height: n,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: s,
            });
        },
    kt = Z(
        e.jsxs(e.Fragment, {
            children: [
                e.jsx("path", {
                    d: "M10.5 13.5 3 11l1.5-1.5 7 1 4.5-4.5c.8-.8 2.2-.8 2.9-.1.7.7.7 2.1-.1 2.9L14.3 13.3l1 7-1.5 1.5-2.5-7.5",
                }),
                e.jsx("path", { d: "M6 17.5 3.5 20.5" }),
            ],
        }),
    ),
    wt = Z(
        e.jsxs(e.Fragment, {
            children: [
                e.jsx("circle", { cx: "6", cy: "5.5", r: "2" }),
                e.jsx("circle", { cx: "18", cy: "18.5", r: "2" }),
                e.jsx("path", {
                    d: "M8 5.5h7.5a3.5 3.5 0 0 1 0 7h-7a3.5 3.5 0 0 0 0 7H16",
                }),
            ],
        }),
    ),
    St = Z(
        e.jsxs(e.Fragment, {
            children: [
                e.jsx("rect", {
                    x: "3.5",
                    y: "3.5",
                    width: "17",
                    height: "17",
                    rx: "5",
                }),
                e.jsx("path", { d: "M12 8.5v7M8.5 12h7" }),
            ],
        }),
    ),
    Tt = Z(
        e.jsxs(e.Fragment, {
            children: [
                e.jsx("path", {
                    d: "M5 4.5h11.5a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z",
                }),
                e.jsx("path", { d: "M5 17.5a2 2 0 0 1 2-2h11.5" }),
                e.jsx("path", { d: "M9 8.5h5.5" }),
            ],
        }),
    ),
    $t = Z(
        e.jsxs(e.Fragment, {
            children: [
                e.jsx("rect", {
                    x: "5",
                    y: "3.5",
                    width: "14",
                    height: "17",
                    rx: "2.5",
                }),
                e.jsx("circle", { cx: "12", cy: "11", r: "3" }),
                e.jsx("path", { d: "M9.5 16.5h5" }),
            ],
        }),
    ),
    Re = Z(e.jsx("path", { d: "M14.5 5.5 8 12l6.5 6.5" })),
    It = Z(
        e.jsxs(e.Fragment, {
            children: [
                e.jsx("circle", {
                    cx: "6",
                    cy: "12",
                    r: ".6",
                    fill: "currentColor",
                }),
                e.jsx("circle", {
                    cx: "12",
                    cy: "12",
                    r: ".6",
                    fill: "currentColor",
                }),
                e.jsx("circle", {
                    cx: "18",
                    cy: "12",
                    r: ".6",
                    fill: "currentColor",
                }),
            ],
        }),
    ),
    Mt = Z(e.jsx("path", { d: "M12 18.5v-13M6.5 11 12 5.5 17.5 11" }));
function nn({ tab: s, onTab: t }) {
    const n = [
        ["home", "旅行", kt],
        ["plan", "行程", wt],
        ["new", "发起", St],
        ["journal", "手账", Tt],
        ["passport", "护照", $t],
    ];
    return e.jsx("nav", {
        className: "tv-tab",
        children: n.map(([a, r, o]) =>
            e.jsxs(
                "button",
                {
                    className: s === a ? "on" : "",
                    onClick: () => t(a),
                    children: [e.jsx(o, {}), r],
                },
                a,
            ),
        ),
    });
}
function Ct({ src: s, className: t = "", style: n }) {
    return e.jsx("span", {
        className: `tv-ph ${t}`,
        style: { display: "block", ...n },
        children: s ? e.jsx(He, { src: s, alt: "" }) : null,
    });
}
function an({ char: s, me: t, label: n }) {
    const a =
            (s == null ? void 0 : s.avatar) || (t == null ? void 0 : t.avatar),
        r = n || (s ? (Ie(s) || "·").slice(0, 1) : "我");
    return e.jsx("span", {
        className: "tv-av",
        children: a ? e.jsx(He, { src: a, alt: "" }) : r,
    });
}
function Et({ en: s, name: t, date: n, empty: a = !1, size: r = 62 }) {
    const o = a
        ? e.jsxs("span", {
              className: "tv-stamp empty",
              children: [
                  e.jsx("span", { children: "NEXT" }),
                  e.jsx("b", { children: "?" }),
              ],
          })
        : e.jsxs("span", {
              className: "tv-stamp",
              children: [
                  e.jsx("span", { children: (s || t || "").slice(0, 9) }),
                  e.jsx("b", { className: "tn", children: cs(n) }),
                  s && t ? e.jsx("small", { children: t.slice(0, 4) }) : null,
              ],
          });
    return r === 62
        ? o
        : e.jsx("span", {
              style: {
                  width: r,
                  height: r,
                  flex: "none",
                  display: "inline-block",
              },
              children: e.jsx("span", {
                  style: {
                      display: "inline-block",
                      transform: `scale(${r / 62})`,
                      transformOrigin: "0 0",
                  },
                  children: o,
              }),
          });
}
function ln({ rb: s, doneLegs: t = 0 }) {
    const n = Rs(s);
    if (!n)
        return e.jsx("div", {
            className: "tv-empty",
            style: { padding: "28px 0" },
            children: "行程站点缺少位置信息，暂时无法绘制路线。",
        });
    const a = [],
        r = (o, c, d) => {
            const y = Math.max(1, [...d].length) * 8,
                m = 9,
                u = [
                    { x: o[0], y: o[1] + 15, a: "middle" },
                    { x: o[0], y: o[1] - 9, a: "middle" },
                    { x: o[0] + 8, y: o[1] + 3, a: "start" },
                    { x: o[0] - 8, y: o[1] + 3, a: "end" },
                ];
            for (const f of u) {
                const j =
                        f.a === "middle"
                            ? f.x - y / 2
                            : f.a === "start"
                              ? f.x
                              : f.x - y,
                    i = [j, f.y - m + 1, j + y, f.y + 1];
                if (i[0] < 0 || i[2] > n.W || i[1] < 0 || i[3] > n.H) continue;
                const h = n.pos.some(
                        (x, T) =>
                            T !== c &&
                            x[0] > i[0] - 5 &&
                            x[0] < i[2] + 5 &&
                            x[1] > i[1] - 5 &&
                            x[1] < i[3] + 5,
                    ),
                    p = a.some(
                        (x) =>
                            !(
                                i[2] < x[0] ||
                                i[0] > x[2] ||
                                i[3] < x[1] ||
                                i[1] > x[3]
                            ),
                    ),
                    A = n.segs.some((x) =>
                        x.pts.some(
                            (T) =>
                                T[0] > i[0] - 1.5 &&
                                T[0] < i[2] + 1.5 &&
                                T[1] > i[1] - 1.5 &&
                                T[1] < i[3] + 1.5,
                        ),
                    );
                if (!h && !p && !A) return (a.push(i), f);
            }
            for (const f of u) {
                const j =
                        f.a === "middle"
                            ? f.x - y / 2
                            : f.a === "start"
                              ? f.x
                              : f.x - y,
                    i = [j, f.y - m + 1, j + y, f.y + 1];
                if (
                    !(i[0] < 0 || i[2] > n.W || i[1] < 0 || i[3] > n.H) &&
                    !n.pos.some(
                        (h, p) =>
                            p !== c &&
                            h[0] > i[0] - 5 &&
                            h[0] < i[2] + 5 &&
                            h[1] > i[1] - 5 &&
                            h[1] < i[3] + 5,
                    ) &&
                    !a.some(
                        (h) =>
                            !(
                                i[2] < h[0] ||
                                i[0] > h[2] ||
                                i[3] < h[1] ||
                                i[1] > h[3]
                            ),
                    )
                )
                    return (a.push(i), f);
            }
            return null;
        };
    return e.jsxs("svg", {
        viewBox: `0 0 ${n.W} ${n.H}`,
        width: "100%",
        fill: "none",
        style: { display: "block", height: "auto" },
        children: [
            n.segs.map((o, c) => {
                if (c < t)
                    return e.jsx(
                        "path",
                        {
                            d: o.d,
                            stroke: "#141414",
                            strokeWidth: "1.6",
                            strokeLinecap: "round",
                            fill: "none",
                        },
                        c,
                    );
                const d = Math.max(1, Math.round(o.len / 7.5));
                return e.jsx(
                    "path",
                    {
                        d: o.d,
                        pathLength: d * 7.5,
                        stroke: "#141414",
                        strokeWidth: "1.6",
                        fill: "none",
                        strokeDasharray: "4 3.5",
                        strokeDashoffset: "-1.75",
                    },
                    c,
                );
            }),
            n.segs.map((o, c) =>
                o.rest
                    ? e.jsxs(
                          "g",
                          {
                              children: [
                                  e.jsx("circle", {
                                      cx: o.rest[0],
                                      cy: o.rest[1],
                                      r: "4.2",
                                      fill: "#fff",
                                  }),
                                  e.jsx("circle", {
                                      cx: o.rest[0],
                                      cy: o.rest[1],
                                      r: "3.2",
                                      fill: "#bdbdb9",
                                  }),
                              ],
                          },
                          `r${c}`,
                      )
                    : null,
            ),
            n.pos.map((o, c) => {
                if (
                    s.stations[c].end &&
                    Math.hypot(o[0] - n.pos[0][0], o[1] - n.pos[0][1]) < 1
                )
                    return null;
                const m = c === 0 || c <= t;
                return e.jsx(
                    "circle",
                    {
                        cx: o[0],
                        cy: o[1],
                        r: "4.5",
                        fill: m ? "#141414" : "#fff",
                        stroke: "#141414",
                        strokeWidth: "1.6",
                    },
                    `s${c}`,
                );
            }),
            n.pos.map((o, c) => {
                const d = s.stations[c];
                if (
                    d.end &&
                    Math.hypot(o[0] - n.pos[0][0], o[1] - n.pos[0][1]) < 1
                )
                    return null;
                const y = String(d.name).slice(0, 6),
                    m = r(o, c, y);
                return m
                    ? e.jsx(
                          "text",
                          {
                              x: m.x,
                              y: m.y,
                              fontSize: "8",
                              fill: "#5c5c5a",
                              textAnchor: m.a,
                              children: y,
                          },
                          `t${c}`,
                      )
                    : null;
            }),
        ],
    });
}
function on({ rb: s, charName: t, meName: n }) {
    return e.jsx(e.Fragment, {
        children: s.days.map((a) =>
            e.jsxs(
                Le.Fragment,
                {
                    children: [
                        e.jsxs("div", {
                            className: "tv-leg",
                            children: [
                                e.jsx("i", { className: "dot" }),
                                e.jsxs("div", {
                                    children: [
                                        e.jsxs("b", {
                                            children: [
                                                "Day ",
                                                a.day,
                                                " · ",
                                                a.from,
                                                " → ",
                                                a.to,
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            className: "tv-s",
                                            children: [
                                                a.driver === "me" ? n : t,
                                                "驾驶",
                                                a.legs > 1
                                                    ? ` · ${a.legs} 段`
                                                    : "",
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("span", {
                                    className: "tv-s tn",
                                    children: [a.km, " km · ", Bs(a.min)],
                                }),
                            ],
                        }),
                        s.legs
                            .filter((r) => r.day === a.day && r.rest)
                            .map((r) =>
                                e.jsxs(
                                    "div",
                                    {
                                        className: "tv-leg",
                                        children: [
                                            e.jsx("i", {
                                                className: "dot rest",
                                            }),
                                            e.jsxs("div", {
                                                children: [
                                                    "休息站",
                                                    e.jsxs("div", {
                                                        className: "tv-s",
                                                        children: [
                                                            r.from,
                                                            " — ",
                                                            r.to,
                                                            " 中途",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            e.jsxs("span", {
                                                className: "tv-s tn",
                                                children: [
                                                    "+",
                                                    r.rest.min,
                                                    " min",
                                                ],
                                            }),
                                        ],
                                    },
                                    `r${r.i}`,
                                ),
                            ),
                    ],
                },
                a.day,
            ),
        ),
    });
}
function rn({ v: s, onClick: t }) {
    const n = s.kind === "flight" || s.kind === "train" || s.kind === "drive",
        a =
            {
                flight: "Flight",
                train: "Train",
                drive: "Road book",
                stay: "Stay",
                table: "Table",
                ticket: "Ticket",
                gift: "Souvenir",
            }[s.kind] || "Ticket";
    return e.jsxs("button", {
        className: `tv-voucher tv-press${n ? " dark" : ""}`,
        onClick: t,
        style: { display: "block", width: "100%", textAlign: "left" },
        children: [
            e.jsxs("div", {
                className: "vh",
                children: [
                    e.jsxs("div", {
                        style: { minWidth: 0 },
                        children: [
                            e.jsx("div", {
                                className: "tv-k",
                                children: s.ret ? "Return" : a,
                            }),
                            e.jsx("b", { className: "tn", children: s.title }),
                        ],
                    }),
                    e.jsx("span", {
                        className: "tv-s tn",
                        style: { flex: "none", opacity: n ? 0.7 : 1 },
                        children: cs(s.date),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "vb",
                children: [
                    e.jsx("span", { className: "tn", children: s.sub }),
                    e.jsx("span", {
                        children: s.right || (s.by === "char" ? "他预订" : ""),
                    }),
                ],
            }),
        ],
    });
}
function Ot({ children: s }) {
    const [t, n] = w.useState(null),
        a = w.useCallback((r) => {
            r && n(r.closest(".tv"));
        }, []);
    return t ? Ds.createPortal(s, t) : e.jsx("span", { ref: a, hidden: !0 });
}
function de({ open: s, onClose: t, children: n }) {
    return s
        ? e.jsxs(Ot, {
              children: [
                  e.jsx("div", { className: "tv-scrim", onClick: t }),
                  e.jsxs("div", {
                      className: "tv-sheet",
                      role: "dialog",
                      children: [e.jsx("div", { className: "grab" }), n],
                  }),
              ],
          })
        : null;
}
function Te({ on: s, onChange: t }) {
    return e.jsx("button", {
        className: `tv-sw${s ? " on" : ""}`,
        onClick: () => t(!s),
        "aria-pressed": s,
    });
}
const ns = new Set();
function js({
    cat: s = "dest",
    k: t,
    look: n = "",
    place: a = "",
    img: r = null,
    shift: o = 0,
    base: c = 0,
    desc: d = "",
    label: y = "",
    editable: m = !1,
    auto: u = !1,
    onChange: f,
    className: j = "",
    style: i,
}) {
    const { state: h } = ae(),
        p = Me(),
        [A, x] = w.useState(!1),
        T = `travel-img-${s}-${t}-${c}`,
        g = Ce(T),
        F = rs(h),
        k = _e(h, "travel"),
        b = r || Ze(s, t, { look: n, place: a, shift: (Number(o) || 0) + c }),
        I = (P = !1) => {
            if (!k) {
                P || p("请先在 设置 → 生图 中配置接口并开启「旅行」", "error");
                return;
            }
            g.run(
                async (R) => {
                    const U = await Ws(h, {
                        desc: ds(
                            `${d}
画面里没有人：不出现任何人物、人影或身体局部，只拍地方与物件本身。`,
                            F,
                        ),
                        charId: null,
                        orient: "landscape",
                        signal: R,
                        context: { text: d },
                    });
                    return (f == null || f({ img: U }), U);
                },
                { label: "旅行图片" },
            ).then((R) => {
                R != null &&
                    R.error &&
                    !P &&
                    p(R.error.message || String(R.error), "error");
            });
        };
    return (
        w.useEffect(() => {
            !u ||
                r ||
                !k ||
                !F.imageAuto ||
                !d ||
                !f ||
                ns.has(T) ||
                (ns.add(T), I(!0));
        }, [u, r, k, F.imageAuto, T]),
        e.jsxs("span", {
            className: `tv-ph tv-img ${j}${!r && !b ? " text" : ""}`,
            style: { display: "block", ...i },
            children: [
                r
                    ? e.jsx(He, { src: r, alt: "" })
                    : b
                      ? e.jsx("img", {
                            src: b,
                            alt: "",
                            loading: "lazy",
                            decoding: "async",
                        })
                      : e.jsx("span", {
                            className: "tv-img-name",
                            children: y,
                        }),
                g.busy &&
                    e.jsx("span", {
                        className: "tv-img-busy",
                        children: e.jsx("span", { className: "tv-spin" }),
                    }),
                m &&
                    e.jsx("button", {
                        className: "tv-img-btn",
                        onClick: (P) => {
                            (P.stopPropagation(), g.busy ? g.stop() : x(!0));
                        },
                        "aria-label": "更换图片",
                        children: e.jsxs("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                                e.jsx("path", {
                                    d: "M20 11a8 8 0 0 0-14.3-4.9L4 8",
                                }),
                                e.jsx("path", { d: "M4 4v4h4" }),
                                e.jsx("path", {
                                    d: "M4 13a8 8 0 0 0 14.3 4.9L20 16",
                                }),
                                e.jsx("path", { d: "M20 20v-4h-4" }),
                            ],
                        }),
                    }),
                m &&
                    e.jsx(Ps, {
                        open: A,
                        onClose: () => x(!1),
                        title: "图片",
                        message: k
                            ? `按「${(Qe.find(([P]) => P === F.imageStyle) || Qe[1])[1]}」风格生成，可在旅行设置中修改。`
                            : "开启旅行生图后可以按内容生成。",
                        actions: [
                            {
                                label: r ? "重新生成" : "生成图片",
                                onClick: () => I(!1),
                            },
                            ...(Ze(s, t)
                                ? [
                                      {
                                          label: "换一张（内置图库）",
                                          onClick: () =>
                                              f == null
                                                  ? void 0
                                                  : f({
                                                        img: null,
                                                        shift:
                                                            (Number(o) || 0) +
                                                            1,
                                                    }),
                                      },
                                  ]
                                : []),
                            ...(r
                                ? [
                                      {
                                          label: "恢复默认",
                                          onClick: () =>
                                              f == null
                                                  ? void 0
                                                  : f({ img: null }),
                                      },
                                  ]
                                : []),
                        ],
                    }),
            ],
        })
    );
}
const ys = ze(Ke, "旅行");
function At(s, t = "offline") {
    const n = new Set();
    return [t, "offline", "social", "chat"]
        .map((a) => ys.usableLane(hs(s, a)))
        .filter((a) => {
            if (!(a != null && a.baseUrl)) return !1;
            const r = `${a.baseUrl}|${a.model}|${a.apiKey || ""}`;
            return n.has(r) ? !1 : (n.add(r), !0);
        });
}
const as = (s) =>
    typeof (s == null ? void 0 : s.content) == "string"
        ? s.content
        : typeof (s == null ? void 0 : s.text) == "string"
          ? s.text
          : "";
function je(s, t, n = null) {
    var a;
    return (a = n == null ? void 0 : n.origin) != null && a.name
        ? `- Where you two set out from: ${n.origin.name}`
        : "(the two of you)";
}
function Dt(s, t) {
    return ((t == null ? void 0 : t.messages) || [])
        .filter((n) => (n.role === "user" || n.role === "assistant") && as(n))
        .slice(-16)
        .map((n) => ({
            role: n.role,
            content: `${Zs(n.createdAt)}${as(n).slice(0, 600)}`,
        }));
}
function Ft(s, t, n) {
    return [
        ...(t ? Gs(s, t) : []),
        ...(t ? Dt(s, t) : []),
        ...n,
        ...(t ? [Xs(s, t)].filter(Boolean) : []),
        {
            role: "user",
            content:
                "(System note: now write the JSON described in the task above, as yourself. Output only the JSON, no other text.)",
        },
    ];
}
function Pt(s) {
    return (
        Ys(s) ||
        (() => {
            try {
                return qs(s);
            } catch {
                return null;
            }
        })()
    );
}
async function me(s, t, n, a, { first: r = "offline" } = {}) {
    const o = At(s, r);
    if (!o.length) throw new Error("请先在 设置 → 模型与 API 中配置模型通道");
    const c = Ft(s, t, n);
    let d = null;
    for (const y of o)
        try {
            const m = await ys.chat(y, c, {
                    signal: a,
                    temperature: 0.8,
                    _keepAlive: !0,
                }),
                u = Pt(ms(String((m == null ? void 0 : m.content) || "")));
            if (u && typeof u == "object") return u;
            d = new Error("返回的内容无法解析");
        } catch (m) {
            if (
                (a != null && a.aborted) ||
                (m == null ? void 0 : m.name) === "AbortError"
            )
                throw m;
            d = m;
        }
    throw d || new Error("返回的内容无法解析，请重试");
}
async function cn(s, t, n, a) {
    const r = await me(s, t, Ls(je(), n), a),
        o = Hs(r);
    if (!o.length) throw new Error("没有得到推荐，请重试");
    return o;
}
const dn = (s, t, n, a) => me(s, t, _s(je(s, t, n), n), a),
    mn = (s, t, n, a, r) => me(s, t, Ks(je(s, t, n), n, a), r),
    Rt = (s, t, n, a, r) => me(s, t, zs(je(s, t, n), n, a), r);
async function hn(s, t, n, { writeMemory: a }, r) {
    return me(
        s,
        t,
        Vs(je(s, t, n), n, {
            writeMemory: a,
            charName: fe(t),
            meName: pe(s.me),
        }),
        r,
    );
}
async function un(s, t, n) {
    const a = Js(await me(s, null, Us(t), n, { first: "social" }));
    if (!a) throw new Error("模板生成失败，请重试");
    return { ...a, direction: String(t || "").slice(0, 120) };
}
const Bt = ze(Ke, "旅行"),
    Wt = (s) => {
        var t, n, a;
        return (n = (t = s.api) == null ? void 0 : t.memory) != null &&
            n.baseUrl
            ? s.api.memory
            : (a = s.api) == null
              ? void 0
              : a.chat;
    };
async function gs({
    state: s,
    trip: t,
    char: n,
    putTrip: a,
    patchChar: r,
    signal: o = void 0,
}) {
    var i;
    const c = us(t);
    if (!c.some((h) => h.who === "me" || h.who === "char")) return { added: 0 };
    const d = pe(s.me) === "我" ? "她" : pe(s.me),
        y = await Bt.memory(Wt(s), Qs(t, c, { charName: fe(n), herName: d }), {
            fallback: (i = s.api) == null ? void 0 : i.chat,
            signal: o,
            temperature: 0.5,
        }),
        m = et(y == null ? void 0 : y.content);
    if (!m.length) throw new Error("这一段没有总结出可用的记忆，可以稍后再试");
    const u = Math.max(...c.map((h) => h.at || 0)),
        f = t.timeMode === "real",
        j = f ? xs(t, m, { dateOf: (h) => ne(t, h) }) : [];
    return (
        a(t.id, (h) => {
            var p, A, x;
            return {
                memory: {
                    ...(h.memory || {}),
                    entries: [
                        ...(((p = h.memory) == null ? void 0 : p.entries) ||
                            []),
                        ...m,
                    ],
                    coveredAt: u,
                    ...(f
                        ? {
                              merged: !0,
                              mergedIds: [
                                  ...(((A = h.memory) == null
                                      ? void 0
                                      : A.mergedIds) || []),
                                  ...j.map((T) => T.id),
                              ],
                              mergedEntryIds: [
                                  ...(((x = h.memory) == null
                                      ? void 0
                                      : x.mergedEntryIds) || []),
                                  ...m.map((T) => T.id),
                              ],
                          }
                        : null),
                },
            };
        }),
        f &&
            j.length &&
            r(n.id, (h) => ({ diary: [...(h.diary || []), ...j].slice(-400) })),
        { added: m.length }
    );
}
function Lt({ trip: s, char: t, putTrip: n, patchChar: a }) {
    var d, y;
    const r = new Set(
            ((d = s.memory) == null ? void 0 : d.mergedEntryIds) || [],
        ),
        o = (((y = s.memory) == null ? void 0 : y.entries) || []).filter(
            (m) => !r.has(m.id),
        );
    if (!o.length) return 0;
    const c = xs(s, o, { dateOf: (m) => ne(s, m) });
    return (
        a(t.id, (m) => ({ diary: [...(m.diary || []), ...c].slice(-400) })),
        n(s.id, (m) => {
            var u, f;
            return {
                memory: {
                    ...(m.memory || {}),
                    merged: !0,
                    mergedIds: [
                        ...(((u = m.memory) == null ? void 0 : u.mergedIds) ||
                            []),
                        ...c.map((j) => j.id),
                    ],
                    mergedEntryIds: [
                        ...(((f = m.memory) == null
                            ? void 0
                            : f.mergedEntryIds) || []),
                        ...o.map((j) => j.id),
                    ],
                },
            };
        }),
        c.length
    );
}
function Ht({ trip: s, char: t, putTrip: n, patchChar: a }) {
    var o;
    const r = new Set(((o = s.memory) == null ? void 0 : o.mergedIds) || []);
    (a(t.id, (c) => ({ diary: (c.diary || []).filter((d) => !r.has(d.id)) })),
        n(s.id, (c) => ({
            memory: {
                ...(c.memory || {}),
                merged: !1,
                mergedIds: [],
                mergedEntryIds: [],
            },
        })));
}
const _t = [
    ["delay", "推迟"],
    ["replace", "替换"],
    ["cancel", "取消"],
    ["add", "新增一项"],
    ["extend", "延长停留"],
    ["end_day", "提前结束今天"],
];
function zt({ open: s, trip: t, char: n, day: a, onClose: r, onChanged: o }) {
    const { state: c, putTrip: d } = ae(),
        y = Me(),
        m = Ie(n),
        u = st(t),
        f = a === u.day && !u.before ? u.min : 0,
        j = tt(t, a)
            .filter((S) => S.state !== "done")
            .map((S) => S.item),
        [i, h] = w.useState(null),
        [p, A] = w.useState("delay"),
        [x, T] = w.useState(""),
        [g, F] = w.useState(""),
        [k, b] = w.useState(60),
        [I, P] = w.useState(!1),
        [R, U] = w.useState(""),
        le = Ce(`travel-consult-${t.id}`);
    w.useEffect(() => {
        var S;
        s &&
            (h(((S = j[0]) == null ? void 0 : S.id) || null),
            T(""),
            F(""),
            U(""));
    }, [s]);
    const ye =
            I ||
            ((!(p !== "add" && p !== "end_day") || i) &&
                (p !== "replace" && p !== "add" ? !0 : x.trim())),
        G = () => {
            if (I) {
                (r(),
                    le
                        .run(
                            async (V) => {
                                const se = await Rt(
                                        c,
                                        n,
                                        t,
                                        { day: a, fromMin: f, reason: R },
                                        V,
                                    ),
                                    ge = K("ch");
                                return (
                                    d(t.id, (he) =>
                                        nt(he, a, f, se, { changeId: ge }),
                                    ),
                                    o == null ||
                                        o({
                                            id: ge,
                                            by: "char",
                                            desc: `按商量的结果调整了第 ${a} 天剩下的安排`,
                                            quote:
                                                se == null ? void 0 : se.quote,
                                        }),
                                    !0
                                );
                            },
                            {
                                label: "商量行程",
                                done: () => ({
                                    title: `旅行 · ${m}给出了调整方案`,
                                    text: "点这里查看",
                                    app: "travel",
                                    target: { tripId: t.id },
                                }),
                            },
                        )
                        .then((V) => {
                            V != null &&
                                V.error &&
                                y(V.error.message || String(V.error), "error");
                        }));
                return;
            }
            const S = j.find((V) => V.id === i),
                q = {
                    op: p,
                    target: i,
                    day: a,
                    note: R.trim(),
                    ...(p === "delay"
                        ? g
                            ? { time: g }
                            : { minutes: k }
                        : null),
                    ...(p === "extend" ? { minutes: k } : null),
                    ...(p === "replace" || p === "add"
                        ? {
                              title: x.trim(),
                              place: x.trim(),
                              time:
                                  g ||
                                  (p === "add"
                                      ? $e(Math.max(f + 30, 600))
                                      : S == null
                                        ? void 0
                                        : S.time),
                              kind: (S == null ? void 0 : S.kind) || "sight",
                          }
                        : null),
                    ...(p === "end_day" ? { time: $e(f) } : null),
                },
                Q = K("ch"),
                ee = ce(t, { ...q, changeId: Q }, "me").change;
            if (!ee) {
                r();
                return;
            }
            (d(t.id, (V) => ce(V, { ...q, changeId: Q }, "me").trip),
                o == null || o(ee),
                r());
        };
    return e.jsxs(de, {
        open: s,
        onClose: r,
        children: [
            e.jsxs("div", {
                className: "tv-row",
                children: [
                    e.jsx("h3", { children: "修改计划" }),
                    e.jsxs("span", {
                        className: "tv-s",
                        children: ["第 ", a, " 天剩余 ", j.length, " 项"],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 12,
                    padding: "2px 12px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: [
                    j.map((S) =>
                        e.jsxs(
                            "button",
                            {
                                className: `tv-seg${i === S.id && !I ? " sel" : ""}`,
                                onClick: () => h(S.id),
                                children: [
                                    e.jsx("span", {
                                        className: "tm tn",
                                        children: S.time,
                                    }),
                                    e.jsxs("div", {
                                        children: [
                                            e.jsx("div", {
                                                className: "ti",
                                                children: S.title,
                                            }),
                                            e.jsxs("div", {
                                                className: "ty",
                                                children: [
                                                    Fe[S.kind],
                                                    S.voucherId
                                                        ? " · 已预约"
                                                        : "",
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: `tv-radio${i === S.id && !I ? " on" : ""}`,
                                    }),
                                ],
                            },
                            S.id,
                        ),
                    ),
                    !j.length &&
                        e.jsx("div", {
                            className: "tv-s",
                            style: { padding: "12px 0" },
                            children: "今天没有剩余的安排。",
                        }),
                ],
            }),
            !I &&
                e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("div", {
                            className: "tv-grid3",
                            style: { marginTop: 10 },
                            children: _t.map(([S, q]) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: p === S ? "on" : "",
                                        onClick: () => A(S),
                                        children: q,
                                    },
                                    S,
                                ),
                            ),
                        }),
                        (p === "replace" || p === "add") &&
                            e.jsx("input", {
                                className: "tv-input",
                                style: { marginTop: 10 },
                                value: x,
                                onChange: (S) => T(S.target.value),
                                placeholder:
                                    p === "add" ? "新增的地点或安排" : "替换为",
                            }),
                        (p === "delay" || p === "add" || p === "replace") &&
                            e.jsxs("div", {
                                className: "tv-row",
                                style: { marginTop: 10 },
                                children: [
                                    e.jsx("span", {
                                        className: "tv-s",
                                        children: "时间",
                                    }),
                                    e.jsx("input", {
                                        type: "time",
                                        className: "tv-input",
                                        style: { width: 130 },
                                        value: g,
                                        onChange: (S) => F(S.target.value),
                                    }),
                                ],
                            }),
                        (p === "extend" || (p === "delay" && !g)) &&
                            e.jsx("div", {
                                className: "tv-seg2",
                                style: { marginTop: 10 },
                                children: [30, 60, 120].map((S) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            className: k === S ? "on" : "",
                                            onClick: () => b(S),
                                            children: [S, " 分钟"],
                                        },
                                        S,
                                    ),
                                ),
                            }),
                    ],
                }),
            e.jsx("div", {
                className: "tv-card",
                style: {
                    marginTop: 10,
                    padding: "11px 14px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: e.jsxs("div", {
                    className: "tv-row",
                    children: [
                        e.jsxs("div", {
                            children: [
                                e.jsxs("div", {
                                    style: { fontSize: 13, fontWeight: 600 },
                                    children: ["与", m, "商量"],
                                }),
                                e.jsx("div", {
                                    className: "tv-s",
                                    style: { marginTop: 2 },
                                    children:
                                        "由他给出调整方案，直接生效，可撤销",
                                }),
                            ],
                        }),
                        e.jsx(Te, { on: I, onChange: P }),
                    ],
                }),
            }),
            e.jsx("input", {
                className: "tv-input",
                style: { marginTop: 10 },
                value: R,
                onChange: (S) => U(S.target.value),
                placeholder: "原因（可选）",
            }),
            e.jsx("button", {
                className: "tv-btn",
                style: { marginTop: 12 },
                disabled: !ye || le.busy,
                onClick: G,
                children: le.busy
                    ? e.jsxs(e.Fragment, {
                          children: [
                              e.jsx("span", { className: "tv-spin" }),
                              m,
                              "正在考虑",
                          ],
                      })
                    : I
                      ? "发给他"
                      : "确认修改",
            }),
        ],
    });
}
const ls = ze(Ke, "旅行"),
    Be = new Map(),
    We = new Set(),
    is = (s, t) => {
        (t == null ? Be.delete(s) : Be.set(s, t), We.forEach((n) => n()));
    };
function Kt(s) {
    const [, t] = w.useState(0);
    return (
        w.useEffect(() => {
            const n = () => t((a) => a + 1);
            return (We.add(n), () => We.delete(n));
        }, []),
        Be.get(s)
    );
}
const Vt = {
    first: "第一人称有限视角。只写此刻你能看到、听到、想到的；不进入对方的头脑，不用上帝视角。",
    second: "第二人称视角。叙述对着你说：你是「你」，他用名字或「他」，从外面写他；只写他看得到的你，不替你想。",
    third: "第三人称限定视角。他和你都用第三人称：写他用名字或「他」，写你用你的名字或「她」；跟着他的视点走，只写他看得到的你，不进入你的头脑。",
};
function os(s) {
    const t = [...String(s || "").matchAll(/\d+/g)]
        .map((n) => Number(n[0]))
        .filter((n) => n > 0 && n < 1e4);
    return t.length >= 2
        ? { min: Math.min(t[0], t[1]), max: Math.max(t[0], t[1]) }
        : t.length === 1
          ? { min: Math.round(t[0] * 0.8), max: Math.round(t[0] * 1.2) }
          : { min: 400, max: 700 };
}
function Jt(s, t) {
    var m;
    const n = Pe(t),
        a = s.offline || {},
        r = (((m = s.offlinePresets) == null ? void 0 : m.style) || []).find(
            (u) => u.id === n.style,
        ),
        o =
            n.style === "offline"
                ? a.style
                : n.style === "travelogue"
                  ? it
                  : n.style === "custom"
                    ? n.styleText
                    : (r == null ? void 0 : r.value) || "",
        c = n.words === "offline" ? os(a.wordCount) : os(String(n.words)),
        d = n.pov === "offline" ? ot(a.perspective) : n.pov,
        y = n.pov === "offline" ? a.perspective : Vt[n.pov] || "";
    return { style: o, words: c, pov: d, perspectiveText: y };
}
function xn({ trip: s, char: t, at: n, onClose: a, onMove: r }) {
    var Ue, Ge, Xe, Ye, qe;
    const { state: o, putTrip: c, patchChar: d } = ae(),
        y = w.useRef(o);
    y.current = o;
    const m = Me(),
        u = n.day,
        f = n.itemId ? Ae(s, n.itemId) : null,
        j = (f == null ? void 0 : f.item) || null,
        i = n.gapAfter
            ? (Ue = Ae(s, n.gapAfter)) == null
                ? void 0
                : Ue.item
            : null,
        h = j ? at(u, j.id) : lt(u, n.gapAfter),
        p = ((Ge = s.scenes) == null ? void 0 : Ge[h]) || [],
        [A, x] = w.useState(""),
        [T, g] = w.useState(null),
        [F, k] = w.useState(null),
        [b, I] = w.useState(null),
        P = w.useRef(null);
    w.useEffect(() => {
        const l = P.current;
        l &&
            ((l.style.height = "auto"),
            (l.style.height = `${Math.min(l.scrollHeight, 120)}px`));
    }, [A]);
    const R = Ce(`travel-scene-${s.id}`),
        U = Kt(s.id),
        le = w.useRef(null),
        Y = Ie(t),
        ye = pe(o.me) === "我" ? "我" : pe(o.me),
        G = j ? j.title : i ? `${i.title}之后 · 自由时间` : "自由时间",
        S =
            s.timeMode === "virtual" &&
            ((Xe = s.clock) == null ? void 0 : Xe.day) === u &&
            (Ye = s.clock) != null &&
            Ye.time
                ? s.clock.time
                : ((qe = p.filter((l) => l.time).slice(-1)[0]) == null
                      ? void 0
                      : qe.time) ||
                  (j == null ? void 0 : j.time) ||
                  (i ? $e((re(i.time) ?? 0) + 60) : "");
    w.useEffect(() => {
        var l;
        (l = le.current) == null ||
            l.scrollTo({ top: 1e6, behavior: "smooth" });
    }, [p.length, !!U]);
    const q = (l) =>
            c(s.id, (v) => {
                var N;
                return {
                    scenes: {
                        ...(v.scenes || {}),
                        [h]: [
                            ...(((N = v.scenes) == null ? void 0 : N[h]) || []),
                            ...l,
                        ],
                    },
                };
            }),
        Q = (l, v, N = {}) => ({
            id: K("e"),
            who: "note",
            kind: l,
            text: v,
            at: Date.now(),
            time: S,
            ...N,
        }),
        ee = ({ regen: l = !1, base: v = p, bridgeTo: N = null } = {}) => {
            const $ = l || N ? "" : A.trim();
            if (R.busy) return;
            k(null);
            const O = Date.now(),
                L = [];
            (v.length ||
                L.push(
                    Q("enter", `you two are now at 「${G}」`, { hidden: !0 }),
                ),
                $ &&
                    L.push({ id: K("e"), who: "me", text: $, at: O, time: S }));
            const _ = l || N ? null : rt(s, { item: j, day: u });
            (_ && L.push(Q("event", _.title, { event: _, hidden: !1 })),
                L.length && q(L),
                _ && c(s.id, (z) => ({ events: [...(z.events || []), _] })),
                !l && !N && x(""));
            const B = {
                ...s,
                scenes: { ...(s.scenes || {}), [h]: [...v, ...L] },
                events: _ ? [...(s.events || []), _] : s.events,
            };
            R.run(
                async (z) => {
                    const D = ls.usableLane(hs(o, "offline"));
                    if (!(D != null && D.baseUrl))
                        throw new Error(
                            "请先在 设置 → 模型与 API 中配置线下通道或聊天通道",
                        );
                    const te = Object.values(B.scenes || {})
                            .flat()
                            .sort((M, J) => (M.at || 0) - (J.at || 0))
                            .slice(-vs(B, o).contextFloors)
                            .map((M) =>
                                M.who === "note"
                                    ? { who: "note", text: M.text, at: M.at }
                                    : { who: M.who, text: M.text, at: M.at },
                            ),
                        ue = B.settings || bt,
                        oe = fs(o, t, "travel").map((M) => M.id),
                        be = ps(B.settings, oe),
                        Ne = (o.worldbook || []).filter(
                            (M) => M.enabled !== !1 && be.has(M.id),
                        ),
                        ke = ct(o, t, {
                            entries: te,
                            sceneBlock: dt(B, {
                                item: j,
                                day: u,
                                gapAfter: i,
                                herName: ye,
                                event: _,
                                bridgeTo: N,
                                opening: !v.some(
                                    (M) => M.who === "char" || M.who === "me",
                                ),
                            }),
                            abilityBlock: mt({ herName: ye }),
                            writing: Jt(o, ue),
                            worldbook: Ne,
                            virtualTime: B.timeMode === "virtual",
                            trip: B,
                        });
                    let xe = "";
                    const E = await ls.chat(D, ke, {
                            signal: z,
                            _wbExcept: `${t.id}:travel`,
                            onDelta: (M) => {
                                ((xe = ht(M)), is(s.id, xe));
                            },
                        }),
                        W = ms(
                            String((E == null ? void 0 : E.content) || ""),
                        ).replace(ut, "");
                    (V(W),
                        N &&
                            q([
                                Q("goto", `next: 「${N.title}」`, {
                                    hidden: !1,
                                    to: {
                                        day: N.day,
                                        itemId: N.itemId,
                                        title: N.title,
                                        time: N.time,
                                    },
                                }),
                            ]));
                    const H = De(y.current).trips.find((M) => M.id === s.id);
                    return (
                        H &&
                            xt(H, y.current) &&
                            gs({
                                state: y.current,
                                trip: H,
                                char: t,
                                putTrip: c,
                                patchChar: d,
                            }).catch(() => {}),
                        !0
                    );
                },
                {
                    label: "旅途现场",
                    done: () => ({
                        title: `旅行 · ${Y}`,
                        text: "现场有新的一段",
                        app: "travel",
                        target: { tripId: s.id },
                    }),
                },
            ).then((z) => {
                (is(s.id, null),
                    z != null &&
                        z.error &&
                        m(z.error.message || String(z.error), "error"));
            });
        },
        V = (l) => {
            const v = es(l);
            s.timeMode === "virtual" &&
                v.time &&
                !v.plan.length &&
                (v.time = vt(s, {
                    day: u,
                    fromTime: S,
                    toTime: v.time,
                    itemId: (j == null ? void 0 : j.id) || null,
                }));
            const N = v.time || S,
                $ = Date.now(),
                O = v.photo.map((D) => {
                    const C = ["her", "you", "both", "view"].includes(D.of)
                        ? D.of
                        : "view";
                    return {
                        id: K("ph"),
                        by: "char",
                        of: C,
                        desc: String(D.desc || "").slice(0, 160),
                        at: $,
                        day: u,
                        where: G,
                        ref: null,
                    };
                }),
                L = v.plan.map((D) => ({ o: D, changeId: K("ch") })),
                _ = v.book
                    .map((D) => ({ o: D, vid: K("v"), changeId: K("ch") }))
                    .filter((D) => String(D.o.name || "").trim()),
                B = v.buy
                    .map((D) => ({ o: D, id: K("sv") }))
                    .filter((D) => String(D.o.item || "").trim()),
                z = {
                    main: K("e"),
                    notes: Array.from(
                        { length: L.length + O.length + _.length + B.length },
                        () => K("e"),
                    ),
                };
            c(s.id, (D) => {
                var be, Ne, ke, xe;
                let C = { ...D };
                const te = [
                    { id: z.main, who: "char", text: v.text, at: $, time: N },
                ];
                let ue = 0;
                const oe = (E, W, H) => ({
                    id: z.notes[ue++],
                    who: "note",
                    kind: E,
                    text: W,
                    at: $,
                    time: N,
                    by: "char",
                    ...H,
                });
                for (const { o: E, changeId: W } of L) {
                    const H = ft(C, E, { day: u });
                    if (!H) {
                        ue++;
                        continue;
                    }
                    const M = ce(C, { ...H, changeId: W }, "char");
                    M.change
                        ? ((C = M.trip),
                          te.push(
                              oe(
                                  "change",
                                  `you changed the plan: ${M.change.desc}`,
                                  { changeId: W, label: M.change.desc },
                              ),
                          ))
                        : ue++;
                }
                for (const E of O)
                    ((C.photos = [...(C.photos || []), E]),
                        te.push(
                            oe(
                                "photo",
                                `you took a photo (${E.of === "her" ? "of her" : E.of === "you" ? "of yourself" : E.of === "both" ? "of the two of you" : "of the view"}): ${E.desc}`,
                                { photoId: E.id },
                            ),
                        ));
                for (const { o: E, vid: W, changeId: H } of _) {
                    const M = String(E.name).trim().slice(0, 24),
                        J = Math.max(1, Math.min(C.days, Number(E.day) || u)),
                        X = String(E.time || "19:00").slice(0, 5);
                    ((C.vouchers = [
                        ...(C.vouchers || []),
                        {
                            id: W,
                            kind: "table",
                            title: M,
                            date: ne(C, J),
                            time: X,
                            sub: `${X} · 2 位${E.seat ? ` · ${String(E.seat).slice(0, 10)}` : ""}`,
                            by: "char",
                            note: String(E.note || "").slice(0, 40),
                        },
                    ]),
                        (C = ce(
                            C,
                            {
                                op: "add",
                                day: J,
                                time: X,
                                title: M,
                                kind: "meal",
                                place: M,
                                changeId: H,
                            },
                            "char",
                        ).trip),
                        (C = {
                            ...C,
                            plan: {
                                days: C.plan.days.map((Se) =>
                                    Se.day === J
                                        ? {
                                              ...Se,
                                              items: Se.items.map((ve) =>
                                                  ve.title === M &&
                                                  ve.time === X &&
                                                  !ve.voucherId
                                                      ? { ...ve, voucherId: W }
                                                      : ve,
                                              ),
                                          }
                                        : Se,
                                ),
                            },
                        }),
                        te.push(
                            oe(
                                "book",
                                `you booked a table: ${M}, day ${J} ${X}`,
                                {
                                    voucherId: W,
                                    changeId: H,
                                    label: `${M} · 第 ${J} 天 ${X}`,
                                },
                            ),
                        ));
                }
                for (const { o: E, id: W } of B) {
                    const H = String(E.item).trim().slice(0, 20),
                        M = {
                            id: W,
                            by: "char",
                            name: H,
                            price: Math.max(
                                0,
                                Math.round(Number(E.price) || 0),
                            ),
                            for:
                                E.for === "you"
                                    ? "char"
                                    : ["her", "both"].includes(E.for)
                                      ? E.for
                                      : "her",
                            secret: !!E.secret,
                            card: String(E.card || "").slice(0, 120),
                            at: $,
                            day: u,
                            where: G,
                        };
                    ((C.souvenirs = [...(C.souvenirs || []), M]),
                        te.push(
                            oe(
                                "buy",
                                `you bought ${H}${M.for === "her" ? " for her" : ""}${M.secret ? " (she does not know yet)" : ""}`,
                                { souvenirId: W },
                            ),
                        ));
                }
                if (j && C.timeMode === "virtual") {
                    const E = re(S),
                        W = Ae(C, j.id),
                        H = re(
                            (be = W == null ? void 0 : W.item) == null
                                ? void 0
                                : be.time,
                        ),
                        M = (
                            ((Ne = C.scenes) == null ? void 0 : Ne[h]) || []
                        ).some(
                            (J) =>
                                J.who === "char" &&
                                re(J.time) != null &&
                                Math.abs(re(J.time) - (E ?? 0)) >= 60,
                        );
                    if (
                        W &&
                        W.day === u &&
                        E != null &&
                        H != null &&
                        Math.abs(E - H) >= 60 &&
                        !M
                    ) {
                        const J = Math.min(
                                E,
                                ...(
                                    ((ke = C.scenes) == null
                                        ? void 0
                                        : ke[h]) || []
                                )
                                    .map((we) => re(we.time))
                                    .filter((we) => we != null),
                            ),
                            X = ce(
                                C,
                                {
                                    op: "delay",
                                    target: j.id,
                                    time: $e(J),
                                    why: "实际去的时间",
                                },
                                "scene",
                            );
                        X.change && (C = X.trip);
                    }
                }
                return (
                    C.timeMode === "virtual" &&
                        v.time &&
                        (C.clock = { day: u, time: v.time }),
                    C.status === "ready" &&
                        C.timeMode === "virtual" &&
                        (C.status = "ongoing"),
                    (C.scenes = {
                        ...(C.scenes || {}),
                        [h]: [
                            ...(((xe = C.scenes) == null ? void 0 : xe[h]) ||
                                []),
                            ...te,
                        ],
                    }),
                    C
                );
            });
            for (const D of O) se(D, v.text);
        },
        { shoot: se } = Ss({ state: o, trip: s, char: t, putTrip: c }),
        ge = (l) => {
            var $;
            const v =
                (($ = [...p].reverse().find((O) => O.who === "char")) == null
                    ? void 0
                    : $.text) || "";
            return `${l === "him" ? `她给${fe(t)}拍的照片，画面主体是他` : l === "both" ? "两个人的合照" : l === "self" ? "她的自拍" : `${G}的风景`}。拍下的是此刻：${
                v
                    .replace(/[「」]/g, "")
                    .replace(/\s+/g, " ")
                    .slice(-260) || G
            }`;
        },
        he = (l) =>
            c(s.id, (v) => {
                var N;
                return {
                    scenes: {
                        ...(v.scenes || {}),
                        [h]: l(((N = v.scenes) == null ? void 0 : N[h]) || []),
                    },
                };
            }),
        Ve = (l) =>
            l.who === "char"
                ? (v) =>
                      v.id === l.id ||
                      (v.who === "note" && v.by === "char" && v.at === l.at)
                : (v) => v.id === l.id,
        $s = (l) => {
            const v = Ve(l);
            (he((N) => N.filter(($) => !v($))), k(null));
        },
        Is = () => {
            const l = b == null ? void 0 : b.text.trim();
            (l &&
                he((v) =>
                    v.map((N) =>
                        N.id === b.id ? { ...N, text: l, edited: !0 } : N,
                    ),
                ),
                I(null),
                k(null));
        },
        Ee = [...p].reverse().find((l) => l.who === "char"),
        Ms = (l) => {
            const v = Ve(l),
                N = p.filter(($) => !v($));
            (he(($) => $.filter((O) => !v(O))), ee({ regen: !0, base: N }));
        },
        Cs = (l) => {
            (l.changeId && c(s.id, (v) => pt(v, l.changeId)),
                l.voucherId &&
                    c(s.id, (v) => ({
                        vouchers: (v.vouchers || []).filter(
                            (N) => N.id !== l.voucherId,
                        ),
                    })),
                c(s.id, (v) => ({
                    scenes: {
                        ...v.scenes,
                        [h]: (v.scenes[h] || []).map((N) =>
                            N.id === l.id ? { ...N, undone: !0 } : N,
                        ),
                    },
                })));
        },
        ie = (l, v, N = {}) => q([Q(l, v, { by: "me", ...N })]),
        Es = () => {
            var N, $;
            const l = (N = s.dest) == null ? void 0 : N.name;
            if ((s.stamps || []).some((O) => O.name === l)) {
                m(`${l}的印章已经盖过了`);
                return;
            }
            const v = {
                name: l,
                en: (($ = s.dest) == null ? void 0 : $.en) || "",
                date: s.timeMode === "real" ? ne(s, u) : ne(s, u),
                at: Date.now(),
            };
            (c(s.id, (O) => ({ stamps: [...(O.stamps || []), v] })),
                ie("stamp", `she stamped her passport: ${l}`, { stamp: v }));
        },
        Os = () => {
            const l = ts(s, u).filter((O) => O.status !== "cancelled"),
                v = j || i,
                N = v ? l.findIndex((O) => O.id === v.id) : -1,
                $ = l[N + 1];
            if ($)
                return { day: u, itemId: $.id, title: $.title, time: $.time };
            if (u < s.days) {
                const O = ts(s, u + 1).find((L) => L.status !== "cancelled");
                if (O)
                    return {
                        day: u + 1,
                        itemId: O.id,
                        title: O.title,
                        time: O.time,
                    };
            }
            return null;
        },
        Oe = (l) => {
            (r({ day: l.day, itemId: l.itemId }),
                s.timeMode === "virtual" &&
                    c(s.id, { clock: { day: l.day, time: l.time } }));
        },
        As = () => {
            var N;
            if (R.busy) return;
            const l = Os();
            if (!l) {
                m("这已经是最后一个时段");
                return;
            }
            const v = [...p]
                .reverse()
                .find(($) => $.kind === "goto" && !$.undone);
            if (
                v &&
                ((N = v.to) == null ? void 0 : N.itemId) === l.itemId &&
                v === p[p.length - 1]
            ) {
                Oe(l);
                return;
            }
            if (!p.some(($) => $.who === "char" || $.who === "me")) {
                Oe(l);
                return;
            }
            ee({ bridgeTo: l });
        },
        Je = p.filter((l) => !l.hidden);
    return e.jsxs("div", {
        className: "tv-live",
        children: [
            e.jsxs("div", {
                className: "tv-livebar",
                children: [
                    e.jsx("button", {
                        className: "tv-press",
                        onClick: a,
                        "aria-label": "返回",
                        style: { display: "flex" },
                        children: e.jsx(Re, { size: 18 }),
                    }),
                    e.jsxs("div", {
                        style: { flex: 1, minWidth: 0 },
                        children: [
                            e.jsx("div", { className: "ttl", children: G }),
                            e.jsxs("div", {
                                className: "tv-s tn",
                                children: [
                                    "DAY ",
                                    u,
                                    " · ",
                                    j ? Fe[j.kind] : "自由时间",
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        style: { textAlign: "right" },
                        children: [
                            e.jsx("div", {
                                className: "tn",
                                style: { fontSize: 13.5, fontWeight: 600 },
                                children: S || "—",
                            }),
                            e.jsx("div", {
                                className: "tv-s tn",
                                children:
                                    s.timeMode === "real"
                                        ? ne(s, u).slice(5).replace("-", ".")
                                        : "virtual",
                            }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "tv-round tv-press",
                        style: { width: 28, height: 28 },
                        onClick: () => g("settings"),
                        "aria-label": "现场设置",
                        children: e.jsx(It, { size: 16 }),
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "tv-livebody",
                ref: le,
                children: [
                    !Je.length &&
                        !U &&
                        e.jsxs("div", {
                            className: "tv-empty",
                            style: { paddingTop: 36 },
                            children: [
                                (j == null ? void 0 : j.note) ||
                                    (j
                                        ? `${Fe[j.kind]} · 计划 ${j.time}`
                                        : "没有安排的时间。"),
                                e.jsx("br", {}),
                                "输入你想说的话，或直接发送让",
                                Y,
                                "开始。",
                            ],
                        }),
                    Je.map((l) => {
                        var $, O, L, _;
                        if (l.kind === "goto")
                            return e.jsxs(
                                "div",
                                {
                                    className: "tv-entry",
                                    children: [
                                        e.jsxs("div", {
                                            className: "tm tn",
                                            children: [l.time, " · 下一时段"],
                                        }),
                                        e.jsxs("button", {
                                            className: "tv-goto tv-press",
                                            onClick: () => Oe(l.to),
                                            children: [
                                                e.jsxs("span", {
                                                    children: [
                                                        e.jsxs("span", {
                                                            className: "tv-k",
                                                            children: [
                                                                "Next",
                                                                (($ = l.to) ==
                                                                null
                                                                    ? void 0
                                                                    : $.day) !==
                                                                u
                                                                    ? ` · Day ${(O = l.to) == null ? void 0 : O.day}`
                                                                    : "",
                                                            ],
                                                        }),
                                                        e.jsx("b", {
                                                            children:
                                                                (L = l.to) ==
                                                                null
                                                                    ? void 0
                                                                    : L.title,
                                                        }),
                                                    ],
                                                }),
                                                e.jsxs("span", {
                                                    className: "tn go",
                                                    children: [
                                                        ((_ = l.to) == null
                                                            ? void 0
                                                            : _.time) || "",
                                                        e.jsx("i", {
                                                            children: e.jsx(
                                                                Re,
                                                                { size: 14 },
                                                            ),
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                l.id,
                            );
                        const v = l.who === "char" || l.who === "me";
                        if (v && (b == null ? void 0 : b.id) === l.id)
                            return e.jsxs(
                                "div",
                                {
                                    className: "tv-entry",
                                    children: [
                                        e.jsxs("div", {
                                            className: "tm tn",
                                            children: [
                                                l.time,
                                                l.who === "me" ? " · 你" : "",
                                                " · 编辑",
                                            ],
                                        }),
                                        e.jsx("textarea", {
                                            className: "tv-area tv-edit",
                                            autoFocus: !0,
                                            value: b.text,
                                            onChange: (B) =>
                                                I({
                                                    ...b,
                                                    text: B.target.value,
                                                }),
                                        }),
                                        e.jsxs("div", {
                                            className: "tv-eacts",
                                            children: [
                                                e.jsx("button", {
                                                    onClick: () => {
                                                        (I(null), k(null));
                                                    },
                                                    children: "取消",
                                                }),
                                                e.jsx("button", {
                                                    className: "pri",
                                                    onClick: Is,
                                                    children: "保存",
                                                }),
                                            ],
                                        }),
                                    ],
                                },
                                l.id,
                            );
                        const N = e.jsx(Ut, {
                            e: l,
                            trip: s,
                            char: t,
                            name: Y,
                            aiName: fe(t),
                            onUndo: () => Cs(l),
                            onEvent: (B) => {
                                (c(s.id, (z) => ({
                                    scenes: {
                                        ...z.scenes,
                                        [h]: z.scenes[h].map((D) =>
                                            D.id === l.id
                                                ? {
                                                      ...D,
                                                      resolved: B
                                                          ? "keep"
                                                          : "adjust",
                                                  }
                                                : D,
                                        ),
                                    },
                                })),
                                    B
                                        ? ie(
                                              "note",
                                              "she wants to keep to the plan",
                                              { hidden: !0 },
                                          )
                                        : g("edit"));
                            },
                        });
                        return v
                            ? e.jsxs(
                                  "div",
                                  {
                                      className: `tv-etap${F === l.id ? " on" : ""}`,
                                      onClick: () =>
                                          !R.busy &&
                                          k(F === l.id ? null : l.id),
                                      children: [
                                          N,
                                          F === l.id &&
                                              e.jsxs("div", {
                                                  className: "tv-eacts",
                                                  onClick: (B) =>
                                                      B.stopPropagation(),
                                                  children: [
                                                      e.jsx("button", {
                                                          onClick: () =>
                                                              I({
                                                                  id: l.id,
                                                                  text: l.text,
                                                              }),
                                                          children: "编辑",
                                                      }),
                                                      l.id ===
                                                          (Ee == null
                                                              ? void 0
                                                              : Ee.id) &&
                                                          e.jsx("button", {
                                                              onClick: () =>
                                                                  Ms(l),
                                                              children: "重写",
                                                          }),
                                                      e.jsx("button", {
                                                          className: "del",
                                                          onClick: () => $s(l),
                                                          children: "删除",
                                                      }),
                                                  ],
                                              }),
                                      ],
                                  },
                                  l.id,
                              )
                            : e.jsx(Le.Fragment, { children: N }, l.id);
                    }),
                    U != null &&
                        R.busy &&
                        e.jsxs("div", {
                            className: "tv-entry stream",
                            children: [
                                e.jsx("div", {
                                    className: "tm tn",
                                    children: S,
                                }),
                                e.jsx(bs, {
                                    text: es(U).text || " ",
                                    charName: fe(t),
                                }),
                            ],
                        }),
                    R.busy &&
                        U == null &&
                        e.jsxs("div", {
                            className: "tv-entry",
                            children: [
                                e.jsx("div", { className: "tm", children: Y }),
                                e.jsxs("p", {
                                    className: "tv-s",
                                    children: [
                                        e.jsx("span", {
                                            className: "tv-spin",
                                            style: {
                                                display: "inline-block",
                                                width: 10,
                                                height: 10,
                                                marginRight: 6,
                                                verticalAlign: -1,
                                            },
                                        }),
                                        "正在写",
                                    ],
                                }),
                            ],
                        }),
                ],
            }),
            e.jsxs("div", {
                className: "tv-composer",
                children: [
                    e.jsxs("div", {
                        className: "acts",
                        children: [
                            e.jsx("button", {
                                className: "pri",
                                onClick: () => g("edit"),
                                children: "修改计划",
                            }),
                            e.jsx("button", {
                                onClick: () => g("photo"),
                                children: "拍照",
                            }),
                            e.jsx("button", { onClick: Es, children: "盖章" }),
                            e.jsx("button", {
                                onClick: () => g("food"),
                                children: "餐厅",
                            }),
                            e.jsx("button", {
                                onClick: () => g("shop"),
                                children: "纪念品",
                            }),
                            e.jsx("button", {
                                onClick: As,
                                children: "下一时段",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "in",
                        children: [
                            e.jsx("textarea", {
                                ref: P,
                                rows: 1,
                                value: A,
                                onChange: (l) => x(l.target.value),
                                enterKeyHint: "send",
                                placeholder:
                                    "直接输入为对白；（）内为动作与叙述",
                                onKeyDown: (l) => {
                                    l.key === "Enter" &&
                                        !l.shiftKey &&
                                        !l.nativeEvent.isComposing &&
                                        (l.preventDefault(), ee());
                                },
                            }),
                            e.jsx("button", {
                                className: "tv-send tv-press",
                                onClick: R.busy ? R.stop : () => ee(),
                                "aria-label": R.busy ? "停止" : "发送",
                                children: R.busy
                                    ? e.jsx("span", {
                                          style: {
                                              width: 10,
                                              height: 10,
                                              background: "#fff",
                                              borderRadius: 2,
                                          },
                                      })
                                    : e.jsx(Mt, { size: 18 }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx(zt, {
                open: T === "edit",
                trip: s,
                char: t,
                day: u,
                onClose: () => g(null),
                onChanged: (l) =>
                    ie(
                        "change",
                        `${l.by === "char" ? "after talking it over, the plan changed" : "she changed the plan"}: ${l.desc}${l.quote ? ` (you said: ${l.quote})` : ""}`,
                        { changeId: l.id, label: l.desc, by: l.by || "me" },
                    ),
            }),
            e.jsx(Xt, {
                open: T === "settings",
                trip: s,
                char: t,
                onClose: () => g(null),
            }),
            e.jsx(Zt, {
                open: T === "photo",
                name: Y,
                onClose: () => g(null),
                onShoot: (l, v) => {
                    const N = v || ge(l),
                        $ = {
                            id: K("ph"),
                            by: "me",
                            of: l,
                            desc: N,
                            at: Date.now(),
                            day: u,
                            where: G,
                            ref: null,
                        };
                    (c(s.id, (O) => ({ photos: [...(O.photos || []), $] })),
                        ie(
                            "photo",
                            `she took a photo (${l === "him" ? "of you" : l === "both" ? "of the two of you" : l === "self" ? "of herself" : "of the view"})${v ? `: ${v}` : ""}`,
                            { photoId: $.id },
                        ),
                        se($, N),
                        g(null));
                },
            }),
            e.jsx(Qt, {
                open: T === "food",
                trip: s,
                item: j,
                day: u,
                name: Y,
                onClose: () => g(null),
                onBook: (l, v, N, $) => {
                    const O = K("v"),
                        L = K("ch");
                    (c(s.id, (_) => {
                        const B = ce(
                            _,
                            {
                                op: "add",
                                day: u,
                                time: v,
                                title: l.name,
                                kind: "meal",
                                place: l.name,
                                changeId: L,
                            },
                            "me",
                        ).trip;
                        return {
                            ...B,
                            vouchers: [
                                ...(B.vouchers || []),
                                {
                                    id: O,
                                    kind: "table",
                                    title: l.name,
                                    date: ne(B, u),
                                    time: v,
                                    sub: `${v} · 2 位${N ? ` · ${N}` : ""}`,
                                    by: "me",
                                    note: $,
                                },
                            ],
                        };
                    }),
                        ie(
                            "book",
                            `she booked a table: ${l.name}, ${v}${N ? `, ${N}` : ""}`,
                            {
                                voucherId: O,
                                changeId: L,
                                label: `${l.name} · ${v}`,
                            },
                        ),
                        g(null));
                },
            }),
            e.jsx(en, {
                open: T === "shop",
                trip: s,
                item: j,
                name: Y,
                onClose: () => g(null),
                onBuy: (l, v, N) => {
                    const $ = {
                        id: K("sv"),
                        by: "me",
                        name: l.name,
                        price: l.price,
                        for: v,
                        card: N,
                        at: Date.now(),
                        day: u,
                        where: G,
                        secret: !1,
                    };
                    (c(s.id, (O) => ({
                        souvenirs: [...(O.souvenirs || []), $],
                    })),
                        ie(
                            "buy",
                            `she bought ${l.name}${v === "char" ? " for you" : v === "both" ? " (a pair, for both of you)" : " for herself"}${N ? `, with a card: ${N}` : ""}`,
                            { souvenirId: $.id },
                        ),
                        g(null));
                },
            }),
        ],
    });
}
function bs({ text: s, charName: t = "" }) {
    return w
        .useMemo(() => jt(s, { charName: t }), [s, t])
        .map((a, r) =>
            a.kind === "p"
                ? e.jsx("p", { children: a.text }, r)
                : a.kind === "his"
                  ? e.jsx("div", { className: "his", children: a.text }, r)
                  : a.kind === "mine"
                    ? e.jsx("div", { className: "mine", children: a.text }, r)
                    : a.kind === "thought"
                      ? e.jsx(
                            "p",
                            { className: "thought", children: a.text },
                            r,
                        )
                      : e.jsxs(
                            "div",
                            {
                                className: "other",
                                children: [
                                    a.who &&
                                        e.jsx("small", { children: a.who }),
                                    a.text,
                                ],
                            },
                            r,
                        ),
        );
}
function Ut({
    e: s,
    trip: t,
    char: n,
    name: a,
    aiName: r,
    onUndo: o,
    onEvent: c,
}) {
    var y, m, u, f, j;
    if (s.who === "char")
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsx("div", { className: "tm tn", children: s.time }),
                e.jsx(bs, { text: s.text, charName: r }),
            ],
        });
    if (s.who === "me") {
        const i = yt(s.text);
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsxs("div", {
                    className: "tm tn",
                    children: [s.time, " · 你"],
                }),
                i.map((h, p) =>
                    h.kind === "act"
                        ? e.jsx("p", { children: h.text }, p)
                        : e.jsx(
                              "div",
                              { className: "mine", children: h.text },
                              p,
                          ),
                ),
            ],
        });
    }
    const d = s.by === "char" ? a : "你";
    if (s.kind === "event")
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsxs("div", {
                    className: "tm tn",
                    children: [s.time, " · ", s.text],
                }),
                e.jsxs("div", {
                    className: "tv-evt",
                    children: [
                        e.jsx("b", {
                            children: (y = s.event) == null ? void 0 : y.title,
                        }),
                        e.jsx("div", {
                            className: "tv-s",
                            style: { marginTop: 3 },
                            children:
                                Gt[(m = s.event) == null ? void 0 : m.k] ||
                                "计划可能受到影响",
                        }),
                        e.jsxs("div", {
                            className: "acts",
                            children: [
                                e.jsx("button", {
                                    disabled: !!s.resolved,
                                    onClick: () => c(!0),
                                    children: "照原计划",
                                }),
                                e.jsx("button", {
                                    className: "pri",
                                    disabled: !!s.resolved,
                                    onClick: () => c(!1),
                                    children: "调整计划",
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    if (s.kind === "change")
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsxs("div", {
                    className: "tm tn",
                    children: [s.time, " · 行程已调整"],
                }),
                e.jsxs("div", {
                    className: "tv-evt",
                    children: [
                        e.jsxs("div", {
                            className: "tv-row",
                            children: [
                                e.jsxs("b", { children: [d, "调整了计划"] }),
                                e.jsx("span", {
                                    className: "tv-k",
                                    children: "Plan",
                                }),
                            ],
                        }),
                        e.jsx("div", {
                            className: "tv-s",
                            style: { marginTop: 3 },
                            children: s.label,
                        }),
                        s.by === "char" &&
                            e.jsx("div", {
                                className: "acts",
                                children: e.jsx("button", {
                                    disabled: s.undone,
                                    onClick: o,
                                    children: s.undone ? "已撤销" : "撤销",
                                }),
                            }),
                    ],
                }),
            ],
        });
    if (s.kind === "photo") {
        const i = (t.photos || []).find((h) => h.id === s.photoId);
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsx("div", { className: "tm tn", children: s.time }),
                e.jsxs("div", {
                    className: "tv-pol-wrap",
                    children: [
                        e.jsxs("b", {
                            children: [
                                d,
                                (i == null ? void 0 : i.of) === "her" &&
                                s.by === "char"
                                    ? "拍下了你"
                                    : "拍了一张照片",
                            ],
                        }),
                        i
                            ? e.jsx(Ts, {
                                  p: i,
                                  trip: t,
                                  char: n,
                                  variant: "polaroid",
                                  className: "tv-pol",
                              })
                            : e.jsx(Ct, {}),
                    ],
                }),
            ],
        });
    }
    if (s.kind === "book")
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsx("div", { className: "tm tn", children: s.time }),
                e.jsxs("div", {
                    className: "tv-inl",
                    children: [
                        e.jsxs("div", {
                            style: { flex: 1 },
                            children: [
                                e.jsxs("div", {
                                    className: "tv-row",
                                    children: [
                                        e.jsxs("b", {
                                            children: [d, "预订了餐厅"],
                                        }),
                                        e.jsx("span", {
                                            className: "tv-k",
                                            children: "Table",
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "tv-s",
                                    style: { marginTop: 2 },
                                    children: s.label,
                                }),
                            ],
                        }),
                        s.by === "char" &&
                            e.jsx("button", {
                                className: "tv-s",
                                disabled: s.undone,
                                onClick: o,
                                children: s.undone ? "已撤销" : "撤销",
                            }),
                    ],
                }),
            ],
        });
    if (s.kind === "buy") {
        const i = (t.souvenirs || []).find((p) => p.id === s.souvenirId),
            h =
                (i == null ? void 0 : i.secret) &&
                s.by === "char" &&
                t.status !== "done";
        return e.jsxs("div", {
            className: "tv-entry",
            children: [
                e.jsx("div", { className: "tm tn", children: s.time }),
                e.jsx("div", {
                    className: "tv-inl",
                    children: e.jsxs("div", {
                        style: { flex: 1 },
                        children: [
                            e.jsxs("div", {
                                className: "tv-row",
                                children: [
                                    e.jsx("b", {
                                        children: h
                                            ? `${a}买了一样东西`
                                            : `${d}买了${(i == null ? void 0 : i.name) || ""}`,
                                    }),
                                    e.jsx("span", {
                                        className: "tv-k",
                                        children: "Souvenir",
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "tv-s",
                                style: { marginTop: 2 },
                                children: h
                                    ? "返程后在手账中揭晓"
                                    : [
                                          (i == null ? void 0 : i.for) === "her"
                                              ? "送给你"
                                              : (i == null ? void 0 : i.for) ===
                                                  "char"
                                                ? `送给${a}`
                                                : (i == null
                                                        ? void 0
                                                        : i.for) === "both"
                                                  ? "一对"
                                                  : "",
                                          i != null && i.price
                                              ? `¥${i.price}`
                                              : "",
                                      ]
                                          .filter(Boolean)
                                          .join(" · "),
                            }),
                        ],
                    }),
                }),
            ],
        });
    }
    return s.kind === "stamp"
        ? e.jsxs("div", {
              className: "tv-entry",
              children: [
                  e.jsxs("div", {
                      className: "tm tn",
                      children: [s.time, " · 盖章"],
                  }),
                  e.jsx("div", {
                      style: { marginTop: 8 },
                      children: e.jsx(Et, {
                          en: (u = s.stamp) == null ? void 0 : u.en,
                          name: (f = s.stamp) == null ? void 0 : f.name,
                          date: (j = s.stamp) == null ? void 0 : j.date,
                          size: 56,
                      }),
                  }),
              ],
          })
        : null;
}
const Gt = {
    rain: "接下来的安排可能受影响",
    queue: "可能需要等待一段时间",
    closed: "部分区域今天不开放",
    delay: "到达时间可能推迟",
    soldout: "想要的可能买不到了",
};
function Xt({ open: s, trip: t, char: n, onClose: a }) {
    var A;
    const { state: r, putTrip: o } = ae(),
        c = Pe(t.settings),
        d = (x) =>
            o(t.id, (T) => ({
                settings: { ...Pe(T.settings), ...x, custom: !0 },
            })),
        y = ((A = r.offlinePresets) == null ? void 0 : A.style) || [],
        m = fs(r, n, "offline"),
        u = (r.worldbook || []).filter((x) => x.enabled !== !1),
        [f, j] = w.useState(c.styleText || ""),
        [i, h] = w.useState(
            typeof c.words == "number" && !ss.some(([x]) => x === c.words)
                ? String(c.words)
                : "",
        );
    w.useEffect(() => {
        s && j(c.styleText || "");
    }, [s]);
    const p = [
        ["offline", "沿用线下设置", "与线下现场相同"],
        ["travelogue", "游记", "细写风景与沿途见闻"],
        ...y.map((x) => [x.id, x.name, "线下文风预设"]),
        ["custom", "自定义", "填写你想要的文风描述"],
    ];
    return e.jsxs(de, {
        open: s,
        onClose: a,
        children: [
            e.jsx("h3", { children: "现场设置" }),
            e.jsx("div", {
                className: "tv-k",
                style: { marginTop: 16 },
                children: "文风",
            }),
            e.jsx("div", {
                className: "tv-card",
                style: {
                    marginTop: 6,
                    padding: "2px 12px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: p.map(([x, T, g]) =>
                    e.jsxs(
                        "button",
                        {
                            className: "tv-seg",
                            style: { gridTemplateColumns: "1fr auto" },
                            onClick: () => d({ style: x }),
                            children: [
                                e.jsxs("div", {
                                    children: [
                                        e.jsx("div", {
                                            className: "ti",
                                            children: T,
                                        }),
                                        e.jsx("div", {
                                            className: "ty",
                                            children: g,
                                        }),
                                    ],
                                }),
                                e.jsx("span", {
                                    className: `tv-radio${c.style === x ? " on" : ""}`,
                                }),
                            ],
                        },
                        x,
                    ),
                ),
            }),
            c.style === "custom" &&
                e.jsx("textarea", {
                    className: "tv-area",
                    style: { marginTop: 8 },
                    value: f,
                    onChange: (x) => j(x.target.value),
                    onBlur: () => d({ styleText: f.trim() }),
                    placeholder: "描述你想要的文风",
                }),
            e.jsx("div", {
                className: "tv-k",
                style: { marginTop: 16 },
                children: "字数",
            }),
            e.jsxs("div", {
                className: "tv-seg2",
                style: { marginTop: 6 },
                children: [
                    e.jsx("button", {
                        className: c.words === "offline" ? "on" : "",
                        onClick: () => d({ words: "offline" }),
                        children: "沿用线下",
                    }),
                    ss.map(([x, T]) =>
                        e.jsxs(
                            "button",
                            {
                                className: c.words === x ? "on" : "",
                                onClick: () => d({ words: x }),
                                children: [T, " · ", x],
                            },
                            x,
                        ),
                    ),
                ],
            }),
            e.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 8 },
                children: [
                    e.jsx("span", {
                        className: "tv-s",
                        children: "自定义字数",
                    }),
                    e.jsx("input", {
                        className: "tv-input",
                        style: { width: 120 },
                        inputMode: "numeric",
                        value: i,
                        onChange: (x) => h(x.target.value.replace(/\D/g, "")),
                        onBlur: () => i && d({ words: Number(i) }),
                        placeholder: "如 700",
                    }),
                ],
            }),
            e.jsx("div", {
                className: "tv-k",
                style: { marginTop: 16 },
                children: "视角",
            }),
            e.jsx("div", {
                className: "tv-seg2",
                style: { marginTop: 6 },
                children: [
                    ["offline", "沿用线下"],
                    ["first", "第一人称"],
                    ["second", "第二人称"],
                    ["third", "第三人称"],
                ].map(([x, T]) =>
                    e.jsx(
                        "button",
                        {
                            className: c.pov === x ? "on" : "",
                            onClick: () => d({ pov: x }),
                            children: T,
                        },
                        x,
                    ),
                ),
            }),
            e.jsx(Yt, { s: c, set: d, offWb: m, allWb: u }),
            e.jsx(qt, { trip: t, char: n }),
            e.jsx("button", {
                className: "tv-btn",
                style: { marginTop: 16 },
                onClick: () => {
                    (c.style === "custom" && d({ styleText: f.trim() }), a());
                },
                children: "完成",
            }),
        ],
    });
}
function Yt({ s, set: t, offWb: n, allWb: a }) {
    const [r, o] = w.useState(""),
        c = n.map((i) => i.id),
        d = ps(s, c),
        y = new Set(c),
        m = a.reduce((i, h) => {
            const p = h.category || "未分类";
            return ((i[p] = i[p] || []).push(h), i);
        }, {}),
        u = (i, h) => {
            s.wbOffline !== !1 && y.has(i.id)
                ? t({
                      wbOff: h
                          ? (s.wbOff || []).filter((p) => p !== i.id)
                          : [...new Set([...(s.wbOff || []), i.id])],
                  })
                : t({
                      wbIds: h
                          ? [...new Set([...(s.wbIds || []), i.id])]
                          : (s.wbIds || []).filter((p) => p !== i.id),
                  });
        },
        f = (i, h) => {
            const p = i
                    .filter((x) => s.wbOffline !== !1 && y.has(x.id))
                    .map((x) => x.id),
                A = i
                    .filter((x) => !(s.wbOffline !== !1 && y.has(x.id)))
                    .map((x) => x.id);
            t({
                wbOff: h
                    ? (s.wbOff || []).filter((x) => !p.includes(x))
                    : [...new Set([...(s.wbOff || []), ...p])],
                wbIds: h
                    ? [...new Set([...(s.wbIds || []), ...A])]
                    : (s.wbIds || []).filter((x) => !A.includes(x)),
            });
        },
        j = new Set(
            a.filter((i) => d.has(i.id)).map((i) => i.category || "未分类"),
        ).size;
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 16 },
                children: [
                    e.jsx("span", { className: "tv-k", children: "世界书" }),
                    e.jsxs("span", {
                        className: "tv-s",
                        children: ["已开启 ", j, " 本 · ", d.size, " 条"],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 6,
                    padding: "2px 12px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: [
                    e.jsxs("div", {
                        className: "tv-seg",
                        style: { gridTemplateColumns: "1fr auto" },
                        children: [
                            e.jsxs("div", {
                                children: [
                                    e.jsx("div", {
                                        className: "ti",
                                        children: "沿用线下的绑定",
                                    }),
                                    e.jsx("div", {
                                        className: "ty",
                                        children: n.length
                                            ? `${new Set(n.map((i) => i.category || "未分类")).size} 本 · ${n.length} 条，可在下面逐条关闭`
                                            : "线下未绑定世界书",
                                    }),
                                ],
                            }),
                            e.jsx(Te, {
                                on: s.wbOffline !== !1,
                                onChange: (i) => t({ wbOffline: i }),
                            }),
                        ],
                    }),
                    Object.entries(m).map(([i, h]) => {
                        const p = h.filter((x) => d.has(x.id)).length,
                            A = r === i;
                        return e.jsxs(
                            Le.Fragment,
                            {
                                children: [
                                    e.jsxs("div", {
                                        className: "tv-seg",
                                        style: {
                                            gridTemplateColumns: "1fr auto",
                                        },
                                        children: [
                                            e.jsxs("button", {
                                                type: "button",
                                                className: "tv-wb-book",
                                                onClick: () => o(A ? "" : i),
                                                children: [
                                                    e.jsxs("div", {
                                                        className: "ti",
                                                        children: [
                                                            i,
                                                            e.jsx("span", {
                                                                className: `tv-wb-caret${A ? " on" : ""}`,
                                                                children: "›",
                                                            }),
                                                        ],
                                                    }),
                                                    e.jsx("div", {
                                                        className: "ty",
                                                        children:
                                                            p && p < h.length
                                                                ? `部分 · 已开启 ${p} / ${h.length} 条`
                                                                : p
                                                                  ? `已开启 ${p} 条`
                                                                  : `${h.length} 条`,
                                                    }),
                                                ],
                                            }),
                                            e.jsx(Te, {
                                                on: p > 0,
                                                onChange: (x) => f(h, x),
                                            }),
                                        ],
                                    }),
                                    A &&
                                        h.map((x) =>
                                            e.jsxs(
                                                "div",
                                                {
                                                    className:
                                                        "tv-seg tv-wb-entry",
                                                    style: {
                                                        gridTemplateColumns:
                                                            "1fr auto",
                                                    },
                                                    children: [
                                                        e.jsxs("div", {
                                                            children: [
                                                                e.jsx("div", {
                                                                    className:
                                                                        "ti",
                                                                    children:
                                                                        x.name ||
                                                                        "未命名条目",
                                                                }),
                                                                s.wbOffline !==
                                                                    !1 &&
                                                                y.has(x.id)
                                                                    ? e.jsx(
                                                                          "div",
                                                                          {
                                                                              className:
                                                                                  "ty",
                                                                              children:
                                                                                  "线下已绑定",
                                                                          },
                                                                      )
                                                                    : null,
                                                            ],
                                                        }),
                                                        e.jsx(Te, {
                                                            on: d.has(x.id),
                                                            onChange: (T) =>
                                                                u(x, T),
                                                        }),
                                                    ],
                                                },
                                                x.id,
                                            ),
                                        ),
                                ],
                            },
                            i,
                        );
                    }),
                ],
            }),
        ],
    });
}
function qt({ trip: s, char: t }) {
    var g, F, k;
    const { state: n, putTrip: a, patchChar: r } = ae(),
        o = Me(),
        c = vs(s, n),
        d = ((g = s.memory) == null ? void 0 : g.entries) || [],
        y = us(s).filter((b) => b.who === "me" || b.who === "char").length,
        [m, u] = w.useState(!1),
        [f, j] = w.useState(null),
        i = Ce(`travel-mem-${s.id}`),
        h = (b) =>
            a(s.id, (I) => {
                var P;
                return {
                    memory: {
                        ...(I.memory || {}),
                        cfg: {
                            ...(((P = I.memory) == null ? void 0 : P.cfg) ||
                                {}),
                            ...b,
                        },
                    },
                };
            }),
        p = () =>
            i
                .run(
                    (b) =>
                        gs({
                            state: n,
                            trip: s,
                            char: t,
                            putTrip: a,
                            patchChar: r,
                            signal: b,
                        }),
                    { label: "旅行记忆" },
                )
                .then((b) => {
                    var I;
                    b != null && b.error
                        ? o(b.error.message || String(b.error), "error")
                        : (I = b == null ? void 0 : b.value) != null && I.added
                          ? o(`记下了 ${b.value.added} 条`)
                          : o("没有新的内容需要总结");
                }),
        A = () => {
            (a(s.id, (b) => {
                var I;
                return {
                    memory: {
                        ...(b.memory || {}),
                        entries: (
                            ((I = b.memory) == null ? void 0 : I.entries) || []
                        ).map((P) =>
                            P.id === f.id
                                ? { ...P, text: f.text.trim().slice(0, 600) }
                                : P,
                        ),
                    },
                };
            }),
                j(null));
        },
        x = (b) =>
            a(s.id, (I) => {
                var P;
                return {
                    memory: {
                        ...(I.memory || {}),
                        entries: (
                            ((P = I.memory) == null ? void 0 : P.entries) || []
                        ).filter((R) => R.id !== b),
                    },
                };
            }),
        T = (b, I) => {
            const P = Math.round(Number(String(b).replace(/\D/g, "")));
            P && I(P);
        };
    return e.jsxs(e.Fragment, {
        children: [
            e.jsxs("div", {
                className: "tv-row",
                style: { marginTop: 16 },
                children: [
                    e.jsx("span", {
                        className: "tv-k",
                        children: "本次旅行的记忆",
                    }),
                    e.jsxs("span", {
                        className: "tv-s",
                        children: [
                            d.length,
                            " 条",
                            (F = s.memory) != null && F.merged
                                ? " · 已接入主线"
                                : s.timeMode === "real"
                                  ? " · 随时接入主线"
                                  : " · 独立保存",
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 6,
                    padding: "2px 12px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: [
                    e.jsxs("div", {
                        className: "tv-field",
                        children: [
                            e.jsx("span", { children: "上下文" }),
                            e.jsxs("span", {
                                children: [
                                    e.jsx("input", {
                                        className: "tv-input tn",
                                        style: {
                                            width: 56,
                                            height: 32,
                                            textAlign: "right",
                                        },
                                        inputMode: "numeric",
                                        defaultValue: c.contextFloors,
                                        onBlur: (b) =>
                                            T(b.target.value, (I) =>
                                                h({
                                                    contextFloors: Math.max(
                                                        6,
                                                        Math.min(120, I),
                                                    ),
                                                }),
                                            ),
                                    }),
                                    " 层",
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "tv-field",
                        children: [
                            e.jsx("span", { children: "自动总结" }),
                            e.jsxs("span", {
                                children: [
                                    "每 ",
                                    e.jsx("input", {
                                        className: "tv-input tn",
                                        style: {
                                            width: 56,
                                            height: 32,
                                            textAlign: "right",
                                        },
                                        inputMode: "numeric",
                                        defaultValue: c.every,
                                        onBlur: (b) =>
                                            T(b.target.value, (I) =>
                                                h({
                                                    every: Math.max(
                                                        6,
                                                        Math.min(200, I),
                                                    ),
                                                }),
                                            ),
                                    }),
                                    " 层",
                                ],
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "tv-field",
                        children: [
                            e.jsx("span", { children: "还没总结" }),
                            e.jsxs("span", {
                                className: "tn",
                                children: [y, " 层"],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                style: { display: "flex", gap: 8, marginTop: 8 },
                children: [
                    e.jsx("button", {
                        className: "tv-btn ghost",
                        style: { flex: 1 },
                        onClick: () => u(!0),
                        children: "查看记忆库",
                    }),
                    e.jsx("button", {
                        className: "tv-btn ghost",
                        style: { flex: 1 },
                        onClick: i.busy ? i.stop : p,
                        children: i.busy
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx("span", { className: "tv-spin" }),
                                      "总结中 · 停止",
                                  ],
                              })
                            : "立即总结",
                    }),
                ],
            }),
            e.jsx("div", {
                className: "tv-s",
                style: { marginTop: 6, lineHeight: 1.7 },
                children:
                    s.timeMode === "real"
                        ? "现实时间的旅行：每次总结后同时写入主线记忆。"
                        : "虚拟时间的旅行：记忆只属于这次旅行，结束时可以选择接入主线。",
            }),
            s.timeMode !== "real" &&
                d.length > 0 &&
                e.jsx("button", {
                    className: "tv-btn ghost",
                    style: { marginTop: 8 },
                    onClick: () => {
                        var b;
                        if ((b = s.memory) != null && b.merged)
                            (Ht({ trip: s, char: t, putTrip: a, patchChar: r }),
                                o("已从主线撤回，记忆库还在"));
                        else {
                            const I = Lt({
                                trip: s,
                                char: t,
                                putTrip: a,
                                patchChar: r,
                            });
                            o(
                                I
                                    ? `已接入主线：${I} 条`
                                    : "没有新的记忆可以接入",
                            );
                        }
                    },
                    children:
                        (k = s.memory) != null && k.merged
                            ? "从主线撤回"
                            : "接入主线记忆",
                }),
            e.jsxs(de, {
                open: m,
                onClose: () => {
                    (u(!1), j(null));
                },
                children: [
                    e.jsxs("div", {
                        className: "tv-row",
                        children: [
                            e.jsx("h3", { children: "本次旅行的记忆" }),
                            e.jsxs("span", {
                                className: "tv-s",
                                children: [d.length, " 条"],
                            }),
                        ],
                    }),
                    !d.length &&
                        e.jsxs("div", {
                            className: "tv-empty",
                            children: [
                                "还没有记忆。现场每攒够 ",
                                c.every,
                                " 层会自动总结一次，也可以点「立即总结」。",
                            ],
                        }),
                    e.jsx("div", {
                        className: "tv-mem-list",
                        children: d.map((b) =>
                            e.jsxs(
                                "div",
                                {
                                    className: "tv-mem",
                                    children: [
                                        e.jsxs("div", {
                                            className: "tv-row",
                                            children: [
                                                e.jsxs("span", {
                                                    className: "tv-k tn",
                                                    children: [
                                                        "Day ",
                                                        b.day,
                                                        b.time
                                                            ? ` · ${b.time}`
                                                            : "",
                                                    ],
                                                }),
                                                e.jsxs("span", {
                                                    style: {
                                                        display: "flex",
                                                        gap: 12,
                                                    },
                                                    children: [
                                                        e.jsx("button", {
                                                            className: "tv-s",
                                                            onClick: () =>
                                                                j({
                                                                    id: b.id,
                                                                    text: b.text,
                                                                }),
                                                            children: "编辑",
                                                        }),
                                                        e.jsx("button", {
                                                            className: "tv-s",
                                                            onClick: () =>
                                                                x(b.id),
                                                            children: "删除",
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        b.title &&
                                            e.jsx("div", {
                                                className: "ti",
                                                style: { marginTop: 4 },
                                                children: b.title,
                                            }),
                                        (f == null ? void 0 : f.id) === b.id
                                            ? e.jsxs(e.Fragment, {
                                                  children: [
                                                      e.jsx("textarea", {
                                                          className: "tv-area",
                                                          style: {
                                                              marginTop: 6,
                                                              minHeight: 96,
                                                          },
                                                          value: f.text,
                                                          onChange: (I) =>
                                                              j({
                                                                  ...f,
                                                                  text: I.target
                                                                      .value,
                                                              }),
                                                      }),
                                                      e.jsxs("div", {
                                                          style: {
                                                              display: "flex",
                                                              gap: 8,
                                                              marginTop: 6,
                                                          },
                                                          children: [
                                                              e.jsx("button", {
                                                                  className:
                                                                      "tv-btn ghost",
                                                                  style: {
                                                                      flex: 1,
                                                                  },
                                                                  onClick: () =>
                                                                      j(null),
                                                                  children:
                                                                      "取消",
                                                              }),
                                                              e.jsx("button", {
                                                                  className:
                                                                      "tv-btn",
                                                                  style: {
                                                                      flex: 1,
                                                                  },
                                                                  onClick: A,
                                                                  children:
                                                                      "保存",
                                                              }),
                                                          ],
                                                      }),
                                                  ],
                                              })
                                            : e.jsx("p", {
                                                  className: "tv-mem-text",
                                                  children: b.text,
                                              }),
                                    ],
                                },
                                b.id,
                            ),
                        ),
                    }),
                ],
            }),
        ],
    });
}
function Zt({ open: s, name: t, onClose: n, onShoot: a }) {
    const [r, o] = w.useState("him"),
        [c, d] = w.useState("");
    return (
        w.useEffect(() => {
            s && d("");
        }, [s]),
        e.jsxs(de, {
            open: s,
            onClose: n,
            children: [
                e.jsx("h3", { children: "拍照" }),
                e.jsx("div", {
                    className: "tv-grid3",
                    style: {
                        marginTop: 12,
                        gridTemplateColumns: "repeat(4, 1fr)",
                    },
                    children: [
                        ["him", `拍${t.slice(0, 4)}`],
                        ["both", "合照"],
                        ["self", "自拍"],
                        ["view", "风景"],
                    ].map(([y, m]) =>
                        e.jsx(
                            "button",
                            {
                                className: r === y ? "on" : "",
                                onClick: () => o(y),
                                children: m,
                            },
                            y,
                        ),
                    ),
                }),
                e.jsx("textarea", {
                    className: "tv-area",
                    style: { marginTop: 10, minHeight: 64 },
                    value: c,
                    onChange: (y) => d(y.target.value),
                    placeholder: "画面描述（可选）",
                }),
                e.jsx("div", {
                    className: "tv-s",
                    style: { marginTop: 6, lineHeight: 1.7 },
                    children:
                        "留空时按此刻的情节生成。开启「旅行」生图时生成照片，否则以描述保存；照片存入本次相册。",
                }),
                e.jsx("button", {
                    className: "tv-btn",
                    style: { marginTop: 12 },
                    onClick: () => a(r, c.trim().slice(0, 160)),
                    children: "拍下",
                }),
            ],
        })
    );
}
function Ns(s, t) {
    const n = s.nearby || [],
        a = String(
            (t == null ? void 0 : t.place) ||
                (t == null ? void 0 : t.title) ||
                "",
        ),
        r = n.find((o) => a && (o.near.includes(a) || a.includes(o.near)));
    return r ? [r, ...n.filter((o) => o !== r)] : n;
}
function ks(s) {
    const { putTrip: t } = ae();
    return (n, a) =>
        t(s.id, (r) => ({
            nearby: (r.nearby || []).map((o) => ({
                ...o,
                food: o.food.map((c) => (c.id === n ? { ...c, ...a } : c)),
                shops: o.shops.map((c) => ({
                    ...c,
                    items: c.items.map((d) =>
                        d.id === n ? { ...d, ...a } : d,
                    ),
                })),
            })),
        }));
}
function Qt({
    open: s,
    trip: t,
    item: n,
    day: a,
    name: r,
    onClose: o,
    onBook: c,
}) {
    const d = ks(t),
        m = Ns(t, n).flatMap((k) =>
            k.food.map((b) => ({ ...b, near: k.near })),
        ),
        [u, f] = w.useState(null),
        [j, i] = w.useState("19:00"),
        [h, p] = w.useState(""),
        [A, x] = w.useState(""),
        [T, g] = w.useState("");
    w.useEffect(() => {
        var k;
        s && (f(((k = m[0]) == null ? void 0 : k.id) || null), g(""));
    }, [s]);
    const F =
        m.find((k) => k.id === u) || (T.trim() ? { name: T.trim() } : null);
    return e.jsxs(de, {
        open: s,
        onClose: o,
        children: [
            e.jsxs("div", {
                className: "tv-row",
                children: [
                    e.jsx("h3", { children: "餐厅预订" }),
                    e.jsxs("span", {
                        className: "tv-s",
                        children: ["第 ", a, " 天 · 附近 ", m.length, " 家"],
                    }),
                ],
            }),
            e.jsx("div", {
                style: { marginTop: 12 },
                children: m.slice(0, 6).map((k, b) =>
                    e.jsxs(
                        "div",
                        {
                            role: "button",
                            className: `tv-opt tv-press${u === k.id ? " on" : ""}`,
                            style: {
                                display: "flex",
                                gap: 12,
                                alignItems:
                                    u === k.id ? "flex-start" : "center",
                            },
                            onClick: () => {
                                (f(k.id), g(""));
                            },
                            children: [
                                e.jsx(js, {
                                    cat: "food",
                                    k: t.id,
                                    base: b,
                                    img: k.img,
                                    shift: k.shift,
                                    editable: u === k.id,
                                    desc: `${k.name}，${k.type || ""}，餐厅与菜品`,
                                    style: {
                                        width: u === k.id ? 78 : 50,
                                        height: u === k.id ? 92 : 50,
                                        borderRadius: 10,
                                        flex: "none",
                                        transition: "width .2s, height .2s",
                                    },
                                    onChange: (I) => d(k.id, I),
                                }),
                                e.jsxs("span", {
                                    style: {
                                        display: "block",
                                        flex: 1,
                                        minWidth: 0,
                                    },
                                    children: [
                                        e.jsxs("span", {
                                            className: "tv-row",
                                            children: [
                                                e.jsx("b", {
                                                    style: { fontSize: 13.5 },
                                                    children: k.name,
                                                }),
                                                e.jsx("span", {
                                                    className: "tv-s",
                                                    children: k.price,
                                                }),
                                            ],
                                        }),
                                        e.jsx("span", {
                                            className: "tv-s",
                                            style: {
                                                display: "block",
                                                marginTop: 2,
                                            },
                                            children: [k.type, k.near]
                                                .filter(Boolean)
                                                .join(" · "),
                                        }),
                                        u === k.id &&
                                            k.quote &&
                                            e.jsxs("span", {
                                                className: "tv-quote",
                                                style: { display: "block" },
                                                children: ["「", k.quote, "」"],
                                            }),
                                    ],
                                }),
                            ],
                        },
                        k.id,
                    ),
                ),
            }),
            e.jsx("input", {
                className: "tv-input",
                style: { marginTop: 8 },
                value: T,
                onChange: (k) => {
                    (g(k.target.value), f(null));
                },
                placeholder: "或自行填写餐厅名称",
            }),
            e.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 10,
                    padding: "10px 14px",
                    boxShadow: "0 0 0 .5px var(--tv-line)",
                },
                children: [
                    e.jsx("div", { className: "tv-k", children: "Time" }),
                    e.jsx("div", {
                        style: {
                            display: "flex",
                            gap: 6,
                            marginTop: 8,
                            flexWrap: "wrap",
                        },
                        children: [
                            "12:00",
                            "18:00",
                            "18:30",
                            "19:00",
                            "19:30",
                            "20:00",
                        ].map((k) =>
                            e.jsx(
                                "button",
                                {
                                    className: `tv-chip${j === k ? " on" : ""}`,
                                    onClick: () => i(k),
                                    children: k,
                                },
                                k,
                            ),
                        ),
                    }),
                    e.jsx("div", {
                        className: "tv-line",
                        style: { margin: "10px 0 2px" },
                    }),
                    e.jsxs("div", {
                        className: "tv-field",
                        children: [
                            e.jsx("span", { children: "人数" }),
                            e.jsx("span", {
                                className: "tn",
                                children: "2 位",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "tv-field",
                        children: [
                            e.jsx("span", { children: "座位" }),
                            e.jsx("input", {
                                value: h,
                                onChange: (k) => p(k.target.value),
                                placeholder: "可选",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "tv-field",
                        children: [
                            e.jsx("span", { children: "备注" }),
                            e.jsx("input", {
                                value: A,
                                onChange: (k) => x(k.target.value),
                                placeholder: "可选",
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("button", {
                className: "tv-btn",
                style: { marginTop: 12 },
                disabled: !F,
                onClick: () =>
                    c(F, j, h.trim().slice(0, 10), A.trim().slice(0, 40)),
                children: ["预约 · ", j],
            }),
        ],
    });
}
function en({ open: s, trip: t, item: n, name: a, onClose: r, onBuy: o }) {
    const c = ks(t),
        d = Ns(t, n),
        y = d.flatMap((g) => g.shops)[0] || null,
        m = d.flatMap((g) =>
            g.shops.flatMap((F) =>
                F.items.map((k) => ({ ...k, shop: F.name })),
            ),
        ),
        [u, f] = w.useState(null),
        [j, i] = w.useState("char"),
        [h, p] = w.useState(""),
        [A, x] = w.useState("");
    w.useEffect(() => {
        var g;
        s && (f(((g = m[0]) == null ? void 0 : g.id) || null), p(""), x(""));
    }, [s]);
    const T =
        m.find((g) => g.id === u) ||
        (A.trim() ? { name: A.trim(), price: 0 } : null);
    return e.jsxs(de, {
        open: s,
        onClose: r,
        children: [
            e.jsxs("div", {
                className: "tv-row",
                children: [
                    e.jsx("h3", { children: "纪念品" }),
                    e.jsx("span", {
                        className: "tv-s",
                        children: (y == null ? void 0 : y.name) || "附近的小店",
                    }),
                ],
            }),
            e.jsx("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    marginTop: 12,
                },
                children: m.slice(0, 6).map((g, F) =>
                    e.jsxs(
                        "div",
                        {
                            role: "button",
                            className: `tv-opt tv-press${u === g.id ? " on" : ""}`,
                            style: { margin: 0, padding: 8 },
                            onClick: () => {
                                (f(g.id), x(""));
                            },
                            children: [
                                e.jsx(js, {
                                    cat: "gift",
                                    k: t.id,
                                    base: F,
                                    label: g.name,
                                    img: g.img,
                                    shift: g.shift,
                                    editable: u === g.id,
                                    desc: `${g.name}，${g.note || ""}，纪念品静物`,
                                    style: {
                                        aspectRatio: "1",
                                        borderRadius: 9,
                                    },
                                    onChange: (k) => c(g.id, k),
                                }),
                                e.jsx("span", {
                                    style: {
                                        display: "block",
                                        fontSize: 12,
                                        fontWeight: 600,
                                        marginTop: 7,
                                    },
                                    children: g.name,
                                }),
                                e.jsxs("span", {
                                    className: "tv-row",
                                    children: [
                                        e.jsxs("span", {
                                            className: "tv-s tn",
                                            children: ["¥", g.price],
                                        }),
                                        e.jsx("span", {
                                            className: "tv-s",
                                            children: g.note,
                                        }),
                                    ],
                                }),
                            ],
                        },
                        g.id,
                    ),
                ),
            }),
            e.jsx("input", {
                className: "tv-input",
                style: { marginTop: 8 },
                value: A,
                onChange: (g) => {
                    (x(g.target.value), f(null));
                },
                placeholder: "或自行填写物品",
            }),
            e.jsx("div", {
                className: "tv-seg2",
                style: { marginTop: 10 },
                children: [
                    ["char", `送给${a.slice(0, 4)}`],
                    ["self", "自己"],
                    ["both", "一对"],
                ].map(([g, F]) =>
                    e.jsx(
                        "button",
                        {
                            className: j === g ? "on" : "",
                            onClick: () => i(g),
                            children: F,
                        },
                        g,
                    ),
                ),
            }),
            j !== "self" &&
                e.jsx("input", {
                    className: "tv-input",
                    style: { marginTop: 8 },
                    value: h,
                    onChange: (g) => p(g.target.value),
                    placeholder: "附卡（可选，返程后在手账中开启）",
                }),
            e.jsx("button", {
                className: "tv-btn",
                style: { marginTop: 12 },
                disabled: !T,
                onClick: () => o(T, j, h.trim().slice(0, 80)),
                children: "购买",
            }),
        ],
    });
}
const ws = (s, t) => `travel:${s.id}:${t.id}`;
function Ss({ state: s, trip: t, char: n, putTrip: a }) {
    const r = (d, y) =>
            a(t.id, (m) => ({
                photos: (m.photos || []).map((u) =>
                    u.id === d ? { ...u, ...y } : u,
                ),
            })),
        o = (d, y = "") => {
            var u;
            if (!_e(s, "travel")) return !1;
            const m =
                d.of === "her" || d.of === "self"
                    ? "me"
                    : d.of === "view"
                      ? null
                      : n.id;
            return Nt({
                key: ws(t, d),
                desc: ds(d.desc, rs(s)),
                charId: m,
                albumOwner: n.id,
                context: {
                    text: String(y || d.desc).slice(0, 800),
                    place: `${((u = t.dest) == null ? void 0 : u.name) || ""} ${d.where || ""}`,
                    at: d.at,
                },
                getState: () => s,
                apply: (f) => r(d.id, { ref: f }),
            });
        };
    return {
        shoot: o,
        editDesc: (d, y) => {
            const m = { ...d, desc: y };
            (r(d.id, { desc: y }), o(m));
        },
    };
}
function Ts({
    p: s,
    trip: t,
    char: n,
    className: a = "",
    imgClassName: r = "",
    variant: o = "",
    caption: c = "",
}) {
    const { state: d, putTrip: y } = ae(),
        m = Ss({ state: d, trip: t, char: n, putTrip: y }),
        u = _e(d, "travel");
    return e.jsx(gt, {
        src: s.ref,
        desc: s.desc,
        genKey: ws(t, s),
        className: a,
        imgClassName: r,
        label: "照片",
        variant: o,
        caption: c,
        onRegen: u ? () => m.shoot(s) : void 0,
        onDescChange: (f) =>
            u
                ? m.editDesc(s, f)
                : y(t.id, (j) => ({
                      photos: (j.photos || []).map((i) =>
                          i.id === s.id ? { ...i, desc: f } : i,
                      ),
                  })),
    });
}
function vn({ trip: s, char: t, onClose: n }) {
    const a = Ie(t),
        r = s.photos || [];
    return e.jsxs("div", {
        className: "tv-live",
        children: [
            e.jsxs("div", {
                className: "tv-livebar",
                children: [
                    e.jsx("button", {
                        className: "tv-press",
                        onClick: n,
                        "aria-label": "返回",
                        style: { display: "flex" },
                        children: e.jsx(Re, { size: 18 }),
                    }),
                    e.jsxs("div", {
                        style: { flex: 1 },
                        children: [
                            e.jsx("div", {
                                className: "ttl",
                                children: "本次相册",
                            }),
                            e.jsxs("div", {
                                className: "tv-s tn",
                                children: [r.length, " 张"],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "tv-livebody",
                children: [
                    !r.length &&
                        e.jsxs("div", {
                            className: "tv-empty",
                            children: [
                                "在旅途现场选择「拍照」，照片会存在这里。",
                                a,
                                "拍的照片也会存在这里。",
                            ],
                        }),
                    e.jsx("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: 4,
                        },
                        children: r.map((o) =>
                            e.jsxs(
                                "div",
                                {
                                    className: "tv-album-cell",
                                    children: [
                                        e.jsx(Ts, { p: o, trip: s, char: t }),
                                        e.jsxs("small", {
                                            children: [
                                                o.by === "char" ? a : "你",
                                                " · D",
                                                o.day,
                                            ],
                                        }),
                                    ],
                                },
                                o.id,
                            ),
                        ),
                    }),
                ],
            }),
        ],
    });
}
export {
    an as A,
    It as I,
    xn as L,
    zt as P,
    ln as R,
    de as S,
    js as T,
    rn as V,
    vn as a,
    dn as b,
    on as c,
    Ot as d,
    mn as e,
    Re as f,
    cn as g,
    Te as h,
    Et as i,
    Ht as j,
    hn as k,
    un as l,
    Lt as m,
    Ct as n,
    nn as o,
    gs as s,
    ae as u,
    Jt as w,
};
