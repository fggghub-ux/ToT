import { r as f, R as Es, a as Bs, j as e } from "./vendor-react-95fb27ea.js";
import {
    ce as cn,
    u as H,
    a as V,
    bg as ts,
    dO as ae,
    bp as Te,
    bi as Ve,
    c as J,
    l as de,
    dv as ga,
    eA as Z,
    eB as ws,
    eC as rn,
    eD as pe,
    eE as Pe,
    bh as Na,
    eF as ds,
    eG as _s,
    eH as on,
    eI as Ks,
    eJ as dn,
    eK as mn,
    eL as hn,
    eM as pn,
    eN as un,
    p as Ns,
    eO as va,
    eP as xn,
    eQ as jn,
    eR as bn,
    ax as fn,
    ay as gn,
    eS as Is,
    eT as ms,
    A as Nn,
    f as me,
    aF as Ls,
    aB as vn,
    ey as kn,
    eU as Ee,
    eV as Ie,
    eW as Ye,
    eX as ka,
    eY as ls,
    eZ as Be,
    e_ as yn,
    e$ as vs,
    f0 as Ds,
    f1 as Cn,
    f2 as Re,
    dL as Fe,
    c8 as ya,
    f3 as Sn,
    f4 as is,
    f5 as re,
    f6 as Ps,
    f7 as gs,
    f8 as bs,
    f9 as $n,
    fa as wn,
} from "./app-8da4ef6d.js";
import { u as zn } from "./DmPress-b2bf40f3.js";
import {
    O as qs,
    P as _e,
    dN as Os,
    bm as Rs,
    bb as Fs,
    b4 as Ze,
    dT as ks,
    T as Ca,
    N as Hs,
    aO as ys,
    a as cs,
    Z as Cs,
    b5 as Us,
    c as he,
    dU as An,
    b8 as Mn,
    b6 as Sa,
    cV as Tn,
    bo as Ln,
    a$ as Ke,
    dV as Dn,
    V as Pn,
    dd as $a,
    dW as On,
    dX as Rn,
    bH as Fn,
    aJ as wa,
    c0 as za,
    bV as ze,
    dY as Wn,
    S as Gs,
    dM as Aa,
    cZ as rs,
    bU as Ma,
    dZ as En,
    d_ as Bn,
    d$ as _n,
    bP as Ta,
    dS as La,
    bZ as Da,
    bT as Kn,
    c$ as Pa,
    b0 as In,
    e0 as qn,
    e1 as Hn,
    e2 as Un,
    e3 as Gn,
    b3 as Yn,
    e4 as Vn,
} from "./vendor-icons-9b064e5e.js";
import { m as zs, A as Qn } from "./vendor-motion-cedbdf27.js";
import "./vendor-eedc30bc.js";
import "./vendor-leaflet-2a0c090c.js";
const Ys = [
        { id: "graphite", zh: "石墨" },
        { id: "pearl", zh: "珍珠白" },
        { id: "fog", zh: "雾银" },
        { id: "mocha", zh: "摩卡" },
    ],
    da = [
        "招商银行",
        "中国工商银行",
        "中国建设银行",
        "中国银行",
        "中国农业银行",
        "交通银行",
        "浦发银行",
        "中信银行",
        "兴业银行",
        "平安银行",
        "民生银行",
        "光大银行",
        "邮储银行",
        "北京银行",
        "上海银行",
    ],
    Xn = ["工资", "兼职", "奖金", "家里给的", "理财收益", "退款", "其他"],
    Oa = ["mall-refresh", "mall-order-auto", "mall-food-auto"],
    be = (s) => {
        const a = Math.round((Number(s) || 0) * 100) / 100;
        return Number.isFinite(a) ? a : 0;
    },
    Vs = (s) => ({
        id: `l_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
        ...s,
    });
function ye(s) {
    const a = String((s == null ? void 0 : s.tail) || "")
        .replace(/\D/g, "")
        .slice(-4);
    if (a.length === 4) return a;
    let t = 7;
    for (const l of String((s == null ? void 0 : s.id) || "x"))
        t = (t * 31 + l.charCodeAt(0)) >>> 0;
    return String(1e3 + (t % 9e3));
}
function Ra(s) {
    if (!s || typeof s != "object") return null;
    const a = String(s.bank || "")
        .trim()
        .slice(0, 16);
    return a
        ? {
              id: String(s.id || `card_${Date.now().toString(36)}`),
              bank: a,
              tail: String(s.tail || "")
                  .replace(/\D/g, "")
                  .slice(-4),
              type: s.type === "credit" ? "credit" : "debit",
              face: Ys.some((t) => t.id === s.face) ? s.face : "graphite",
              ...(s.image ? { image: String(s.image) } : {}),
              ...(s.note ? { note: String(s.note).slice(0, 60) } : {}),
              ...(s.gen ? { gen: !0 } : {}),
              balance: be(s.balance),
              addedAt: Number(s.addedAt) || Date.now(),
          }
        : null;
}
const ke = (s) => (Array.isArray(s == null ? void 0 : s.cards) ? s.cards : []);
function Zn(s, a) {
    const t = Ra(a);
    if (!t) return s;
    const l = t.balance
        ? [
              Vs({
                  amount: t.balance,
                  note: `${t.bank} ••${ye(t)} 添加时的余额`,
                  kind: "card-open",
                  card: t.id,
              }),
              ...((s == null ? void 0 : s.ledger) || []),
          ]
        : (s == null ? void 0 : s.ledger) || [];
    return { ...s, cards: [...ke(s), t], ledger: l };
}
function Jn(s, a) {
    return { ...s, cards: ke(s).filter((t) => t.id !== a) };
}
function et(s, a, t) {
    return {
        ...s,
        cards: ke(s).map((l) =>
            l.id === a ? Ra({ ...l, ...t, id: l.id, balance: l.balance }) : l,
        ),
    };
}
function Ss(s, { cardId: a = null, amount: t, note: l, kind: o = "manual" }) {
    const i = be(t);
    if (!i) return s;
    const d = Vs({
        amount: i,
        note: String(l || "").slice(0, 40) || (i > 0 ? "收入" : "支出"),
        kind: o,
        ...(a ? { card: a } : {}),
    });
    return a
        ? ke(s).some((r) => r.id === a)
            ? {
                  ...s,
                  cards: ke(s).map((r) =>
                      r.id === a ? { ...r, balance: be(r.balance + i) } : r,
                  ),
                  ledger: [d, ...((s == null ? void 0 : s.ledger) || [])],
              }
            : s
        : {
              ...s,
              balance: be(((s == null ? void 0 : s.balance) || 0) + i),
              ledger: [d, ...((s == null ? void 0 : s.ledger) || [])],
          };
}
function st(s, { from: a = null, to: t = null, amount: l }) {
    const o = be(l);
    if (o <= 0 || a === t) return s;
    const i = (c) => {
        const b = ke(s).find((x) => x.id === c);
        return c ? (b ? `${b.bank} ••${ye(b)}` : "银行卡") : "余额";
    };
    if (
        ((c) => {
            var b;
            return c
                ? (((b = ke(s).find((x) => x.id === c)) == null
                      ? void 0
                      : b.balance) ?? 0)
                : (s == null ? void 0 : s.balance) || 0;
        })(a) < o
    )
        return s;
    const r = (c, b) => (x) =>
        c
            ? {
                  ...x,
                  cards: ke(x).map((n) =>
                      n.id === c ? { ...n, balance: be(n.balance + b) } : n,
                  ),
              }
            : { ...x, balance: be((x.balance || 0) + b) };
    let p = r(a, -o)(r(t, o)(s));
    return (
        (p = {
            ...p,
            ledger: [
                Vs({
                    amount: 0,
                    moved: o,
                    from: a,
                    to: t,
                    note: `${i(a)} → ${i(t)}`,
                    kind: "card-move",
                }),
                ...((s == null ? void 0 : s.ledger) || []),
            ],
        }),
        p
    );
}
function Qs(s, a, t) {
    var i;
    const l = a
            ? (i = ke(s).find((d) => d.id === a)) == null
                ? void 0
                : i.balance
            : s == null
              ? void 0
              : s.balance,
        o = a ? ke(s).find((d) => d.id === a) : null;
    return (o == null ? void 0 : o.type) === "credit" ? !0 : be(l) >= be(t);
}
function Fa(s) {
    const a = ((s == null ? void 0 : s.ledger) || []).filter((t) =>
        Oa.includes(t == null ? void 0 : t.kind),
    );
    return {
        count: a.length,
        refund: be(-a.reduce((t, l) => t + (Number(l.amount) || 0), 0)),
    };
}
function at(s) {
    const { refund: a } = Fa(s);
    return {
        ...s,
        balance: be(((s == null ? void 0 : s.balance) || 0) + a),
        ledger: ((s == null ? void 0 : s.ledger) || []).filter(
            (t) => !Oa.includes(t == null ? void 0 : t.kind),
        ),
    };
}
function nt(s, a) {
    return ((s == null ? void 0 : s.ledger) || []).filter((t) =>
        (t == null ? void 0 : t.kind) === "card-move"
            ? a
                ? t.from === a || t.to === a
                : t.from == null || t.to == null
            : a
              ? (t == null ? void 0 : t.card) === a
              : !(t != null && t.card),
    );
}
function hs({
    as: s = "div",
    className: a = "",
    onClick: t,
    onLong: l,
    children: o,
    ...i
}) {
    const d = f.useRef(!1),
        r = zn((p) => {
            ((d.current = !0), l == null || l(p));
        });
    return Es.createElement(
        s,
        {
            ...i,
            ...(l ? r : {}),
            className: a,
            onClick: (p) => {
                if (d.current) {
                    d.current = !1;
                    return;
                }
                t == null || t(p);
            },
        },
        o,
    );
}
function Je({ open: s, title: a, onCancel: t, actionLabel: l, onAction: o }) {
    return (
        cn(s, t),
        s
            ? Bs.createPortal(
                  e.jsxs("div", {
                      className: "m26-pressbar-root",
                      children: [
                          e.jsx("div", {
                              className: "m26-pressbar-mask",
                              onClick: t,
                          }),
                          e.jsxs("div", {
                              className: "m26-pressbar",
                              role: "dialog",
                              "aria-label": a,
                              children: [
                                  a &&
                                      e.jsx("div", {
                                          className: "m26-pressbar-t",
                                          children: a,
                                      }),
                                  e.jsxs("div", {
                                      className: "m26-pressbar-in",
                                      children: [
                                          e.jsx("button", {
                                              className:
                                                  "m26-cta ghost btn-plain",
                                              onClick: t,
                                              children: "取消",
                                          }),
                                          e.jsx("button", {
                                              className: "m26-cta btn-plain",
                                              onClick: () => {
                                                  (t(), o());
                                              },
                                              children: l,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                      ],
                  }),
                  document.body,
              )
            : null
    );
}
const tt = "__pay",
    we = (s) => `¥${Math.abs(Number(s) || 0).toFixed(2)}`,
    Qe = (s) => {
        const a = Number(s) || 0;
        return `${a < 0 ? "-" : ""}¥${Math.abs(a).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };
function Wa(s) {
    var i;
    const { state: a } = H(),
        t = s === "me",
        l = (t
            ? a.wallet.me
            : (i = a.wallet.chars) == null
              ? void 0
              : i[s]) || {
            balance: t ? 0 : (a.wallet.defaultCharBalance ?? 1e4),
            ledger: [],
        },
        o = f.useMemo(() => {
            var r;
            if (t)
                return (
                    ((r = a.me) == null ? void 0 : r.realName) ||
                    Ve(a.me) ||
                    "我"
                );
            const d = (a.characters || []).find((p) => p.id === s);
            return (d && (d.realName || J(d))) || "TA";
        }, [t, s, a.me, a.characters]);
    return { wallet: l, holder: o, isMe: t };
}
function lt() {
    return e.jsxs("span", {
        className: "bc-chip",
        "aria-hidden": !0,
        children: [
            e.jsx("i", {}),
            e.jsx("i", {}),
            e.jsx("i", {}),
            e.jsx("b", {}),
        ],
    });
}
function it() {
    return e.jsxs("svg", {
        className: "bc-nfc",
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        children: [
            e.jsx("path", { d: "M8.2 8.6a5 5 0 0 1 0 6.8" }),
            e.jsx("path", { d: "M11.4 6.4a8.4 8.4 0 0 1 0 11.2" }),
            e.jsx("path", { d: "M14.6 4.2a11.8 11.8 0 0 1 0 15.6" }),
        ],
    });
}
function Ae({
    card: s,
    holder: a = "",
    balance: t,
    compact: l = !1,
    sheen: o = !1,
    className: i = "",
    style: d,
}) {
    const r = !s,
        p = r ? "pay" : s.image ? "image" : s.face || "graphite",
        c = r ? "" : ye(s);
    return e.jsxs("div", {
        className: `bc bc-${p} ${l ? "bc-compact" : ""} ${o ? "bc-sheen-on" : ""} ${i}`,
        style: d,
        children: [
            (s == null ? void 0 : s.image) &&
                e.jsx(de, { className: "bc-img", src: s.image, alt: "" }),
            e.jsx("span", { className: "bc-tex", "aria-hidden": !0 }),
            e.jsx("span", { className: "bc-sheen", "aria-hidden": !0 }),
            e.jsxs("div", {
                className: "bc-top",
                children: [
                    e.jsx("div", {
                        className: "bc-bank",
                        children: r
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx("b", { children: "LiToT" }),
                                      " Pay",
                                  ],
                              })
                            : e.jsx("b", { children: s.bank }),
                    }),
                    e.jsxs("div", {
                        className: "bc-type",
                        children: [
                            r
                                ? "余额"
                                : s.type === "credit"
                                  ? "信用卡"
                                  : "储蓄卡",
                            e.jsx("small", {
                                children: r
                                    ? "BALANCE"
                                    : s.type === "credit"
                                      ? "CREDIT"
                                      : "DEBIT",
                            }),
                        ],
                    }),
                ],
            }),
            !l &&
                e.jsxs("div", {
                    className: "bc-mid",
                    children: [e.jsx(lt, {}), e.jsx(it, {})],
                }),
            !l &&
                !r &&
                e.jsxs("div", {
                    className: "bc-num",
                    children: ["•••• •••• •••• ", c],
                }),
            !l &&
                r &&
                e.jsx("div", {
                    className: "bc-num bc-num-pay",
                    children: Qe(t),
                }),
            e.jsxs("div", {
                className: "bc-bottom",
                children: [
                    l
                        ? e.jsx("span", {
                              className: "bc-holder",
                              children: r ? "余额" : `尾号 ${c}`,
                          })
                        : e.jsx("span", {
                              className: "bc-holder",
                              children: String(a || "").toUpperCase(),
                          }),
                    (l || !r) &&
                        e.jsx("span", { className: "bc-bal", children: Qe(t) }),
                    !l &&
                        r &&
                        e.jsx("span", {
                            className: "bc-bal bc-bal-dim",
                            children: "可用余额",
                        }),
                ],
            }),
        ],
    });
}
const ma = 12;
function ct({ ownerId: s, onOpen: a }) {
    var M;
    const { wallet: t, holder: l } = Wa(s),
        o = t.cards || [],
        i = f.useMemo(() => {
            const S = Date.now() - 2592e6;
            return (t.ledger || []).reduce(
                (j, z) => j + (z.amount < 0 && z.createdAt > S ? -z.amount : 0),
                0,
            );
        }, [t]),
        d = f.useMemo(() => ["pay", ...o.map((S) => S.id)], [o]),
        [r, p] = f.useState(() => [...d.slice(1).slice(-2), "pay"]);
    f.useEffect(() => {
        p((S) => {
            const j = S.filter((O) => d.includes(O)),
                z = d.filter((O) => !j.includes(O));
            return [
                ...z.filter((O) => O !== "pay"),
                ...j,
                ...(z.includes("pay") ? ["pay"] : []),
            ];
        });
    }, [d]);
    const [c, b] = f.useState(null),
        [x, n] = f.useState(0),
        [u, g] = f.useState(0),
        h = f.useRef(null),
        m = f.useRef(!1),
        v = f.useRef(null),
        k = f.useRef([]);
    f.useEffect(() => () => k.current.forEach(clearTimeout), []);
    const w = Math.min(2, r.length - 1),
        y = Math.round(
            (((M = v.current) == null ? void 0 : M.offsetHeight) || 200) * 0.62,
        ),
        A = (S) => {
            !S ||
                S === r[r.length - 1] ||
                c ||
                (b({ k: S, phase: "up" }),
                k.current.push(
                    setTimeout(() => {
                        (p((j) => [
                            j[j.length - 1],
                            ...j.filter(
                                (z) => z !== S && z !== j[j.length - 1],
                            ),
                            S,
                        ]),
                            b({ k: S, phase: "down" }),
                            g(0));
                    }, 270),
                ),
                k.current.push(
                    setTimeout(
                        () =>
                            b((j) =>
                                (j == null ? void 0 : j.k) === S ? null : j,
                            ),
                        270 + 520,
                    ),
                ));
        },
        F = r[r.length - 2],
        T = (S) => {
            c ||
                ((h.current = {
                    y: S.clientY,
                    id: S.pointerId,
                    el: S.currentTarget,
                }),
                (m.current = !1));
        },
        C = (S) => {
            const j = h.current;
            if (!j) return;
            const z = S.clientY - j.y;
            if (!m.current && Math.abs(z) > 8) {
                m.current = !0;
                try {
                    j.el.setPointerCapture(j.id);
                } catch {}
            }
            z < 0
                ? (n(0),
                  g(r.length > 1 ? Math.max(-y, z) : Math.max(-14, z * 0.3)))
                : (g(0), n(Math.min(60, z * 0.5)));
        },
        $ = (S) => {
            const j = h.current;
            if (((h.current = null), !j)) return;
            const z = S.clientY - j.y;
            (n(0), Math.abs(z) > 28 && r.length > 1 ? A(F) : g(0));
        },
        L = (S) => (S === "pay" ? null : o.find((j) => j.id === S)),
        W = r[r.length - 1];
    return e.jsxs("div", {
        className: "wm-entry",
        children: [
            e.jsxs("div", {
                className: "wm-stack",
                style: { paddingTop: w * ma },
                onPointerDown: T,
                onPointerMove: C,
                onPointerUp: $,
                onPointerCancel: () => {
                    ((h.current = null), n(0), g(0));
                },
                children: [
                    r.map((S, j) => {
                        const z = r.length - 1 - j,
                            O = Math.min(z, w),
                            _ = L(S),
                            P = z === 0;
                        let D = 0,
                            I;
                        return (
                            (c == null ? void 0 : c.k) === S && c.phase === "up"
                                ? ((D = -y),
                                  (I =
                                      "top .5s cubic-bezier(.32,.72,0,1), transform .27s cubic-bezier(.25,.8,.35,1)"))
                                : !c && S === F && u
                                  ? ((D = u), (I = "none"))
                                  : P && x
                                    ? ((D = x), (I = "none"))
                                    : P &&
                                      (c == null ? void 0 : c.phase) === "up" &&
                                      (D = 10),
                            e.jsx(
                                "button",
                                {
                                    type: "button",
                                    className: `wm-card btn-plain${P ? " front" : ""}${z > w ? " hidden" : ""}`,
                                    style: {
                                        top: (w - O) * ma,
                                        zIndex: 10 - z,
                                        transform: `scale(${1 - O * 0.045}) translateY(${D}px)`,
                                        transition: I,
                                    },
                                    onClick: () => {
                                        if (m.current) {
                                            m.current = !1;
                                            return;
                                        }
                                        P ? a() : A(S);
                                    },
                                    "aria-label": _
                                        ? `${_.bank} 尾号 ${ye(_)}`
                                        : "余额",
                                    children: e.jsx("span", {
                                        className: "wm-card-in",
                                        children: e.jsx(Ae, {
                                            card: _,
                                            holder: l,
                                            balance: _ ? _.balance : t.balance,
                                            sheen: P,
                                        }),
                                    }),
                                },
                                S,
                            )
                        );
                    }),
                    e.jsx("div", {
                        className: "wm-sizer",
                        "aria-hidden": !0,
                        ref: v,
                        children: e.jsx(Ae, {
                            card: null,
                            holder: "",
                            balance: 0,
                        }),
                    }),
                ],
            }),
            e.jsxs("button", {
                type: "button",
                className: "wm-row btn-plain",
                onClick: a,
                children: [
                    e.jsx(
                        "span",
                        {
                            className: "wm-row-cur",
                            children:
                                W === "pay"
                                    ? `近 30 天支出 ${we(i)}`
                                    : (() => {
                                          const S = L(W);
                                          return S
                                              ? `${S.bank} · 尾号 ${ye(S)}`
                                              : "";
                                      })(),
                        },
                        W,
                    ),
                    e.jsxs("span", {
                        className: "wm-row-go",
                        children: [
                            o.length ? `${o.length} 张银行卡 · ` : "",
                            "钱包 ›",
                        ],
                    }),
                ],
            }),
        ],
    });
}
function Ea({ wallet: s, value: a, onChange: t, total: l = 0 }) {
    const o = (s == null ? void 0 : s.cards) || [],
        i = [
            {
                id: null,
                card: null,
                balance: (s == null ? void 0 : s.balance) || 0,
            },
            ...o.map((d) => ({ id: d.id, card: d, balance: d.balance })),
        ];
    return o.length
        ? e.jsx("div", {
              className: "wp-pick",
              role: "radiogroup",
              "aria-label": "付款方式",
              children: i.map((d) => {
                  const r = Qs(s, d.id, l),
                      p = (a || null) === d.id;
                  return e.jsxs(
                      "button",
                      {
                          type: "button",
                          role: "radio",
                          "aria-checked": p,
                          className: `wp-pick-it btn-plain ${p ? "on" : ""} ${r ? "" : "short"}`,
                          onClick: () => t(d.id),
                          children: [
                              e.jsx(Ae, {
                                  card: d.card,
                                  balance: d.balance,
                                  compact: !0,
                              }),
                              e.jsx("span", {
                                  className: "wp-pick-st",
                                  children: p
                                      ? e.jsxs(e.Fragment, {
                                            children: [
                                                e.jsx(Hs, {
                                                    size: 11,
                                                    strokeWidth: 3,
                                                }),
                                                " 用这张",
                                            ],
                                        })
                                      : r
                                        ? ""
                                        : "余额不够",
                              }),
                          ],
                      },
                      d.id || "pay",
                  );
              }),
          })
        : e.jsx("div", {
              className: "wp-pick-hint",
              children: "从钱包余额付。钱包里加了银行卡，这里就能选卡付。",
          });
}
const As = 58,
    ha = 9;
function rt(s) {
    const [a, t] = f.useState(0);
    return (
        f.useLayoutEffect(() => {
            const l = s.current;
            if (!l) return;
            const o = () => t(l.clientWidth);
            if ((o(), typeof ResizeObserver > "u")) return;
            const i = new ResizeObserver(o);
            return (i.observe(l), () => i.disconnect());
        }, [s]),
        a
    );
}
function ot({ ownerId: s, onBack: a, onOpenKinship: t }) {
    var _;
    const { walletUpdate: l, mallPatchSlice: o, walletLedgerRemove: i } = H(),
        d = V(),
        { wallet: r, holder: p, isMe: c } = Wa(s),
        [b, x] = f.useState(null),
        n = r.cards || [],
        u = f.useMemo(
            () => [
                { id: tt, card: null, balance: r.balance || 0 },
                ...n.map((P) => ({ id: P.id, card: P, balance: P.balance })),
            ],
            [r.balance, n],
        ),
        [g, h] = f.useState(null),
        [m, v] = f.useState(null),
        [k, w] = f.useState(null),
        [y, A] = f.useState(!1),
        F = f.useRef(null),
        T = rt(F),
        C = T ? T / 1.586 : 200;
    (f.useEffect(() => {
        g && !u.some((P) => P.id === g) && h(null);
    }, [u, g]),
        f.useEffect(() => {
            if (!m) return;
            const P = setTimeout(() => v(null), 1400);
            return () => clearTimeout(P);
        }, [m]));
    const $ = u.findIndex((P) => P.id === g),
        L = (P) => {
            if ($ < 0) return { y: P * As, scale: 1, z: P };
            if (P === $) return { y: 0, scale: 1, z: 50 };
            const D = P < $ ? P : P - 1;
            return {
                y: C + 22 + D * ha,
                scale: 0.92 - (u.length - 2 - D) * 0.012,
                z: D,
            };
        },
        W =
            $ < 0
                ? (u.length - 1) * As + C
                : C + (u.length > 1 ? 22 + (u.length - 2) * ha + 16 : 0),
        M = $ >= 0 ? u[$] : null,
        S = f.useMemo(
            () => (M ? nt(r, M.card ? M.id : null) : r.ledger || []),
            [M, r],
        ),
        j = c ? Fa(r) : { count: 0 },
        z = (P, D) => {
            (l(s, P), D && d(D));
        },
        O = () => {
            (z(at, `已清掉 ${j.count} 条，${we(j.refund)} 退回余额`),
                o("productOrders", "me", (P = []) =>
                    P.filter((D) => !D.autoGenerated),
                ),
                o("foodOrders", "me", (P = []) =>
                    P.filter((D) => !D.autoGenerated),
                ));
        };
    return e.jsxs("div", {
        className: "mall-view wv",
        children: [
            e.jsxs("header", {
                className: "m26-top",
                children: [
                    e.jsx("button", {
                        className: "m26-back btn-plain",
                        onClick: g ? () => h(null) : a,
                        "aria-label": "返回",
                        children: e.jsx(qs, { size: 19, strokeWidth: 2.1 }),
                    }),
                    e.jsxs("div", {
                        className: "m26-top-t",
                        children: [
                            e.jsx("b", { children: "钱包" }),
                            e.jsx("small", {
                                children: g
                                    ? "点下面那摞卡回到全部"
                                    : `${u.length} 张卡`,
                            }),
                        ],
                    }),
                    e.jsx("span", {
                        className: "m26-top-r",
                        children: e.jsx("button", {
                            className: "wv-add btn-plain",
                            onClick: () => w("add"),
                            "aria-label": "添加银行卡",
                            children: e.jsx(_e, { size: 18, strokeWidth: 2.2 }),
                        }),
                    }),
                ],
            }),
            j.count > 0 &&
                !g &&
                e.jsxs("div", {
                    className: "wv-fab",
                    children: [
                        e.jsxs("div", {
                            children: [
                                e.jsxs("b", {
                                    children: [
                                        "有 ",
                                        j.count,
                                        " 条不是你做的记录",
                                    ],
                                }),
                                e.jsxs("p", {
                                    children: [
                                        "旧版本的商城刷新替你编过订单和流水（",
                                        j.refund >= 0
                                            ? `共扣了 ${we(j.refund)}`
                                            : `共多记了 ${we(j.refund)}`,
                                        "）。现在刷新只换货架，不会再动你的账。",
                                    ],
                                }),
                            ],
                        }),
                        e.jsxs("button", {
                            className: "btn-plain",
                            onClick: O,
                            children: [
                                "清掉并",
                                j.refund >= 0 ? "退回" : "扣回",
                            ],
                        }),
                    ],
                }),
            e.jsx("div", {
                ref: F,
                className: `wv-stack ${g ? "picked" : ""}`,
                style: { height: W },
                children: u.map((P, D) => {
                    const I = L(D),
                        E = m === P.id,
                        U = D === $,
                        ce = D * As - Math.min(64, C * 0.32);
                    return e.jsx(
                        zs.button,
                        {
                            type: "button",
                            className: "wv-card btn-plain",
                            style: { zIndex: U ? D : I.z },
                            initial: E
                                ? { y: I.y + C + 160, opacity: 0, rotateX: 18 }
                                : !1,
                            animate: U
                                ? {
                                      y: [null, ce, 0],
                                      scale: [null, 1.035, 1],
                                      rotateX: [0, -7, 0],
                                      opacity: 1,
                                  }
                                : {
                                      y: I.y,
                                      scale: I.scale,
                                      opacity: 1,
                                      rotateX: 0,
                                  },
                            transition: U
                                ? {
                                      duration: 0.62,
                                      times: [0, 0.42, 1],
                                      ease: [0.3, 0.7, 0.25, 1],
                                  }
                                : {
                                      type: "spring",
                                      stiffness: 260,
                                      damping: 30,
                                      mass: 0.9,
                                  },
                            whileTap: { scale: I.scale * 0.975 },
                            drag: "y",
                            dragConstraints: { top: 0, bottom: 0 },
                            dragElastic: 0.45,
                            dragSnapToOrigin: !0,
                            onDragEnd: (fe, oe) => {
                                $ < 0 && oe.offset.y < -36
                                    ? h(P.id)
                                    : U && oe.offset.y > 48 && h(null);
                            },
                            onClick: () => h($ >= 0 ? null : P.id),
                            "aria-label": P.card
                                ? `${P.card.bank} 尾号 ${ye(P.card)}`
                                : "余额",
                            children: e.jsx(Ae, {
                                card: P.card,
                                holder: p,
                                balance: P.balance,
                                sheen: E || D === $,
                            }),
                        },
                        P.id,
                    );
                }),
            }),
            e.jsx(Qn, {
                mode: "wait",
                children: M
                    ? e.jsxs(
                          zs.div,
                          {
                              className: "wv-detail",
                              initial: { opacity: 0, y: 14 },
                              animate: { opacity: 1, y: 0 },
                              exit: { opacity: 0, y: 8 },
                              transition: { duration: 0.22, delay: 0.08 },
                              children: [
                                  e.jsxs("div", {
                                      className: "wv-bal",
                                      children: [
                                          e.jsx("small", {
                                              children: M.card
                                                  ? M.card.type === "credit"
                                                      ? "信用卡 · 当前额度使用"
                                                      : "卡内余额"
                                                  : "钱包余额",
                                          }),
                                          e.jsx("b", {
                                              children: Qe(M.balance),
                                          }),
                                          (_ = M.card) != null && _.note
                                              ? e.jsx("small", {
                                                    className: "wv-note",
                                                    children: M.card.note,
                                                })
                                              : null,
                                      ],
                                  }),
                                  e.jsx("div", {
                                      className: "wv-acts",
                                      children: M.card
                                          ? e.jsxs(e.Fragment, {
                                                children: [
                                                    e.jsx($e, {
                                                        icon: e.jsx(Os, {
                                                            size: 17,
                                                        }),
                                                        label: "记一笔收入",
                                                        onClick: () =>
                                                            w("income"),
                                                    }),
                                                    e.jsx($e, {
                                                        icon: e.jsx(Rs, {
                                                            size: 17,
                                                        }),
                                                        label: "记一笔支出",
                                                        onClick: () =>
                                                            w("spend"),
                                                    }),
                                                    e.jsx($e, {
                                                        icon: e.jsx(Fs, {
                                                            size: 17,
                                                        }),
                                                        label: "转入余额",
                                                        onClick: () =>
                                                            w("move"),
                                                    }),
                                                    e.jsx($e, {
                                                        icon: e.jsx(Ze, {
                                                            size: 17,
                                                        }),
                                                        label: "换卡面",
                                                        onClick: () =>
                                                            w("face"),
                                                    }),
                                                ],
                                            })
                                          : e.jsxs(e.Fragment, {
                                                children: [
                                                    e.jsx($e, {
                                                        icon: e.jsx(Fs, {
                                                            size: 17,
                                                        }),
                                                        label: "从卡里转入",
                                                        onClick: () =>
                                                            n.length
                                                                ? w("move")
                                                                : w("add"),
                                                    }),
                                                    e.jsx($e, {
                                                        icon: e.jsx(Os, {
                                                            size: 17,
                                                        }),
                                                        label: "记一笔收入",
                                                        onClick: () =>
                                                            w("income"),
                                                    }),
                                                    e.jsx($e, {
                                                        icon: e.jsx(Rs, {
                                                            size: 17,
                                                        }),
                                                        label: "记一笔支出",
                                                        onClick: () =>
                                                            w("spend"),
                                                    }),
                                                    e.jsx($e, {
                                                        icon: e.jsx(ks, {
                                                            size: 17,
                                                        }),
                                                        label: "亲属卡",
                                                        onClick: t,
                                                    }),
                                                ],
                                            }),
                                  }),
                                  e.jsx(pa, {
                                      list: S,
                                      cardId: M.card ? M.id : null,
                                      wallet: r,
                                      onRemove: x,
                                  }),
                                  M.card &&
                                      e.jsxs("button", {
                                          className: "wv-del btn-plain",
                                          onClick: () => A(!0),
                                          children: [
                                              e.jsx(Ca, { size: 13 }),
                                              " 从钱包里移除这张卡",
                                          ],
                                      }),
                              ],
                          },
                          `d-${M.id}`,
                      )
                    : e.jsxs(
                          zs.div,
                          {
                              className: "wv-detail",
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              exit: { opacity: 0 },
                              transition: { duration: 0.18 },
                              children: [
                                  !n.length &&
                                      e.jsxs("button", {
                                          className: "wv-empty btn-plain",
                                          onClick: () => w("add"),
                                          children: [
                                              e.jsx(_e, { size: 16 }),
                                              " ",
                                              e.jsxs("span", {
                                                  children: [
                                                      e.jsx("b", {
                                                          children:
                                                              "添加银行卡",
                                                      }),
                                                      e.jsx("small", {
                                                          children:
                                                              "钱不够时，从自己的卡里转进余额。卡里有多少、每一笔进账，都由你自己填。",
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  e.jsx(pa, {
                                      list: S,
                                      cardId: void 0,
                                      wallet: r,
                                      title: "全部流水",
                                      onRemove: x,
                                  }),
                              ],
                          },
                          "all",
                      ),
            }),
            e.jsx(dt, {
                open: k === "add",
                onClose: () => w(null),
                holder: p,
                onSave: (P) => {
                    const D = `card_${Date.now().toString(36)}`;
                    (z(
                        (I) => Zn(I, { ...P, id: D, addedAt: Date.now() }),
                        `已添加 ${P.bank}`,
                    ),
                        w(null),
                        h(null),
                        v(D));
                },
            }),
            e.jsx(mt, {
                open: k === "income" || k === "spend",
                dir: k === "spend" ? -1 : 1,
                onClose: () => w(null),
                target: M,
                holder: p,
                onSave: ({ amount: P, note: D }) => {
                    const I = M != null && M.card ? M.id : null;
                    (z(
                        (E) =>
                            Ss(E, {
                                cardId: I,
                                amount: P,
                                note: D,
                                kind: P > 0 ? "income" : "manual",
                            }),
                        P > 0 ? "已记入" : "已记账",
                    ),
                        w(null));
                },
            }),
            e.jsx(ht, {
                open: k === "move",
                onClose: () => w(null),
                wallet: r,
                fromId: M != null && M.card ? M.id : null,
                onSave: ({ from: P, amount: D }) => {
                    (z(
                        (I) => st(I, { from: P, to: null, amount: D }),
                        `${we(D)} 已转入余额`,
                    ),
                        w(null));
                },
            }),
            e.jsx(pt, {
                open: k === "face",
                onClose: () => w(null),
                card: M == null ? void 0 : M.card,
                holder: p,
                onSave: (P) => {
                    (z((D) => et(D, M.id, P), "卡面已更换"), w(null));
                },
            }),
            e.jsx(ts, {
                open: !!b,
                onClose: () => x(null),
                title: "删除这条记录？",
                message: "这条流水将从记录中移除，余额和卡内金额不会改变。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (i(c ? "me" : s, b.id), d("记录已删除"));
                    },
                },
            }),
            e.jsx(ts, {
                open: y,
                onClose: () => A(!1),
                title: "从钱包里移除这张卡？",
                message:
                    M != null && M.card && Number(M.balance)
                        ? `卡里的 ${Qe(M.balance)} 不会转进余额；想留着就先「转入余额」。流水记录保留。`
                        : "流水记录保留。",
                confirm: {
                    label: "移除",
                    destructive: !0,
                    onClick: () => {
                        (z((P) => Jn(P, M.id), "已移除"), h(null));
                    },
                },
            }),
        ],
    });
}
function $e({ icon: s, label: a, onClick: t }) {
    return e.jsxs("button", {
        className: "wv-act btn-plain",
        onClick: t,
        children: [
            e.jsx("span", { children: s }),
            e.jsx("small", { children: a }),
        ],
    });
}
function pa({ list: s, cardId: a, wallet: t, title: l = "流水", onRemove: o }) {
    const [i, d] = f.useState(null),
        r = (c) => {
            if (!c) return "余额";
            const b = (t.cards || []).find((x) => x.id === c);
            return b ? `${b.bank} ••${ye(b)}` : "已移除的卡";
        },
        p = s.slice(0, 80);
    return e.jsxs("section", {
        className: "wv-ledger",
        children: [
            e.jsxs("div", {
                className: "wv-ledger-h",
                children: [
                    e.jsx("b", { children: l }),
                    e.jsxs("small", { children: ["共 ", s.length, " 条"] }),
                ],
            }),
            !p.length &&
                e.jsx("div", {
                    className: "wv-ledger-empty",
                    children: "还没有记录",
                }),
            p.map((c) => {
                const b = c.kind === "card-move",
                    x = b
                        ? a === void 0
                            ? 0
                            : a
                              ? c.to === a
                                  ? c.moved
                                  : -c.moved
                              : c.to == null
                                ? c.moved
                                : -c.moved
                        : Number(c.amount) || 0;
                return e.jsxs(
                    hs,
                    {
                        className: "wv-row",
                        onLong: o ? () => d({ tx: c }) : void 0,
                        children: [
                            e.jsx("span", {
                                className: `wv-row-ic ${b ? "mv" : x >= 0 ? "in" : "out"}`,
                                children: b
                                    ? e.jsx(Fs, { size: 13 })
                                    : x >= 0
                                      ? e.jsx(Os, { size: 13 })
                                      : e.jsx(Rs, { size: 13 }),
                            }),
                            e.jsxs("div", {
                                className: "wv-row-t",
                                children: [
                                    e.jsx("b", {
                                        children:
                                            c.note ||
                                            (x >= 0 ? "收入" : "支出"),
                                    }),
                                    e.jsx(ae, { text: c.note }),
                                    e.jsxs("small", {
                                        children: [
                                            new Date(
                                                c.createdAt,
                                            ).toLocaleString("zh-CN", {
                                                month: "numeric",
                                                day: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            }),
                                            a === void 0 && !b
                                                ? ` · ${r(c.card)}`
                                                : "",
                                        ],
                                    }),
                                ],
                            }),
                            e.jsx("span", {
                                className: `wv-row-a ${x > 0 ? "in" : ""}`,
                                children:
                                    b && a === void 0
                                        ? `⇄ ${we(c.moved)}`
                                        : `${x >= 0 ? "+" : "-"}${we(x)}`,
                            }),
                        ],
                    },
                    c.id,
                );
            }),
            e.jsx(Je, {
                open: !!i,
                title: i
                    ? `${i.tx.note || "这条记录"} · ${we(Math.abs(Number(i.tx.kind === "card-move" ? i.tx.moved : i.tx.amount) || 0))}`
                    : "",
                onCancel: () => d(null),
                actionLabel: "删除记录",
                onAction: () => o(i.tx),
            }),
        ],
    });
}
function dt({ open: s, onClose: a, onSave: t, holder: l }) {
    const o = V(),
        [i, d] = f.useState({
            bank: "",
            tail: "",
            type: "debit",
            face: "graphite",
            image: null,
            balance: "",
        });
    f.useEffect(() => {
        s &&
            d({
                bank: "",
                tail: "",
                type: "debit",
                face: "graphite",
                image: null,
                balance: "",
            });
    }, [s]);
    const r = f.useRef(null),
        p = (n) => d((u) => ({ ...u, ...n })),
        c = {
            id: "preview",
            bank: i.bank || "银行名称",
            tail: i.tail,
            type: i.type,
            face: i.face,
            image: i.image,
        },
        b = async (n) => {
            var h;
            const u = (h = n.target.files) == null ? void 0 : h[0];
            if (((n.target.value = ""), !u)) return;
            const g = await ga(
                u,
                { aspect: 1.586, shape: "rounded", title: "卡面" },
                { note: "银行卡卡面" },
            );
            g && p({ image: g });
        },
        x = () => {
            if (!i.bank.trim()) {
                o("填一下是哪家银行");
                return;
            }
            if (i.tail && i.tail.length !== 4) {
                o("卡号后四位要填 4 个数字，或者空着");
                return;
            }
            t({
                bank: i.bank.trim(),
                tail: i.tail,
                type: i.type,
                face: i.face,
                image: i.image,
                balance: i.type === "credit" ? 0 : Number(i.balance) || 0,
            });
        };
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: "添加银行卡",
        children: e.jsxs("div", {
            className: "wv-form",
            children: [
                e.jsx("div", {
                    className: "wv-form-prev",
                    children: e.jsx(Ae, {
                        card: c,
                        holder: l,
                        balance:
                            i.type === "credit" ? 0 : Number(i.balance) || 0,
                        sheen: !0,
                    }),
                }),
                e.jsxs("label", {
                    className: "wv-f",
                    children: [
                        e.jsx("span", { children: "银行" }),
                        e.jsx("input", {
                            value: i.bank,
                            onChange: (n) =>
                                p({ bank: n.target.value.slice(0, 16) }),
                            placeholder: "例：招商银行",
                            list: "wv-banks",
                        }),
                        e.jsx("datalist", {
                            id: "wv-banks",
                            children: da.map((n) =>
                                e.jsx("option", { value: n }, n),
                            ),
                        }),
                    ],
                }),
                e.jsx("div", {
                    className: "wv-chips",
                    children: da
                        .slice(0, 6)
                        .map((n) =>
                            e.jsx(
                                "button",
                                {
                                    type: "button",
                                    className: `btn-plain ${i.bank === n ? "on" : ""}`,
                                    onClick: () => p({ bank: n }),
                                    children: n,
                                },
                                n,
                            ),
                        ),
                }),
                e.jsxs("label", {
                    className: "wv-f",
                    children: [
                        e.jsx("span", { children: "卡号后四位" }),
                        e.jsx("input", {
                            value: i.tail,
                            inputMode: "numeric",
                            onChange: (n) =>
                                p({
                                    tail: n.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 4),
                                }),
                            placeholder: "可空着",
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "wv-f",
                    children: [
                        e.jsx("span", { children: "类型" }),
                        e.jsx("div", {
                            className: "wv-seg",
                            children: [
                                ["debit", "储蓄卡"],
                                ["credit", "信用卡"],
                            ].map(([n, u]) =>
                                e.jsx(
                                    "button",
                                    {
                                        type: "button",
                                        className: `btn-plain ${i.type === n ? "on" : ""}`,
                                        onClick: () => p({ type: n }),
                                        children: u,
                                    },
                                    n,
                                ),
                            ),
                        }),
                    ],
                }),
                i.type === "debit" &&
                    e.jsxs("label", {
                        className: "wv-f",
                        children: [
                            e.jsx("span", { children: "卡里现在有" }),
                            e.jsx("input", {
                                value: i.balance,
                                inputMode: "decimal",
                                onChange: (n) =>
                                    p({
                                        balance: n.target.value.replace(
                                            /[^\d.]/g,
                                            "",
                                        ),
                                    }),
                                placeholder: "自己填，不填就是 0",
                            }),
                        ],
                    }),
                i.type === "credit" &&
                    e.jsx("p", {
                        className: "wv-f-hint",
                        children:
                            "信用卡可以透支付款，花掉的记成负数，还款时「记一笔收入」。",
                    }),
                e.jsxs("div", {
                    className: "wv-f wv-f-col",
                    children: [
                        e.jsx("span", { children: "卡面" }),
                        e.jsxs("div", {
                            className: "wv-faces",
                            children: [
                                Ys.map((n) =>
                                    e.jsx(
                                        "button",
                                        {
                                            type: "button",
                                            className: `wv-face bc-${n.id} btn-plain ${!i.image && i.face === n.id ? "on" : ""}`,
                                            onClick: () =>
                                                p({ face: n.id, image: null }),
                                            "aria-label": n.zh,
                                            children: e.jsx("small", {
                                                children: n.zh,
                                            }),
                                        },
                                        n.id,
                                    ),
                                ),
                                e.jsxs("button", {
                                    type: "button",
                                    className: `wv-face wv-face-img btn-plain ${i.image ? "on" : ""}`,
                                    onClick: () => {
                                        var n;
                                        return (n = r.current) == null
                                            ? void 0
                                            : n.click();
                                    },
                                    "aria-label": "自选图片",
                                    children: [
                                        e.jsx(Ze, { size: 14 }),
                                        e.jsx("small", { children: "图片" }),
                                    ],
                                }),
                                e.jsx("input", {
                                    ref: r,
                                    type: "file",
                                    accept: "image/*",
                                    hidden: !0,
                                    onChange: b,
                                }),
                            ],
                        }),
                    ],
                }),
                e.jsx("button", {
                    className: "btn-ios primary wv-save",
                    onClick: x,
                    children: "添加到钱包",
                }),
            ],
        }),
    });
}
function mt({ open: s, onClose: a, onSave: t, dir: l, target: o, holder: i }) {
    const d = V(),
        [r, p] = f.useState(""),
        [c, b] = f.useState(""),
        [x, n] = f.useState("");
    f.useEffect(() => {
        s && (p(""), b(""), n(""));
    }, [s]);
    const u = () => {
        const g = Number(r);
        if (!(g > 0)) {
            d("填一个金额");
            return;
        }
        const h =
            [c, x.trim()].filter(Boolean).join(" · ") ||
            (l > 0 ? "收入" : "支出");
        t({ amount: l * g, note: h });
    };
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: l > 0 ? "记一笔收入" : "记一笔支出",
        children: e.jsxs("div", {
            className: "wv-form",
            children: [
                e.jsx("div", {
                    className: "wv-form-prev sm",
                    children: e.jsx(Ae, {
                        card: (o == null ? void 0 : o.card) || null,
                        holder: i,
                        balance:
                            ((o == null ? void 0 : o.balance) || 0) +
                            l * (Number(r) || 0),
                    }),
                }),
                e.jsxs("label", {
                    className: "wv-f wv-f-amt",
                    children: [
                        e.jsx("span", { children: l > 0 ? "进账" : "花了" }),
                        e.jsx("input", {
                            value: r,
                            inputMode: "decimal",
                            autoFocus: !0,
                            onChange: (g) =>
                                p(g.target.value.replace(/[^\d.]/g, "")),
                            placeholder: "0.00",
                        }),
                    ],
                }),
                l > 0 &&
                    e.jsx("div", {
                        className: "wv-chips",
                        children: Xn.map((g) =>
                            e.jsx(
                                "button",
                                {
                                    type: "button",
                                    className: `btn-plain ${c === g ? "on" : ""}`,
                                    onClick: () => b(c === g ? "" : g),
                                    children: g,
                                },
                                g,
                            ),
                        ),
                    }),
                e.jsxs("label", {
                    className: "wv-f",
                    children: [
                        e.jsx("span", { children: "备注" }),
                        e.jsx("input", {
                            value: x,
                            onChange: (g) => n(g.target.value.slice(0, 30)),
                            placeholder: "可空着",
                        }),
                    ],
                }),
                e.jsxs("p", {
                    className: "wv-f-hint",
                    children: [
                        "只记你自己知道的钱。这一笔会进",
                        o != null && o.card
                            ? `这张卡（尾号 ${ye(o.card)}）`
                            : "钱包余额",
                        "的流水。",
                    ],
                }),
                e.jsx("button", {
                    className: "btn-ios primary wv-save",
                    onClick: u,
                    children: "记下",
                }),
            ],
        }),
    });
}
function ht({ open: s, onClose: a, onSave: t, wallet: l, fromId: o }) {
    const i = V(),
        d = (l.cards || []).filter((u) => u.type !== "credit"),
        [r, p] = f.useState(o),
        [c, b] = f.useState("");
    f.useEffect(() => {
        var u;
        s && (p(o || ((u = d[0]) == null ? void 0 : u.id) || null), b(""));
    }, [s]);
    const x = d.find((u) => u.id === r),
        n = () => {
            const u = Number(c);
            if (!x) {
                i("先选一张储蓄卡");
                return;
            }
            if (!(u > 0)) {
                i("填一个金额");
                return;
            }
            if (u > x.balance) {
                i(`这张卡里只有 ${Qe(x.balance)}`);
                return;
            }
            t({ from: r, amount: u });
        };
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: "转入余额",
        children: e.jsxs("div", {
            className: "wv-form",
            children: [
                !d.length &&
                    e.jsx("p", {
                        className: "wv-f-hint",
                        children:
                            "还没有储蓄卡可以转。信用卡不能直接转进余额。",
                    }),
                !!d.length &&
                    e.jsxs(e.Fragment, {
                        children: [
                            e.jsx("div", {
                                className: "wv-f-lbl",
                                children: "从哪张卡转",
                            }),
                            e.jsx("div", {
                                className: "wp-pick",
                                children: d.map((u) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            type: "button",
                                            className: `wp-pick-it btn-plain ${r === u.id ? "on" : ""}`,
                                            onClick: () => p(u.id),
                                            children: [
                                                e.jsx(Ae, {
                                                    card: u,
                                                    balance: u.balance,
                                                    compact: !0,
                                                }),
                                                e.jsx("span", {
                                                    className: "wp-pick-st",
                                                    children:
                                                        r === u.id
                                                            ? e.jsxs(
                                                                  e.Fragment,
                                                                  {
                                                                      children:
                                                                          [
                                                                              e.jsx(
                                                                                  Hs,
                                                                                  {
                                                                                      size: 11,
                                                                                      strokeWidth: 3,
                                                                                  },
                                                                              ),
                                                                              " 从这张",
                                                                          ],
                                                                  },
                                                              )
                                                            : "",
                                                }),
                                            ],
                                        },
                                        u.id,
                                    ),
                                ),
                            }),
                            e.jsxs("label", {
                                className: "wv-f wv-f-amt",
                                children: [
                                    e.jsx("span", { children: "转多少" }),
                                    e.jsx("input", {
                                        value: c,
                                        inputMode: "decimal",
                                        onChange: (u) =>
                                            b(
                                                u.target.value.replace(
                                                    /[^\d.]/g,
                                                    "",
                                                ),
                                            ),
                                        placeholder: "0.00",
                                    }),
                                ],
                            }),
                            x &&
                                e.jsxs("button", {
                                    type: "button",
                                    className: "wv-all btn-plain",
                                    onClick: () => b(String(x.balance)),
                                    children: [
                                        "全部转入（",
                                        Qe(x.balance),
                                        "）",
                                    ],
                                }),
                            e.jsx("p", {
                                className: "wv-f-hint",
                                children:
                                    "卡里少多少、余额就多多少，流水两边都记着。",
                            }),
                            e.jsx("button", {
                                className: "btn-ios primary wv-save",
                                onClick: n,
                                children: "转入",
                            }),
                        ],
                    }),
            ],
        }),
    });
}
function pt({ open: s, onClose: a, onSave: t, card: l, holder: o }) {
    const [i, d] = f.useState("graphite"),
        [r, p] = f.useState(null),
        c = f.useRef(null);
    if (
        (f.useEffect(() => {
            s && l && (d(l.face || "graphite"), p(l.image || null));
        }, [s, l]),
        !l)
    )
        return null;
    const b = async (x) => {
        var g;
        const n = (g = x.target.files) == null ? void 0 : g[0];
        if (((x.target.value = ""), !n)) return;
        const u = await ga(
            n,
            { aspect: 1.586, shape: "rounded", title: "卡面" },
            { note: "银行卡卡面" },
        );
        u && p(u);
    };
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: "换卡面",
        children: e.jsxs("div", {
            className: "wv-form",
            children: [
                e.jsx("div", {
                    className: "wv-form-prev",
                    children: e.jsx(Ae, {
                        card: { ...l, face: i, image: r },
                        holder: o,
                        balance: l.balance,
                        sheen: !0,
                    }),
                }),
                e.jsxs("div", {
                    className: "wv-faces",
                    children: [
                        Ys.map((x) =>
                            e.jsx(
                                "button",
                                {
                                    type: "button",
                                    className: `wv-face bc-${x.id} btn-plain ${!r && i === x.id ? "on" : ""}`,
                                    onClick: () => {
                                        (d(x.id), p(null));
                                    },
                                    children: e.jsx("small", {
                                        children: x.zh,
                                    }),
                                },
                                x.id,
                            ),
                        ),
                        e.jsxs("button", {
                            type: "button",
                            className: `wv-face wv-face-img btn-plain ${r ? "on" : ""}`,
                            onClick: () => {
                                var x;
                                return (x = c.current) == null
                                    ? void 0
                                    : x.click();
                            },
                            children: [
                                e.jsx(Ze, { size: 14 }),
                                e.jsx("small", { children: "图片" }),
                            ],
                        }),
                        e.jsx("input", {
                            ref: c,
                            type: "file",
                            accept: "image/*",
                            hidden: !0,
                            onChange: b,
                        }),
                    ],
                }),
                e.jsx("button", {
                    className: "btn-ios primary wv-save",
                    onClick: () => t({ face: i, image: r || void 0 }),
                    children: "用这个卡面",
                }),
            ],
        }),
    });
}
function We({ n: s = 5, size: a = 12, onPick: t }) {
    return e.jsx("span", {
        className: `ms-stars${t ? " pick" : ""}`,
        role: t ? "radiogroup" : void 0,
        "aria-label": `${s} 星`,
        children: [1, 2, 3, 4, 5].map((l) => {
            const o = e.jsx("svg", {
                width: a,
                height: a,
                viewBox: "0 0 24 24",
                "aria-hidden": !0,
                children: e.jsx("path", {
                    d: "M12 2.8l2.75 5.86 6.35.74-4.7 4.37 1.27 6.33L12 16.95 6.33 20.1l1.27-6.33L2.9 9.4l6.35-.74z",
                    fill: "currentColor",
                }),
            });
            return t
                ? e.jsx(
                      "button",
                      {
                          type: "button",
                          className: `btn-plain ${l <= s ? "on" : ""}`,
                          onClick: () => t(l),
                          "aria-label": `${l} 星`,
                          children: o,
                      },
                      l,
                  )
                : e.jsx("i", { className: l <= s ? "on" : "", children: o }, l);
        }),
    });
}
function Ba({ who: s, name: a, src: t, size: l = 34 }) {
    const o = { width: l, height: l, fontSize: Math.round(l * 0.4) };
    return t
        ? e.jsx("span", {
              className: "ms-ava img",
              style: o,
              children: e.jsx(de, { src: t, alt: "" }),
          })
        : e.jsx("span", {
              className: `ms-ava ${s === "shop" ? "dark" : ""}`,
              style: o,
              children: String(a || "·")
                  .replace(/\*/g, "")
                  .slice(0, 1),
          });
}
function Xs({ shop: s, size: a = 40 }) {
    return e.jsx("span", {
        className: "ms-logo",
        style: { width: a, height: a, fontSize: Math.round(a * 0.42) },
        children:
            String(s || "店")
                .replace(/官方|旗舰店|旗舰/g, "")
                .slice(0, 1) || "店",
    });
}
const Xe = (s, a = Date.now()) => {
        const t = a - s;
        if (t < 6e4) return "刚刚";
        if (t < 36e5) return `${Math.floor(t / 6e4)} 分钟前`;
        if (t < 864e5) return `${Math.floor(t / 36e5)} 小时前`;
        const l = new Date(s),
            o = new Date(a);
        return l.getFullYear() === o.getFullYear()
            ? `${l.getMonth() + 1}月${l.getDate()}日`
            : `${l.getFullYear()}年${l.getMonth() + 1}月${l.getDate()}日`;
    },
    _a = (s) => {
        const a = String(s || "我");
        return a.length <= 1 ? `${a}**` : `${a[0]}**${a[a.length - 1]}`;
    },
    Me = (s) => ({
        ...s,
        id: s.id || `snap-${Z(s).replace(/\s+/g, "-").slice(0, 40)}`,
    });
function ue(s) {
    var p, c, b, x;
    const { state: a, patch: t } = H(),
        l = a.mall || {},
        o = ((p = l.follows) == null ? void 0 : p[s]) || [],
        i = ((c = l.favorites) == null ? void 0 : c[s]) || [],
        d = ((b = l.footprints) == null ? void 0 : b[s]) || [],
        r = ((x = l.myReviews) == null ? void 0 : x[s]) || [];
    return {
        state: a,
        patch: t,
        follows: o,
        favorites: i,
        footprints: d,
        myReviews: r,
        isFollow: (n) => o.some((u) => u.shop === n),
        isFav: (n) => i.some((u) => Z(u.item) === Z(n)),
    };
}
function Ka(s) {
    const { state: a } = H();
    return f.useMemo(() => {
        var i, d, r, p, c, b, x, n;
        const t = a.mall || {},
            l = new Map(),
            o = (u) => {
                u != null && u.title && !l.has(Z(u)) && l.set(Z(u), u);
            };
        return (
            (((i = t.customProducts) == null ? void 0 : i[s]) || []).forEach(o),
            (
                ((r = (d = t.productCache) == null ? void 0 : d[s]) == null
                    ? void 0
                    : r.items) || []
            ).forEach(o),
            (
                ((c = (p = t.shopCache) == null ? void 0 : p[s]) == null
                    ? void 0
                    : c.items) || []
            ).forEach(o),
            (((b = t.follows) == null ? void 0 : b[s]) || []).forEach((u) =>
                (u.items || []).forEach(o),
            ),
            (((x = t.favorites) == null ? void 0 : x[s]) || []).forEach((u) =>
                o(u.item),
            ),
            (((n = t.footprints) == null ? void 0 : n[s]) || []).forEach((u) =>
                o(u.item),
            ),
            [...l.values()]
        );
    }, [a.mall, s]);
}
function Zs(s, a, t, l) {
    var r, p, c;
    const o = s.mall || {},
        i = (((r = o.follows) == null ? void 0 : r[a]) || []).find(
            (b) => b.shop === t,
        ),
        d = (
            ((c = (p = o.productCache) == null ? void 0 : p[a]) == null
                ? void 0
                : c.items) || []
        ).find((b) => ds(b) === t && b.shopFans);
    return mn(
        t,
        (i == null ? void 0 : i.fans) || l || (d == null ? void 0 : d.shopFans),
    );
}
function Ia(s, a, t) {
    var d, r, p;
    const l = s.mall || {},
        o = (((d = l.follows) == null ? void 0 : d[a]) || []).find(
            (c) => c.shop === t,
        );
    if (!o) return new Set();
    const i = new Set();
    for (const c of [
        (r = l.productCache) == null ? void 0 : r[a],
        (p = l.shopCache) == null ? void 0 : p[a],
    ])
        !c ||
            (c.refreshedAt || 0) < (o.at || 0) ||
            (c.items || [])
                .filter((b) => ds(b) === t)
                .forEach((b) => i.add(Z(b)));
    return i;
}
function ut(s, a) {
    const { patch: t } = H();
    f.useEffect(() => {
        s !== "me" || !(a != null && a.title) || t(hn(s, a));
    }, [s, Z(a)]);
}
function xt({ ownerId: s, item: a, onOpenShop: t }) {
    var b, x;
    const { patch: l, isFollow: o, state: i } = ue(s),
        d = V(),
        r = ds(a),
        p = o(r),
        c =
            (x = (b = i.mall) == null ? void 0 : b.reviewPool) == null
                ? void 0
                : x[Z(a)];
    return e.jsxs("section", {
        className: "m26-group ms-shoprow",
        onClick: () => t(r, a),
        role: "button",
        tabIndex: 0,
        children: [
            e.jsx(Xs, { shop: r, size: 44 }),
            e.jsxs("span", {
                className: "ms-shoprow-t",
                children: [
                    e.jsx("b", { children: r }),
                    e.jsxs("small", {
                        children: [
                            _s(r).type,
                            " · 粉丝 ",
                            Zs(i, s, r, a.shopFans),
                            c ? ` · 好评率 ${c.rate}%` : "",
                        ],
                    }),
                ],
            }),
            e.jsx("button", {
                className: `m26-mini btn-plain ${p ? "" : "dark"}`,
                onClick: (n) => {
                    (n.stopPropagation(),
                        l(Ks(s, r, { fans: a.shopFans || "" })),
                        d(p ? "已取消关注" : "已关注店铺"));
                },
                children: p ? "已关注" : "关注",
            }),
        ],
    });
}
function jt({ ownerId: s, item: a, onOpenAll: t, onOpenMine: l }) {
    var x, n, u, g;
    const { state: o, myReviews: i } = ue(s),
        d = Z(a),
        r =
            (n = (x = o.mall) == null ? void 0 : x.reviewPool) == null
                ? void 0
                : n[d],
        p = i.filter((h) => h.key === d),
        c = (u = r == null ? void 0 : r.list) == null ? void 0 : u[0],
        b = ((r == null ? void 0 : r.count) || 0) + p.length;
    return e.jsxs("section", {
        className: "m26-group ms-rvblock",
        children: [
            e.jsxs("button", {
                className: "ms-rvblock-h btn-plain",
                onClick: t,
                children: [
                    e.jsxs("b", {
                        children: ["评价", b ? ` ${b.toLocaleString()}` : ""],
                    }),
                    e.jsxs("span", {
                        children: [
                            r ? `好评率 ${r.rate}%` : "查看全部",
                            e.jsx(he, { size: 15, strokeWidth: 2 }),
                        ],
                    }),
                ],
            }),
            ((g = r == null ? void 0 : r.tags) == null ? void 0 : g.length) >
                0 &&
                e.jsx("div", {
                    className: "ms-chips",
                    children: r.tags
                        .slice(0, 4)
                        .map((h) =>
                            e.jsxs("i", { children: [h.t, " ", h.n] }, h.t),
                        ),
                }),
            p[0] &&
                e.jsx(os, {
                    r: Js(o, p[0]),
                    mine: !0,
                    compact: !0,
                    onClick: () => l(p[0].id),
                }),
            !p[0] && c && e.jsx(os, { r: c, compact: !0, onClick: t }),
            !r &&
                !p[0] &&
                e.jsx("p", {
                    className: "ms-rvblock-empty",
                    onClick: t,
                    children: "查看买过的人的评价。",
                }),
        ],
    });
}
function Js(s, a) {
    var t, l;
    return {
        ...a,
        user: a.anon ? _a(Ve(s.me) || "我") : Ve(s.me) || "我",
        avatar: a.anon ? null : (t = s.me) == null ? void 0 : t.avatar,
        spec: ((l = a.item) == null ? void 0 : l.spec) || "",
        commentCount: (a.comments || []).length,
    };
}
function os({
    r: s,
    mine: a = !1,
    compact: t = !1,
    onClick: l,
    onLike: o,
    full: i = !1,
}) {
    var p, c;
    const [d, r] = f.useState(!1);
    return e.jsxs("article", {
        className: `ms-rv${t ? " compact" : ""}${l ? " tap" : ""}`,
        onClick: l,
        children: [
            e.jsxs("header", {
                className: "ms-rv-h",
                children: [
                    e.jsx(Ba, {
                        name: s.user,
                        src: s.avatar,
                        size: t ? 28 : 34,
                    }),
                    e.jsxs("span", {
                        className: "ms-rv-who",
                        children: [
                            e.jsxs("b", {
                                children: [
                                    s.user,
                                    a &&
                                        e.jsx("em", {
                                            className: "ms-badge",
                                            children: "我的评价",
                                        }),
                                ],
                            }),
                            e.jsx(We, { n: s.stars, size: 11 }),
                        ],
                    }),
                    e.jsx("time", { children: Xe(s.at) }),
                ],
            }),
            s.spec &&
                !t &&
                e.jsx("div", { className: "ms-rv-spec", children: s.spec }),
            ((p = s.tags) == null ? void 0 : p.length) > 0 &&
                !t &&
                e.jsx("div", {
                    className: "ms-chips sm",
                    children: s.tags.map((b) => e.jsx("i", { children: b }, b)),
                }),
            s.text
                ? e.jsxs("p", {
                      className: `ms-rv-t${t || (!i && !d) ? " clamp" : ""}`,
                      onClick: !l && !i ? () => r((b) => !b) : void 0,
                      children: [s.text, e.jsx(ae, { text: s.text })],
                  })
                : e.jsx("p", {
                      className: "ms-rv-t muted",
                      children: "该用户未填写文字评价。",
                  }),
            ((c = s.photos) == null ? void 0 : c.length) > 0 &&
                e.jsx("div", {
                    className: `ms-photos n${Math.min(s.photos.length, 3)}`,
                    children: s.photos
                        .slice(0, t ? 3 : 9)
                        .map((b, x) =>
                            e.jsx(
                                "span",
                                { children: e.jsx(de, { src: b, alt: "" }) },
                                x,
                            ),
                        ),
                }),
            s.append &&
                !t &&
                e.jsxs("div", {
                    className: "ms-rv-append",
                    children: [
                        e.jsxs("small", {
                            children: ["使用 ", s.appendDays, " 天后追评"],
                        }),
                        s.append,
                    ],
                }),
            s.shopReply &&
                !t &&
                e.jsxs("div", {
                    className: "ms-rv-reply",
                    children: [
                        e.jsx("b", { children: "商家回复：" }),
                        s.shopReply,
                    ],
                }),
            !t &&
                e.jsxs("footer", {
                    className: "ms-rv-f",
                    onClick: (b) => b.stopPropagation(),
                    children: [
                        e.jsxs("button", {
                            className: `btn-plain ${s.liked ? "on" : ""}`,
                            onClick: o,
                            children: [
                                e.jsx(Tn, { size: 14, strokeWidth: 1.9 }),
                                s.likes + (s.liked ? 1 : 0) || "有用",
                            ],
                        }),
                        s.commentCount != null &&
                            e.jsxs("button", {
                                className: "btn-plain",
                                onClick: l,
                                children: [
                                    e.jsx(Sa, { size: 14, strokeWidth: 1.9 }),
                                    s.commentCount || "评论",
                                ],
                            }),
                    ],
                }),
            t &&
                s.commentCount > 0 &&
                e.jsxs("div", {
                    className: "ms-rv-more",
                    children: [
                        s.commentCount,
                        " 条评论",
                        e.jsx(he, { size: 13, strokeWidth: 2 }),
                    ],
                }),
        ],
    });
}
function bt({ ownerId: s, item: a, onBack: t, onOpenMine: l }) {
    var F, T, C;
    const { state: o, patch: i, myReviews: d } = ue(s),
        r = V(),
        p = Z(a),
        c =
            (T = (F = o.mall) == null ? void 0 : F.reviewPool) == null
                ? void 0
                : T[p],
        b = d.filter(($) => $.key === p),
        [x, n] = f.useState(!1),
        [u, g] = f.useState(""),
        [h, m] = f.useState("all"),
        v = async () => {
            (n(!0), g(""));
            const $ = await pn(o, a);
            (n(!1), $.ok ? i(un(p, $.pool)) : g($.err));
        };
    f.useEffect(() => {
        !c && !x && v();
    }, [p]);
    const k = ($) =>
            i((L) => {
                var M;
                const W = (M = L.mall.reviewPool) == null ? void 0 : M[p];
                return W
                    ? {
                          mall: {
                              ...L.mall,
                              reviewPool: {
                                  ...L.mall.reviewPool,
                                  [p]: {
                                      ...W,
                                      list: W.list.map((S) =>
                                          S.id === $
                                              ? { ...S, liked: !S.liked }
                                              : S,
                                      ),
                                  },
                              },
                          },
                      }
                    : {};
            }),
        w = ((c == null ? void 0 : c.list) || []).filter(
            ($) =>
                h === "all" ||
                (h === "append" ? $.append : h === "bad" ? $.stars <= 3 : !0),
        ),
        y = ((c == null ? void 0 : c.rate) || 96) / 20,
        A = [
            { id: "all", zh: "全部" },
            { id: "append", zh: "追评" },
            { id: "bad", zh: "中差评" },
        ];
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, {
                title: "商品评价",
                sub: c ? `${(c.count + b.length).toLocaleString()} 条` : void 0,
                onBack: t,
            }),
            e.jsxs("section", {
                className: "m26-group ms-sum",
                children: [
                    e.jsxs("div", {
                        className: "ms-sum-rate",
                        children: [
                            e.jsxs("b", {
                                children: [
                                    c ? c.rate : "—",
                                    e.jsx("small", { children: "%" }),
                                ],
                            }),
                            e.jsx("span", { children: "好评率" }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "ms-sum-sub",
                        children: [
                            ["描述相符", y + 0.06],
                            ["物流服务", y - 0.12],
                            ["服务态度", y - 0.04],
                        ].map(([$, L]) =>
                            e.jsxs(
                                "span",
                                {
                                    children: [
                                        e.jsx("em", { children: $ }),
                                        e.jsx("i", {
                                            children: e.jsx("u", {
                                                style: {
                                                    width: `${Math.max(40, Math.min(100, L * 20))}%`,
                                                },
                                            }),
                                        }),
                                        e.jsx("b", {
                                            children: c
                                                ? Math.min(5, L).toFixed(1)
                                                : "—",
                                        }),
                                    ],
                                },
                                $,
                            ),
                        ),
                    }),
                ],
            }),
            ((C = c == null ? void 0 : c.tags) == null ? void 0 : C.length) >
                0 &&
                e.jsx("div", {
                    className: "ms-chips wrap",
                    children: c.tags.map(($) =>
                        e.jsxs("i", { children: [$.t, " ", $.n] }, $.t),
                    ),
                }),
            e.jsx("div", {
                className: "ms-seg",
                role: "tablist",
                children: A.map(($) =>
                    e.jsx(
                        "button",
                        {
                            role: "tab",
                            "aria-selected": h === $.id,
                            className: `btn-plain ${h === $.id ? "on" : ""}`,
                            onClick: () => m($.id),
                            children: $.zh,
                        },
                        $.id,
                    ),
                ),
            }),
            b.map(($) =>
                e.jsx(
                    "div",
                    {
                        className: "ms-rv-wrap",
                        children: e.jsx(os, {
                            r: Js(o, $),
                            mine: !0,
                            onClick: () => l($.id),
                            onLike: () => {},
                        }),
                    },
                    $.id,
                ),
            ),
            x &&
                e.jsxs("div", {
                    className: "ms-loading",
                    children: [
                        e.jsx(ys, { size: 16, className: "spin" }),
                        "正在载入评价",
                    ],
                }),
            u &&
                !x &&
                e.jsxs("div", {
                    className: "ms-loading",
                    children: [
                        u,
                        e.jsx("button", {
                            className: "m26-mini dark btn-plain",
                            onClick: v,
                            children: "重试",
                        }),
                    ],
                }),
            w.map(($) =>
                e.jsx(
                    "div",
                    {
                        className: "ms-rv-wrap",
                        children: e.jsx(os, { r: $, onLike: () => k($.id) }),
                    },
                    $.id,
                ),
            ),
            c &&
                !w.length &&
                e.jsx("div", {
                    className: "m26-emptyblock sm",
                    children: e.jsx("b", { children: "暂无这类评价" }),
                }),
            c &&
                e.jsx("button", {
                    className: "ms-more-btn btn-plain",
                    onClick: () => {
                        (c.mini || r("已为你换一批评价"), v());
                    },
                    disabled: x,
                    children: c.mini ? "加载更多评价" : "换一批评价",
                }),
        ],
    });
}
function ft({ ownerId: s, order: a, onBack: t, onDone: l }) {
    const { state: o, patch: i } = ue(s),
        { mallOrderPatch: d } = H(),
        r = V(),
        p = (a == null ? void 0 : a.items) || [],
        [c, b] = f.useState(() =>
            p.map(() => ({ stars: 5, tags: [], text: "", photos: [] })),
        ),
        [x, n] = f.useState(5),
        [u, g] = f.useState(5),
        [h, m] = f.useState(!1),
        [v, k] = f.useState(!1),
        w = f.useRef(null),
        [y, A] = f.useState(0),
        F = ($, L) =>
            b((W) => W.map((M, S) => (S === $ ? { ...M, ...L(M) } : M))),
        T = async ($) => {
            const L = [...($.target.files || [])].slice(
                0,
                6 - c[y].photos.length,
            );
            $.target.value = "";
            for (const W of L) {
                const M = await Ns(W, { note: "商品评价图" });
                M && F(y, (S) => ({ photos: [...S.photos, M].slice(0, 6) }));
            }
        },
        C = () => {
            var M;
            if (v) return;
            k(!0);
            const $ = Date.now(),
                L = p.map((S, j) => ({
                    id: va("my"),
                    key: Z(S),
                    item: {
                        ...xn(S),
                        ...(S.color || S.size || S.spec
                            ? {
                                  spec: [S.color, S.size, S.spec]
                                      .filter(Boolean)
                                      .join(" / "),
                              }
                            : null),
                    },
                    orderId: a.id,
                    ...c[j],
                    logistics: x,
                    service: u,
                    anon: h,
                    at: $,
                    likes: 0,
                    comments: [],
                    gen: "pending",
                    dueAt: $ + (60 + Math.floor(Math.random() * 120)) * 1e3,
                    rounds: 0,
                    seenAt: $,
                }));
            i(jn(s, L));
            const W = c.reduce((S, j) => S + j.stars, 0) / (c.length || 1);
            (d(s, "product", a.id, {
                myReview: {
                    mood: W >= 4 ? "good" : W >= 3 ? "ok" : "bad",
                    text: ((M = c[0]) == null ? void 0 : M.text) || "",
                    at: $,
                    ids: L.map((S) => S.id),
                },
            }),
                r("评价已发布"),
                l(L[0].id));
        };
    return a
        ? e.jsxs("div", {
              className: "mall-view m26-page",
              children: [
                  e.jsx(X, { title: "发表评价", onBack: t }),
                  p.map(($, L) => {
                      const W = c[L];
                      return e.jsxs(
                          "section",
                          {
                              className: "m26-group ms-cp",
                              children: [
                                  e.jsxs("div", {
                                      className: "ms-cp-item",
                                      children: [
                                          e.jsx("span", {
                                              className: "m26-thumb sm",
                                              children: e.jsx(ne, {
                                                  item: $,
                                                  size: 26,
                                              }),
                                          }),
                                          e.jsxs("span", {
                                              children: [
                                                  e.jsx("b", {
                                                      children: $.title,
                                                  }),
                                                  e.jsx("small", {
                                                      children: [
                                                          $.brand,
                                                          $.color,
                                                          $.size,
                                                          $.spec,
                                                      ]
                                                          .filter(Boolean)
                                                          .join(" · "),
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  e.jsxs("div", {
                                      className: "ms-cp-stars",
                                      children: [
                                          e.jsx("span", {
                                              children: "商品评分",
                                          }),
                                          e.jsx(We, {
                                              n: W.stars,
                                              size: 26,
                                              onPick: (M) =>
                                                  F(L, () => ({ stars: M })),
                                          }),
                                          e.jsx("em", {
                                              children: ws[W.stars],
                                          }),
                                      ],
                                  }),
                                  e.jsx("div", {
                                      className: "ms-chips pick",
                                      children: rn(pe($)).map((M) => {
                                          const S = W.tags.includes(M);
                                          return e.jsx(
                                              "button",
                                              {
                                                  className: `btn-plain ${S ? "on" : ""}`,
                                                  onClick: () =>
                                                      F(L, (j) => ({
                                                          tags: S
                                                              ? j.tags.filter(
                                                                    (z) =>
                                                                        z !== M,
                                                                )
                                                              : [
                                                                    ...j.tags,
                                                                    M,
                                                                ].slice(0, 5),
                                                      })),
                                                  children: M,
                                              },
                                              M,
                                          );
                                      }),
                                  }),
                                  e.jsxs("div", {
                                      className: "ms-cp-box",
                                      children: [
                                          e.jsx("textarea", {
                                              value: W.text,
                                              maxLength: 500,
                                              onChange: (M) =>
                                                  F(L, () => ({
                                                      text: M.target.value,
                                                  })),
                                              placeholder:
                                                  "分享使用感受，例如质量、尺码、使用体验，帮助其他买家选择（选填）",
                                          }),
                                          e.jsxs("div", {
                                              className: "ms-cp-photos",
                                              children: [
                                                  W.photos.map((M, S) =>
                                                      e.jsxs(
                                                          "span",
                                                          {
                                                              className:
                                                                  "ms-cp-ph",
                                                              children: [
                                                                  e.jsx(de, {
                                                                      src: M,
                                                                      alt: "",
                                                                  }),
                                                                  e.jsx(
                                                                      "button",
                                                                      {
                                                                          className:
                                                                              "btn-plain",
                                                                          onClick:
                                                                              () =>
                                                                                  F(
                                                                                      L,
                                                                                      (
                                                                                          j,
                                                                                      ) => ({
                                                                                          photos: j.photos.filter(
                                                                                              (
                                                                                                  z,
                                                                                                  O,
                                                                                              ) =>
                                                                                                  O !==
                                                                                                  S,
                                                                                          ),
                                                                                      }),
                                                                                  ),
                                                                          "aria-label":
                                                                              "移除",
                                                                          children:
                                                                              e.jsx(
                                                                                  cs,
                                                                                  {
                                                                                      size: 11,
                                                                                      strokeWidth: 2.6,
                                                                                  },
                                                                              ),
                                                                      },
                                                                  ),
                                                              ],
                                                          },
                                                          S,
                                                      ),
                                                  ),
                                                  W.photos.length < 6 &&
                                                      e.jsxs("button", {
                                                          className:
                                                              "ms-cp-add btn-plain",
                                                          onClick: () => {
                                                              var M;
                                                              (A(L),
                                                                  (M =
                                                                      w.current) ==
                                                                      null ||
                                                                      M.click());
                                                          },
                                                          children: [
                                                              e.jsx(_e, {
                                                                  size: 18,
                                                                  strokeWidth: 1.8,
                                                              }),
                                                              e.jsx("small", {
                                                                  children:
                                                                      "添加图片",
                                                              }),
                                                          ],
                                                      }),
                                                  e.jsxs("small", {
                                                      className: "ms-cp-count",
                                                      children: [
                                                          W.text.length,
                                                          "/500",
                                                      ],
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              ],
                          },
                          L,
                      );
                  }),
                  e.jsxs("section", {
                      className: "m26-group",
                      children: [
                          e.jsx("div", {
                              className: "m26-group-h",
                              children: e.jsx("b", { children: "店铺评分" }),
                          }),
                          e.jsxs("div", {
                              className: "ms-cp-stars row",
                              children: [
                                  e.jsx("span", { children: "物流服务" }),
                                  e.jsx(We, { n: x, size: 22, onPick: n }),
                                  e.jsx("em", { children: ws[x] }),
                              ],
                          }),
                          e.jsxs("div", {
                              className: "ms-cp-stars row",
                              children: [
                                  e.jsx("span", { children: "服务态度" }),
                                  e.jsx(We, { n: u, size: 22, onPick: g }),
                                  e.jsx("em", { children: ws[u] }),
                              ],
                          }),
                      ],
                  }),
                  e.jsx("section", {
                      className: "m26-group",
                      children: e.jsxs("button", {
                          className: "m26-row btn-plain tap",
                          onClick: () => m(($) => !$),
                          children: [
                              e.jsx("span", {
                                  className: "m26-row-l",
                                  children: "匿名评价",
                              }),
                              e.jsx("span", {
                                  className: "m26-row-v",
                                  children: e.jsx("small", {
                                      children: h
                                          ? `昵称将显示为 ${_a(Ve(o.me) || "我")}`
                                          : "关闭时显示你的昵称和头像",
                                  }),
                              }),
                              e.jsx("span", {
                                  className: `ios-switch ${h ? "on" : ""}`,
                              }),
                          ],
                      }),
                  }),
                  e.jsx(qe, {
                      children: e.jsx("button", {
                          className: "m26-cta btn-plain",
                          disabled: v,
                          onClick: C,
                          children: "发布评价",
                      }),
                  }),
                  e.jsx("input", {
                      ref: w,
                      type: "file",
                      accept: "image/*",
                      multiple: !0,
                      hidden: !0,
                      onChange: T,
                  }),
              ],
          })
        : e.jsxs("div", {
              className: "mall-view",
              children: [
                  e.jsx(X, { title: "发表评价", onBack: t }),
                  e.jsx("div", {
                      className: "m26-emptyblock sm",
                      children: e.jsx("b", { children: "找不到这个订单" }),
                  }),
              ],
          });
}
function gt({ ownerId: s, reviewId: a, onBack: t, onOpenProduct: l }) {
    const { state: o, patch: i, myReviews: d } = ue(s),
        r = V(),
        p = Le(15e3),
        c = d.find((j) => j.id === a),
        [b, x] = f.useState(""),
        [n, u] = f.useState(null),
        g = f.useRef(!1),
        [h, m] = f.useState(!1),
        [v, k] = f.useState(null),
        w = f.useRef(null),
        y = f.useRef(o);
    y.current = o;
    const A = async (j) => {
        var _, P;
        if (g.current) return;
        const z = (
            ((P = (_ = y.current.mall) == null ? void 0 : _.myReviews) == null
                ? void 0
                : P[s]) || []
        ).find((D) => D.id === a);
        if (!z) return;
        ((g.current = !0), m(!0), i(Pe(s, a, () => ({ gen: "running" }))));
        const O = await bn(y.current, s, z);
        if (((g.current = !1), m(!1), !O.ok)) {
            (i(
                Pe(s, a, () => ({
                    gen: z.gen === "running" ? "pending" : z.gen,
                })),
            ),
                j && r(O.err));
            return;
        }
        (i(
            Pe(s, a, (D) => ({
                comments: [
                    ...(D.comments || []).map((I) =>
                        I.who === "me" ? { ...I, answered: !0 } : I,
                    ),
                    ...O.comments,
                ],
                gen: "done",
                rounds: (D.rounds || 0) + 1,
                seenAt: Date.now(),
            })),
        ),
            j && !O.comments.length && r("暂时没有新评论"));
    };
    if (
        (f.useEffect(() => {
            c &&
                (c.gen === "pending" || c.gen === "running") &&
                !(c.comments || []).length &&
                p >= (c.dueAt || 0) &&
                A(!1);
        }, [p, c == null ? void 0 : c.gen]),
        f.useEffect(() => {
            c && i(Pe(s, a, () => ({ seenAt: Date.now() })));
        }, [((c == null ? void 0 : c.comments) || []).length]),
        !c)
    )
        return e.jsxs("div", {
            className: "mall-view",
            children: [
                e.jsx(X, { title: "评价详情", onBack: t }),
                e.jsx("div", {
                    className: "m26-emptyblock sm",
                    children: e.jsx("b", { children: "这条评价已删除" }),
                }),
            ],
        });
    const F = Js(o, c),
        T = c.comments || [],
        C = Object.fromEntries(T.map((j) => [j.id, j])),
        $ = (j) => (o.characters || []).find((z) => z.id === j),
        L = () => {
            const j = b.trim();
            if (!j) return;
            const z = {
                id: va("cm"),
                who: "me",
                name: F.user,
                text: j,
                at: Date.now(),
                likes: 0,
                ...(n ? { replyTo: n.id } : null),
            };
            (i(Pe(s, a, (O) => ({ comments: [...(O.comments || []), z] }))),
                x(""),
                u(null));
        },
        W = (j) =>
            i(
                Pe(s, a, (z) => ({
                    comments: z.comments.map((O) =>
                        O.id === j ? { ...O, liked: !O.liked } : O,
                    ),
                })),
            ),
        M = !T.length && c.gen !== "done",
        S = () => {
            var j;
            return {
                platform: "mall",
                kind: "review",
                ownerId: s,
                title: c.item.title,
                text: c.text || "",
                iconKey: c.item.iconKey,
                image:
                    ((j = c.photos) == null ? void 0 : j[0]) ||
                    c.item.image ||
                    "",
                meta: `${c.stars} 星${T.length ? ` · ${T.length} 条评论` : ""}`,
                review: {
                    stars: c.stars,
                    tags: c.tags,
                    comments: T.map((z) => {
                        const O = z.replyTo ? C[z.replyTo] : null,
                            _ = (P) => (P.charId ? J($(P.charId)) : P.name);
                        return {
                            who: z.who,
                            name: _(z),
                            charId: z.charId,
                            text: z.text,
                            ...(O
                                ? O.who === "me"
                                    ? { to: "__me" }
                                    : { to: _(O), toCharId: O.charId }
                                : null),
                        };
                    }),
                },
            };
        };
    return e.jsxs("div", {
        className: "mall-view m26-page ms-rd",
        children: [
            e.jsx(X, {
                title: "评价详情",
                onBack: t,
                right: e.jsxs(e.Fragment, {
                    children: [
                        e.jsx("button", {
                            className: "mall-icon-btn btn-plain",
                            onClick: () => k(S()),
                            "aria-label": "转发",
                            children: e.jsx(Cs, { size: 16, strokeWidth: 1.9 }),
                        }),
                        e.jsx("button", {
                            className: "mall-icon-btn btn-plain",
                            onClick: () => A(!0),
                            disabled: h,
                            "aria-label": "刷新评论",
                            children: e.jsx(ys, {
                                size: 16,
                                strokeWidth: 1.9,
                                className: h ? "spin" : "",
                            }),
                        }),
                    ],
                }),
            }),
            e.jsxs("button", {
                className: "m26-group ms-rd-item btn-plain",
                onClick: () => (l == null ? void 0 : l(Me(c.item))),
                children: [
                    e.jsx("span", {
                        className: "m26-thumb sm",
                        children: e.jsx(ne, { item: c.item, size: 26 }),
                    }),
                    e.jsxs("span", {
                        children: [
                            e.jsx("b", { children: c.item.title }),
                            e.jsx("small", {
                                children: [c.item.brand, c.item.spec]
                                    .filter(Boolean)
                                    .join(" · "),
                            }),
                        ],
                    }),
                    e.jsxs("em", {
                        children: [
                            "¥",
                            Number(c.item.price || 0).toLocaleString(),
                        ],
                    }),
                ],
            }),
            e.jsxs("section", {
                className: "m26-group ms-rd-card",
                children: [
                    e.jsx(os, {
                        r: { ...F, commentCount: void 0 },
                        mine: !0,
                        full: !0,
                        onLike: () => i(Pe(s, a, (j) => ({ liked: !j.liked }))),
                    }),
                    e.jsxs("div", {
                        className: "ms-rd-score",
                        children: [
                            e.jsxs("span", {
                                children: [
                                    "物流服务 ",
                                    e.jsx(We, { n: c.logistics, size: 10 }),
                                ],
                            }),
                            e.jsxs("span", {
                                children: [
                                    "服务态度 ",
                                    e.jsx(We, { n: c.service, size: 10 }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs("section", {
                className: "m26-group ms-cm",
                children: [
                    e.jsxs("div", {
                        className: "m26-group-h",
                        children: [
                            e.jsxs("b", {
                                children: [
                                    "评论",
                                    T.length ? ` ${T.length}` : "",
                                ],
                            }),
                            h &&
                                e.jsx("span", {
                                    className: "m26-group-sub",
                                    children: "正在刷新",
                                }),
                        ],
                    }),
                    M &&
                        e.jsx("p", {
                            className: "ms-cm-empty",
                            children: h
                                ? "正在载入评论"
                                : "评价已发布，评论会陆续出现。",
                        }),
                    !M &&
                        !T.length &&
                        e.jsx("p", {
                            className: "ms-cm-empty",
                            children: "还没有评论。",
                        }),
                    T.map((j) => {
                        const z = j.charId ? $(j.charId) : null,
                            O = j.replyTo ? C[j.replyTo] : null;
                        return e.jsxs(
                            "div",
                            {
                                className: "ms-cm-row",
                                children: [
                                    e.jsx(Ba, {
                                        who: j.who,
                                        name: j.name,
                                        src:
                                            j.who === "me"
                                                ? F.avatar
                                                : z == null
                                                  ? void 0
                                                  : z.avatar,
                                        size: 30,
                                    }),
                                    e.jsxs("div", {
                                        className: "ms-cm-b",
                                        children: [
                                            e.jsxs("div", {
                                                className: "ms-cm-n",
                                                children: [
                                                    z ? J(z) : j.name,
                                                    j.who === "shop" &&
                                                        e.jsx("em", {
                                                            className:
                                                                "ms-badge dark",
                                                            children: "商家",
                                                        }),
                                                    j.who === "me" &&
                                                        e.jsx("em", {
                                                            className:
                                                                "ms-badge",
                                                            children: "作者",
                                                        }),
                                                ],
                                            }),
                                            e.jsxs("p", {
                                                children: [
                                                    O &&
                                                        e.jsxs("span", {
                                                            className:
                                                                "ms-cm-to",
                                                            children: [
                                                                "回复 ",
                                                                O.who === "me"
                                                                    ? F.user
                                                                    : O.charId
                                                                      ? J(
                                                                            $(
                                                                                O.charId,
                                                                            ),
                                                                        )
                                                                      : O.name,
                                                                "：",
                                                            ],
                                                        }),
                                                    j.text,
                                                    e.jsx(ae, { text: j.text }),
                                                ],
                                            }),
                                            e.jsxs("div", {
                                                className: "ms-cm-f",
                                                children: [
                                                    e.jsx("time", {
                                                        children: Xe(j.at, p),
                                                    }),
                                                    j.who !== "me" &&
                                                        e.jsx("button", {
                                                            className:
                                                                "btn-plain",
                                                            onClick: () => {
                                                                var _;
                                                                (u(j),
                                                                    (_ =
                                                                        w.current) ==
                                                                        null ||
                                                                        _.focus());
                                                            },
                                                            children: "回复",
                                                        }),
                                                    e.jsxs("button", {
                                                        className: `btn-plain ms-cm-like ${j.liked ? "on" : ""}`,
                                                        onClick: () => W(j.id),
                                                        children: [
                                                            e.jsx(Us, {
                                                                size: 13,
                                                                strokeWidth: 2,
                                                                fill: j.liked
                                                                    ? "currentColor"
                                                                    : "none",
                                                            }),
                                                            (j.likes || 0) +
                                                                (j.liked
                                                                    ? 1
                                                                    : 0) || "",
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            j.id,
                        );
                    }),
                ],
            }),
            e.jsx("div", {
                className: "m26-bar ms-cm-bar",
                children: e.jsxs("div", {
                    className: "m26-bar-in",
                    children: [
                        n &&
                            e.jsxs("button", {
                                className: "ms-cm-chip btn-plain",
                                onClick: () => u(null),
                                children: [
                                    "回复 ",
                                    n.charId ? J($(n.charId)) : n.name,
                                    e.jsx(cs, { size: 11, strokeWidth: 2.6 }),
                                ],
                            }),
                        e.jsx("input", {
                            ref: w,
                            value: b,
                            maxLength: 200,
                            onChange: (j) => x(j.target.value),
                            onKeyDown: (j) => {
                                j.key === "Enter" && L();
                            },
                            placeholder: n ? "写下你的回复" : "说点什么",
                        }),
                        e.jsx("button", {
                            className: "m26-cta btn-plain",
                            disabled: !b.trim(),
                            onClick: L,
                            children: "发送",
                        }),
                    ],
                }),
            }),
            e.jsx(Na, { open: !!v, card: v, onClose: () => k(null) }),
        ],
    });
}
function Nt({ ownerId: s, onOpen: a }) {
    var x;
    const {
            follows: t,
            favorites: l,
            footprints: o,
            myReviews: i,
            state: d,
        } = ue(s),
        p =
            s === "me"
                ? 0
                : (
                      ((x = d.mall.productOrders) == null ? void 0 : x[s]) || []
                  ).filter((n) => n.review).length,
        c = i.reduce(
            (n, u) =>
                n +
                (u.comments || []).filter(
                    (g) => g.who !== "me" && g.at > (u.seenAt || 0),
                ).length,
            0,
        ),
        b = [
            { k: "favorites", zh: "收藏", n: l.length },
            { k: "follows", zh: "关注店铺", n: t.length },
            { k: "footprints", zh: "足迹", n: o.length },
            { k: "myreviews", zh: "评价", n: i.length + p, dot: c },
        ];
    return e.jsx("div", {
        className: "ms-shelf",
        children: b.map((n) =>
            e.jsxs(
                "button",
                {
                    className: "btn-plain",
                    onClick: () => a(n.k),
                    children: [
                        e.jsxs("b", {
                            children: [
                                n.n,
                                n.dot > 0 &&
                                    e.jsx("em", {
                                        className: "ms-dot",
                                        "aria-label": `${n.dot} 条新评论`,
                                    }),
                            ],
                        }),
                        e.jsx("span", { children: n.zh }),
                    ],
                },
                n.k,
            ),
        ),
    });
}
const qa = {
    平台自营: "LITOT SELECT",
    品牌旗舰店: "FLAGSHIP STORE",
    品牌授权店: "AUTHORIZED STORE",
    买手店: "SELECT SHOP",
    个人店铺: "INDEPENDENT STORE",
};
function vt({ n: s, item: a, isNew: t, onClick: l }) {
    return e.jsxs("button", {
        className: "ms-cat btn-plain",
        onClick: l,
        children: [
            e.jsx("span", {
                className: "ms-cat-n",
                children: String(s).padStart(2, "0"),
            }),
            e.jsx("span", {
                className: "ms-cat-pic",
                children: e.jsx(ne, { item: a, size: 30 }),
            }),
            e.jsxs("span", {
                className: "ms-cat-t",
                children: [
                    e.jsxs("b", {
                        children: [
                            t && e.jsx("i", { children: "NEW" }),
                            a.title,
                        ],
                    }),
                    (a.eyebrow || a.desc) &&
                        e.jsx("small", { children: a.eyebrow || a.desc }),
                ],
            }),
            e.jsxs("span", {
                className: "ms-cat-p",
                children: ["¥", Number(a.price || 0).toLocaleString()],
            }),
        ],
    });
}
function kt({ ownerId: s, shop: a, seed: t, onBack: l, onOpenProduct: o }) {
    var S;
    const { patch: i, isFollow: d, follows: r, state: p } = ue(s),
        c = V(),
        x = Ka(s).filter((j) => ds(j) === a),
        n = r.find((j) => j.shop === a),
        u = d(a),
        g = Zs(
            p,
            s,
            a,
            (t == null ? void 0 : t.shopFans) ||
                ((S = x.find((j) => j.shopFans)) == null ? void 0 : S.shopFans),
        ),
        h = _s(a),
        m = x
            .map((j) => {
                var z, O;
                return (O = (z = p.mall) == null ? void 0 : z.reviewPool) ==
                    null
                    ? void 0
                    : O[Z(j)];
            })
            .filter(Boolean),
        v = m.length
            ? Math.round(m.reduce((j, z) => j + z.rate, 0) / m.length)
            : Math.round(h.scores[0].v * 20 - 1),
        k = Ia(p, s, a),
        w = x.filter((j) => k.has(Z(j))).length,
        [y, A] = f.useState("pick"),
        [F, T] = f.useState("mix"),
        C =
            y === "new"
                ? x.filter((j) => k.has(Z(j)))
                : y === "all" && F !== "mix"
                  ? [...x].sort((j, z) =>
                        F === "up" ? j.price - z.price : z.price - j.price,
                    )
                  : x,
        $ = y === "pick" ? C[0] : null,
        L = $ ? C.slice(1) : C,
        W = () => {
            (i(Ks(s, a, { fans: (t == null ? void 0 : t.shopFans) || "" })),
                c(u ? "已取消关注" : "已关注店铺"));
        },
        M = [
            ["pick", "精选"],
            ["all", "全部宝贝"],
            ["new", "上新"],
        ];
    return e.jsxs("div", {
        className: "mall-view m26-page ms-store",
        children: [
            e.jsx(X, { title: "", onBack: l }),
            e.jsxs("header", {
                className: "ms-st",
                children: [
                    e.jsxs("div", {
                        className: "ms-st-k",
                        children: [
                            qa[h.type] || "STORE",
                            " · EST. ",
                            new Date().getFullYear() - h.years,
                        ],
                    }),
                    e.jsx("h1", { className: "ms-st-name", children: a }),
                    e.jsxs("div", {
                        className: "ms-st-row",
                        children: [
                            e.jsx(Xs, { shop: a, size: 30 }),
                            e.jsxs("span", {
                                children: [
                                    h.type,
                                    " · 开店 ",
                                    h.years,
                                    " 年",
                                    n ? ` · ${Xe(n.at)}关注` : "",
                                ],
                            }),
                            e.jsx("button", {
                                className: `ms-st-follow btn-plain ${u ? "on" : ""}`,
                                onClick: W,
                                children: u ? "已关注" : "关注",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "ms-st-figs",
                        children: [
                            e.jsxs("span", {
                                children: [
                                    e.jsx("b", { children: g }),
                                    e.jsx("small", { children: "粉丝" }),
                                ],
                            }),
                            e.jsxs("span", {
                                children: [
                                    e.jsx("b", { children: x.length }),
                                    e.jsx("small", { children: "宝贝" }),
                                ],
                            }),
                            e.jsxs("span", {
                                children: [
                                    e.jsxs("b", {
                                        children: [
                                            v,
                                            e.jsx("em", { children: "%" }),
                                        ],
                                    }),
                                    e.jsx("small", { children: "好评率" }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("div", {
                        className: "ms-st-sc",
                        children: h.scores.map((j) =>
                            e.jsxs(
                                "span",
                                {
                                    children: [
                                        j.l,
                                        e.jsx("b", {
                                            children: j.v.toFixed(1),
                                        }),
                                        e.jsx("i", {
                                            className:
                                                j.rel === "高" ? "hi" : "",
                                            children: j.rel,
                                        }),
                                    ],
                                },
                                j.l,
                            ),
                        ),
                    }),
                    (n == null ? void 0 : n.note) &&
                        e.jsxs("div", {
                            className: "inner-note",
                            children: [n.note, e.jsx(ae, { text: n.note })],
                        }),
                ],
            }),
            e.jsxs("nav", {
                className: "ms-st-tabs",
                role: "tablist",
                children: [
                    M.map(([j, z]) =>
                        e.jsxs(
                            "button",
                            {
                                role: "tab",
                                "aria-selected": y === j,
                                className: `btn-plain ${y === j ? "on" : ""}`,
                                onClick: () => A(j),
                                children: [
                                    z,
                                    j === "new" &&
                                        w > 0 &&
                                        e.jsx("sup", { children: w }),
                                ],
                            },
                            j,
                        ),
                    ),
                    y === "all" &&
                        x.length > 1 &&
                        e.jsx("button", {
                            className: "ms-st-sort btn-plain",
                            onClick: () =>
                                T((j) =>
                                    j === "mix"
                                        ? "up"
                                        : j === "up"
                                          ? "down"
                                          : "mix",
                                ),
                            children:
                                F === "mix"
                                    ? "综合"
                                    : F === "up"
                                      ? "价格 ↑"
                                      : "价格 ↓",
                        }),
                ],
            }),
            $ &&
                e.jsxs("button", {
                    className: "ms-feat btn-plain",
                    onClick: () => o(Me($)),
                    children: [
                        e.jsxs("span", {
                            className: "ms-feat-pic",
                            children: [
                                k.has(Z($)) && e.jsx("i", { children: "NEW" }),
                                e.jsx(ne, { item: $, size: 110 }),
                            ],
                        }),
                        e.jsx("span", {
                            className: "ms-feat-k",
                            children: "NO.01 · 店长推荐",
                        }),
                        e.jsx("span", {
                            className: "ms-feat-t",
                            children: $.title,
                        }),
                        ($.eyebrow || $.desc) &&
                            e.jsx("span", {
                                className: "ms-feat-d",
                                children: $.desc || $.eyebrow,
                            }),
                        e.jsxs("span", {
                            className: "ms-feat-f",
                            children: [
                                e.jsxs("b", {
                                    children: [
                                        "¥",
                                        Number($.price || 0).toLocaleString(),
                                    ],
                                }),
                                e.jsxs("em", {
                                    children: [
                                        "查看详情",
                                        e.jsx(he, { size: 14, strokeWidth: 2 }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            L.length > 0 &&
                e.jsx("div", {
                    className: "ms-cats",
                    children: L.map((j, z) =>
                        e.jsx(
                            vt,
                            {
                                n: z + ($ ? 2 : 1),
                                item: j,
                                isNew: y !== "new" && k.has(Z(j)),
                                onClick: () => o(Me(j)),
                            },
                            Z(j),
                        ),
                    ),
                }),
            !C.length &&
                e.jsxs("div", {
                    className: "ms-st-empty",
                    children: [
                        e.jsx("b", {
                            children: y === "new" ? "暂无上新" : "暂无在售商品",
                        }),
                        e.jsx("span", {
                            children: u
                                ? "刷新商城时，会优先推荐这家店的新品。"
                                : "关注后，刷新商城时会优先推荐这家店的新品。",
                        }),
                    ],
                }),
        ],
    });
}
function yt({ ownerId: s, onBack: a, onOpenProduct: t }) {
    var p;
    const { favorites: l, patch: o } = ue(s),
        i = V(),
        [d, r] = f.useState(null);
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, {
                title: "收藏夹",
                sub: l.length ? `${l.length} 件商品` : void 0,
                onBack: a,
            }),
            !l.length &&
                e.jsxs("div", {
                    className: "m26-emptyblock sm",
                    children: [
                        e.jsx("span", {
                            className: "m26-emptyblock-ic",
                            children: e.jsx(Us, { size: 24, strokeWidth: 1.7 }),
                        }),
                        e.jsx("b", { children: "还没有收藏" }),
                        e.jsx("span", {
                            children:
                                "在商品详情页点「收藏」，喜欢的东西会放在这里。",
                        }),
                    ],
                }),
            e.jsx("div", {
                className: "m26-grid",
                children: l.map((c) =>
                    e.jsxs(
                        hs,
                        {
                            className: "ms-fav",
                            onLong: () => r(c),
                            children: [
                                e.jsx(us, {
                                    item: Me(c.item),
                                    onClick: () => t(Me(c.item)),
                                }),
                                c.note &&
                                    e.jsxs("div", {
                                        className: "inner-note",
                                        children: [
                                            c.note,
                                            e.jsx(ae, { text: c.note }),
                                        ],
                                    }),
                            ],
                        },
                        c.id,
                    ),
                ),
            }),
            e.jsx(Je, {
                open: !!d,
                title:
                    (p = d == null ? void 0 : d.item) == null
                        ? void 0
                        : p.title,
                onCancel: () => r(null),
                actionLabel: "取消收藏",
                onAction: () => {
                    (o(on(s, [Z(d.item)])), i("已取消收藏"));
                },
            }),
        ],
    });
}
function Ct({ ownerId: s, onBack: a, onOpenShop: t, onOpenProduct: l }) {
    const { follows: o, patch: i, state: d } = ue(s),
        r = Ka(s),
        p = V(),
        [c, b] = f.useState(null),
        [x, n] = f.useState("all"),
        u = o.map((m) => {
            const v = Ia(d, s, m.shop),
                k = r
                    .filter((w) => ds(w) === m.shop)
                    .sort((w, y) => v.has(Z(y)) - v.has(Z(w)));
            return {
                f: m,
                items: k,
                fresh: v,
                nNew: k.filter((w) => v.has(Z(w))).length,
            };
        }),
        g = x === "new" ? u.filter((m) => m.nNew) : u,
        h = u.filter((m) => m.nNew).length;
    return e.jsxs("div", {
        className: "mall-view m26-page ms-store",
        children: [
            e.jsx(X, { title: "", onBack: a }),
            e.jsxs("header", {
                className: "ms-st ms-st-sm",
                children: [
                    e.jsxs("div", {
                        className: "ms-st-k",
                        children: ["FOLLOWING · ", o.length],
                    }),
                    e.jsx("h1", {
                        className: "ms-st-name",
                        children: "关注的店铺",
                    }),
                ],
            }),
            o.length > 0 &&
                e.jsx("nav", {
                    className: "ms-st-tabs",
                    role: "tablist",
                    children: [
                        ["all", "全部"],
                        ["new", "有上新"],
                    ].map(([m, v]) =>
                        e.jsxs(
                            "button",
                            {
                                role: "tab",
                                "aria-selected": x === m,
                                className: `btn-plain ${x === m ? "on" : ""}`,
                                onClick: () => n(m),
                                children: [
                                    v,
                                    m === "new" &&
                                        h > 0 &&
                                        e.jsx("sup", { children: h }),
                                ],
                            },
                            m,
                        ),
                    ),
                }),
            !o.length &&
                e.jsxs("div", {
                    className: "ms-st-empty",
                    children: [
                        e.jsx("b", { children: "还没有关注店铺" }),
                        e.jsx("span", {
                            children: "在商品详情页的店铺一栏点「关注」。",
                        }),
                    ],
                }),
            o.length > 0 &&
                !g.length &&
                e.jsxs("div", {
                    className: "ms-st-empty",
                    children: [
                        e.jsx("b", { children: "关注的店铺暂无上新" }),
                        e.jsx("span", {
                            children: "刷新商城后，关注的店铺会有新品。",
                        }),
                    ],
                }),
            g.map(({ f: m, items: v, fresh: k, nNew: w }) => {
                const y = _s(m.shop);
                return e.jsxs(
                    hs,
                    {
                        className: "ms-sf",
                        onClick: () => t(m.shop),
                        onLong: () => b(m),
                        role: "button",
                        tabIndex: 0,
                        children: [
                            e.jsxs("div", {
                                className: "ms-sf-h",
                                children: [
                                    e.jsx(Xs, { shop: m.shop, size: 42 }),
                                    e.jsxs("span", {
                                        className: "ms-sf-t",
                                        children: [
                                            e.jsxs("small", {
                                                children: [
                                                    qa[y.type] || "STORE",
                                                    w > 0 ? ` · ${w} NEW` : "",
                                                ],
                                            }),
                                            e.jsx("b", { children: m.shop }),
                                            e.jsxs("em", {
                                                children: [
                                                    "粉丝 ",
                                                    Zs(d, s, m.shop),
                                                    " · ",
                                                    Xe(m.at),
                                                    "关注",
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsxs("span", {
                                        className: "ms-sf-go",
                                        children: [
                                            "进店",
                                            e.jsx(he, {
                                                size: 14,
                                                strokeWidth: 2,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            v.length > 0 &&
                                e.jsx("div", {
                                    className: "ms-sf-items",
                                    onClick: (A) => A.stopPropagation(),
                                    children: v
                                        .slice(0, 6)
                                        .map((A) =>
                                            e.jsxs(
                                                "button",
                                                {
                                                    className:
                                                        "ms-sf-it btn-plain",
                                                    onClick: () =>
                                                        l == null
                                                            ? void 0
                                                            : l(Me(A)),
                                                    children: [
                                                        e.jsxs("span", {
                                                            className:
                                                                "ms-sf-pic",
                                                            children: [
                                                                k.has(Z(A)) &&
                                                                    e.jsx("i", {
                                                                        children:
                                                                            "NEW",
                                                                    }),
                                                                e.jsx(ne, {
                                                                    item: A,
                                                                    size: 28,
                                                                }),
                                                            ],
                                                        }),
                                                        e.jsx("span", {
                                                            className:
                                                                "ms-sf-tt",
                                                            children: A.title,
                                                        }),
                                                        e.jsxs("b", {
                                                            children: [
                                                                "¥",
                                                                Number(
                                                                    A.price ||
                                                                        0,
                                                                ).toLocaleString(),
                                                            ],
                                                        }),
                                                    ],
                                                },
                                                Z(A),
                                            ),
                                        ),
                                }),
                            m.note &&
                                e.jsxs("div", {
                                    className: "inner-note",
                                    children: [
                                        m.note,
                                        e.jsx(ae, { text: m.note }),
                                    ],
                                }),
                        ],
                    },
                    m.shop,
                );
            }),
            e.jsx(Je, {
                open: !!c,
                title: c == null ? void 0 : c.shop,
                onCancel: () => b(null),
                actionLabel: "取消关注",
                onAction: () => {
                    (i(Ks(s, c.shop)), p("已取消关注"));
                },
            }),
        ],
    });
}
const St = (s) => {
    const a = new Date(s),
        t = new Date(),
        l = (i) =>
            new Date(i.getFullYear(), i.getMonth(), i.getDate()).getTime(),
        o = Math.round((l(t) - l(a)) / 864e5);
    return o === 0
        ? "今天"
        : o === 1
          ? "昨天"
          : `${a.getMonth() + 1}月${a.getDate()}日`;
};
function $t({ ownerId: s, onBack: a, onOpenProduct: t }) {
    const { footprints: l, patch: o } = ue(s),
        i = V(),
        [d, r] = f.useState(!1),
        p = f.useMemo(() => {
            const c = [];
            for (const b of l) {
                const x = St(b.at),
                    n = c[c.length - 1];
                (n == null ? void 0 : n.l) === x
                    ? n.list.push(b)
                    : c.push({ l: x, list: [b] });
            }
            return c;
        }, [l]);
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, {
                title: "足迹",
                sub: l.length ? `${l.length} 件商品` : void 0,
                onBack: a,
                right:
                    s === "me" && l.length > 0
                        ? e.jsx("button", {
                              className: "m26-mini btn-plain",
                              onClick: () => r(!0),
                              children: "清空",
                          })
                        : null,
            }),
            !l.length &&
                e.jsxs("div", {
                    className: "m26-emptyblock sm",
                    children: [
                        e.jsx("span", {
                            className: "m26-emptyblock-ic",
                            children: e.jsx(An, { size: 24, strokeWidth: 1.7 }),
                        }),
                        e.jsx("b", { children: "还没有浏览记录" }),
                        e.jsx("span", {
                            children: "看过的商品会按日期记在这里。",
                        }),
                    ],
                }),
            p.map((c) =>
                e.jsxs(
                    "section",
                    {
                        children: [
                            e.jsxs("div", {
                                className: "m26-group-h ms-sec-h",
                                children: [
                                    e.jsx("b", { children: c.l }),
                                    e.jsxs("span", {
                                        className: "m26-group-sub",
                                        children: [c.list.length, " 件"],
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "m26-grid",
                                children: c.list.map((b) =>
                                    e.jsxs(
                                        "div",
                                        {
                                            children: [
                                                e.jsx(us, {
                                                    item: Me(b.item),
                                                    onClick: () =>
                                                        t(Me(b.item)),
                                                }),
                                                b.note &&
                                                    e.jsxs("div", {
                                                        className: "inner-note",
                                                        children: [
                                                            b.note,
                                                            e.jsx(ae, {
                                                                text: b.note,
                                                            }),
                                                        ],
                                                    }),
                                            ],
                                        },
                                        b.key,
                                    ),
                                ),
                            }),
                        ],
                    },
                    c.l,
                ),
            ),
            e.jsx(Je, {
                open: d,
                title: "清空后无法恢复",
                onCancel: () => r(!1),
                actionLabel: "清空足迹",
                onAction: () => {
                    (o(dn(s)), i("足迹已清空"));
                },
            }),
        ],
    });
}
function wt({ ownerId: s, onBack: a, onOpenMine: t, onOpenOrder: l }) {
    var p;
    const { myReviews: o, state: i } = ue(s),
        d =
            s === "me"
                ? []
                : (
                      ((p = i.mall.productOrders) == null ? void 0 : p[s]) || []
                  ).filter((c) => c.review),
        r = !o.length && !d.length;
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "我的评价", onBack: a }),
            r &&
                e.jsxs("div", {
                    className: "m26-emptyblock sm",
                    children: [
                        e.jsx("span", {
                            className: "m26-emptyblock-ic",
                            children: e.jsx(Mn, { size: 24, strokeWidth: 1.7 }),
                        }),
                        e.jsx("b", { children: "还没有评价" }),
                        e.jsx("span", {
                            children: "确认收货后，可在订单详情中评价商品。",
                        }),
                    ],
                }),
            e.jsxs("div", {
                className: "m26-orders",
                children: [
                    o.map((c) => {
                        var x;
                        const b = (c.comments || []).filter(
                            (n) => n.who !== "me" && n.at > (c.seenAt || 0),
                        ).length;
                        return e.jsxs(
                            "div",
                            {
                                className: "m26-order ms-myrv",
                                onClick: () => t(c.id),
                                role: "button",
                                tabIndex: 0,
                                children: [
                                    e.jsxs("div", {
                                        className: "ms-rd-item flat",
                                        children: [
                                            e.jsx("span", {
                                                className: "m26-thumb sm",
                                                children: e.jsx(ne, {
                                                    item: c.item,
                                                    size: 26,
                                                }),
                                            }),
                                            e.jsxs("span", {
                                                children: [
                                                    e.jsx("b", {
                                                        children: c.item.title,
                                                    }),
                                                    e.jsxs("small", {
                                                        children: [
                                                            Xe(c.at),
                                                            " · ",
                                                            e.jsx(We, {
                                                                n: c.stars,
                                                                size: 10,
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    c.text &&
                                        e.jsx("p", {
                                            className: "ms-rv-t clamp",
                                            children: c.text,
                                        }),
                                    ((x = c.photos) == null
                                        ? void 0
                                        : x.length) > 0 &&
                                        e.jsx("div", {
                                            className: "ms-photos n3",
                                            children: c.photos
                                                .slice(0, 3)
                                                .map((n, u) =>
                                                    e.jsx(
                                                        "span",
                                                        {
                                                            children: e.jsx(
                                                                de,
                                                                {
                                                                    src: n,
                                                                    alt: "",
                                                                },
                                                            ),
                                                        },
                                                        u,
                                                    ),
                                                ),
                                        }),
                                    e.jsxs("div", {
                                        className: "ms-myrv-f",
                                        children: [
                                            e.jsxs("span", {
                                                children: [
                                                    e.jsx(Sa, {
                                                        size: 13,
                                                        strokeWidth: 1.9,
                                                    }),
                                                    (c.comments || []).length,
                                                    " 条评论",
                                                ],
                                            }),
                                            b > 0 &&
                                                e.jsxs("em", {
                                                    className: "ms-badge dark",
                                                    children: [b, " 条新评论"],
                                                }),
                                        ],
                                    }),
                                ],
                            },
                            c.id,
                        );
                    }),
                    d.map((c) => {
                        var b, x, n;
                        return e.jsxs(
                            "div",
                            {
                                className: "m26-order ms-myrv",
                                onClick: () => (l == null ? void 0 : l(c.id)),
                                role: "button",
                                tabIndex: 0,
                                children: [
                                    e.jsxs("div", {
                                        className: "ms-rd-item flat",
                                        children: [
                                            e.jsx("span", {
                                                className: "m26-thumb sm",
                                                children: e.jsx(ne, {
                                                    item:
                                                        (b = c.items) == null
                                                            ? void 0
                                                            : b[0],
                                                    size: 26,
                                                }),
                                            }),
                                            e.jsxs("span", {
                                                children: [
                                                    e.jsx("b", {
                                                        children:
                                                            (n =
                                                                (x = c.items) ==
                                                                null
                                                                    ? void 0
                                                                    : x[0]) ==
                                                            null
                                                                ? void 0
                                                                : n.title,
                                                    }),
                                                    e.jsx("small", {
                                                        children: Xe(
                                                            c.createdAt,
                                                        ),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    e.jsxs("p", {
                                        className: "ms-rv-t",
                                        children: [
                                            c.review,
                                            e.jsx(ae, { text: c.review }),
                                        ],
                                    }),
                                ],
                            },
                            c.id,
                        );
                    }),
                ],
            }),
        ],
    });
}
const zt = fn(gn, "商城"),
    Ha = { 家: $a, 公司: On, 学校: Rn },
    At = {
        profile: ["照 TA 的资料填写", Fn],
        gen: ["按资料生成 · 可修改", wa],
        me: ["我填写的", za],
    };
function Mt(s) {
    const a = String(s || "").replace(/\s+/g, "");
    return a
        ? /^\d{11}$/.test(a)
            ? `${a.slice(0, 3)} **** ${a.slice(7)}`
            : a
        : "";
}
function ea({ c: s, size: a = 36 }) {
    return e.jsx("span", {
        className: "mta-face",
        style: { width: a, height: a },
        children:
            s != null && s.avatar
                ? e.jsx(de, { src: s.avatar, alt: "" })
                : e.jsx("b", { children: J(s || {}).slice(0, 1) || "·" }),
    });
}
function sa({
    a: s,
    char: a = null,
    selected: t = !1,
    onClick: l,
    onMore: o,
    compact: i = !1,
}) {
    const d = Ha[s.tag] || Ke,
        r = a ? At[s.source || "me"] : null,
        p = r == null ? void 0 : r[1];
    return e.jsxs("div", {
        className: `mta-ad${t ? " sel" : ""}${l ? " tap" : ""}`,
        onClick: l,
        role: l ? "button" : void 0,
        children: [
            t &&
                e.jsx("span", {
                    className: "mta-ck",
                    children: e.jsx(Hs, { size: 13, strokeWidth: 2.6 }),
                }),
            a &&
                !i &&
                e.jsxs("div", {
                    className: "mta-who",
                    children: [
                        e.jsx(ea, { c: a }),
                        e.jsxs("div", {
                            children: [
                                e.jsx("b", { children: J(a) }),
                                r &&
                                    e.jsxs("small", {
                                        children: [
                                            e.jsx(p, { size: 11 }),
                                            r[0],
                                        ],
                                    }),
                            ],
                        }),
                    ],
                }),
            e.jsxs("div", {
                className: "mta-top",
                children: [
                    s.tag &&
                        e.jsxs("span", {
                            className: "mta-tag dk",
                            children: [
                                e.jsx(d, { size: 11, strokeWidth: 2 }),
                                a && i ? `${J(a)}的${s.tag}` : s.tag,
                            ],
                        }),
                    s.isDefault &&
                        !i &&
                        e.jsx("span", {
                            className: "mta-tag",
                            children: "默认",
                        }),
                ],
            }),
            e.jsxs("div", {
                className: "mta-nm",
                children: [
                    e.jsx("b", { children: s.name }),
                    e.jsx("small", {
                        children: Mt(s.phone) || (a ? "未填电话" : ""),
                    }),
                ],
            }),
            e.jsx("div", { className: "mta-ln", children: s.address }),
            s.unit &&
                e.jsx("div", {
                    className: "mta-ln",
                    children: e.jsx("em", { children: s.unit }),
                }),
            s.note &&
                e.jsxs("div", {
                    className: "mta-nt",
                    children: [e.jsx(Dn, { size: 12 }), s.note],
                }),
            o &&
                e.jsx("button", {
                    className: "mta-more btn-plain",
                    onClick: (c) => {
                        (c.stopPropagation(), o());
                    },
                    "aria-label": "更多",
                    children: e.jsx(Pn, { size: 18 }),
                }),
        ],
    });
}
function Tt({
    value: s,
    onChange: a,
    chars: t,
    meLabel: l = "自己",
    dark: o = !1,
}) {
    return e.jsxs("div", {
        className: `mta-whorow${o ? " dark" : ""}`,
        children: [
            e.jsxs("button", {
                className: `btn-plain me${s === "me" ? " on" : ""}`,
                onClick: () => a("me"),
                children: [
                    e.jsx("span", {
                        className: "mta-face",
                        children: e.jsx("b", { children: "我" }),
                    }),
                    e.jsx("span", { children: l }),
                ],
            }),
            t.map((i) =>
                e.jsxs(
                    "button",
                    {
                        className: `btn-plain${s === i.id ? " on" : ""}`,
                        onClick: () => a(i.id),
                        children: [
                            e.jsx(ea, { c: i, size: 46 }),
                            e.jsx("span", { children: J(i) }),
                        ],
                    },
                    i.id,
                ),
            ),
        ],
    });
}
async function Lt(s, a) {
    const t = (() => {
            try {
                return vn(a)
                    .slice(0, 12)
                    .map(
                        (p) =>
                            `- ${[p.title, p.detail].filter(Boolean).join("：")}`,
                    )
                    .filter((p) => p.length > 2).join(`
`);
            } catch {
                return "";
            }
        })(),
        l = [
            "任务：为下面这个人确定一个现实中的收货地址（中国大陆或他所在国家的格式），用来收别人寄给他的东西。",
            "依据只有给出的人设和长期状态：他住在哪个城市、什么样的住处、在哪工作 / 上学。",
            "- 人设或长期状态里已经写了具体住址的，原样照抄，fromProfile 写 true。",
            "- 没写具体住址的，按写到的城市、住处类型、经济状况编一个合理的真实风格地址（区 / 街道 / 路名 / 小区或楼名），fromProfile 写 false；只写了城市就在那个城市里定。",
            "- 一个字都推不出城市时，选一个和他背景最相符的城市。",
            "- tag 是这个地址的类型：家 / 公司 / 学校 / 工作室 等，2—3 个字。",
            "- unit 是门牌、楼层、房号；独栋写「独栋」。phone 留空，除非人设里写了他的手机号。",
            '只输出一个 JSON 对象：{"address":"省市区街道路名","unit":"","tag":"","phone":"","fromProfile":false}',
        ].join(`
`),
        o = [
            `名字：${Ls(a)}`,
            `人设：
${String(a.persona || "").slice(0, 4e3)}`,
            t
                ? `长期状态：
${t}`
                : "",
        ].filter(Boolean).join(`

`),
        i = await zt.chat(
            s.api.chat,
            [
                { role: "system", content: l },
                { role: "user", content: o },
            ],
            { temperature: 0.4, _noFloor: !0 },
        ),
        d = kn((i == null ? void 0 : i.content) || "") || {},
        r = String(d.address || "")
            .trim()
            .slice(0, 80);
    if (!r) throw new Error("没生成出地址，再试一次或自己填");
    return {
        address: r,
        unit: String(d.unit || "")
            .trim()
            .slice(0, 30),
        tag:
            String(d.tag || "")
                .trim()
                .slice(0, 4) || "家",
        phone: String(d.phone || "")
            .replace(/[^\d+ -]/g, "")
            .slice(0, 20),
        source: d.fromProfile ? "profile" : "gen",
    };
}
const Ms = { name: "", phone: "", address: "", unit: "", tag: "家", note: "" };
function Dt({
    open: s,
    onClose: a,
    initialOwner: t = "me",
    editing: l = null,
    lockOwner: o = !1,
    onSaved: i,
}) {
    const {
            state: d,
            mallAddrAppend: r,
            mallAddrPatch: p,
            mallAddrSetDefault: c,
        } = H(),
        b = V(),
        x = d.characters || [],
        [n, u] = f.useState(t),
        [g, h] = f.useState(Ms),
        [m, v] = f.useState("me"),
        [k, w] = f.useState(!1),
        [y, A] = f.useState(!1),
        [F, T] = f.useState(!1),
        C = n === "me" ? null : x.find((j) => j.id === n);
    f.useEffect(() => {
        var O, _, P, D, I, E;
        if (!s) return;
        const j = (l == null ? void 0 : l.ownerId) || t;
        u(j);
        const z = j === "me" ? null : x.find((U) => U.id === j);
        (h(
            l != null && l.addr
                ? { ...Ms, ...l.addr }
                : {
                      ...Ms,
                      name: z
                          ? Ls(z)
                          : ((O = d.me) == null ? void 0 : O.realName) ||
                            ((_ = d.me) == null ? void 0 : _.nickname) ||
                            "",
                  },
        ),
            v(
                ((P = l == null ? void 0 : l.addr) == null
                    ? void 0
                    : P.source) || "me",
            ),
            w(
                !!((D = l == null ? void 0 : l.addr) != null && D.isDefault) ||
                    !(((I = d.mall.addresses) == null ? void 0 : I[j]) || [])
                        .length,
            ),
            T(
                !!((E = l == null ? void 0 : l.addr) != null && E.tag) &&
                    !["家", "公司", "学校"].includes(l.addr.tag),
            ));
    }, [s]);
    const $ = (j) => {
            var O;
            if (o || l) return;
            u(j);
            const z = j === "me" ? null : x.find((_) => _.id === j);
            (h((_) => {
                var P, D;
                return {
                    ..._,
                    name: z
                        ? Ls(z)
                        : ((P = d.me) == null ? void 0 : P.realName) ||
                          ((D = d.me) == null ? void 0 : D.nickname) ||
                          "",
                };
            }),
                v("me"),
                w(
                    !(((O = d.mall.addresses) == null ? void 0 : O[j]) || [])
                        .length,
                ));
        },
        L = async () => {
            var j, z;
            if (C) {
                if (!(
                    (z = (j = d.api) == null ? void 0 : j.chat) != null &&
                    z.baseUrl
                )) {
                    b("先在 API 设置里配好线上聊天接口", "error");
                    return;
                }
                (A(!0), v("gen"));
                try {
                    const O = await Lt(d, C);
                    (h((_) => ({ ..._, ...O, phone: O.phone || _.phone })),
                        v(O.source),
                        T(!["家", "公司", "学校"].includes(O.tag)));
                } catch (O) {
                    (b(O.message || String(O), "error"), v("me"));
                }
                A(!1);
            }
        },
        W =
            !!g.name.trim() &&
            !!g.address.trim() &&
            (n !== "me" || !!g.phone.trim()),
        M = () => {
            var O;
            if (!W) {
                b(
                    n === "me" ? "姓名、电话、地址都要填" : "姓名和地址要填",
                    "error",
                );
                return;
            }
            const j = {
                name: g.name.trim(),
                phone: g.phone.trim(),
                address: g.address.trim(),
                unit: g.unit.trim(),
                tag: g.tag.trim(),
                note: g.note.trim(),
                ...(n !== "me" ? { source: m } : {}),
            };
            let z = (O = l == null ? void 0 : l.addr) == null ? void 0 : O.id;
            (z ? p(n, z, j) : ((z = me("addr_")), r(n, { ...j, id: z })),
                k && setTimeout(() => c(n, z), 0),
                i == null || i(n, z),
                a());
        };
    if (!s) return null;
    const S = (j) => (z) => h((O) => ({ ...O, [j]: z.target.value }));
    return Bs.createPortal(
        e.jsx("div", {
            className: "mta-mask",
            onClick: a,
            children: e.jsxs("div", {
                className: "mta-sheet",
                onClick: (j) => j.stopPropagation(),
                children: [
                    e.jsx("div", { className: "mta-grab" }),
                    e.jsxs("div", {
                        className: "mta-hd",
                        children: [
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: a,
                                children: "取消",
                            }),
                            e.jsx("b", {
                                children: l ? "编辑地址" : "新建地址",
                            }),
                            e.jsx("button", {
                                className: "btn-plain mta-ok",
                                disabled: !W,
                                onClick: M,
                                children: "保存",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mta-body",
                        children: [
                            !l &&
                                !o &&
                                e.jsxs(e.Fragment, {
                                    children: [
                                        e.jsx("div", {
                                            className: "mta-sec",
                                            children: "收件人",
                                        }),
                                        e.jsx(Tt, {
                                            value: n,
                                            onChange: $,
                                            chars: x,
                                        }),
                                    ],
                                }),
                            C &&
                                !l &&
                                e.jsxs("div", {
                                    className: "mta-src2",
                                    children: [
                                        e.jsxs("button", {
                                            className: `btn-plain${m === "me" ? " on" : ""}`,
                                            onClick: () => v("me"),
                                            children: [
                                                e.jsx("b", {
                                                    children: "我来填",
                                                }),
                                                e.jsx("small", {
                                                    children:
                                                        "自己写地址和电话",
                                                }),
                                            ],
                                        }),
                                        e.jsxs("button", {
                                            className: `btn-plain${m !== "me" ? " on" : ""}`,
                                            disabled: y,
                                            onClick: L,
                                            children: [
                                                e.jsx("b", {
                                                    children: y
                                                        ? "生成中…"
                                                        : "按 TA 的资料生成",
                                                }),
                                                e.jsx("small", {
                                                    children:
                                                        "调用一次，生成后可以改",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            e.jsxs("div", {
                                className: "mta-chips",
                                children: [
                                    ["家", "公司", "学校"].map((j) => {
                                        const z = Ha[j];
                                        return e.jsxs(
                                            "button",
                                            {
                                                className: `btn-plain${g.tag === j && !F ? " on" : ""}`,
                                                onClick: () => {
                                                    (T(!1),
                                                        h((O) => ({
                                                            ...O,
                                                            tag: j,
                                                        })));
                                                },
                                                children: [
                                                    e.jsx(z, { size: 12 }),
                                                    j,
                                                ],
                                            },
                                            j,
                                        );
                                    }),
                                    F
                                        ? e.jsx("input", {
                                              className: "mta-tag-in",
                                              autoFocus: !0,
                                              value: g.tag,
                                              maxLength: 4,
                                              onChange: S("tag"),
                                              placeholder: "2—4 个字",
                                          })
                                        : e.jsxs("button", {
                                              className: "btn-plain",
                                              onClick: () => {
                                                  (T(!0),
                                                      h((j) => ({
                                                          ...j,
                                                          tag: "",
                                                      })));
                                              },
                                              children: [
                                                  e.jsx(_e, { size: 12 }),
                                                  "自定义",
                                              ],
                                          }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mta-grp",
                                children: [
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "姓名" }),
                                            e.jsx("input", {
                                                value: g.name,
                                                onChange: S("name"),
                                                placeholder: "收件人",
                                                maxLength: 20,
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "电话" }),
                                            e.jsx("input", {
                                                value: g.phone,
                                                onChange: S("phone"),
                                                placeholder: C
                                                    ? "选填"
                                                    : "11 位手机号",
                                                inputMode: "tel",
                                                maxLength: 20,
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr ta",
                                        children: [
                                            e.jsx("span", { children: "地址" }),
                                            e.jsx("textarea", {
                                                rows: 2,
                                                value: g.address,
                                                onChange: S("address"),
                                                placeholder:
                                                    "省市区 · 街道 · 路名",
                                                maxLength: 80,
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "门牌" }),
                                            e.jsx("input", {
                                                value: g.unit,
                                                onChange: S("unit"),
                                                placeholder:
                                                    "楼栋 / 楼层 / 房号",
                                                maxLength: 30,
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "备注" }),
                                            e.jsx("input", {
                                                value: g.note,
                                                onChange: S("note"),
                                                placeholder:
                                                    "放门口 / 打电话 / 前台代收",
                                                maxLength: 30,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "mta-grp",
                                children: e.jsxs("button", {
                                    className: "mta-fr btn-plain tgl",
                                    onClick: () => w((j) => !j),
                                    children: [
                                        e.jsx("span", {
                                            children: C
                                                ? "设为 TA 的默认地址"
                                                : "设为默认地址",
                                        }),
                                        e.jsx("i", {
                                            className: `ios-switch ${k ? "on" : ""}`,
                                        }),
                                    ],
                                }),
                            }),
                            C &&
                                e.jsx("p", {
                                    className: "mta-hint",
                                    children:
                                        "姓名自动填 TA 的名字。地址只用来收你买的东西，不写进 TA 的人设。",
                                }),
                        ],
                    }),
                ],
            }),
        }),
        document.body,
    );
}
function Ua({ pick: s = null, onPick: a, owner: t = null }) {
    const { state: l, mallAddrRemove: o, mallAddrSetDefault: i } = H(),
        d = l.characters || [],
        [r, p] = f.useState(t && t !== "me" ? "ta" : "me"),
        [c, b] = f.useState(null),
        [x, n] = f.useState(null),
        u = l.mall.addresses || {},
        g = u.me || [],
        h = d.flatMap((k) => (u[k.id] || []).map((w) => ({ c: k, a: w }))),
        v = [
            ...(t
                ? t === "me"
                    ? g.map((k) => ({ c: null, a: k }))
                    : (u[t] || []).map((k) => ({
                          c: d.find((w) => w.id === t),
                          a: k,
                      }))
                : r === "me"
                  ? g.map((k) => ({ c: null, a: k }))
                  : h),
        ].sort((k, w) => (w.a.isDefault ? 1 : 0) - (k.a.isDefault ? 1 : 0));
    return e.jsxs("div", {
        className: "mta-book",
        children: [
            !t &&
                e.jsxs("div", {
                    className: "mta-seg",
                    children: [
                        e.jsxs("button", {
                            className: `btn-plain${r === "me" ? " on" : ""}`,
                            onClick: () => p("me"),
                            children: ["我的 · ", g.length],
                        }),
                        e.jsxs("button", {
                            className: `btn-plain${r === "ta" ? " on" : ""}`,
                            onClick: () => p("ta"),
                            children: ["TA 们 · ", h.length],
                        }),
                    ],
                }),
            !v.length &&
                e.jsx("div", {
                    className: "mta-empty",
                    children:
                        (t || r) === "me"
                            ? "还没有地址"
                            : "还没有给 TA 存过地址",
                }),
            v.map(({ c: k, a: w }) =>
                e.jsx(
                    sa,
                    {
                        a: w,
                        char: k,
                        selected: s === w.id,
                        onClick: a ? () => a(w.id) : void 0,
                        onMore: () => n({ ownerId: k ? k.id : "me", addr: w }),
                    },
                    w.id,
                ),
            ),
            e.jsxs("button", {
                className: "mta-add btn-plain",
                onClick: () => {
                    var k;
                    return b({
                        ownerId:
                            t ||
                            (r === "me"
                                ? "me"
                                : ((k = d[0]) == null ? void 0 : k.id) || "me"),
                        fresh: !0,
                    });
                },
                children: [
                    e.jsx(_e, { size: 16 }),
                    (t || r) === "me"
                        ? "添加我的地址"
                        : t
                          ? `为 ${J(d.find((k) => k.id === t) || {})} 添加地址`
                          : "为 TA 添加地址",
                ],
            }),
            e.jsx(Dt, {
                open: !!c,
                onClose: () => b(null),
                initialOwner: (c == null ? void 0 : c.ownerId) || "me",
                lockOwner: !!t,
                editing: c != null && c.addr ? c : null,
                onSaved: (k, w) => {
                    a && (!t || t === k) && a(w);
                },
            }),
            e.jsx(Nn, {
                open: !!x,
                onClose: () => n(null),
                title: x ? `${x.addr.name} · ${x.addr.tag || "地址"}` : "",
                actions: x
                    ? [
                          ...(x.addr.isDefault
                              ? []
                              : [
                                    {
                                        label: "设为默认",
                                        onClick: () => i(x.ownerId, x.addr.id),
                                    },
                                ]),
                          {
                              label: "编辑",
                              onClick: () =>
                                  b({ ownerId: x.ownerId, addr: x.addr }),
                          },
                          {
                              label: "删除",
                              destructive: !0,
                              onClick: () => o(x.ownerId, x.addr.id),
                          },
                      ]
                    : [],
            }),
        ],
    });
}
function Ga({
    label: s = "送给",
    meLabel: a = "自己",
    sub: t = "地址跟着换",
    value: l,
    onChange: o,
}) {
    const { state: i } = H(),
        d = i.characters || [];
    return d.length
        ? e.jsxs("div", {
              className: "mta-gift",
              children: [
                  e.jsxs("div", {
                      className: "mta-gift-t",
                      children: [
                          e.jsx("b", { children: s }),
                          e.jsx("span", { children: t }),
                      ],
                  }),
                  e.jsxs("div", {
                      className: "mta-ppl",
                      children: [
                          e.jsx("button", {
                              className: `btn-plain me${l === "me" ? " on" : ""}`,
                              onClick: () => o("me"),
                              children: a,
                          }),
                          d.map((r) =>
                              e.jsxs(
                                  "button",
                                  {
                                      className: `btn-plain${l === r.id ? " on" : ""}`,
                                      onClick: () => o(r.id),
                                      children: [
                                          e.jsx(ea, { c: r, size: 28 }),
                                          J(r),
                                      ],
                                  },
                                  r.id,
                              ),
                          ),
                      ],
                  }),
              ],
          })
        : null;
}
function Pt({
    open: s,
    onClose: a,
    editing: t = null,
    onSave: l,
    onDelete: o,
}) {
    const i = V(),
        [d, r] = f.useState({
            shop: "",
            dish: "",
            price: "",
            note: "",
            category: "meal",
            photo: "",
        }),
        [p, c] = f.useState(!1),
        b = f.useRef(null);
    if (
        (f.useEffect(() => {
            s &&
                r(
                    t
                        ? { ...t, price: String(t.price ?? "") }
                        : {
                              shop: "",
                              dish: "",
                              price: "",
                              note: "",
                              category: "meal",
                              photo: "",
                          },
                );
        }, [s]),
        !s)
    )
        return null;
    const x = (h) => (m) =>
            r((v) => ({
                ...v,
                [h]:
                    h === "price"
                        ? m.target.value.replace(/[^\d.]/g, "").slice(0, 8)
                        : m.target.value,
            })),
        n = !!d.dish.trim() && Number(d.price) > 0,
        u = async (h) => {
            if (h) {
                c(!0);
                try {
                    const m = await Ns(h, { note: "外卖图片" });
                    r((v) => ({ ...v, photo: m }));
                } catch (m) {
                    i(`图片没存上：${m.message || m}`, "error");
                }
                c(!1);
            }
        },
        g = () => {
            n &&
                l({
                    id: (t == null ? void 0 : t.id) || me("cf_"),
                    custom: !0,
                    shop: d.shop.trim() || "自选小店",
                    dish: d.dish.trim(),
                    price: Math.round(Number(d.price) * 100) / 100,
                    note: d.note.trim(),
                    category: d.category,
                    ...(d.photo ? { photo: d.photo } : {}),
                });
        };
    return Bs.createPortal(
        e.jsx("div", {
            className: "mta-mask",
            onClick: a,
            children: e.jsxs("div", {
                className: "mta-sheet",
                onClick: (h) => h.stopPropagation(),
                children: [
                    e.jsx("div", { className: "mta-grab" }),
                    e.jsxs("div", {
                        className: "mta-hd",
                        children: [
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: a,
                                children: "取消",
                            }),
                            e.jsx("b", {
                                children: t ? "编辑外卖" : "添加外卖",
                            }),
                            e.jsx("button", {
                                className: "btn-plain mta-ok",
                                disabled: !n || p,
                                onClick: g,
                                children: t ? "保存" : "加到外卖",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mta-body",
                        children: [
                            e.jsxs("div", {
                                className: "mta-grp",
                                style: { marginTop: 0 },
                                children: [
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "店铺" }),
                                            e.jsx("input", {
                                                value: d.shop,
                                                onChange: x("shop"),
                                                placeholder: "选填",
                                                maxLength: 20,
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "菜品" }),
                                            e.jsx("input", {
                                                value: d.dish,
                                                onChange: x("dish"),
                                                placeholder: "必填",
                                                maxLength: 30,
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", { children: "单价" }),
                                            e.jsx("input", {
                                                value: d.price,
                                                onChange: x("price"),
                                                placeholder: "必填",
                                                inputMode: "decimal",
                                            }),
                                        ],
                                    }),
                                    e.jsxs("label", {
                                        className: "mta-fr",
                                        children: [
                                            e.jsx("span", {
                                                children: "口味备注",
                                            }),
                                            e.jsx("input", {
                                                value: d.note,
                                                onChange: x("note"),
                                                placeholder: "加蛋 / 少辣",
                                                maxLength: 20,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            e.jsx("div", {
                                className: "mta-sec",
                                children: "分类",
                            }),
                            e.jsx("div", {
                                className: "mta-chips",
                                children: Is.map((h) =>
                                    e.jsx(
                                        "button",
                                        {
                                            className: `btn-plain${d.category === h.id ? " on" : ""}`,
                                            onClick: () =>
                                                r((m) => ({
                                                    ...m,
                                                    category: h.id,
                                                })),
                                            children: h.zh,
                                        },
                                        h.id,
                                    ),
                                ),
                            }),
                            e.jsxs("div", {
                                className: "mta-sec",
                                children: [
                                    "图片",
                                    e.jsx("span", {
                                        children: "用照片，或者用分类图标",
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "mta-pics",
                                children: [
                                    d.photo
                                        ? e.jsx("button", {
                                              className: "btn-plain on",
                                              onClick: () =>
                                                  r((h) => ({
                                                      ...h,
                                                      photo: "",
                                                  })),
                                              "aria-label": "不用这张照片",
                                              children: e.jsx(de, {
                                                  src: d.photo,
                                                  alt: "",
                                              }),
                                          })
                                        : e.jsx("button", {
                                              className: "btn-plain on",
                                              "aria-label": "分类图标",
                                              children: e.jsx(ms, {
                                                  category: d.category,
                                                  size: 24,
                                              }),
                                          }),
                                    e.jsxs("button", {
                                        className: "btn-plain up",
                                        disabled: p,
                                        onClick: () => {
                                            var h;
                                            return (h = b.current) == null
                                                ? void 0
                                                : h.click();
                                        },
                                        children: [
                                            e.jsx(Ln, { size: 14 }),
                                            p
                                                ? "处理中…"
                                                : d.photo
                                                  ? "换一张"
                                                  : "上传照片",
                                        ],
                                    }),
                                    e.jsx("input", {
                                        ref: b,
                                        type: "file",
                                        accept: "image/*",
                                        hidden: !0,
                                        onChange: (h) => {
                                            var m;
                                            (u(
                                                (m = h.target.files) == null
                                                    ? void 0
                                                    : m[0],
                                            ),
                                                (h.target.value = ""));
                                        },
                                    }),
                                ],
                            }),
                            e.jsxs("p", {
                                className: "mta-hint",
                                children: [
                                    "照片会压缩后存在本机。",
                                    d.photo
                                        ? "点左边的照片可以换回分类图标。"
                                        : "",
                                ],
                            }),
                            t &&
                                o &&
                                e.jsx("button", {
                                    className: "mta-del btn-plain",
                                    onClick: () => o(t.id),
                                    children: "删除这道菜",
                                }),
                        ],
                    }),
                ],
            }),
        }),
        document.body,
    );
}
function Ya({ item: s, category: a, size: t = 40 }) {
    return s != null && s.photo
        ? e.jsx(de, { className: "mta-foodphoto", src: s.photo, alt: "" })
        : e.jsx(ms, { category: a, size: t });
}
const Va = {
        all: Pa,
        digital: In,
        apparel: qn,
        jewelry: Hn,
        care: Un,
        living: Gn,
        gift: Yn,
    },
    fs = [{ id: "all", zh: "全部", en: "ALL" }, ...Ye],
    Ot = [{ id: "all", zh: "推荐" }, ...Is],
    Rt = {
        home: "/ToT/mall/hero-1.jpg",
        food: "/ToT/mall/hero-2.jpg",
        shop: "/ToT/mall/hero-3.jpg",
    },
    Ft = [
        {
            id: "fb-1",
            title: "AirPods Pro 2",
            brand: "Apple",
            price: 1899,
            iconKey: "product-headphones",
            eyebrow: "主动降噪 · USB-C",
            category: "digital",
            colors: ["白色"],
        },
        {
            id: "fb-2",
            title: "Apple Watch SE",
            brand: "Apple",
            price: 1999,
            iconKey: "product-watch",
            eyebrow: "40 毫米 · GPS",
            category: "digital",
            colors: ["星光色", "午夜色"],
        },
        {
            id: "fb-3",
            title: "Samba OG",
            brand: "adidas",
            price: 899,
            iconKey: "product-sneaker",
            eyebrow: "翻毛皮 · 生胶底",
            category: "apparel",
            colors: ["白绿", "黑白"],
            sizes: ["36", "37", "38", "39", "40"],
        },
        {
            id: "fb-4",
            title: "双面羊毛大衣",
            brand: "COS",
            price: 2250,
            iconKey: "product-jacket",
            eyebrow: "含羊毛 90%",
            category: "apparel",
            colors: ["燕麦", "黑"],
            sizes: ["S", "M", "L"],
        },
        {
            id: "fb-5",
            title: "T Smile 项链",
            brand: "Tiffany & Co.",
            price: 7800,
            iconKey: "product-necklace",
            eyebrow: "18K 玫瑰金",
            category: "jewelry",
        },
        {
            id: "fb-6",
            title: "素圈银戒",
            brand: "Georg Jensen",
            price: 1350,
            iconKey: "product-ring",
            eyebrow: "925 银",
            category: "jewelry",
            sizes: ["10", "12", "14"],
        },
        {
            id: "fb-7",
            title: "小众香水 · 淡香精",
            brand: "Le Labo",
            price: 1650,
            iconKey: "product-perfume",
            eyebrow: "50ml · 木质调",
            category: "care",
        },
        {
            id: "fb-8",
            title: "保湿修护面霜",
            brand: "Aesop",
            price: 560,
            iconKey: "product-skincare",
            eyebrow: "60ml",
            category: "care",
        },
        {
            id: "fb-9",
            title: "无花果香薰蜡烛",
            brand: "Diptyque",
            price: 580,
            iconKey: "product-candle",
            eyebrow: "190g · 约 50 小时",
            category: "living",
        },
        {
            id: "fb-10",
            title: "游戏手柄",
            brand: "Xbox",
            price: 449,
            iconKey: "product-controller",
            eyebrow: "无线 · 蓝牙",
            category: "living",
        },
        {
            id: "fb-11",
            title: "白玫瑰花束",
            brand: "Roseonly",
            price: 699,
            iconKey: "product-bouquet",
            eyebrow: "11 枝 · 同城配送",
            category: "gift",
        },
        {
            id: "fb-12",
            title: "手写信纸礼盒",
            brand: "MIDORI",
            price: 168,
            iconKey: "product-letter",
            eyebrow: "信纸 + 信封 + 火漆",
            category: "gift",
        },
    ],
    Wt = [
        {
            id: "ffb-1",
            shop: "吉野家",
            dish: "招牌牛肉饭",
            price: 28,
            emoji: "🍛",
            note: "加温泉蛋",
            category: "meal",
        },
        {
            id: "ffb-2",
            shop: "味千拉面",
            dish: "豚骨叉烧拉面",
            price: 36,
            emoji: "🍜",
            note: "",
            category: "meal",
        },
        {
            id: "ffb-3",
            shop: "麦当劳",
            dish: "巨无霸套餐",
            price: 39,
            emoji: "🍔",
            note: "中薯 + 可乐",
            category: "fast",
        },
        {
            id: "ffb-4",
            shop: "必胜客",
            dish: "超级至尊披萨",
            price: 69,
            emoji: "🍕",
            note: "9 寸",
            category: "fast",
        },
        {
            id: "ffb-5",
            shop: "Manner",
            dish: "燕麦拿铁",
            price: 22,
            emoji: "☕",
            note: "少冰",
            category: "coffee",
        },
        {
            id: "ffb-6",
            shop: "喜茶",
            dish: "多肉葡萄",
            price: 19,
            emoji: "🧋",
            note: "少甜",
            category: "coffee",
        },
        {
            id: "ffb-7",
            shop: "鲍师傅",
            dish: "肉松小贝",
            price: 24,
            emoji: "🍰",
            note: "4 只装",
            category: "sweet",
        },
        {
            id: "ffb-8",
            shop: "哈根达斯",
            dish: "香草冰淇淋",
            price: 42,
            emoji: "🍦",
            note: "",
            category: "sweet",
        },
        {
            id: "ffb-9",
            shop: "Wagas",
            dish: "牛油果鸡胸沙拉",
            price: 58,
            emoji: "🥗",
            note: "油醋汁",
            category: "light",
        },
        {
            id: "ffb-10",
            shop: "Subway",
            dish: "烤鸡三明治",
            price: 26,
            emoji: "🥪",
            note: "全麦面包",
            category: "light",
        },
    ];
function Al({ onExitToHome: s, forceOwner: a = null, launch: t = null }) {
    var ce, fe, oe, Q, le, xe;
    const l = H(),
        { state: o, mallSetOwner: i, mallOrderPatch: d } = l,
        r = V(),
        [p, c] = f.useState("home"),
        [b, x] = f.useState("all"),
        [n, u] = f.useState(null),
        [g, h] = f.useState(!1),
        [m, v] = f.useState(null),
        [k, w] = f.useState(null),
        [y, A] = f.useState(!1),
        [F, T] = f.useState(null),
        C = a || "me";
    f.useEffect(() => {
        (o.mall.currentOwner || "me") !== C && i(C);
    }, [C, o.mall.currentOwner, i]);
    const L =
        C === "me"
            ? Ve(o.me) || "我"
            : J(o.characters.find((N) => N.id === C)) || "角色";
    f.useEffect(() => {
        const N = (B) => {
            var Y, ie;
            const G =
                ((Y = B.detail) == null ? void 0 : Y.ownerId) === "me"
                    ? "我"
                    : ((ie = o.characters.find((te) => {
                          var K;
                          return (
                              te.id ===
                              ((K = B.detail) == null ? void 0 : K.ownerId)
                          );
                      })) == null
                          ? void 0
                          : ie.name) || "角色";
            r(`${G} 的商城已刷新完毕`);
        };
        return (
            window.addEventListener("litot:mall-refresh-done", N),
            () => window.removeEventListener("litot:mall-refresh-done", N)
        );
    }, [o.characters, r]);
    const W = Le(15e3),
        M = (ce = o.mall.foodOrders) == null ? void 0 : ce[C];
    f.useEffect(() => {
        for (const N of M || [])
            N.status === "done" ||
                N.status === "cancelled" ||
                N.arrivalNoticed ||
                !Ee(N, W).done ||
                (d(C, "food", N.id, { arrivalNoticed: !0 }),
                W - Ee(N, W).eta < 30 * 6e4 &&
                    r(
                        `「${N.shop}」的外卖送到了${N.contactless ? "，放在门口" : ""}`,
                    ));
    }, [W, M, C, d, r]);
    const S = (N) =>
            l.patch((B) => {
                const G = B.mall.customProducts || {},
                    Y = G[C] || [],
                    ie = Y.some((te) => te.id === N.id)
                        ? Y.map((te) => (te.id === N.id ? N : te))
                        : [N, ...Y];
                return {
                    mall: { ...B.mall, customProducts: { ...G, [C]: ie } },
                };
            }),
        j = (N) =>
            l.patch((B) => {
                const G = B.mall.customProducts || {};
                return {
                    mall: {
                        ...B.mall,
                        customProducts: {
                            ...G,
                            [C]: (G[C] || []).filter((Y) => Y.id !== N),
                        },
                    },
                };
            }),
        z = (N) =>
            l.patch((B) => {
                const G = B.mall.customFoods || {},
                    Y = G[C] || [],
                    ie = Y.some((te) => te.id === N.id)
                        ? Y.map((te) => (te.id === N.id ? N : te))
                        : [N, ...Y];
                return { mall: { ...B.mall, customFoods: { ...G, [C]: ie } } };
            }),
        O = (N) =>
            l.patch((B) => {
                const G = B.mall.customFoods || {};
                return {
                    mall: {
                        ...B.mall,
                        customFoods: {
                            ...G,
                            [C]: (G[C] || []).filter((Y) => Y.id !== N),
                        },
                    },
                };
            }),
        _ = na(C),
        P = (N = null) => {
            (v(N), h(!0));
        },
        D = (N, B) => u({ name: N, params: B });
    f.useEffect(() => {
        if (!(!(t != null && t.at) || a)) {
            if (t.product) {
                (c("shop"),
                    u({ name: "product", params: { item: t.product } }));
                return;
            }
            (c("food"),
                u(
                    t.orderId
                        ? { name: "fooddetail", params: { orderId: t.orderId } }
                        : { name: "foodorders", params: {} },
                ));
        }
    }, [t == null ? void 0 : t.at]);
    const I = f.useRef(null);
    f.useEffect(() => {
        I.current && (I.current.scrollTop = 0);
    }, [n, p]);
    const E = () => u(null),
        U = () =>
            u((N) => {
                var B;
                return (
                    ((B = N == null ? void 0 : N.params) == null
                        ? void 0
                        : B.from) || null
                );
            });
    return e.jsxs("div", {
        className: "mall-root",
        children: [
            e.jsxs("div", {
                className: "mall-body",
                ref: I,
                children: [
                    n == null &&
                        p === "home" &&
                        e.jsx(Bt, {
                            ownerId: C,
                            ownerLabel: L,
                            onSearch: () => h(!0),
                            onOpenCart: () => D("cart"),
                            onOpenProduct: (N) => D("product", { item: N }),
                            onJumpShop: (N = "all") => {
                                (x(N), c("shop"));
                            },
                        }),
                    n == null &&
                        p === "shop" &&
                        e.jsx(Vt, {
                            ownerId: C,
                            cat: b,
                            setCat: x,
                            onSearch: () => h(!0),
                            onOpenCart: () => D("cart"),
                            onOpenProduct: (N) => D("product", { item: N }),
                        }),
                    n == null &&
                        p === "food" &&
                        e.jsx(Qt, {
                            ownerId: C,
                            onSearch: () => T({}),
                            onOpenFoodOrders: () => D("foodorders"),
                            onOpenFood: (N) => D("foodbuy", { item: N }),
                        }),
                    n == null &&
                        p === "me" &&
                        e.jsx(Xt, {
                            ownerId: C,
                            ownerLabel: L,
                            onOpenWallet: () => D("wallet"),
                            onOpenOrders: (N) =>
                                D("orders", {
                                    tab: typeof N == "string" ? N : "all",
                                }),
                            onOpenBanners: () => D("banners"),
                            onOpenFoodOrders: () => D("foodorders"),
                            onOpenLogistics: () => D("logistics"),
                            onOpenDelivery: () => D("delivery"),
                            onOpenAddresses: () => D("addresses"),
                            onOpenKinship: () => D("kinship"),
                            onOpenRefreshLog: () => A(!0),
                            onOpenShelf: (N) => D(N),
                        }),
                    (n == null ? void 0 : n.name) === "product" &&
                        e.jsx(nl, {
                            ownerId: C,
                            item: n.params.item,
                            onBack: U,
                            onOpenCart: () => D("cart", { from: n }),
                            onOpenBuy: (N) => D("buy", { items: N, from: n }),
                            onShare: (N) => w(xa(N, C)),
                            onEdit: (N) => P(N),
                            onDelete: (N) => {
                                (j(N.id), r("已删掉这个商品"), U());
                            },
                            onOpenShop: (N, B) =>
                                D("shop", { shop: N, seed: B, from: n }),
                            onOpenReviews: (N) =>
                                D("reviews", { item: N, from: n }),
                            onOpenMyReview: (N) =>
                                D("myreview", { id: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "cart" &&
                        e.jsx(ll, {
                            ownerId: C,
                            onBack: U,
                            onCheckout: (N) => D("buy", { items: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "buy" &&
                        e.jsx(il, {
                            ownerId: C,
                            items: n.params.items,
                            onBack: U,
                            onDone: (N) =>
                                u({ name: "paid", params: { orderId: N } }),
                        }),
                    (n == null ? void 0 : n.name) === "paid" &&
                        e.jsx(rl, {
                            ownerId: C,
                            orderId: n.params.orderId,
                            onOpen: () =>
                                u({
                                    name: "orderdetail",
                                    params: { orderId: n.params.orderId },
                                }),
                            onHome: () => u(null),
                        }),
                    (n == null ? void 0 : n.name) === "orders" &&
                        e.jsx(dl, {
                            ownerId: C,
                            initialTab:
                                ((fe = n.params) == null ? void 0 : fe.tab) ||
                                "all",
                            onBack: E,
                            onOpen: (N) =>
                                D("orderdetail", { orderId: N, from: n }),
                            onOpenLogistics: (N) =>
                                D("logistics", { orderId: N, from: n }),
                            onRebuy: (N) => D("buy", { items: N }),
                        }),
                    (n == null ? void 0 : n.name) === "orderdetail" &&
                        e.jsx(ml, {
                            ownerId: C,
                            orderId: n.params.orderId,
                            onBack: U,
                            onOpenLogistics: (N) =>
                                D("logistics", { orderId: N, from: n }),
                            onRebuy: (N) => D("buy", { items: N }),
                            onReview: (N) =>
                                D("reviewcompose", { orderId: N, from: n }),
                            onOpenMyReview: (N) =>
                                D("myreview", { id: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "shop" &&
                        e.jsx(kt, {
                            ownerId: C,
                            shop: n.params.shop,
                            seed: n.params.seed,
                            onBack: U,
                            onOpenProduct: (N) =>
                                D("product", { item: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "reviews" &&
                        e.jsx(bt, {
                            ownerId: C,
                            item: n.params.item,
                            onBack: U,
                            onOpenMine: (N) =>
                                D("myreview", { id: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "reviewcompose" &&
                        e.jsx(ft, {
                            ownerId: C,
                            order: (
                                ((oe = o.mall.productOrders) == null
                                    ? void 0
                                    : oe[C]) || []
                            ).find((N) => N.id === n.params.orderId),
                            onBack: U,
                            onDone: (N) =>
                                u({
                                    name: "myreview",
                                    params: { id: N, from: n.params.from },
                                }),
                        }),
                    (n == null ? void 0 : n.name) === "myreview" &&
                        e.jsx(gt, {
                            ownerId: C,
                            reviewId: n.params.id,
                            onBack: U,
                            onOpenProduct: (N) =>
                                D("product", { item: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "favorites" &&
                        e.jsx(yt, {
                            ownerId: C,
                            onBack: U,
                            onOpenProduct: (N) =>
                                D("product", { item: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "follows" &&
                        e.jsx(Ct, {
                            ownerId: C,
                            onBack: U,
                            onOpenShop: (N) => D("shop", { shop: N, from: n }),
                            onOpenProduct: (N) =>
                                D("product", { item: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "footprints" &&
                        e.jsx($t, {
                            ownerId: C,
                            onBack: U,
                            onOpenProduct: (N) =>
                                D("product", { item: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "myreviews" &&
                        e.jsx(wt, {
                            ownerId: C,
                            onBack: U,
                            onOpenMine: (N) =>
                                D("myreview", { id: N, from: n }),
                            onOpenOrder: (N) =>
                                D("orderdetail", { orderId: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "logistics" &&
                        e.jsx(hl, {
                            ownerId: C,
                            orderId:
                                (Q = n.params) == null ? void 0 : Q.orderId,
                            onBack: U,
                        }),
                    (n == null ? void 0 : n.name) === "banners" &&
                        e.jsx(Yt, { ownerId: C, onBack: E }),
                    (n == null ? void 0 : n.name) === "foodbuy" &&
                        e.jsx(pl, {
                            ownerId: C,
                            item: n.params.item,
                            onBack: E,
                            onDone: (N) =>
                                u({
                                    name: "fooddetail",
                                    params: { orderId: N },
                                }),
                            onEdit:
                                (le = n.params.item) != null && le.custom
                                    ? () => T({ item: n.params.item })
                                    : null,
                        }),
                    (n == null ? void 0 : n.name) === "foodorders" &&
                        e.jsx(ul, {
                            ownerId: C,
                            onBack: E,
                            onOpen: (N) =>
                                D("fooddetail", { orderId: N, from: n }),
                        }),
                    (n == null ? void 0 : n.name) === "fooddetail" &&
                        e.jsx(tn, {
                            ownerId: C,
                            orderId: n.params.orderId,
                            onBack: U,
                        }),
                    (n == null ? void 0 : n.name) === "delivery" &&
                        e.jsx(jl, {
                            ownerId: C,
                            orderId:
                                (xe = n.params) == null ? void 0 : xe.orderId,
                            onBack: E,
                        }),
                    (n == null ? void 0 : n.name) === "wallet" &&
                        e.jsx(ot, {
                            ownerId: C,
                            onBack: E,
                            onOpenKinship: () => D("kinship"),
                        }),
                    (n == null ? void 0 : n.name) === "addresses" &&
                        e.jsx(fl, { ownerId: C, onBack: E }),
                    (n == null ? void 0 : n.name) === "kinship" &&
                        e.jsx(gl, { ownerId: C, onBack: E }),
                ],
            }),
            e.jsxs("nav", {
                className: "mall-nav",
                "aria-label": "商城导航",
                children: [
                    e.jsx("button", {
                        className: "mall-nav-back",
                        onClick: s,
                        "aria-label": "返回主页",
                        children: e.jsx(qs, { size: 19, strokeWidth: 2 }),
                    }),
                    e.jsx(js, {
                        active: p === "home" && !n,
                        onClick: () => {
                            (E(), c("home"));
                        },
                        icon: e.jsx($a, { size: 22, strokeWidth: 1.7 }),
                        label: "首页",
                    }),
                    e.jsx(js, {
                        active: p === "shop" && !n,
                        onClick: () => {
                            (E(), c("shop"));
                        },
                        icon: e.jsx(ze, { size: 22, strokeWidth: 1.7 }),
                        label: "商城",
                    }),
                    e.jsx(js, {
                        active: p === "food" && !n,
                        onClick: () => {
                            (E(), c("food"));
                        },
                        icon: e.jsx(Wn, { size: 22, strokeWidth: 1.7 }),
                        label: "外卖",
                    }),
                    e.jsx(js, {
                        active: p === "me" && !n,
                        onClick: () => {
                            (E(), c("me"));
                        },
                        icon: e.jsx(za, { size: 22, strokeWidth: 1.7 }),
                        label: "我的",
                    }),
                ],
            }),
            e.jsx(Pt, {
                open: !!F,
                editing: (F == null ? void 0 : F.item) || null,
                onClose: () => T(null),
                onSave: (N) => {
                    (z(N),
                        T(null),
                        u((B) => {
                            var G, Y;
                            return (B == null ? void 0 : B.name) ===
                                "foodbuy" &&
                                ((Y =
                                    (G = B.params) == null ? void 0 : G.item) ==
                                null
                                    ? void 0
                                    : Y.id) === N.id
                                ? { ...B, params: { ...B.params, item: N } }
                                : B;
                        }),
                        r(
                            F != null && F.item
                                ? "已保存"
                                : "已加到外卖，在列表最前面",
                        ));
                },
                onDelete: (N) => {
                    (O(N),
                        T(null),
                        u((B) => {
                            var G, Y;
                            return (B == null ? void 0 : B.name) ===
                                "foodbuy" &&
                                ((Y =
                                    (G = B.params) == null ? void 0 : G.item) ==
                                null
                                    ? void 0
                                    : Y.id) === N
                                ? null
                                : B;
                        }),
                        r("已删掉这道菜"));
                },
            }),
            e.jsx(el, {
                open: g,
                editing: m,
                onClose: () => {
                    (h(!1), v(null));
                },
                onSave: (N, B) => {
                    (S(N),
                        h(!1),
                        v(null),
                        u((G) => {
                            var Y, ie;
                            return (G == null ? void 0 : G.name) ===
                                "product" &&
                                ((ie =
                                    (Y = G.params) == null ? void 0 : Y.item) ==
                                null
                                    ? void 0
                                    : ie.id) === N.id
                                ? { ...G, params: { ...G.params, item: N } }
                                : G;
                        }),
                        B === "cart"
                            ? _(N)
                            : B === "share"
                              ? w(xa(N, C))
                              : r(
                                    m
                                        ? "已保存"
                                        : "已放进商城，在「商城」列表最前面",
                                ));
                },
            }),
            e.jsx(Na, { open: !!k, card: k, onClose: () => w(null) }),
            e.jsx(sl, { open: y, onClose: () => A(!1) }),
        ],
    });
}
function js({ active: s, onClick: a, icon: t, label: l }) {
    return e.jsxs("button", {
        className: `mall-nav-btn btn-plain ${s ? "active" : ""}`,
        onClick: a,
        children: [t, e.jsx("span", { children: l })],
    });
}
function ps({ tabs: s, value: a, onChange: t, counts: l, icon: o }) {
    const i = f.useRef(null);
    return (
        f.useEffect(() => {
            var r;
            const d =
                (r = i.current) == null
                    ? void 0
                    : r.querySelector(".m26-seg.on");
            if (d && i.current) {
                const p = i.current,
                    c = d.offsetLeft - (p.clientWidth - d.offsetWidth) / 2;
                p.scrollTo({ left: Math.max(0, c), behavior: "smooth" });
            }
        }, [a]),
        e.jsx("div", {
            className: "m26-track-wrap",
            children: e.jsx("div", {
                className: "m26-track",
                role: "tablist",
                ref: i,
                children: s.map((d) => {
                    const r = a === d.id,
                        p = l == null ? void 0 : l[d.id];
                    return e.jsxs(
                        "button",
                        {
                            role: "tab",
                            "aria-selected": r,
                            className: `m26-seg btn-plain ${r ? "on" : ""}`,
                            onClick: () => t(d.id),
                            children: [
                                o &&
                                    e.jsx("span", {
                                        className: "m26-seg-ic",
                                        children: o(d.id, r),
                                    }),
                                e.jsx("span", { children: d.zh }),
                                p != null && e.jsx("em", { children: p }),
                            ],
                        },
                        d.id,
                    );
                }),
            }),
        })
    );
}
const Qa = (s) => {
        const a = Va[s] || Pa;
        return e.jsx(a, { size: 15, strokeWidth: 2 });
    },
    Et = (s) => e.jsx(ms, { category: s, size: 16 });
function aa(s, a, t) {
    const l = { all: s.length };
    for (const o of t) l[o] = 0;
    for (const o of s) {
        const i = a(o);
        l[i] = (l[i] || 0) + 1;
    }
    return l;
}
function na(s) {
    const { mallCartAdd: a } = H(),
        t = V();
    return (l) => {
        var d, r;
        const o = ((d = l.colors) == null ? void 0 : d[0]) || "",
            i = ((r = l.sizes) == null ? void 0 : r[0]) || "";
        (a(s, {
            id: `${l.id}--${o || "x"}--${i || "x"}`,
            iconKey: Ie(l),
            title: l.title,
            brand: l.brand,
            price: l.price,
            qty: 1,
            color: o,
            size: i,
            ...(l.image ? { image: l.image } : null),
        }),
            t(
                `已加入购物车${o || i ? ` · ${[o, i].filter(Boolean).join(" / ")}` : ""}`,
            ));
    };
}
function Bt({
    ownerId: s,
    ownerLabel: a,
    onSearch: t,
    onOpenCart: l,
    onOpenProduct: o,
    onJumpShop: i,
}) {
    var m, v;
    const [d, r] = f.useState("all"),
        p = ra(s),
        c = oa(s),
        b = na(s),
        x = f.useMemo(
            () =>
                aa(
                    p,
                    pe,
                    Ye.map((k) => k.id),
                ),
            [p],
        ),
        n = ln(p, d),
        u = ka(),
        g =
            ((m = c == null ? void 0 : c.home) == null ? void 0 : m.title) ||
            `${u}日上新
这一季的新东西`,
        h =
            ((v = c == null ? void 0 : c.home) == null ? void 0 : v.sub) ||
            `${Ye.length} 个分类 · 共 ${p.length} 件`;
    return e.jsxs("div", {
        className: "mall-view",
        children: [
            e.jsxs("header", {
                className: "mall-top",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsx("h1", {
                                className: "mall-title",
                                children: "今日推荐",
                            }),
                            e.jsx("div", {
                                className: "mall-sub",
                                children: "今日也有值得带回家的东西",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mall-actions",
                        children: [
                            e.jsx(la, { ownerId: s }),
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: t,
                                "aria-label": "自定义商品搜索",
                                children: e.jsx(Gs, {
                                    size: 17,
                                    strokeWidth: 1.9,
                                }),
                            }),
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: l,
                                "aria-label": "购物车",
                                children: e.jsx(ze, {
                                    size: 17,
                                    strokeWidth: 1.9,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx(Gt, {
                ownerId: s,
                items: p,
                heroTitle: g,
                heroSub: h,
                onOpenProduct: o,
                onJumpShop: i,
            }),
            e.jsxs("div", {
                className: "m26-head",
                children: [
                    e.jsx("h2", { children: "商品分类" }),
                    e.jsxs("button", {
                        className: "m26-more btn-plain",
                        onClick: () => i(d),
                        children: [
                            "查看全部",
                            e.jsx(he, { size: 14, strokeWidth: 2.2 }),
                        ],
                    }),
                ],
            }),
            e.jsx(ps, { tabs: fs, value: d, onChange: r, counts: x, icon: Qa }),
            e.jsxs("div", {
                className: "m26-head",
                children: [
                    e.jsx("h2", { children: "为你精选" }),
                    e.jsxs("span", {
                        className: "m26-count",
                        children: [n.length, " 件"],
                    }),
                ],
            }),
            e.jsxs("div", {
                className: "m26-rail",
                children: [
                    n
                        .slice(0, 10)
                        .map((k) =>
                            e.jsx(
                                us,
                                {
                                    item: k,
                                    onClick: () => o(k),
                                    onAdd: () => b(k),
                                    variant: "home",
                                },
                                k.id,
                            ),
                        ),
                    n.length === 0 &&
                        e.jsx("div", {
                            className: "m26-empty",
                            children: "这一类还没上货 · 点右上角刷新一次",
                        }),
                ],
            }),
            e.jsx("div", {
                className: "m26-head",
                children: e.jsx("h2", { children: "按分类逛" }),
            }),
            e.jsx("div", {
                className: "m26-catlist",
                children: Ye.map((k) => {
                    const w = p.filter((A) => pe(A) === k.id),
                        y = Va[k.id];
                    return e.jsxs(
                        "button",
                        {
                            className: "m26-catrow btn-plain",
                            onClick: () => i(k.id),
                            children: [
                                e.jsx("span", {
                                    className: "m26-catrow-ic",
                                    children: e.jsx(y, {
                                        size: 18,
                                        strokeWidth: 1.9,
                                    }),
                                }),
                                e.jsxs("span", {
                                    className: "m26-catrow-txt",
                                    children: [
                                        e.jsx("b", { children: k.zh }),
                                        e.jsx("small", {
                                            children: w.length
                                                ? `${w.length} 件 · ${[...new Set(w.map((A) => A.brand).filter(Boolean))].slice(0, 2).join("、") || k.en}`
                                                : "还没上货",
                                        }),
                                    ],
                                }),
                                e.jsx("span", {
                                    className: "m26-stack",
                                    children: w
                                        .slice(0, 3)
                                        .map((A) =>
                                            e.jsx(
                                                "i",
                                                {
                                                    children: e.jsx(ne, {
                                                        item: A,
                                                        size: 22,
                                                        strokeWidth: 1.7,
                                                    }),
                                                },
                                                A.id,
                                            ),
                                        ),
                                }),
                                e.jsx(he, {
                                    size: 16,
                                    strokeWidth: 2,
                                    className: "m26-chev",
                                }),
                            ],
                        },
                        k.id,
                    );
                }),
            }),
        ],
    });
}
const ta = (s) => `/ToT/mall/banners/${s}.jpg`,
    Xa = {
        home: ["home", "home-2", "home-3"],
        digital: ["digital", "digital-2", "digital-3"],
        phone: ["phone", "phone-2", "phone-3"],
        watch: [
            "watch",
            "watch-2",
            "watch-3",
            "watch-4",
            "watch-5",
            "watch-6",
            "watch-7",
            "watch-8",
            "watch-9",
        ],
        controller: [
            "controller",
            "controller-2",
            "controller-3",
            "controller-4",
            "controller-5",
            "controller-6",
            "controller-7",
        ],
        apparel: [
            "apparel",
            "apparel-2",
            "apparel-3",
            "apparel-4",
            "apparel-5",
            "apparel-6",
        ],
        handbag: [
            "handbag",
            "handbag-2",
            "handbag-3",
            "handbag-4",
            "handbag-5",
            "handbag-6",
        ],
        coat: ["coat"],
        jewelry: ["jewelry"],
        perfume: ["perfume", "perfume-2", "perfume-3", "perfume-4"],
        skincare: ["skincare", "skincare-2"],
        care: ["care", "care-2"],
        living: ["living"],
        gift: ["gift", "gift-2", "gift-3", "gift-4"],
        giftbox: ["giftbox", "giftbox-2", "giftbox-3"],
    },
    _t = new Set([
        "home",
        "home-2",
        "phone-3",
        "watch",
        "watch-2",
        "watch-5",
        "watch-6",
        "watch-7",
        "watch-8",
        "watch-9",
        "controller",
        "controller-2",
        "controller-4",
        "controller-5",
        "controller-6",
        "controller-7",
        "apparel-2",
        "apparel-3",
        "apparel-4",
        "apparel-5",
        "apparel-6",
        "handbag",
        "handbag-2",
        "handbag-3",
        "handbag-4",
        "handbag-5",
        "handbag-6",
        "coat",
        "jewelry",
        "perfume",
        "perfume-2",
        "perfume-4",
        "skincare-2",
        "care",
        "living",
        "gift",
        "gift-2",
        "gift-3",
        "gift-4",
        "giftbox",
        "giftbox-2",
        "giftbox-3",
    ]),
    Kt = (s) => {
        const a = /\/mall\/banners\/([\w-]+)\.jpg$/.exec(String(s || ""));
        return a && _t.has(a[1]) ? "dark" : "light";
    },
    It = (s) => {
        let a = 7;
        for (const t of String(s || "")) a = (a * 31 + t.charCodeAt(0)) >>> 0;
        return a;
    },
    Ws = (s, a = "") => {
        const t = Xa[s];
        return t ? ta(t[It(a) % t.length]) : null;
    },
    Za = {
        digital: "digital",
        apparel: "apparel",
        jewelry: "jewelry",
        care: "care",
        living: "living",
        gift: "gift",
    },
    qt = Object.fromEntries(Object.entries(Za).map(([s, a]) => [s, ta(a)])),
    Ht = [
        [/headphones|speaker|camera/, "digital"],
        [/smartphone/, "phone"],
        [/watch/, "watch"],
        [/controller/, "controller"],
        [/sneaker|running-shoe|boots|heels|sandals|loafers/, "apparel"],
        [/handbag|backpack/, "handbag"],
        [
            /tee|shirt|blouse|hoodie|jacket|sweater|tank|shorts|trousers|skirt|dress|cap/,
            "coat",
        ],
        [/necklace|jewelry|earrings|ring/, "jewelry"],
        [/perfume/, "perfume"],
        [/skincare/, "skincare"],
        [/candle/, "living"],
        [/bouquet/, "gift"],
        [/gift|letter/, "giftbox"],
    ];
function Ut(s) {
    const a = Ie(s),
        t = (s == null ? void 0 : s.id) || (s == null ? void 0 : s.title);
    for (const [o, i] of Ht) if (o.test(a) && Xa[i]) return Ws(i, t);
    const l = Za[pe(s)];
    return l ? Ws(l, t) : null;
}
const Ja = ["digital", "apparel", "care", "jewelry", "gift", "living"];
function Gt({
    ownerId: s,
    items: a,
    heroTitle: t,
    heroSub: l,
    onOpenProduct: o,
    onJumpShop: i,
}) {
    const { state: d } = H(),
        r = d.mall.bannerPhotos || {},
        p = f.useMemo(() => {
            const h = [
                { key: "theme", kind: "theme", photo: r.home || Ws("home", t) },
            ];
            for (const m of Ja) {
                const v = a.find((k) => pe(k) === m);
                if (
                    v &&
                    (h.push({
                        key: m,
                        kind: "pick",
                        cat: m,
                        item: v,
                        photo: r[m] || Ut(v),
                    }),
                    h.length >= 4)
                )
                    break;
            }
            return h;
        }, [a, r, t]),
        c = f.useRef(null),
        [b, x] = f.useState(0),
        n = f.useRef(0);
    f.useEffect(() => {
        const h = setInterval(() => {
            const m = c.current;
            if (!m || Date.now() - n.current < 8e3 || p.length < 2) return;
            const v = (Math.round(m.scrollLeft / m.clientWidth) + 1) % p.length;
            m.scrollTo({ left: v * m.clientWidth, behavior: "smooth" });
        }, 5e3);
        return () => clearInterval(h);
    }, [p.length]);
    const u = () => {
            const h = c.current;
            h && x(Math.round(h.scrollLeft / h.clientWidth));
        },
        g = (h) => {
            const m = c.current;
            (m && m.scrollTo({ left: h * m.clientWidth, behavior: "smooth" }),
                (n.current = Date.now()));
        };
    return e.jsxs("div", {
        className: "m26-car",
        children: [
            e.jsx("div", {
                className: "m26-car-track",
                ref: c,
                onScroll: u,
                onTouchStart: () => {
                    n.current = Date.now();
                },
                onPointerDown: () => {
                    n.current = Date.now();
                },
                children: p.map((h) =>
                    e.jsxs(
                        "button",
                        {
                            className: `m26-slide btn-plain ${h.photo ? `photo ${Kt(h.photo)}` : "plain"}`,
                            onClick: () =>
                                h.kind === "theme" ? i("all") : o(h.item),
                            children: [
                                h.photo &&
                                    e.jsxs("span", {
                                        className: "m26-slide-ph",
                                        "aria-hidden": !0,
                                        children: [
                                            e.jsx(de, {
                                                src: h.photo,
                                                alt: "",
                                            }),
                                            e.jsx("i", {}),
                                        ],
                                    }),
                                h.kind === "theme"
                                    ? e.jsxs("span", {
                                          className: "m26-slide-copy",
                                          children: [
                                              e.jsx("small", {
                                                  children: "今日推荐",
                                              }),
                                              e.jsx("b", {
                                                  children: t
                                                      .split(
                                                          `
`,
                                                      )
                                                      .map((m, v) =>
                                                          e.jsxs(
                                                              Es.Fragment,
                                                              {
                                                                  children: [
                                                                      v > 0 &&
                                                                          e.jsx(
                                                                              "br",
                                                                              {},
                                                                          ),
                                                                      m,
                                                                  ],
                                                              },
                                                              v,
                                                          ),
                                                      ),
                                              }),
                                              e.jsx("span", { children: l }),
                                              e.jsx("span", {
                                                  className: "m26-slide-cta",
                                                  children: e.jsxs("i", {
                                                      children: [
                                                          "逛全部",
                                                          e.jsx(he, {
                                                              size: 12,
                                                              strokeWidth: 2.6,
                                                          }),
                                                      ],
                                                  }),
                                              }),
                                          ],
                                      })
                                    : e.jsxs("span", {
                                          className: "m26-slide-copy",
                                          children: [
                                              e.jsxs("small", {
                                                  children: [
                                                      ls(h.cat),
                                                      " · ",
                                                      h.item.brand || "精选",
                                                  ],
                                              }),
                                              e.jsx("b", {
                                                  children: h.item.title,
                                              }),
                                              e.jsx("span", {
                                                  children:
                                                      h.item.eyebrow ||
                                                      h.item.desc ||
                                                      "",
                                              }),
                                              e.jsxs("span", {
                                                  className: "m26-slide-cta",
                                                  children: [
                                                      "¥",
                                                      Number(
                                                          h.item.price || 0,
                                                      ).toLocaleString(),
                                                      e.jsxs("i", {
                                                          children: [
                                                              "去看看",
                                                              e.jsx(he, {
                                                                  size: 12,
                                                                  strokeWidth: 2.6,
                                                              }),
                                                          ],
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                !h.photo &&
                                    e.jsx("span", {
                                        className: "m26-slide-pic",
                                        children: e.jsx(ne, {
                                            item: h.item,
                                            size: 104,
                                        }),
                                    }),
                            ],
                        },
                        h.key,
                    ),
                ),
            }),
            p.length > 1 &&
                e.jsx("div", {
                    className: "m26-dots",
                    role: "tablist",
                    children: p.map((h, m) =>
                        e.jsx(
                            "button",
                            {
                                className: `btn-plain ${b === m ? "on" : ""}`,
                                onClick: () => g(m),
                                "aria-label": `第 ${m + 1} 张`,
                            },
                            h.key,
                        ),
                    ),
                }),
        ],
    });
}
function Yt({ ownerId: s, onBack: a }) {
    const { state: t, patch: l } = H(),
        o = V(),
        i = t.mall.bannerPhotos || {},
        d = ra(s),
        r = f.useRef(null),
        [p, c] = f.useState(null),
        b = (u, g) =>
            l((h) => {
                const m = { ...(h.mall.bannerPhotos || {}) };
                return (
                    g ? (m[u] = g) : delete m[u],
                    { mall: { ...h.mall, bannerPhotos: m } }
                );
            }),
        x = async (u) => {
            var m;
            const g = (m = u.target.files) == null ? void 0 : m[0];
            if (((u.target.value = ""), !g || !p)) return;
            const h = await Ns(g, { note: `商城横幅 ${p}` });
            h && (b(p, h), o("已换上"));
        },
        n = [
            { k: "home", zh: "今日推荐（第一张）", sub: "整批的主题图" },
            ...Ja.map((u) => {
                var g;
                return {
                    k: u,
                    zh: ls(u),
                    sub:
                        ((g = d.find((h) => pe(h) === u)) == null
                            ? void 0
                            : g.title) || "这一类还没上货",
                };
            }),
        ];
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "首页横幅图片", onBack: a }),
            e.jsx("p", {
                className: "m26-hint",
                children:
                    "首页横幅会轮播「今日推荐」和几个分类里的一件商品。每个位置可以换成你自己的商品海报（横版，约 2.4 : 1，主体放右边，左边留给文字）。图片只存在这台手机上。",
            }),
            e.jsx(se, {
                children: n.map((u) => {
                    const g =
                        i[u.k] ||
                        (u.k === "home" ? ta("home") : qt[u.k]) ||
                        null;
                    return e.jsxs(
                        "div",
                        {
                            className: "m26-bp",
                            children: [
                                e.jsx("span", {
                                    className: "m26-bp-pic",
                                    children: g
                                        ? String(g).startsWith("asset:")
                                            ? e.jsx(de, { src: g, alt: "" })
                                            : e.jsx("img", { src: g, alt: "" })
                                        : e.jsx(Ze, {
                                              size: 20,
                                              strokeWidth: 1.6,
                                          }),
                                }),
                                e.jsxs("span", {
                                    className: "m26-bp-t",
                                    children: [
                                        e.jsx("b", { children: u.zh }),
                                        e.jsxs("small", {
                                            children: [
                                                i[u.k]
                                                    ? "自定义"
                                                    : g
                                                      ? "内置照片"
                                                      : "没有照片 · 显示商品图标",
                                                " · ",
                                                u.sub,
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("span", {
                                    className: "m26-bp-acts",
                                    children: [
                                        e.jsx("button", {
                                            className:
                                                "m26-mini dark btn-plain",
                                            onClick: () => {
                                                var h;
                                                (c(u.k),
                                                    (h = r.current) == null ||
                                                        h.click());
                                            },
                                            children: i[u.k] ? "更换" : "上传",
                                        }),
                                        i[u.k] &&
                                            e.jsx("button", {
                                                className: "m26-mini btn-plain",
                                                onClick: () => {
                                                    (b(u.k, null), o("已恢复"));
                                                },
                                                children: "恢复",
                                            }),
                                    ],
                                }),
                            ],
                        },
                        u.k,
                    );
                }),
            }),
            e.jsx("input", {
                ref: r,
                type: "file",
                accept: "image/*",
                hidden: !0,
                onChange: x,
            }),
        ],
    });
}
function Vt({
    ownerId: s,
    cat: a,
    setCat: t,
    onSearch: l,
    onOpenCart: o,
    onOpenProduct: i,
}) {
    var u, g;
    const d = ra(s),
        r = oa(s),
        p = na(s),
        c = f.useMemo(
            () =>
                aa(
                    d,
                    pe,
                    Ye.map((h) => h.id),
                ),
            [d],
        ),
        b = ln(d, a),
        x = fs.find((h) => h.id === a) || fs[0],
        n =
            d.find((h) => {
                var m;
                return (
                    ((m = r == null ? void 0 : r.shop) == null
                        ? void 0
                        : m.pick) && h.title === r.shop.pick
                );
            }) ||
            d.find((h) => pe(h) === "digital") ||
            d[0];
    return e.jsxs("div", {
        className: "mall-view",
        children: [
            e.jsxs("header", {
                className: "mall-top",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsx("h1", {
                                className: "mall-title",
                                children: "商城",
                            }),
                            e.jsx("div", {
                                className: "mall-sub",
                                children: "把喜欢的东西放进购物车",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mall-actions",
                        children: [
                            e.jsx(la, { ownerId: s }),
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: l,
                                "aria-label": "搜索",
                                children: e.jsx(Gs, {
                                    size: 17,
                                    strokeWidth: 1.9,
                                }),
                            }),
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: o,
                                "aria-label": "购物袋",
                                children: e.jsx(ze, {
                                    size: 17,
                                    strokeWidth: 1.9,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            n &&
                e.jsxs("button", {
                    className: "m26-promo btn-plain",
                    onClick: () => i(n),
                    children: [
                        e.jsxs("span", {
                            className: "m26-promo-copy",
                            children: [
                                e.jsx("small", {
                                    children:
                                        ((u = r == null ? void 0 : r.shop) ==
                                        null
                                            ? void 0
                                            : u.kicker) || `NEW IN · ${ka()}季`,
                                }),
                                e.jsx("b", {
                                    children:
                                        ((g = r == null ? void 0 : r.shop) ==
                                        null
                                            ? void 0
                                            : g.title) || n.title,
                                }),
                                e.jsx("span", {
                                    className: "m26-promo-meta",
                                    children: [
                                        n.brand,
                                        `¥${Number(n.price || 0).toLocaleString()}`,
                                    ]
                                        .filter(Boolean)
                                        .join(" · "),
                                }),
                                e.jsxs("span", {
                                    className: "m26-promo-cta",
                                    children: [
                                        "去看看",
                                        e.jsx(he, {
                                            size: 13,
                                            strokeWidth: 2.4,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("span", {
                            className: "m26-promo-pic",
                            children: e.jsx(ne, {
                                item: n,
                                size: 96,
                                strokeWidth: 1.5,
                            }),
                        }),
                    ],
                }),
            e.jsx(ps, { tabs: fs, value: a, onChange: t, counts: c, icon: Qa }),
            e.jsxs("div", {
                className: "m26-cat-head",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsx("small", { children: x.en }),
                            e.jsx("h2", {
                                children: x.id === "all" ? "全部商品" : x.zh,
                            }),
                        ],
                    }),
                    e.jsxs("span", {
                        className: "m26-count",
                        children: [b.length, " 件"],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "m26-grid",
                children: b.map((h) =>
                    e.jsx(
                        us,
                        {
                            item: h,
                            onClick: () => i(h),
                            onAdd: () => p(h),
                            showCat: a === "all",
                        },
                        h.id,
                    ),
                ),
            }),
            b.length === 0 &&
                e.jsxs("div", {
                    className: "m26-empty big",
                    children: [
                        x.zh,
                        "还没上货",
                        e.jsx("br", {}),
                        e.jsx("span", {
                            children: "点右上角的刷新，每个分类都会补上",
                        }),
                    ],
                }),
        ],
    });
}
function Qt({ ownerId: s, onSearch: a, onOpenFoodOrders: t, onOpenFood: l }) {
    var u, g;
    const [o, i] = f.useState("all"),
        d = Nl(s),
        r = oa(s),
        p = f.useMemo(
            () =>
                aa(
                    d,
                    Be,
                    Is.map((h) => h.id),
                ),
            [d],
        ),
        c = vl(d, o),
        b = yn(),
        x =
            ((u = r == null ? void 0 : r.food) == null ? void 0 : u.title) ||
            `${b}时间
附近现做`,
        n =
            ((g = r == null ? void 0 : r.food) == null ? void 0 : g.sub) ||
            `${d.length} 道 · 配送约 30 分钟`;
    return e.jsxs("div", {
        className: "mall-view",
        children: [
            e.jsxs("header", {
                className: "mall-top",
                children: [
                    e.jsxs("div", {
                        children: [
                            e.jsx("h1", {
                                className: "mall-title",
                                children: "外卖",
                            }),
                            e.jsx("div", {
                                className: "mall-sub",
                                children: "附近的热乎饭，马上送到",
                            }),
                        ],
                    }),
                    e.jsxs("div", {
                        className: "mall-actions",
                        children: [
                            e.jsx(la, { ownerId: s }),
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: a,
                                "aria-label": "添加外卖",
                                children: e.jsx(Gs, {
                                    size: 17,
                                    strokeWidth: 1.9,
                                }),
                            }),
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: t,
                                "aria-label": "外卖订单",
                                children: e.jsx(Aa, {
                                    size: 17,
                                    strokeWidth: 1.9,
                                }),
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx("div", {
                className: "mall-hero food-hero",
                style: {
                    backgroundImage: `linear-gradient(90deg,rgba(255,255,255,.97) 0%,rgba(255,255,255,.86) 33%,rgba(255,255,255,.16) 72%,rgba(255,255,255,0) 100%),url(${Rt.food})`,
                },
                children: e.jsxs("div", {
                    className: "mall-hero-copy",
                    children: [
                        e.jsx("h2", {
                            children: x
                                .split(
                                    `
`,
                                )
                                .map((h, m) =>
                                    e.jsxs(
                                        Es.Fragment,
                                        {
                                            children: [
                                                m > 0 && e.jsx("br", {}),
                                                h,
                                            ],
                                        },
                                        m,
                                    ),
                                ),
                        }),
                        e.jsx("p", { children: n }),
                    ],
                }),
            }),
            e.jsx(ps, { tabs: Ot, value: o, onChange: i, counts: p, icon: Et }),
            e.jsx("div", {
                className: "m26-foods",
                children: c.map((h) => {
                    const m = Be(h);
                    return e.jsxs(
                        "button",
                        {
                            className: "m26-food btn-plain",
                            onClick: () => l(h),
                            children: [
                                e.jsx("span", {
                                    className: `m26-food-pic${h.photo ? " photo" : ""}`,
                                    children: e.jsx(Ya, {
                                        item: h,
                                        category: m,
                                        size: 40,
                                    }),
                                }),
                                e.jsxs("span", {
                                    className: "m26-food-body",
                                    children: [
                                        e.jsxs("b", {
                                            children: [
                                                h.dish,
                                                h.custom
                                                    ? e.jsx("span", {
                                                          className: "mta-mine",
                                                          children: "MINE",
                                                      })
                                                    : null,
                                            ],
                                        }),
                                        e.jsx("small", { children: h.shop }),
                                        e.jsxs("span", {
                                            className: "m26-tags",
                                            children: [
                                                e.jsx("i", { children: vs(m) }),
                                                e.jsxs("i", {
                                                    children: [
                                                        e.jsx(rs, {
                                                            size: 11,
                                                            strokeWidth: 2.2,
                                                        }),
                                                        "约 30 分钟",
                                                    ],
                                                }),
                                                h.note
                                                    ? e.jsx("i", {
                                                          children: h.note,
                                                      })
                                                    : null,
                                            ],
                                        }),
                                        e.jsxs("span", {
                                            className: "m26-food-foot",
                                            children: [
                                                e.jsxs("span", {
                                                    className: "m26-price",
                                                    children: ["¥", h.price],
                                                }),
                                                e.jsx("span", {
                                                    className: "m26-orderbtn",
                                                    children: "下单",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        },
                        h.id,
                    );
                }),
            }),
            c.length === 0 &&
                e.jsxs("div", {
                    className: "m26-empty big",
                    children: [
                        "这一类今天没有",
                        e.jsx("br", {}),
                        e.jsx("span", {
                            children: "点右上角的刷新，每个分类都会补上",
                        }),
                    ],
                }),
        ],
    });
}
function Xt({
    ownerId: s,
    ownerLabel: a,
    onOpenWallet: t,
    onOpenOrders: l,
    onOpenFoodOrders: o,
    onOpenLogistics: i,
    onOpenDelivery: d,
    onOpenAddresses: r,
    onOpenKinship: p,
    onOpenRefreshLog: c,
    onOpenBanners: b,
    onOpenShelf: x,
}) {
    var y, A, F, T;
    const { state: n } = H(),
        u = s === "me",
        g = ((y = n.mall.productOrders) == null ? void 0 : y[s]) || [],
        h = ((A = n.mall.foodOrders) == null ? void 0 : A[s]) || [],
        m = f.useMemo(() => {
            if (u) {
                const $ = (n.characters || []).reduce(
                    (L, W) => Math.min(L, W.createdAt || Date.now()),
                    Date.now(),
                );
                return Math.max(1, Math.floor((Date.now() - $) / 864e5));
            }
            const C = n.characters.find(($) => $.id === s);
            return C
                ? Math.max(
                      1,
                      Math.floor(
                          (Date.now() - (C.createdAt || Date.now())) / 864e5,
                      ),
                  )
                : 0;
        }, [u, s, n.characters]),
        v = f.useMemo(() => {
            if (u) {
                const L = n.me.wechatId;
                return L
                    ? `ID  ${L}`
                    : `ID  ${(n.me.nickname || n.me.realName || "me").toString().toLowerCase().replace(/\s+/g, "_").slice(0, 10)}_${(n.me.id || "").slice(-4) || "0000"}`;
            }
            const C = n.characters.find((L) => L.id === s);
            return C
                ? C.wechatId
                    ? `ID  ${C.wechatId}`
                    : `ID  ${(C.realName || C.name || "char").toString().toLowerCase().replace(/\s+/g, "_").slice(0, 10)}_${(C.id || "").slice(-4)}`
                : "ID  -";
        }, [u, s, n.characters, n.me]),
        k = u
            ? n.me.avatar
            : ((F = n.characters.find((C) => C.id === s)) == null
                  ? void 0
                  : F.avatar) || null,
        w = (a || "·").slice(0, 3);
    return e.jsxs("div", {
        className: "mall-view",
        children: [
            e.jsxs("div", {
                className: "me-account-v2",
                children: [
                    e.jsx("div", {
                        className: `me-avatar-badge ${k ? "has-img" : ""}`,
                        children: k ? e.jsx(de, { src: k, alt: "" }) : w,
                    }),
                    e.jsxs("div", {
                        className: "me-info",
                        children: [
                            e.jsx("div", {
                                className: "me-hello",
                                children: "欢迎回来，账户中心",
                            }),
                            e.jsx("h2", { className: "me-name", children: a }),
                            e.jsxs("div", {
                                className: "me-pills",
                                children: [
                                    e.jsx("span", {
                                        className: "me-pill me-pill-id",
                                        children: v,
                                    }),
                                    e.jsxs("span", {
                                        className: "me-pill me-pill-vip",
                                        children: [
                                            u ? "VIP 会员" : "角色视角",
                                            "　已陪伴 ",
                                            m,
                                            " 天",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx(ct, { ownerId: s, onOpen: t }),
            e.jsx(Zt, { ownerId: s, onOpenOrders: l, onOpenDelivery: d }),
            e.jsx(Nt, { ownerId: s, onOpen: x }),
            e.jsx("div", {
                className: "mall-head",
                children: e.jsx("h2", { children: "订单与物流" }),
            }),
            e.jsxs("div", {
                className: "me-list",
                children: [
                    e.jsx(Oe, {
                        icon: e.jsx(ze, { size: 16 }),
                        title: "商品订单",
                        value: `${g.length} 笔 ›`,
                        onClick: l,
                    }),
                    e.jsx(Oe, {
                        icon: e.jsx(Aa, { size: 16 }),
                        title: "外卖订单",
                        value: `${h.length} 笔 ›`,
                        onClick: o,
                    }),
                    e.jsx(Oe, {
                        icon: e.jsx(Ma, { size: 16 }),
                        title: "商品物流",
                        value: g.some((C) => C.status !== "done")
                            ? "运输中 ›"
                            : "›",
                        onClick: i,
                    }),
                    e.jsx(Oe, {
                        icon: e.jsx(Ke, { size: 16 }),
                        title: "外卖送达查询",
                        value: ((T = h[0]) == null ? void 0 : T.eta) || "›",
                        onClick: d,
                    }),
                ],
            }),
            e.jsx("div", {
                className: "mall-head",
                style: { marginTop: 20 },
                children: e.jsx("h2", { children: "账户设置" }),
            }),
            e.jsxs("div", {
                className: "me-list",
                children: [
                    e.jsx(Oe, {
                        icon: e.jsx(Ke, { size: 16 }),
                        title: "收货地址",
                        value: "›",
                        onClick: r,
                    }),
                    e.jsx(Oe, {
                        icon: e.jsx(Ze, { size: 16 }),
                        title: "首页横幅图片",
                        value: `${Object.keys(n.mall.bannerPhotos || {}).length} 张自定义 ›`,
                        onClick: b,
                    }),
                    e.jsx(Oe, {
                        icon: e.jsx(ks, { size: 16 }),
                        title: "亲属卡",
                        value: `${(n.mall.kinshipCards || []).filter((C) => C.holderId === s || C.granterId === s).length} 张 ›`,
                        onClick: p,
                    }),
                ],
            }),
            e.jsx("div", {
                className: "mall-head",
                style: { marginTop: 20 },
                children: e.jsx("h2", { children: "刷新与后台" }),
            }),
            e.jsx(Jt, { onOpenLog: c }),
        ],
    });
}
function Zt({ ownerId: s, onOpenOrders: a, onOpenDelivery: t }) {
    var b, x;
    const { state: l } = H(),
        o = Le(3e4),
        i = ((b = l.mall.productOrders) == null ? void 0 : b[s]) || [],
        d = ((x = l.mall.foodOrders) == null ? void 0 : x[s]) || [],
        r = (n) => i.filter((u) => Ps(u, o) === n).length,
        p = d.filter((n) => !Ee(n, o).done).length,
        c = [
            {
                k: "toship",
                zh: "待发货",
                Icon: En,
                n: r("toship"),
                on: () => a("toship"),
            },
            {
                k: "transit",
                zh: "运输中",
                Icon: Bn,
                n: r("transit"),
                on: () => a("transit"),
            },
            {
                k: "toreceive",
                zh: "待收货",
                Icon: ze,
                n: r("toreceive"),
                on: () => a("toreceive"),
            },
            { k: "food", zh: "外卖在路上", Icon: _n, n: p, on: t },
        ];
    return e.jsx("div", {
        className: "m26-strip",
        children: c.map((n) =>
            e.jsxs(
                "button",
                {
                    className: "btn-plain",
                    onClick: n.on,
                    children: [
                        e.jsxs("span", {
                            className: "m26-strip-ic",
                            children: [
                                e.jsx(n.Icon, { size: 20, strokeWidth: 1.8 }),
                                n.n > 0 &&
                                    e.jsx("em", {
                                        className: "m26-badge",
                                        children: n.n,
                                    }),
                            ],
                        }),
                        e.jsx("span", { children: n.zh }),
                    ],
                },
                n.k,
            ),
        ),
    });
}
function Oe({ icon: s, title: a, value: t, onClick: l }) {
    return e.jsxs("button", {
        className: "me-row btn-plain",
        onClick: l,
        children: [
            e.jsx("div", { className: "me-row-icon", children: s }),
            e.jsx("span", { className: "me-row-title", children: a }),
            e.jsx("span", {
                className: "mall-muted",
                style: { fontSize: 12 },
                children: t,
            }),
        ],
    });
}
function Jt({ onOpenLog: s }) {
    var p;
    const { state: a, mallRefreshSetPaused: t, mallRefreshEnqueue: l } = H(),
        o = a.mall.refreshPaused,
        i = a.mall.refreshRunning,
        d = (a.mall.refreshQueue || []).length,
        r = () => {
            (l({ ownerId: "me", source: "global", kind: "all" }),
                (a.characters || []).forEach((c) =>
                    l({ ownerId: c.id, source: "global", kind: "all" }),
                ));
        };
    return e.jsxs("div", {
        className: "me-list",
        children: [
            e.jsxs("button", {
                className: "me-row btn-plain",
                onClick: r,
                children: [
                    e.jsx("div", {
                        className: "me-row-icon",
                        children: e.jsx(wa, { size: 16 }),
                    }),
                    e.jsxs("span", {
                        className: "me-row-title",
                        children: [
                            "全局刷新（我 + ",
                            a.characters.length,
                            " 个角色）",
                        ],
                    }),
                    e.jsx("span", {
                        className: "mall-muted",
                        style: { fontSize: 12 },
                        children: i ? "刷新中…" : d > 0 ? `${d} 待刷` : "›",
                    }),
                ],
            }),
            e.jsxs("button", {
                className: "me-row btn-plain",
                onClick: () => t(!o),
                children: [
                    e.jsx("div", {
                        className: "me-row-icon",
                        children: o
                            ? e.jsx(Ta, { size: 16 })
                            : e.jsx(La, { size: 16 }),
                    }),
                    e.jsx("span", {
                        className: "me-row-title",
                        children: o ? "继续后台刷新" : "暂停后台刷新",
                    }),
                    e.jsx("span", {
                        className: "mall-muted",
                        style: { fontSize: 12 },
                        children: o ? "已暂停 ›" : "运行中 ›",
                    }),
                ],
            }),
            e.jsxs("button", {
                className: "me-row btn-plain",
                onClick: s,
                children: [
                    e.jsx("div", {
                        className: "me-row-icon",
                        children: e.jsx(Da, { size: 16 }),
                    }),
                    e.jsx("span", {
                        className: "me-row-title",
                        children: "刷新记录",
                    }),
                    e.jsxs("span", {
                        className: "mall-muted",
                        style: { fontSize: 12 },
                        children: [
                            ((p = a.mall.refreshLog) == null
                                ? void 0
                                : p.length) || 0,
                            " 条 ›",
                        ],
                    }),
                ],
            }),
        ],
    });
}
function ne({ item: s, iconKey: a, size: t = 60, strokeWidth: l }) {
    return s != null && s.image
        ? e.jsx(de, { className: "m26-pic-img", src: s.image, alt: "" })
        : e.jsx(Ds, { iconKey: a || Ie(s), size: t, strokeWidth: l });
}
function us({
    item: s,
    onClick: a,
    onAdd: t,
    variant: l = "shop",
    showCat: o = !1,
}) {
    const i = Ie(s),
        d = l === "home";
    return e.jsxs("div", {
        className: `m26-card ${d ? "home" : ""}`,
        onClick: a,
        role: "button",
        tabIndex: 0,
        children: [
            e.jsxs("div", {
                className: "m26-card-pic",
                children: [
                    o &&
                        e.jsx("span", {
                            className: "m26-card-cat",
                            children: ls(pe(s)),
                        }),
                    e.jsx(ne, { item: s, iconKey: i, size: d ? 64 : 60 }),
                ],
            }),
            s.brand &&
                e.jsx("div", {
                    className: "m26-card-brand",
                    children: s.brand,
                }),
            e.jsx("div", { className: "m26-card-title", children: s.title }),
            !d &&
                ((s.custom && s.desc) || s.eyebrow) &&
                e.jsx("div", {
                    className: "m26-card-eyebrow",
                    children: (s.custom && s.desc) || s.eyebrow,
                }),
            e.jsxs("div", {
                className: "m26-card-foot",
                children: [
                    e.jsxs("span", {
                        className: "m26-price",
                        children: ["¥", Number(s.price || 0).toLocaleString()],
                    }),
                    t &&
                        e.jsx("button", {
                            className: "m26-add btn-plain",
                            onClick: (r) => {
                                (r.stopPropagation(), t());
                            },
                            "aria-label": "加入购物车",
                            children: e.jsx(_e, { size: 16, strokeWidth: 2.6 }),
                        }),
                ],
            }),
        ],
    });
}
function la({ ownerId: s }) {
    const { state: a, mallRefreshEnqueue: t } = H(),
        l = a.mall.refreshRunning != null,
        o = (a.mall.refreshQueue || []).some((d) => d.ownerId === s),
        i = l || o;
    return e.jsxs("button", {
        className: "mall-refresh-dot btn-plain",
        "aria-label": "刷新商品",
        onClick: () => t({ ownerId: s, source: "page", kind: "all" }),
        children: [
            e.jsx(ys, {
                size: 16,
                strokeWidth: 1.9,
                className: l ? "spin" : "",
            }),
            i && e.jsx("span", { className: "dot" }),
        ],
    });
}
const ua = {
    title: "",
    brand: "",
    price: "",
    desc: "",
    category: "gift",
    iconKey: "product-gift",
    image: "",
};
function el({ open: s, onClose: a, editing: t, onSave: l }) {
    const o = V(),
        [i, d] = f.useState(ua),
        [r, p] = f.useState(!1),
        c = f.useRef(null),
        b = f.useMemo(() => Cn(), []);
    f.useEffect(() => {
        s &&
            d(
                t
                    ? {
                          title: t.title || "",
                          brand: t.brand || "",
                          price: t.price != null ? String(t.price) : "",
                          desc: t.desc || "",
                          category: pe(t),
                          iconKey: Ie(t),
                          image: t.image || "",
                      }
                    : ua,
            );
    }, [s, t]);
    const x = (m) => (v) => d((k) => ({ ...k, [m]: v })),
        n = async (m) => {
            var k;
            const v = (k = m.target.files) == null ? void 0 : k[0];
            if (((m.target.value = ""), !!v)) {
                p(!0);
                try {
                    const w = await Ns(v, { note: "自定义商品图" });
                    w && d((y) => ({ ...y, image: w }));
                } catch {
                    o("图片存不进去", "error");
                } finally {
                    p(!1);
                }
            }
        },
        u = {
            id: (t == null ? void 0 : t.id) || "cus-preview",
            title: i.title.trim() || "商品名",
            brand: i.brand.trim(),
            price: Math.max(0, Number(i.price) || 0),
            desc: i.desc.trim(),
            category: i.category,
            iconKey: i.iconKey,
            ...(i.image ? { image: i.image } : null),
            eyebrow: "自己添加",
            custom: !0,
        },
        g = !!i.title.trim(),
        h = (m) => {
            g &&
                l(
                    {
                        ...u,
                        id: (t == null ? void 0 : t.id) || me("cus-"),
                        createdAt:
                            (t == null ? void 0 : t.createdAt) || Date.now(),
                        custom: !0,
                    },
                    m,
                );
        };
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: t ? "编辑商品" : "自定义商品",
        children: e.jsxs("div", {
            className: "cp-edit",
            children: [
                e.jsxs("div", {
                    className: "cp-hero",
                    children: [
                        e.jsxs("button", {
                            className: "cp-hero-pic btn-plain",
                            onClick: () => {
                                var m;
                                return (m = c.current) == null
                                    ? void 0
                                    : m.click();
                            },
                            "aria-label": i.image ? "换一张图片" : "上传图片",
                            children: [
                                i.image
                                    ? e.jsx(de, { src: i.image, alt: "" })
                                    : e.jsx(Ds, {
                                          iconKey: i.iconKey,
                                          size: 88,
                                      }),
                                e.jsxs("span", {
                                    className: "cp-hero-cta",
                                    children: [
                                        e.jsx(Ze, { size: 14, strokeWidth: 2 }),
                                        r
                                            ? "正在存…"
                                            : i.image
                                              ? "换一张"
                                              : "上传图片",
                                    ],
                                }),
                            ],
                        }),
                        i.image &&
                            e.jsx("button", {
                                className: "cp-hero-x btn-plain",
                                onClick: () => x("image")(""),
                                children: "去掉图片，用图标",
                            }),
                        e.jsx("input", {
                            ref: c,
                            type: "file",
                            accept: "image/*",
                            hidden: !0,
                            onChange: n,
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "ios-list",
                    children: [
                        e.jsx(Re, {
                            label: "商品名",
                            children: e.jsx(Fe, {
                                value: i.title,
                                onChange: x("title"),
                                placeholder: "例如：手写卡片",
                            }),
                        }),
                        e.jsx(Re, {
                            label: "品牌",
                            children: e.jsx(Fe, {
                                value: i.brand,
                                onChange: x("brand"),
                                placeholder: "可选",
                            }),
                        }),
                        e.jsx(Re, {
                            label: "价格",
                            children: e.jsx(Fe, {
                                type: "number",
                                value: i.price,
                                onChange: x("price"),
                                placeholder: "¥ 数字",
                            }),
                        }),
                        e.jsx(Re, {
                            label: "介绍",
                            children: e.jsx(Fe, {
                                value: i.desc,
                                onChange: x("desc"),
                                placeholder: "可选，一两句",
                            }),
                        }),
                    ],
                }),
                e.jsx("div", { className: "cp-label", children: "分类" }),
                e.jsx("div", {
                    className: "cp-cats",
                    children: Ye.map((m) =>
                        e.jsx(
                            "button",
                            {
                                className: `btn-plain ${i.category === m.id ? "on" : ""}`,
                                onClick: () => x("category")(m.id),
                                children: m.zh,
                            },
                            m.id,
                        ),
                    ),
                }),
                e.jsxs("div", {
                    className: "cp-label",
                    children: [
                        "图标",
                        e.jsx("small", {
                            children: i.image
                                ? "有图片时显示图片；去掉图片才用图标"
                                : "没有图片时显示它",
                        }),
                    ],
                }),
                e.jsx("div", {
                    className: `cp-icons ${i.image ? "dim" : ""}`,
                    children: b.map(({ key: m, label: v }) =>
                        e.jsxs(
                            "button",
                            {
                                className: `btn-plain ${i.iconKey === m ? "on" : ""}`,
                                onClick: () => x("iconKey")(m),
                                "aria-label": v,
                                children: [
                                    e.jsx(Ds, { iconKey: m, size: 26 }),
                                    e.jsx("span", { children: v }),
                                ],
                            },
                            m,
                        ),
                    ),
                }),
                e.jsx("div", {
                    className: "cp-label",
                    children: "在商城里的样子",
                }),
                e.jsx("div", {
                    className: "cp-preview",
                    children: e.jsx(us, { item: u }),
                }),
                e.jsxs("div", {
                    className: "cp-actions",
                    children: [
                        e.jsx("button", {
                            className: "m26-cta btn-plain",
                            disabled: !g,
                            onClick: () => h("cart"),
                            children: "加入购物车",
                        }),
                        e.jsxs("div", {
                            className: "cp-actions-row",
                            children: [
                                e.jsx("button", {
                                    className: "m26-cta ghost btn-plain",
                                    disabled: !g,
                                    onClick: () => h("save"),
                                    children: t ? "保存" : "放进商城",
                                }),
                                e.jsxs("button", {
                                    className: "m26-cta ghost btn-plain",
                                    disabled: !g,
                                    onClick: () => h("share"),
                                    children: [
                                        e.jsx(Cs, { size: 15, strokeWidth: 2 }),
                                        "分享给 TA",
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        }),
    });
}
function xa(s, a) {
    return {
        platform: "mall",
        kind: "product",
        title: s.title,
        text: [s.brand, s.custom ? s.desc : s.desc || s.eyebrow]
            .filter(Boolean)
            .join(" · "),
        image: s.image || "",
        iconKey: Ie(s),
        meta: `¥${Number(s.price || 0).toLocaleString()}`,
        refId: s.id,
        ownerId: a,
    };
}
function sl({ open: s, onClose: a }) {
    const { state: t, mallRefreshLogClear: l } = H(),
        o = t.mall.refreshLog || [];
    return e.jsx(ya, {
        open: s,
        onClose: a,
        title: "刷新记录",
        children: e.jsxs("div", {
            className: "px-4 pb-6",
            children: [
                e.jsxs("div", {
                    className: "flex items-center justify-between",
                    style: { marginBottom: 10 },
                    children: [
                        e.jsxs("div", {
                            className: "ios-footnote mall-muted",
                            children: [
                                "最近 ",
                                o.length,
                                " 次刷新（最多留 50 条）",
                            ],
                        }),
                        o.length > 0 &&
                            e.jsxs("button", {
                                className: "ios-capsule sm btn-plain",
                                onClick: l,
                                children: [e.jsx(Ca, { size: 12 }), " 清空"],
                            }),
                    ],
                }),
                o.length === 0 &&
                    e.jsx("div", {
                        className: "mall-empty",
                        children: "还没跑过刷新",
                    }),
                o.map((i) =>
                    e.jsxs(
                        "div",
                        {
                            className: `refresh-log-row ${i.ok ? "" : "err"}`,
                            children: [
                                e.jsxs("div", {
                                    className:
                                        "flex items-center justify-between",
                                    children: [
                                        e.jsx("b", { children: i.ownerLabel }),
                                        e.jsx("span", {
                                            className: "mall-muted",
                                            style: { fontSize: 11 },
                                            children: new Date(
                                                i.at,
                                            ).toLocaleString("zh-CN"),
                                        }),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "ios-footnote",
                                    style: {
                                        marginTop: 4,
                                        color: i.ok
                                            ? "var(--text-2)"
                                            : "var(--danger)",
                                    },
                                    children: i.summary,
                                }),
                                e.jsx("div", {
                                    className: "ios-caption-1 mall-muted",
                                    style: { marginTop: 2 },
                                    children:
                                        i.source === "global"
                                            ? "全局刷新"
                                            : "页面刷新",
                                }),
                            ],
                        },
                        i.id,
                    ),
                ),
            ],
        }),
    });
}
function en(s) {
    const a = String(s || "").toLowerCase(),
        t = [
            ["白", "#f5f5f5"],
            ["米", "#eee6d3"],
            ["杏", "#e5d8bd"],
            ["黑", "#111"],
            ["灰", "#8a8a8f"],
            ["深灰", "#3a3a3e"],
            ["星光", "#e6e5df"],
            ["银", "#c9c9cc"],
            ["金", "#d4b072"],
            ["蓝", "#3a5a92"],
            ["粉", "#eab5c0"],
            ["樱花", "#f6d7dd"],
            ["红", "#c93a3a"],
            ["橙", "#e08b3a"],
            ["黄", "#e6c74a"],
            ["绿", "#5a8b62"],
            ["紫", "#7a5a92"],
            ["棕", "#8a6a4a"],
        ],
        l = (o) => {
            const i =
                    o.length === 4
                        ? `#${o[1]}${o[1]}${o[2]}${o[2]}${o[3]}${o[3]}`
                        : o,
                d = parseInt(i.slice(1), 16),
                p = Math.round(
                    0.299 * ((d >> 16) & 255) +
                        0.587 * ((d >> 8) & 255) +
                        0.114 * (d & 255),
                )
                    .toString(16)
                    .padStart(2, "0");
            return `#${p}${p}${p}`;
        };
    for (const [o, i] of t) if (a.includes(o)) return l(i);
    return "#c9c9c9";
}
function ns(s) {
    if (!(s != null && s.length)) return "订单";
    const a = s[0],
        t = s.length - 1;
    return `${a.brand ? a.brand + " " : ""}${a.title}${t > 0 ? ` 等 ${s.length} 件` : ""}`;
}
function ve(s, a) {
    if (a === "me") return Ve(s.me) || "我";
    const t = s.characters.find((l) => l.id === a);
    return t ? J(t) : "角色";
}
function sn({ open: s, onClose: a, ownerId: t, selectedId: l, onPick: o }) {
    const { state: i } = H(),
        d = t === "me" ? "" : J(i.characters.find((r) => r.id === t) || {});
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: d ? `${d} 的收货地址` : "选择收货地址",
        children: e.jsx("div", {
            className: "px-4 pb-6",
            children: e.jsx(Ua, { owner: t, pick: l, onPick: o }),
        }),
    });
}
function al(s, a) {
    var t;
    if (a.payMethod === "self") {
        if (!a.cardId) return "钱包余额";
        const l =
                a.payerId === "me"
                    ? s.wallet.me
                    : (t = s.wallet.chars) == null
                      ? void 0
                      : t[a.payerId],
            o = ((l == null ? void 0 : l.cards) || []).find(
                (i) => i.id === a.cardId,
            );
        return o ? `${o.bank} 尾号 ${ye(o)}` : "银行卡";
    }
    return a.payMethod === "kinship"
        ? `亲属卡（${ve(s, a.payerId)} 的额度）`
        : a.payMethod === "proxy"
          ? `${ve(s, a.proxyCharId)} 代付`
          : a.payMethod;
}
function Le(s = 2e4) {
    const [a, t] = f.useState(Date.now());
    return (
        f.useEffect(() => {
            const l = setInterval(() => t(Date.now()), s);
            return () => clearInterval(l);
        }, [s]),
        a
    );
}
function qe({ children: s }) {
    return e.jsx("div", {
        className: "m26-bar",
        children: e.jsx("div", { className: "m26-bar-in", children: s }),
    });
}
function se({ title: s, children: a, right: t }) {
    return e.jsxs("section", {
        className: "m26-group",
        children: [
            s &&
                e.jsxs("div", {
                    className: "m26-group-h",
                    children: [e.jsx("b", { children: s }), t],
                }),
            a,
        ],
    });
}
function q({ label: s, children: a, onClick: t, sub: l }) {
    const o = t ? "button" : "div";
    return e.jsxs(o, {
        className: `m26-row ${t ? "btn-plain tap" : ""}`,
        onClick: t,
        children: [
            e.jsx("span", { className: "m26-row-l", children: s }),
            e.jsxs("span", {
                className: "m26-row-v",
                children: [a, l && e.jsx("small", { children: l })],
            }),
            t && e.jsx(he, { size: 16, strokeWidth: 2, className: "m26-chev" }),
        ],
    });
}
function ia({ value: s, onChange: a, min: t = 1, max: l = 99 }) {
    return e.jsxs("span", {
        className: "m26-stepper",
        onClick: (o) => o.stopPropagation(),
        children: [
            e.jsx("button", {
                className: "btn-plain",
                disabled: s <= t,
                onClick: () => a(Math.max(t, s - 1)),
                "aria-label": "减少",
                children: e.jsx(Vn, { size: 14, strokeWidth: 2.4 }),
            }),
            e.jsx("b", { children: s }),
            e.jsx("button", {
                className: "btn-plain",
                disabled: s >= l,
                onClick: () => a(Math.min(l, s + 1)),
                "aria-label": "增加",
                children: e.jsx(_e, { size: 14, strokeWidth: 2.4 }),
            }),
        ],
    });
}
function ja({ on: s, onClick: a, label: t }) {
    return e.jsx("span", {
        role: "checkbox",
        "aria-checked": s,
        "aria-label": t,
        tabIndex: 0,
        className: `m26-check ${s ? "on" : ""}`,
        onClick: (l) => {
            (l.stopPropagation(), a());
        },
        onKeyDown: (l) => {
            (l.key === " " || l.key === "Enter") && (l.preventDefault(), a());
        },
        children:
            s &&
            e.jsx("svg", {
                viewBox: "0 0 16 16",
                "aria-hidden": !0,
                children: e.jsx("path", {
                    d: "M3.5 8.4l2.9 2.9 6-6.3",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                }),
            }),
    });
}
function an({ steps: s, index: a }) {
    return e.jsx("div", {
        className: "m26-steps",
        children: s.map((t, l) =>
            e.jsxs(
                "div",
                {
                    className: `m26-step ${l <= a ? "done" : ""} ${l === a ? "cur" : ""}`,
                    children: [
                        e.jsx("i", {}),
                        e.jsx("span", { children: t.label }),
                    ],
                },
                t.key,
            ),
        ),
    });
}
function nn({ steps: s, extra: a = [] }) {
    const t = [...s.filter((o) => o.done), ...a].sort((o, i) => i.at - o.at),
        l = s.filter((o) => !o.done).reverse();
    return e.jsxs("ol", {
        className: "m26-tl",
        children: [
            l.map((o) =>
                e.jsxs(
                    "li",
                    {
                        className: "future",
                        children: [
                            e.jsx("i", {}),
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: o.label }),
                                    e.jsxs("span", {
                                        children: ["预计 ", re(o.at)],
                                    }),
                                ],
                            }),
                        ],
                    },
                    `f-${o.key}`,
                ),
            ),
            t.map((o, i) =>
                e.jsxs(
                    "li",
                    {
                        className: i === 0 ? "latest" : "",
                        children: [
                            e.jsx("i", {}),
                            e.jsxs("div", {
                                children: [
                                    e.jsx("b", { children: o.text || o.label }),
                                    e.jsx("span", { children: re(o.at) }),
                                ],
                            }),
                        ],
                    },
                    `d-${o.key || i}-${o.at}`,
                ),
            ),
        ],
    });
}
function $s(s) {
    return [s.color, s.size].filter(Boolean).join(" / ");
}
function nl({
    ownerId: s,
    item: a,
    onBack: t,
    onOpenCart: l,
    onOpenBuy: o,
    onShare: i,
    onEdit: d,
    onDelete: r,
    onOpenShop: p,
    onOpenReviews: c,
    onOpenMyReview: b,
}) {
    var j, z, O, _, P, D, I;
    const { state: x, mallCartAdd: n } = H(),
        u = V();
    ut(s, a);
    const g = ue(s),
        h = g.isFav(a),
        m = Ie(a),
        v = pe(a),
        [k, w] = f.useState(null),
        [y, A] = f.useState({
            color: ((j = a.colors) == null ? void 0 : j[0]) || "",
            size: ((z = a.sizes) == null ? void 0 : z[0]) || "",
            qty: 1,
        }),
        T = (((O = x.mall.carts) == null ? void 0 : O[s]) || []).reduce(
            (E, U) => E + (U.qty || 0),
            0,
        ),
        C = ((_ = x.mall.addresses) == null ? void 0 : _[s]) || [],
        $ = C.find((E) => E.isDefault) || C[0],
        L = new Date(Date.now() + 26 * 36e5),
        W = `${L.getMonth() + 1}月${L.getDate()}日`,
        M = (E) => ({
            id: `${a.id}--${E.color || "x"}--${E.size || "x"}`,
            iconKey: m,
            title: a.title,
            brand: a.brand,
            price: a.price,
            category: v,
            qty: E.qty,
            color: E.color,
            size: E.size,
            ...(a.image ? { image: a.image } : null),
        }),
        S =
            (((P = a.colors) == null ? void 0 : P.length) || 0) +
                (((D = a.sizes) == null ? void 0 : D.length) || 0) >
            0;
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, {
                title: "商品详情",
                onBack: t,
                right: e.jsxs(e.Fragment, {
                    children: [
                        i &&
                            e.jsx("button", {
                                className: "mall-icon-btn btn-plain",
                                onClick: () => i(a),
                                "aria-label": "分享给 TA",
                                children: e.jsx(Cs, {
                                    size: 16,
                                    strokeWidth: 1.9,
                                }),
                            }),
                        e.jsxs("button", {
                            className: "mall-icon-btn btn-plain m26-badge-wrap",
                            onClick: l,
                            "aria-label": "购物车",
                            children: [
                                e.jsx(ze, { size: 17, strokeWidth: 1.9 }),
                                T > 0 &&
                                    e.jsx("em", {
                                        className: "m26-badge",
                                        children: T > 99 ? "99+" : T,
                                    }),
                            ],
                        }),
                    ],
                }),
            }),
            e.jsxs("div", {
                className: "m26-pd-hero",
                children: [
                    e.jsx("span", {
                        className: "m26-card-cat",
                        children: ls(v),
                    }),
                    e.jsx(ne, { item: a, iconKey: m, size: 148 }),
                    ((I = a.colors) == null ? void 0 : I.length) > 1 &&
                        e.jsx("div", {
                            className: "m26-pd-dots",
                            children: a.colors.map((E) =>
                                e.jsx(
                                    "button",
                                    {
                                        className: `btn-plain ${y.color === E ? "on" : ""}`,
                                        onClick: () =>
                                            A((U) => ({ ...U, color: E })),
                                        "aria-label": E,
                                        children: e.jsx("i", {
                                            style: { background: en(E) },
                                        }),
                                    },
                                    E,
                                ),
                            ),
                        }),
                ],
            }),
            e.jsxs("div", {
                className: "m26-pd-info",
                children: [
                    e.jsxs("div", {
                        className: "m26-pd-price",
                        children: [
                            e.jsx("small", { children: "¥" }),
                            Number(a.price || 0).toLocaleString(),
                        ],
                    }),
                    a.brand &&
                        e.jsx("div", {
                            className: "m26-pd-brand",
                            children: a.brand,
                        }),
                    e.jsx("h1", { children: a.title }),
                    a.desc && e.jsx("p", { children: a.desc }),
                    e.jsxs("div", {
                        className: "m26-tags big",
                        children: [
                            e.jsx("i", { children: ls(v) }),
                            a.eyebrow && e.jsx("i", { children: a.eyebrow }),
                            e.jsx("i", { children: "正品保障" }),
                        ],
                    }),
                ],
            }),
            e.jsxs(se, {
                children: [
                    e.jsxs(q, {
                        label: "已选",
                        onClick: () => w("pick"),
                        children: [
                            [y.color, y.size].filter(Boolean).join(" / ") ||
                                "默认",
                            " · ",
                            y.qty,
                            " 件",
                        ],
                    }),
                    e.jsxs(q, {
                        label: "配送",
                        sub: $
                            ? `至 ${$.address}${$.unit ? ` ${$.unit}` : ""}`
                            : "还没有收货地址，结算时添加",
                        children: ["顺丰包邮 · 预计 ", W, " 送达"],
                    }),
                    e.jsx(q, {
                        label: "服务",
                        children: "正品保障 · 7 天无理由退货 · 极速退款",
                    }),
                ],
            }),
            e.jsx(xt, { ownerId: s, item: a, onOpenShop: p }),
            e.jsx(jt, {
                ownerId: s,
                item: a,
                onOpenAll: () => c(a),
                onOpenMine: b,
            }),
            a.custom &&
                e.jsxs(se, {
                    title: "自己添加的商品",
                    children: [
                        e.jsx(q, {
                            label: "编辑",
                            onClick: () => (d == null ? void 0 : d(a)),
                            children: "图片、名字、价格、分类",
                        }),
                        e.jsx(q, {
                            label: "删除",
                            onClick: () => {
                                confirm(
                                    `删掉「${a.title}」？已经下的单不受影响。`,
                                ) &&
                                    (r == null || r(a));
                            },
                            children: "从商城里拿掉",
                        }),
                    ],
                }),
            e.jsxs(qe, {
                children: [
                    e.jsxs("button", {
                        className: `m26-bar-ic btn-plain${h ? " on" : ""}`,
                        onClick: () => {
                            (g.patch(Sn(s, a)), u(h ? "已取消收藏" : "已收藏"));
                        },
                        "aria-label": "收藏",
                        children: [
                            e.jsx(Us, {
                                size: 20,
                                strokeWidth: 1.8,
                                fill: h ? "currentColor" : "none",
                            }),
                            e.jsx("span", { children: h ? "已收藏" : "收藏" }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: "m26-bar-ic btn-plain m26-badge-wrap",
                        onClick: l,
                        "aria-label": "购物车",
                        children: [
                            e.jsx(ze, { size: 20, strokeWidth: 1.8 }),
                            e.jsx("span", { children: "购物车" }),
                            T > 0 &&
                                e.jsx("em", {
                                    className: "m26-badge",
                                    children: T > 99 ? "99+" : T,
                                }),
                        ],
                    }),
                    e.jsx("button", {
                        className: "m26-cta ghost btn-plain",
                        onClick: () =>
                            S ? w("cart") : (n(s, M(y)), u("已加入购物车")),
                        children: "加入购物车",
                    }),
                    e.jsx("button", {
                        className: "m26-cta btn-plain",
                        onClick: () => (S ? w("buy") : o([M(y)])),
                        children: "立即购买",
                    }),
                ],
            }),
            e.jsx(tl, {
                open: !!k,
                onClose: () => w(null),
                item: a,
                iconKey: m,
                initial: y,
                mode: k,
                onConfirm: (E, U) => {
                    (A(E),
                        w(null),
                        U === "cart" &&
                            (n(s, M(E)),
                            u(
                                `已加入购物车 · ${[E.color, E.size].filter(Boolean).join(" / ") || `${E.qty} 件`}`,
                            )),
                        U === "buy" && o([M(E)]));
                },
            }),
        ],
    });
}
function tl({
    open: s,
    onClose: a,
    item: t,
    iconKey: l,
    initial: o,
    mode: i,
    onConfirm: d,
}) {
    const r =
            Array.isArray(t == null ? void 0 : t.colors) && t.colors.length
                ? t.colors
                : null,
        p =
            Array.isArray(t == null ? void 0 : t.sizes) && t.sizes.length
                ? t.sizes
                : null,
        [c, b] = f.useState(""),
        [x, n] = f.useState(""),
        [u, g] = f.useState(1);
    f.useEffect(() => {
        s &&
            (b(
                (o == null ? void 0 : o.color) ||
                    (r == null ? void 0 : r[0]) ||
                    "",
            ),
            n(
                (o == null ? void 0 : o.size) ||
                    (p == null ? void 0 : p[0]) ||
                    "",
            ),
            g((o == null ? void 0 : o.qty) || 1));
    }, [s, t == null ? void 0 : t.id]);
    const h = { color: c, size: x, qty: u },
        m = Number((t == null ? void 0 : t.price) || 0) * u;
    return e.jsx(ya, {
        open: s,
        onClose: a,
        title: "选择规格",
        children: e.jsxs("div", {
            className: "m26-spec",
            children: [
                e.jsxs("div", {
                    className: "m26-spec-hd",
                    children: [
                        e.jsx("span", {
                            className: "m26-spec-pic",
                            children:
                                t &&
                                e.jsx(ne, { item: t, iconKey: l, size: 54 }),
                        }),
                        e.jsxs("div", {
                            children: [
                                e.jsxs("div", {
                                    className: "m26-pd-price sm",
                                    children: [
                                        e.jsx("small", { children: "¥" }),
                                        Number(
                                            (t == null ? void 0 : t.price) || 0,
                                        ).toLocaleString(),
                                    ],
                                }),
                                e.jsx("div", {
                                    className: "m26-spec-t",
                                    children: t == null ? void 0 : t.title,
                                }),
                                e.jsxs("div", {
                                    className: "m26-spec-sel",
                                    children: [
                                        "已选：",
                                        [c, x].filter(Boolean).join(" / ") ||
                                            "默认",
                                        " · ",
                                        u,
                                        " 件",
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
                r &&
                    e.jsxs("div", {
                        className: "m26-spec-g",
                        children: [
                            e.jsx("b", { children: "颜色" }),
                            e.jsx("div", {
                                className: "m26-chips",
                                children: r.map((v) =>
                                    e.jsxs(
                                        "button",
                                        {
                                            className: `m26-chip btn-plain ${c === v ? "on" : ""}`,
                                            onClick: () => b(v),
                                            children: [
                                                e.jsx("i", {
                                                    style: {
                                                        background: en(v),
                                                    },
                                                }),
                                                v,
                                            ],
                                        },
                                        v,
                                    ),
                                ),
                            }),
                        ],
                    }),
                p &&
                    e.jsxs("div", {
                        className: "m26-spec-g",
                        children: [
                            e.jsx("b", { children: "尺码" }),
                            e.jsx("div", {
                                className: "m26-chips",
                                children: p.map((v) =>
                                    e.jsx(
                                        "button",
                                        {
                                            className: `m26-chip btn-plain ${x === v ? "on" : ""}`,
                                            onClick: () => n(v),
                                            children: v,
                                        },
                                        v,
                                    ),
                                ),
                            }),
                        ],
                    }),
                e.jsxs("div", {
                    className: "m26-spec-g row",
                    children: [
                        e.jsx("b", { children: "数量" }),
                        e.jsx(ia, { value: u, onChange: g }),
                    ],
                }),
                e.jsx("div", {
                    className: "m26-spec-foot",
                    children:
                        i === "pick"
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx("button", {
                                          className: "m26-cta ghost btn-plain",
                                          onClick: () => d(h, "cart"),
                                          children: "加入购物车",
                                      }),
                                      e.jsxs("button", {
                                          className: "m26-cta btn-plain",
                                          onClick: () => d(h, "buy"),
                                          children: [
                                              "立即购买 ¥",
                                              m.toLocaleString(),
                                          ],
                                      }),
                                  ],
                              })
                            : e.jsx("button", {
                                  className: "m26-cta btn-plain wide",
                                  onClick: () => d(h, i),
                                  children:
                                      i === "buy"
                                          ? `立即购买 · ¥${m.toLocaleString()}`
                                          : `加入购物车 · ¥${m.toLocaleString()}`,
                              }),
                }),
            ],
        }),
    });
}
function ll({ ownerId: s, onBack: a, onCheckout: t }) {
    var w;
    const { state: l, mallCartRemove: o, mallCartSetQty: i } = H(),
        d = V(),
        r = ((w = l.mall.carts) == null ? void 0 : w[s]) || [],
        [p, c] = f.useState(() => new Set()),
        [b, x] = f.useState(!1),
        n = r.filter((y) => !p.has(y.id)),
        u = n.reduce((y, A) => y + A.price * A.qty, 0),
        g = n.reduce((y, A) => y + A.qty, 0),
        h = r.length > 0 && n.length === r.length,
        m = (y) =>
            c((A) => {
                const F = new Set(A);
                return (F.has(y) ? F.delete(y) : F.add(y), F);
            }),
        v = () => c(h ? new Set(r.map((y) => y.id)) : new Set()),
        k = () => {
            (n.forEach((y) => o(s, y.id)), d(`已删除 ${n.length} 件`), x(!1));
        };
    return e.jsxs("div", {
        className: "mall-view m26-page m26-fill",
        children: [
            e.jsx(X, {
                title: "购物车",
                sub: r.length
                    ? `共 ${r.reduce((y, A) => y + A.qty, 0)} 件`
                    : void 0,
                onBack: a,
                right: r.length
                    ? e.jsx("button", {
                          className: "m26-more btn-plain",
                          onClick: () => x((y) => !y),
                          children: b ? "完成" : "管理",
                      })
                    : null,
            }),
            r.length === 0
                ? e.jsxs("div", {
                      className: "m26-emptyblock",
                      children: [
                          e.jsx("span", {
                              className: "m26-emptyblock-ic",
                              children: e.jsx(ze, {
                                  size: 30,
                                  strokeWidth: 1.6,
                              }),
                          }),
                          e.jsx("b", { children: "购物车还是空的" }),
                          e.jsx("span", {
                              children:
                                  "看到喜欢的，点商品卡右下角的「+」就进来了",
                          }),
                          e.jsx("button", {
                              className: "m26-cta btn-plain",
                              onClick: a,
                              children: "去逛逛",
                          }),
                      ],
                  })
                : e.jsx(se, {
                      title: "Litot 商城",
                      right: e.jsx("span", {
                          className: "m26-group-sub",
                          children: "顺丰包邮",
                      }),
                      children: r.map((y) =>
                          e.jsxs(
                              "div",
                              {
                                  className: "m26-ci",
                                  onClick: () => m(y.id),
                                  children: [
                                      e.jsx(ja, {
                                          on: !p.has(y.id),
                                          onClick: () => m(y.id),
                                          label: "选择",
                                      }),
                                      e.jsx("span", {
                                          className: "m26-thumb",
                                          children: e.jsx(ne, {
                                              item: y,
                                              iconKey: y.iconKey,
                                              size: 36,
                                          }),
                                      }),
                                      e.jsxs("div", {
                                          className: "m26-ci-main",
                                          children: [
                                              e.jsx("b", { children: y.title }),
                                              e.jsx("span", {
                                                  className: "m26-ci-sub",
                                                  children:
                                                      [y.brand, $s(y)]
                                                          .filter(Boolean)
                                                          .join(" · ") ||
                                                      "默认规格",
                                              }),
                                              e.jsxs("div", {
                                                  className: "m26-ci-foot",
                                                  children: [
                                                      e.jsxs("span", {
                                                          className:
                                                              "m26-price sm",
                                                          children: [
                                                              "¥",
                                                              Number(
                                                                  y.price,
                                                              ).toLocaleString(),
                                                          ],
                                                      }),
                                                      e.jsx(ia, {
                                                          value: y.qty,
                                                          onChange: (A) =>
                                                              i(s, y.id, A),
                                                      }),
                                                  ],
                                              }),
                                          ],
                                      }),
                                  ],
                              },
                              y.id,
                          ),
                      ),
                  }),
            r.length > 0 &&
                e.jsxs(qe, {
                    children: [
                        e.jsxs("button", {
                            className: "m26-all btn-plain",
                            onClick: v,
                            children: [
                                e.jsx(ja, { on: h, onClick: v, label: "全选" }),
                                e.jsx("span", { children: "全选" }),
                            ],
                        }),
                        b
                            ? e.jsxs("button", {
                                  className: "m26-cta danger btn-plain",
                                  disabled: !n.length,
                                  onClick: k,
                                  children: [
                                      "删除",
                                      n.length ? `（${n.length}）` : "",
                                  ],
                              })
                            : e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsxs("span", {
                                          className: "m26-sum",
                                          children: [
                                              e.jsx("small", {
                                                  children: "合计",
                                              }),
                                              e.jsxs("b", {
                                                  children: [
                                                      "¥",
                                                      u.toLocaleString(),
                                                  ],
                                              }),
                                          ],
                                      }),
                                      e.jsxs("button", {
                                          className: "m26-cta btn-plain",
                                          disabled: !n.length,
                                          onClick: () => t(n),
                                          children: [
                                              "结算",
                                              g ? `（${g}）` : "",
                                          ],
                                      }),
                                  ],
                              }),
                    ],
                }),
        ],
    });
}
function il({ ownerId: s, items: a, onBack: t, onDone: l }) {
    var es, ss, De, as, xs;
    const o = H(),
        {
            state: i,
            walletAppend: d,
            walletUpdate: r,
            mallCartRemove: p,
            mallOrderAppend: c,
            kinshipCharge: b,
            patchChar: x,
        } = o,
        n = V(),
        u = s === "me",
        [g, h] = f.useState("me"),
        m = u && g !== "me" ? i.characters.find((R) => R.id === g) : null,
        [v, k] = f.useState(""),
        w = ((es = i.mall.addresses) == null ? void 0 : es[m ? m.id : s]) || [],
        y = (i.mall.kinshipCards || []).filter(
            (R) => R.active && R.holderId === s,
        ),
        A = (a || []).reduce((R, ee) => R + ee.price * ee.qty, 0),
        F = (a || []).reduce((R, ee) => R + ee.qty, 0),
        T = A,
        [C, $] = f.useState(
            ((ss = w.find((R) => R.isDefault)) == null ? void 0 : ss.id) ||
                ((De = w[0]) == null ? void 0 : De.id) ||
                null,
        ),
        [L, W] = f.useState("self"),
        [M, S] = f.useState(null),
        [j, z] = f.useState(((as = y[0]) == null ? void 0 : as.id) || null),
        [O, _] = f.useState(""),
        [P, D] = f.useState(""),
        [I, E] = f.useState(""),
        [U, ce] = f.useState(!1),
        [fe, oe] = f.useState(!1);
    f.useEffect(() => {
        var R, ee;
        w.some((ge) => ge.id === C) ||
            $(
                ((R = w.find((ge) => ge.isDefault)) == null ? void 0 : R.id) ||
                    ((ee = w[0]) == null ? void 0 : ee.id) ||
                    null,
            );
    }, [w, C]);
    const Q = w.find((R) => R.id === C),
        le = u ? i.wallet.me : (xs = i.wallet.chars) == null ? void 0 : xs[s],
        xe = Number((le == null ? void 0 : le.balance) || 0),
        N = y.find((R) => R.id === j),
        B = N ? Math.max(0, (N.limit || 0) - (N.used || 0)) : 0,
        G = new Date(Date.now() + 26 * 36e5),
        Y = Q
            ? L === "self" && !Qs(le, M, T)
                ? M
                    ? "这张卡里的钱不够"
                    : `余额不足，还差 ¥${(T - xe).toFixed(2)}`
                : L === "kinship" && !N
                  ? "没有可用的亲属卡"
                  : L === "kinship" && B < T
                    ? "这张亲属卡的额度不够"
                    : L === "proxy" && !O
                      ? "选一个人帮你付"
                      : ""
            : "先选一个收货地址",
        ie = (R) => {
            ((a || []).forEach((ee) => p(s, ee.id)), l(R));
        },
        te = (R) => {
            if (!m) return;
            const ee = Date.now();
            x(m.id, (ge) => ({
                messages: [
                    ...(ge.messages || []),
                    ...(a || []).map((Ne, Ue) => ({
                        id: me("m_"),
                        role: "user",
                        type: "gift_card",
                        content: `${Ne.title}${Ne.qty > 1 ? ` ×${Ne.qty}` : ""}`,
                        brand: Ne.brand || "",
                        note: Ue === 0 ? v.trim() : "",
                        price: Number(Ne.price) * Ne.qty,
                        status: "pending",
                        orderId: R,
                        fromMall: !0,
                        createdAt: ee + Ue,
                    })),
                ],
            }));
        },
        K = m ? { giftTo: m.id, giftNote: v.trim() } : {},
        Se = () => {
            if (Y) {
                (n(Y, "error"), Q || ce(!0));
                return;
            }
            if (L === "proxy") {
                Ce();
                return;
            }
            oe(!0);
        },
        Ce = () => {
            if (Y) {
                (n(Y, "error"), Q || ce(!0));
                return;
            }
            if (L === "self") {
                M
                    ? r(s, (Ge) =>
                          Ss(Ge, {
                              cardId: M,
                              amount: -T,
                              note: ns(a),
                              kind: "mall-order",
                          }),
                      )
                    : d(s, { amount: -T, note: ns(a), kind: "mall-order" });
                const je = {
                    ...Ts({
                        items: a,
                        total: T,
                        addr: Q,
                        payerId: s,
                        payMethod: "self",
                        deliverNote: I,
                    }),
                    ...(M ? { cardId: M } : {}),
                    ...K,
                };
                (c(s, "product", je), te(je.id), ie(je.id));
                return;
            }
            if (L === "kinship") {
                (d(N.granterId, {
                    amount: -T,
                    note: `亲属卡·${ns(a)} → ${ve(i, s)}`,
                    kind: "kinship-spend",
                }),
                    b(N.id, T));
                const je = {
                    ...Ts({
                        items: a,
                        total: T,
                        addr: Q,
                        payerId: N.granterId,
                        payMethod: "kinship",
                        kinshipCardId: N.id,
                        deliverNote: I,
                    }),
                    ...K,
                };
                (c(s, "product", je), te(je.id), ie(je.id));
                return;
            }
            const R = me("po_"),
                ee = me("m_"),
                ge = i.characters.find((je) => je.id === O);
            if (!ge) {
                n("这个人不在了", "error");
                return;
            }
            const Ne = Ts({
                items: a,
                total: T,
                addr: Q,
                payerId: O,
                payMethod: "proxy",
                proxyCharId: O,
                note: P,
                deliverNote: I,
                status: "awaiting_proxy_pay",
                payRequestMsgId: ee,
                id: R,
            });
            (c(s, "product", Ne),
                x(O, (je) => ({
                    messages: [
                        ...je.messages,
                        {
                            id: ee,
                            role: "user",
                            type: "pay_request_card",
                            amount: T,
                            note: P || "",
                            status: "pending",
                            items: a.map((Ge) => ({
                                title: Ge.title,
                                brand: Ge.brand,
                                iconKey: Ge.iconKey,
                                qty: Ge.qty,
                            })),
                            orderId: R,
                            requesterOwnerId: s,
                            createdAt: Date.now(),
                        },
                    ],
                })));
            const Ue = 3e3 + Math.random() * 3e3;
            (setTimeout(() => {
                window.dispatchEvent(
                    new CustomEvent("litot:mall-proxy-decide", {
                        detail: {
                            charId: O,
                            orderId: R,
                            requestMsgId: ee,
                            total: T,
                            ownerId: s,
                            itemsNoteText: ns(a),
                        },
                    }),
                );
            }, Ue),
                n(`已发给 ${J(ge)}，等 TA 回应`),
                ie(R));
        },
        He = ({ id: R, icon: ee, title: ge, sub: Ne, disabled: Ue }) =>
            e.jsxs("button", {
                className: `m26-pay btn-plain ${L === R ? "on" : ""}`,
                disabled: Ue,
                onClick: () => W(R),
                children: [
                    e.jsx("span", { className: "m26-pay-ic", children: ee }),
                    e.jsxs("span", {
                        className: "m26-pay-t",
                        children: [
                            e.jsx("b", { children: ge }),
                            e.jsx("small", { children: Ne }),
                        ],
                    }),
                    e.jsx("span", {
                        className: `m26-radio ${L === R ? "on" : ""}`,
                    }),
                ],
            });
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "确认订单", onBack: t }),
            u &&
                e.jsx(Ga, {
                    value: g,
                    onChange: (R) => {
                        (h(R), (R === "me" || L === "proxy") && W("self"));
                    },
                }),
            Q
                ? e.jsx(sa, {
                      a: Q,
                      char: m,
                      compact: !0,
                      selected: !0,
                      onClick: () => ce(!0),
                  })
                : e.jsxs("button", {
                      className: "m26-addr btn-plain",
                      onClick: () => ce(!0),
                      children: [
                          e.jsx("span", {
                              className: "m26-addr-ic",
                              children: e.jsx(Ke, { size: 18, strokeWidth: 2 }),
                          }),
                          e.jsxs("span", {
                              className: "m26-addr-t",
                              children: [
                                  e.jsx("b", {
                                      children: m
                                          ? `添加 ${J(m)} 的地址`
                                          : "添加收货地址",
                                  }),
                                  e.jsx("span", {
                                      children: m
                                          ? "自己填，或按 TA 的资料生成"
                                          : "结算前需要一个地址",
                                  }),
                              ],
                          }),
                          e.jsx(he, {
                              size: 16,
                              strokeWidth: 2,
                              className: "m26-chev",
                          }),
                      ],
                  }),
            m &&
                e.jsxs("label", {
                    className: "mta-msg",
                    children: [
                        e.jsx("small", { children: "附言 · 写在礼物卡上" }),
                        e.jsx("input", {
                            value: v,
                            onChange: (R) => k(R.target.value),
                            placeholder: "选填",
                            maxLength: 60,
                        }),
                    ],
                }),
            e.jsxs(se, {
                title: "Litot 商城",
                right: e.jsxs("span", {
                    className: "m26-group-sub",
                    children: ["共 ", F, " 件"],
                }),
                children: [
                    a.map((R) =>
                        e.jsxs(
                            "div",
                            {
                                className: "m26-ci static",
                                children: [
                                    e.jsx("span", {
                                        className: "m26-thumb",
                                        children: e.jsx(ne, {
                                            item: R,
                                            iconKey: R.iconKey,
                                            size: 36,
                                        }),
                                    }),
                                    e.jsxs("div", {
                                        className: "m26-ci-main",
                                        children: [
                                            e.jsx("b", { children: R.title }),
                                            e.jsx(ae, { text: R.title }),
                                            e.jsx("span", {
                                                className: "m26-ci-sub",
                                                children:
                                                    [R.brand, $s(R)]
                                                        .filter(Boolean)
                                                        .join(" · ") ||
                                                    "默认规格",
                                            }),
                                            e.jsxs("div", {
                                                className: "m26-ci-foot",
                                                children: [
                                                    e.jsxs("span", {
                                                        className:
                                                            "m26-price sm",
                                                        children: [
                                                            "¥",
                                                            Number(
                                                                R.price,
                                                            ).toLocaleString(),
                                                        ],
                                                    }),
                                                    e.jsxs("span", {
                                                        className: "m26-x",
                                                        children: ["× ", R.qty],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            R.id,
                        ),
                    ),
                    e.jsx(q, { label: "配送", children: "顺丰速运 · 包邮" }),
                    e.jsxs(q, {
                        label: "预计送达",
                        children: [
                            G.getMonth() + 1,
                            "月",
                            G.getDate(),
                            "日 前",
                        ],
                    }),
                    e.jsxs("label", {
                        className: "m26-row m26-row-input",
                        children: [
                            e.jsx("span", {
                                className: "m26-row-l",
                                children: "送达备注",
                            }),
                            e.jsx("input", {
                                value: I,
                                onChange: (R) => E(R.target.value),
                                placeholder: "放驿站 / 交给保安 / 打电话",
                                maxLength: 40,
                            }),
                        ],
                    }),
                ],
            }),
            e.jsxs(se, {
                title: "支付方式",
                children: [
                    e.jsx(He, {
                        id: "self",
                        icon: e.jsx(Ma, { size: 17 }),
                        title: "自己付",
                        sub: M
                            ? "用银行卡"
                            : `钱包余额 · 可用 ¥${xe.toFixed(2)}${xe < T ? " · 不足" : ""}`,
                    }),
                    L === "self" &&
                        e.jsx(Ea, {
                            wallet: le,
                            value: M,
                            onChange: S,
                            total: T,
                        }),
                    e.jsx(He, {
                        id: "kinship",
                        icon: e.jsx(ks, { size: 17 }),
                        title: "亲属卡",
                        disabled: !y.length,
                        sub: y.length
                            ? N
                                ? `${ve(i, N.granterId)} 的卡 · 剩 ¥${B.toFixed(2)}`
                                : `${y.length} 张可用`
                            : "暂无可用 · 去「我的 → 亲属卡」申请",
                    }),
                    L === "kinship" &&
                        y.length > 1 &&
                        e.jsx("div", {
                            className: "m26-chips pad",
                            children: y.map((R) =>
                                e.jsxs(
                                    "button",
                                    {
                                        className: `m26-chip btn-plain ${j === R.id ? "on" : ""}`,
                                        onClick: () => z(R.id),
                                        children: [
                                            ve(i, R.granterId),
                                            " · 剩 ¥",
                                            Math.max(
                                                0,
                                                R.limit - (R.used || 0),
                                            ).toFixed(0),
                                        ],
                                    },
                                    R.id,
                                ),
                            ),
                        }),
                    !m &&
                        e.jsx(He, {
                            id: "proxy",
                            icon: e.jsx(Kn, { size: 17 }),
                            title: "找 TA 帮我付",
                            disabled: !i.characters.length,
                            sub: "发一张代付卡到你们的聊天，TA 同意后从 TA 的钱包扣",
                        }),
                    L === "proxy" &&
                        !m &&
                        e.jsxs("div", {
                            className: "m26-proxy",
                            children: [
                                e.jsx("div", {
                                    className: "m26-chips",
                                    children: i.characters.map((R) =>
                                        e.jsxs(
                                            "button",
                                            {
                                                className: `m26-chip btn-plain ${O === R.id ? "on" : ""}`,
                                                onClick: () => _(R.id),
                                                children: [
                                                    R.avatar
                                                        ? e.jsx("span", {
                                                              className:
                                                                  "m26-chip-av",
                                                              children: e.jsx(
                                                                  de,
                                                                  {
                                                                      src: R.avatar,
                                                                      alt: "",
                                                                  },
                                                              ),
                                                          })
                                                        : null,
                                                    J(R),
                                                ],
                                            },
                                            R.id,
                                        ),
                                    ),
                                }),
                                e.jsx("input", {
                                    className: "m26-input",
                                    placeholder: "附一句话给 TA（可不写）",
                                    value: P,
                                    maxLength: 60,
                                    onChange: (R) => D(R.target.value),
                                }),
                            ],
                        }),
                ],
            }),
            e.jsxs(se, {
                title: "价格明细",
                children: [
                    e.jsxs(q, {
                        label: "商品金额",
                        children: ["¥", A.toLocaleString()],
                    }),
                    e.jsx(q, {
                        label: "运费",
                        children: e.jsx("span", {
                            className: "m26-free",
                            children: "包邮",
                        }),
                    }),
                    e.jsx(q, {
                        label: L === "proxy" ? "由 TA 支付" : "实付",
                        children: e.jsxs("b", {
                            className: "m26-price",
                            children: ["¥", T.toLocaleString()],
                        }),
                    }),
                ],
            }),
            e.jsxs(qe, {
                children: [
                    e.jsxs("span", {
                        className: "m26-sum",
                        children: [
                            e.jsx("small", {
                                children:
                                    Y ||
                                    (L === "proxy" ? "待 TA 支付" : "实付"),
                            }),
                            e.jsxs("b", {
                                children: ["¥", T.toLocaleString()],
                            }),
                        ],
                    }),
                    e.jsx("button", {
                        className: `m26-cta btn-plain ${Y ? "soft" : ""}`,
                        onClick: Se,
                        children:
                            L === "proxy"
                                ? "发送代付申请"
                                : m
                                  ? "付款并送出"
                                  : "提交订单",
                    }),
                ],
            }),
            e.jsx(sn, {
                open: U,
                onClose: () => ce(!1),
                ownerId: m ? m.id : s,
                selectedId: C,
                onPick: (R) => {
                    ($(R), ce(!1));
                },
            }),
            fe &&
                e.jsx(cl, {
                    total: T,
                    source:
                        L === "kinship"
                            ? `亲属卡 · ${ve(i, N == null ? void 0 : N.granterId)}`
                            : M
                              ? (() => {
                                    const R = (
                                        (le == null ? void 0 : le.cards) || []
                                    ).find((ee) => ee.id === M);
                                    return R
                                        ? `${R.bank} · 尾号 ${ye(R)}`
                                        : "银行卡";
                                })()
                              : "LiToT Pay 余额",
                    to: Q ? `${Q.name} · ${Q.address}` : "",
                    onCancel: () => oe(!1),
                    onPaid: Ce,
                }),
        ],
    });
}
function cl({ total: s, source: a, to: t, onCancel: l, onPaid: o }) {
    const [i, d] = f.useState("confirm"),
        [r, p] = f.useState(!1),
        c = () => {
            (d("auth"),
                setTimeout(() => d("done"), 1e3),
                setTimeout(() => o(), 1750));
        },
        b = () => {
            i === "confirm" && (p(!0), setTimeout(l, 240));
        };
    return e.jsx("div", {
        className: `m26-pay-layer${r ? " out" : ""}`,
        onClick: b,
        children: e.jsxs("div", {
            className: "m26-paysheet",
            onClick: (x) => x.stopPropagation(),
            role: "dialog",
            "aria-label": "确认付款",
            children: [
                e.jsxs("div", {
                    className: "m26-paysheet-h",
                    children: [
                        e.jsx("b", { children: "LiToT Pay" }),
                        i === "confirm" &&
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: b,
                                "aria-label": "关闭",
                                children: e.jsx(cs, {
                                    size: 16,
                                    strokeWidth: 2.4,
                                }),
                            }),
                    ],
                }),
                e.jsxs("div", {
                    className: "m26-paysheet-amt tn",
                    children: [
                        "¥",
                        Number(s).toLocaleString(void 0, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        }),
                    ],
                }),
                e.jsxs("div", {
                    className: "m26-paysheet-rows",
                    children: [
                        e.jsxs("div", {
                            children: [
                                e.jsx("span", { children: "付款方式" }),
                                e.jsx("b", { children: a }),
                            ],
                        }),
                        t &&
                            e.jsxs("div", {
                                children: [
                                    e.jsx("span", { children: "收货人" }),
                                    e.jsx("b", { children: t }),
                                ],
                            }),
                    ],
                }),
                e.jsxs("div", {
                    className: `m26-paysheet-act ${i}`,
                    children: [
                        i === "confirm" &&
                            e.jsx("button", {
                                className: "m26-cta btn-plain",
                                onClick: c,
                                children: "确认付款",
                            }),
                        i !== "confirm" &&
                            e.jsxs("div", {
                                className: "m26-auth",
                                children: [
                                    e.jsx("svg", {
                                        viewBox: "0 0 56 56",
                                        "aria-hidden": !0,
                                        className: i,
                                        children:
                                            i === "auth"
                                                ? e.jsxs("g", {
                                                      fill: "none",
                                                      stroke: "currentColor",
                                                      strokeWidth: "2.2",
                                                      strokeLinecap: "round",
                                                      strokeLinejoin: "round",
                                                      children: [
                                                          e.jsx("path", {
                                                              className: "fr",
                                                              d: "M4 16V9a5 5 0 0 1 5-5h7M40 4h7a5 5 0 0 1 5 5v7M52 40v7a5 5 0 0 1-5 5h-7M16 52H9a5 5 0 0 1-5-5v-7",
                                                          }),
                                                          e.jsx("path", {
                                                              className: "fc",
                                                              d: "M20 21v4M36 21v4M28 21v9h-3M21 37c4 4 10 4 14 0",
                                                          }),
                                                      ],
                                                  })
                                                : e.jsxs("g", {
                                                      fill: "none",
                                                      stroke: "currentColor",
                                                      strokeWidth: "2.4",
                                                      strokeLinecap: "round",
                                                      strokeLinejoin: "round",
                                                      children: [
                                                          e.jsx("circle", {
                                                              className:
                                                                  "m26-ring",
                                                              cx: "28",
                                                              cy: "28",
                                                              r: "24",
                                                          }),
                                                          e.jsx("path", {
                                                              className:
                                                                  "m26-tick",
                                                              d: "M17 29l7.5 7.5L39 21",
                                                          }),
                                                      ],
                                                  }),
                                    }),
                                    e.jsx("span", {
                                        children:
                                            i === "auth"
                                                ? "正在验证"
                                                : "已支付",
                                    }),
                                ],
                            }),
                    ],
                }),
            ],
        }),
    });
}
function rl({ ownerId: s, orderId: a, onOpen: t, onHome: l }) {
    var p;
    const { state: o } = H(),
        i = (((p = o.mall.productOrders) == null ? void 0 : p[s]) || []).find(
            (c) => c.id === a,
        ),
        d = (i == null ? void 0 : i.status) === "awaiting_proxy_pay",
        r = i ? is(i).eta : null;
    return e.jsxs("div", {
        className: "mall-view m26-page m26-paid",
        children: [
            e.jsx("div", {
                className: "m26-paid-mark",
                "aria-hidden": !0,
                children: e.jsx("svg", {
                    viewBox: "0 0 56 56",
                    children: e.jsx("g", {
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: d
                            ? e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx("circle", {
                                          className: "m26-ring",
                                          cx: "28",
                                          cy: "28",
                                          r: "24",
                                      }),
                                      e.jsx("path", {
                                          className: "m26-tick",
                                          d: "M28 16v13l8 5",
                                      }),
                                  ],
                              })
                            : e.jsxs(e.Fragment, {
                                  children: [
                                      e.jsx("circle", {
                                          className: "m26-ring",
                                          cx: "28",
                                          cy: "28",
                                          r: "24",
                                      }),
                                      e.jsx("path", {
                                          className: "m26-tick",
                                          d: "M17 29l7.5 7.5L39 21",
                                      }),
                                  ],
                              }),
                    }),
                }),
            }),
            e.jsx("h2", { children: d ? "代付申请已发送" : "支付成功" }),
            i &&
                e.jsxs("div", {
                    className: "m26-paid-amt tn",
                    children: [
                        "¥",
                        Number(i.total).toLocaleString(void 0, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        }),
                    ],
                }),
            e.jsx("p", {
                children: d
                    ? `等待${ve(o, i == null ? void 0 : i.proxyCharId)}回应`
                    : r
                      ? `预计 ${re(r)} 送达`
                      : "",
            }),
            i &&
                e.jsxs("div", {
                    className: "m26-paid-items",
                    children: [
                        (i.items || [])
                            .slice(0, 4)
                            .map((c, b) =>
                                e.jsx(
                                    "span",
                                    {
                                        className: "m26-thumb sm",
                                        children: e.jsx(ne, {
                                            item: c,
                                            iconKey: c.iconKey,
                                            size: 26,
                                        }),
                                    },
                                    b,
                                ),
                            ),
                        e.jsxs("span", {
                            className: "m26-paid-count",
                            children: [
                                "共 ",
                                (i.items || []).reduce(
                                    (c, b) => c + (b.qty || 1),
                                    0,
                                ),
                                " 件",
                            ],
                        }),
                    ],
                }),
            e.jsxs("div", {
                className: "m26-paid-acts",
                children: [
                    e.jsx("button", {
                        className: "m26-cta btn-plain",
                        onClick: t,
                        children: "查看订单",
                    }),
                    e.jsx("button", {
                        className: "m26-cta ghost btn-plain",
                        onClick: l,
                        children: "继续逛逛",
                    }),
                ],
            }),
        ],
    });
}
function Ts({
    items: s,
    total: a,
    addr: t,
    payerId: l,
    payMethod: o,
    kinshipCardId: i,
    proxyCharId: d,
    note: r,
    deliverNote: p,
    status: c,
    payRequestMsgId: b,
    id: x,
}) {
    const n = Date.now();
    return {
        id: x || me("po_"),
        items: s.map((u) => ({ ...u })),
        total: a,
        addressSnapshot: t
            ? {
                  name: t.name,
                  phone: t.phone,
                  address: t.address,
                  unit: t.unit,
                  tag: t.tag,
              }
            : null,
        payerId: l,
        payMethod: o,
        kinshipCardId: i || null,
        proxyCharId: d || null,
        note: r || "",
        deliverNote: p || "",
        status: c || "paid",
        tracking: [
            {
                at: n,
                text:
                    c === "awaiting_proxy_pay" ? "等待 TA 同意代付" : "已下单",
            },
        ],
        payRequestMsgId: b || null,
        createdAt: n,
        ...(c === "awaiting_proxy_pay" ? null : { paidAt: n }),
    };
}
const ba = [
        { id: "all", zh: "全部" },
        { id: "toship", zh: "待发货" },
        { id: "transit", zh: "运输中" },
        { id: "toreceive", zh: "待收货" },
        { id: "done", zh: "已完成" },
        { id: "proxy", zh: "代付" },
        { id: "closed", zh: "退款/取消" },
    ],
    ca = {
        awaiting_proxy_pay: "warn",
        declined: "bad",
        done: "ok",
        delivered: "ok",
        cancelled: "bad",
        refunded: "bad",
    },
    ol = [
        ["good", "满意"],
        ["ok", "一般"],
        ["bad", "不满意"],
    ];
function dl({
    ownerId: s,
    onBack: a,
    onOpen: t,
    onOpenLogistics: l,
    onRebuy: o,
    initialTab: i = "all",
}) {
    var y, A, F;
    const { state: d, mallOrderPatch: r, mallOrderRemove: p } = H(),
        c = V(),
        b = Le(),
        x = ((y = d.mall.productOrders) == null ? void 0 : y[s]) || [],
        [n, u] = f.useState(i),
        [g, h] = f.useState(null),
        [m, v] = f.useState(null),
        k = f.useMemo(() => {
            const T = { all: x.length };
            for (const C of x) {
                const $ = Ps(C, b);
                T[$] = (T[$] || 0) + 1;
            }
            return T;
        }, [x, b]),
        w = n === "all" ? x : x.filter((T) => Ps(T, b) === n);
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "商品订单", onBack: a }),
            e.jsx(ps, { tabs: ba, value: n, onChange: u, counts: k }),
            w.length === 0 &&
                e.jsxs("div", {
                    className: "m26-emptyblock sm",
                    children: [
                        e.jsx("span", {
                            className: "m26-emptyblock-ic",
                            children: e.jsx(Da, { size: 26, strokeWidth: 1.7 }),
                        }),
                        e.jsx("b", {
                            children:
                                n === "all"
                                    ? "还没有订单"
                                    : `没有${(A = ba.find((T) => T.id === n)) == null ? void 0 : A.zh}的订单`,
                        }),
                    ],
                }),
            e.jsx("div", {
                className: "m26-orders",
                children: w.map((T) => {
                    const C = is(T, b),
                        $ = C.steps.filter((L) => L.done).slice(-1)[0];
                    return e.jsxs(
                        hs,
                        {
                            className: "m26-order",
                            onClick: () => t(T.id),
                            onLong: () => h({ order: T }),
                            role: "button",
                            tabIndex: 0,
                            children: [
                                e.jsxs("div", {
                                    className: "m26-order-h",
                                    children: [
                                        e.jsx("b", { children: "Litot 商城" }),
                                        e.jsx("span", {
                                            className: `m26-status ${ca[C.phase] || ""}`,
                                            children: C.label,
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "m26-order-items",
                                    children: [
                                        (T.items || [])
                                            .slice(0, 4)
                                            .map((L, W) =>
                                                e.jsx(
                                                    "span",
                                                    {
                                                        className:
                                                            "m26-thumb sm",
                                                        children: e.jsx(ne, {
                                                            item: L,
                                                            iconKey: L.iconKey,
                                                            size: 28,
                                                        }),
                                                    },
                                                    W,
                                                ),
                                            ),
                                        (T.items || []).length === 1 &&
                                            e.jsxs("div", {
                                                className: "m26-order-one",
                                                children: [
                                                    e.jsx("b", {
                                                        children:
                                                            T.items[0].title,
                                                    }),
                                                    e.jsx(ae, {
                                                        text: T.items[0].title,
                                                    }),
                                                    e.jsx("span", {
                                                        children: [
                                                            T.items[0].brand,
                                                            $s(T.items[0]),
                                                        ]
                                                            .filter(Boolean)
                                                            .join(" · "),
                                                    }),
                                                ],
                                            }),
                                        e.jsxs("div", {
                                            className: "m26-order-sum",
                                            children: [
                                                e.jsxs("b", {
                                                    children: [
                                                        "¥",
                                                        Number(
                                                            T.total,
                                                        ).toLocaleString(),
                                                    ],
                                                }),
                                                e.jsxs("span", {
                                                    children: [
                                                        "共 ",
                                                        (T.items || []).reduce(
                                                            (L, W) =>
                                                                L +
                                                                (W.qty || 1),
                                                            0,
                                                        ),
                                                        " 件",
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                $ &&
                                    C.phase !== "done" &&
                                    e.jsxs("div", {
                                        className: "m26-order-track",
                                        children: [
                                            e.jsx(rs, {
                                                size: 12,
                                                strokeWidth: 2.2,
                                            }),
                                            $.text,
                                        ],
                                    }),
                                T.innerNote &&
                                    e.jsxs("div", {
                                        className: "inner-note",
                                        children: [
                                            T.innerNote,
                                            e.jsx(ae, { text: T.innerNote }),
                                        ],
                                    }),
                                e.jsxs("div", {
                                    className: "m26-order-acts",
                                    onClick: (L) => L.stopPropagation(),
                                    children: [
                                        C.index >= 0 &&
                                            e.jsx("button", {
                                                className: "m26-mini btn-plain",
                                                onClick: () => l(T.id),
                                                children: "查看物流",
                                            }),
                                        C.phase === "delivered" &&
                                            !C.received &&
                                            e.jsx("button", {
                                                className:
                                                    "m26-mini dark btn-plain",
                                                onClick: () => {
                                                    (r(s, "product", T.id, {
                                                        status: "done",
                                                        receivedAt: Date.now(),
                                                    }),
                                                        c("已确认收货"));
                                                },
                                                children: "确认收货",
                                            }),
                                        (C.received ||
                                            C.phase === "declined" ||
                                            C.phase === "cancelled" ||
                                            C.phase === "refunded") &&
                                            e.jsx("button", {
                                                className: "m26-mini btn-plain",
                                                onClick: () => o(T.items),
                                                children: "再买一单",
                                            }),
                                    ],
                                }),
                            ],
                        },
                        T.id,
                    );
                }),
            }),
            e.jsx(Je, {
                open: !!g,
                title: g
                    ? `${((F = (g.order.items || [])[0]) == null ? void 0 : F.title) || "Litot 商城"}${(g.order.items || []).length > 1 ? ` 等 ${g.order.items.length} 件` : ""} · ¥${Number(g.order.total).toLocaleString()}`
                    : "",
                onCancel: () => h(null),
                actionLabel: "删除订单",
                onAction: () => v(g.order),
            }),
            e.jsx(ts, {
                open: !!m,
                onClose: () => v(null),
                title: "删除这笔订单？",
                message:
                    "这笔订单将从订单列表中移除，物流信息一并删除。已支付的金额不会退回。",
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (p(s, "product", m.id), c("订单已删除"));
                    },
                },
            }),
        ],
    });
}
function ml({
    ownerId: s,
    orderId: a,
    onBack: t,
    onOpenLogistics: l,
    onRebuy: o,
    onReview: i,
    onOpenMyReview: d,
}) {
    var L, W, M;
    const {
            state: r,
            mallOrderPatch: p,
            walletAppend: c,
            walletUpdate: b,
            kinshipCharge: x,
        } = H(),
        n = V(),
        u = Le(),
        [g, h] = f.useState(null),
        m = (((L = r.mall.productOrders) == null ? void 0 : L[s]) || []).find(
            (S) => S.id === a,
        );
    if (!m)
        return e.jsxs("div", {
            className: "mall-view",
            children: [
                e.jsx(X, { title: "订单详情", onBack: t }),
                e.jsx("div", {
                    className: "m26-emptyblock sm",
                    children: e.jsx("b", { children: "找不到这个订单" }),
                }),
            ],
        });
    const v = is(m, u),
        k = v.steps.filter((S) => S.done).slice(-1)[0],
        w = u - (m.createdAt || 0) < 6e4,
        y = () => {
            const S = Number(m.total) || 0,
                j = `退款·${ns(m.items)}`;
            m.payMethod === "self"
                ? m.cardId
                    ? b(m.payerId || s, (z) =>
                          Ss(z, {
                              cardId: m.cardId,
                              amount: S,
                              note: j,
                              kind: "mall-refund",
                          }),
                      )
                    : c(m.payerId || s, {
                          amount: S,
                          note: j,
                          kind: "mall-refund",
                      })
                : m.payMethod === "kinship"
                  ? (c(m.payerId, { amount: S, note: j, kind: "mall-refund" }),
                    m.kinshipCardId && x(m.kinshipCardId, -S))
                  : m.payMethod === "proxy" &&
                    m.paidAt &&
                    c(m.proxyCharId, {
                        amount: S,
                        note: j,
                        kind: "mall-refund",
                    });
        },
        A = v.phase === "placed",
        F =
            v.phase === "delivered" ||
            v.phase === "out" ||
            (v.received && u - (m.receivedAt || 0) < 7 * 864e5),
        T = {
            withdraw: {
                title: "撤回代付申请？",
                message: "订单将被取消，对方将无法再为此订单付款。",
                label: "撤回",
                run: () => {
                    (p(s, "product", m.id, {
                        status: "cancelled",
                        cancelledAt: Date.now(),
                    }),
                        n("已撤回代付申请"));
                },
            },
            cancel: {
                title: "取消订单？",
                message: `商家尚未发货，¥${Number(m.total).toLocaleString()} 将原路退回。`,
                label: "取消订单",
                run: () => {
                    (y(),
                        p(s, "product", m.id, {
                            status: "cancelled",
                            cancelledAt: Date.now(),
                        }),
                        n("订单已取消，款项已退回"));
                },
            },
            refund: {
                title: "申请退款？",
                message: `退款金额 ¥${Number(m.total).toLocaleString()}，将原路退回。`,
                label: "申请退款",
                run: () => {
                    (y(),
                        p(s, "product", m.id, {
                            status: "refunded",
                            refundedAt: Date.now(),
                        }),
                        n("退款成功"));
                },
            },
        },
        C = (S) => {
            var j;
            try {
                ((j = navigator.clipboard) == null || j.writeText(S),
                    n("已复制"));
            } catch {
                n("复制失败", "error");
            }
        },
        $ =
            v.phase === "cancelled"
                ? {
                      t: "订单已取消",
                      s:
                          m.paidAt && m.payMethod !== "proxy"
                              ? "款项已原路退回"
                              : "",
                  }
                : v.phase === "refunded"
                  ? {
                        t: "退款成功",
                        s: `¥${Number(m.total).toLocaleString()} 已原路退回`,
                    }
                  : v.phase === "awaiting_proxy_pay"
                    ? {
                          t: "等 TA 同意代付",
                          s: `代付卡已发给 ${ve(r, m.proxyCharId)}，TA 同意后订单开始处理`,
                      }
                    : v.phase === "declined"
                      ? {
                            t: "TA 没有同意代付",
                            s: "这一单没有扣钱，可以换一种方式再买一次",
                        }
                      : v.received
                        ? {
                              t: "订单已完成",
                              s: m.receivedAt
                                  ? `${re(m.receivedAt)} 确认收货`
                                  : "已确认收货",
                          }
                        : v.phase === "delivered"
                          ? {
                                t: "已送达",
                                s: "快递送到了，收到东西后点确认收货",
                            }
                          : {
                                t: v.label,
                                s: v.eta ? `预计 ${re(v.eta)} 送达` : "",
                            };
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "订单详情", onBack: t }),
            e.jsxs("div", {
                className: `m26-hero-status ${ca[v.phase] || ""}`,
                children: [
                    w &&
                        v.index >= 0 &&
                        e.jsxs("span", {
                            className: "m26-paid-pill",
                            children: [e.jsx(ks, { size: 13 }), "支付成功"],
                        }),
                    e.jsx("h2", { children: $.t }),
                    $.s && e.jsx("p", { children: $.s }),
                    v.index >= 0 &&
                        (() => {
                            const S = v.steps.filter(
                                (j) => j.key !== "arrived",
                            );
                            return e.jsx(an, {
                                steps: S,
                                index: S.filter((j) => j.done).length - 1,
                            });
                        })(),
                ],
            }),
            k &&
                v.index >= 0 &&
                e.jsxs("button", {
                    className: "m26-latest btn-plain",
                    onClick: () => l(m.id),
                    children: [
                        e.jsx("span", {
                            className: "m26-latest-ic",
                            children: gs(m).slice(0, 1),
                        }),
                        e.jsxs("span", {
                            className: "m26-latest-t",
                            children: [
                                e.jsx("b", { children: k.text }),
                                e.jsx("small", { children: re(k.at) }),
                            ],
                        }),
                        e.jsx(he, {
                            size: 16,
                            strokeWidth: 2,
                            className: "m26-chev",
                        }),
                    ],
                }),
            m.addressSnapshot &&
                e.jsxs("div", {
                    className: "m26-addr static",
                    children: [
                        e.jsx("span", {
                            className: "m26-addr-ic",
                            children: e.jsx(Ke, { size: 18, strokeWidth: 2 }),
                        }),
                        e.jsxs("span", {
                            className: "m26-addr-t",
                            children: [
                                e.jsxs("b", {
                                    children: [
                                        m.addressSnapshot.name,
                                        e.jsx("small", {
                                            children: m.addressSnapshot.phone,
                                        }),
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        m.addressSnapshot.address,
                                        m.addressSnapshot.unit
                                            ? ` ${m.addressSnapshot.unit}`
                                            : "",
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            e.jsxs(se, {
                title: "Litot 商城",
                children: [
                    m.items.map((S, j) =>
                        e.jsxs(
                            "div",
                            {
                                className: "m26-ci static",
                                children: [
                                    e.jsx("span", {
                                        className: "m26-thumb",
                                        children: e.jsx(ne, {
                                            item: S,
                                            iconKey: S.iconKey,
                                            size: 36,
                                        }),
                                    }),
                                    e.jsxs("div", {
                                        className: "m26-ci-main",
                                        children: [
                                            e.jsx("b", { children: S.title }),
                                            e.jsx(ae, { text: S.title }),
                                            e.jsx("span", {
                                                className: "m26-ci-sub",
                                                children:
                                                    [S.brand, $s(S)]
                                                        .filter(Boolean)
                                                        .join(" · ") ||
                                                    "默认规格",
                                            }),
                                            e.jsxs("div", {
                                                className: "m26-ci-foot",
                                                children: [
                                                    e.jsxs("span", {
                                                        className:
                                                            "m26-price sm",
                                                        children: [
                                                            "¥",
                                                            Number(
                                                                S.price,
                                                            ).toLocaleString(),
                                                        ],
                                                    }),
                                                    e.jsxs("span", {
                                                        className: "m26-x",
                                                        children: ["× ", S.qty],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            j,
                        ),
                    ),
                    e.jsx(q, {
                        label: "实付",
                        children: e.jsxs("b", {
                            className: "m26-price",
                            children: ["¥", Number(m.total).toLocaleString()],
                        }),
                    }),
                ],
            }),
            m.innerNote &&
                e.jsxs("div", {
                    className: "m26-note",
                    children: [
                        e.jsx("small", { children: "下单时在想" }),
                        m.innerNote,
                        e.jsx(ae, { text: m.innerNote }),
                    ],
                }),
            m.route &&
                (m.route.from || m.route.to) &&
                e.jsxs(se, {
                    title: "配送",
                    children: [
                        e.jsx(q, { label: "快递", children: gs(m) }),
                        m.route.from &&
                            e.jsx(q, {
                                label: "发货地",
                                children: m.route.from,
                            }),
                        m.route.to &&
                            e.jsx(q, { label: "收货地", children: m.route.to }),
                        ((W = m.route.hubs) == null ? void 0 : W.length) > 0 &&
                            e.jsx(q, {
                                label: "途经",
                                children: m.route.hubs.join(" → "),
                            }),
                    ],
                }),
            m.review &&
                e.jsxs("div", {
                    className: "m26-note",
                    children: [
                        e.jsx("small", {
                            children:
                                m.forWhom === "her"
                                    ? "买给她的 · 他的评价"
                                    : "他的评价",
                        }),
                        m.review,
                        e.jsx(ae, { text: m.review }),
                    ],
                }),
            m.myReview &&
                e.jsxs("div", {
                    className: "m26-note",
                    children: [
                        e.jsxs("small", {
                            children: [
                                "我的评价 · ",
                                (ol.find((S) => S[0] === m.myReview.mood) ||
                                    [])[1] || "",
                            ],
                        }),
                        m.myReview.text || "未填写评价内容",
                    ],
                }),
            !m.review &&
                m.forWhom === "her" &&
                e.jsxs("div", {
                    className: "m26-note",
                    children: [
                        e.jsx("small", { children: "这一单" }),
                        "买给她的",
                    ],
                }),
            e.jsxs(se, {
                title: "订单信息",
                children: [
                    e.jsx(q, {
                        label: "订单编号",
                        children: e.jsxs("button", {
                            className: "m26-copy btn-plain",
                            onClick: () => C(m.id.toUpperCase()),
                            children: [
                                m.id.toUpperCase().slice(-12),
                                e.jsx("small", { children: "复制" }),
                            ],
                        }),
                    }),
                    e.jsx(q, {
                        label: "下单时间",
                        children: bs(new Date(m.createdAt)),
                    }),
                    e.jsx(q, { label: "支付方式", children: al(r, m) }),
                    m.deliverNote &&
                        e.jsx(q, {
                            label: "送达备注",
                            children: m.deliverNote,
                        }),
                    m.note && e.jsx(q, { label: "代付附言", children: m.note }),
                    m.cancelledAt &&
                        e.jsx(q, {
                            label: "取消时间",
                            children: bs(new Date(m.cancelledAt)),
                        }),
                    m.refundedAt &&
                        e.jsx(q, {
                            label: "退款时间",
                            children: bs(new Date(m.refundedAt)),
                        }),
                ],
            }),
            (A || F || v.phase === "awaiting_proxy_pay") &&
                e.jsxs("div", {
                    className: "m26-after",
                    children: [
                        v.phase === "awaiting_proxy_pay" &&
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: () => h("withdraw"),
                                children: "撤回代付申请",
                            }),
                        A &&
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: () => h("cancel"),
                                children: "取消订单",
                            }),
                        F &&
                            e.jsx("button", {
                                className: "btn-plain",
                                onClick: () => h("refund"),
                                children: "申请退款",
                            }),
                    ],
                }),
            e.jsx(ts, {
                open: !!g,
                onClose: () => h(null),
                title: g ? T[g].title : "",
                message: g ? T[g].message : "",
                cancelLabel: "暂不",
                confirm: g
                    ? { label: T[g].label, destructive: !0, onClick: T[g].run }
                    : null,
            }),
            e.jsx(qe, {
                children:
                    v.phase === "delivered" && !v.received
                        ? e.jsxs(e.Fragment, {
                              children: [
                                  e.jsx("button", {
                                      className: "m26-cta ghost btn-plain",
                                      onClick: () => l(m.id),
                                      children: "查看物流",
                                  }),
                                  e.jsx("button", {
                                      className: "m26-cta btn-plain",
                                      onClick: () => {
                                          (p(s, "product", m.id, {
                                              status: "done",
                                              receivedAt: Date.now(),
                                          }),
                                              n("已确认收货"));
                                      },
                                      children: "确认收货",
                                  }),
                              ],
                          })
                        : v.received ||
                            v.phase === "declined" ||
                            v.phase === "cancelled" ||
                            v.phase === "refunded"
                          ? e.jsxs(e.Fragment, {
                                children: [
                                    v.received &&
                                        !m.myReview &&
                                        e.jsx("button", {
                                            className:
                                                "m26-cta ghost btn-plain",
                                            onClick: () => i(m.id),
                                            children: "评价",
                                        }),
                                    v.received &&
                                        m.myReview &&
                                        ((M = m.myReview.ids) != null &&
                                        M.length
                                            ? e.jsx("button", {
                                                  className:
                                                      "m26-cta ghost btn-plain",
                                                  onClick: () =>
                                                      d(m.myReview.ids[0]),
                                                  children: "查看评价",
                                              })
                                            : e.jsx("button", {
                                                  className:
                                                      "m26-cta ghost btn-plain",
                                                  onClick: () => l(m.id),
                                                  children: "查看物流",
                                              })),
                                    e.jsx("button", {
                                        className: "m26-cta btn-plain",
                                        onClick: () => o(m.items),
                                        children: "再买一单",
                                    }),
                                ],
                            })
                          : v.index >= 0
                            ? e.jsx("button", {
                                  className: "m26-cta btn-plain",
                                  onClick: () => l(m.id),
                                  children: "查看物流",
                              })
                            : e.jsxs("span", {
                                  className: "m26-sum",
                                  children: [
                                      e.jsx("small", {
                                          children: "等 TA 回应",
                                      }),
                                      e.jsxs("b", {
                                          children: [
                                              "¥",
                                              Number(m.total).toLocaleString(),
                                          ],
                                      }),
                                  ],
                              }),
            }),
        ],
    });
}
function hl({ ownerId: s, orderId: a, onBack: t }) {
    var x;
    const { state: l } = H(),
        o = V(),
        i = Le(),
        d = ((x = l.mall.productOrders) == null ? void 0 : x[s]) || [],
        r = a
            ? d.find((n) => n.id === a)
            : d.find((n) => is(n, i).index >= 0 && n.status !== "done") || d[0];
    if (!r)
        return e.jsxs("div", {
            className: "mall-view",
            children: [
                e.jsx(X, { title: "物流", onBack: t }),
                e.jsx("div", {
                    className: "m26-emptyblock sm",
                    children: e.jsx("b", { children: "还没有要查的包裹" }),
                }),
            ],
        });
    const p = is(r, i),
        c = $n(r),
        b = (r.tracking || [])
            .filter((n) => /代付/.test(n.text))
            .map((n) => ({ ...n, label: n.text }));
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "物流详情", onBack: t }),
            e.jsxs("div", {
                className: "m26-carrier",
                children: [
                    e.jsx("span", {
                        className: "m26-carrier-logo",
                        children: gs(r).slice(0, 1),
                    }),
                    e.jsxs("div", {
                        children: [
                            e.jsx("b", { children: gs(r) }),
                            e.jsxs("button", {
                                className: "m26-copy btn-plain",
                                onClick: () => {
                                    var n;
                                    try {
                                        ((n = navigator.clipboard) == null ||
                                            n.writeText(c),
                                            o("单号已复制"));
                                    } catch {
                                        o("复制失败", "error");
                                    }
                                },
                                children: [
                                    c,
                                    e.jsx("small", { children: "复制" }),
                                ],
                            }),
                        ],
                    }),
                    e.jsx("span", {
                        className: `m26-status ${ca[p.phase] || ""}`,
                        children: p.label,
                    }),
                ],
            }),
            p.index >= 0 &&
                e.jsx("div", {
                    className: "m26-progress",
                    children: e.jsx("i", {
                        style: { width: `${Math.round(p.progress * 100)}%` },
                    }),
                }),
            e.jsx("div", {
                className: "m26-progress-t",
                children: p.received
                    ? "已完成"
                    : p.eta
                      ? `预计 ${re(p.eta)} 送达`
                      : p.index < 0
                        ? "还没开始配送"
                        : "已送达，等你确认收货",
            }),
            r.route &&
                (r.route.from || r.route.to) &&
                e.jsxs("div", {
                    className: "m26-route",
                    children: [
                        e.jsx("span", { children: r.route.from || "发货地" }),
                        e.jsx("i", {}),
                        e.jsx("span", { children: r.route.to || "收货地" }),
                    ],
                }),
            e.jsx(se, { children: e.jsx(nn, { steps: p.steps, extra: b }) }),
            r.addressSnapshot &&
                e.jsxs("div", {
                    className: "m26-addr static",
                    children: [
                        e.jsx("span", {
                            className: "m26-addr-ic",
                            children: e.jsx(Ke, { size: 18, strokeWidth: 2 }),
                        }),
                        e.jsxs("span", {
                            className: "m26-addr-t",
                            children: [
                                e.jsxs("b", {
                                    children: [
                                        "送至",
                                        e.jsxs("small", {
                                            children: [
                                                r.addressSnapshot.name,
                                                " ",
                                                r.addressSnapshot.phone,
                                            ],
                                        }),
                                    ],
                                }),
                                e.jsxs("span", {
                                    children: [
                                        r.addressSnapshot.address,
                                        r.addressSnapshot.unit
                                            ? ` ${r.addressSnapshot.unit}`
                                            : "",
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
        ],
    });
}
function pl({ ownerId: s, item: a, onBack: t, onDone: l, onEdit: o = null }) {
    var G, Y, ie, te;
    const {
            state: i,
            walletAppend: d,
            walletUpdate: r,
            mallOrderAppend: p,
            patchChar: c,
        } = H(),
        b = V(),
        x = s === "me",
        n = x ? i.wallet.me : (G = i.wallet.chars) == null ? void 0 : G[s],
        u = Number((n == null ? void 0 : n.balance) || 0),
        [g, h] = f.useState(null),
        [m, v] = f.useState("me"),
        k = x && m !== "me" ? i.characters.find((K) => K.id === m) : null,
        [w, y] = f.useState(""),
        A = ((Y = i.mall.addresses) == null ? void 0 : Y[k ? k.id : s]) || [],
        [F, T] = f.useState(
            ((ie = A.find((K) => K.isDefault)) == null ? void 0 : ie.id) ||
                ((te = A[0]) == null ? void 0 : te.id) ||
                null,
        ),
        [C, $] = f.useState(!1);
    f.useEffect(() => {
        var K, Se;
        A.some((Ce) => Ce.id === F) ||
            T(
                ((K = A.find((Ce) => Ce.isDefault)) == null ? void 0 : K.id) ||
                    ((Se = A[0]) == null ? void 0 : Se.id) ||
                    null,
            );
    }, [A, F]);
    const L = A.find((K) => K.id === F),
        [W, M] = f.useState(1),
        [S, j] = f.useState("now"),
        [z, O] = f.useState(() => {
            const K = new Date(Date.now() + 36e5);
            return `${String(K.getHours()).padStart(2, "0")}:${String(Math.floor(K.getMinutes() / 15) * 15).padStart(2, "0")}`;
        }),
        [_, P] = f.useState(!0),
        [D, I] = f.useState(""),
        [E, U] = f.useState("1"),
        ce = Number(a.price) * W,
        fe = 2,
        oe = ce >= 30 ? 0 : 3,
        Q = ce + fe + oe,
        le = Be(a),
        xe = S === "now" ? "约 30 分钟送达" : `预约 ${z} 送达`,
        N = L
            ? Qs(n, g, Q)
                ? ""
                : g
                  ? "这张卡里的钱不够"
                  : `余额不足，还差 ¥${(Q - u).toFixed(2)}`
            : "先选一个送达地址",
        B = () => {
            var es, ss;
            if (N) {
                (b(N, "error"), L || $(!0));
                return;
            }
            const K = `${a.shop} ${a.dish}${W > 1 ? ` ×${W}` : ""}`,
                Se = k ? J(k) : "",
                Ce = k ? `给 ${Se} 点的外卖 · ${K}` : K;
            g
                ? r(s, (De) =>
                      Ss(De, {
                          cardId: g,
                          amount: -Q,
                          note: Ce,
                          kind: "mall-food",
                      }),
                  )
                : d(s, {
                      amount: -Q,
                      note: Ce,
                      kind: "mall-food",
                      ...(k ? { peer: k.id } : null),
                  });
            const He = me("fo_");
            if (
                (p(s, "food", {
                    id: He,
                    shop: a.shop,
                    dish: a.dish,
                    emoji: a.emoji,
                    note: a.note,
                    category: le,
                    qty: W,
                    total: Q,
                    fee: oe,
                    pack: fe,
                    addressSnapshot: {
                        name: L.name,
                        phone: L.phone,
                        address: L.address,
                        unit: L.unit,
                        tag: L.tag,
                    },
                    payerId: s,
                    payMethod: "self",
                    ...(g ? { cardId: g } : {}),
                    status: "delivering",
                    eta: xe,
                    scheduled: S === "later",
                    contactless: _,
                    deliveryNote: D.trim(),
                    utensils: E,
                    ...(k ? { forWhom: k.id, giftNote: w.trim() } : {}),
                    tracking: [
                        {
                            at: Date.now(),
                            text: k
                                ? `给 ${Se} 点的，订单已提交`
                                : "订单已提交",
                        },
                    ],
                }),
                k)
            ) {
                const De =
                        ((es = i.me) == null ? void 0 : es.realName) ||
                        ((ss = i.me) == null ? void 0 : ss.nickname) ||
                        "她",
                    as = me("fo_");
                (p(k.id, "food", {
                    id: as,
                    shop: a.shop,
                    dish: a.dish,
                    note: w.trim() || a.note,
                    category: le,
                    qty: W,
                    total: Q,
                    fee: oe,
                    pack: fe,
                    addressSnapshot: {
                        name: L.name,
                        phone: L.phone,
                        address: L.address,
                        unit: L.unit,
                        tag: L.tag,
                    },
                    payerId: "me",
                    payMethod: "gift",
                    giftFrom: "me",
                    status: "delivering",
                    eta: xe,
                    scheduled: S === "later",
                    tracking: [
                        { at: Date.now(), text: `${De} 给你点的，订单已提交` },
                    ],
                }),
                    d(k.id, {
                        amount: 0,
                        note: `${De} 给你点的外卖 · ${K}（¥${Q.toFixed(2)} 由 TA 付）`,
                        kind: "mall-food-gift",
                        peer: "me",
                    }),
                    c(k.id, (xs) => ({
                        messages: [
                            ...(xs.messages || []),
                            {
                                id: me("m_"),
                                role: "user",
                                type: "food_gift_card",
                                shop: a.shop,
                                dish: a.dish,
                                qty: W,
                                price: Number(a.price),
                                total: Q,
                                note: w.trim(),
                                orderId: as,
                                status: "delivering",
                                fromMall: !0,
                                createdAt: Date.now(),
                            },
                        ],
                    })));
            }
            (b(k ? `已下单，送到 ${Se} 那里` : "下单成功，商家正在接单"),
                l(He));
        };
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, {
                title: "确认订单",
                onBack: t,
                right: o
                    ? e.jsx("button", {
                          className: "btn-plain m26-edit",
                          onClick: o,
                          children: "编辑",
                      })
                    : null,
            }),
            x &&
                e.jsx(Ga, {
                    label: "送到",
                    meLabel: "我这里",
                    sub: xe,
                    value: m,
                    onChange: v,
                }),
            L
                ? e.jsx(sa, {
                      a: L,
                      char: k,
                      compact: !0,
                      selected: !0,
                      onClick: () => $(!0),
                  })
                : e.jsxs("button", {
                      className: "m26-addr btn-plain",
                      onClick: () => $(!0),
                      children: [
                          e.jsx("span", {
                              className: "m26-addr-ic",
                              children: e.jsx(Ke, { size: 18, strokeWidth: 2 }),
                          }),
                          e.jsxs("span", {
                              className: "m26-addr-t",
                              children: [
                                  e.jsx("b", {
                                      children: k
                                          ? `添加 ${J(k)} 的地址`
                                          : "添加送达地址",
                                  }),
                                  e.jsx("span", {
                                      children: k
                                          ? "自己填，或按 TA 的资料生成"
                                          : "骑手要知道送到哪",
                                  }),
                              ],
                          }),
                          e.jsx(he, {
                              size: 16,
                              strokeWidth: 2,
                              className: "m26-chev",
                          }),
                      ],
                  }),
            k &&
                e.jsxs("label", {
                    className: "mta-msg",
                    children: [
                        e.jsx("small", { children: "附言 · 写在外卖卡上" }),
                        e.jsx("input", {
                            value: w,
                            onChange: (K) => y(K.target.value),
                            placeholder: "选填",
                            maxLength: 60,
                        }),
                    ],
                }),
            e.jsx(se, {
                title: a.shop,
                right: e.jsx("span", {
                    className: "m26-group-sub",
                    children: xe,
                }),
                children: e.jsxs("div", {
                    className: "m26-ci static",
                    children: [
                        e.jsx("span", {
                            className: `m26-thumb${a.photo ? " photo" : ""}`,
                            children: e.jsx(Ya, {
                                item: a,
                                category: le,
                                size: 34,
                            }),
                        }),
                        e.jsxs("div", {
                            className: "m26-ci-main",
                            children: [
                                e.jsx("b", { children: a.dish }),
                                e.jsx("span", {
                                    className: "m26-ci-sub",
                                    children: [vs(le), a.note]
                                        .filter(Boolean)
                                        .join(" · "),
                                }),
                                e.jsxs("div", {
                                    className: "m26-ci-foot",
                                    children: [
                                        e.jsxs("span", {
                                            className: "m26-price sm",
                                            children: ["¥", a.price],
                                        }),
                                        e.jsx(ia, {
                                            value: W,
                                            onChange: M,
                                            max: 20,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            }),
            e.jsxs(se, {
                title: "配送",
                children: [
                    e.jsxs("div", {
                        className: "m26-row",
                        children: [
                            e.jsx("span", {
                                className: "m26-row-l",
                                children: "送达时间",
                            }),
                            e.jsxs("span", {
                                className: "m26-seg2",
                                children: [
                                    e.jsx("button", {
                                        className: `btn-plain ${S === "now" ? "on" : ""}`,
                                        onClick: () => j("now"),
                                        children: "尽快送达",
                                    }),
                                    e.jsx("button", {
                                        className: `btn-plain ${S === "later" ? "on" : ""}`,
                                        onClick: () => j("later"),
                                        children: "预约",
                                    }),
                                ],
                            }),
                        ],
                    }),
                    S === "later" &&
                        e.jsxs("label", {
                            className: "m26-row m26-row-input",
                            children: [
                                e.jsx("span", {
                                    className: "m26-row-l",
                                    children: "预约时间",
                                }),
                                e.jsx("input", {
                                    type: "time",
                                    step: "900",
                                    value: z,
                                    onChange: (K) => O(K.target.value),
                                }),
                            ],
                        }),
                    e.jsxs("div", {
                        className: "m26-row",
                        children: [
                            e.jsx("span", {
                                className: "m26-row-l",
                                children: "餐具",
                            }),
                            e.jsx("span", {
                                className: "m26-seg2",
                                children: ["无需", "1", "2", "3"].map((K) =>
                                    e.jsx(
                                        "button",
                                        {
                                            className: `btn-plain ${E === K ? "on" : ""}`,
                                            onClick: () => U(K),
                                            children:
                                                K === "无需" ? K : `${K} 份`,
                                        },
                                        K,
                                    ),
                                ),
                            }),
                        ],
                    }),
                    e.jsxs("button", {
                        className: "m26-row btn-plain tap",
                        onClick: () => P((K) => !K),
                        children: [
                            e.jsx("span", {
                                className: "m26-row-l",
                                children: "无接触配送",
                            }),
                            e.jsx("span", {
                                className: "m26-row-v",
                                children: e.jsx("small", {
                                    children: "骑手放门口后打电话",
                                }),
                            }),
                            e.jsx("span", {
                                className: `ios-switch ${_ ? "on" : ""}`,
                            }),
                        ],
                    }),
                    e.jsxs("label", {
                        className: "m26-row m26-row-input",
                        children: [
                            e.jsx("span", {
                                className: "m26-row-l",
                                children: "备注",
                            }),
                            e.jsx("input", {
                                value: D,
                                onChange: (K) => I(K.target.value),
                                placeholder: "少辣 / 多给纸巾 / 别按门铃",
                                maxLength: 40,
                            }),
                        ],
                    }),
                ],
            }),
            e.jsx(se, {
                title: "付款",
                children: e.jsx(Ea, {
                    wallet: n,
                    value: g,
                    onChange: h,
                    total: Q,
                }),
            }),
            e.jsxs(se, {
                title: "价格明细",
                children: [
                    e.jsxs(q, { label: `餐品 × ${W}`, children: ["¥", ce] }),
                    e.jsxs(q, { label: "打包费", children: ["¥", fe] }),
                    e.jsx(q, {
                        label: "配送费",
                        children: oe
                            ? `¥${oe}`
                            : e.jsx("span", {
                                  className: "m26-free",
                                  children: "满 30 免配送费",
                              }),
                    }),
                    e.jsx(q, {
                        label: "实付",
                        children: e.jsxs("b", {
                            className: "m26-price",
                            children: ["¥", Q],
                        }),
                    }),
                ],
            }),
            e.jsxs(qe, {
                children: [
                    e.jsxs("span", {
                        className: "m26-sum",
                        children: [
                            e.jsx("small", {
                                children:
                                    N ||
                                    (g
                                        ? "用银行卡付"
                                        : `钱包余额 ¥${u.toFixed(2)}`),
                            }),
                            e.jsxs("b", { children: ["¥", Q] }),
                        ],
                    }),
                    e.jsx("button", {
                        className: `m26-cta btn-plain ${N ? "soft" : ""}`,
                        onClick: B,
                        children: k ? "下单送到 TA 那里" : "提交订单",
                    }),
                ],
            }),
            e.jsx(sn, {
                open: C,
                onClose: () => $(!1),
                ownerId: k ? k.id : s,
                selectedId: F,
                onPick: (K) => {
                    (T(K), $(!1));
                },
            }),
        ],
    });
}
function ul({ ownerId: s, onBack: a, onOpen: t }) {
    var w;
    const { state: l, mallOrderRemove: o } = H(),
        i = V(),
        d = Le(),
        [r, p] = f.useState(null),
        [c, b] = f.useState(null),
        x = ((w = l.mall.foodOrders) == null ? void 0 : w[s]) || [],
        [n, u] = f.useState("all"),
        g = [
            { id: "all", zh: "全部" },
            { id: "going", zh: "进行中" },
            { id: "done", zh: "已送达" },
        ],
        h = (y) => Ee(y, d).done,
        m = (y) => h(y) && y.status !== "cancelled",
        v = {
            all: x.length,
            going: x.filter((y) => !h(y)).length,
            done: x.filter(m).length,
        },
        k = n === "all" ? x : x.filter((y) => (n === "done" ? m(y) : !h(y)));
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: "外卖订单", onBack: a }),
            e.jsx(ps, { tabs: g, value: n, onChange: u, counts: v }),
            k.length === 0 &&
                e.jsxs("div", {
                    className: "m26-emptyblock sm",
                    children: [
                        e.jsx("span", {
                            className: "m26-emptyblock-ic",
                            children: e.jsx(rs, { size: 26, strokeWidth: 1.7 }),
                        }),
                        e.jsx("b", {
                            children:
                                n === "going"
                                    ? "没有在路上的外卖"
                                    : "还没有外卖订单",
                        }),
                    ],
                }),
            e.jsx("div", {
                className: "m26-orders",
                children: k.map((y) => {
                    const A = Ee(y, d);
                    return e.jsxs(
                        hs,
                        {
                            className: "m26-order",
                            onClick: () => t(y.id),
                            onLong: () => p({ order: y }),
                            role: "button",
                            tabIndex: 0,
                            children: [
                                e.jsxs("div", {
                                    className: "m26-order-h",
                                    children: [
                                        e.jsx("b", { children: y.shop }),
                                        e.jsx("span", {
                                            className: `m26-status ${A.done ? "ok" : "live"}`,
                                            children: A.cancelled
                                                ? A.label
                                                : A.done
                                                  ? y.status === "done"
                                                      ? "已收餐"
                                                      : "已送达 · 待确认"
                                                  : A.label,
                                        }),
                                    ],
                                }),
                                e.jsxs("div", {
                                    className: "m26-order-items",
                                    children: [
                                        e.jsx("span", {
                                            className: "m26-thumb sm",
                                            children: e.jsx(ms, {
                                                category: Be(y),
                                                size: 26,
                                            }),
                                        }),
                                        e.jsxs("div", {
                                            className: "m26-order-one",
                                            children: [
                                                e.jsxs("b", {
                                                    children: [
                                                        y.dish,
                                                        y.qty > 1
                                                            ? ` × ${y.qty}`
                                                            : "",
                                                    ],
                                                }),
                                                e.jsx(ae, { text: y.dish }),
                                                e.jsx("span", {
                                                    children:
                                                        y.note || vs(Be(y)),
                                                }),
                                            ],
                                        }),
                                        e.jsxs("div", {
                                            className: "m26-order-sum",
                                            children: [
                                                e.jsxs("b", {
                                                    children: ["¥", y.total],
                                                }),
                                                e.jsx("span", {
                                                    children: re(y.createdAt),
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                !A.done &&
                                    e.jsxs("div", {
                                        className: "m26-order-track live",
                                        children: [
                                            e.jsx(rs, {
                                                size: 12,
                                                strokeWidth: 2.2,
                                            }),
                                            A.index >= 3
                                                ? `骑手距你 ${A.distanceKm.toFixed(1)} km · 约 ${A.minutesLeft} 分钟`
                                                : `${A.steps[A.index].text} · 预计 ${re(A.eta).replace(/^今天 /, "")} 送达`,
                                        ],
                                    }),
                                y.innerNote &&
                                    e.jsxs("div", {
                                        className: "inner-note",
                                        children: [
                                            y.innerNote,
                                            e.jsx(ae, { text: y.innerNote }),
                                        ],
                                    }),
                            ],
                        },
                        y.id,
                    );
                }),
            }),
            e.jsx(Je, {
                open: !!r,
                title: r
                    ? `${r.order.shop} · ¥${Number(r.order.total).toLocaleString()}`
                    : "",
                onCancel: () => p(null),
                actionLabel: "删除订单",
                onAction: () => b(r.order),
            }),
            e.jsx(ts, {
                open: !!c,
                onClose: () => b(null),
                title: "删除这笔外卖订单？",
                message: `「${(c == null ? void 0 : c.shop) || ""}」的这一单将从订单列表中移除。已支付的金额不会退回。`,
                confirm: {
                    label: "删除",
                    destructive: !0,
                    onClick: () => {
                        (o(s, "food", c.id), i("订单已删除"));
                    },
                },
            }),
        ],
    });
}
function xl({ order: s, progress: a }) {
    const t = [...String((s == null ? void 0 : s.id) || "x")].reduce(
            (n, u) => (n * 31 + u.charCodeAt(0)) >>> 0,
            7,
        ),
        l = 360,
        o = 210,
        i = { x: 52, y: 44 + (t % 30) },
        d = { x: l - 56, y: o - 46 - ((t >>> 4) % 30) },
        r = {
            x: l * (0.35 + ((t >>> 8) % 30) / 100),
            y: o * (0.85 - ((t >>> 12) % 40) / 100),
        },
        c = ((n) => ({
            x: (1 - n) ** 2 * i.x + 2 * (1 - n) * n * r.x + n * n * d.x,
            y: (1 - n) ** 2 * i.y + 2 * (1 - n) * n * r.y + n * n * d.y,
        }))(Math.max(0, Math.min(1, a))),
        b = `M${i.x},${i.y} Q${r.x},${r.y} ${d.x},${d.y}`,
        x = [];
    for (let n = 0; n < 5; n++)
        x.push(
            e.jsx(
                "line",
                {
                    x1: "0",
                    x2: l,
                    y1: 20 + n * 44 + ((t >>> n) % 12),
                    y2: 16 + n * 44 + ((t >>> (n + 3)) % 12),
                },
                `h${n}`,
            ),
        );
    for (let n = 0; n < 7; n++)
        x.push(
            e.jsx(
                "line",
                {
                    y1: "0",
                    y2: o,
                    x1: 14 + n * 56 + ((t >>> n) % 14),
                    x2: 20 + n * 56 + ((t >>> (n + 2)) % 14),
                },
                `v${n}`,
            ),
        );
    return e.jsx("div", {
        className: "m26-map",
        children: e.jsxs("svg", {
            viewBox: `0 0 ${l} ${o}`,
            preserveAspectRatio: "xMidYMid slice",
            "aria-hidden": !0,
            children: [
                e.jsx("rect", { width: l, height: o, fill: "#f2f2f2" }),
                e.jsx("rect", {
                    x: l * 0.62,
                    y: "8",
                    width: "90",
                    height: "56",
                    rx: "12",
                    fill: "#e5e5e5",
                }),
                e.jsx("rect", {
                    x: "10",
                    y: o - 70,
                    width: "80",
                    height: "58",
                    rx: "12",
                    fill: "#e5e5e5",
                }),
                e.jsx("g", {
                    stroke: "#fff",
                    strokeWidth: "9",
                    strokeLinecap: "round",
                    children: x,
                }),
                e.jsx("path", {
                    d: b,
                    fill: "none",
                    stroke: "#c7c7c7",
                    strokeWidth: "5",
                    strokeLinecap: "round",
                    strokeDasharray: "1 9",
                }),
                e.jsx("path", {
                    d: b,
                    fill: "none",
                    stroke: "#111",
                    strokeWidth: "5",
                    strokeLinecap: "round",
                    pathLength: "1",
                    strokeDasharray: `${a} 1`,
                }),
                e.jsxs("g", {
                    transform: `translate(${i.x} ${i.y})`,
                    children: [
                        e.jsx("circle", { r: "15", fill: "#111" }),
                        e.jsx("path", {
                            d: "M-6 -2 h12 v8 h-12z M-7 -3 l2 -5 h10 l2 5",
                            fill: "none",
                            stroke: "#fff",
                            strokeWidth: "1.8",
                            strokeLinejoin: "round",
                        }),
                    ],
                }),
                e.jsxs("g", {
                    transform: `translate(${d.x} ${d.y})`,
                    children: [
                        e.jsx("circle", {
                            r: "15",
                            fill: "#fff",
                            stroke: "#111",
                            strokeWidth: "2.5",
                        }),
                        e.jsx("path", {
                            d: "M-6 1 l6 -6 l6 6 v6 h-12z",
                            fill: "#111",
                        }),
                    ],
                }),
                a > 0 &&
                    a < 1 &&
                    e.jsxs("g", {
                        transform: `translate(${c.x} ${c.y})`,
                        children: [
                            e.jsx("circle", {
                                r: "18",
                                fill: "rgba(0,0,0,.14)",
                                className: "m26-pulse",
                            }),
                            e.jsx("circle", {
                                r: "10",
                                fill: "#000",
                                stroke: "#fff",
                                strokeWidth: "3",
                            }),
                        ],
                    }),
            ],
        }),
    });
}
function tn({ ownerId: s, orderId: a, onBack: t }) {
    var w, y;
    const { state: l, mallOrderPatch: o } = H(),
        i = V(),
        d = Le(1e4),
        [r, p] = f.useState(!1),
        [c, b] = f.useState(""),
        x = ((w = l.mall.foodOrders) == null ? void 0 : w[s]) || [],
        n = a
            ? x.find((A) => A.id === a)
            : x.find((A) => !Ee(A, d).done) || x[0];
    if (!n)
        return e.jsxs("div", {
            className: "mall-view",
            children: [
                e.jsx(X, { title: "外卖订单", onBack: t }),
                e.jsxs("div", {
                    className: "m26-emptyblock sm",
                    children: [
                        e.jsx("span", {
                            className: "m26-emptyblock-ic",
                            children: e.jsx(rs, { size: 26, strokeWidth: 1.7 }),
                        }),
                        e.jsx("b", { children: "还没有外卖订单" }),
                    ],
                }),
            ],
        });
    const u = Ee(n, d),
        g = wn(n),
        h = Be(n),
        m = n.status === "done",
        v = u.cancelled
            ? u.label
            : u.done
              ? m
                  ? "已收餐"
                  : "外卖到了"
              : u.index >= 3
                ? `约 ${u.minutesLeft} 分钟送达`
                : u.steps[u.index].label,
        k = u.cancelled
            ? n.cancelNote || "订单已取消"
            : u.done
              ? m
                  ? `${re(u.eta)} 送达 · 已确认收餐${n.confirmedAt ? `（${re(n.confirmedAt).replace(/^今天 /, "")}）` : ""}`
                  : `${re(u.eta)} 骑手送达 · ${n.contactless ? "按备注放在门口" : "骑手在等你取餐"}`
              : u.index >= 3
                ? `骑手距你 ${u.distanceKm.toFixed(1)} km · 预计 ${re(u.eta).replace(/^今天 /, "")} 到`
                : `${u.steps[u.index].text} · 预计 ${re(u.eta).replace(/^今天 /, "")} 送达`;
    return e.jsxs("div", {
        className: "mall-view m26-page",
        children: [
            e.jsx(X, { title: n.shop, onBack: t }),
            e.jsx(xl, { order: n, progress: u.riderProgress }),
            e.jsxs("div", {
                className: `m26-hero-status ${u.done ? "ok" : "live"} tight`,
                children: [
                    e.jsx("h2", { children: v }),
                    e.jsx("p", { children: k }),
                    (() => {
                        const A = u.steps.filter((F) => F.key !== "accepted");
                        return e.jsx(an, {
                            steps: A,
                            index: A.filter((F) => F.done).length - 1,
                        });
                    })(),
                ],
            }),
            u.index >= 3 &&
                !u.done &&
                e.jsxs("div", {
                    className: "m26-rider",
                    children: [
                        e.jsx("span", {
                            className: "m26-rider-av",
                            children: g.name.slice(0, 1),
                        }),
                        e.jsxs("div", {
                            children: [
                                e.jsx("b", { children: g.name }),
                                e.jsxs("small", {
                                    children: [
                                        "★ ",
                                        g.rating,
                                        " · 已送 ",
                                        g.trips,
                                        " 单",
                                    ],
                                }),
                            ],
                        }),
                        e.jsx("button", {
                            className: "m26-round btn-plain",
                            onClick: () => p(!0),
                            "aria-label": "给骑手留言",
                            children: e.jsx(Cs, { size: 16 }),
                        }),
                        e.jsx("button", {
                            className: "m26-round dark btn-plain",
                            onClick: () => i(`正在呼叫${g.name}…`),
                            "aria-label": "联系骑手",
                            children: e.jsx(bl, {}),
                        }),
                    ],
                }),
            !!((y = n.riderMsgs) != null && y.length) &&
                e.jsx(se, {
                    title: "给骑手的留言",
                    children: n.riderMsgs.map((A, F) =>
                        e.jsx(
                            q,
                            {
                                label: re(A.at).replace(/^今天 /, ""),
                                children: A.text,
                            },
                            F,
                        ),
                    ),
                }),
            e.jsx(se, {
                title: "配送进度",
                children: e.jsx(nn, { steps: u.steps }),
            }),
            e.jsxs(se, {
                title: n.shop,
                children: [
                    e.jsxs("div", {
                        className: "m26-ci static",
                        children: [
                            e.jsx("span", {
                                className: "m26-thumb",
                                children: e.jsx(ms, { category: h, size: 34 }),
                            }),
                            e.jsxs("div", {
                                className: "m26-ci-main",
                                children: [
                                    e.jsx("b", { children: n.dish }),
                                    e.jsx(ae, { text: n.dish }),
                                    e.jsx("span", {
                                        className: "m26-ci-sub",
                                        children: [vs(h), n.shopArea, n.note]
                                            .filter(Boolean)
                                            .join(" · "),
                                    }),
                                    e.jsxs("div", {
                                        className: "m26-ci-foot",
                                        children: [
                                            e.jsxs("span", {
                                                className: "m26-price sm",
                                                children: ["¥", n.total],
                                            }),
                                            e.jsxs("span", {
                                                className: "m26-x",
                                                children: ["× ", n.qty || 1],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    n.pack != null &&
                        e.jsxs(q, {
                            label: "打包费 / 配送费",
                            children: [
                                "¥",
                                n.pack,
                                " / ",
                                n.fee ? `¥${n.fee}` : "免",
                            ],
                        }),
                ],
            }),
            n.innerNote &&
                e.jsxs("div", {
                    className: "m26-note",
                    children: [
                        e.jsx("small", { children: "下单时在想" }),
                        n.innerNote,
                        e.jsx(ae, { text: n.innerNote }),
                    ],
                }),
            e.jsxs(se, {
                title: "订单信息",
                children: [
                    n.addressSnapshot &&
                        e.jsxs(q, {
                            label: "送达地址",
                            children: [
                                n.addressSnapshot.address,
                                n.addressSnapshot.unit
                                    ? ` ${n.addressSnapshot.unit}`
                                    : "",
                            ],
                        }),
                    e.jsxs(q, {
                        label: "送达方式",
                        children: [
                            n.contactless ? "无接触配送" : "当面交付",
                            n.scheduled ? ` · ${n.eta}` : "",
                        ],
                    }),
                    n.utensils &&
                        e.jsx(q, {
                            label: "餐具",
                            children:
                                n.utensils === "无需"
                                    ? "无需餐具"
                                    : `${n.utensils} 份`,
                        }),
                    n.deliveryNote &&
                        e.jsxs(q, {
                            label: "备注",
                            children: [
                                n.deliveryNote,
                                e.jsx(ae, { text: n.deliveryNote }),
                            ],
                        }),
                    n.autoGenerated &&
                        n.riderName &&
                        e.jsx(q, { label: "骑手", children: n.riderName }),
                    e.jsx(q, {
                        label: "下单时间",
                        children: bs(new Date(n.createdAt)),
                    }),
                ],
            }),
            u.done &&
                !u.cancelled &&
                n.status !== "done" &&
                e.jsxs(qe, {
                    children: [
                        e.jsxs("span", {
                            className: "m26-sum",
                            children: [
                                e.jsx("small", {
                                    children: n.contactless
                                        ? "已放门口"
                                        : "骑手已到",
                                }),
                                e.jsxs("b", { children: ["¥", n.total] }),
                            ],
                        }),
                        e.jsx("button", {
                            className: "m26-cta btn-plain",
                            onClick: () => {
                                (o(s, "food", n.id, {
                                    status: "done",
                                    confirmedAt: Date.now(),
                                }),
                                    i("已确认收餐"));
                            },
                            children: "确认收餐",
                        }),
                    ],
                }),
            e.jsx(Te, {
                open: r,
                onClose: () => p(!1),
                title: `给${g.name}留言`,
                children: e.jsxs("div", {
                    className: "px-4 pb-6",
                    children: [
                        e.jsx("div", {
                            className: "ios-list",
                            children: e.jsx(Re, {
                                label: "留言",
                                children: e.jsx(Fe, {
                                    value: c,
                                    onChange: b,
                                    placeholder: "自己写要说的话",
                                }),
                            }),
                        }),
                        e.jsx("button", {
                            className: "btn-ios primary",
                            style: { marginTop: 12 },
                            onClick: () => {
                                const A = c.trim();
                                A &&
                                    (o(s, "food", n.id, {
                                        riderMsgs: [
                                            ...(n.riderMsgs || []),
                                            {
                                                text: A.slice(0, 60),
                                                at: Date.now(),
                                            },
                                        ],
                                    }),
                                    b(""),
                                    p(!1),
                                    i("留言已发给骑手"));
                            },
                            children: "发送",
                        }),
                    ],
                }),
            }),
        ],
    });
}
const jl = tn;
function bl() {
    return e.jsx("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": !0,
        children: e.jsx("path", {
            d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
        }),
    });
}
function fl({ ownerId: s, onBack: a }) {
    return e.jsxs("div", {
        className: "mall-view",
        children: [
            e.jsx(X, { title: "收货地址", onBack: a }),
            e.jsx(Ua, { owner: s === "me" ? null : s }),
        ],
    });
}
function gl({ ownerId: s, onBack: a }) {
    const {
            state: t,
            kinshipIssue: l,
            kinshipPatch: o,
            kinshipRevoke: i,
            patchChar: d,
        } = H(),
        r = V(),
        p = t.mall.kinshipCards || [],
        c = p.filter((h) => h.holderId === s),
        b = p.filter((h) => h.granterId === s),
        [x, n] = f.useState(!1),
        [u, g] = f.useState(!1);
    return e.jsxs("div", {
        className: "mall-view",
        children: [
            e.jsx(X, {
                title: "亲属卡",
                sub: "预授权额度，可暂停/解绑",
                onBack: a,
            }),
            e.jsx("div", {
                className: "mall-head",
                style: { marginTop: 4 },
                children: e.jsx("h2", { children: "我持有的卡" }),
            }),
            c.length === 0 &&
                e.jsx("div", {
                    className: "mall-empty",
                    children: "还没有别人给你的卡",
                }),
            c.map((h) =>
                e.jsxs(
                    "div",
                    {
                        className: "kinship-card",
                        children: [
                            e.jsxs("div", {
                                className: "mall-box-row",
                                children: [
                                    e.jsxs("b", {
                                        children: [
                                            "来自 ",
                                            ve(t, h.granterId),
                                            " 的卡",
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: `tag ${h.active ? "" : "off"}`,
                                        children: h.active
                                            ? "生效中"
                                            : "已暂停",
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "kin-amt",
                                children: [
                                    "¥ ",
                                    Math.max(
                                        0,
                                        (h.limit || 0) - (h.used || 0),
                                    ).toFixed(2),
                                    e.jsxs("span", {
                                        children: [
                                            " / ",
                                            Number(h.limit || 0).toFixed(0),
                                        ],
                                    }),
                                ],
                            }),
                            h.note &&
                                e.jsx("div", {
                                    className: "mall-muted",
                                    style: { fontSize: 12, marginTop: 2 },
                                    children: h.note,
                                }),
                            e.jsxs("div", {
                                className: "flex gap-2",
                                style: { marginTop: 10 },
                                children: [
                                    e.jsx("button", {
                                        className: "ios-capsule sm btn-plain",
                                        onClick: () =>
                                            o(h.id, { active: !h.active }),
                                        children: h.active
                                            ? e.jsxs(e.Fragment, {
                                                  children: [
                                                      e.jsx(La, { size: 12 }),
                                                      " 暂停",
                                                  ],
                                              })
                                            : e.jsxs(e.Fragment, {
                                                  children: [
                                                      e.jsx(Ta, { size: 12 }),
                                                      " 恢复",
                                                  ],
                                              }),
                                    }),
                                    e.jsxs("button", {
                                        className: "ios-capsule sm btn-plain",
                                        onClick: () =>
                                            o(h.id, {
                                                used: 0,
                                                cycleStart: Date.now(),
                                            }),
                                        children: [
                                            e.jsx(ys, { size: 12 }),
                                            " 重置额度",
                                        ],
                                    }),
                                    e.jsxs("button", {
                                        className: "ios-capsule sm btn-plain",
                                        onClick: () => i(h.id),
                                        children: [
                                            e.jsx(cs, { size: 12 }),
                                            " 解绑",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    },
                    h.id,
                ),
            ),
            e.jsx("div", {
                className: "mall-head",
                style: { marginTop: 16 },
                children: e.jsx("h2", { children: "我发出的卡" }),
            }),
            b.length === 0 &&
                e.jsx("div", {
                    className: "mall-empty",
                    children: "还没给谁发过卡",
                }),
            b.map((h) =>
                e.jsxs(
                    "div",
                    {
                        className: "kinship-card",
                        children: [
                            e.jsxs("div", {
                                className: "mall-box-row",
                                children: [
                                    e.jsxs("b", {
                                        children: [
                                            "发给 ",
                                            ve(t, h.holderId),
                                            " 的卡",
                                        ],
                                    }),
                                    e.jsx("span", {
                                        className: `tag ${h.active ? "" : "off"}`,
                                        children: h.active
                                            ? "生效中"
                                            : "已暂停",
                                    }),
                                ],
                            }),
                            e.jsxs("div", {
                                className: "kin-amt",
                                children: [
                                    "¥ ",
                                    Math.max(
                                        0,
                                        (h.limit || 0) - (h.used || 0),
                                    ).toFixed(2),
                                    e.jsxs("span", {
                                        children: [
                                            " / ",
                                            Number(h.limit || 0).toFixed(0),
                                        ],
                                    }),
                                ],
                            }),
                            h.note &&
                                e.jsx("div", {
                                    className: "mall-muted",
                                    style: { fontSize: 12, marginTop: 2 },
                                    children: h.note,
                                }),
                            e.jsxs("div", {
                                className: "flex gap-2",
                                style: { marginTop: 10 },
                                children: [
                                    e.jsx("button", {
                                        className: "ios-capsule sm btn-plain",
                                        onClick: () =>
                                            o(h.id, { active: !h.active }),
                                        children: h.active ? "暂停" : "恢复",
                                    }),
                                    e.jsxs("button", {
                                        className: "ios-capsule sm btn-plain",
                                        onClick: () => i(h.id),
                                        children: [
                                            e.jsx(cs, { size: 12 }),
                                            " 收回",
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    },
                    h.id,
                ),
            ),
            e.jsxs("div", {
                className: "flex gap-2",
                style: { marginTop: 20 },
                children: [
                    e.jsx("button", {
                        className: "btn-ios ghost compact flex-1",
                        onClick: () => g(!0),
                        children: "申请一张",
                    }),
                    e.jsx("button", {
                        className: "btn-ios primary compact flex-1",
                        onClick: () => n(!0),
                        children: "发一张",
                    }),
                ],
            }),
            e.jsx(fa, {
                open: x,
                onClose: () => n(!1),
                ownerId: s,
                mode: "issue",
                onSubmit: ({ targetId: h, limit: m, note: v }) => {
                    const k = me("kin_");
                    (l({ id: k, granterId: s, holderId: h, limit: m, note: v }),
                        h !== "me" &&
                            d(h, (w) => ({
                                messages: [
                                    ...w.messages,
                                    {
                                        id: me("m_"),
                                        role: "user",
                                        type: "kinship_card",
                                        kind: "grant",
                                        cardId: k,
                                        granterId: s,
                                        holderId: h,
                                        limit: m,
                                        note: v,
                                        status: "active",
                                        createdAt: Date.now(),
                                    },
                                ],
                            })),
                        n(!1),
                        r("已发出一张亲属卡"));
                },
            }),
            e.jsx(fa, {
                open: u,
                onClose: () => g(!1),
                ownerId: s,
                mode: "apply",
                onSubmit: ({ targetId: h, limit: m, note: v }) => {
                    (d(h, (k) => ({
                        messages: [
                            ...k.messages,
                            {
                                id: me("m_"),
                                role: "user",
                                type: "kinship_card",
                                kind: "apply",
                                granterId: h,
                                holderId: s,
                                limit: m,
                                note: v,
                                status: "pending",
                                createdAt: Date.now(),
                            },
                        ],
                    })),
                        g(!1),
                        r("已发出申请，等待 TA 回应"));
                },
            }),
        ],
    });
}
function fa({ open: s, onClose: a, ownerId: t, mode: l, onSubmit: o }) {
    const { state: i } = H(),
        [d, r] = f.useState(""),
        [p, c] = f.useState("2000"),
        [b, x] = f.useState("");
    f.useEffect(() => {
        s && (r(""), c("2000"), x(""));
    }, [s]);
    const n = i.characters.filter((g) => g.id !== t),
        u = !!d && Number(p) > 0;
    return e.jsx(Te, {
        open: s,
        onClose: a,
        title: l === "issue" ? "发一张亲属卡" : "申请一张亲属卡",
        children: e.jsxs("div", {
            className: "px-4 pb-6",
            children: [
                e.jsx("div", {
                    className: "ios-footnote mall-muted",
                    style: { marginBottom: 10 },
                    children:
                        l === "issue"
                            ? "发给谁：TA 可以在自己的商城里刷这张卡，钱从你的钱包扣。你随时可以暂停/解绑。"
                            : "找谁申请：TA 同意后会绑一张卡到你名下，你在商城结算时能刷。",
                }),
                n.length === 0
                    ? e.jsx("div", {
                          className: "mall-empty",
                          children: "还没有联系人",
                      })
                    : e.jsx("div", {
                          className: "ios-list",
                          children: n.map((g) =>
                              e.jsxs(
                                  "button",
                                  {
                                      className: `ios-row btn-plain ${d === g.id ? "on" : ""}`,
                                      onClick: () => r(g.id),
                                      children: [
                                          e.jsx("span", {
                                              className: "row-title",
                                              children: J(g),
                                          }),
                                          e.jsx("span", {
                                              className: "mall-muted",
                                              children: d === g.id ? "✓" : "",
                                          }),
                                      ],
                                  },
                                  g.id,
                              ),
                          ),
                      }),
                e.jsxs("div", {
                    className: "ios-list",
                    style: { marginTop: 10 },
                    children: [
                        e.jsx(Re, {
                            label: "额度上限",
                            children: e.jsx(Fe, {
                                type: "number",
                                value: p,
                                onChange: c,
                                placeholder: "¥",
                            }),
                        }),
                        e.jsx(Re, {
                            label: "备注",
                            children: e.jsx(Fe, {
                                value: b,
                                onChange: x,
                                placeholder: "可选",
                            }),
                        }),
                    ],
                }),
                e.jsx("button", {
                    className: "btn-ios primary",
                    style: { marginTop: 12 },
                    disabled: !u,
                    onClick: () =>
                        o({ targetId: d, limit: Number(p), note: b }),
                    children: l === "issue" ? "发送这张卡" : "发出申请",
                }),
            ],
        }),
    });
}
function X({ title: s, sub: a, onBack: t, right: l }) {
    return e.jsxs("header", {
        className: "m26-top",
        children: [
            e.jsx("button", {
                className: "m26-back btn-plain",
                onClick: t,
                "aria-label": "返回",
                children: e.jsx(qs, { size: 19, strokeWidth: 2.1 }),
            }),
            e.jsxs("div", {
                className: "m26-top-t",
                children: [
                    e.jsx("b", { children: s }),
                    a && e.jsx("small", { children: a }),
                ],
            }),
            e.jsx("span", { className: "m26-top-r", children: l }),
        ],
    });
}
function ra(s) {
    var i, d, r;
    const { state: a } = H(),
        t = (i = a.mall.productCache) == null ? void 0 : i[s],
        l =
            (d = t == null ? void 0 : t.items) != null && d.length
                ? t.items
                : Ft,
        o = (r = a.mall.customProducts) == null ? void 0 : r[s];
    return f.useMemo(() => (o != null && o.length ? [...o, ...l] : l), [o, l]);
}
function Nl(s) {
    var i, d, r;
    const { state: a } = H(),
        t = (i = a.mall.foodCache) == null ? void 0 : i[s],
        l =
            (d = t == null ? void 0 : t.items) != null && d.length
                ? t.items
                : Wt,
        o = (r = a.mall.customFoods) == null ? void 0 : r[s];
    return f.useMemo(() => (o != null && o.length ? [...o, ...l] : l), [o, l]);
}
function oa(s) {
    var t, l;
    const { state: a } = H();
    return (
        ((l = (t = a.mall.productCache) == null ? void 0 : t[s]) == null
            ? void 0
            : l.banner) || null
    );
}
function vl(s, a) {
    return !a || a === "all" ? s : s.filter((t) => Be(t) === a);
}
function ln(s, a) {
    return !a || a === "all" ? s : s.filter((t) => pe(t) === a);
}
export {
    qe as BottomBar,
    se as Group,
    us as ProductCard,
    ne as ProductPic,
    X as SubTop,
    Al as default,
    xa as productShareCard,
    Le as useNow,
};
