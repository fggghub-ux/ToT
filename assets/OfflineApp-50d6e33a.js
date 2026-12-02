import { r as x, j as s } from "./vendor-react-95fb27ea.js";
import {
    a7 as J,
    a4 as K,
    cG as _,
    cf as U,
    dq as X,
    $ as Y,
    ac as Z,
    eN as B,
    eh as ss,
} from "./vendor-icons-9b064e5e.js";
import {
    u as es,
    p4 as as,
    c as j,
    l as ts,
    oL as ns,
    oM as is,
} from "./app-8da4ef6d.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const M = (i, l = Date.now()) => {
        const c = Math.max(0, Math.round((l - i) / 6e4));
        if (c < 2) return "刚刚";
        if (c < 60) return `${c} 分钟前`;
        if (c < 24 * 60) return `${Math.round(c / 60)} 小时前`;
        const p = Math.floor(c / 1440);
        return p < 2 ? "昨天" : p < 7 ? `${p} 天前` : p < 14 ? "上周" : "更早";
    },
    q = (i, l) => {
        const c = String(i || "")
            .replace(/<[^>]+>/g, "")
            .replace(/\s+/g, " ")
            .trim();
        return c.length > l ? `…${c.slice(-l)}` : c;
    };
function k({ c: i, size: l = 46 }) {
    return s.jsx("span", {
        className: "ofa-face",
        style: { width: l, height: l },
        children:
            i != null && i.avatar
                ? s.jsx(ts, { src: i.avatar, alt: "" })
                : s.jsx("b", { children: j(i || {}).slice(0, 1) || "·" }),
    });
}
function fs({ onBack: i }) {
    const { state: l, patch: c } = es(),
        [p, C] = x.useState(!1),
        [g, E] = x.useState(""),
        [m, y] = x.useState([]),
        [D, w] = x.useState("continue"),
        [F, $] = x.useState(0),
        O = x.useRef(null),
        h = Date.now(),
        v = l.characters || [],
        T = l.offlineTheaters || [],
        d = x.useMemo(() => {
            const e = new Map();
            for (const a of l.offlineChat || []) {
                if (!(a != null && a.charId) || !String(a.text || "").trim())
                    continue;
                const n = e.get(a.charId);
                (!n || (a.createdAt || 0) > (n.createdAt || 0)) &&
                    e.set(a.charId, a);
            }
            const t = (a) =>
                (l.offlineChat || []).filter(
                    (n) => n.charId === a && !n.theaterId,
                ).length;
            return v
                .filter((a) => e.has(a.id))
                .map((a) => {
                    const n = e.get(a.id),
                        f = n.theaterId
                            ? T.find((r) => r.id === n.theaterId)
                            : null,
                        u = (Array.isArray(n.status) ? n.status : [])
                            .filter(
                                (r) =>
                                    (r == null ? void 0 : r.k) &&
                                    (r == null ? void 0 : r.v) &&
                                    !/时间|日期/.test(r.k),
                            )
                            .slice(0, 3)
                            .map((r) => {
                                const A = String(r.v).trim();
                                return A.length > 18 ? `${A.slice(0, 17)}…` : A;
                            });
                    return {
                        c: a,
                        f: n,
                        th: f,
                        at: n.createdAt || 0,
                        status: u,
                        floors: t(a.id),
                    };
                })
                .sort((a, n) => n.at - a.at);
        }, [l.offlineChat, v, T]),
        o = d.find((e) => !e.th && h - e.at < as) || null,
        z = d.filter((e) => e !== o),
        G = (e) => d.find((t) => t.c.id === e),
        P = new Date(new Date(h).toDateString()).getTime(),
        Q = d.filter((e) => h - e.at < 7 * 864e5).length,
        V = [
            ["今天", z.filter((e) => e.at >= P)],
            ["这周", z.filter((e) => e.at < P && h - e.at < 7 * 864e5)],
            ["更早", z.filter((e) => h - e.at >= 7 * 864e5)],
        ].filter(([, e]) => e.length),
        b = (e, t = "continue") => {
            const [a, ...n] = e;
            a &&
                (n.length &&
                    c((f) => ({
                        characters: (f.characters || []).map((u) =>
                            u.id === a ? { ...u, ...ns(u, "main", n) } : u,
                        ),
                    })),
                is(a, {
                    at: Date.now(),
                    plain: !0,
                    from: "desktop",
                    ...(t !== "continue"
                        ? { entry: t === "theater" ? "theater" : "chapter" }
                        : null),
                }),
                i == null || i(),
                window.dispatchEvent(
                    new CustomEvent("litot:goto-offline", {
                        detail: { charId: a },
                    }),
                ));
        },
        L = v.filter((e) => !g.trim() || j(e).includes(g.trim())),
        N = [];
    for (let e = 0; e < L.length; e += 6) N.push(L.slice(e, e + 6));
    const R = (e) => {
            var t;
            (E(e), $(0), (t = O.current) == null || t.scrollTo({ left: 0 }));
        },
        W = (e) => {
            const t = e.currentTarget,
                a = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
            a !== F && $(a);
        },
        H = (e) =>
            y((t) => {
                const a = t.includes(e) ? t.filter((n) => n !== e) : [...t, e];
                return (
                    a.length > 1 &&
                        w((n) => (n === "continue" ? "chapter" : n)),
                    a
                );
            }),
        S = m.length > 1,
        I = m[0] ? v.find((e) => e.id === m[0]) : null;
    return s.jsxs("div", {
        className: "ofa",
        children: [
            s.jsx("div", {
                className: "ofa-top",
                children: s.jsx("button", {
                    className: "ofa-ib btn-plain",
                    onClick: i,
                    "aria-label": "返回",
                    children: s.jsx(J, { size: 18, weight: "bold" }),
                }),
            }),
            s.jsxs("div", {
                className: "ofa-scroll",
                children: [
                    s.jsxs("div", {
                        className: "ofa-head",
                        children: [
                            s.jsxs("div", {
                                className: "ofa-head-t",
                                children: [
                                    s.jsx("small", {
                                        children: "OFFLINE · FACE TO FACE",
                                    }),
                                    s.jsx("h1", { children: "线下" }),
                                    s.jsx("p", {
                                        children: d.length
                                            ? `见过 ${d.length} 个人 · 这周 ${Q} 场`
                                            : "还没有见过面",
                                    }),
                                ],
                            }),
                            d.length > 0 &&
                                s.jsx("div", {
                                    className: "ofa-stack",
                                    children: d
                                        .slice(0, 4)
                                        .map((e, t) =>
                                            s.jsx(
                                                "span",
                                                {
                                                    style: { zIndex: 4 - t },
                                                    children: s.jsx(k, {
                                                        c: e.c,
                                                        size: 34,
                                                    }),
                                                },
                                                e.c.id,
                                            ),
                                        ),
                                }),
                        ],
                    }),
                    o &&
                        s.jsxs("div", {
                            className: "ofa-live",
                            children: [
                                s.jsxs("div", {
                                    className: "ofa-live-top",
                                    children: [
                                        s.jsx(k, { c: o.c, size: 44 }),
                                        s.jsxs("div", {
                                            className: "ofa-live-name",
                                            children: [
                                                s.jsx("b", {
                                                    children: j(o.c),
                                                }),
                                                s.jsxs("small", {
                                                    children: [
                                                        M(o.at, h),
                                                        " · 第 ",
                                                        o.floors,
                                                        " 层",
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsx("em", { children: "进行中" }),
                                    ],
                                }),
                                o.status.length > 0 &&
                                    s.jsx("div", {
                                        className: "ofa-live-st",
                                        children: o.status.map((e, t) =>
                                            s.jsx("span", { children: e }, t),
                                        ),
                                    }),
                                s.jsx("div", {
                                    className: "ofa-live-ex",
                                    children: q(o.f.text, 80),
                                }),
                                s.jsxs("div", {
                                    className: "ofa-live-bt",
                                    children: [
                                        s.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () => b([o.c.id]),
                                            children: "继续",
                                        }),
                                        s.jsx("button", {
                                            className: "btn-plain g",
                                            onClick: () =>
                                                b([o.c.id], "chapter"),
                                            children: "开新篇章",
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    V.map(([e, t]) =>
                        s.jsxs(
                            "section",
                            {
                                className: "ofa-group",
                                children: [
                                    s.jsxs("div", {
                                        className: "ofa-sec",
                                        children: [
                                            e,
                                            s.jsx("i", { children: t.length }),
                                        ],
                                    }),
                                    t.map((a) =>
                                        s.jsxs(
                                            "button",
                                            {
                                                className: "ofa-card btn-plain",
                                                onClick: () =>
                                                    b(
                                                        [a.c.id],
                                                        a.th
                                                            ? "theater"
                                                            : "continue",
                                                    ),
                                                children: [
                                                    s.jsxs("div", {
                                                        className:
                                                            "ofa-card-top",
                                                        children: [
                                                            s.jsx(k, {
                                                                c: a.c,
                                                                size: 46,
                                                            }),
                                                            s.jsxs("div", {
                                                                className:
                                                                    "ofa-card-name",
                                                                children: [
                                                                    s.jsx("b", {
                                                                        children:
                                                                            j(
                                                                                a.c,
                                                                            ),
                                                                    }),
                                                                    s.jsxs(
                                                                        "small",
                                                                        {
                                                                            children:
                                                                                [
                                                                                    M(
                                                                                        a.at,
                                                                                        h,
                                                                                    ),
                                                                                    a.th
                                                                                        ? ""
                                                                                        : ` · 第 ${a.floors} 层`,
                                                                                ],
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            s.jsx("span", {
                                                                className:
                                                                    "ofa-card-go",
                                                                "aria-hidden":
                                                                    !0,
                                                                children: s.jsx(
                                                                    K,
                                                                    {
                                                                        size: 15,
                                                                        weight: "bold",
                                                                    },
                                                                ),
                                                            }),
                                                        ],
                                                    }),
                                                    (a.th ||
                                                        a.status.length > 0) &&
                                                        s.jsxs("div", {
                                                            className:
                                                                "ofa-card-tags",
                                                            children: [
                                                                a.th &&
                                                                    s.jsxs(
                                                                        "span",
                                                                        {
                                                                            className:
                                                                                "dk",
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        _,
                                                                                        {
                                                                                            size: 11,
                                                                                            weight: "bold",
                                                                                        },
                                                                                    ),
                                                                                    "番外 · ",
                                                                                    a
                                                                                        .th
                                                                                        .title ||
                                                                                        "未命名",
                                                                                ],
                                                                        },
                                                                    ),
                                                                !a.th &&
                                                                    a.status
                                                                        .slice(
                                                                            0,
                                                                            2,
                                                                        )
                                                                        .map(
                                                                            (
                                                                                n,
                                                                                f,
                                                                            ) =>
                                                                                s.jsx(
                                                                                    "span",
                                                                                    {
                                                                                        children:
                                                                                            n,
                                                                                    },
                                                                                    f,
                                                                                ),
                                                                        ),
                                                            ],
                                                        }),
                                                    s.jsx("p", {
                                                        className:
                                                            "ofa-card-ex",
                                                        children: q(
                                                            a.f.text,
                                                            64,
                                                        ),
                                                    }),
                                                ],
                                            },
                                            a.c.id,
                                        ),
                                    ),
                                ],
                            },
                            e,
                        ),
                    ),
                    !d.length &&
                        s.jsx("div", {
                            className: "ofa-empty",
                            children:
                                "还没有线下。点下面「和谁见面」开始第一场。",
                        }),
                ],
            }),
            s.jsxs("div", {
                className: "ofa-dock",
                children: [
                    s.jsx("i", {
                        className: "ofa-dock-glass",
                        "aria-hidden": !0,
                    }),
                    s.jsxs("button", {
                        className: "ofa-fab btn-plain",
                        onClick: () => {
                            (y([]), E(""), $(0), w("continue"), C(!0));
                        },
                        children: [
                            s.jsx(U, { size: 17, weight: "bold" }),
                            "和谁见面",
                        ],
                    }),
                ],
            }),
            p &&
                s.jsx("div", {
                    className: "ofa-mask",
                    onClick: () => C(!1),
                    children: s.jsxs("div", {
                        className: "ofa-sheet",
                        onClick: (e) => e.stopPropagation(),
                        children: [
                            s.jsx("div", { className: "ofa-grab" }),
                            s.jsxs("div", {
                                className: "ofa-sheet-hd",
                                children: [
                                    s.jsx("button", {
                                        className: "btn-plain",
                                        onClick: () => C(!1),
                                        children: "取消",
                                    }),
                                    s.jsx("b", { children: "和谁见面" }),
                                    s.jsx("button", {
                                        className: "btn-plain ofa-ok",
                                        disabled: !m.length,
                                        onClick: () => b(m, D),
                                        children: S
                                            ? `进入 · ${m.length} 人`
                                            : "进入",
                                    }),
                                ],
                            }),
                            s.jsxs("label", {
                                className: "ofa-search",
                                children: [
                                    s.jsx(X, { size: 16 }),
                                    s.jsx("input", {
                                        value: g,
                                        onChange: (e) => R(e.target.value),
                                        placeholder: "搜索联系人",
                                    }),
                                    g &&
                                        s.jsx("button", {
                                            className: "btn-plain",
                                            onClick: () => R(""),
                                            "aria-label": "清除",
                                            children: s.jsx(Y, {
                                                size: 11,
                                                weight: "bold",
                                            }),
                                        }),
                                ],
                            }),
                            s.jsxs("div", {
                                className: "ofa-pickbox",
                                children: [
                                    N.length
                                        ? s.jsx("div", {
                                              className: "ofa-pager",
                                              ref: O,
                                              onScroll: W,
                                              children: N.map((e, t) =>
                                                  s.jsx(
                                                      "div",
                                                      {
                                                          className: "ofa-pick",
                                                          children: e.map(
                                                              (a) => {
                                                                  const n = G(
                                                                          a.id,
                                                                      ),
                                                                      f =
                                                                          m.includes(
                                                                              a.id,
                                                                          );
                                                                  return s.jsxs(
                                                                      "button",
                                                                      {
                                                                          className: `btn-plain ${f ? "on" : ""}`,
                                                                          onClick:
                                                                              () =>
                                                                                  H(
                                                                                      a.id,
                                                                                  ),
                                                                          children:
                                                                              [
                                                                                  s.jsxs(
                                                                                      "span",
                                                                                      {
                                                                                          className:
                                                                                              "ofa-pick-av",
                                                                                          children:
                                                                                              [
                                                                                                  s.jsx(
                                                                                                      k,
                                                                                                      {
                                                                                                          c: a,
                                                                                                          size: 56,
                                                                                                      },
                                                                                                  ),
                                                                                                  f &&
                                                                                                      s.jsx(
                                                                                                          "i",
                                                                                                          {
                                                                                                              children:
                                                                                                                  s.jsx(
                                                                                                                      Z,
                                                                                                                      {
                                                                                                                          size: 11,
                                                                                                                          weight: "bold",
                                                                                                                      },
                                                                                                                  ),
                                                                                                          },
                                                                                                      ),
                                                                                              ],
                                                                                      },
                                                                                  ),
                                                                                  s.jsx(
                                                                                      "span",
                                                                                      {
                                                                                          children:
                                                                                              j(
                                                                                                  a,
                                                                                              ),
                                                                                      },
                                                                                  ),
                                                                                  s.jsx(
                                                                                      "small",
                                                                                      {
                                                                                          children:
                                                                                              n
                                                                                                  ? n ===
                                                                                                    o
                                                                                                      ? "进行中"
                                                                                                      : M(
                                                                                                            n.at,
                                                                                                            h,
                                                                                                        )
                                                                                                  : "没见过",
                                                                                      },
                                                                                  ),
                                                                              ],
                                                                      },
                                                                      a.id,
                                                                  );
                                                              },
                                                          ),
                                                      },
                                                      t,
                                                  ),
                                              ),
                                          })
                                        : s.jsxs("div", {
                                              className: "ofa-pick-none",
                                              children: [
                                                  "没有找到「",
                                                  g.trim(),
                                                  "」",
                                              ],
                                          }),
                                    N.length > 1 &&
                                        s.jsx("div", {
                                            className: "ofa-dots",
                                            children: N.map((e, t) =>
                                                s.jsx(
                                                    "i",
                                                    {
                                                        className:
                                                            t === F ? "on" : "",
                                                    },
                                                    t,
                                                ),
                                            ),
                                        }),
                                ],
                            }),
                            s.jsx("div", {
                                className: "ofa-modes",
                                children: [
                                    ...(S
                                        ? []
                                        : [
                                              [
                                                  "continue",
                                                  s.jsx(B, { size: 16 }, "i"),
                                                  "接着上一场",
                                                  I
                                                      ? `从${j(I)}上一段线下停下的地方继续`
                                                      : "从上一段线下停下的地方继续",
                                              ],
                                          ]),
                                    [
                                        "chapter",
                                        s.jsx(ss, { size: 16 }, "i"),
                                        "开新篇章",
                                        S
                                            ? `几个人一起，新的时间和地点（写在${j(I)}的线下里）`
                                            : "新的时间和地点，主线记忆照旧",
                                    ],
                                    [
                                        "theater",
                                        s.jsx(_, { size: 16 }, "i"),
                                        "番外剧场",
                                        "独立的一条线，不写回主线",
                                    ],
                                ].map(([e, t, a, n]) =>
                                    s.jsxs(
                                        "button",
                                        {
                                            className: `btn-plain ${D === e ? "on" : ""}`,
                                            onClick: () => w(e),
                                            children: [
                                                s.jsx("span", {
                                                    className: "c",
                                                    children: t,
                                                }),
                                                s.jsxs("span", {
                                                    children: [
                                                        s.jsx("b", {
                                                            children: a,
                                                        }),
                                                        s.jsx("small", {
                                                            children: n,
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        },
                                        e,
                                    ),
                                ),
                            }),
                        ],
                    }),
                }),
        ],
    });
}
export { fs as default };
