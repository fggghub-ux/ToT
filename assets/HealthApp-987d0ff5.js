import { r as w, j as s } from "./vendor-react-95fb27ea.js";
import {
    u as ys,
    a as X,
    r as ts,
    t as gs,
    v as J,
    w as U,
    x as js,
    H as M,
    l as Y,
    c as B,
    y as C,
    z as ws,
    B as q,
    D as fs,
    S as Cs,
    E as T,
    F as ps,
    J as ks,
    K as G,
    L as is,
    M as Ss,
    N as $s,
    O as As,
    Q as Ds,
    R as zs,
    U as Ms,
    V as Os,
    W as Ls,
    X as Ts,
    Y as Hs,
    Z as _s,
    _ as Ps,
    $ as Ws,
    a0 as Fs,
    a1 as Es,
    a2 as Rs,
    a3 as Bs,
    a4 as Us,
    a5 as Ys,
} from "./app-8da4ef6d.js";
import {
    b as E,
    c as S,
    b0 as rs,
    bg as hs,
    aO as K,
    S as Is,
    c_ as Z,
    b5 as us,
    c$ as Vs,
    a as ss,
    d0 as Ks,
    d1 as Js,
    d2 as qs,
    d3 as Qs,
    d4 as Xs,
    d5 as Gs,
    P as Zs,
    N as se,
    Y as ee,
} from "./vendor-icons-9b064e5e.js";
import "./vendor-eedc30bc.js";
import "./vendor-motion-cedbdf27.js";
import "./vendor-leaflet-2a0c090c.js";
const Ns = {
        activity: Ks,
        heart: us,
        sleep: Js,
        cycle: qs,
        resp: Qs,
        body: Xs,
        nutrition: Gs,
        vitals: Z,
    },
    ae = [
        "steps",
        "sleep_hours",
        "heart_rate",
        "resting_hr",
        "active_kcal",
        "exercise_min",
        "weight_kg",
    ],
    es = ["日", "一", "二", "三", "四", "五", "六"],
    Q = (a, i) => {
        var r;
        return i == null
            ? "—"
            : Number(i).toLocaleString("zh-CN", {
                  maximumFractionDigits:
                      ((r = M[a]) == null ? void 0 : r.digits) ?? 0,
                  minimumFractionDigits: 0,
              });
    },
    $ = (a) => {
        const i = C();
        if (a === i) return "今天";
        if (a === C(Date.now() - 864e5)) return "昨天";
        const r = new Date(T(a));
        return `${r.getMonth() + 1}月${r.getDate()}日`;
    };
function as({ cat: a, label: i }) {
    const r = js(a),
        m = Ns[a] || Z;
    return s.jsxs("span", {
        className: `hk-cat ${a === "cycle" ? "is-cycle" : ""}`,
        children: [s.jsx(m, { size: 15, strokeWidth: 2.4 }), i || r.label],
    });
}
function ne({ data: a }) {
    const i = a.map((m) => m.v || 0),
        r = Math.max(1, ...i);
    return s.jsx("svg", {
        className: "hk-mini",
        viewBox: "0 0 70 34",
        "aria-hidden": "true",
        children: a.map((m, t) => {
            const l = m.v ? Math.max(3, (m.v / r) * 30) : 2;
            return s.jsx(
                "rect",
                {
                    x: t * 10 + 1,
                    y: 34 - l,
                    width: "6",
                    height: l,
                    rx: "2",
                    fill: t === a.length - 1 ? "#1c1c1e" : "#d1d1d6",
                },
                m.key,
            );
        }),
    });
}
function ds({ health: a, metric: i, onOpen: r }) {
    const m = M[i],
        t = U(a, i);
    if (!t) return null;
    const l = m.agg === "max";
    return s.jsxs("button", {
        className: "hk-card btn-plain",
        onClick: r,
        children: [
            s.jsxs("div", {
                className: "hk-card-top",
                children: [
                    s.jsx(as, { cat: m.cat, label: m.label }),
                    s.jsxs("span", {
                        className: "hk-card-when",
                        children: [
                            $(t.key),
                            s.jsx(S, { size: 14, strokeWidth: 2.6 }),
                        ],
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "hk-card-body",
                children: [
                    s.jsxs("div", {
                        className: "hk-val",
                        children: [
                            s.jsx("b", { children: Q(i, t.v) }),
                            s.jsx("span", { children: m.unit }),
                        ],
                    }),
                    l && s.jsx(ne, { data: ps(a, i, 7) }),
                ],
            }),
        ],
    });
}
function le({ cycle: a, onOpen: i }) {
    const r = ks(a),
        m = [];
    for (let t = -3; t <= 3; t++) {
        const l = C(Date.now() + t * 864e5);
        m.push({ key: l, mark: G(a, l), today: t === 0 });
    }
    return s.jsxs("button", {
        className: "hk-card btn-plain",
        onClick: i,
        children: [
            s.jsxs("div", {
                className: "hk-card-top",
                children: [
                    s.jsx(as, { cat: "cycle" }),
                    s.jsxs("span", {
                        className: "hk-card-when",
                        children: [
                            r.last ? $(r.last.end) : "未记录",
                            s.jsx(S, { size: 14, strokeWidth: 2.6 }),
                        ],
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "hk-card-body",
                children: [
                    s.jsx("div", {
                        className: "hk-val",
                        children: r.last
                            ? r.inPeriod
                                ? s.jsxs(s.Fragment, {
                                      children: [
                                          s.jsx("span", { children: "经期：" }),
                                          s.jsxs("b", {
                                              children: [
                                                  "第 ",
                                                  r.dayOfPeriod,
                                                  " 天",
                                              ],
                                          }),
                                          r.open &&
                                              r.daysLeft > 0 &&
                                              s.jsxs("span", {
                                                  children: [
                                                      "· 预计还有 ",
                                                      r.daysLeft,
                                                      " 天",
                                                  ],
                                              }),
                                      ],
                                  })
                                : r.late
                                  ? s.jsxs(s.Fragment, {
                                        children: [
                                            s.jsx("span", {
                                                children: "预计经期已过",
                                            }),
                                            s.jsx("b", { children: r.late }),
                                            s.jsx("span", { children: "天" }),
                                        ],
                                    })
                                  : s.jsxs(s.Fragment, {
                                        children: [
                                            s.jsx("span", {
                                                children: "预计经期",
                                            }),
                                            s.jsx("b", {
                                                children: r.daysUntil,
                                            }),
                                            s.jsx("span", { children: "天后" }),
                                        ],
                                    })
                            : s.jsx(s.Fragment, {
                                  children: s.jsx("b", {
                                      className: "sm",
                                      children: "开始记录",
                                  }),
                              }),
                    }),
                    s.jsx("div", {
                        className: "hk-dots",
                        children: m.map((t) =>
                            s.jsx(
                                "i",
                                {
                                    className: `${t.mark} ${t.today ? "today" : ""}`,
                                },
                                t.key,
                            ),
                        ),
                    }),
                ],
            }),
        ],
    });
}
function ce({ data: a, unit: i }) {
    const r = a.map((n) => n.v || 0),
        m = Math.max(1, ...r),
        t =
            Math.ceil(m / (m > 1e3 ? 1e3 : m > 100 ? 100 : 10)) *
            (m > 1e3 ? 1e3 : m > 100 ? 100 : 10),
        l = 320,
        d = 180,
        N = 40,
        c = (l - N) / a.length,
        x = Math.min(28, Math.max(4, c - 4));
    return s.jsxs("svg", {
        className: "hk-chart",
        viewBox: `0 -12 ${l} ${d + 34}`,
        children: [
            [0, 0.5, 1].map((n) =>
                s.jsxs(
                    "g",
                    {
                        children: [
                            s.jsx("line", {
                                x1: "0",
                                x2: l - N,
                                y1: d - n * d,
                                y2: d - n * d,
                                stroke: "#e5e5e5",
                                strokeWidth: "1",
                                strokeDasharray: n ? "3 3" : "",
                            }),
                            s.jsx("text", {
                                x: l - N + 4,
                                y: d - n * d + 4,
                                fontSize: "10",
                                fill: "#8e8e93",
                                children: Math.round(t * n).toLocaleString(),
                            }),
                        ],
                    },
                    n,
                ),
            ),
            a.map((n, h) => {
                const j = n.v ? Math.max(2, (n.v / t) * d) : 0,
                    p = h * c + (c - x) / 2,
                    k =
                        a.length <= 7
                            ? es[new Date(T(n.key)).getDay()]
                            : h % 7 === 0
                              ? String(new Date(T(n.key)).getDate())
                              : "";
                return s.jsxs(
                    "g",
                    {
                        children: [
                            j > 0 &&
                                s.jsx("rect", {
                                    x: p,
                                    y: d - j,
                                    width: x,
                                    height: j,
                                    rx: Math.min(5, x / 2),
                                    fill:
                                        h === a.length - 1
                                            ? "#1c1c1e"
                                            : "#8e8e93",
                                }),
                            s.jsx("text", {
                                x: p + x / 2,
                                y: d + 16,
                                fontSize: "10",
                                fill: "#8e8e93",
                                textAnchor: "middle",
                                children: k,
                            }),
                        ],
                    },
                    n.key,
                );
            }),
            s.jsx("title", { children: i }),
        ],
    });
}
const te = [
    "steps",
    "distance_km",
    "active_kcal",
    "exercise_min",
    "flights",
    "water_ml",
];
function ie({ hours: a }) {
    const t = 11.666666666666666,
        l = Math.max(3, t - 3),
        d = Math.max(1, ...(a || [])),
        N = d > 1e3 ? 1e3 : d > 100 ? 100 : 10,
        c = Math.ceil(d / N) * N,
        x = new Date().getHours();
    return s.jsxs("svg", {
        className: "hk-chart",
        viewBox: `0 -12 320 ${150 + 34}`,
        children: [
            [0, 0.5, 1].map((n) =>
                s.jsxs(
                    "g",
                    {
                        children: [
                            s.jsx("line", {
                                x1: "0",
                                x2: 320 - 40,
                                y1: 150 - n * 150,
                                y2: 150 - n * 150,
                                stroke: "#e5e5e5",
                                strokeWidth: "1",
                                strokeDasharray: n ? "3 3" : "",
                            }),
                            s.jsx("text", {
                                x: 320 - 40 + 4,
                                y: 150 - n * 150 + 4,
                                fontSize: "10",
                                fill: "#8e8e93",
                                children: Math.round(c * n).toLocaleString(),
                            }),
                        ],
                    },
                    n,
                ),
            ),
            Array.from({ length: 24 }, (n, h) => {
                const j = (a == null ? void 0 : a[h]) || 0,
                    p = j ? Math.max(2, (j / c) * 150) : 0,
                    k = h * t + (t - l) / 2;
                return s.jsxs(
                    "g",
                    {
                        children: [
                            p > 0 &&
                                s.jsx("rect", {
                                    x: k,
                                    y: 150 - p,
                                    width: l,
                                    height: p,
                                    rx: Math.min(2.5, l / 2),
                                    fill: h === x ? "#1c1c1e" : "#8e8e93",
                                }),
                            h % 6 === 0 &&
                                s.jsx("text", {
                                    x: k,
                                    y: 150 + 16,
                                    fontSize: "10",
                                    fill: "#8e8e93",
                                    children: `${h} 时`,
                                }),
                        ],
                    },
                    h,
                );
            }),
        ],
    });
}
function re({ health: a, metric: i, onBack: r, onAdd: m }) {
    var j, p, k, A;
    const t = M[i],
        [l, d] = w.useState("W"),
        c = ps(a, i, l === "D" ? 1 : l === "W" ? 7 : 30),
        x = c.filter((v) => v.v != null),
        n = x.length ? x.reduce((v, f) => v + f.v, 0) / x.length : null,
        h =
            t.agg === "max" && l === "D"
                ? (j = c[0]) == null
                    ? void 0
                    : j.v
                : n;
    return s.jsxs("div", {
        className: "hk-page",
        children: [
            s.jsxs("div", {
                className: "hk-nav",
                children: [
                    s.jsx("button", {
                        className: "hk-back btn-plain",
                        "aria-label": "返回",
                        onClick: r,
                        children: s.jsx(E, { size: 22, strokeWidth: 2.4 }),
                    }),
                    s.jsx("b", {
                        className: "hk-nav-title",
                        children: t.label,
                    }),
                    s.jsx("button", {
                        className: "hk-navbtn btn-plain",
                        onClick: m,
                        "aria-label": "添加数据",
                        children: s.jsx(Zs, { size: 20, strokeWidth: 2.4 }),
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "hk-scroll",
                children: [
                    s.jsx("div", {
                        className: "hk-seg",
                        children: [
                            ["D", "日"],
                            ["W", "周"],
                            ["M", "月"],
                        ].map(([v, f]) =>
                            s.jsx(
                                "button",
                                {
                                    className: l === v ? "on" : "",
                                    onClick: () => d(v),
                                    children: f,
                                },
                                v,
                            ),
                        ),
                    }),
                    s.jsxs("div", {
                        className: "hk-detail-head",
                        children: [
                            s.jsx("small", {
                                children:
                                    l === "D"
                                        ? t.agg === "max"
                                            ? "总计"
                                            : "最新"
                                        : "日均",
                            }),
                            s.jsxs("div", {
                                className: "hk-val big",
                                children: [
                                    s.jsx("b", { children: Q(i, h) }),
                                    s.jsx("span", { children: t.unit }),
                                ],
                            }),
                            s.jsx("small", {
                                children:
                                    l === "D"
                                        ? $(c[0].key)
                                        : `${$(c[0].key)} – ${$(c[c.length - 1].key)}`,
                            }),
                        ],
                    }),
                    l === "D"
                        ? (A =
                              (k =
                                  (p = a.days) == null
                                      ? void 0
                                      : p[c[0].key]) == null
                                  ? void 0
                                  : k._hourly) != null && A[i]
                            ? s.jsx("div", {
                                  className: "hk-chartbox",
                                  children: s.jsx(ie, {
                                      hours: a.days[c[0].key]._hourly[i],
                                  }),
                              })
                            : s.jsx("div", {
                                  className: "hk-chartbox hk-chart-empty",
                                  children: te.includes(i)
                                      ? "按小时的分布要用 iOS App 版同步后才有"
                                      : "这一项按天记录，看「周」「月」的变化更直观",
                              })
                        : s.jsx("div", {
                              className: "hk-chartbox",
                              children: s.jsx(ce, { data: c, unit: t.unit }),
                          }),
                    s.jsxs("div", {
                        className: "hk-group",
                        children: [
                            x
                                .slice()
                                .reverse()
                                .slice(0, 10)
                                .map((v) => {
                                    var f, D, _;
                                    return s.jsxs(
                                        "div",
                                        {
                                            className: "hk-row",
                                            children: [
                                                s.jsx("span", {
                                                    children: $(v.key),
                                                }),
                                                s.jsxs("span", {
                                                    className: "hk-row-r",
                                                    children: [
                                                        Q(i, v.v),
                                                        " ",
                                                        t.unit,
                                                        ((_ =
                                                            (D =
                                                                (f = a.days) ==
                                                                null
                                                                    ? void 0
                                                                    : f[
                                                                          v.key
                                                                      ]) == null
                                                                ? void 0
                                                                : D._src) ==
                                                        null
                                                            ? void 0
                                                            : _[i]) === "manual"
                                                            ? s.jsx("em", {
                                                                  children:
                                                                      "手动",
                                                              })
                                                            : s.jsx("em", {
                                                                  children:
                                                                      J() ===
                                                                      "android"
                                                                          ? "手机"
                                                                          : "iPhone",
                                                              }),
                                                    ],
                                                }),
                                            ],
                                        },
                                        v.key,
                                    );
                                }),
                            !x.length &&
                                s.jsx("div", {
                                    className: "hk-row muted",
                                    children: "这段时间还没有数据",
                                }),
                        ],
                    }),
                    s.jsxs("p", {
                        className: "hk-about",
                        children: [
                            s.jsxs("b", { children: ["关于", t.label] }),
                            "数据来自",
                            J() === "android"
                                ? "手机的 Health Connect（App 版直接读取）"
                                : "你的 iPhone 健康（App 版直接读取，网页版通过快捷指令同步）",
                            "或你在这里手动添加的记录。共享给 TA 的话，TA 会知道最近的数值 —— 只是知道，不会替你下结论。",
                        ],
                    }),
                ],
            }),
        ],
    });
}
const os = (a) => a.slice(0, 7),
    xs = (a, i) => {
        const [r, m] = a.split("-").map(Number),
            t = new Date(r, m - 1 + i, 1);
        return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}`;
    },
    bs = (a, i, r) =>
        `${a}-${String(i).padStart(2, "0")}-${String(r).padStart(2, "0")}`;
function he({
    cycle: a,
    ym: i,
    sel: r,
    onSel: m,
    onPrev: t,
    onNext: l,
    onYear: d,
}) {
    const [N, c] = i.split("-").map(Number),
        x = new Date(N, c - 1, 1).getDay(),
        n = new Date(N, c, 0).getDate(),
        h = C();
    return s.jsxs("div", {
        className: "hk-mcard",
        children: [
            s.jsxs("div", {
                className: "hk-mhead",
                children: [
                    s.jsxs("button", {
                        className: "hk-mttl btn-plain",
                        onClick: d,
                        children: [
                            s.jsxs("b", { children: [N, "年", c, "月"] }),
                            s.jsx("svg", {
                                width: "10",
                                height: "6",
                                viewBox: "0 0 10 6",
                                "aria-hidden": "true",
                                children: s.jsx("path", {
                                    d: "M1 1l4 4 4-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "1.6",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                }),
                            }),
                        ],
                    }),
                    s.jsxs("span", {
                        className: "hk-mnav",
                        children: [
                            s.jsx("button", {
                                className: "btn-plain",
                                "aria-label": "上个月",
                                onClick: t,
                                children: s.jsx(E, {
                                    size: 15,
                                    strokeWidth: 2.4,
                                }),
                            }),
                            s.jsx("button", {
                                className: "btn-plain",
                                "aria-label": "下个月",
                                onClick: l,
                                children: s.jsx(S, {
                                    size: 15,
                                    strokeWidth: 2.4,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            s.jsx("div", {
                className: "hk-mweek",
                children: es.map((j) => s.jsx("span", { children: j }, j)),
            }),
            s.jsxs("div", {
                className: "hk-mgrid",
                children: [
                    Array.from({ length: x }, (j, p) =>
                        s.jsx("span", {}, `b${p}`),
                    ),
                    Array.from({ length: n }, (j, p) => {
                        const k = bs(N, c, p + 1);
                        return s.jsx(
                            "button",
                            {
                                className: `hk-md btn-plain ${r === k ? "sel" : ""} ${k === h ? "today" : ""}`,
                                onClick: () => m(k),
                                children: s.jsx("i", {
                                    className: G(a, k),
                                    children: p + 1,
                                }),
                            },
                            k,
                        );
                    }),
                ],
            }),
        ],
    });
}
function de({ cycle: a, year: i, cur: r, onPick: m }) {
    const t = C();
    return s.jsxs("div", {
        className: "hk-mcard",
        children: [
            s.jsxs("div", {
                className: "hk-mhead",
                children: [
                    s.jsx("span", {
                        className: "hk-mttl",
                        children: s.jsxs("b", { children: [i, "年"] }),
                    }),
                    s.jsx("span", {
                        className: "hk-yhint",
                        children: "选择月份",
                    }),
                ],
            }),
            s.jsx("div", {
                className: "hk-years",
                children: Array.from({ length: 12 }, (l, d) => {
                    const N = d + 1,
                        c = new Date(i, d, 1).getDay(),
                        x = new Date(i, N, 0).getDate(),
                        n = `${i}-${String(N).padStart(2, "0")}`;
                    return s.jsxs(
                        "button",
                        {
                            className: `hk-ymini btn-plain ${n === r ? "cur" : ""}`,
                            onClick: () => m(n),
                            children: [
                                s.jsxs("b", { children: [N, "月"] }),
                                s.jsxs("span", {
                                    className: "g",
                                    children: [
                                        Array.from({ length: c }, (h, j) =>
                                            s.jsx("span", {}, `b${j}`),
                                        ),
                                        Array.from({ length: x }, (h, j) => {
                                            const p = bs(i, N, j + 1);
                                            return s.jsx(
                                                "span",
                                                {
                                                    className:
                                                        p === t
                                                            ? "today"
                                                            : G(a, p),
                                                    children: s.jsx("i", {}),
                                                },
                                                p,
                                            );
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
    });
}
function oe({
    seg: a,
    open: i,
    onClose: r,
    onSave: m,
    onReopen: t,
    onDelete: l,
}) {
    const [d, N] = w.useState(""),
        [c, x] = w.useState(""),
        [n, h] = w.useState(!1);
    w.useEffect(() => {
        a && (N(a.start), x(a.end), h(!1));
    }, [a == null ? void 0 : a.start, a == null ? void 0 : a.end]);
    const j = d && c && c >= d ? Math.round((T(c) - T(d)) / 864e5) + 1 : 0,
        p = (k) => {
            if (!k) return "—";
            const A = new Date(T(k));
            return `${A.getMonth() + 1}月${A.getDate()}日 周${es[A.getDay()]}`;
        };
    return s.jsx(Bs, {
        open: i,
        onClose: r,
        noHead: !0,
        fill: !0,
        maxWidth: 340,
        children:
            a &&
            s.jsxs("div", {
                className: "hk-pd",
                children: [
                    s.jsx("button", {
                        className: "hk-pd-x btn-plain",
                        "aria-label": "关闭",
                        onClick: r,
                        children: s.jsx(ss, { size: 13 }),
                    }),
                    s.jsxs("div", {
                        className: "hk-pd-body",
                        children: [
                            s.jsx("div", {
                                className: "hk-pd-en",
                                children: "PERIOD",
                            }),
                            s.jsxs("div", {
                                className: "hk-pd-num",
                                children: [
                                    j || "—",
                                    s.jsx("small", { children: "天" }),
                                ],
                            }),
                            s.jsx("b", {
                                className: "hk-pd-title",
                                children: a.closed
                                    ? "这次经期"
                                    : "这次经期 · 进行中",
                            }),
                            s.jsxs("label", {
                                className: "hk-pd-date",
                                children: [
                                    s.jsx("span", { children: "开始" }),
                                    s.jsx("b", { children: p(d) }),
                                    s.jsx("input", {
                                        type: "date",
                                        value: d,
                                        max: c || void 0,
                                        onChange: (k) =>
                                            k.target.value && N(k.target.value),
                                    }),
                                ],
                            }),
                            s.jsxs("label", {
                                className: "hk-pd-date",
                                children: [
                                    s.jsx("span", { children: "结束" }),
                                    s.jsx("b", { children: p(c) }),
                                    s.jsx("input", {
                                        type: "date",
                                        value: c,
                                        min: d || void 0,
                                        onChange: (k) =>
                                            k.target.value && x(k.target.value),
                                    }),
                                ],
                            }),
                            c < d &&
                                s.jsx("p", {
                                    className: "hk-pd-err",
                                    children: "结束日期不能早于开始日期。",
                                }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "hk-pd-act",
                        children: [
                            s.jsx("button", {
                                className: "hk-pd-primary btn-plain",
                                disabled: !j,
                                onClick: () => m(d, c),
                                children: "保存",
                            }),
                            a.closed &&
                                s.jsx("button", {
                                    className: "hk-pd-text btn-plain",
                                    onClick: t,
                                    children: "恢复为进行中",
                                }),
                            s.jsx("button", {
                                className: "hk-pd-text danger btn-plain",
                                onClick: () => (n ? l() : h(!0)),
                                children: n ? "再点一次删除" : "删除这次记录",
                            }),
                        ],
                    }),
                ],
            }),
    });
}
function xe({
    health: a,
    onBack: i,
    onLog: r,
    chars: m = [],
    onDropNote: t,
    onEnd: l,
    onEditPeriod: d,
    onReopen: N,
    onDeletePeriod: c,
}) {
    var H;
    const x = a.cycle,
        n = ks(x),
        [h, j] = w.useState(C()),
        [p, k] = w.useState(os(C())),
        [A, v] = w.useState(!1),
        [f, D] = w.useState(null),
        _ = w.useMemo(
            () =>
                Ps(x.logs || {}, x.ends || {})
                    .slice()
                    .reverse(),
            [x.logs, x.ends],
        ),
        y = ((H = x.logs) == null ? void 0 : H[h]) || {},
        P = (b) => {
            const z = new Date(T(b.start)),
                O = new Date(T(b.end));
            return `${z.getMonth() + 1}月${z.getDate()}日 – ${O.getMonth() + 1}月${O.getDate()}日`;
        },
        I = (b) => Math.round((T(b.end) - T(b.start)) / 864e5) + 1;
    return s.jsxs("div", {
        className: "hk-page",
        children: [
            s.jsxs("div", {
                className: "hk-nav",
                children: [
                    s.jsx("button", {
                        className: "hk-back btn-plain",
                        "aria-label": "返回",
                        onClick: i,
                        children: s.jsx(E, { size: 22, strokeWidth: 2.4 }),
                    }),
                    s.jsx("b", {
                        className: "hk-nav-title",
                        children: "周期跟踪",
                    }),
                    s.jsx("button", {
                        className: "hk-today btn-plain",
                        onClick: () => {
                            (v(!1), k(os(C())), j(C()));
                        },
                        children: "今天",
                    }),
                ],
            }),
            s.jsxs("div", {
                className: "hk-scroll",
                children: [
                    A
                        ? s.jsx(de, {
                              cycle: x,
                              year: Number(p.slice(0, 4)),
                              cur: p,
                              onPick: (b) => {
                                  (k(b), v(!1));
                              },
                          })
                        : s.jsx(he, {
                              cycle: x,
                              ym: p,
                              sel: h,
                              onSel: j,
                              onPrev: () => k((b) => xs(b, -1)),
                              onNext: () => k((b) => xs(b, 1)),
                              onYear: () => v(!0),
                          }),
                    s.jsxs("div", {
                        className: "hk-cyc-legend",
                        children: [
                            s.jsxs("span", {
                                children: [
                                    s.jsx("i", { className: "period" }),
                                    "经期",
                                ],
                            }),
                            n.open &&
                                s.jsxs("span", {
                                    children: [
                                        s.jsx("i", { className: "ongoing" }),
                                        "推算",
                                    ],
                                }),
                            s.jsxs("span", {
                                children: [
                                    s.jsx("i", { className: "predicted" }),
                                    "预测经期",
                                ],
                            }),
                            s.jsxs("span", {
                                children: [
                                    s.jsx("i", { className: "fertile" }),
                                    "预测易孕期",
                                ],
                            }),
                        ],
                    }),
                    s.jsx("button", {
                        className: "hk-pill btn-plain",
                        onClick: () => r(h),
                        children: "添加时段",
                    }),
                    n.open &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("div", {
                                    className: "hk-sect",
                                    children: "本次经期",
                                }),
                                s.jsxs("div", {
                                    className: "hk-group",
                                    children: [
                                        s.jsxs("div", {
                                            className: "hk-row",
                                            children: [
                                                s.jsx("span", {
                                                    children: "开始",
                                                }),
                                                s.jsx("span", {
                                                    className: "hk-row-r",
                                                    children: $(n.open.start),
                                                }),
                                            ],
                                        }),
                                        s.jsxs("div", {
                                            className: "hk-row",
                                            children: [
                                                s.jsx("span", {
                                                    children: "当前",
                                                }),
                                                s.jsxs("span", {
                                                    className: "hk-row-r",
                                                    children: [
                                                        "第 ",
                                                        n.dayOfPeriod,
                                                        " 天",
                                                        n.daysLeft > 0
                                                            ? ` · 预计还有 ${n.daysLeft} 天`
                                                            : "",
                                                    ],
                                                }),
                                            ],
                                        }),
                                        s.jsxs("button", {
                                            className:
                                                "hk-row btn-plain hk-row-act",
                                            onClick: () =>
                                                l(
                                                    h < C() && h >= n.open.start
                                                        ? h
                                                        : C(),
                                                ),
                                            children: [
                                                s.jsx("span", {
                                                    children:
                                                        h < C() &&
                                                        h >= n.open.start
                                                            ? `经期在${$(h)}结束`
                                                            : "经期已结束",
                                                }),
                                                s.jsx(S, { size: 15 }),
                                            ],
                                        }),
                                    ],
                                }),
                                s.jsx("p", {
                                    className: "hk-about",
                                    children:
                                        "记录第一天后，之后的日子会按平均经期长度自动推算并显示为经期，直到你标记结束。也可以在结束后的第一天记录流量「无」。选中前面的某一天再点，可把结束日设为那一天。",
                                }),
                            ],
                        }),
                    _.length > 0 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("div", {
                                    className: "hk-sect",
                                    children: "经期记录",
                                }),
                                s.jsx("div", {
                                    className: "hk-group",
                                    children: _.slice(0, 12).map((b) => {
                                        var z;
                                        return s.jsxs(
                                            "button",
                                            {
                                                className: "hk-row btn-plain",
                                                onClick: () => D(b),
                                                children: [
                                                    s.jsx("span", {
                                                        children: P(b),
                                                    }),
                                                    s.jsxs("span", {
                                                        className: "hk-row-r",
                                                        children: [
                                                            !b.closed &&
                                                            ((z = n.open) ==
                                                            null
                                                                ? void 0
                                                                : z.start) ===
                                                                b.start
                                                                ? s.jsx("em", {
                                                                      children:
                                                                          "进行中",
                                                                  })
                                                                : `${I(b)} 天`,
                                                            s.jsx(S, {
                                                                size: 15,
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            },
                                            b.start,
                                        );
                                    }),
                                }),
                                s.jsx("p", {
                                    className: "hk-about",
                                    children:
                                        "点一次记录可以修改开始和结束日期；提前标记了结束，可以恢复为进行中。",
                                }),
                            ],
                        }),
                    s.jsx("div", { className: "hk-sect", children: $(h) }),
                    s.jsxs("div", {
                        className: "hk-group",
                        children: [
                            s.jsxs("button", {
                                className: "hk-row btn-plain",
                                onClick: () => r(h),
                                children: [
                                    s.jsx("span", { children: "月经流量" }),
                                    s.jsxs("span", {
                                        className: "hk-row-r",
                                        children: [
                                            y.flow && y.flow !== "none"
                                                ? Ws[y.flow]
                                                : "未记录",
                                            s.jsx(S, { size: 15 }),
                                        ],
                                    }),
                                ],
                            }),
                            s.jsxs("button", {
                                className: "hk-row btn-plain",
                                onClick: () => r(h),
                                children: [
                                    s.jsx("span", { children: "症状" }),
                                    s.jsxs("span", {
                                        className: "hk-row-r",
                                        children: [
                                            (y.symptoms || []).length
                                                ? y.symptoms.join("、")
                                                : "未记录",
                                            s.jsx(S, { size: 15 }),
                                        ],
                                    }),
                                ],
                            }),
                            (y.by || y.src) &&
                            ((y.flow && y.flow !== "none") ||
                                (y.symptoms || []).length)
                                ? s.jsxs("div", {
                                      className: "hk-row",
                                      children: [
                                          s.jsx("span", {
                                              children: "记录来源",
                                          }),
                                          s.jsx("span", {
                                              className: "hk-row-r",
                                              children:
                                                  y.src === "ios"
                                                      ? "iOS 健康"
                                                      : y.by && y.by !== "me"
                                                        ? `${B(m.find((b) => b.id === y.by)) || "角色"} · 聊天中记录`
                                                        : "你自己",
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    Object.keys(y.notes || {}).length > 0 &&
                        s.jsxs(s.Fragment, {
                            children: [
                                s.jsx("div", {
                                    className: "hk-sect",
                                    children: "批注",
                                }),
                                s.jsx("div", {
                                    className: "hk-group",
                                    children: Object.entries(y.notes).map(
                                        ([b, z]) => {
                                            const O = m.find((W) => W.id === b);
                                            return s.jsxs(
                                                "div",
                                                {
                                                    className: "hk-note",
                                                    children: [
                                                        s.jsx("span", {
                                                            className:
                                                                "hk-note-av",
                                                            children:
                                                                O != null &&
                                                                O.avatar
                                                                    ? s.jsx(Y, {
                                                                          src: O.avatar,
                                                                          alt: "",
                                                                      })
                                                                    : s.jsx(
                                                                          "b",
                                                                          {
                                                                              children:
                                                                                  (
                                                                                      B(
                                                                                          O,
                                                                                      ) ||
                                                                                      "·"
                                                                                  ).slice(
                                                                                      0,
                                                                                      1,
                                                                                  ),
                                                                          },
                                                                      ),
                                                        }),
                                                        s.jsxs("span", {
                                                            className:
                                                                "hk-note-body",
                                                            children: [
                                                                s.jsx("small", {
                                                                    children:
                                                                        B(O) ||
                                                                        "已删除的角色",
                                                                }),
                                                                z.text,
                                                            ],
                                                        }),
                                                        s.jsx("button", {
                                                            className:
                                                                "hk-note-x btn-plain",
                                                            "aria-label":
                                                                "删除批注",
                                                            onClick: () =>
                                                                t(h, b),
                                                            children: s.jsx(
                                                                ss,
                                                                { size: 14 },
                                                            ),
                                                        }),
                                                    ],
                                                },
                                                b,
                                            );
                                        },
                                    ),
                                }),
                            ],
                        }),
                    s.jsx("div", { className: "hk-sect", children: "预测" }),
                    s.jsxs("div", {
                        className: "hk-group",
                        children: [
                            s.jsxs("div", {
                                className: "hk-row",
                                children: [
                                    s.jsx("span", { children: "下次经期" }),
                                    s.jsx("span", {
                                        className: "hk-row-r",
                                        children: n.last
                                            ? n.late
                                                ? `已过 ${n.late} 天`
                                                : `${$(n.nextStart)}${n.inPeriod ? "" : ` · ${n.daysUntil} 天后`}`
                                            : "记录一次之后才能预测",
                                    }),
                                ],
                            }),
                            n.last &&
                                !n.inPeriod &&
                                s.jsxs("div", {
                                    className: "hk-row",
                                    children: [
                                        s.jsx("span", { children: "易孕期" }),
                                        s.jsx("span", {
                                            className: "hk-row-r",
                                            children: n.fertile
                                                ? "现在可能处于易孕期"
                                                : "不在易孕期",
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    s.jsx("div", {
                        className: "hk-sect",
                        children: "你的周期",
                    }),
                    s.jsxs("div", {
                        className: "hk-group",
                        children: [
                            s.jsxs("div", {
                                className: "hk-row",
                                children: [
                                    s.jsx("span", { children: "平均周期长度" }),
                                    s.jsxs("span", {
                                        className: "hk-row-r",
                                        children: [n.cycleLen, " 天"],
                                    }),
                                ],
                            }),
                            s.jsxs("div", {
                                className: "hk-row",
                                children: [
                                    s.jsx("span", { children: "平均经期长度" }),
                                    s.jsxs("span", {
                                        className: "hk-row-r",
                                        children: [n.periodLen, " 天"],
                                    }),
                                ],
                            }),
                            s.jsxs("div", {
                                className: "hk-row",
                                children: [
                                    s.jsx("span", { children: "上次经期开始" }),
                                    s.jsx("span", {
                                        className: "hk-row-r",
                                        children: n.last
                                            ? $(n.last.start)
                                            : "—",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    s.jsx("p", {
                        className: "hk-about",
                        children:
                            "预测按 litot 里的经期记录推算，不是医学判断。记录在所有角色之间同步；允许记录的角色可在聊天中帮你记录或修改，并留下批注，批注只有写下它的角色能看到。在 App 中，记录会同步写回 iOS 健康。",
                    }),
                ],
            }),
            s.jsx(oe, {
                seg: f,
                open: !!f,
                onClose: () => D(null),
                onSave: (b, z) => {
                    (d == null || d(f.start, b, z), D(null));
                },
                onReopen: () => {
                    (N == null || N(f.start), D(null));
                },
                onDelete: () => {
                    (c == null || c(f.start), D(null));
                },
            }),
        ],
    });
}
function ms({ label: a, value: i, mono: r }) {
    const m = X(),
        [t, l] = w.useState(!1),
        d = async () => {
            try {
                (await navigator.clipboard.writeText(i),
                    l(!0),
                    setTimeout(() => l(!1), 1500));
            } catch {
                m("复制失败，长按手动选中", "error");
            }
        };
    return s.jsxs("button", {
        className: "hk-row btn-plain",
        onClick: d,
        children: [
            s.jsxs("span", {
                className: "hk-copy-l",
                children: [
                    s.jsx("small", { children: a }),
                    s.jsx("b", { className: r ? "mono" : "", children: i }),
                ],
            }),
            s.jsx("span", {
                className: "hk-row-r",
                children: t ? s.jsx(se, { size: 17 }) : s.jsx(ee, { size: 17 }),
            }),
        ],
    });
}
const L = (a, i, r) =>
    s.jsxs(
        "div",
        {
            className: "hk-step",
            children: [
                s.jsx("i", { children: a }),
                s.jsxs("div", { children: [s.jsx("b", { children: i }), r] }),
            ],
        },
        a,
    );
function me({ health: a, onBack: i, saveHealth: r }) {
    const m = X(),
        [t, l] = w.useState(!1),
        d = `${Us()}/v1/device-data`,
        N = a.setupToken || "",
        c = Fs(),
        x = async () => {
            var h;
            l(!0);
            try {
                const j = await Ys("iPhone 健康"),
                    p =
                        (h = j == null ? void 0 : j.pair) == null
                            ? void 0
                            : h.pair_token;
                if (!p) throw new Error("没拿到口令");
                (r((k) => ({ ...k, setupToken: p })),
                    m("口令已生成", "success"));
            } catch (j) {
                m(
                    `生成失败：${(j == null ? void 0 : j.message) || j}`,
                    "error",
                );
            } finally {
                l(!1);
            }
        },
        n = a.lastReceived;
    return s.jsxs("div", {
        className: "hk-page",
        children: [
            s.jsxs("div", {
                className: "hk-nav",
                children: [
                    s.jsx("button", {
                        className: "hk-back btn-plain",
                        "aria-label": "返回",
                        onClick: i,
                        children: s.jsx(E, { size: 22, strokeWidth: 2.4 }),
                    }),
                    s.jsx("b", {
                        className: "hk-nav-title",
                        children: "设置同步",
                    }),
                    s.jsx("span", {}),
                ],
            }),
            s.jsxs("div", {
                className: "hk-scroll",
                children: [
                    s.jsx("p", {
                        className: "hk-about",
                        style: { marginTop: 4 },
                        children:
                            "网页读不了 iPhone 的健康数据，只有「快捷指令」能读。所以搭一条快捷指令：它读健康 App → 传到这里。 搭好之后设成每天自动跑，或者在「共享」里点「从健康 App 同步」随时跑一次。",
                    }),
                    s.jsx("div", {
                        className: "hk-sect",
                        children: "① 地址和口令（填进快捷指令里）",
                    }),
                    s.jsxs("div", {
                        className: "hk-group",
                        children: [
                            s.jsx(ms, { label: "URL", value: d, mono: !0 }),
                            N
                                ? s.jsx(ms, {
                                      label: "口令（JSON 里 token 字段的值）",
                                      value: N,
                                      mono: !0,
                                  })
                                : s.jsx("button", {
                                      className: "hk-row btn-plain",
                                      onClick: c ? x : void 0,
                                      disabled: t || !c,
                                      children: s.jsx("span", {
                                          className: "hk-blue",
                                          children: c
                                              ? t
                                                  ? "生成中…"
                                                  : "生成口令"
                                              : "先在「设置 → 云同步」登录",
                                      }),
                                  }),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "hk-sect",
                        children: ["② 新建快捷指令「", q, "」"],
                    }),
                    s.jsxs("div", {
                        className: "hk-card hk-steps",
                        children: [
                            L(
                                1,
                                "查找健康样本 · 步数",
                                s.jsx("p", {
                                    children:
                                        "类型「步数」，开始日期「是今天」，分组方式「天」。",
                                }),
                            ),
                            L(
                                2,
                                "查找健康样本 · 睡眠",
                                s.jsx("p", {
                                    children:
                                        "类型「睡眠分析」，开始日期「在过去 1 天」，值「不是 卧床」，再加一条值「不是 清醒」。",
                                }),
                            ),
                            L(
                                3,
                                "获取健康样本的详细信息",
                                s.jsx("p", {
                                    children:
                                        "选「时长」（作用于第 2 步的结果）。",
                                }),
                            ),
                            L(
                                4,
                                "计算统计数据",
                                s.jsx("p", {
                                    children:
                                        "选「总和」（作用于第 3 步的结果）。",
                                }),
                            ),
                            L(
                                5,
                                "查找健康样本 · 心率",
                                s.jsx("p", {
                                    children:
                                        "类型「心率」，排序方式「开始日期」，顺序「最新优先」，限制「1」。",
                                }),
                            ),
                            L(
                                6,
                                "获取 URL 内容",
                                s.jsxs("p", {
                                    children: [
                                        "URL 粘贴上面的地址；方法 POST；请求体选 JSON，加 5 个字段：",
                                        s.jsx("code", { children: "token" }),
                                        " 文本 = 口令（放请求体里，不放标头 —— 后台自动化跑时 iOS 有时会丢掉自定义标头），",
                                        s.jsx("code", { children: "kind" }),
                                        " 文本 ",
                                        s.jsx("code", { children: "health" }),
                                        "，",
                                        s.jsx("code", { children: "steps" }),
                                        " 选第 1 步，",
                                        s.jsx("code", {
                                            children: "sleep_hours",
                                        }),
                                        " 选第 4 步，",
                                        s.jsx("code", {
                                            children: "heart_rate",
                                        }),
                                        " 选第 5 步。",
                                    ],
                                }),
                            ),
                        ],
                    }),
                    s.jsx("div", {
                        className: "hk-sect",
                        children: "③ 每天自动跑",
                    }),
                    s.jsxs("div", {
                        className: "hk-card hk-steps",
                        children: [
                            L(
                                1,
                                "自动化 → 新建 → 特定时间",
                                s.jsx("p", {
                                    children:
                                        "比如早上 9:00，「每天」，选「立即运行」。",
                                }),
                            ),
                            L(
                                2,
                                "运行快捷指令",
                                s.jsxs("p", {
                                    children: [
                                        "选「",
                                        q,
                                        "」。想一天两次就再建一条晚上的。",
                                    ],
                                }),
                            ),
                        ],
                    }),
                    s.jsxs("div", {
                        className: "hk-sect",
                        children: ["④ 位置（可选）·「", Es, "」"],
                    }),
                    s.jsxs("div", {
                        className: "hk-card hk-steps",
                        children: [
                            L(1, "获取当前位置", null),
                            L(
                                2,
                                "获取 URL 内容",
                                s.jsxs("p", {
                                    children: [
                                        "同一个地址；JSON：",
                                        s.jsx("code", { children: "token" }),
                                        " = 口令，",
                                        s.jsx("code", { children: "kind" }),
                                        " 文本 ",
                                        s.jsx("code", { children: "location" }),
                                        "，",
                                        s.jsx("code", { children: "lat" }),
                                        " 选当前位置的「纬度」，",
                                        s.jsx("code", { children: "lon" }),
                                        " 选「经度」，",
                                        s.jsx("code", { children: "place" }),
                                        " 选「城市」或「名称」。",
                                    ],
                                }),
                            ),
                            L(
                                3,
                                "自动化",
                                s.jsx("p", {
                                    children:
                                        "「到达 / 离开」某地，或特定时间。TA 要在自主权限里开了「看你的位置」才看得到。",
                                }),
                            ),
                        ],
                    }),
                    s.jsx("div", {
                        className: "hk-sect",
                        children: "⑤ 检查：最近收到",
                    }),
                    s.jsx("div", {
                        className: "hk-group",
                        children: n
                            ? Object.entries(n.payload || {})
                                  .filter(([h]) => h !== "date")
                                  .map(([h, j]) => {
                                      var p;
                                      return s.jsxs(
                                          "div",
                                          {
                                              className: "hk-row",
                                              children: [
                                                  s.jsx("span", {
                                                      children:
                                                          ((p = M[h]) == null
                                                              ? void 0
                                                              : p.label) || h,
                                                  }),
                                                  s.jsx("span", {
                                                      className: "hk-row-r",
                                                      children:
                                                          h === "sleep_hours"
                                                              ? `${(Rs(j) ?? 0).toFixed(1)} 小时`
                                                              : `${j}${M[h] ? ` ${M[h].unit}` : ""}`,
                                                  }),
                                              ],
                                          },
                                          h,
                                      );
                                  })
                            : s.jsx("div", {
                                  className: "hk-row muted",
                                  children:
                                      "还没收到。手动跑一次快捷指令，再回来点「共享 → 只刷新」。",
                              }),
                    }),
                    n
                        ? s.jsxs("p", {
                              className: "hk-about",
                              children: [
                                  "收到于 ",
                                  new Date(n.at).toLocaleString("zh-CN", {
                                      month: "numeric",
                                      day: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                  }),
                                  "。哪一项没有，就是快捷指令里那个字段没选对变量。",
                              ],
                          })
                        : null,
                ],
            }),
        ],
    });
}
function ve({ onClose: a }) {
    var ls, cs;
    const { state: i, patch: r, patchChar: m } = ys(),
        t = X(),
        l = ts(i),
        [d, N] = w.useState("summary"),
        [c, x] = w.useState(null),
        [n, h] = w.useState(null),
        [j, p] = w.useState(""),
        [k, A] = w.useState(null),
        [v, f] = w.useState(!1),
        [D, _] = w.useState(""),
        y = (e) => r((o) => ({ health: e(ts(o)) })),
        P = i.characters || [],
        I = async () => {
            f(!0);
            try {
                const e = await is(r);
                t(e ? `同步了 ${e} 条` : "没有新的数据");
            } catch (e) {
                t((e == null ? void 0 : e.message) || "同步失败", "error");
            } finally {
                f(!1);
            }
        };
    w.useEffect(() => {
        const e = () => {
            if (document.hidden || !Ss()) return;
            f(!0);
            const o = () => is(r).catch(() => 0);
            setTimeout(async () => {
                let u = await o();
                (u ||
                    (await new Promise((g) => setTimeout(g, 5e3)),
                    (u = await o())),
                    f(!1),
                    t(
                        u
                            ? `已从健康 App 同步 ${u} 条`
                            : "还没收到 —— 快捷指令跑完了吗？",
                        u ? "success" : "info",
                    ));
            }, 1500);
        };
        return (
            document.addEventListener("visibilitychange", e),
            () => document.removeEventListener("visibilitychange", e)
        );
    }, [r, t]);
    const H = gs(),
        b = J() === "android",
        z = b && !H,
        O = b ? "Health Connect" : "iPhone 健康",
        W = async (e = !1) => {
            f(!0);
            try {
                const o =
                    l.nativeOn && !e
                        ? await $s(r, { quiet: !1 })
                        : await As(r, i, { fresh: e });
                t(
                    o ? `已从健康同步 ${o} 条` : "已同步，没有新的数据",
                    "success",
                );
            } catch (o) {
                t(Ds(o), "error");
            } finally {
                f(!1);
            }
        },
        V = ae.filter((e) => U(l, e)),
        ns = Object.keys(l.cycle.logs || {}).length > 0;
    let R = null;
    if ((c == null ? void 0 : c.kind) === "metric")
        R = s.jsx(re, {
            health: l,
            metric: c.id,
            onBack: () => x(c.parent || null),
            onAdd: () => {
                (h(c.id), p(""));
            },
        });
    else if ((c == null ? void 0 : c.kind) === "cycle")
        R = s.jsx(xe, {
            health: l,
            chars: P,
            onBack: () => x(c.parent || null),
            onLog: (e) => A(e),
            onDropNote: (e, o) => {
                (y((u) => zs(u, e, o, "")), t("已删除批注"));
            },
            onEnd: (e) => {
                (y((o) => Ms(o, e)), t("已标记经期结束"));
            },
            onEditPeriod: (e, o, u) => {
                (y((g) => Os(g, e, { start: o, end: u })), t("已修改这次经期"));
            },
            onReopen: (e) => {
                (y((o) => Ls(o, e)), t("已恢复为进行中"));
            },
            onDeletePeriod: (e) => {
                (y((o) => Ts(o, e)), t("已删除这次记录"));
            },
        });
    else if ((c == null ? void 0 : c.kind) === "setup")
        R = s.jsx(me, { health: l, saveHealth: y, onBack: () => x(null) });
    else if ((c == null ? void 0 : c.kind) === "cat") {
        const e = js(c.id),
            o = Object.keys(M).filter((u) => M[u].cat === c.id);
        R = s.jsxs("div", {
            className: "hk-page",
            children: [
                s.jsxs("div", {
                    className: "hk-nav",
                    children: [
                        s.jsx("button", {
                            className: "hk-back btn-plain",
                            "aria-label": "返回",
                            onClick: () => x(null),
                            children: s.jsx(E, { size: 22, strokeWidth: 2.4 }),
                        }),
                        s.jsx("b", {
                            className: "hk-nav-title",
                            children: e.label,
                        }),
                        s.jsx("span", {}),
                    ],
                }),
                s.jsxs("div", {
                    className: "hk-scroll",
                    children: [
                        s.jsx("div", {
                            className: "hk-sect",
                            children: "有数据的项目",
                        }),
                        o
                            .filter((u) => U(l, u))
                            .map((u) =>
                                s.jsx(
                                    ds,
                                    {
                                        health: l,
                                        metric: u,
                                        onOpen: () =>
                                            x({
                                                kind: "metric",
                                                id: u,
                                                parent: c,
                                            }),
                                    },
                                    u,
                                ),
                            ),
                        !o.some((u) => U(l, u)) &&
                            s.jsxs("div", {
                                className: "hk-empty-row",
                                children: ["还没有", e.label, "数据"],
                            }),
                        s.jsxs("div", {
                            className: "hk-sect",
                            children: ["所有", e.label, "数据"],
                        }),
                        s.jsx("div", {
                            className: "hk-group",
                            children: o.map((u) =>
                                s.jsxs(
                                    "button",
                                    {
                                        className: "hk-row btn-plain",
                                        onClick: () =>
                                            x({
                                                kind: "metric",
                                                id: u,
                                                parent: c,
                                            }),
                                        children: [
                                            s.jsx("span", {
                                                children: M[u].label,
                                            }),
                                            s.jsx(S, {
                                                size: 15,
                                                className: "hk-chev",
                                            }),
                                        ],
                                    },
                                    u,
                                ),
                            ),
                        }),
                    ],
                }),
            ],
        });
    }
    return s.jsxs("div", {
        className: "hk",
        children: [
            R ||
                s.jsxs("div", {
                    className: "hk-page",
                    children: [
                        s.jsxs("div", {
                            className: "hk-topbar",
                            children: [
                                s.jsx("button", {
                                    className: "hk-close btn-plain",
                                    onClick: a,
                                    "aria-label": "关闭",
                                    children: s.jsx(E, {
                                        size: 22,
                                        strokeWidth: 2.4,
                                    }),
                                }),
                                d === "summary" &&
                                    s.jsx("span", {
                                        className: "hk-me",
                                        children:
                                            (ls = i.me) != null && ls.avatar
                                                ? s.jsx(Y, {
                                                      src: i.me.avatar,
                                                      alt: "",
                                                  })
                                                : (
                                                      ((cs = i.me) == null
                                                          ? void 0
                                                          : cs.nickname) || "我"
                                                  ).slice(0, 1),
                                    }),
                            ],
                        }),
                        s.jsxs("div", {
                            className: "hk-scroll",
                            children: [
                                d === "summary" &&
                                    s.jsxs(s.Fragment, {
                                        children: [
                                            s.jsx("h1", {
                                                className: "hk-title",
                                                children: "摘要",
                                            }),
                                            s.jsxs("div", {
                                                className: "hk-sect-row",
                                                children: [
                                                    s.jsx("span", {
                                                        children: "已固定",
                                                    }),
                                                    s.jsx("button", {
                                                        className:
                                                            "hk-link btn-plain",
                                                        onClick: () =>
                                                            N("browse"),
                                                        children: "编辑",
                                                    }),
                                                ],
                                            }),
                                            ns &&
                                                s.jsx(le, {
                                                    cycle: l.cycle,
                                                    onOpen: () =>
                                                        x({ kind: "cycle" }),
                                                }),
                                            V.map((e) =>
                                                s.jsx(
                                                    ds,
                                                    {
                                                        health: l,
                                                        metric: e,
                                                        onOpen: () =>
                                                            x({
                                                                kind: "metric",
                                                                id: e,
                                                            }),
                                                    },
                                                    e,
                                                ),
                                            ),
                                            !ns &&
                                                s.jsxs("button", {
                                                    className:
                                                        "hk-card btn-plain",
                                                    onClick: () =>
                                                        x({ kind: "cycle" }),
                                                    children: [
                                                        s.jsxs("div", {
                                                            className:
                                                                "hk-card-top",
                                                            children: [
                                                                s.jsx(as, {
                                                                    cat: "cycle",
                                                                }),
                                                                s.jsx("span", {
                                                                    className:
                                                                        "hk-card-when",
                                                                    children:
                                                                        s.jsx(
                                                                            S,
                                                                            {
                                                                                size: 14,
                                                                                strokeWidth: 2.6,
                                                                            },
                                                                        ),
                                                                }),
                                                            ],
                                                        }),
                                                        s.jsx("div", {
                                                            className:
                                                                "hk-card-body",
                                                            children: s.jsx(
                                                                "div",
                                                                {
                                                                    className:
                                                                        "hk-val",
                                                                    children:
                                                                        s.jsx(
                                                                            "span",
                                                                            {
                                                                                children:
                                                                                    "记录经期，预测下一次",
                                                                            },
                                                                        ),
                                                                },
                                                            ),
                                                        }),
                                                    ],
                                                }),
                                            !V.length &&
                                                z &&
                                                s.jsxs("div", {
                                                    className:
                                                        "hk-card hk-card-cta",
                                                    children: [
                                                        s.jsx("div", {
                                                            className:
                                                                "hk-cta-ic",
                                                            children: s.jsx(
                                                                rs,
                                                                { size: 22 },
                                                            ),
                                                        }),
                                                        s.jsx("b", {
                                                            children:
                                                                "记录你的健康数据",
                                                        }),
                                                        s.jsx("p", {
                                                            children:
                                                                "这个版本的安卓 App 还不能自动读取手机里的健康数据（更新到最新版就可以），可以先在「浏览」里手动添加步数、睡眠、心率这些，经期在周期跟踪里记。",
                                                        }),
                                                        s.jsx("button", {
                                                            className:
                                                                "hk-pill btn-plain",
                                                            onClick: () =>
                                                                N("browse"),
                                                            children: "去浏览",
                                                        }),
                                                    ],
                                                }),
                                            !V.length &&
                                                !z &&
                                                s.jsxs("div", {
                                                    className:
                                                        "hk-card hk-card-cta",
                                                    children: [
                                                        s.jsx("div", {
                                                            className:
                                                                "hk-cta-ic",
                                                            children: s.jsx(
                                                                rs,
                                                                { size: 22 },
                                                            ),
                                                        }),
                                                        s.jsx("b", {
                                                            children: b
                                                                ? "接入手机的健康数据"
                                                                : "接入 iPhone 的健康数据",
                                                        }),
                                                        s.jsxs("p", {
                                                            children: [
                                                                b
                                                                    ? "在 Health Connect 里授权一次，之后打开 App 时自动同步步数、睡眠、心率和经期；"
                                                                    : H
                                                                      ? "授权一次，之后自动同步步数、睡眠、心率和经期；"
                                                                      : "用快捷指令把步数、睡眠、心率这些同步过来；",
                                                                "也可以在「浏览」里手动添加。",
                                                            ],
                                                        }),
                                                        s.jsx("button", {
                                                            className:
                                                                "hk-pill btn-plain",
                                                            onClick: () =>
                                                                H
                                                                    ? W(!1)
                                                                    : x({
                                                                          kind: "setup",
                                                                      }),
                                                            children: H
                                                                ? "连接健康 App"
                                                                : "去设置",
                                                        }),
                                                    ],
                                                }),
                                            s.jsxs("button", {
                                                className:
                                                    "hk-group hk-all btn-plain",
                                                onClick: () => N("browse"),
                                                children: [
                                                    "显示所有健康数据",
                                                    s.jsx(S, {
                                                        size: 15,
                                                        className: "hk-chev",
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                d === "sharing" &&
                                    s.jsxs(s.Fragment, {
                                        children: [
                                            s.jsx("h1", {
                                                className: "hk-title",
                                                children: "共享",
                                            }),
                                            s.jsxs("div", {
                                                className:
                                                    "hk-card hk-share-hero",
                                                children: [
                                                    s.jsx("div", {
                                                        className:
                                                            "hk-share-ic",
                                                        children: s.jsx(hs, {
                                                            size: 26,
                                                        }),
                                                    }),
                                                    s.jsx("b", {
                                                        children:
                                                            "与 TA 共享你的健康数据",
                                                    }),
                                                    s.jsx("p", {
                                                        children:
                                                            "开着的人能知道你最近的步数、睡眠、心率，以及你是不是在经期、下次大概什么时候。只是知道，提不提、怎么关心由 TA 自己判断。",
                                                    }),
                                                ],
                                            }),
                                            s.jsx("div", {
                                                className: "hk-sect",
                                                children: "共享对象",
                                            }),
                                            s.jsxs("div", {
                                                className: "hk-group",
                                                children: [
                                                    P.map((e) => {
                                                        var u;
                                                        const o =
                                                            ((u = e.autonomy) ==
                                                            null
                                                                ? void 0
                                                                : u.canSeeHealth) ===
                                                            !0;
                                                        return s.jsxs(
                                                            "div",
                                                            {
                                                                className:
                                                                    "hk-row",
                                                                children: [
                                                                    s.jsxs(
                                                                        "span",
                                                                        {
                                                                            className:
                                                                                "hk-person",
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "i",
                                                                                        {
                                                                                            children:
                                                                                                e.avatar
                                                                                                    ? s.jsx(
                                                                                                          Y,
                                                                                                          {
                                                                                                              src: e.avatar,
                                                                                                              alt: "",
                                                                                                          },
                                                                                                      )
                                                                                                    : (
                                                                                                          e.name ||
                                                                                                          "·"
                                                                                                      ).slice(
                                                                                                          0,
                                                                                                          1,
                                                                                                      ),
                                                                                        },
                                                                                    ),
                                                                                    B(
                                                                                        e,
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    s.jsx(
                                                                        "button",
                                                                        {
                                                                            className: `hk-switch btn-plain ${o ? "on" : ""}`,
                                                                            onClick:
                                                                                () =>
                                                                                    m(
                                                                                        e.id,
                                                                                        (
                                                                                            g,
                                                                                        ) => ({
                                                                                            autonomy:
                                                                                                {
                                                                                                    ...(g.autonomy ||
                                                                                                        {}),
                                                                                                    canSeeHealth:
                                                                                                        !o,
                                                                                                },
                                                                                        }),
                                                                                    ),
                                                                            "aria-label":
                                                                                "共享开关",
                                                                            children:
                                                                                s.jsx(
                                                                                    "i",
                                                                                    {},
                                                                                ),
                                                                        },
                                                                    ),
                                                                ],
                                                            },
                                                            e.id,
                                                        );
                                                    }),
                                                    !P.length &&
                                                        s.jsx("div", {
                                                            className:
                                                                "hk-row muted",
                                                            children:
                                                                "还没有联系人",
                                                        }),
                                                ],
                                            }),
                                            P.some((e) => {
                                                var o;
                                                return (
                                                    ((o = e.autonomy) == null
                                                        ? void 0
                                                        : o.canSeeHealth) === !0
                                                );
                                            }) &&
                                                s.jsxs(s.Fragment, {
                                                    children: [
                                                        s.jsx("div", {
                                                            className:
                                                                "hk-sect",
                                                            children:
                                                                "可帮你记录经期",
                                                        }),
                                                        s.jsx("div", {
                                                            className:
                                                                "hk-group",
                                                            children: P.filter(
                                                                (e) => {
                                                                    var o;
                                                                    return (
                                                                        ((o =
                                                                            e.autonomy) ==
                                                                        null
                                                                            ? void 0
                                                                            : o.canSeeHealth) ===
                                                                        !0
                                                                    );
                                                                },
                                                            ).map((e) => {
                                                                var u;
                                                                const o =
                                                                    ((u =
                                                                        e.autonomy) ==
                                                                    null
                                                                        ? void 0
                                                                        : u.canLogCycle) !==
                                                                    !1;
                                                                return s.jsxs(
                                                                    "div",
                                                                    {
                                                                        className:
                                                                            "hk-row",
                                                                        children:
                                                                            [
                                                                                s.jsxs(
                                                                                    "span",
                                                                                    {
                                                                                        className:
                                                                                            "hk-person",
                                                                                        children:
                                                                                            [
                                                                                                s.jsx(
                                                                                                    "i",
                                                                                                    {
                                                                                                        children:
                                                                                                            e.avatar
                                                                                                                ? s.jsx(
                                                                                                                      Y,
                                                                                                                      {
                                                                                                                          src: e.avatar,
                                                                                                                          alt: "",
                                                                                                                      },
                                                                                                                  )
                                                                                                                : (
                                                                                                                      e.name ||
                                                                                                                      "·"
                                                                                                                  ).slice(
                                                                                                                      0,
                                                                                                                      1,
                                                                                                                  ),
                                                                                                    },
                                                                                                ),
                                                                                                B(
                                                                                                    e,
                                                                                                ),
                                                                                            ],
                                                                                    },
                                                                                ),
                                                                                s.jsx(
                                                                                    "button",
                                                                                    {
                                                                                        className: `hk-switch btn-plain ${o ? "on" : ""}`,
                                                                                        onClick:
                                                                                            () =>
                                                                                                m(
                                                                                                    e.id,
                                                                                                    (
                                                                                                        g,
                                                                                                    ) => ({
                                                                                                        autonomy:
                                                                                                            {
                                                                                                                ...(g.autonomy ||
                                                                                                                    {}),
                                                                                                                canLogCycle:
                                                                                                                    !o,
                                                                                                            },
                                                                                                    }),
                                                                                                ),
                                                                                        "aria-label":
                                                                                            "记录开关",
                                                                                        children:
                                                                                            s.jsx(
                                                                                                "i",
                                                                                                {},
                                                                                            ),
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                    e.id,
                                                                );
                                                            }),
                                                        }),
                                                        s.jsx("p", {
                                                            className:
                                                                "hk-about",
                                                            children:
                                                                "你在聊天中提到经期时，开着的人可以帮你记录或修改当天的流量和症状，并留下只属于 TA 的批注。记录在所有人之间同步；记错的可以在周期跟踪里改回来，批注可以删除。",
                                                        }),
                                                    ],
                                                }),
                                            z
                                                ? s.jsxs(s.Fragment, {
                                                      children: [
                                                          s.jsx("div", {
                                                              className:
                                                                  "hk-sect",
                                                              children:
                                                                  "数据来源",
                                                          }),
                                                          s.jsx("p", {
                                                              className:
                                                                  "hk-about",
                                                              children:
                                                                  "这个版本的安卓 App 还不能自动读取手机里的健康数据，这里的数据都是你自己手动记的。更新到最新版的 App 后可以连接 Health Connect。",
                                                          }),
                                                      ],
                                                  })
                                                : H
                                                  ? s.jsxs(s.Fragment, {
                                                        children: [
                                                            s.jsx("div", {
                                                                className:
                                                                    "hk-sect",
                                                                children:
                                                                    "数据来源",
                                                            }),
                                                            s.jsxs("div", {
                                                                className:
                                                                    "hk-group",
                                                                children: [
                                                                    s.jsxs(
                                                                        "div",
                                                                        {
                                                                            className:
                                                                                "hk-row",
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            children:
                                                                                                O,
                                                                                        },
                                                                                    ),
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            className:
                                                                                                "hk-row-r",
                                                                                            children:
                                                                                                l.nativeOn
                                                                                                    ? l.lastSyncAt
                                                                                                        ? `${$(C(l.lastSyncAt))} ${new Date(l.lastSyncAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })} 已同步`
                                                                                                        : "已连接"
                                                                                                    : "未连接",
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    l.nativeOn
                                                                        ? s.jsxs(
                                                                              s.Fragment,
                                                                              {
                                                                                  children:
                                                                                      [
                                                                                          s.jsxs(
                                                                                              "button",
                                                                                              {
                                                                                                  className:
                                                                                                      "hk-row btn-plain",
                                                                                                  onClick:
                                                                                                      () =>
                                                                                                          W(
                                                                                                              !1,
                                                                                                          ),
                                                                                                  disabled:
                                                                                                      v,
                                                                                                  children:
                                                                                                      [
                                                                                                          s.jsx(
                                                                                                              "span",
                                                                                                              {
                                                                                                                  className:
                                                                                                                      "hk-blue",
                                                                                                                  children:
                                                                                                                      v
                                                                                                                          ? "正在同步…"
                                                                                                                          : "立即同步",
                                                                                                              },
                                                                                                          ),
                                                                                                          v
                                                                                                              ? s.jsx(
                                                                                                                    K,
                                                                                                                    {
                                                                                                                        size: 15,
                                                                                                                        className:
                                                                                                                            "hk-spin",
                                                                                                                    },
                                                                                                                )
                                                                                                              : null,
                                                                                                      ],
                                                                                              },
                                                                                          ),
                                                                                          s.jsxs(
                                                                                              "button",
                                                                                              {
                                                                                                  className:
                                                                                                      "hk-row btn-plain",
                                                                                                  onClick:
                                                                                                      () =>
                                                                                                          W(
                                                                                                              !0,
                                                                                                          ),
                                                                                                  disabled:
                                                                                                      v,
                                                                                                  children:
                                                                                                      [
                                                                                                          s.jsx(
                                                                                                              "span",
                                                                                                              {
                                                                                                                  children:
                                                                                                                      "重新连接",
                                                                                                              },
                                                                                                          ),
                                                                                                          s.jsx(
                                                                                                              "span",
                                                                                                              {
                                                                                                                  className:
                                                                                                                      "hk-row-r",
                                                                                                                  children:
                                                                                                                      "换一个同步口令",
                                                                                                              },
                                                                                                          ),
                                                                                                      ],
                                                                                              },
                                                                                          ),
                                                                                      ],
                                                                              },
                                                                          )
                                                                        : s.jsxs(
                                                                              "button",
                                                                              {
                                                                                  className:
                                                                                      "hk-row btn-plain",
                                                                                  onClick:
                                                                                      () =>
                                                                                          W(
                                                                                              !1,
                                                                                          ),
                                                                                  disabled:
                                                                                      v,
                                                                                  children:
                                                                                      [
                                                                                          s.jsx(
                                                                                              "span",
                                                                                              {
                                                                                                  className:
                                                                                                      "hk-blue",
                                                                                                  children:
                                                                                                      v
                                                                                                          ? "正在连接…"
                                                                                                          : "连接健康 App",
                                                                                              },
                                                                                          ),
                                                                                          v
                                                                                              ? s.jsx(
                                                                                                    K,
                                                                                                    {
                                                                                                        size: 15,
                                                                                                        className:
                                                                                                            "hk-spin",
                                                                                                    },
                                                                                                )
                                                                                              : s.jsx(
                                                                                                    S,
                                                                                                    {
                                                                                                        size: 15,
                                                                                                        className:
                                                                                                            "hk-chev",
                                                                                                    },
                                                                                                ),
                                                                                      ],
                                                                              },
                                                                          ),
                                                                ],
                                                            }),
                                                            l.nativeError
                                                                ? s.jsx("p", {
                                                                      className:
                                                                          "hk-about hk-err",
                                                                      children:
                                                                          l.nativeError,
                                                                  })
                                                                : null,
                                                            s.jsx("p", {
                                                                className:
                                                                    "hk-about",
                                                                children: b
                                                                    ? l.nativeOn
                                                                        ? "已经和 Health Connect 连上了：App 开着时每分钟同步一次（安卓不会在后台叫醒 App 同步）。想改给了哪些数据：系统设置 → Health Connect →「应用权限」→ LiToT。"
                                                                        : "点「连接健康 App」会弹出 Health Connect 的授权，勾上要同步的项目（步数、睡眠、心率、经期……）点允许，之后就会自动同步。手机上没有 Health Connect 时会先打开应用商店。"
                                                                    : l.nativeOn
                                                                      ? "已经和 iPhone 的健康连上了：打开 App 时、健康里有新数据时都会自动同步（后台的频率由 iOS 决定，大约一小时内）。想改给了哪些数据：iPhone 设置 → 健康 → 数据访问与设备 → litot。"
                                                                      : "点「连接健康 App」会弹出 iPhone 的健康授权，勾上要同步的项目（步数、睡眠、心率、经期……）点允许，之后就会自动同步。",
                                                            }),
                                                        ],
                                                    })
                                                  : s.jsxs(s.Fragment, {
                                                        children: [
                                                            s.jsx("div", {
                                                                className:
                                                                    "hk-sect",
                                                                children:
                                                                    "数据来源",
                                                            }),
                                                            s.jsxs("div", {
                                                                className:
                                                                    "hk-group",
                                                                children: [
                                                                    s.jsxs(
                                                                        "div",
                                                                        {
                                                                            className:
                                                                                "hk-row",
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            children:
                                                                                                "iPhone 健康",
                                                                                        },
                                                                                    ),
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            className:
                                                                                                "hk-row-r",
                                                                                            children:
                                                                                                l.lastSyncAt
                                                                                                    ? `${$(C(l.lastSyncAt))} ${new Date(l.lastSyncAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })} 已同步`
                                                                                                    : "还没同步过",
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    s.jsxs(
                                                                        "button",
                                                                        {
                                                                            className:
                                                                                "hk-row btn-plain",
                                                                            onClick:
                                                                                () =>
                                                                                    ws(),
                                                                            disabled:
                                                                                v,
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            className:
                                                                                                "hk-blue",
                                                                                            children:
                                                                                                v
                                                                                                    ? "正在同步…"
                                                                                                    : "从健康 App 同步",
                                                                                        },
                                                                                    ),
                                                                                    v
                                                                                        ? s.jsx(
                                                                                              K,
                                                                                              {
                                                                                                  size: 15,
                                                                                                  className:
                                                                                                      "hk-spin",
                                                                                              },
                                                                                          )
                                                                                        : s.jsx(
                                                                                              S,
                                                                                              {
                                                                                                  size: 15,
                                                                                                  className:
                                                                                                      "hk-chev",
                                                                                              },
                                                                                          ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    s.jsxs(
                                                                        "button",
                                                                        {
                                                                            className:
                                                                                "hk-row btn-plain",
                                                                            onClick:
                                                                                I,
                                                                            disabled:
                                                                                v,
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            children:
                                                                                                "只刷新",
                                                                                        },
                                                                                    ),
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            className:
                                                                                                "hk-row-r",
                                                                                            children:
                                                                                                "拉服务器上已有的",
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    s.jsxs(
                                                                        "button",
                                                                        {
                                                                            className:
                                                                                "hk-row btn-plain",
                                                                            onClick:
                                                                                () =>
                                                                                    x(
                                                                                        {
                                                                                            kind: "setup",
                                                                                        },
                                                                                    ),
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "span",
                                                                                        {
                                                                                            children:
                                                                                                "设置同步",
                                                                                        },
                                                                                    ),
                                                                                    s.jsx(
                                                                                        S,
                                                                                        {
                                                                                            size: 15,
                                                                                            className:
                                                                                                "hk-chev",
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            s.jsxs("p", {
                                                                className:
                                                                    "hk-about",
                                                                children: [
                                                                    "「从健康 App 同步」会打开快捷指令跑「",
                                                                    q,
                                                                    "」，跑完回到这里自动拉取。第一次用先点「设置同步」搭好那条快捷指令。",
                                                                ],
                                                            }),
                                                        ],
                                                    }),
                                        ],
                                    }),
                                d === "browse" &&
                                    s.jsxs(s.Fragment, {
                                        children: [
                                            s.jsx("h1", {
                                                className: "hk-title",
                                                children: "浏览",
                                            }),
                                            s.jsxs("label", {
                                                className: "hk-search",
                                                children: [
                                                    s.jsx(Is, { size: 17 }),
                                                    s.jsx("input", {
                                                        value: D,
                                                        onChange: (e) =>
                                                            _(e.target.value),
                                                        placeholder: "搜索",
                                                    }),
                                                ],
                                            }),
                                            s.jsx("div", {
                                                className: "hk-sect",
                                                children: "健康类别",
                                            }),
                                            s.jsx("div", {
                                                className: "hk-group",
                                                children: fs
                                                    .filter(
                                                        (e) =>
                                                            !D ||
                                                            e.label.includes(
                                                                D,
                                                            ) ||
                                                            Object.values(
                                                                M,
                                                            ).some(
                                                                (o) =>
                                                                    o.cat ===
                                                                        e.id &&
                                                                    o.label.includes(
                                                                        D,
                                                                    ),
                                                            ),
                                                    )
                                                    .map((e) => {
                                                        const o = Ns[e.id] || Z;
                                                        return s.jsxs(
                                                            "button",
                                                            {
                                                                className:
                                                                    "hk-row btn-plain",
                                                                onClick: () =>
                                                                    x(
                                                                        e.id ===
                                                                            "cycle"
                                                                            ? {
                                                                                  kind: "cycle",
                                                                              }
                                                                            : {
                                                                                  kind: "cat",
                                                                                  id: e.id,
                                                                              },
                                                                    ),
                                                                children: [
                                                                    s.jsxs(
                                                                        "span",
                                                                        {
                                                                            className:
                                                                                "hk-browse-l",
                                                                            children:
                                                                                [
                                                                                    s.jsx(
                                                                                        "i",
                                                                                        {
                                                                                            className: `hk-ic ${e.id === "cycle" ? "is-cycle" : ""}`,
                                                                                            children:
                                                                                                s.jsx(
                                                                                                    o,
                                                                                                    {
                                                                                                        size: 17,
                                                                                                        strokeWidth: 2.2,
                                                                                                    },
                                                                                                ),
                                                                                        },
                                                                                    ),
                                                                                    e.label,
                                                                                ],
                                                                        },
                                                                    ),
                                                                    s.jsx(S, {
                                                                        size: 15,
                                                                        className:
                                                                            "hk-chev",
                                                                    }),
                                                                ],
                                                            },
                                                            e.id,
                                                        );
                                                    }),
                                            }),
                                        ],
                                    }),
                                s.jsx("div", { style: { height: 96 } }),
                            ],
                        }),
                        s.jsx("nav", {
                            className: "hk-tabs",
                            children: [
                                ["summary", "摘要", us],
                                ["sharing", "共享", hs],
                                ["browse", "浏览", Vs],
                            ].map(([e, o, u]) =>
                                s.jsxs(
                                    "button",
                                    {
                                        className: `btn-plain ${d === e ? "on" : ""}`,
                                        onClick: () => {
                                            (N(e), x(null));
                                        },
                                        children: [
                                            s.jsx(u, {
                                                size: 21,
                                                strokeWidth: d === e ? 2.4 : 2,
                                            }),
                                            s.jsx("span", { children: o }),
                                        ],
                                    },
                                    e,
                                ),
                            ),
                        }),
                    ],
                }),
            n &&
                s.jsx("div", {
                    className: "hk-sheet",
                    onClick: () => h(null),
                    children: s.jsxs("div", {
                        className: "hk-sheet-card",
                        onClick: (e) => e.stopPropagation(),
                        children: [
                            s.jsxs("div", {
                                className: "hk-sheet-head",
                                children: [
                                    s.jsx("button", {
                                        className: "btn-plain hk-link",
                                        onClick: () => h(null),
                                        children: "取消",
                                    }),
                                    s.jsx("b", { children: M[n].label }),
                                    s.jsx("button", {
                                        className: "btn-plain hk-link strong",
                                        disabled: j === "",
                                        onClick: () => {
                                            (y((e) => Hs(e, C(), n, Number(j))),
                                                h(null),
                                                t("已添加"));
                                        },
                                        children: "添加",
                                    }),
                                ],
                            }),
                            s.jsxs("div", {
                                className: "hk-group",
                                children: [
                                    s.jsxs("div", {
                                        className: "hk-row",
                                        children: [
                                            s.jsx("span", { children: "日期" }),
                                            s.jsx("span", {
                                                className: "hk-row-r",
                                                children: "今天",
                                            }),
                                        ],
                                    }),
                                    s.jsxs("div", {
                                        className: "hk-row",
                                        children: [
                                            s.jsx("span", {
                                                children: M[n].unit,
                                            }),
                                            s.jsx("input", {
                                                className: "hk-input",
                                                inputMode: "decimal",
                                                autoFocus: !0,
                                                value: j,
                                                onChange: (e) =>
                                                    p(
                                                        e.target.value.replace(
                                                            /[^\d.]/g,
                                                            "",
                                                        ),
                                                    ),
                                                placeholder: "0",
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
            k &&
                (() => {
                    var u;
                    const e =
                            ((u = l.cycle.logs) == null ? void 0 : u[k]) || {},
                        o = (g) => y((F) => _s(F, k, g, { by: "me" }));
                    return s.jsx("div", {
                        className: "hk-sheet",
                        onClick: () => A(null),
                        children: s.jsxs("div", {
                            className: "hk-sheet-card",
                            onClick: (g) => g.stopPropagation(),
                            children: [
                                s.jsxs("div", {
                                    className: "hk-sheet-head",
                                    children: [
                                        s.jsx("span", {}),
                                        s.jsx("b", { children: $(k) }),
                                        s.jsx("button", {
                                            className:
                                                "btn-plain hk-link strong",
                                            onClick: () => A(null),
                                            children: "完成",
                                        }),
                                    ],
                                }),
                                s.jsx("div", {
                                    className: "hk-sect",
                                    children: "月经流量",
                                }),
                                s.jsx("div", {
                                    className: "hk-flow",
                                    children: [
                                        ["none", "无"],
                                        ["spotting", "点滴"],
                                        ["light", "少"],
                                        ["medium", "中等"],
                                        ["heavy", "多"],
                                    ].map(([g, F]) =>
                                        s.jsxs(
                                            "button",
                                            {
                                                className: `btn-plain ${(e.flow || "none") === g ? "on" : ""}`,
                                                onClick: () => o({ flow: g }),
                                                children: [
                                                    s.jsx("i", {
                                                        className: `f-${g}`,
                                                    }),
                                                    F,
                                                ],
                                            },
                                            g,
                                        ),
                                    ),
                                }),
                                s.jsx("div", {
                                    className: "hk-sect",
                                    children: "症状",
                                }),
                                s.jsx("div", {
                                    className: "hk-chips",
                                    children: Cs.map((g) => {
                                        const F = (e.symptoms || []).includes(
                                            g,
                                        );
                                        return s.jsx(
                                            "button",
                                            {
                                                className: `btn-plain ${F ? "on" : ""}`,
                                                onClick: () =>
                                                    o({
                                                        symptoms: F
                                                            ? e.symptoms.filter(
                                                                  (vs) =>
                                                                      vs !== g,
                                                              )
                                                            : [
                                                                  ...(e.symptoms ||
                                                                      []),
                                                                  g,
                                                              ],
                                                    }),
                                                children: g,
                                            },
                                            g,
                                        );
                                    }),
                                }),
                                s.jsx("button", {
                                    className: "hk-close-x btn-plain",
                                    onClick: () => A(null),
                                    "aria-label": "关闭",
                                    children: s.jsx(ss, { size: 16 }),
                                }),
                            ],
                        }),
                    });
                })(),
        ],
    });
}
export { ve as default };
